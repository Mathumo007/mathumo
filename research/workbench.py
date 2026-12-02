"""Capture the browser actually used by a research batch. Never capture the runner desktop."""
import json
import os
from concurrent.futures import ThreadPoolExecutor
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

SCHOLAR_HOSTS = {'arxiv.org','en.wikipedia.org','mathworld.wolfram.com','encyclopediaofmath.org',
                 'mathoverflow.net','math.stackexchange.com','terrytao.wordpress.com',
                 'projecteuclid.org','link.springer.com','www.ams.org','oeis.org','annals.math.princeton.edu'}

class Workbench:
    def __init__(self,number,agent,spec,task,run_id):
        self.number=number
        self.branch='screen-'+agent
        self.repo=os.environ['JOURNAL']
        self.run_id=run_id
        self.phase='Opening workbook'
        self.tmp=tempfile.TemporaryDirectory()
        self.pw=sync_playwright().start()
        local_browser=os.environ.get('MATHUMO_BROWSER_ENDPOINT')
        if os.environ.get('MATHUMO_MEDIA') and (Path(os.environ['MATHUMO_MEDIA']).parent/'shared-browser').exists():
            local_browser='http://127.0.0.1:18840'
        self.shared_browser=bool(local_browser)
        if local_browser:
            self.browser=self.pw.chromium.connect_over_cdp(local_browser)
        else:
            self.browser=self.pw.chromium.launch(channel=os.environ.get('MATHUMO_BROWSER','chrome'),headless=bool(os.environ.get('MATHUMO_MEDIA')),args=['--kiosk','--window-position=0,0','--window-size=1000,600','--no-first-run','--disable-session-crashed-bubble'])
        self.context=self.browser.new_context(viewport={'width':1000,'height':600},
            reduced_motion='reduce')
        self.page=self.context.new_page()
        if os.environ.get('MATHUMO_MEDIA'):
            from browser_broadcast import BrowserBroadcast as Broadcast
        else:
            from broadcast import Broadcast
        self.broadcast=Broadcast(self)
        self.preview_pool=ThreadPoolExecutor(max_workers=1)
        self.preview_job=None
        self.events=[]
        self.references=[]
        self.reading_frame=None
        self.agent=agent
        self.source='https://en.wikipedia.org/wiki/'+PAGES[number-1]
        # Open only an explicitly configured public reference; block scripts and third-party requests.
        def allowed(route):
            from urllib.parse import urlsplit
            host=urlsplit(route.request.url).hostname or ''
            if route.request.resource_type=='script' or not (host in SCHOLAR_HOSTS or host=='html.duckduckgo.com' or host.endswith('.wikimedia.org')):
                route.abort()
            elif os.environ.get('MATHUMO_MEDIA') and route.request.resource_type=='document':
                result=subprocess.run(['curl.exe','--silent','--show-error','--proto','=https','--connect-timeout','4','--max-time','11','--max-filesize','6500000','--write-out','\n%{http_code}\n%{redirect_url}',route.request.url],capture_output=True)
                if result.returncode:
                    route.abort()
                    return
                body,status,redirect=result.stdout.rsplit(b'\n',2)
                headers={'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"script-src 'none'; object-src 'none'; frame-src 'none'; form-action 'none'"}
                if redirect:headers['Location']=redirect.decode('utf8')
                route.fulfill(status=int(status),headers=headers,body=body)
            elif os.environ.get('MATHUMO_MEDIA') and route.request.resource_type in {'stylesheet','image','font','media'}:
                route.abort()
            else:route.continue_()
        self.page.route('https://**/*',allowed)
    def research_topic(self,spec,task,run_id):
        self.run_id=run_id
        self.reference=''
        self.source='https://en.wikipedia.org/wiki/'+PAGES[self.number-1]
        self.events=[]
        self.references=[]
        self.reading_frame=None
        try:
            if os.environ.get('MATHUMO_MEDIA'):
                self.follow_sources(task,run_id)
            else:self.discover(spec['problem'],task)
        except Exception as error:print('Reference page unavailable:',type(error).__name__,str(error)[:330],flush=True)
        workbook=Path(__file__).with_name('workbench.html').resolve().as_uri()
        for attempt in range(3):
            try:
                self.page.goto(workbook,wait_until='domcontentloaded')
                break
            except Exception:
                if attempt==2:raise
                self.page.wait_for_timeout(350)
        self.page.evaluate('init',dict(identity=self.agent.upper()+' / Mathumo',problem=spec['problem'],
            task=task,model=spec['model'],source='Reference: '+self.source if self.reference else 'Source: Mathumo conjecture library'))
        self.start=0;self.cases=[]
        self.display('Planning experiment','Reading the experiment task and choosing the next range.')
    def event(self,kind,text,url=None):
        self.events.append(dict(at=datetime.now(timezone.utc).isoformat(),kind=kind,text=text,url=url))

    def infer(self,prompt,grammar,tokens):
        from urllib.request import Request,urlopen
        body=dict(prompt=prompt,grammar=grammar,n_predict=tokens,temperature=0)
        req=Request(os.environ.get('MATHUMO_COMPLETION','http://127.0.0.1:8889/completion'),data=json.dumps(body).encode(),headers={'Content-Type':'application/json'})
        with urlopen(req,timeout=45) as response:
            return json.load(response)['content'].strip()

    def follow_sources(self,task,run_id):
        self.event('open','Open the conjecture reference',self.source)
        response=self.page.goto(self.source,wait_until='domcontentloaded',timeout=25000)
        if not response or not response.ok:return
        self.reference=self.read_page('Reading conjecture reference')
        links=self.page.locator('main p a[href], .mw-parser-output p a[href], section p a[href]').evaluate_all("""els=>els.map(a=>[a.innerText.trim(),a.href]).filter(([t,u])=>t.length>3&&t.length<64&&u.startsWith('https://en.wikipedia.org/wiki/')&&!u.includes('#')&&!u.includes(':',9))""")
        unique=list(dict((url,title) for title,url in links if url!=self.page.url).items())
        if not unique:return
        start=int(run_id.split('-')[0])%len(unique)
        options=(unique[start:]+unique[:start])[:5]
        letters='ABCDE'[:len(options)]
        menu=' '.join(k+' '+title for k,(_,title) in zip(letters,options))
        decision=self.infer('Choose one linked reference relevant to this task: '+task+'. '+menu+'. Return one letter.','root ::= '+' | '.join('"'+k+'"' for k in letters),2)
        if decision not in letters or len(decision)!=1:return
        url,title=options[letters.index(decision)]
        self.event('open',title,url)
        response=self.page.goto(url,wait_until='domcontentloaded',timeout=25000)
        if response and response.ok:
            self.reference=(self.reference+' '+self.read_page('Reading '+title)).strip()
            self.source=self.page.url

    def discover(self,problem,task):
        import re
        from urllib.parse import urlencode,urlsplit,parse_qs,urljoin
        grammar='root ::= word (" " word){0,3}\nword ::= [a-zA-Z] [a-zA-Z-]{1,15}'
        self.event('plan','Choose literature search terms for '+problem)
        keywords=self.infer('Suggest up to four English search keywords for a mathematics paper about '+problem+'. Task: '+task+' Keywords:',grammar,20)
        query=problem+' '+keywords if re.fullmatch(r'[a-zA-Z -]{2,65}',keywords) else problem
        attempts=[('Web',query),('arXiv',query),('arXiv',problem),('Wikipedia',problem)]
        visited=set()
        for provider,terms in attempts:
            if provider=='Web':
                url='https://html.duckduckgo.com/html/?'+urlencode(dict(q=terms))
                selector='.result'
            elif provider=='arXiv':
                url='https://arxiv.org/search/?'+urlencode(dict(query=terms,searchtype='all'))
                selector='li.arxiv-result'
            else:
                url='https://en.wikipedia.org/w/index.php?'+urlencode(dict(title='Special:Search',search=terms,fulltext='1'))
                selector='.mw-search-result'
            self.event('search',terms,url)
            try:
                response=self.page.goto(url,wait_until='domcontentloaded',timeout=16000)
                self.frame('Searching '+provider+' for '+terms[:53])
                if not response or not response.ok:continue
                rows=self.page.locator(selector)
                candidates=[]
                for i in range(min(rows.count(),12)):
                    row=rows.nth(i)
                    link=row.locator({'Web':'a.result__a','arXiv':'a[href*="/abs/"]','Wikipedia':'.mw-search-result-heading a'}[provider]).first
                    if not link.count():continue
                    title=(row.locator('.title').inner_text() if provider=='arXiv' else link.inner_text()).strip()
                    destination=link.evaluate('a=>a.href')
                    if provider=='Web':
                        parts=urlsplit(destination)
                        if parts.hostname in ('duckduckgo.com','html.duckduckgo.com'):
                            destination=parse_qs(parts.query).get('uddg',[''])[0]
                    parsed=urlsplit(destination)
                    if parsed.scheme!='https' or parsed.hostname not in SCHOLAR_HOSTS or destination.split('#')[0].rstrip('/') in visited:continue
                    candidates.append((title,link,destination))
                    if len(candidates)==5:break
                if not candidates:continue
                letters='ABCDE'[:len(candidates)]
                menu='\n'.join(k+' '+c[0][:160] for k,c in zip(letters,candidates))
                decision=self.infer('Choose the most relevant result for '+task+' Return the letter.\n'+menu,'root ::= '+' | '.join('"'+k+'"' for k in letters),2)
                if decision not in list(letters):continue
                title,link,dest=candidates[letters.index(decision)]
                self.event('open',title,dest)
                link.scroll_into_view_if_needed()
                if provider=='Web':
                    self.page.goto(dest,wait_until='domcontentloaded',timeout=12000)
                else:
                    link.evaluate("a=>a.removeAttribute('target')")
                    link.click(timeout=10000)
                self.page.wait_for_load_state('domcontentloaded',timeout=12000)
                if provider!='Wikipedia':
                    if self.page.locator('blockquote.abstract').count():
                        abstract=self.page.locator('blockquote.abstract').first
                    else:
                        paragraphs=self.page.locator('article p, main p, .mw-parser-output p, #content p')
                        texts=paragraphs.all_text_contents()
                        ix=next((i for i,t in enumerate(texts) if len(t.strip())>=100),None)
                        if ix is None:continue
                        abstract=paragraphs.nth(ix)
                    abstract.scroll_into_view_if_needed(timeout=6500)
                    excerpt=abstract.inner_text().strip()
                    abstract.evaluate("e=>{const r=new Range();r.selectNodeContents(e);getSelection().removeAllRanges();getSelection().addRange(r)}")
                    self.references.append(dict(title=title,url=self.page.url,excerpt=excerpt[:420]))
                    self.frame('Reading '+title[:64])
                    self.save_reading_frame()
                else:
                    excerpt=self.read_page('Reading search result')
                if excerpt:
                    self.reference=(self.reference+' '+excerpt[:320]).strip()
                    self.source=self.page.url
                    visited.update((dest.split('#')[0].rstrip('/'),self.source.split('#')[0].rstrip('/')))
                    self.event('read',title,self.source)
                    if len(self.references)>=2:return
            except Exception as exc:
                self.event('retry',provider+' search interrupted ('+type(exc).__name__+')')
        if self.reference:return
        self.event('fallback','Search produced no usable source. Open the conjecture reference.',self.source)
        response=self.page.goto(self.source,wait_until='domcontentloaded',timeout=12000)
        if response and response.ok:self.reference=self.read_page('Reading fallback reference')

    def read_page(self,phase):
        paragraphs=self.page.locator('.mw-parser-output p, main p, section p')
        headings=self.page.locator('.mw-parser-output h2[id], .mw-parser-output h3[id]')
        options=[(i,title.strip()) for i,title in enumerate(headings.all_text_contents()) if title.strip().lower() not in ('see also','notes','references','external links','contents','further reading')][:4]
        if len(options)>1:
            from urllib.request import Request,urlopen
            letters='ABCD'[:len(options)]
            menu=' '.join(letter+': '+option[1] for letter,option in zip(letters,options))
            prompt='Choose a section for investigating '+self.page.title()+'. '+menu+' Return one letter.'
            payload=dict(prompt=prompt,grammar='root ::= '+' | '.join('"'+c+'"' for c in letters),n_predict=2,temperature=0)
            self.frame('Choosing a reference section')
            with urlopen(Request(os.environ.get('MATHUMO_COMPLETION','http://127.0.0.1:8889/completion'),data=json.dumps(payload).encode(),headers={'Content-Type':'application/json'}),timeout=90) as res:
                decision=json.load(res)['content'].strip()
            if decision in list(letters):
                i,title=options[letters.index(decision)]
                heading=headings.nth(i)
                heading.evaluate("e=>e.scrollIntoView({behavior:'smooth',block:'start'})")
                selected=heading.locator('xpath=following::p[string-length(normalize-space())>90][1]')
                if selected.count():
                    selected.evaluate("e=>{const r=new Range();r.selectNodeContents(e);getSelection().removeAllRanges();getSelection().addRange(r)}")
                    excerpt=selected.inner_text().strip()[:420]
                    from urllib.parse import quote
                    self.references.append(dict(title=title,url=self.page.url+'#'+quote(heading.get_attribute('id')),excerpt=excerpt))
                    self.frame('Reading '+title[:60])
                    self.save_reading_frame()
                    return excerpt[:350]
        candidates=[(i,t.strip()) for i,t in enumerate(paragraphs.all_text_contents()) if len(t.strip())>90]
        if not candidates:return ''
        self.frame(phase)
        i,excerpt=candidates[min(1,len(candidates)-1)]
        paragraphs.nth(i).evaluate("e=>{e.scrollIntoView({behavior:'smooth',block:'center'});const r=new Range();r.selectNodeContents(e);getSelection().removeAllRanges();getSelection().addRange(r)}")
        self.references.append(dict(title=self.page.title(),url=self.page.url,excerpt=excerpt[:420]))
        self.frame(phase)
        self.save_reading_frame()
        return excerpt[:350]
    def save_reading_frame(self):
        picture=Path(self.repo)/self.agent/"last-reading.jpg"
        self.page.screenshot(path=str(picture),type="jpeg",quality=78)
        self.reading_frame=dict(title=self.references[-1]["title"],run=self.run_id,captured=datetime.now(timezone.utc).isoformat())
    def git(self,*args,body=None,check=True):
        return subprocess.run(['git','-C',self.repo,'-c','user.name=Mathumo screen recorder',
            '-c','user.email=research@users.noreply.github.com',*args],input=body,stdout=subprocess.PIPE,check=check)
    def blob(self,data):
        return self.git('hash-object','-w','--stdin',body=data).stdout.strip().decode()
    def upload(self,key,data,live,phase=None,captured=None):
        captured=captured or datetime.now(timezone.utc).isoformat(timespec='milliseconds')
        jpeg=self.blob(data)
        frame_meta={'run':self.run_id,'phase':phase or self.phase,'captured':captured,'live':live}
        meta=self.blob(json.dumps({'screen':frame_meta}).encode())
        entries=[('screen.jpg',jpeg),('meta.json',meta)]
        tree=self.git('mktree',body=''.join(f'100644 blob {oid}\t{name}\n' for name,oid in entries).encode()).stdout.strip().decode()
        commit=self.git('commit-tree',tree,'-m','Current browser capture').stdout.strip().decode()
        # This dedicated, parentless branch holds only the latest capture. The append-only research journal is separate.
        attempts=1 if live else 6
        for attempt in range(attempts):
            result = self.git('push', '--quiet', '--force', 'origin',
                              commit + ':refs/heads/' + self.branch, check=False)
            if result.returncode == 0:
                return
            if attempt+1 < attempts:
                time.sleep(2 ** attempt + self.number / 3)
        if key == 'replay':
            raise RuntimeError('Could not publish the completed browser recording')
        print('Skipped frame after repeated transport errors', flush=True)
    def frame(self,phase,live=True):
        self.phase=phase
        if os.environ.get('MATHUMO_MEDIA'):
            (self.broadcast.folder/'status.json').write_text(json.dumps(dict(phase=phase,run=self.run_id,captured=datetime.now(timezone.utc).isoformat())),encoding='utf8')
            return
        if self.preview_job:
            if live and not self.preview_job.done():return
            self.preview_job.result()
        picture=self.page.screenshot(type='jpeg',quality=72,timeout=8000)
        captured=datetime.now(timezone.utc).isoformat(timespec='milliseconds')
        self.preview_job=self.preview_pool.submit(self.upload,'screen',picture,live,phase,captured)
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
            self.broadcast.close()
            if complete:self.frame('Batch complete',False)
            if self.preview_job:self.preview_job.result()
            self.context.close()
        finally:
            self.preview_pool.shutdown(wait=True)
            if not self.shared_browser:self.browser.close()
            self.pw.stop();self.tmp.cleanup()
