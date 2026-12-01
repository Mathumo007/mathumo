/* Marching squares on an evolving scalar field, drawn only while the hero is visible. */
(() => {
  const canvas = document.querySelector('.hero-field');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const edges = [[],[3,0],[0,1],[3,1],[1,2],[3,2,0,1],[0,2],[3,2],
                 [2,3],[0,2],[0,3,1,2],[1,2],[1,3],[0,1],[3,0],[]];
  let frame, visible = false, phase = 0, last = 0;
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    if (canvas.width !== Math.round(w*scale) || canvas.height !== Math.round(h*scale)) {
      canvas.width = Math.round(w*scale); canvas.height = Math.round(h*scale);
    }
    ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h);
    const step = w < 600 ? 17 : 24;
    const cols = Math.ceil(w/step)+1, rows = Math.ceil(h/step)+1;
    const values = new Float32Array(cols*rows);
    for (let j=0;j<rows;j++) for (let i=0;i<cols;i++) {
      const x=(i*step-w/2)/230,y=j*step/180;
      values[j*cols+i]=Math.cos(x*1.7+.75*Math.sin(1.6*y+phase))+
        .56*Math.cos(2.4*y+.8*x-phase*.7)+.25*Math.sin(3*x-1.3*y+phase*.5);
    }
    ctx.lineWidth=.85;ctx.strokeStyle='#62626d';ctx.beginPath();
    for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
      const k=j*cols+i,v=[values[k],values[k+1],values[k+cols+1],values[k+cols]];
      const lo=Math.ceil(Math.min(...v)*9),hi=Math.floor(Math.max(...v)*9);
      for(let n=lo;n<=hi;n++){
        const t=n/9, mask=(v[0]>t?1:0)|(v[1]>t?2:0)|(v[2]>t?4:0)|(v[3]>t?8:0);
        edges[mask].forEach((edge,idx)=>{
          const f=(t-v[edge])/(v[(edge+1)%4]-v[edge]);
          const px=i+(edge===0?f:edge===1?1:edge===2?1-f:0);
          const py=j+(edge===0?0:edge===1?f:edge===2?1:1-f);
          if(idx%2) ctx.lineTo(px*step,py*step); else ctx.moveTo(px*step,py*step);
        });
      }
    }
    ctx.stroke();
  }
  function animate(now){
    if(now-last>=50){phase+=Math.min((now-last)/1000,.1)*.32;last=now;draw();}
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    cancelAnimationFrame(frame);draw();last=performance.now();
    if(visible && !motion.matches && !document.hidden) frame=requestAnimationFrame(animate);
  }
  new ResizeObserver(draw).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
})();
