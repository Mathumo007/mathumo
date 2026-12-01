"""Run one persistent official Agent. Writes only that Agent's own public journal."""
import argparse, hashlib, json, os, random, subprocess, time
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from experiments import TASKS, sample

ROOT=Path(__file__).resolve().parent
def now():return datetime.now(timezone.utc).isoformat(timespec='seconds')
def read(p):return json.loads(p.read_text('utf8'))
def write(p,data):
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n','utf8')
def git(*args,check=True):
    return subprocess.run(['git','-C',str(journal),'-c','user.name=Mathumo research','-c','user.email=research@users.noreply.github.com',*args],check=check,stdout=subprocess.DEVNULL,text=True)
def publish():
    git('add','--',agent)
    if git('diff','--cached','--quiet',check=False).returncode==0:return
    git('-c','user.name=Mathumo research','-c','user.email=research@users.noreply.github.com','commit','-qm',agent+' '+record['state'])
    for retry in range(12):
        git('pull','--rebase','origin','research-data')
        if git('push','origin','HEAD:research-data',check=False).returncode==0:return
        time.sleep(random.uniform(.5,2.5))
    raise RuntimeError('Journal push conflict')
def state(label):
    record.update(state=label,updatedAt=now(),runUrl=run_url)
    write(path,record);publish()
def model_choice():
    prompt=(f"You are the Mathumo research planner studying {spec['problem']}. "
        f"Task: {TASKS[number-1]} Previous batch summary: {record.get('summary','No previous batch')}. "
        "Pick a next experiment: A scans 24 new cases, B examines 6 with all records in the notebook. "
        "Return only A or B.")
    data=dict(prompt=prompt+'\nChoice:',grammar='root ::= "A" | "B"',n_predict=2,temperature=0,seed=42)
    req=Request('http://127.0.0.1:8889/completion',data=json.dumps(data).encode(),headers={'Content-Type':'application/json'})
    with urlopen(req,timeout=120) as res:body=json.load(res)
    choice=body['content'].strip()
    if choice not in ('A','B'):raise ValueError('Unusable inference result')
    return choice,prompt
parser=argparse.ArgumentParser()
parser.add_argument('number',type=int);parser.add_argument('phase',choices=['prepare','run','fail'])
args=parser.parse_args();number=args.number;agent=f'agent-{number:02}';spec=read(ROOT/'models.json')[number-1]
journal=Path(os.environ['JOURNAL']);path=journal/agent/'report.json'
run_id=os.environ['GITHUB_RUN_ID']+'-'+os.environ['GITHUB_RUN_ATTEMPT']
run_url='https://github.com/'+os.environ['GITHUB_REPOSITORY']+'/actions/runs/'+os.environ['GITHUB_RUN_ID']
record=read(path) if path.exists() else dict(cursor=0,steps=0,notes=[],findings=[],verified=[])
record.update(agent=agent,conjecture=spec['problem'],model=spec['model'],task=TASKS[number-1])
if args.phase=='fail':
    if record.get('runUrl')==run_url:state('Execution interrupted')
elif args.phase=='prepare':
    state('Preparing model')
else:
    start=record['cursor'];limit=1024 if number==7 else 12000
    if start>=limit:
        state('Research range complete');raise SystemExit
    state('Selecting experiment')
    choice,prompt=model_choice()
    end=min(limit,start+(24 if choice=='A' else 6))
    state('Computing cases')
    t=time.perf_counter();cases=[sample(number,i) for i in range(start,end)]
    elapsed=time.perf_counter()-t
    evidence=journal/agent/'runs'/(run_id+'.json')
    report=dict(agent=agent,model=spec,problem=spec['problem'],task=record['task'],prompt=prompt,
        choice=choice,caseIndexStart=start,caseIndexEndExclusive=end,cases=cases,
        cpuWallSeconds=elapsed,createdAt=now(),runUrl=run_url,sourceCommit=os.environ['GITHUB_SHA'])
    write(evidence,report)
    url='https://github.com/'+os.environ['GITHUB_REPOSITORY']+'/blob/research-data/'+evidence.relative_to(journal).as_posix()
    record.update(cursor=end,steps=record['steps']+1,lastStepAt=now(),
        summary=f'Computed case indices {start} through {end-1}.',
        lastCases=cases[-5:],evidence=url)
    record['notes']=(record['notes']+[dict(text=f"{spec['model']} selected {'range scan' if choice=='A' else 'close inspection'}: {end-start} cases. "+record['task'],source=url)])[-12:]
    items=cases if choice=='B' else cases[-2:]
    record['findings']=[dict(text=json.dumps(case,ensure_ascii=False),source=url) for case in items]
    state('Batch complete')
