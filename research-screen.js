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
    const stream=document.createElement('video');
    stream.autoplay=true;stream.muted=true;stream.playsInline=true;stream.hidden=true;
    stream.setAttribute('aria-label','Live research browser');
    if(imageSurface.tagName==='A')imageSurface.append(stream);else imageSurface.after(stream);
    let decoder,attached=false,checking=false,lastVideoActivity=0;
    let lastPlayhead=-1;
    stream.ontimeupdate=()=>{
      if(stream.currentTime!==lastPlayhead){lastPlayhead=stream.currentTime;lastVideoActivity=Date.now();}
    };
    stream.onended=()=>{if(attached)detach();};
    function detach(){
      attached=false;
      if(decoder){decoder.destroy();decoder=null;}
      stream.pause();stream.removeAttribute('src');stream.load();stream.hidden=true;
      if(!playing){img.hidden=false;imageSurface.hidden=false;}
    }
    stream.onwaiting=()=>{if(attached){state.textContent='Buffering live browser';state.classList.remove('on-air');}};
    stream.onplaying=()=>{if(!attached)return;readingShot.hidden=true;stream.hidden=false;img.hidden=true;panel.hidden=false;
      surface.classList.add('has-research-screen');state.textContent='Live browser';state.classList.add('on-air');button.hidden=true;};
    async function liveVideo(){
      if(checking||!inView||document.hidden)return;
      checking=true;
      try{
        const playlist=url+'/live.m3u8';
        const response=await fetch(playlist,{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(5000)});
        if(!response.ok)return;
        if(response.headers.get('X-Video')!=='live'){
          if(attached && (stream.ended || (stream.readyState<3 && Date.now()-lastVideoActivity>15000)))detach();
          return;
        }
        if(!inView||document.hidden)return;
        if(attached)return;
        if(playing)stopReplay();
        lastVideoActivity=Date.now();attached=true;imageSurface.hidden=false;
        if(window.Hls && Hls.isSupported()){
          decoder=new Hls({liveSyncDurationCount:6,liveMaxLatencyDurationCount:22,maxLiveSyncPlaybackRate:1.03,maxBufferLength:48,xhrSetup(xhr,address){if(address.includes('/live.m3u8'))xhr.open('GET',address.split('?')[0]+'?at='+Date.now(),true)}});
          decoder.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)detach();});
          decoder.loadSource(playlist);decoder.attachMedia(stream);
        }else if(stream.canPlayType('application/vnd.apple.mpegurl')){stream.src=playlist;}
        else{detach();return;}
        stream.play().catch(()=>{stream.controls=true;stream.hidden=false;});
      }catch{}finally{checking=false;}
    }
    const readingShot=new Image();readingShot.alt='Reference page opened by this Agent';
    readingShot.hidden=true;
    if(imageSurface.tagName==='A')imageSurface.append(readingShot);else imageSurface.after(readingShot);
    let lastReading,loadedReading='',readingRequest='';
    document.addEventListener('mathumo-report',({detail})=>{
      if(detail.agent!==surface.dataset.runtime||!detail.lastReading)return;
      lastReading=detail.lastReading;
      if(readingRequest===lastReading.run)return;
      readingRequest=lastReading.run;
      readingShot.onload=()=>{loadedReading=readingRequest;};
      readingShot.onerror=()=>{readingRequest='';loadedReading='';};
      readingShot.src='https://raw.githubusercontent.com/dellmodrun/mathumo/research-data/'+encodeURIComponent(detail.agent)+'/last-reading.jpg?run='+encodeURIComponent(readingRequest);
    });
    function readingPreview(show){
      readingShot.hidden=!show;
      if(!playing){img.hidden=show||(attached&&!stream.hidden);}
      if(show){
        state.textContent='Offline / last research visit';state.classList.remove('on-air');
        phase.textContent=lastReading.title;
        time.textContent=new Date(lastReading.captured).toLocaleString();
      }
    }
    function stopReplay(){
      playing=false;replay.pause();replay.removeAttribute('src');replay.load();
      replay.hidden=true;imageSurface.hidden=false;button.textContent='Watch recording';
    }
    button.onclick=()=>{
      if(playing){stopReplay();return;}
      playing=true;readingShot.hidden=true;imageSurface.hidden=true;replay.hidden=false;replay.src=url+'/replay?run='+encodeURIComponent(recording);
      button.textContent='Back to screen';replay.play().catch(()=>{});
    };
    replay.onerror=()=>{if(playing){stopReplay();phase.textContent='Recording unavailable';}};
    async function poll(){
      clearTimeout(timer);if(!inView||document.hidden||pending)return;pending=true;
      let interval=3500;void liveVideo();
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
          document.dispatchEvent(new CustomEvent('mathumo-frame',{detail:{agent:surface.dataset.runtime,kind:'screen',at:stamp,text:phase.textContent}}));
          time.dateTime=stamp;time.textContent=new Date(stamp).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
          panel.hidden=false;surface.classList.add('has-research-screen');
        }
        const live=headers.get('X-Live')==='1' && Date.now()-Date.parse(stamp)<18000;
        const advancing=attached&&!stream.paused&&!stream.hidden&&stream.readyState>=3&&Date.now()-lastVideoActivity<4000;
        state.textContent=playing?'Session replay':attached?(advancing?'Live browser':'Buffering live browser'):live?'Recent research frame':'Offline / last captured frame';
        state.classList.toggle('on-air',advancing);
        if(advancing && live){
          const status=surface.querySelector('[data-runtime-status]');
          if(status)status.textContent=headers.get('X-Phase')||'Research session';
        }
        readingPreview(!live&&!attached&&!playing&&!!loadedReading&&loadedReading===run);
        if(!playing&&!attached&&!live)button.textContent='Watch recording';
        interval=live?1400:3500;
        if(!attached && !playing && (Date.now()-lastReplayCheck>20000 || (!live && recording!==run))){
          lastReplayCheck=Date.now();
          const res=await fetch(url+'/replay',{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(5000)});
          if(res.ok){recording=res.headers.get('X-Run');button.hidden=false;button.textContent=recording===run?'Watch recording':'Previous recording';}
        }
      }catch{if(stamp){state.textContent='Last captured frame';state.classList.remove('on-air');}}
      finally{pending=false;if(inView&&!document.hidden)timer=setTimeout(poll,interval);}
    }
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)poll();else{clearTimeout(timer);if(attached)detach();}},{rootMargin:'180px'}).observe(surface);
    document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);if(attached)detach();}else poll();});
  }
})();
