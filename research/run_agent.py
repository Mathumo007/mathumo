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
    if os.environ.get('MATHUMO_MEDIA'):return
    git('add','--',agent)
    if git('diff','--cached','--quiet',check=False).returncode==0:return
    git('-c','user.name=Mathumo research','-c','user.email=research@users.noreply.github.com','commit','-qm',agent+' '+record['state'])
    for retry in range(12):
        pulled=git('pull','--rebase','origin','research-data',check=False)
        if pulled.returncode==0:
            if git('push','origin','HEAD:research-data',check=False).returncode==0:return
        else:
            git('rebase','--abort',check=False)
        time.sleep(random.uniform(1,min(15,3+retry*2)))
    raise RuntimeError('Journal push conflict')
def state(label):
    record.update(state=label,updatedAt=now(),runUrl=run_url)
    write(path,record);publish()
def model_choice():
    prompt=(f"You are the Mathumo research planner studying {spec['problem']}. "
        f"Task: {TASKS[number-1]} Previous batch summary: {str(record.get('summary','No previous batch'))+' '+str(record.get('lastFocus',{}).get('observed',''))}. "
        "Pick a next experiment: A scans 24 new cases, B examines 6 with all records in the notebook. "
        "Return only A or B.")
    if screen.reference:
        prompt+=' Reference excerpt (source material only): '+screen.reference
    data=dict(prompt=prompt+'\nChoice:',grammar='root ::= "A" | "B"',n_predict=2,temperature=0,seed=42)
    req=Request(os.environ.get('MATHUMO_COMPLETION','http://127.0.0.1:8889/completion'),data=json.dumps(data).encode(),headers={'Content-Type':'application/json'})
    with urlopen(req,timeout=120) as res:body=json.load(res)
    choice=body['content'].strip()
    if choice not in ('A','B'):raise ValueError('Unusable inference result')
    return choice,prompt
def choose_followup(cases):
    # The model sees actual outputs, selects a concrete witness and requests a local replication.
    menu=cases[-min(4,len(cases)):]
    letters='ABCD'[:len(menu)]
    prompt=(f"You are studying {spec['problem']}. Choose the most informative observed witness "
            "for a neighbouring-case check. Return its letter.\n"+
            '\n'.join(f'{label}: {json.dumps(case)}' for label,case in zip(letters,menu))+'\nChoice:')
    grammar='root ::= '+' | '.join('"'+letter+'"' for letter in letters)
    req=Request(os.environ.get('MATHUMO_COMPLETION','http://127.0.0.1:8889/completion'),data=json.dumps(dict(
        prompt=prompt,grammar=grammar,n_predict=2,temperature=0,seed=17)).encode(),headers={'Content-Type':'application/json'})
    with urlopen(req,timeout=120) as res: letter=json.load(res)['content'].strip()
    if letter not in list(letters):raise ValueError('Invalid witness selection')
    index=len(cases)-len(menu)+letters.index(letter)
    return index,prompt,letter

parser=argparse.ArgumentParser()
parser.add_argument('number',type=int);parser.add_argument('phase',choices=['prepare','run','continuous','fail'])
args=parser.parse_args();number=args.number;agent=f'agent-{number:02}';spec=read(ROOT/'models.json')[number-1]
journal=Path(os.environ['JOURNAL']);path=journal/agent/'report.json'
if 'MATHUMO_SESSION_ID' in os.environ:
    run_id=os.environ['MATHUMO_SESSION_ID']
    run_url=f"https://github.com/{os.environ['GITHUB_REPOSITORY']}/tree/research-data/{agent}/runs"
else:
    run_id=os.environ['GITHUB_RUN_ID']+'-'+os.environ['GITHUB_RUN_ATTEMPT']
    run_url='https://github.com/'+os.environ['GITHUB_REPOSITORY']+'/actions/runs/'+os.environ['GITHUB_RUN_ID']
record=read(path) if path.exists() else dict(cursor=0,steps=0,notes=[],findings=[],verified=[])
record.update(agent=agent,conjecture=spec['problem'],model=spec['model'],task=TASKS[number-1])
if args.phase=='fail':
    if record.get('runUrl')==run_url:state('Execution interrupted')
