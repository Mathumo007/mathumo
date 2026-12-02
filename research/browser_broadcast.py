import json,os,threading,subprocess,time,base64
from pathlib import Path
class BrowserBroadcast:
    def __init__(self,work):
        self.folder=Path(os.environ["MATHUMO_MEDIA"])/f"agent-{work.number:02}"
        self.folder.mkdir(parents=True,exist_ok=True)
        self.finished=threading.Event()
        self.jpeg=None
        self.session=work.context.new_cdp_session(work.page)
        self.session.on("Page.screencastFrame",self.capture)
        self.session.send("Page.startScreencast",{"format":"jpeg","quality":72,"maxWidth":800,"maxHeight":480})
        self.encoder=subprocess.Popen(["ffmpeg","-nostdin","-hide_banner","-loglevel","error","-threads","1","-f","image2pipe","-framerate","12","-vcodec","mjpeg","-i","pipe:0","-an","-vf","scale=800:480","-filter_threads","1","-threads","1","-c:v","libx264","-preset","ultrafast","-tune","zerolatency","-pix_fmt","yuv420p","-g","24","-sc_threshold","0","-f","hls","-hls_time","2","-hls_list_size","16","-hls_start_number_source","epoch","-hls_flags","delete_segments+independent_segments+temp_file+program_date_time","-hls_segment_filename","%010d.ts","live.m3u8"],cwd=self.folder,stdin=subprocess.PIPE)
        self.writer=threading.Thread(target=self.encode,daemon=True)
        self.writer.start()
    def capture(self,event):
        self.jpeg=base64.b64decode(event["data"])
        self.session.send("Page.screencastFrameAck",{"sessionId":event["sessionId"]})
    def encode(self):
        while not self.finished.wait(1/12):
            if self.jpeg:
                self.encoder.stdin.write(self.jpeg)
    def close(self):
        self.finished.set()
        self.writer.join(4)
        self.encoder.stdin.close()
        self.encoder.wait(10)
