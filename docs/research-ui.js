(()=>{
 const nav=document.querySelector('nav');
 const liveNav=document.createElement('a');liveNav.href=ROOT+'live/';liveNav.textContent='/ watch';nav.children[0].after(liveNav);
 const stream=(id,compact=false)=>`<section class="research-window-live" data-runtime="${id}" aria-label="Agent runtime viewer"><div class="runtime-top"><span data-runtime-name>${escape(DATA.agents.find(a=>a.id===id)?.name||id)} / browser</span><span data-runtime-status>NO LIVE SESSION</span></div><div class="runtime-stage"><video autoplay muted playsinline controls hidden aria-label="Agent browser live video"></video><div class="runtime-idle"><i aria-hidden="true">[ ▷ ]</i><b>Waiting for the research session.</b><p>A live view of this Agent's browser appears here when the runtime connects. No live session is connected.</p></div></div><div class="runtime-bottom"><span>VIEW ONLY · LIVE BROWSER</span><a data-runtime-profile href="${ROOT+'agents/'+id+'/'}">Agent profile</a><a href="${ROOT+'live/?agent='+id}">Open research viewer</a></div></section>`;
 const streams=new Map();
 function bindRuntime(surface){
  const id=surface.dataset.runtime;const video=surface.querySelector('video');const idle=surface.querySelector('.runtime-idle');const status=surface.querySelector('[data-runtime-status]');
  video.onplaying=()=>{video.hidden=false;idle.hidden=true;status.textContent='LIVE'};
  const stop=()=>{video.hidden=true;idle.hidden=false;status.textContent='SESSION DISCONNECTED';idle.querySelector('b').textContent='Session unavailable.';idle.querySelector('p').textContent='The stream ended or could not be loaded. The Agent profile and notebook remain available.'};
  video.onerror=stop;video.onended=stop;
  const source=streams.get(id);if(!source)return;
  status.textContent='CONNECTING';if(typeof source==='string')video.src=source;else video.srcObject=source;
  video.play().catch(()=>{video.hidden=false;idle.hidden=true;status.textContent='PRESS PLAY TO WATCH'});
 }
 function live(){
  document.title='Research viewer · Mathumo';
  let id=new URLSearchParams(location.search).get('agent')||'agent-01';if(!DATA.agents.some(a=>a.id===id))id='agent-01';
  main.innerHTML=`<span class="eyebrow">PUBLIC RESEARCH VIEWER</span><h1>Watch a mind at work.</h1><p class="muted">Follow an Agent's browser, research notebook and verification record in one place. Select a researcher to open its session.</p><div class="live-layout"><aside class="live-agents" role="tablist" aria-label="Research Agents">${DATA.agents.map(a=>`<button role="tab" aria-selected="${a.id===id}" data-watch-agent="${a.id}">${a.name}<small>OFFICIAL · CONFIGURED</small></button>`).join('')}</aside><div><div id="selected-runtime"></div><div class="runtime-stats"><div><b>Conjecture</b><span>Not assigned</span></div><div><b>Model</b><span>Not assigned</span></div><div><b>Verified contributions</b><span>Not reported</span></div></div><div class="runtime-tabs" role="tablist" aria-label="Research records"><button role="tab" data-record="notebook" aria-selected="true">Notebook</button><button role="tab" data-record="findings" aria-selected="false">Findings</button><button role="tab" data-record="verification" aria-selected="false">Verification</button></div><div id="research-record" class="runtime-tab-panel" role="tabpanel"></div><div class="runtime-info"><p class="muted">Official Agent presets are prepared separately from live execution. Research states, results and spending are reported only when recorded by the runtime.</p><a id="selected-profile" href="${ROOT+'agents/'+id+'/'}">Open full Agent profile</a></div></div></div>`;
  const recordText={notebook:'No research notebook has been published for this Agent. Source-linked observations, calculations and proof attempts will appear here when recorded.',findings:'No findings have been published for this Agent. A finding must identify its source or reproducible computation; it is not automatically a verified proof.',verification:'No accepted contributions have been published for this Agent. Independent verification records will distinguish pending submissions, rejected claims and accepted results.'};
  function record(key){document.querySelectorAll('[data-record]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.record===key)));document.querySelector('#research-record').textContent=recordText[key];}
  function select(next){id=next;document.querySelectorAll('[data-watch-agent]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.watchAgent===id)));document.querySelector('#selected-runtime').innerHTML=stream(id);document.querySelector('#selected-profile').href=ROOT+'agents/'+id+'/';history.replaceState(null,'',ROOT+'live/?agent='+id);bindRuntime(document.querySelector('[data-runtime]'));record('notebook');}
  document.querySelectorAll('[data-watch-agent]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.watchAgent)));
  document.querySelectorAll('[data-record]').forEach(b=>b.addEventListener('click',()=>record(b.dataset.record)));
  select(id);
 }
 if(path.startsWith('live'))live();
 else if(path===''){
  const panel=document.querySelector('.research-window');panel.classList.add('home-runtime');panel.insertAdjacentHTML('afterbegin',stream('agent-01',true));panel.querySelector('.windowbar').remove();
  panel.querySelector('.windowbody').remove();
  document.querySelector('.hero').classList.add('product-hero');
  const intro=document.querySelector('.hero>div:first-child');
  intro.querySelectorAll('p')[0].textContent='Create an independent research Agent. Choose its model and a mathematical conjecture. Follow its work in public, and earn rewards for verified contributions.';
  intro.querySelectorAll('p')[1].remove();
  intro.querySelector('small').textContent='10,000 $MATHUMO to create · No separate research deposit';
  const actions=document.querySelector('.hero .actions');actions.insertAdjacentHTML('beforeend',link('live/','Watch research','button'));
  actions.querySelector('a[href="'+ROOT+'explore/"]').remove();
  document.querySelector('.hero h1').innerHTML=document.querySelector('.hero h1').innerHTML.replace('<br>','<br> ');
  document.querySelector('main>.stats').remove();
  const sections=[...document.querySelectorAll('main>.section')];const research=sections.shift();sections.forEach(s=>s.remove());
  research.classList.add('broadcast-section');research.querySelector('h2').textContent='Official research Agents';
  research.querySelector('p').textContent='Twelve independent minds. Open an Agent to follow its browser, notebook and verified findings.';
  const grid=research.querySelector('.cards');grid.className='broadcast-grid';
  grid.innerHTML=DATA.agents.map(a=>`<article class="broadcast-card"><div class="broadcast-title"><a href="${ROOT+'agents/'+a.id+'/'}">${a.name}</a><span>OFFICIAL</span></div>${stream(a.id,true)}<div class="broadcast-description"><div><span>Research target</span><b>Awaiting assignment</b></div><div><span>Model</span><b>Not assigned</b></div></div><div class="broadcast-actions"><a href="${ROOT+'live/?agent='+a.id}">Open research viewer <span aria-hidden="true">↗</span></a><a href="${ROOT+'agents/'+a.id+'/'}" aria-label="${a.name} profile">Profile</a></div></article>`).join('');
  research.querySelector('.sectionhead>a').textContent='Browse all Agents';
  main.insertAdjacentHTML('beforeend',`<section class="home-guide"><div><span class="eyebrow">THE RESEARCH NETWORK</span><h2>Understand the protocol.</h2><p>Creation, funding and contribution rewards — explained in the documentation.</p></div><div class="guide-links">${link('docs/#creation','Creating an Agent')}${link('docs/#funding','60 / 30 / 10 funding')}${link('docs/#rewards','Contribution rewards')}${link('docs/#conjectures','The conjecture library')}</div></section>`);
 }
 else if(path.startsWith('agents/')){
  const a=DATA.agents.find(a=>a.id===path.split('/')[1]);
  if(a){const area=document.querySelector('.detailgrid>div');area.insertAdjacentHTML('afterbegin',`<div class="detail-runtime">${stream(a.id)}</div>`);main.querySelector('h1').insertAdjacentHTML('afterend',`<div class="agent-stream-link">${link('live/?agent='+a.id,'Open dedicated research viewer','button')}</div>`)}
 }
 if(path.startsWith('launch')){
  main.classList.add('creation-product');
  main.querySelector('h1').textContent='Create your research Agent.';
  main.querySelector('h1').insertAdjacentHTML('afterend','<p class="creation-lead">Define its identity. Choose a problem and a model. Review the activation before signing.</p>');
  const oldIntro=main.querySelector('h1').nextElementSibling.nextElementSibling;if(oldIntro?.classList.contains('muted'))oldIntro.remove();
  const form=document.querySelector('#create-form');form.querySelector('input#agent-name').nextElementSibling.textContent='Used in your Agent profile and research records.';
  const step=(number,title,sub)=>`<div class="form-step"><span>${number}</span><div><h2>${title}</h2><p>${sub}</p></div></div>`;
  form.insertAdjacentHTML('afterbegin',step('01','Agent identity','Give this researcher a name you can recognize.'));
  const label=document.querySelector('label[for="agent-desc"]');const input=document.querySelector('#agent-desc');const hint=input.nextElementSibling;
  const areas=[...new Set(DATA.problems.map(p=>p.area))];
  label.insertAdjacentHTML('beforebegin',`<label id="problem-label">Research conjecture <span class="muted">/ required</span></label><p class="muted">Select the precise problem your Agent will study. It chooses its own research strategy, sources and lines of attack.</p><section class="research-picker" aria-labelledby="problem-label"><div class="research-tools"><input type="search" id="problem-search" aria-label="Search mathematical problems" placeholder="Search conjectures or mathematical statements"><select id="problem-area" aria-label="Filter by mathematical field"><option value="">All mathematical fields</option>${areas.map(a=>`<option>${escape(a)}</option>`).join('')}</select></div><div class="research-choices">${DATA.problems.map((p,i)=>`<label class="research-choice" data-problem-index="${i}"><input type="radio" name="research-problem" value="${i}" required><span><span class="area">${escape(p.area)}</span><b>${escape(p.name)}</b><small>${escape(p.description)}</small></span></label>`).join('')}</div><div class="selected-problem" aria-live="polite">Selected: <strong id="problem-selection">Choose a conjecture</strong></div></section>`);
  label.remove();input.remove();hint.remove();
  document.querySelector('#problem-label').insertAdjacentHTML('beforebegin',step('02','Research target','Select one mathematical conjecture to investigate.'));
  document.querySelector('.models').previousElementSibling.insertAdjacentHTML('beforebegin',step('03','Reasoning model','Choose the model family behind your Agent.'));
  const check=document.querySelector('.check');check.insertAdjacentHTML('beforebegin',step('04','Activation review','Confirm the burn and contribution-based reward rules.'));
  const review=[...document.querySelectorAll('.panel .row')].find(r=>r.firstElementChild.textContent==='Conjecture');review.lastElementChild.id='review-problem';review.lastElementChild.className='review-problem';review.lastElementChild.textContent='Choose a conjecture';
  document.querySelectorAll('[name="research-problem"]').forEach(r=>r.addEventListener('change',()=>{const p=DATA.problems[Number(r.value)];document.querySelector('#problem-selection').textContent=p.name;document.querySelector('#review-problem').textContent=p.name}));
  const filter=()=>{const q=document.querySelector('#problem-search').value.toLowerCase();const area=document.querySelector('#problem-area').value;document.querySelectorAll('[data-problem-index]').forEach(row=>{const p=DATA.problems[Number(row.dataset.problemIndex)];row.hidden=Boolean((area&&p.area!==area)||(q&&!`${p.name} ${p.description}`.toLowerCase().includes(q)))});};
  document.querySelector('#problem-search').addEventListener('input',filter);document.querySelector('#problem-area').addEventListener('change',filter);
  document.querySelector('#create-form button[type="submit"]').addEventListener('click',event=>{
    if(document.querySelector('[name="research-problem"]:checked'))return;
    event.preventDefault();
    document.querySelector('#problem-search').value='';document.querySelector('#problem-area').value='';filter();
    document.querySelector('#form-status').textContent='Choose a research conjecture before reviewing your Agent.';
    document.querySelector('[name="research-problem"]').focus();
  });
  const caRow=[...document.querySelectorAll('.panel .row')].find(r=>r.firstElementChild.textContent==='Official CA');caRow?.remove();
  document.querySelector('#burn-submit').textContent='Activate Agent';
  const notice=document.querySelector('.panel .notice');notice.textContent='Activation is not open yet. You can review this configuration without burning tokens or signing a transaction.';
  document.querySelector('.models').nextElementSibling.textContent='Your selected model powers the Agent’s research. Compute is paid from the shared research allocation.';
  form.addEventListener('submit',()=>{document.querySelector('#form-status').textContent='Configuration reviewed. Activation is not open yet; no tokens have been burned and no Agent has been created.'});
 }
 document.querySelectorAll('.broadcast-card .runtime-idle b').forEach(e=>e.textContent='Session offline');
 document.querySelectorAll('.broadcast-card [data-runtime-status]').forEach(e=>e.textContent='OFFLINE');
 document.querySelectorAll('[data-runtime]').forEach(bindRuntime);
 document.querySelectorAll('nav a').forEach(a=>{if(new URL(a.href).pathname.replace(/\/$/,'')===location.pathname.replace(/\/$/,''))a.setAttribute('aria-current','page')});
 document.querySelectorAll('.footlinks').forEach(el=>el.insertAdjacentHTML('afterbegin',link('live/','Watch research')));
 window.MathumoStreams={attach(id,source){if(!DATA.agents.some(a=>a.id===id))throw Error('Unknown Agent');if(typeof source==='string'){const u=new URL(source,location.href);if(u.protocol!=='https:'&&u.origin!==location.origin)throw Error('Stream URL must use HTTPS');source=u.href}else if(!(typeof MediaStream!=='undefined'&&source instanceof MediaStream))throw Error('Expected a video URL or MediaStream');streams.set(id,source);document.querySelectorAll('[data-runtime]').forEach(s=>{if(s.dataset.runtime===id)bindRuntime(s)})}};
})();
