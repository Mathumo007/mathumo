/* Public executions are independent of the Pages build. */
(() => {
  const surfaces=[...document.querySelectorAll('[data-runtime]')];
  if (!surfaces.length) return;
  const base='https://raw.githubusercontent.com/Mathumo007/mathumo/research-data/';
  const summaries = new Map();
  const note=document.querySelector('[data-home-note]');
  const noteTime=note?.querySelector('[data-note-time]');
  let newest=noteTime ? Date.parse(noteTime.dateTime) : 0;
  const questions=[
    'Does every positive integer eventually reach 1 under the Collatz rule?',
    'Can every even integer greater than two be written as the sum of two primes?',
    'Are there infinitely many pairs of primes two units apart?',
    'Is there always a prime strictly between consecutive positive squares?',
    'Is the difference between the square roots of consecutive primes always less than one?',
    'Can every odd integer above five be written as a prime plus twice a prime?',
    'Does every successive row of absolute differences between primes begin with one?',
    'Can an odd number equal the sum of its proper divisors?',
    'Can a box have integer edges, three integer face diagonals and an integer space diagonal?',
    'For coprime integers with a + b = c, how small can the product of the distinct prime factors of abc be relative to c?',
    'On a circular track, when is the stationary runner at least a third of a lap from both moving runners?',
    'How often can the same integer appear in rows of binomial coefficients?'
  ];
  async function updateNotebook(report){
    if(!note)return;
    const when=Date.parse(report.lastStepAt);
    const focus=report.lastFocus;
    if(!Number.isFinite(when)||when<=newest||!focus?.observed||!Array.isArray(focus.neighbours))return;
    const repeat=focus.neighbours.find(item=>item.index===focus.index);
    if(!repeat||JSON.stringify(repeat.result)!==JSON.stringify(focus.observed))return;
    const prefix='https://github.com/Mathumo007/mathumo/blob/research-data/'+report.agent+'/runs/';
    if(typeof report.evidence!=='string'||!report.evidence.startsWith(prefix)||!/^\d+-\d+\.json$/.test(report.evidence.slice(prefix.length)))return;
    const agent=DATA.agents.find(entry=>entry.id===report.agent);
    if(!agent)return;
    let cases;
    try{
      const response=await fetch(base+report.agent+'/runs/'+report.evidence.slice(prefix.length),{signal:AbortSignal.timeout(8000)});
      if(!response.ok)return;
      const run=await response.json();
      if(run.agent!==report.agent||!Array.isArray(run.cases)||!run.cases.length)return;
      cases=run.cases;
    }catch{return;}
    if(when<=newest)return;
    const observation=describeResearchCase(focus.observed);
    const nearby=focus.neighbours.filter(item=>item.index!==focus.index);
    const next=nearby.find(item=>item.index>focus.index)||nearby[0];
    newest=when;
    note.querySelector('[data-note-kind]').textContent='Published result';
    note.querySelector('[data-note-agent]').textContent=agent.name+' · '+agent.problem;
    noteTime.dateTime=report.lastStepAt;
    noteTime.textContent=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(when)+' UTC';
    note.querySelector('[data-note-result]').textContent=questions[Number(report.agent.slice(-2))-1];
    let narrative='In this run the Agent tested '+cases.length+' inputs. Repeating the selected case gave this observation: '+observation;
    if(report.agent==='agent-02'){
      const found=cases.filter(c=>Array.isArray(c.prime_pair)).length;
      narrative='The Agent searched for two primes that add up to each of the '+cases.length+' even integers from '+cases[0].n+' through '+cases.at(-1).n+'. It found a pair for '+found+' of them.';
      if(focus.observed.prime_pair)narrative+=' For '+focus.observed.n+', the repeated search returned the primes '+focus.observed.prime_pair.join(' and ')+'.';
    }else if(next)narrative+=' An adjacent input gave a second observation: '+describeResearchCase(next.result);
    note.querySelector('[data-note-check]').textContent=narrative+' These checks concern only the tested inputs.';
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
      // Historical journals retain the repository owner recorded at publication.
      const report=JSON.parse(await r.text(),(_key,value)=>typeof value==='string'
        ? value.replace(/^https:\/\/github\.com\/dellmodrun\/mathumo\//i,'https://github.com/Mathumo007/mathumo/')
        : value);
      if(report.agent!==id || typeof report.state!=='string')throw Error('invalid record');
      show(surface,report);
      return report;
    }catch{
      if(!summaries.has(id)) surface.querySelector('[data-runtime-status]').textContent='REPORT UNAVAILABLE';
    }
  }
  let timer,pending=false;
  async function refresh(){
    clearTimeout(timer);
    if(document.hidden || pending)return;
    pending=true;
    try {
      const reports=await Promise.all(surfaces.map(update));
      if(note){
        const latest=reports.filter(r=>r?.lastFocus?.observed && r.evidence && Date.parse(r.lastStepAt)>newest)
          .sort((a,b)=>Date.parse(b.lastStepAt)-Date.parse(a.lastStepAt))[0];
        if(latest)await updateNotebook(latest);
      }
    }
    finally{pending=false;if(!document.hidden)timer=setTimeout(refresh,15000);}
  }
  document.addEventListener('visibilitychange',refresh);
  refresh();
})();
