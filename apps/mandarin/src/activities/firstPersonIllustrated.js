import { lockBeatObjects } from './firstPersonPresentation.js';
import { mountChimeWind } from './firstPersonChime.js';
import { sceneIllustrationLayout } from './firstPersonLayout.js';
import { mountOperation } from './firstPersonInteraction.js';
import { FIRST_PERSON_ILLUSTRATIONS } from '../data/firstPersonLesson.js';

// Same controller contract as the retained Three.js scene; no renderer dependencies.
export async function mountFirstPersonScene(host, { phase, onProject, onMode, calm = false, operation, onOperation, onChime, onDemoSeen, onQuiet, sourceText, soundEnabled }) {
  const art = phase.art || FIRST_PERSON_ILLUSTRATIONS[phase.act];
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div'); layer.className = 'fp-illustration';
  const plane = document.createElement('div'); plane.className = 'fp-illustration-plane'; layer.append(plane); host.prepend(layer);
  host.classList.add('is-illustrated');
  let shownImageIndex=0, imageOverride, hideOperations=false, currentView=phase.view, viewAnimation;
  let moodLabel = '', reading = false, currentBeat='intro', resultReady=false, resultArtTimer;
  function stateArt(){
    plane.classList.toggle('fp-result-hide-completed',Boolean(art.hideCompletedOnResult && (['read','question'].includes(currentBeat) || currentBeat==='result' && resultReady)));
    if(!art.stepImages && imageOverride===undefined && !art.memoryImages && !art.sourceLabels)return;
    const index=(currentBeat==='act' ? art.actStepImages?.[operation.step] : undefined) ?? imageOverride ?? (currentBeat==='result' && !resultReady && art.resultStartImage!==undefined ? art.resultStartImage : ((['read','question'].includes(currentBeat) || currentBeat==='result' && resultReady) && art.resultImage!==undefined ? art.resultImage : art.stepImages?.[Math.min(operation.step,art.stepImages.length-1)] ?? 0));
    shownImageIndex=index;
    if(memoryFrame)memoryFrame.hidden=!art.memoryImages.includes(index);
    for(const {node,spec} of sourceLabels){
      const eligible=operation.step>=spec.fromStep && operation.step<=spec.toStep && spec.imageIndices.includes(index);
      const source=eligible ? sourceText?.(spec.ref) : '';
      const quoted=typeof source==='string' ? source.match(/「([^「」]+)」/)?.[1] || '' : '';
      node.textContent=quoted;node.hidden=!quoted;
    }

    for(const {img,spec} of stepOverlays)img.hidden=operation.step<spec.fromStep || operation.step>spec.toStep || !spec.imageIndices.includes(index);
    images.forEach((img,i)=>{img.style.opacity=i===index?'1':'0';img.style.transition=calm?'none':'opacity .35s ease';});
  }
  let disposed = false, paused = true, frame = 0, previous = 0, pan = art.views[phase.view] ?? .5, target = pan;
  let width = 0, imageWidth = 0, imageHeight = 0, top = 0;
  const base = `${import.meta.env.BASE_URL}${phase.assetBase}`;
  const images = art.images.map((file, i) => {
    const img = new Image(); img.alt = ''; img.setAttribute('aria-hidden','true'); img.draggable = false; img.className = 'fp-illustration-frame'; img.style.opacity = i ? '0' : '1';
    img.onload = () => { if (!disposed) { host.classList.remove('fp-image-failed'); onMode?.('第一人稱・插畫探索'); render(); } };
    img.onerror = () => { if (!disposed && i === 0) { host.classList.add('fp-image-failed'); onMode?.('圖片暫時無法載入，仍可用下方線索讀文與闖關。'); } };
    img.src = base + file; plane.append(img); return img;
  });
  // Optional local state patches share the source plane's cover geometry.
  const stepOverlays=(art.stepOverlays || []).map(spec=>{
    const img=new Image();img.alt='';img.draggable=false;img.setAttribute('aria-hidden','true');
    Object.assign(img.style,{position:'absolute',left:`${spec.x}%`,top:`${spec.y}%`,width:`${spec.width}%`,height:`${spec.height}%`,pointerEvents:'none'});
    if(spec.blink)img.className='fp-overlay-blink';
    img.src=base+'sprites/'+spec.sprite+'.webp';img.hidden=true;plane.append(img);return {img,spec};
  });
  // Both layers are opt-in; source strings live only in this scene's DOM.
  const sourceLabels=(art.sourceLabels || []).map(spec=>{
    const node=document.createElement('div');node.className='fp-source-label';node.setAttribute('aria-hidden','true');
    Object.assign(node.style,{position:'absolute',left:`${spec.x}%`,top:`${spec.y}%`,width:`${spec.width}%`,height:`${spec.height}%`,pointerEvents:'none'});
    node.hidden=true;plane.append(node);return {node,spec};
  });
  let memoryFrame=null;
  if(art.memoryImages){
    memoryFrame=document.createElement('div');memoryFrame.className='fp-memory-frame';memoryFrame.setAttribute('aria-hidden','true');memoryFrame.hidden=true;
    const label=document.createElement('span');label.className='fp-memory-label';label.textContent='回想那天';memoryFrame.append(label);plane.append(memoryFrame);
  }
  // Sparse expression overlays share their base frame's geometry and opacity.
  // All pixels outside the face/shoulder masks keep the original base image.
  const expressionOverlays=images.flatMap((baseImage,i)=>{
    const entries=[[null,art.expressionOverlays?.[art.images[i]]],...Object.entries(art.expressionStates || {}).map(([state,files])=>[state,files[art.images[i]]])];
    return entries.filter(([,file])=>file).map(([state,file])=>{
      const img=new Image();img.alt='';img.draggable=false;img.className='fp-illustration-frame';img.setAttribute('aria-hidden','true');
      img.src=base+file;img.style.opacity='0';plane.append(img);return {img,baseImage,state};
    });
  });
  const strategyPlane=document.createElement('div');strategyPlane.className='fp-strategy-plane';layer.append(strategyPlane);
  const effects = document.createElement('div'); effects.style.zIndex = '2'; effects.className = 'fp-illustration-effects'; plane.append(effects);
  for (const [kind, point] of Object.entries(art.effects || {})) {
    for (let i = 0; i < (kind === 'fire' ? 1 : 5); i++) {
      const p = document.createElement('i'); p.className = `fp-art-${kind}`;
      p.style.left = `${point[0] + (kind === 'fire' ? 0 : i - 2) * 1.1}%`; p.style.top = `${point[1]}%`; p.style.animationDelay = `${-i * .51}s`; effects.append(p);
    }
  }
  const wind = art.plugins?.includes('chimeWind') ? mountChimeWind(plane, base, () => calm) : null;
  const interaction = mountOperation(plane, { soundEnabled, sourceText, scene: phase, state: operation, quiet:onQuiet, changed: onOperation, saveDemo: onDemoSeen, reduced: () => calm, chime() { wind?.blow(); onChime?.(); }, focus(x) { x=art.focus?.[host.clientWidth/host.clientHeight>=1.4?'landscape':'portrait']?.[x] ?? x; const iw=sceneIllustrationLayout(host.clientWidth,host.clientHeight,.5,art,reading,currentView).imageWidth; if(iw>host.clientWidth) { target=Math.max(0,Math.min(1,(iw*x/100-host.clientWidth/2)/(iw-host.clientWidth))); pan=target; render(); } }, heat(value) { stateArt(); effects.style.opacity = '1'; effects.style.setProperty('--heat', value); [...effects.children].forEach((el,i) => { const fire=el.classList.contains('fp-art-fire'); el.style.visibility = !fire && (value === 0 || (el.classList.contains('fp-art-bubble') && i % 5 >= Math.ceil(value * 5))) ? 'hidden' : ''; el.style.opacity=String(fire?Math.max(1/3,value):value); if(fire) el.style.scale=String(Math.max(1/3,value)); }); if(art.stateImages) { shownImageIndex=value<.5?1:0; images[0].style.opacity=String(value); images[1].style.opacity=String(1-value); images[0].style.transition=images[1].style.transition=(calm)?'none':'opacity .8s ease'; } }, demonstrate(active) { shownImageIndex=active?1:0; images[0].style.opacity=active?'0':'1'; images[1].style.opacity=active?'1':'0'; } });
  // Only the next act is warmed. No global cache that keeps all four acts alive.
  const preloads = (phase.nextImages || []).map(file => { const img = new Image(); img.src = base + file; return img; });
  const reduced = () => calm;
  function render() {
    if (disposed) return;
    width = host.clientWidth;
    const geometry=sceneIllustrationLayout(width,host.clientHeight,pan,art,reading,currentView);
    ({imageHeight,imageWidth,top}=geometry);
    const left=geometry.left;
    if(memoryFrame){Object.assign(memoryFrame.style,{left:`${-left}px`,top:`${-top}px`,width:`${width}px`,height:`${host.clientHeight}px`});memoryFrame.style.setProperty('--fp-memory-edge',`${Math.min(width,host.clientHeight)*.07}px`);}
    for(const {node,spec} of sourceLabels)if(!node.hidden)node.style.fontSize=`${Math.min(imageHeight*spec.height/100/[...node.textContent].length,imageWidth*spec.width/100)}px`;

    for(const {img,baseImage,state} of expressionOverlays){const replaced=!state && expressionOverlays.some(o=>o.baseImage===baseImage && o.state===moodLabel);img.style.opacity=replaced || state && state!==moodLabel ? '0' : baseImage.style.opacity;img.style.transition=baseImage.style.transition;}
    layer.style.top = `${top}px`; layer.style.height = `${imageHeight}px`;
    plane.style.width = `${imageWidth}px`; plane.style.transform = `translateX(${left}px)`;
    strategyPlane.style.width=`${imageWidth}px`;strategyPlane.style.transform=`translateX(${left}px)`;
    const points = {};
    for (const [key, [x, y]] of Object.entries(art.hotspots)) {
      const px = imageWidth * x / 100 + left;
      points[key] = { x: px / width * 100, y: (top + imageHeight * y / 100) / host.clientHeight * 100, visible: px >= 28 && px <= width - 28 };
    }
    onProject?.(points);
  }
  function tick(now) {
    frame = 0; if (disposed) return;
    const dt = previous ? Math.min(.05, (now - previous) / 1000) : 0; previous = now;
    if (!paused && !document.hidden) {
      if (!interaction.dragging) pan += (target - pan) * (reduced() ? 1 : Math.min(1, dt * 9));
      if (Math.abs(target - pan) < .001) pan = target;
      render();
    }
    if (!paused && !document.hidden && (!reduced() || pan !== target)) frame = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame); previous = 0;
    if (document.hidden) wind?.stop();
    else wind?.updateMotion();
    interaction.setPaused(paused || document.hidden);
    effects.classList.toggle('fp-art-still', reduced() || paused || document.hidden);
    if (reduced()) { pan = target; if (art.freezeFirstFrame && imageOverride===undefined) images.forEach((img, i) => { img.style.opacity = i ? '0' : '1'; });  }
    render(); if (!paused && !document.hidden) frame = requestAnimationFrame(tick);
  }
  plane.addEventListener('focusin', event => { let x=parseFloat(event.target.closest('.fp-object')?.style.left); if(event.target.matches(':focus-visible') && !interaction.dragging && Number.isFinite(x) && imageWidth>width) { target=Math.max(0,Math.min(1,(imageWidth*x/100-width/2)/(imageWidth-width))); resume(); } });
  const resize = new ResizeObserver(render); resize.observe(host);
  media.addEventListener('change', resume); document.addEventListener('visibilitychange', resume);
  resume();
  return {
    // 目前畫面上顯示的是第幾張插畫（點角色聽台詞依此找角色位置）。
    get imageIndex(){ return shownImageIndex; },
    strategyPlane,
    focusPoint(x){target=Math.max(0,Math.min(1,(imageWidth*x/100-host.clientWidth/2)/(imageWidth-host.clientWidth || 1)));pan=target;render();},
    startDemo() { interaction.startDemo?.(); },
    showWoodDemo() { return interaction.showWoodDemo(true); },
    setView(view, { immediate = false } = {}) { const previousScale=art.viewScales?.[currentView] || 1;currentView=view;target = art.views[view] ?? .5; if(immediate)pan=target; resume();viewAnimation?.cancel();const scale=art.viewScales?.[view] || 1;if(previousScale>scale && !calm)viewAnimation=layer.animate([{transform:`scale(${previousScale/scale})`},{transform:'scale(1)'}],{duration:1000,easing:'ease-out'}); },
    look(dx) { if(interaction.dragging) return; target = Math.max(0, Math.min(1, target - dx * 2)); resume(); },
    observeAction() { resume(); },
    setOptions(options) { if(imageOverride!==undefined && options.imageIndex===undefined && !art.stepImages)images.forEach((img,i)=>{img.style.opacity=i?'0':'1';});imageOverride=options.imageIndex;hideOperations=Boolean(options.hideOperations);plane.classList.toggle('fp-hide-operations',hideOperations); if(options.mood!==undefined)moodLabel=options.mood;if(options.beat && options.beat!==currentBeat){currentBeat=options.beat;clearTimeout(resultArtTimer);resultReady=false;if(currentBeat==='result'){resultArtTimer=setTimeout(()=>{resultReady=true;if(art.resultView){currentView=art.resultView;target=art.views[art.resultView] ?? target;pan=target;render();}stateArt();},art.resultDelay || 0);}}stateArt();reading=art.readingZoom!==false && Boolean(options.reading) && !(currentBeat==='result' && art.resultZoom===false); calm = Boolean(options.calm); paused = Boolean(options.paused); lockBeatObjects(plane,Boolean(options.locked));
      plane.inert=paused || Boolean(options.locked);
      resume(); },
    dispose() {
      for(const {node} of sourceLabels){node.textContent='';node.remove();}memoryFrame?.remove();
      disposed = true;viewAnimation?.cancel();clearTimeout(resultArtTimer); wind?.dispose(); interaction.dispose(); cancelAnimationFrame(frame); resize.disconnect(); media.removeEventListener('change', resume); document.removeEventListener('visibilitychange', resume);
      [...images, ...preloads,...expressionOverlays.map(o=>o.img),...stepOverlays.map(o=>o.img)].forEach(img => { img.onload = img.onerror = null; img.removeAttribute('src'); }); layer.remove(); host.classList.remove('is-illustrated', 'fp-image-failed','fp-portrait-evidence');host.style.removeProperty('--fp-evidence-backdrop');
    },
  };
}
