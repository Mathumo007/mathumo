/* Public executions are independent of the Pages build. */
(() => {
  const surfaces=[...document.querySelectorAll('[data-runtime]')];
  if (!surfaces.length) return;
  const base='https://raw.githubusercontent.com/dellmodrun/mathumo/research-data/';
  const summaries = new Map();
  const note=document.querySelector('[data-home-note]');
  const noteTime=note?.querySelector('[data-note-time]');
  let newest=noteTime ? Date.parse(noteTime.dateTime) : 0;
  function updateNotebook(report){
    if(!note)return;
    const when=Date.parse(report.lastStepAt);
    const focus=report.lastFocus;
    if(!Number.isFinite(when)||when<=newest||!focus?.observed||!Array.isArray(focus.neighbours))return;
    const repeat=focus.neighbours.find(item=>item.index===focus.index);
    if(!repeat||JSON.stringify(repeat.result)!==JSON.stringify(focus.observed))return;
    const prefix='https://github.com/dellmodrun/mathumo/blob/research-data/'+report.agent+'/runs/';
    if(typeof report.evidence!=='string'||!report.evidence.startsWith(prefix)||!/^\d+-\d+\.json$/.test(report.evidence.slice(prefix.length)))return;
    const agent=DATA.agents.find(entry=>entry.id===report.agent);
    if(!agent)return;
    const observation=describeResearchCase(focus.observed);
    const nearby=focus.neighbours.filter(item=>item.index!==focus.index);
    const next=nearby.find(item=>item.index>focus.index)||nearby[0];
    newest=when;
    note.querySelector('[data-note-kind]').textContent='Published result';
    note.querySelector('[data-note-agent]').textContent=agent.name+' · '+agent.problem;
    noteTime.dateTime=report.lastStepAt;
    noteTime.textContent=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(when)+' UTC';
    note.querySelector('[data-note-result]').textContent=observation;
    note.querySelector('[data-note-check]').textContent='The Agent repeated the selected calculation and obtained the same result.'+(next?' A neighbouring case was also checked: '+describeResearchCase(next.result):'')+' These observations cover the tested inputs only.';
    note.querySelector('[data-note-room]').href=ROOT+'agents/'+agent.id+'/#notebook';
    note.querySelector('[data-note-source]').href=report.evidence;
  }
  function formatCase(value){
    return Object.entries(value).map(([key,v])=>key.replaceAll('_',' ')+' = '+JSON.stringify(v)).join('   ');
  }
  function show(surface,report){
    const stage=surface.querySelector('.runtime-stage');
    if(!stage.querySelector('video').hidden) return;
    const id=surface.dataset.runtime;
    const active=['Preparing model','Selecting experiment','Computing cases'].includes(report.state);
    const age=Date.now()-Date.parse(report.updatedAt);
    const status=active && age>20*60*1000?'Last reported activity':report.state;
    const token=report.updatedAt+status;
    if(summaries.get(id)===token)return;
    summaries.set(id,token);
    const box=stage.querySelector('.execution-transcript') || document.createElement('div');
    box.className='execution-transcript';
    const heading=document.createElement('strong');heading.textContent=report.conjecture;
    const task=document.createElement('p');task.textContent=report.task;
    const code=document.createElement('pre');
    code.textContent=(report.lastCases||[]).map(formatCase).join('\n') || 'Waiting for the first completed computation.';
    const footer=document.createElement('small');footer.textContent=report.cursor+' cases recorded  /  '+report.steps+' completed batches  /  '+new Date(report.updatedAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    box.replaceChildren(heading,task,code,footer);
    stage.querySelector('.runtime-idle').hidden=true;
    stage.append(box);
    surface.querySelector('[data-runtime-status]').textContent=status.toUpperCase();
    document.dispatchEvent(new CustomEvent('mathumo-report',{detail:report}));
  }
  async function update(surface){
    const id=surface.dataset.runtime;
    try{
      const r=await fetch(base+id+'/report.json?tick='+Math.floor(Date.now()/15000),{cache:'no-store',signal:AbortSignal.timeout(10000)});
      if(!r.ok)throw Error('unavailable');
      const report=await r.json();
      if(report.agent!==id || typeof report.state!=='string')throw Error('invalid record');
      updateNotebook(report);
      show(surface,report);
    }catch{
      if(!summaries.has(id)) surface.querySelector('[data-runtime-status]').textContent='REPORT UNAVAILABLE';
    }
  }
  let timer,pending=false;
  async function refresh(){
    clearTimeout(timer);
    if(document.hidden || pending)return;
    pending=true;
    try {await Promise.all(surfaces.map(update));}
    finally{pending=false;if(!document.hidden)timer=setTimeout(refresh,15000);}
  }
  document.addEventListener('visibilitychange',refresh);
  refresh();
})();