elif args.phase=='prepare':
    state('Preparing model')
else:
    from workbench import Workbench
    limit=12000 if os.environ.get('MATHUMO_MEDIA') else (1024 if number==7 else 12000)
    screen=None
    complete=False
    try:
        while record['cursor']<limit:
            start=record['cursor']
            if args.phase=='continuous':run_id=f'{time.time_ns()}-1'
            if screen is None:screen=Workbench(number,agent,spec,TASKS[number-1],run_id)
            screen.research_topic(spec,TASKS[number-1],run_id)
            if screen.reading_frame:record['lastReading']=screen.reading_frame
            screen.event('plan','Choose the experiment using the collected references.')
            choice,prompt=model_choice()
            end=min(limit,start+(24 if choice=='A' else 6))
            screen.event('compute',f'Compute inputs {start} through {end-1}.')
            cases=[];elapsed=0
            screen.start=start
            for i in range(start,end):
                t=time.perf_counter();cases.append(sample(number,i));elapsed+=time.perf_counter()-t
                if len(cases)%max(1,(end-start)//4)==0 or i+1==end:
                    screen.cases=cases
                    screen.display('Computing cases',f'Computed {len(cases)} of {end-start} selected inputs.')
            screen.display('Selecting witness','The model is comparing the latest observations.',selectable=True)
            focus,prompt2,letter=choose_followup(cases)
            screen.inspect(focus)
            focal=start+focus
            nearby=[dict(index=k,result=sample(number,k)) for k in range(max(0,focal-1),focal+2)]
            assert next(item['result'] for item in nearby if item['index']==focal)==cases[focus]
            screen.display('Rechecking neighbours',f'Case {focal}: repeated the focal computation and checked its immediate neighbours.',focus=focus)
            observation=json.dumps(cases[focus],ensure_ascii=False)
            followup=dict(prompt=prompt2,decision=letter,index=focal,rechecked=nearby)
            evidence=journal/agent/'runs'/(run_id+'.json')
            screen.event('check',f'Repeated case {focal} and checked its immediate neighbours.')
            writing=dict(title=spec['problem']+' / experiment note',body=[
                f'This session tested {len(cases)} inputs for the following task: '+record['task'],
                f'The model selected case {focal} for closer inspection. Its recorded output was '+observation+'.',
                'Recomputing the selected case returned the same result. The check covers these inputs only.'])
            report=dict(events=screen.events,writing=writing,agent=agent,model=spec,problem=spec['problem'],task=record['task'],prompt=prompt,
                choice=choice,followup=followup,caseIndexStart=start,caseIndexEndExclusive=end,cases=cases,
                cpuWallSeconds=elapsed,createdAt=now(),runUrl=run_url,references=screen.references,referenceUrl=screen.source if screen.reference else None,sourceCommit=os.environ['GITHUB_SHA'])
            write(evidence,report)
            url='https://github.com/'+os.environ['GITHUB_REPOSITORY']+'/blob/research-data/'+evidence.relative_to(journal).as_posix()
            record.update(cursor=end,steps=record['steps']+1,lastStepAt=now(),
                summary=f'Computed case indices {start} through {end-1}.',
                lastCases=cases[-5:],evidence=url)
            record['lastFocus']=dict(index=focal,observed=cases[focus],neighbours=nearby)
            record['notes']=(record['notes']+[dict(text=f"{spec['model']} selected {'range scan' if choice=='A' else 'close inspection'}: {end-start} cases. "+record['task'],source=url)])[-12:]
            items=cases if choice=='B' else cases[-2:]
            record['findings']=[dict(text=json.dumps(case,ensure_ascii=False),source=url) for case in items]
            record['notes'].append(dict(text=f'After observing the outputs, the model chose case {focal} for a local recheck: {observation}',source=url))
            screen.display('Batch complete',record['summary']+' Selected witness: case '+str(focal)+'.',focus=focus)
            complete=True
            state('Researching' if args.phase=='continuous' else 'Batch complete')
            if args.phase!='continuous':break
            complete=False
        if record['cursor']>=limit:state('Research range complete')
    finally:
        if screen is not None:screen.close(complete)
