/* Page-specific workspaces, applied after the shared navigation and report renderers. */
(() => {
  const section = path.split('/')[0];
  if (!section) return;
  main.dataset.workspace = section;
  function jumpList(title, targets) {
    const nav = document.createElement('nav');
    nav.className = 'workspace-jumps';
    nav.setAttribute('aria-label', title);
    for (const [target, label] of targets) {
      const anchor = document.createElement('a');
      anchor.href = '#' + target.id;
      anchor.textContent = label;
      nav.append(anchor);
    }
    return nav;
  }

  if (section === 'launch') {
    // Keep configuration choices during same-tab navigation. Consent is per review.
    const form = main.querySelector('#create-form');
    const name = form.querySelector('#agent-name');
    const draftKey = 'mathumo:agent-draft:1';
    let draft;
    try { draft = JSON.parse(sessionStorage.getItem(draftKey)); } catch {}
    if (draft && typeof draft === 'object') {
      if (typeof draft.name === 'string') {
        name.value = draft.name.slice(0,32);
        name.dispatchEvent(new Event('input'));
      }
      const model = [...form.querySelectorAll('button[data-model-id]')].find(el=>el.dataset.modelId===draft.model);
      model?.click();
      const problem = [...form.querySelectorAll('[data-problem-index]')].find(el=>el.querySelector('b').textContent===draft.problem);
      problem?.querySelector('input').click();
    }
    function saveDraft() {
      const model=form.querySelector('button[data-model-id][aria-pressed="true"]');
      const problem=form.querySelector('[name=research-problem]:checked');
      try { sessionStorage.setItem(draftKey,JSON.stringify({name:name.value,model:model?.dataset.modelId,problem:problem?.closest('label').querySelector('b').textContent})); } catch {}
    }
    form.addEventListener('input',saveDraft);
    form.addEventListener('click',e=>{if(e.target.closest('button[data-model-id]'))saveDraft()});
    const steps = [...main.querySelectorAll('.form-step')];
    const targets = steps.map((step, index) => {
      step.id = 'step-' + (index + 1);
      return [step, step.querySelector('h2').textContent];
    });
    main.querySelector('.create-layout').before(jumpList('Creation steps', targets));
  }

  if (section === 'docs') {
    const nav = main.querySelector('.docnav');
    nav.insertAdjacentHTML('afterbegin','<h2>Contents</h2>');
    const links = [...nav.querySelectorAll('a')];
    function markSection() {
      const current = links.filter(a => document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top < 130).pop() || links[0];
      for (const link of links) {
        if (link === current) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }
    document.addEventListener('scroll', markSection, {passive:true});
    markSection();
  }

  if (section === 'live') {
    const requested=new URL(location.href).searchParams.get('agent');
    if(requested && DATA.agents.some(a=>a.id===requested)){
      location.replace(ROOT+'agents/'+requested+'/#browser');return;
    }
    const cards = [...main.querySelectorAll('[data-broadcast-agent]')];
    const label = document.createElement('label');
    label.className = 'viewer-picker';
    label.textContent = 'Find a research window ';
    const select = document.createElement('select');
    select.add(new Option('Choose an Agent', ''));
    for (const card of cards) select.add(new Option(card.querySelector('.broadcast-title a').textContent,card.id));
    const focused = cards.find(card => card.classList.contains('focused-broadcast'));
    if (focused) select.value = focused.id;
    select.onchange = () => {
      const target = document.getElementById(select.value);
      if (!target) return;
      location.assign(ROOT+'agents/'+target.dataset.broadcastAgent+'/#browser');
    };
    label.append(select);
    main.querySelector('.live-broadcast-grid').before(label);
  }

  if (section === 'agents') {
    const grid = main.querySelector('.detailgrid');
    if (!grid) return;
    const left=grid.firstElementChild,aside=grid.querySelector('aside');
    const report=grid.querySelector('.agent-activity'), receipt=report.nextElementSibling;
    const viewer=grid.querySelector('.detail-runtime'), notebook=left.querySelector('.panel:not(.agent-activity)');
    const findings=left.querySelector('.section'),reading=left.querySelector('.agent-reading'),costs=aside.querySelector('.panel');
    function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
    const log=node('section','lab-log'),feed=node('ol','lab-events'),writing=node('section','lab-writing'),meter=node('p','lab-meter');
    viewer.id='browser';log.id='log';log.append(node('h2','','Research log'),feed);
    const tabs=node('nav','lab-tabs');tabs.setAttribute('aria-label','Research records');
    const records=node('div','lab-records');
    const panes={findings,writing,notebook,costs,session:report};
    const labels={findings:'Findings',writing:'Writing',notebook:'Notebook',costs:'Costs',session:'Session'};
    grid.classList.add('agent-lab');grid.replaceChildren(viewer,log,tabs,records);
    for(const [id,content] of Object.entries(panes)){
      const link=node('a','',labels[id]);link.href='#'+id;tabs.append(link);
      content.id=id;records.append(content);
    }
    if(reading)notebook.after(reading);
    costs.append(meter);records.append(receipt);
    function activate(){
      const id=location.hash.slice(1) in panes?location.hash.slice(1):'findings';
      for(const [key,content] of Object.entries(panes))content.hidden=key!==id;
      for(const a of tabs.children){if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
      if(reading)reading.style.display=id==='notebook'?'':'none';
      receipt.style.display=id==='session'?'':'none';
    }
    tabs.addEventListener('click',event=>{
      const link=event.target.closest('a');
      if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();history.pushState(null,'',link.hash);activate();
    });
    addEventListener('hashchange',activate);addEventListener('popstate',activate);activate();
    const events=new Map();
    function add(e){
      if(!e.text)return;
      const key=[e.at,e.kind,e.text].join('|');events.set(key,e);
    }
    function paint(){
      feed.replaceChildren();
      for(const e of [...events.values()].sort((a,b)=>(b.at||'').localeCompare(a.at||'')).slice(0,60)){
        const li=node('li'),time=node('time'),kind=node('b','',e.kind),body=node('span','',e.text);
        time.textContent=e.at?new Date(e.at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'}):'';
        if(e.url){try{const u=new URL(e.url);if(u.protocol==='https:'){const a=node('a','',u.hostname);a.href=u.href;a.target='_blank';a.rel='noopener';body.append(' ',a);}}catch{}}
        li.append(time,kind,body);feed.append(li);
      }
      if(!feed.children.length)feed.append(node('li','','Waiting for the session journal.'));
    }
    writing.append(node('h2','','Session write-up'),node('p','','Loading the latest published experiment.'));
    paint();
    document.addEventListener('mathumo-frame',({detail})=>{if(detail.agent===path.split('/')[1]){add(detail);paint();}});
    document.addEventListener('mathumo-evidence',({detail:d})=>{
      for(const e of d.events||[])add(e);
      if(!d.events?.length)for(const r of d.references||[])add({kind:'read',text:r.title,url:r.url});
      add({at:d.createdAt,kind:'check',text:'Completed cases '+d.caseIndexStart+' through '+(d.caseIndexEndExclusive-1)+'.'});paint();
      writing.replaceChildren(node('h2','','Session write-up'),node('h3','',d.writing?.title||d.problem));
      const paragraphs=d.writing?.body||[d.task,'Tested '+d.cases.length+' inputs. Case '+d.followup.index+' was selected for a neighbouring-case check.'];
      for(const text of paragraphs){
        const line=text.includes('Its recorded output was ')&&d.observationText
          ? 'The model selected case '+d.followup.index+' for closer inspection. '+d.observationText : text;
        writing.append(node('p','',line));
      }
      const source=node('a','','Open execution record');source.href=d.runUrl;source.target='_blank';source.rel='noopener';writing.append(source);
      meter.textContent=Number.isFinite(d.cpuWallSeconds)?'Measured case computation: '+d.cpuWallSeconds.toPrecision(3)+' seconds. Inference and browser time are excluded.':'';
    });
  }

  if (section === 'token' || section === 'treasury') {
    const cards = main.querySelector('.allocation-cards');
    if (cards) {
      const bar = document.createElement('div');
      bar.className = 'funding-strip';
      bar.setAttribute('aria-hidden','true');
      for (const card of cards.children) {
        const segment = document.createElement('span');
        segment.style.flexGrow = parseFloat(card.querySelector('b').textContent);
        bar.append(segment);
      }
      cards.before(bar);
    }
  }
})();
