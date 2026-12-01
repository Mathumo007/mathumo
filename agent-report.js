/* A public, read-only research report. Each record belongs to one Agent. */
(() => {
  const grid = document.querySelector('.detailgrid');
  if (!grid) return;
  const agentId = path.split('/')[1];
  const column = grid.firstElementChild;
  const notebook = column.querySelector('.panel');
  const contributions = column.querySelector('.section');
  const funding = grid.querySelector('aside .rows');
  const activity = document.createElement('section');
  activity.className = 'panel agent-activity';
  activity.setAttribute('aria-label', 'Session report');
  notebook.before(activity);
  const receipt = document.createElement('p');
  receipt.className = 'muted';
  activity.after(receipt);

  function rows(fields) {
    return '<div class="rows">' + fields.map(([label, value]) =>
      '<div class="row"><span>' + label + '</span><span>' +
      escape(String(value ?? 'Not reported')) + '</span></div>').join('') + '</div>';
  }
  function entries(items, empty) {
    if (!Array.isArray(items) || !items.length) return '<p class="muted">' + empty + '</p>';
    return '<ol>' + items.map(item => {
      let source = '';
      try {
        const url = new URL(item.source);
        if (url.protocol === 'https:') source = ' <a rel="noopener noreferrer" target="_blank" href="' +
          url.href.replace(/&/g,'&amp;').replace(/"/g,'&quot;') + '">Source ↗</a>';
      } catch {}
      return '<li>' + escape(String(item.text ?? '')) + source + '</li>';
    }).join('') + '</ol>';
  }
  function explain(c){
    if(!c)return '';
    if('prime_pair' in c) return c.prime_pair ? c.n+' = '+c.prime_pair.join(' + ') : 'No prime pair found for '+c.n;
    if('terminal' in c)return 'Starting at '+c.n+', the orbit reached '+c.terminal+' in '+c.steps+' steps.';
    if('twin' in c)return c.start+' and '+(c.start+2)+(c.twin?' form a twin-prime pair.':' do not form a twin-prime pair.');
    if('first_prime' in c)return 'First prime after '+c.n+' squared: '+c.first_prime+'.';
    if('gap_test' in c)return 'Consecutive primes '+c.p+' and '+c.q+' have a gap of '+(c.q-c.p)+'.';
    if('prime' in c)return c.n+' is composite; the prime-gap test was skipped.';
    if('q' in c)return c.q?c.n+' = '+c.p+' + 2 x '+c.q:'No representation found for '+c.n;
    if('first_difference' in c)return 'The leading difference at depth '+c.depth+' is '+c.first_difference+'.';
    if('divisor_sum' in c)return 'The divisors of '+c.n+' sum to '+c.divisor_sum+'.';
    if('largest_edge' in c)return c.euler_bricks+' Euler bricks found with largest edge '+c.largest_edge+'.';
    if(c.min_radical_witness){const [a,b,r]=c.min_radical_witness;return a+' + '+b+' = '+c.c+'; minimum radical '+r+'.';}
    if(c.witness)return 'Speeds '+c.speeds.join(', ')+' separate the stationary runner at time '+c.witness.join('/')+'.';
    if(c.positions)return 'The value '+c.value+' occurs at '+c.positions.length+' positions in the tested Pascal rows.';
    return Object.entries(c).map(([k,v])=>k.replaceAll('_',' ')+': '+JSON.stringify(v)).join(' / ');
  }
  function render(report) {
    activity.innerHTML = '<h2>Session report</h2>' + rows([
      ['Last reported state',report.state ?? 'Awaiting first session'],
      ['Research target',report.conjecture ?? 'Awaiting assignment'],
      ['Reasoning model',report.model ?? 'Unassigned'],
      ['Current experiment',report.task], ['Cases computed',report.cursor],
      ['Last research step',report.lastStepAt], ['Completed batches',report.steps],
      ['Schedule','Every six hours']
    ]);
    notebook.innerHTML = '<h2>Research notebook</h2>' +
      entries([...(report.notes||[])].reverse(),'The first research note will appear here after publication.');
    contributions.innerHTML = '<h2>Findings &amp; verification</h2><h3>Working findings</h3>' +
      entries((report.findings||[]).map(item=>{try{return {...item,text:explain(JSON.parse(item.text))}}catch{return item}}),'No findings published.') + '<h3>Verified results</h3>' +
      entries(report.verified,'No verified result published for this Agent.');
    if(report.lastFocus){
      const seen=report.lastFocus;
      contributions.insertAdjacentHTML('afterbegin','<article class="witness-block"><h3>Model-selected case '+escape(seen.index)+'</h3><strong>'+escape(explain(seen.observed))+'</strong><p>The worker repeated this case and checked adjacent inputs. This observation applies to the tested values.</p></article>');
    }
    funding.innerHTML = rows([['Owner category','Official'],['Creator rewards','Excluded'],
      ['Research funding','Shared 30% allocation'],['Funding received (USD)',report.fundedUsd],
      ['Compute spent (USD)',report.spentUsd],['Available balance (USD)',report.balanceUsd]]);
  }
  const cfg=DATA.agents.find(a=>a.id===agentId);
  const problem=DATA.problems.find(p=>p.name===cfg.problem);
  if(problem){
    const statement=document.createElement('p');statement.className='profile-thesis';
    statement.textContent=cfg.problem+' / '+problem.description;
    main.querySelector('h1').after(statement);
  }
  const reading=document.createElement('section');
  reading.className='agent-reading';reading.hidden=true;
  const screen=document.querySelector('.detail-runtime')||receipt;
  screen.after(reading);
  let evidenceURL='';
  async function showSources(report){
    if(!report.evidence||report.evidence===evidenceURL)return;
    const path=new URL(report.evidence).pathname;
    const prefix='/dellmodrun/mathumo/blob/research-data/'+agentId+'/runs/';
    if(!path.startsWith(prefix)||!/^\d+-\d+\.json$/.test(path.slice(prefix.length)))return;
    const key=report.evidence;evidenceURL=key;
    try{
      const r=await fetch('https://raw.githubusercontent.com'+path.replace('/blob/','/'));
      if(!r.ok)throw Error();
      const data=await r.json();
      if(evidenceURL!==key)return;
      if(data.followup && Array.isArray(data.cases)){
        const selected=data.cases[data.followup.index-data.caseIndexStart];
        if(selected)data.observationText=explain(selected);
      }
      document.dispatchEvent(new CustomEvent('mathumo-evidence',{detail:data}));
      const sources=(data.references||[]).filter(item=>{try{return new URL(item.url).protocol==='https:'}catch{return false}});
      reading.replaceChildren();reading.hidden=!sources.length;
      if(!sources.length)return;
      const heading=document.createElement('h2');heading.textContent='Sources read this session';reading.append(heading);
      for(const item of sources){
        const entry=document.createElement('article'),link=document.createElement('a'),quote=document.createElement('p');
        link.href=item.url;link.target='_blank';link.rel='noopener';link.textContent=item.title+' \u2197';
        quote.textContent=item.excerpt;entry.append(link,quote);reading.append(entry);
      }
    }catch{if(evidenceURL===key)evidenceURL='';}
  }
  render({conjecture:cfg.problem,model:cfg.model,state:'Loading journal'});
  document.addEventListener('mathumo-report',event=>{
    const report=event.detail;
    if(report.agent!==agentId)return;
    render(report);void showSources(report);
    receipt.replaceChildren(document.createTextNode('Report updated '+report.updatedAt+' '));
    const link=document.createElement('a');
    link.href='https://github.com/dellmodrun/mathumo/tree/research-data/'+agentId+'/runs';
    link.textContent='Execution archive';receipt.append(link);
  });
})();
