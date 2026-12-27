import { mountSportsOperation } from './sportsOperations.js';
import { placePrompt } from './promptLayout.js';
import { SpeakButton } from '../../components/SpeakButton.js';
import { createCardOrder } from '../firstPersonPresentation.js';
import { speak } from '../../utils/speech.js';

export const containsPoint = (r,p) => Boolean(r && p.x>=r.left && p.x<=r.right && p.y>=r.top && p.y<=r.bottom);
// Segment/rectangle intersection handles coalesced pointer events.
export function crossesRegion(a,b,r) {
  if(!a)return containsPoint(r,b);
  let near=0,far=1;
  for(const [key,min,max] of [['x',r.left,r.right],['y',r.top,r.bottom]]){
    const d=b[key]-a[key];if(!d){if(a[key]<min || a[key]>max)return false;continue;}
    const x=(min-a[key])/d,y=(max-a[key])/d;near=Math.max(near,Math.min(x,y));far=Math.min(far,Math.max(x,y));if(near>far)return false;
  }
  return true;
}
export function advanceScoop(previous, point, region) {
  const dipped=Boolean(previous.dipped || crossesRegion(previous.point,point,region));
  return {point,dipped,lifted:dipped && point.x>=region.left && point.x<=region.right && point.y<region.top};
}
// Advance along a polyline in source-image percentages. Never accept a jump over
// corners of a bend; sparse events are resampled inside the corridor.
export function advanceTrace(progress, previous, point, path, tolerance = 3) {
  if (!path?.length || progress<0) return progress;
  const near=(p,q)=>Math.hypot(p.x-q[0],p.y-q[1])<=tolerance;
  if(progress===0)return near(point,path[0])?1:0;
  if(!previous || progress>=path.length)return progress;
  // Resample coalesced pointer moves. A straight sweep may visit many vertices;
  // a shortcut across a bend must still leave the permitted corridor and fail.
  const count=Math.max(1,Math.ceil(Math.hypot(point.x-previous.x,point.y-previous.y)/.4));
  let next=progress;
  for(let i=1;i<=count;i++){
    const p={x:previous.x+(point.x-previous.x)*i/count,y:previous.y+(point.y-previous.y)*i/count};
    if(next>=path.length)break;
    const a=path[next-1],b=path[next],dx=b[0]-a[0],dy=b[1]-a[1];
    const t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy || 1)));
    if(Math.hypot(p.x-a[0]-t*dx,p.y-a[1]-t*dy)>tolerance)return -1;
    if(near(p,b))next++;
  }
  return next;
}
export const chooseCard = (q,index) => Number.isInteger(index) && index>=0 && index<q.options.length ? index : null;
export const orderCards = initial => createCardOrder(initial);

// Resolve only in memory after the classroom gate; never put source text in data or progress.
export function sourceCaptionText(spec, resolve) {
  return (spec?.refs || []).flatMap(r=>r.sentences.map(n=>resolve?.({para:r.para,n}) || '')).join('').replace(/^[「『]|[」』]$/g,'');
}

