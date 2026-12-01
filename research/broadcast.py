"""Publish two-second HLS segments from the isolated research browser display."""
import os
from pathlib import Path
import signal
import subprocess
import threading
import time

class Broadcast:
    def __init__(self, work):
        self.work = work
        self.directory = Path(work.tmp.name) / 'broadcast'
        self.directory.mkdir()
        self.encoder = subprocess.Popen([
            'ffmpeg','-nostdin','-hide_banner','-loglevel','error','-f','x11grab',
            '-draw_mouse','0','-framerate','24','-video_size','1000x600','-i',os.environ['DISPLAY'],
            '-an','-c:v','libx264','-threads','2','-preset','ultrafast','-tune','zerolatency',
            '-pix_fmt','yuv420p','-crf','22','-g','48','-keyint_min','48','-sc_threshold','0',
            '-f','hls','-hls_time','2','-hls_list_size','24','-hls_flags','independent_segments+temp_file+program_date_time',
            '-hls_segment_filename','%07d.ts','live.m3u8'
        ],cwd=self.directory)
        self.done = threading.Event()
        self.error = None
        self.thread = threading.Thread(target=self.publish, daemon=True)
        self.thread.start()

    def publish(self):
        published = None
        blobs = {}
        parent = None
        try:
            while True:
                ended = self.done.is_set()
                playlist = self.directory / 'live.m3u8'
                if playlist.exists():
                    listing = playlist.read_text()
                    if listing != published:
                        chunks = [line for line in listing.splitlines() if line.endswith('.ts')]
                        entries = []
                        for name in chunks:
                            if name not in blobs:
                                blobs[name] = self.work.blob((self.directory / name).read_bytes())
                            entries.append((name, blobs[name]))
                        entries.append(('live.m3u8', self.work.blob(listing.encode())))
                        entries.append(('run.txt', self.work.blob(self.work.run_id.encode())))
                        data = ''.join(f'100644 blob {oid}\t{name}\n' for name,oid in entries).encode()
                        tree = self.work.git('mktree',body=data).stdout.strip().decode()
                        commit = self.work.git('commit-tree',tree,*(['-p',parent] if parent else []),'-m','Browser video segments').stdout.strip().decode()
                        target = 'refs/heads/video-'+self.work.branch.removeprefix('screen-')
                        for attempt in range(3):
                            if self.work.git('push','--quiet','--force','origin',commit+':'+target,check=False).returncode==0:
                                parent = commit
                                published = listing
                                break
                            time.sleep(attempt+1)
                        if published==listing:
                            for old in set(blobs)-set(chunks):
                                (self.directory/old).unlink(missing_ok=True)
                                del blobs[old]
                if ended:
                    break
                self.done.wait(.35)
        except Exception as error:
            self.error = error

    def close(self):
        self.encoder.send_signal(signal.SIGINT)
        self.encoder.wait(timeout=15)
        self.done.set()
        self.thread.join(timeout=45)
        if self.error:
            raise RuntimeError('Live video publisher interrupted') from self.error
