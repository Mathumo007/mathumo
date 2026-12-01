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
      cards.forEach(card => card.classList.toggle('focused-broadcast',card === target));
      target.scrollIntoView({block:'start'});
      target.querySelector('.broadcast-title a').focus({preventScroll:true});
      history.replaceState(null,'','?agent=' + encodeURIComponent(target.dataset.broadcastAgent));
    };
    label.append(select);
    main.querySelector('.live-broadcast-grid').before(label);
  }

  if (section === 'agents') {
    const grid = main.querySelector('.detailgrid');
    if (!grid) return;
    const report = grid.querySelector('.agent-activity');
    const timestamp = report.nextElementSibling;
    grid.querySelector('aside').prepend(report,timestamp);
    const viewer = grid.querySelector('.detail-runtime');
    const notebook = grid.firstElementChild.querySelector('.panel');
    const findings = grid.firstElementChild.querySelector('.section');
    const targets = [[viewer,'Computation log'],[report,'Session report'],[notebook,'Notebook'],[findings,'Findings']];
    targets.forEach(([target],i) => {target.id = ['browser','session','notebook','findings'][i]});
    grid.before(jumpList('Agent detail sections',targets));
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