// All coordinates are percentages of the source image; all buttons also support Tab/Enter.
export function mountConfiguredOperation(plane, options, api) {
  const {scene,state,changed,reduced=()=>false,saveDemo=()=>{},focus}=options;
  const config=scene.operation;
  const retryText=()=>config.retryByStep?.[state.step] || config.retry;
  if(['rhythmTap','aimShot','holdBreath'].includes(config.type))return mountSportsOperation(plane,options,api);
  const clockHands=new Map();
  const sceneEffects=[];
  let clockDragged=false;
  const gesture=o=>o.gesture || config.type;
  const available=o=>state.step>=(o.fromStep ?? 0) && state.step<=(o.toStep ?? config.steps.length);
  const completed=o=>Boolean(state.collected?.includes(o.action) || !config.collect?.includes(o.action) && config.steps.slice(0,state.step).includes(o.event || o.action) && !config.steps.slice(state.step).includes(o.event || o.action));
  let committing=false, motionBusy=false;
  const lastActivation=new Map();
  const activationTimes=new Map();
  let waveAudio;
  const objectAudio=new Map();
  const sourceCaptions=new Map();
  let traceProgress=0, tapProgress=0, lastStep=state.step;
  const base=`${import.meta.env?.BASE_URL || '/'}${scene.assetBase}sprites/`;
  const layer=document.createElement('div');layer.className=`fp-operation fp-generic-operation${config.keepCompleted?' fp-keep-completed':''}${config.dropDark?' fp-drop-dark':''}`;plane.append(layer);
  const status=document.createElement('div');status.className='fp-operation-status';status.setAttribute('role','status');
  const message=document.createElement('span'),counter=document.createElement('span');counter.className='fp-operation-count';status.append(message,counter,SpeakButton({text:()=>`${message.textContent}（${counter.textContent}）`}));plane.parentElement.parentElement.append(status);
  // 有設保護區（例如人臉）時，提示框改用運動類的避讓排版，不蓋住保護區。
  const promptLayout=config.protectedRegions?()=>placePrompt(status,plane,scene):null;const promptResize=promptLayout && typeof ResizeObserver!=='undefined'?new ResizeObserver(promptLayout):null;promptResize?.observe(plane);
  let paused=true,disposed=false,selected=null,drag=null,suppress=false,timer,demoTimer,animation,handAnimation,bubble,toolReady=false,gripped=null;
  const elements=new Map();
  const hand=document.createElement('span');hand.className='fp-tongs-hand';hand.textContent='☝';hand.hidden=true;hand.setAttribute('aria-hidden','true');layer.append(hand);
  for(const o of config.objects.filter(o=>o.path)){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.classList.add('fp-trace-route');if(config.traceDark)svg.classList.add('fp-trace-dark');
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',(o.drawPath || o.path).map((p,i)=>`${i?'L':'M'}${p[0]} ${p[1]}`).join(' '));svg.append(path);if(config.traceCurrentOnly)svg.dataset.traceAction=o.action;layer.append(svg);
  }
  let arrowPath;
  if(['dragToTarget','toolGrab'].includes(config.type) || config.objects.some(o=>o.gesture==='dragToTarget')){
    const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');arrow.classList.add('fp-wood-arrow');arrow.setAttribute('viewBox','0 0 100 100');arrow.setAttribute('preserveAspectRatio','none');arrow.setAttribute('aria-hidden','true');
    arrowPath=document.createElementNS('http://www.w3.org/2000/svg','path');arrow.append(arrowPath);layer.append(arrow);
  }
  function guide(p){if(config.guide===false)return;if(state.step>=config.steps.length){arrowPath?.setAttribute('d','');return;}const active=selected || config.objects.find(o=>o.action===config.steps[state.step]);const r=config.regions?.[active?.region || 'target'];if(!arrowPath)return;if(!r){arrowPath.setAttribute('d','');return;}if(!['dragToTarget','toolGrab'].includes(gesture(active || {}))){arrowPath.setAttribute('d','');return;}const x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;arrowPath.setAttribute('d',`M${p.x} ${p.y} L${x} ${y} m-2 -1 L${x} ${y} l-1 -2`);}
  guide(config.objects[0]);
  const cards = ['chooseCard','orderCards'].includes(config.type) ? orderCards(config.initialOrder || config.objects.map((_,i)=>i)) : null;
  const pos=(el,x,y)=>{el.style.left=`${x}%`;el.style.top=`${y}%`;};
  const tell=text=>{message.textContent=text;};
  const point=e=>{const r=plane.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};};
  const snap=o=>{const el=elements.get(o.action);el.style.width=`${completed(o) && o.destinationWidth ? o.destinationWidth : o.width}%`;pos(el,...(completed(o) && o.destination ? o.destination : [o.x,o.y]));};
  function render(){
    for(const {node,step} of sceneEffects)node.hidden=state.step!==step && !(motionBusy && state.step===step-1);
    for(const o of config.objects){const caption=sourceCaptions.get(o.action);if(caption)caption.hidden=Boolean(o.sourceCaption.afterAction && !config.steps.slice(0,state.step).includes(o.sourceCaption.afterAction));}
    for(const o of config.objects){const audio=objectAudio.get(o.action);if(audio){audio.hidden=paused || !available(o) || completed(o) || api.complete();}}
    for(const o of config.objects){const el=elements.get(o.action);const used=Boolean(o.consumedBy && state.collected?.includes(o.consumedBy) || o.usedFade && state.collected?.includes(o.action));el.classList.toggle('fp-used',used);if(o.completedSprite){const img=el.querySelector('img');if(img)img.src=base+(completed(o)?o.completedSprite:o.sprite)+'.webp';}el.hidden=!available(o) || Boolean(o.hideWhenCompleted && completed(o));el.style.pointerEvents=o.passive?'none':'';el.disabled=Boolean(paused || motionBusy || used || o.passive || api.complete() || !available(o) || completed(o));el.setAttribute('aria-pressed',String(selected===o || gripped===o));if(!drag)snap(o);}
    status.classList.toggle('fp-operation-complete',api.complete());layer.classList.toggle('fp-operation-complete',api.complete());
    tell(config.prompts?.[state.step] || scene.goal);const group=config.groups?.find(g=>state.step>=g.from && state.step<g.to) || config.groups?.at(-1);counter.textContent=group?`${Math.min(group.to-group.from,Math.max(0,state.step-group.from))}／${group.to-group.from}`:`${state.step}／${config.steps.length}`;
    if(lastStep!==state.step){lastStep=state.step;tapProgress=0;focus?.(config.focus?.[state.step] ?? config.objects.find(o=>o.action===config.steps[state.step])?.x ?? config.objects[0].x);}
    if(config.traceCurrentOnly)for(const route of layer.children)if(route.dataset?.traceAction){route.hidden=route.dataset.traceAction!==config.steps[state.step];route.style.display=route.hidden?'none':'';}
    for(const marker of layer.children){if(marker.dataset?.dragGuide)marker.hidden=!['dragToTarget','toolGrab'].includes(gesture(config.objects.find(o=>o.action===config.steps[state.step]) || {})) || api.complete();if(marker.dataset?.region){const cur=config.objects.find(o=>o.action===config.steps[state.step]);/* 只點一下的步驟不顯示放置虛線框，輪到拖曳時才出現。 */marker.hidden=!cur || (cur.hotspot && !['dragToTarget','toolGrab','scoopGesture','tracePath'].includes(gesture(cur))) || marker.dataset.region!==(cur.region || 'target') || api.complete();}}
    guide(config.objects.find(o=>o.action===config.steps[state.step]) || config.objects[0]);
    options.heat?.(config.heat?.[state.step] ?? 1);
  }
  function commit(action){
    if(paused || disposed || committing || api.complete())return false;
    const spec=config.objects.find(o=>o.action===action);
    if(spec && (!available(spec) || completed(spec)))return false;
    committing=true;
    animation?.cancel();handAnimation?.cancel();hand.hidden=true;clearTimeout(demoTimer);
    try{
      if(!api.operate(action)){render();tell(retryText() || '先完成目前這一步。');return false;}
      if(spec?.intervalGroup)lastActivation.set(spec.intervalGroup,activationTimes.get(action) ?? performance.now());
      // Optional dialogue uses the unlocked source in memory, without an action subtitle.
      if(spec?.sourceSpeech){const text=sourceCaptionText(spec.sourceSpeech,options.sourceText);if(text)speak(text);}
      selected=null;changed();
      render();
      if(spec?.successCount){
        const number=document.createElement('span');number.className='fp-action-number';number.textContent=spec.successText || String(spec.successCount);number.setAttribute('aria-hidden','true');pos(number,...(spec.destination || [spec.x,spec.y]));layer.append(number);
        sceneEffects.push({node:number,step:state.step});
        if(!reduced())number.animate([{opacity:1,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,-120%)'}],{duration:900,fill:'forwards'});
      }
      return true;
    }finally{committing=false;}
  }
  function observe(o){
    if(motionBusy || completed(o))return;
    if(o.viewMotion==='cameraFlash' || o.viewMotion==='coastalWave'){
      const effect=document.createElement('span');effect.className=`fp-action-${o.viewMotion}`;effect.setAttribute('aria-hidden','true');pos(effect,o.x,o.y);layer.append(effect);sceneEffects.push({node:effect,step:state.step+1});
      if(o.viewMotion==='coastalWave' && options.soundEnabled?.()===true){
        // Short, locally synthesized surf; no external audio or speech accent.
        const Audio=globalThis.AudioContext || globalThis.webkitAudioContext;
        if(Audio)try{waveAudio?.close();waveAudio=new Audio();const buffer=waveAudio.createBuffer(1,waveAudio.sampleRate*1.2,waveAudio.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/data.length)*.16;const source=waveAudio.createBufferSource(),filter=waveAudio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1000;source.buffer=buffer;source.connect(filter);filter.connect(waveAudio.destination);source.start();}catch{/* audio is optional */}
      }
      const finish=()=>{animation=null;motionBusy=false;effect.remove();if(!paused && !disposed)commit(o.action);render();};
      if(reduced()){finish();return;}
      motionBusy=true;render();animation=effect.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.7)'},{opacity:.75,offset:.3},{opacity:0,transform:'translate(-50%,-50%) scale(1.4)'}],{duration:o.viewMotion==='cameraFlash'?450:1200,fill:'forwards'});animation.onfinish=finish;animation.oncancel=()=>{effect.remove();waveAudio?.close();motionBusy=false;if(!disposed)render();};return;
    }
    // A teacher-selected checkpoint asks the illustrated adult to cook. Only
    // her cooking illustration changes; no student hand approaches the stove.
    if(o.viewMotion==='adultCook'){
      if(state.step!==config.steps.indexOf(o.action))return;
      const effect=document.createElement('span');effect.className='fp-adult-cook-frame';effect.setAttribute('aria-hidden','true');
      effect.style.backgroundImage=`url(${import.meta.env?.BASE_URL || '/'}${scene.assetBase}${o.motionImage})`;
      layer.append(effect);
      const finish=()=>{animation=null;motionBusy=false;effect.remove();if(!paused && !disposed)commit(o.action);render();};
      if(reduced()){finish();return;}
      motionBusy=true;render();animation=effect.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.85},{opacity:0}],{duration:1400,easing:'ease-in-out'});
      animation.onfinish=finish;animation.oncancel=()=>{effect.remove();motionBusy=false;if(!disposed)render();};return;
    }

    if(['sandSearch','nod','hideInSand','sandPuff'].includes(o.viewMotion)){
      if(state.step!==config.steps.indexOf(o.action))return;
      const effect=document.createElement('span');effect.className=`fp-action-${o.viewMotion==='hideInSand'?'sandPuff':o.viewMotion}`;effect.setAttribute('aria-hidden','true');pos(effect,o.x,o.y);
      layer.append(effect);
      if(o.viewMotion==='nod'){
        const width=6,height=10,index=scene.art.stepImages?.[state.step] ?? 0;
        effect.style.backgroundImage=`url(${import.meta.env?.BASE_URL || '/'}${scene.assetBase}${scene.art.images[index]})`;
        effect.style.backgroundSize=`${10000/width}% ${10000/height}%`;
        effect.style.backgroundPosition=`${(o.x-width/2)/(100-width)*100}% ${(o.y-height/2)/(100-height)*100}%`;
      }
      if(['sandSearch','sandPuff','hideInSand'].includes(o.viewMotion))for(let i=0;i<7;i++){const grain=document.createElement('i');grain.style.setProperty('--grain',i);effect.append(grain);}
      const frames=o.viewMotion==='nod'?[{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-47%) scaleY(.94)',offset:.5},{transform:'translate(-50%,-50%)'}]:[{opacity:0},{opacity:1,offset:.4},{opacity:0}];
      const finish=()=>{animation=null;motionBusy=false;if(!paused && !disposed)commit(o.action);effect.remove();render();};
      if(reduced()){finish();return;}
      motionBusy=true;render();animation=effect.animate(frames,{duration:['sandPuff','hideInSand'].includes(o.viewMotion)?600:650,easing:'ease-out',fill:'forwards'});
      animation.onfinish=finish;animation.oncancel=()=>{effect.remove();motionBusy=false;if(!disposed)render();};return;
    }
    if(o.viewMotion && !reduced()){
      motionBusy=true;render();
      if(['machineProcess','machineCut'].includes(o.viewMotion)){
        // A guarded machine cycle, never a hand or exposed cutting tool. The
        // state advances only after the cycle, and pause/dispose cancels it.
        const cycle=document.createElement('span');cycle.className='fp-machine-cycle';
        cycle.setAttribute('aria-hidden','true');const region=o.machineRegion || {x:50,y:47,width:12,height:18};pos(cycle,region.x,region.y);cycle.style.width=`${region.width}%`;cycle.style.height=`${region.height}%`;layer.append(cycle);
        const band=document.createElement('i');cycle.append(band);
        animation=band.animate(o.viewMotion==='machineCut'
          ? [{transform:'translateY(-100%)'},{transform:'translateY(100%)'},{transform:'translateY(-100%)'}]
          : [{transform:'translateX(-65%)'},{transform:'translateX(65%)'},{transform:'translateX(-65%)'}],
          {duration:1000,easing:'ease-in-out'});
        animation.onfinish=()=>{animation=null;cycle.remove();motionBusy=false;if(!paused && !disposed)commit(o.action);render();};
        animation.oncancel=()=>{cycle.remove();motionBusy=false;if(!disposed)render();};return;
      }
      const local=['turn','fan','doughPat','doughToss'].includes(o.viewMotion);
      const pose=({lookUp:'scale(1.035) translateY(8px)',approach:'scale(1.05)',turn:'rotateY(360deg)',jump:'scale(1.08) translateY(14px)',fan:'rotate(35deg)',doughPat:'translateY(12px) scale(1.12,.83)',doughToss:'translateY(-90px) rotate(160deg)'})[o.viewMotion];
      animation=(local?elements.get(o.action):plane.parentElement).animate([{transform:'none'},{transform:pose,offset:.65},{transform:'none'}],{duration:o.minIntervalMs?250:750,easing:'ease-in-out'});
      animation.onfinish=()=>{animation=null;motionBusy=false;if(!paused && !disposed)commit(o.action);render();};
      animation.oncancel=()=>{motionBusy=false;if(!disposed)render();};return;
    }

    if(config.silentObserve || o.observation===''){commit(o.action);return;}
    bubble?.remove();bubble=document.createElement('div');bubble.className='fp-object-bubble';pos(bubble,o.x,o.y-8);
    const text=o.observation ?? o.label;if(!text){commit(o.action);return;}bubble.append(document.createTextNode(text),SpeakButton({text}));layer.append(bubble);
    clearTimeout(timer);timer=setTimeout(()=>bubble?.remove(),config.bubbleDuration || 2000);commit(o.action);
  }
  function targetFor(o,p){const r=config.regions?.[o.region || 'target'];return containsPoint(r,p);}
  function drop(o,p){
    if(gesture(o)==='dragToTarget'){
      if(targetFor(o,p)){
        if(o.returnOnDrop){selected=null;tell(o.returnOnDrop);}
        else {selected=null;commit(o.action);}
      }else tell(retryText() || '移到發亮的目標區，再放開。');
    }else if(config.type==='toolGrab'){
      if(gripped && targetFor(gripped,p)){commit(gripped.action);gripped=null;toolReady=false;selected=null;}else tell(retryText() || '先拿工具、選物件，再放到目標區。');
    }
    snap(o);
  }
  function select(o){
    if(paused || disposed || committing || motionBusy || completed(o) || elements.get(o.action).disabled)return;
    if(o.returnOnTap){selected=null;snap(o);tell(o.returnOnTap);return;}
    if(o.minIntervalMs && performance.now()-(lastActivation.get(o.intervalGroup) ?? -Infinity)<o.minIntervalMs){tell(o.gentlePrompt);return;}
    if(o.minIntervalMs)activationTimes.set(o.action,performance.now());
    if(o.target){if(selected)drop(selected,{x:o.x,y:o.y});return;}
    if(config.type==='chooseCard'){commit(o.action);return;}
    if(config.type==='orderCards'){
      cards.toggle(config.objects.indexOf(o));
      for(const [i,spec] of config.objects.entries()){
        const index=cards.selected.indexOf(i);elements.get(spec.action).setAttribute('aria-label',`${spec.label}${index<0?'':`，第${index+1}張`}`);
        elements.get(spec.action).setAttribute('aria-pressed',String(index>=0));
      }
      return;
    }
    if(gesture(o)==='rotateClock'){
      // 點一下（非拖曳）＝替小真設定好鬧鐘：指針自動轉到六點半。拖曳者仍需撥到七點前的合理時間。
      if(!clockDragged){state.clockMinutes=390;clockHands.get(o.action)?.();commit(o.action);return;}
      clockDragged=false;
      const minutes=state.clockMinutes ?? 180;
      if(minutes>=300 && minutes<=405)commit(o.action);
      else tell('撥到七點以前，或點一下鬧鐘。');
      return;
    }
    if(gesture(o)==='tap'){commit(o.action);return;}
    if(gesture(o)==='observe'){observe(o);return;}
    if(gesture(o)==='tracePath'){
      // 點選／鍵盤替代：每點一下前進一個節點。次數和拖曳進度分開記，否則每次按下都會被歸零。
      tapProgress++;tell(`${config.tracePrompt || '沿虛線剪裁'}（${tapProgress}／${o.path.length}）`);
      if(tapProgress>=o.path.length){tapProgress=0;commit(o.action);}return;
    }
    if(config.type==='scoopGesture'){commit(config.steps[state.step]);return;}
    if(config.type==='toolGrab'){
      if(o.tool){toolReady=true;selected=o;tell(config.takePrompt || '選擇要夾取的物件。');return;}
      if(!toolReady || gripped)return;gripped=o;selected=o;
    }else selected=o;
    guide(o);render();
  }
  for(const o of config.objects){
    const el=document.createElement('button');el.type='button';el.className=`fp-object ${o.target?'fp-drop-target fp-glow':''}`;el.dataset.action=o.action;el.setAttribute('aria-label',o.label);
    if(o.minHitSize)el.style.setProperty('--fp-hit-size',`${o.minHitSize}px`);
    el.style.width=`${o.width}%`;el.style.aspectRatio=String(1/o.ratio);el.style.rotate=`${o.angle}deg`;pos(el,o.x,o.y);
    if(o.idleMotion==='wiggle')el.classList.add('fp-cap-wiggle');
    if(o.sprite){const img=new Image();img.src=base+o.sprite+'.webp';img.alt='';img.draggable=false;el.append(img);}else if(!o.target && !o.hotspot)el.textContent=o.label;
    if(gesture(o)==='rotateClock'){
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 100 100');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
      const minute=document.createElementNS('http://www.w3.org/2000/svg','path');minute.setAttribute('d','M50 50 L50 12');minute.setAttribute('stroke','#403c36');minute.setAttribute('stroke-width','3');svg.append(minute);
      const hand=document.createElementNS('http://www.w3.org/2000/svg','path');hand.setAttribute('d','M50 50 L50 25');hand.setAttribute('stroke','#403c36');hand.setAttribute('stroke-width','4');svg.append(hand);el.append(svg);
      const update=()=>{minute.setAttribute('transform',`rotate(${((state.clockMinutes ?? 180)%60)*6} 50 50)`);hand.setAttribute('transform',`rotate(${(state.clockMinutes ?? 180)/2} 50 50)`);el.setAttribute('aria-valuetext',`${Math.floor((state.clockMinutes ?? 180)/60)}點${(state.clockMinutes ?? 180)%60}分`);};clockHands.set(o.action,update);update();
      el.onkeydown=e=>{if(paused || el.disabled || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();clockDragged=true;state.clockMinutes=((state.clockMinutes ?? 180)+(['ArrowLeft','ArrowDown'].includes(e.key)?-15:15)+720)%720;update();saveDemo();};
    }
    if(o.cardLabel){const caption=document.createElement('span');caption.className='fp-object-caption';caption.textContent=o.cardLabel;el.append(caption);}
    if(o.sourceCaption){const caption=document.createElement('span');caption.className='fp-source-caption';caption.textContent=sourceCaptionText(o.sourceCaption,options.sourceText);el.append(caption);sourceCaptions.set(o.action,caption);}
    if(o.hotspot)el.classList.add('fp-glow');if(o.tapCue)el.classList.add('fp-tap-cue');if(o.tapCue==='below')el.classList.add('fp-tap-cue-below');if(o.grounded)el.classList.add('fp-grounded');
    layer.append(el);elements.set(o.action,el);el.onclick=()=>{if(!suppress)select(o);};
    if(o.cardLabel){const audio=document.createElement('div');audio.className='fp-object-audio';pos(audio,o.x+(o.audioOffset?.[0] ?? 4),o.y+(o.audioOffset?.[1] ?? 0));audio.append(SpeakButton({text:o.cardLabel}));layer.append(audio);objectAudio.set(o.action,audio);}
    if(o.target || ['tap','observe','chooseCard','orderCards'].includes(gesture(o)))continue;
    el.onpointerdown=e=>{
      if(e.button!==0 || paused || disposed || committing || drag || el.disabled)return;e.stopPropagation();animation?.cancel();
      if(config.type==='toolGrab')select(o);else selected=o;
      traceProgress=0;
      if(gesture(o)==='tracePath')traceProgress=advanceTrace(0,null,point(e),o.path,o.tolerance);
      drag={id:e.pointerId,o,start:point(e),point:point(e),startedAt:performance.now(),dipped:false,moved:false};el.setPointerCapture(e.pointerId);
    };
    el.onpointermove=e=>{
      if(!drag || drag.id!==e.pointerId)return;const p=point(e);drag.moved ||= Math.hypot(p.x-drag.start.x,p.y-drag.start.y)>1;
      if(gesture(o)==='tracePath' && traceProgress>=0)traceProgress=advanceTrace(traceProgress,drag.point,p,o.path,o.tolerance);
      if(config.type==='scoopGesture')Object.assign(drag,advanceScoop(drag,p,config.regions.water));else drag.point=p;
      if(gesture(o)==='rotateClock'){
        const a=Math.atan2(p.x-o.x,-(p.y-o.y))*180/Math.PI;state.clockMinutes=Math.round(((a+360)%360)*2);clockHands.get(o.action)?.();return;
      }
      pos(el,p.x,p.y);guide(p);
      if(config.type==='toolGrab'){
        if(o.tool && toolReady && !gripped){const found=config.objects.find(other=>!other.tool && !other.target && !state.collected?.includes(other.action) && containsPoint({left:other.x-other.width/2,right:other.x+other.width/2,top:other.y-other.width*other.ratio/2,bottom:other.y+other.width*other.ratio/2},p));if(found){gripped=found;selected=found;}}
        if(gripped)pos(elements.get(gripped.action),p.x,p.y);
      }
    };
    el.onpointerup=e=>{
      if(!drag || drag.id!==e.pointerId)return;el.onpointermove(e);const gesture=drag;drag=null;
      if(gesture.moved){suppress=true;setTimeout(()=>suppress=false,0);
        if(o.minDragMs && performance.now()-gesture.startedAt<o.minDragMs){selected=null;tell(o.gentlePrompt || '輕輕的');}
        else if(o.gesture==='rotateClock'){clockDragged=true;select(o);saveDemo();}
        else if(config.type==='tracePath' || o.gesture==='tracePath'){if(traceProgress===o.path.length)commit(o.action);else tell(`${retryText() || '按住剪刀，從虛線起點慢慢剪到終點。'}也可以點幾下完成。`);traceProgress=0;}
        else if(config.type==='scoopGesture'){if(gesture.lifted)commit(config.steps[state.step]);else tell(retryText() || '拖入區域，再往上拉出。');}
        else drop(o,point(e));
      }
      snap(o);if(gripped)snap(gripped);
    };
    el.onpointercancel=()=>{traceProgress=0;drag=null;toolReady=false;if(gripped)snap(gripped);gripped=null;selected=null;snap(o);};
  }
  if(config.type==='orderCards'){
    const confirm=document.createElement('button');confirm.type='button';confirm.className='fp-button';confirm.textContent='確認次序';
    confirm.onclick=()=>{if(paused)return;if(cards.selected.length===config.objects.length && cards.selected.every((n,i)=>n===config.answer[i]))commit(config.steps[state.step]);else tell(retryText() || '再核對次序。');};
    status.append(confirm);
  }
  // Static dashed destination and guide; source art remains unchanged.
  if(config.guide!==false && (['dragToTarget','toolGrab'].includes(config.type) || config.objects.some(o=>o.gesture==='dragToTarget'))){
    for(const [name,r] of Object.entries(config.regions)){
      const guide=document.createElement('div');guide.dataset.region=name;guide.className='fp-generic-target';
      guide.style.left=`${r.left}%`;guide.style.top=`${r.top}%`;guide.style.width=`${r.right-r.left}%`;guide.style.height=`${r.bottom-r.top}%`;layer.append(guide);
    }
  }
  function showWoodDemo(force=false){
    if(paused || api.complete() || state.demoSeen && !force)return false;
    const o=config.objects.find(o=>!o.target && !o.tool && !o.passive && available(o) && !state.collected?.includes(o.action));if(!o)return false;
    state.demoSeen=true;saveDemo();animation?.cancel();handAnimation?.cancel();clearTimeout(demoTimer);
    const r=config.regions?.[o.region || 'target'] || config.regions?.water;
    if(r && !reduced()){hand.hidden=false;hand.style.left=`${o.x}%`;hand.style.top=`${o.y}%`;const frames=[{left:`${o.x}%`,top:`${o.y}%`},{left:`${(r.left+r.right)/2}%`,top:`${(r.top+r.bottom)/2}%`},{left:`${o.x}%`,top:`${o.y}%`}];animation=elements.get(o.action).animate(frames,{duration:1800});handAnimation=hand.animate(frames,{duration:1800});demoTimer=setTimeout(()=>{hand.hidden=true;},1800);}else {elements.get(o.action).classList.add('fp-demo-lit');demoTimer=setTimeout(()=>elements.get(o.action).classList.remove('fp-demo-lit'),1800);}
    tell(config.demoPrompt || scene.goal);return true;
  }
  render();
  return {startDemo(){showWoodDemo();},showWoodDemo,get dragging(){return Boolean(drag);},setPaused(value){const was=paused;paused=value;if(value){waveAudio?.close();motionBusy=false;traceProgress=0;animation?.cancel();handAnimation?.cancel();hand.hidden=true;clearTimeout(demoTimer);if(drag){snap(drag.o);drag=null;}}render();if(!value && was){focus?.(config.focus?.[state.step] ?? scene.art.orientationFocus?.[innerWidth/innerHeight>=1.4?'landscape':'portrait'] ?? config.objects[0].x);if(scene.beats.act.demo)showWoodDemo();}},dispose(){waveAudio?.close();for(const {node} of sceneEffects)node.remove();disposed=true;promptResize?.disconnect();clearTimeout(timer);clearTimeout(demoTimer);animation?.cancel();handAnimation?.cancel();bubble?.remove();status.remove();layer.remove();}};
}
