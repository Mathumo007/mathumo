"""Capture the browser actually used by a research batch. Never capture the runner desktop."""
import json
import os
import tempfile
from pathlib import Path
from urllib.request import Request, urlopen
from playwright.sync_api import sync_playwright

ORIGIN = 'https://mathumo-screens.zaunmanx.chatgpt.site'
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
        self.endpoint=ORIGIN+'/'+agent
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
    def upload(self,key,data,live):
        headers={'Content-Type':'image/jpeg' if key=='screen' else 'video/webm',
            'Authorization':'Bearer '+os.environ['MATHUMO_SCREEN_WRITE'].lstrip(chr(0xfeff)).strip(),'X-Phase':self.phase,
            'X-Run':self.run_id,'X-Live':'1' if live else '0'}
        for attempt in range(2):
            try:
                with urlopen(Request(self.endpoint+'/'+key,data=data,headers=headers,method='PUT'),timeout=15):return
            except OSError:
                if attempt:raise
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
