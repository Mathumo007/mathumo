/* The research room follows the active HLS broadcast for this Agent. */
(() => {
  const origin='https://mathumo-screens.zaunmanx.chatgpt.site';
  for(const surface of document.querySelectorAll('[data-runtime]')){
    const root=origin+'/event/'+surface.dataset.runtime;
    let activeRoot=root,playlist=root+'/live.m3u8';
    const card=surface.closest('.live-broadcast-grid .broadcast-card');
    function announce(onAir){
      if(!card)return;
      const badge=card.querySelector('.broadcast-title span');
      if(badge)badge.textContent=onAir?'ON AIR':'OFF AIR';
      card.style.order=onAir?'-1':'0';
    }
    const stage=surface.querySelector('.runtime-stage');
    const panel=document.createElement('figure');
    panel.className='research-screen';
    const caption=document.createElement('figcaption');
    const label=document.createElement('b');
    label.textContent='Connecting to live browser';
    caption.append(label);
    const video=document.createElement('video');
    video.muted=true;video.autoplay=true;video.playsInline=true;video.hidden=true;
    video.setAttribute('aria-label','Live research browser');
    const message=document.createElement('p');
    message.className='live-wait';message.textContent='Checking broadcast...';
    panel.append(caption,video,message);stage.append(panel);
    surface.classList.add('has-research-screen');
    let decoder,attached=false,visible=false,pending=false,timer,version=0,lastStamp='';
    function status(title,body){
      label.textContent=title;label.classList.toggle('on-air',title==='Live browser');
      message.textContent=body;message.hidden=!body;
    }
    function detach(){
      attached=false;
      if(decoder){decoder.destroy();decoder=null;}
      video.pause();video.removeAttribute('src');video.load();video.hidden=true;
    }
    function offline(){
      if(attached)detach();
      status('Off air','This room opens automatically when the Agent is broadcasting.');
    }
    video.onended=offline;
    video.onplaying=()=>{if(attached){video.hidden=false;status('Live browser','');}};
    video.onwaiting=()=>{if(attached)status('Buffering live browser',video.hidden?'Connecting to the broadcast...':'');};
    function connect(){
      attached=true;
      status('Connecting to live browser','Joining the live broadcast...');
      if(window.Hls && Hls.isSupported()){
        decoder=new Hls({liveSyncDurationCount:4,liveMaxLatencyDurationCount:22,maxLiveSyncPlaybackRate:1.03,maxBufferLength:48,xhrSetup(xhr,address){if(address.includes('/live.m3u8'))xhr.open('GET',address.split('?')[0]+'?at='+Date.now(),true);}});
        decoder.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal){detach();status('Reconnecting','Reconnecting to the live broadcast...');}});
        decoder.loadSource(playlist);decoder.attachMedia(video);
      }else if(video.canPlayType('application/vnd.apple.mpegurl'))video.src=playlist;
      else {detach();status('Browser unsupported','Open this room in a browser that supports HLS video.');return;}
      video.play().catch(error=>{if(attached&&error.name==='NotAllowedError'){video.controls=true;video.hidden=false;status('Ready to play','');}});
    }
    async function poll(){
      clearTimeout(timer);
      if((!visible&&!card)||document.hidden||pending)return;
      pending=true;const current=version;
      try{
        let head=await fetch(root+'/live.m3u8',{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(6000)});
        let nextRoot=root;
        if(head.status===404 || head.headers.get('X-Video')==='ended'){
          nextRoot=origin+'/'+surface.dataset.runtime;
          head=await fetch(nextRoot+'/live.m3u8',{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(6000)});
        }
        if(version!==current||document.hidden)return;
        if(activeRoot!==nextRoot){if(attached)detach();activeRoot=nextRoot;playlist=nextRoot+'/live.m3u8';}
        if(head.status===404 || (head.ok && head.headers.get('X-Video')==='ended')){
          announce(false);
          const buffered=attached && !video.paused && video.buffered.length &&
            video.buffered.end(video.buffered.length-1)>video.currentTime+0.2;
          if(!buffered)offline();
        }
        else if(head.ok && head.headers.get('X-Video')==='live'){
          announce(true);
          if(!visible)return;
          if(!attached)connect();
          const phase=await fetch(activeRoot+'/screen',{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(3000)});
          const at=phase.headers.get('X-Captured');
          if(phase.ok && at && at!==lastStamp && phase.headers.get('X-Live')==='1'){
            lastStamp=at;document.dispatchEvent(new CustomEvent('mathumo-frame',{detail:{agent:surface.dataset.runtime,kind:'screen',at,text:phase.headers.get('X-Phase')}}));
          }
        }else if(!attached)status('Reconnecting','Checking the broadcast connection...');
      }catch{if(!attached&&version===current)status('Reconnecting','Checking the broadcast connection...');}
      finally{pending=false;if((visible||card)&&!document.hidden)timer=setTimeout(poll,visible?2000:6000);}
    }
    function visibility(){
      version++;clearTimeout(timer);
      if((!visible||document.hidden)&&attached)detach();
      if((visible||card)&&!document.hidden)poll();
    }
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visibility();},{rootMargin:'150px'}).observe(surface);
    document.addEventListener('visibilitychange',visibility);
  }
})();
