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
      entries(report.notes,'The first research note will appear here after publication.');
    contributions.innerHTML = '<h2>Findings &amp; verification</h2><h3>Working findings</h3>' +
      entries(report.findings,'No findings published.') + '<h3>Verified results</h3>' +
      entries(report.verified,'No verified result published for this Agent.');
    funding.innerHTML = rows([['Owner category','Official'],['Creator rewards','Excluded'],
      ['Research funding','Shared 30% allocation'],['Funding received (USD)',report.fundedUsd],
      ['Compute spent (USD)',report.spentUsd],['Available balance (USD)',report.balanceUsd]]);
  }
  const cfg=DATA.agents.find(a=>a.id===agentId);
  render({conjecture:cfg.problem,model:cfg.model,state:'Loading journal'});
  document.addEventListener('mathumo-report',event=>{
    const report=event.detail;
    if(report.agent!==agentId)return;
    render(report);
    receipt.replaceChildren(document.createTextNode('Report updated '+report.updatedAt+' '));
    const link=document.createElement('a');
    link.href='https://github.com/dellmodrun/mathumo/tree/research-data/'+agentId+'/runs';
    link.textContent='Execution archive';receipt.append(link);
  });
})();
