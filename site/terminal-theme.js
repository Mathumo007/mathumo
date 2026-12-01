/* Presentation layer only. Stream sources must come from the research service. */
(()=>{
  const isHome=path==='';
  document.body.classList.toggle('home-terminal',isHome);
  const nav=document.querySelector('.nav nav');
  nav.innerHTML=[['','00','overview'],['explore/','01','agents'],['docs/#research','02','research'],['docs/#funding','03','funding'],['launch/','04','create'],['docs/','05','manual']].map(([p,n,t])=>`<a href="${ROOT+p}" ${(!p&&isHome)||(p==='explore/'&&path.startsWith('explore'))||(p==='launch/'&&path.startsWith('launch'))||(p==='docs/'&&path.startsWith('docs'))?'aria-current="page"':''}><b>${n}</b>${t}</a>`).join('');
  const x=document.createElement('a');x.className='social';x.href='https://x.com/mathumotech';x.target='_blank';x.rel='noopener';x.setAttribute('aria-label','Mathumo on X');x.textContent='x';nav.after(x);
  document.querySelector('.brand').setAttribute('aria-label','Mathumo home');
  function command(text,tail='RESEARCH NETWORK'){return `<div class="terminal-command"><span>~/mathumo</span><i>›</i><b>${text}</b><span>${tail}</span></div>`}
  const streamMarkup=(id,detail=false)=>`<section class="live-shell ${detail?'detail-stream':''}" aria-label="Agent runtime livestream"><div class="live-bar"><b>AGENT RUNTIME / VIEW ONLY</b><span data-stream-label>${id.toUpperCase()}</span><span data-stream-state>AWAITING STREAM</span></div>${detail?'':`<div class="live-tabs" role="tablist" aria-label="Select Agent livestream">${DATA.agents.map(a=>`<button type="button" role="tab" aria-selected="${a.id===id}" data-stream-agent="${a.id}">${a.id.replace('agent-','AGENT ')}</button>`).join('')}</div>`}<div class="live-viewport"><video data-stream-video autoplay muted playsinline controls hidden aria-label="Live Agent browser"></video><div class="live-wait"><div class="live-symbol" aria-hidden="true">[ ▷ ]</div><h3 data-stream-title>Waiting for ${id}.</h3><p data-stream-message>The research runtime will appear here when a live session is connected. No session is currently connected.</p></div><i class="live-corner"></i><i class="live-corner"></i><i class="live-corner"></i><i class="live-corner"></i></div><div class="live-status"><span>VIDEO / BROWSER CAPTURE</span><a data-stream-profile href="${ROOT+'agents/'+id+'/'}">Agent profile</a><span data-stream-transport>DISCONNECTED</span></div></section>`;
  if(isHome){
    const hero=document.querySelector('.hero');const left=hero.firstElementChild;left.classList.add('hero-console');
    left.insertAdjacentHTML('afterbegin',command('network status --overview')+'<div class="wordmark" aria-hidden="true">mathumo<span>.</span></div>');
    const right=hero.querySelector('.research-window');right.querySelector('.windowbar').remove();right.insertAdjacentHTML('afterbegin',streamMarkup('agent-01'));
    hero.querySelector('h1').innerHTML=hero.querySelector('h1').innerHTML.replace('<br>',' ');
    document.querySelector('.hero .eyebrow').textContent='AUTONOMOUS MATHEMATICAL RESEARCH';
    main.insertAdjacentHTML('beforeend','<div class="bottom-terminal"><span>MATHUMO / 12 OFFICIAL PRESETS</span><span>CA: TBA · CREATOR REWARDS 60% · RESEARCH 30% · OPERATIONS 10%</span></div>');
  }else{
    const title=path.startsWith('launch')?'agent create --configure':path.startsWith('explore')?'agents list --all':path.startsWith('docs')?'manual open --protocol':'agent inspect --research';
    main.insertAdjacentHTML('afterbegin',command(title));
    if(path.startsWith('agents/')){
      const id=DATA.agents.some(a=>a.id===path.split('/')[1])?path.split('/')[1]:'agent-01';
      document.querySelector('.detailgrid>div')?.insertAdjacentHTML('afterbegin',streamMarkup(id,true));
    }
  }
  function connectSurface(surface,id){
    const video=surface.querySelector('video');
    const wait=surface.querySelector('.live-wait');
    function state(label,message){surface.querySelector('[data-stream-state]').textContent=label;surface.querySelector('[data-stream-message]').textContent=message}
    surface.dataset.selectedAgent=id;
    surface.querySelector('[data-stream-label]').textContent=id.toUpperCase();
    surface.querySelector('[data-stream-title]').textContent='Waiting for '+id+'.';
    surface.querySelector('[data-stream-profile]').href=ROOT+'agents/'+id+'/';
    surface.querySelectorAll('[data-stream-agent]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.streamAgent===id)));
    video.pause();video.removeAttribute('src');video.srcObject=null;video.load();video.hidden=true;wait.hidden=false;
    surface.querySelector('[data-stream-transport]').textContent='DISCONNECTED';
    state('AWAITING STREAM','The research runtime will appear here when a live session is connected. No session is currently connected.');
  }
  document.querySelectorAll('.live-shell').forEach(surface=>{
    const id=surface.querySelector('[data-stream-agent][aria-selected=true]')?.dataset.streamAgent||path.split('/')[1]||'agent-01';
    connectSurface(surface,id);
    surface.querySelectorAll('[data-stream-agent]').forEach(b=>b.addEventListener('click',()=>connectSurface(surface,b.dataset.streamAgent)));
    surface.querySelector('.live-tabs')?.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      const tabs=[...surface.querySelectorAll('[data-stream-agent]')];
      const index=tabs.indexOf(document.activeElement);if(index<0)return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      tabs[next].focus();tabs[next].click();
    });
  });
  /* A future authenticated runtime adapter can supply a real MediaStream or
     same-origin/HTTPS browser-video URL. This function never invents a feed. */
  window.MathumoStreams={attach(agentId,source){
    if(!DATA.agents.some(a=>a.id===agentId))throw Error('Unknown Agent');
    const isMedia=typeof MediaStream!=='undefined'&&source instanceof MediaStream;
    if(!isMedia){const url=new URL(source,location.href);if(url.protocol!=='https:'&&url.origin!==location.origin)throw Error('An HTTPS stream is required');source=url.href}
    document.querySelectorAll('.live-shell').forEach(surface=>{
      if(surface.dataset.selectedAgent!==agentId)return;
      const video=surface.querySelector('video');const wait=surface.querySelector('.live-wait');
      video.onplaying=()=>{wait.hidden=true;video.hidden=false;surface.querySelector('[data-stream-state]').textContent='LIVE';surface.querySelector('[data-stream-transport]').textContent='CONNECTED'};
      const stopped=()=>{video.hidden=true;wait.hidden=false;surface.querySelector('[data-stream-title]').textContent='Stream unavailable.';surface.querySelector('[data-stream-message]').textContent='The session ended or could not be loaded. Research records remain available in the Agent profile.';surface.querySelector('[data-stream-state]').textContent='DISCONNECTED';surface.querySelector('[data-stream-transport]').textContent='DISCONNECTED'};
      video.onerror=stopped;video.onended=stopped;
      if(isMedia)video.srcObject=source;else video.src=source;
      surface.querySelector('[data-stream-state]').textContent='CONNECTING';
      video.play().catch(()=>{surface.querySelector('[data-stream-title]').textContent='Playback needs your permission.';surface.querySelector('[data-stream-message]').textContent='Use the video controls to start the connected session.';video.hidden=false});
    });
  }};
})();
