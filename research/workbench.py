"""Capture the browser actually used by a research batch. Never capture the runner desktop."""
import json
import os
import tempfile
import time
from pathlib import Path
import subprocess
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

PAGES = ['Collatz_conjecture','Goldbach%27s_conjecture','Twin_prime','Legendre%27s_conjecture',
         'Andrica%27s_conjecture','Lemoine%27s_conjecture','Gilbreath%27s_conjecture','Perfect_number',
         'Euler_brick','Abc_conjecture','Lonely_runner_conjecture','Singmaster%27s_conjecture']
METRICS = [
    ('Iterations to termination',lambda c:c['steps']),('First prime in witness',lambda c:(c['prime_pair'] or [0])[0]),
    ('Twin pair found (1 or 0)',lambda c:int(c['twin'])),('Distance from lower square to first prime',lambda c:c['first_prime']-c['n']**2),
    ('Prime gap (0 for composite input)',lambda c:c.get('q',0)-c.get('p',0)),('Witness prime q',lambda c:c['q'] or 0),
    ('Leading prime difference',lambda c:c['first_difference']),('Divisor sum',lambda c:c['divisor_sum']),
    ('Euler bricks found',lambda c:c['euler_bricks']),('Minimum radical',lambda c:(c['min_radical_witness'] or [0,0,0])[2]),
    ('Witness time as a fraction of one period',lambda c: c['witness'][0]/c['witness'][1] if c['witness'] else 0),
    ('Occurrences in Pascal rows',lambda c:len(c['positions']))]

class Workbench:
    def __init__(self,number,agent,spec,task,run_id):
        self.number=number
        self.branch='screen-'+agent
        self.repo=os.environ['JOURNAL']
        self.replay=None
        self.replay_meta=None
        previous=self.git('fetch','--quiet','--depth=1','origin','refs/heads/'+self.branch,check=False)
        if previous.returncode==0:
            blob=self.git('rev-parse','FETCH_HEAD:replay.webm',check=False)
            if blob.returncode==0:
                self.replay=blob.stdout.strip().decode()
                self.replay_meta=json.loads(self.git('show','FETCH_HEAD:meta.json').stdout).get('replay')
        self.jpeg=None
        self.run_id=run_id
        self.phase='Opening workbook'
        self.tmp=tempfile.TemporaryDirectory()
        self.pw=sync_playwright().start()
        self.browser=self.pw.chromium.launch(channel='chrome',headless=True)
        self.context=self.browser.new_context(viewport={'width':1000,'height':600},
            record_video_dir=self.tmp.name,record_video_size={'width':1000,'height':600},reduced_motion='reduce')
        self.page=self.context.new_page()
        self.video=self.page.video
        self.source='https://en.wikipedia.org/wiki/'+PAGES[number-1]
        # Open only an explicitly configured public reference; block scripts and third-party requests.
        def allowed(route):
            from urllib.parse import urlsplit
            host=urlsplit(route.request.url).hostname or ''
            if route.request.resource_type=='script' or not (host=='en.wikipedia.org' or host.endswith('.wikimedia.org')):
                route.abort()
            else:route.continue_()
        self.page.route('https://**/*',allowed)
        self.reference=''
        try:
            response=self.page.goto(self.source,wait_until='domcontentloaded',timeout=8500)
            if response and response.ok:
                paragraphs=self.page.locator('.mw-parser-output p').all_text_contents()
                self.reference=next((p.strip()[:480] for p in paragraphs if len(p.strip())>90),'')
                if self.reference:self.frame('Reading reference')
        except Exception as error:print('Reference page unavailable:',type(error).__name__,flush=True)
        self.page.goto(Path(__file__).with_name('workbench.html').resolve().as_uri())
        self.page.evaluate('init',dict(identity=agent.upper()+' / Mathumo',problem=spec['problem'],
            task=task,model=spec['model'],source='Reference: '+self.source if self.reference else 'Source: Mathumo conjecture library'))
        self.start=0;self.cases=[]
        self.display('Planning experiment','Reading the experiment task and choosing the next range.')
    def git(self,*args,body=None,check=True):
        return subprocess.run(['git','-C',self.repo,'-c','user.name=Mathumo screen recorder',
            '-c','user.email=research@users.noreply.github.com',*args],input=body,stdout=subprocess.PIPE,check=check)
    def blob(self,data):
        return self.git('hash-object','-w','--stdin',body=data).stdout.strip().decode()
    def upload(self,key,data,live):
        captured=datetime.now(timezone.utc).isoformat(timespec='milliseconds')
        if key=='screen':
            self.jpeg=self.blob(data)
            self.frame_meta={'run':self.run_id,'phase':self.phase,'captured':captured,'live':live}
        else:
            self.replay=self.blob(data)
            self.replay_meta={'run':self.run_id,'phase':'Batch complete','captured':captured,'live':False}
        meta=self.blob(json.dumps({'screen':self.frame_meta,'replay':self.replay_meta}).encode())
        entries=[('screen.jpg',self.jpeg),('meta.json',meta)]
        if self.replay:entries.append(('replay.webm',self.replay))
        tree=self.git('mktree',body=''.join(f'100644 blob {oid}\t{name}\n' for name,oid in entries).encode()).stdout.strip().decode()
        commit=self.git('commit-tree',tree,'-m','Current browser capture').stdout.strip().decode()
        # This dedicated, parentless branch holds only the latest capture. The append-only research journal is separate.
        for attempt in range(6):
            result = self.git('push', '--quiet', '--force', 'origin',
                              commit + ':refs/heads/' + self.branch, check=False)
            if result.returncode == 0:
                return
            if attempt < 5:
                time.sleep(2 ** attempt + self.number / 3)
        if key == 'replay':
            raise RuntimeError('Could not publish the completed browser recording')
        print('Skipped frame after repeated transport errors', flush=True)
    def frame(self,phase,live=True):
        self.phase=phase
        self.upload('screen',self.page.screenshot(type='jpeg',quality=72,timeout=8000),live)
    def display(self,phase,message,*,selectable=False,focus=None):
        metric,measure=METRICS[self.number-1]
        values=[measure(c) for c in self.cases]
        self.page.evaluate('show',dict(phase=phase,message=message,cases=self.cases,values=values,
            measure=metric,start=self.start,selectable=selectable,focus=focus))
        self.frame(phase)
    def inspect(self,focus):
        self.page.locator(f'button[data-index="{focus}"]').click()
        self.frame('Inspecting witness')
    def close(self,complete):
        try:
            if complete:self.frame('Batch complete',False)
            self.context.close()
            if complete:self.upload('replay',Path(self.video.path()).read_bytes(),False)
        finally:
            self.browser.close();self.pw.stop();self.tmp.cleanup()
