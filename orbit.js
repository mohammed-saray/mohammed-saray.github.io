/* M7 Orbit: progressive-enhancement project constellation. */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('launcher-grid');
  const mode = document.getElementById('orbit-mode-toggle');
  const pause = document.getElementById('orbit-pause');
  const speed = document.getElementById('orbit-speed');
  const brand = document.getElementById('orbit-brand-sun');
  const brandReset = document.getElementById('orbit-brand-reset');
  const open = document.getElementById('orbit-open');
  const activeName = document.getElementById('orbit-project-name');
  const controls = document.querySelector('.orbit-controls');
  if (!grid || !mode || !pause || !speed || !brand || !brandReset || !open || !activeName || !controls) return;
  const tiles = [...grid.querySelectorAll('.app-tile')];
  const capable = matchMedia('(min-width: 880px) and (hover:hover) and (pointer:fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let preference = 'orbit', selected = null, running = false, paused = false;
  const rates = [1, 2, 3];
  let speedIndex = 0, pointerFactor = 1;
  let gridHovered = false, gridFocused = false, phase = 0, last = 0, frame = 0;
  const position = new Map();
  const visible = () => tiles.filter(tile => !tile.classList.contains('is-hidden'));
  try { if (localStorage.getItem('m7:launcher-mode') === 'grid') preference = 'grid'; } catch {}
  function lang() { return document.documentElement.lang === 'ar'; }
  function name(tile) {
    const label = tile?.querySelector('.app-label');
    if (!label) return '';
    const localized = label.querySelector('[data-l="'+(lang()?'ar':'en')+'"]');
    return (localized?.textContent || label.innerText || label.textContent).trim();
  }
  function sync() {
    const list = visible();
    if (selected && !list.includes(selected)) selected = null;
    for (const tile of tiles) {
      const sun = running && tile === selected;
      tile.classList.toggle('is-sun', sun);
      if (sun) tile.setAttribute('aria-current','true'); else tile.removeAttribute('aria-current');
    }
    controls.hidden = !capable.matches || reduced.matches;
    mode.setAttribute('aria-pressed',String(running));
    mode.querySelector('[data-l="ar"]').textContent = running ? 'عرض الشبكة' : 'عرض المدار';
    mode.querySelector('[data-l="en"]').textContent = running ? 'Grid view' : 'Orbit view';
    mode.title=running?(lang()?'عرض الشبكة':'Grid view'):(lang()?'عرض المدار':'Orbit view');
    mode.setAttribute('aria-label',mode.title);
    pause.hidden = !running || reduced.matches;
    pause.setAttribute('aria-pressed',String(paused));
    pause.querySelector('.orbit-pause-glyph').textContent=paused?'▶':'Ⅱ';
    pause.querySelector('[data-l="ar"]').textContent = paused ? 'استئناف الحركة' : 'إيقاف الحركة';
    pause.querySelector('[data-l="en"]').textContent = paused ? 'Resume motion' : 'Pause motion';
    pause.title=paused?(lang()?'استئناف الحركة':'Resume motion'):(lang()?'إيقاف الحركة':'Pause motion');
    pause.setAttribute('aria-label',pause.title);
    speed.hidden=!running || reduced.matches;
    speed.querySelector('.speed-rate').textContent=rates[speedIndex]+'×';
    speed.title=(lang()?'سرعة الحركة ':'Motion speed ')+rates[speedIndex]+'×';
    speed.setAttribute('aria-label',speed.title);
    brand.hidden = !running || Boolean(selected);
    brandReset.hidden = !running || !selected;
    brand.title=lang()?'M7 AI.G على Instagram':'M7 AI.G on Instagram';
    brand.setAttribute('aria-label',brand.title);
    brandReset.title=lang()?'رجوع الشعار للمركز':'Return M7 to center';
    brandReset.setAttribute('aria-label',brandReset.title);
    open.hidden = !running || !selected;
    activeName.textContent = running && selected ? name(selected) : '';
    if (selected) { open.href = selected.href; if (selected.target) {open.target=selected.target;open.rel=selected.rel;} else {open.removeAttribute("target");open.removeAttribute("rel");} }
  }
  function setMode() {
    running = capable.matches && preference === 'orbit' && !reduced.matches;
    grid.classList.toggle('orbit-mode',running);
    position.clear();
    sync();
    if (running && !frame) { last = performance.now(); frame=requestAnimationFrame(draw); }
    if (!running && frame) { cancelAnimationFrame(frame); frame=0; }
  }
  function draw(now) {
    frame = 0;
    if (!running) return;
    const dt=Math.min(50, Math.max(0,now-last)); last=now;
    const moving = !(paused || gridFocused || document.hidden);
    pointerFactor += ((gridHovered ? .16 : 1) - pointerFactor) * (1 - Math.exp(-dt/120));
    if (moving) phase += dt * .000095 * rates[speedIndex] * pointerFactor; // base revolution about 66 seconds
    const others=visible().filter(t=>t!==selected);
    const innerCount = others.length > 8 ? Math.min(5, Math.ceil(others.length*.35)) : 0;
    const inner=others.slice(0,innerCount), outer=others.slice(innerCount);
    const width=grid.clientWidth, height=grid.clientHeight;
    const outerX=Math.max(160,Math.min((width-140)/2,380)), outerY=Math.max(125,(height-135)/2);
    const innerX=outerX*.53, innerY=outerY*.62;
    grid.classList.toggle('orbit-single-ring',!innerCount);
    grid.style.setProperty('--orbit-rx',outerX+'px');
    grid.style.setProperty('--orbit-ry',outerY+'px');
    grid.style.setProperty('--orbit-inner-rx',innerX+'px');
    grid.style.setProperty('--orbit-inner-ry',innerY+'px');
    function move(tile,x,y) {
      const p=position.get(tile)||{x,y};
      const blend=1-Math.exp(-dt/180);
      p.x+=(x-p.x)*blend;p.y+=(y-p.y)*blend;
      position.set(tile,p);
      tile.style.setProperty('--orbit-x',p.x.toFixed(2)+'px');
      tile.style.setProperty('--orbit-y',p.y.toFixed(2)+'px');
    }
    if(selected) move(selected,0,0);
    const ring=(list,rx,ry,offset,direction)=>list.forEach((tile,i)=>{
      const a=(Math.PI*2*i/Math.max(1,list.length))+phase*direction+offset;
      move(tile,Math.cos(a)*rx,Math.sin(a)*ry);
    });
    ring(inner,innerX,innerY,Math.PI/5,-1);
    ring(outer,outerX,outerY,-Math.PI/2,1);
    frame=requestAnimationFrame(draw);
  }
  mode.addEventListener('click',()=>{
    preference=running?'grid':'orbit';
    try{localStorage.setItem('m7:launcher-mode',preference);}catch{}
    setMode();
  });
  brandReset.addEventListener('click',()=>{selected=null;sync();brand.focus();});
  pause.addEventListener('click',()=>{paused=!paused;sync();});
  speed.addEventListener('click',()=>{speedIndex=(speedIndex+1)%rates.length;sync();});
  for(const tile of tiles) tile.addEventListener('click',event=>{
    if (!running || tile===selected || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button!==0) return;
    event.preventDefault();selected=tile;sync();
  });
  grid.addEventListener('pointerenter',()=>{gridHovered=true;});

  grid.addEventListener('pointerleave',()=>{gridHovered=false;});
  grid.addEventListener('focusin',event=>{gridFocused=event.target.matches(':focus-visible');});
  grid.addEventListener('focusout',event=>{if(!grid.contains(event.relatedTarget))gridFocused=false;});
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>sync()));
  document.getElementById('lang-toggle')?.addEventListener('click',()=>sync());
  capable.addEventListener('change',setMode);
  reduced.addEventListener('change',setMode);
  setMode();
});
