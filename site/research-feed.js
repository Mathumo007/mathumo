/* Public executions are independent of the Pages build. */
(() => {
  const surfaces=[...document.querySelectorAll('[data-runtime]')];
  if (!surfaces.length) return;
  const base='https://raw.githubusercontent.com/dellmodrun/mathumo/research-data/';
  const summaries = new Map();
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
