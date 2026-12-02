(() => {
  const field = document.querySelector('.hero-field');
  const image = document.querySelector('img.hero-emblem');
  if (!field || !image) return;
  const hero = field.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame = 0;
  let last = 0;
  let targetX = 0, targetY = 0, x = 0, y = 0;
  let faces = [], silver, emblem;
  const clamp = n => Math.max(-1, Math.min(1, n));

  // Draw a single viewport-sized field. Text and cards remain on their own layers.
  const canvas = document.createElement('canvas');
  canvas.className = 'home-flow';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (ctx) {
    document.body.classList.add('has-home-flow');
    document.body.prepend(canvas);
    let width, height, phase = 0, lastDraw = 0, loop = 0;
    const strokes = [];
    function resize() {
      width = canvas.clientWidth; height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      strokes.length = 0;
      for (let side = 0; side < 2; side++) {
        const edge = side ? width : 0;
        const grad = ctx.createLinearGradient(edge, 0, width * .5, 0);
        grad.addColorStop(0, 'rgba(180,180,191,.60)');
        grad.addColorStop(.44, 'rgba(168,166,178,.43)');
        grad.addColorStop(.82, 'rgba(140,139,153,.13)');
        grad.addColorStop(1, 'rgba(140,139,153,0)');
        strokes.push(grad);
      }
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, width, height);
      const narrow = width < 680;
      const count = narrow ? 14 : 25;
      const reach = width * (narrow ? .48 : .46);
      const step = narrow ? 14 : 18;
      const scroll = Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
      ctx.globalAlpha = 1 - .65 * scroll;
      for (let side = 0; side < 2; side++) {
        ctx.strokeStyle = strokes[side];
        ctx.lineWidth = narrow ? .85 : 1;
        ctx.beginPath();
        for (let n = 0; n < count; n++) {
          const band = n / (count - 1);
          for (let py = -step; py < height + step; py += step) {
            const t = py / height;
            const bend = Math.sin(t * 6.6 + side * 2.4 + phase + band * 1.5);
            const ripple = Math.sin(t * 11.4 - phase * .78 + band * 2.3 + side);
            const edge = reach * (-.40 + band * 1.15 + .22 * bend + .08 * ripple);
            const px = side ? width - edge : edge;
            if (py === -step) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
    }
    function animate(now) {
      if (now - lastDraw >= 1000 / 60 - 1) {
        phase += Math.min(now - lastDraw, 60) * .00046;
        lastDraw = now;
        draw();
      }
      loop = requestAnimationFrame(animate);
    }
    function motion() {
      cancelAnimationFrame(loop);
      if (document.hidden) return;
      draw();
      if (!reduce.matches) {
        lastDraw = performance.now();
        loop = requestAnimationFrame(animate);
      }
    }
    new ResizeObserver(resize).observe(canvas);
    reduce.addEventListener('change', motion);
    document.addEventListener('visibilitychange', motion);
    window.addEventListener('pageshow', motion);
    resize(); motion();
  }

  // Rotate the same extruded vertices used to draw the no-script image.
  function paint() {
    if (!emblem) return;
    const yaw = x * .42, pitch = -y * .30;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    for (const face of faces) {
      face.element.setAttribute('points', face.vertices.map(([vx,vy,vz]) => {
        const rx = vx*cy + vz*sy, rz = vz*cy - vx*sy;
        const ry = vy*cp - rz*sp, depth = vy*sp + rz*cp;
        const perspective = 900/(900-depth);
        return (203+rx*perspective).toFixed(2)+','+(121+ry*perspective).toFixed(2);
      }).join(' '));
    }
    silver.setAttribute('gradientTransform','rotate('+(x*22+y*8)+' .5 .5)');
    emblem.style.transform='translate3d('+(x*11)+'px,'+(y*7)+'px,0)';
  }
  function tick(now) {
    const dt = Math.min((now-last)/1000,.08);
    last=now;
    const ease = 1-Math.exp(-dt*11);
    x+=(targetX-x)*ease; y+=(targetY-y)*ease;
    if (Math.abs(x-targetX)+Math.abs(y-targetY)<.001) {
      x=targetX;y=targetY;frame=0;paint();return;
    }
    paint();
    frame=requestAnimationFrame(tick);
  }
  function wake() {
    if (frame || !emblem || !visible || document.hidden || reduce.matches) return;
    last=performance.now();frame=requestAnimationFrame(tick);
  }
  function reset() { targetX=0;targetY=0;wake(); }
  function sync() {
    const paused = !visible || document.hidden || reduce.matches;
    field.classList.toggle('is-paused',paused);
    if (paused) {
      cancelAnimationFrame(frame);frame=0;x=y=targetX=targetY=0;paint();
    } else wake();
  }
  window.addEventListener('pointermove',e=>{
    if (e.pointerType==='touch' || !visible || reduce.matches) return;
    const bounds=hero.getBoundingClientRect();
    if(e.clientY>bounds.bottom) {reset();return;}
    targetX=clamp((e.clientX-innerWidth/2)/(innerWidth*.43));
    targetY=clamp((e.clientY-bounds.top-bounds.height*.38)/(bounds.height*.5));
    wake();
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',reset);
  window.addEventListener('blur',reset);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(hero);
  reduce.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);

  async function loadModel() {
    const response = await fetch(image.src);
    if (!response.ok) return;
    const svg = new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement;
    if (svg.localName!=='svg') return;
    const polygons = [...svg.querySelectorAll('polygon')];
    const front = new Set();
    const key = point => point.x+','+point.y;
    for (const polygon of polygons.filter(p=>p.getAttribute('fill').startsWith('url('))) {
      for (const point of polygon.points) front.add(key(point));
    }
    faces = polygons.map(element=>({element,vertices:[...element.points].map(point=>
      [point.x-203,point.y-121,front.has(key(point))?0:-28])}));
    silver=svg.querySelector('#silver');
    if (!silver || !front.size) return;
    svg.classList.add('hero-emblem');svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    image.replaceWith(svg);emblem=svg;paint();wake();
  }
  loadModel().catch(()=>{ /* The original emblem remains visible if the geometry cannot load. */ });
})();
