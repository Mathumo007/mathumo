/* Compare capture timestamps before downloading another browser frame. */
(() => {
  const origin='https://mathumo-screens.zaunmanx.chatgpt.site';
  for(const surface of document.querySelectorAll('[data-runtime]')){
    const url=origin+'/'+surface.dataset.runtime;
    const stage=surface.querySelector('.runtime-stage');
    const panel=document.createElement('figure');
    panel.className='research-screen';panel.hidden=true;
    const img=document.createElement('img');img.alt='Browser screen captured from '+surface.dataset.runtime;
    let imageSurface=img;
    if(surface.closest('.broadcast-card')){
      imageSurface=document.createElement('a');imageSurface.href=ROOT+'agents/'+surface.dataset.runtime+'/#browser';imageSurface.append(img);
    }
    const caption=document.createElement('figcaption');
    const state=document.createElement('b'),time=document.createElement('time');
    caption.append(state,time);
    const replay=document.createElement('video');replay.controls=true;replay.playsInline=true;replay.hidden=true;replay.preload='none';
    const controls=document.createElement('div');controls.className='screen-tools';
    const phase=document.createElement('span'),button=document.createElement('button');
    button.type='button';button.textContent='Watch recording';button.hidden=true;
    controls.append(phase,button);panel.append(caption,imageSurface,replay,controls);stage.append(panel);
    let inView=false,pending=false,timer,stamp='',objectURL='',run='',recording='',lastReplayCheck=0,playing=false;
    function stopReplay(){
      playing=false;replay.pause();replay.removeAttribute('src');replay.load();
      replay.hidden=true;imageSurface.hidden=false;button.textContent='Watch recording';
    }
    button.onclick=()=>{
      if(playing){stopReplay();return;}
      playing=true;imageSurface.hidden=true;replay.hidden=false;replay.src=url+'/replay?run='+encodeURIComponent(recording);
      button.textContent='Back to screen';replay.play().catch(()=>{});
    };
    replay.onerror=()=>{if(playing){stopReplay();phase.textContent='Recording unavailable';}};
    async function poll(){
      clearTimeout(timer);if(!inView||document.hidden||pending)return;pending=true;
      let interval=5000;
      try {
        const head=await fetch(url+'/screen',{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(5500)});
        if(!head.ok)return;
        let headers=head.headers;
        if(stamp!==headers.get('X-Captured')){
          const response=await fetch(url+'/screen',{cache:'no-store',signal:AbortSignal.timeout(6500)});
          if(!response.ok)return;
          const next=URL.createObjectURL(await response.blob());
          const probe=new Image();probe.src=next;
          try { await probe.decode(); } catch {URL.revokeObjectURL(next);return;}
          img.src=next;if(objectURL)URL.revokeObjectURL(objectURL);objectURL=next;
          headers=response.headers;stamp=headers.get('X-Captured');run=headers.get('X-Run');
          phase.textContent=headers.get('X-Phase')||'Research session';
          time.dateTime=stamp;time.textContent=new Date(stamp).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
          panel.hidden=false;surface.classList.add('has-research-screen');
        }
        const live=headers.get('X-Live')==='1' && Date.now()-Date.parse(stamp)<18000;
        state.textContent=live?'Live screen':'Last captured frame';state.classList.toggle('on-air',live);
        interval=live?950:6000;
        if(!playing && (Date.now()-lastReplayCheck>20000 || (!live && recording!==run))){
          lastReplayCheck=Date.now();
          const res=await fetch(url+'/replay',{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(5000)});
          if(res.ok){recording=res.headers.get('X-Run');button.hidden=false;button.textContent=recording===run?'Watch recording':'Previous recording';}
        }
      }catch{if(stamp){state.textContent='Last captured frame';state.classList.remove('on-air');}}
      finally{pending=false;if(inView&&!document.hidden)timer=setTimeout(poll,interval);}
    }
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)poll();else clearTimeout(timer);},{rootMargin:'180px'}).observe(surface);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else poll();});
  }
})();
