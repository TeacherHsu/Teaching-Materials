import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
import {homedir} from 'node:os';
import lesson from '../src/data/situationLessons/115BG3H02.js';
import {validateSituationLesson,validateUnlockedLesson,storyUnitKeys,meterFor} from '../src/data/situationLessons/schema.js';
import {splitSentences} from '../src/utils/readingUnits.js';
import {sceneIllustrationLayout} from '../src/activities/firstPersonLayout.js';
import {operationState,mountOperation,operationComplete,operate} from '../src/activities/firstPersonInteraction.js';
import {mountStrategy} from '../src/activities/situation/strategies.js';
import {seededOrder} from '../src/utils/shuffle.js';
validateSituationLesson(lesson);
assert.deepEqual(lesson.paragraphCounts,[5,8,9,11,2,1,4,6,2]);assert.equal(lesson.sentenceCount,48);
const covered=lesson.scenes.flatMap(s=>s.timeline.filter(t=>['intro','read'].includes(t.kind)).flatMap(t=>t.refs.flatMap(r=>r.sentences.map(n=>`${r.para}:${n}`))));
assert.deepEqual(covered,storyUnitKeys(lesson));assert.equal(new Set(covered).size,48);
assert.deepEqual(lesson.scenes.map(s=>s.operation.steps),[['write','walk','vat'],['scoop','grind','heng','shu','dian','show'],['heng','pie','na','give','flip','find'],['compare','point','again']]);
// 原文只在家中 Mac；沒有時只略過原文與雜湊核對，其餘照跑。
const sourceFile=homedir()+'/mandarin-work/reading-tool-lessons/115HG3B02.json';
if(existsSync(sourceFile)){
 const paras=JSON.parse(readFileSync(sourceFile)).text.trim().split(/\n\s*\n/).map(p=>p.split('\n').map(line=>line.split('|').filter(Boolean).map(t=>[t.replace(/\s/g,''),'',null])));
 const ps=new Map();for(const u of splitSentences(paras)){const p=u.paraIndex+1;if(!ps.has(p))ps.set(p,[]);ps.get(p).push(u.text);}
 await validateUnlockedLesson(lesson,ps);
 const bad=structuredClone(lesson);bad.scenes[0].clues[0].refs[0].sha[0]='00000000';await assert.rejects(()=>validateUnlockedLesson(bad,ps));
 const config=readFileSync(new URL('../src/data/situationLessons/115BG3H02.js',import.meta.url),'utf8');
 for(const lines of ps.values())for(const t of lines)for(let n=0;n+12<=t.length;n++)assert.ok(!config.includes(t.slice(n,n+12)),'no original passage in config');
}else console.log('⏭ 略過原文核對：這台電腦沒有本機朗讀檔');
assert.ok(JSON.parse(readFileSync(new URL('../public/data/readings.enc.json',import.meta.url))).lessons.includes(lesson.lessonId));
for(const s of lesson.scenes){
 assert.equal(s.operation.focus.length,s.operation.steps.length+1);assert.ok(s.operation.prompts.every(p=>[...p].length<=12));assert.ok(s.operation.silentObserve && s.operation.hideOnResult);
 assert.equal(s.questions.at(-1).operationType,'summaryCard');assert.equal(new Set(s.questions.at(-1).summaryImages).size,2);
 for(const q of s.questions){assert.equal(q.why.length,q.options.length);assert.equal(q.hints.length,3);assert.ok(q.refs.length && q.shuffleOptions);}
 let run=0;for(const t of s.timeline){if(['act','strategy','question'].includes(t.kind))run=0;if(['intro','read'].includes(t.kind)){run+=t.refs.reduce((n,r)=>n+r.sentences.filter(n=>n>0).length,0);assert.ok(run<=10,'adjacent reading limit');}}
 for(const t of s.strategies){assert.ok(t.refs.length && [...t.prompt].length<=12);if(t.type==='predict')assert.ok(!('answer'in t) && t.shuffleOptions);else assert.ok(t.options.length>t.answer.length && t.options.every(o=>o.refs.length));}
 for(const o of s.operation.objects)if(!o.sprite && !o.target)assert.ok(o.tapCue===true || o.tapCue==='below','scene-only tap needs a cue');
}
// 每段原文搭配的圖：父親示範那一筆、大家稱讚都不可提前出現。
assert.deepEqual(lesson.scenes.map(s=>s.timeline.filter(t=>t.refs).map(t=>[t.refs[0].para,t.refs.at(-1).para,s.art.images[t.imageIndex].replace('.webp','')])),[
 [[1,1,'desk'],[1,1,'desk'],[2,2,'father'],[2,2,'vats']],
 [[3,3,'desk-ink'],[3,3,'desk'],[3,3,'mother-look']],
 [[4,4,'mother'],[4,4,'desk'],[4,4,'mother'],[4,4,'mother-look']],
 [[5,6,'mother-worry'],[7,7,'father-write'],[8,8,'desk'],[8,9,'crowd']]]);
// 量表只在讀到原文後前進，讀到第4段前不出現。
assert.deepEqual(lesson.meter.events,[{para:4,n:1,state:0,level:2},{para:4,n:5,state:1,level:3},{para:5,n:1,state:2,level:3},{para:8,n:0,state:3,level:1}]);
const history=[];for(const s of lesson.scenes)for(const t of s.timeline)for(const r of t.refs || [])for(const n of r.sentences){history.push(`${r.para}:${n}`);const m=meterFor(lesson,s,0,false,{para:r.para,n},history);const e=lesson.meter.events.filter(e=>e.para<r.para || e.para===r.para && e.n<=n).at(-1);assert.equal(m.level,e?.level || 0);}
for(const n of [0,1,2])assert.deepEqual(lesson.scenes[n].meterRevealAt,{para:4,n:1});
assert.deepEqual(lesson.scenes[0].strategies[0].revealAt,{para:9,n:0});
for(const s of lesson.scenes)assert.equal(s.operation.traceDark,true);
// 紙上的字跟著步驟換：學生寫的是「大」，母親看到的是「太」，差的只有父親加的那一點。
const drawn=(n,step,img)=>lesson.scenes[n-1].art.stepOverlays.filter(o=>step>=o.fromStep && step<=o.toStep && o.imageIndices.includes(lesson.scenes[n-1].art.images.indexOf(img+'.webp'))).map(o=>o.sprite);
for(const [n,step,img,want] of [[1,0,'desk',['faint-heng']],[1,1,'desk',['zi-heng']],
 [2,0,'vat-close',['jar']],[2,1,'desk-ink',['inkstone']],[2,2,'desk-ink',['inkstone']],[2,2,'desk',['faint-heng']],[2,4,'desk',['faint-dian']],[2,5,'desk',['sheet-strokes']],[2,5,'mother-look',[]],[2,6,'mother-look',['sheet-strokes']],
 [3,0,'mother',[]],[3,0,'desk',['faint-da']],[3,1,'desk',['faint-da','zi-da1']],[3,2,'desk',['faint-da','zi-da2']],[3,3,'desk',['zi-da']],[3,3,'mother',[]],[3,4,'mother',['sheet-stack']],[3,5,'mother-look',['sheet-shi','sheet-tai','sheet-da']],
 [4,0,'desk',['sheet-tai']],[4,1,'desk',['sheet-tai','sheet-da']],[4,3,'crowd',['sheet-tai']]])assert.deepEqual(drawn(n,step,img),want,`${n}/${step}/${img}`);
assert.equal(lesson.scenes[3].art.images[4],'desk.webp');assert.deepEqual(lesson.scenes[3].art.stepOverlays.filter(o=>o.imageIndices.includes(4)).map(o=>o.sprite),['zi-da','faint-dot'],'practice paper shows one character only');
// 去找父親後先看著父親說話，再把鏡頭移到水缸；朗讀鏡頭只能放在朗讀。
assert.equal(lesson.scenes[0].timeline.find(t=>t.refs?.[0].para===2).focus,50);assert.equal(lesson.scenes[0].operation.focus[2],80.7);
for(const bad of [{kind:'act',focus:50},{kind:'read',focus:101}]){const c=structuredClone(lesson),t=c.scenes[0].timeline.find(t=>t.kind===bad.kind);t.focus=bad.focus;assert.throws(()=>validateSituationLesson(c),/timeline reading focus/);}
const said=k=>Object.entries(lesson.speakers).filter(([,v])=>v===k).map(([k])=>k);assert.deepEqual(said('父親'),['2:6','2:7']);assert.deepEqual(said('母親'),['3:8','4:9','4:10','6:0']);assert.deepEqual(said('王獻之'),['5:0','7:0','7:1','7:2','7:3','9:0']);assert.deepEqual(said('大家'),['8:5']);
// 找字：三個字都有相同提示，點錯只提醒，不前進。
const cues=lesson.scenes[2].operation.objects.filter(o=>o.fromStep===5);assert.equal(cues.length,3);assert.ok(cues.every(o=>o.tapCue==='below' && o.width===6));assert.equal(cues.filter(o=>o.returnOnTap).length,2);

let visibilityChecks=0;
const sizes=[[1366,900],[820,1180],[375,812],[678,771]];
const panFor=(w,iw,x)=>Math.max(0,Math.min(1,(iw*x/100-w/2)/(iw-w || 1)));
function geometry(s,w,h,focus){const iw=sceneIllustrationLayout(w,h,.5,s.art).imageWidth;return sceneIllustrationLayout(w,h,panFor(w,iw,focus),s.art);}
function box(g,o){const x=g.left+g.imageWidth*o.x/100,y=g.top+g.imageHeight*o.y/100;return {x,y,rx:Math.max(22,g.imageWidth*(o.width || 0)/200),ry:Math.max(22,g.imageWidth*(o.width || 0)*(o.ratio || 1)/200)};}
function visible(s,w,h,o,focus,panel=false){const b=box(geometry(s,w,h,focus),o);assert.ok(b.x-b.rx>=-1e-8 && b.x+b.rx<=w+1e-8,`${s.id} ${o.action || o.label} x ${w}x${h}`);assert.ok(b.y-b.ry>=0 && b.y+b.ry<=h*(panel?.74:1),`${s.id} ${o.action || o.label} y ${w}x${h}`);visibilityChecks++;}
function checkGeometry(){
const failures=[];const inspect=(...args)=>{try{visible(...args);}catch(error){failures.push(error.message);}};
for(const s of lesson.scenes)for(const[w,h]of sizes){
 for(const read of [false,true])for(const pan of [0,.5,1]){const g=sceneIllustrationLayout(w,h,pan,s.art,read);assert.ok(g.left<=0 && g.top<=0 && g.left+g.imageWidth>=w-1e-8 && g.top+g.imageHeight>=h,'full cover');}
 for(let step=0;step<=s.operation.steps.length;step++){
  const active=s.operation.objects.filter(o=>!o.passive && step>=o.fromStep && step<=o.toStep && !s.operation.steps.slice(0,step).includes(o.action));
  for(const o of active)inspect(s,w,h,o,s.operation.focus[step]);
  const g=geometry(s,w,h,s.operation.focus[step]);
  for(const o of active.filter(o=>!o.target && o.sprite))for(const r of (s.operation.protectedRegions || [])){const a=box(g,o),b=box(g,r);assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,`${s.id} tool covers protected face`);}
  for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){const a=box(g,active[i]),b=box(g,active[j]);assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,`${s.id} interactive objects overlap`);}
  // Completed sprites must not cover the next interactive object.
  const completed=s.operation.objects.filter(o=>o.sprite && step>=o.fromStep && step<=o.toStep && s.operation.steps.slice(0,step).includes(o.action) && o.destination);
  for(const o of active)for(const c of completed){const a=box(g,o),b=box(g,{...c,x:c.destination[0],y:c.destination[1],width:c.destinationWidth || c.width});assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,`${s.id} completed sprite covers active object`);}
 }
 for(const t of s.strategies.filter(t=>t.type!=='predict'))for(const o of t.options)inspect(s,w,h,{...o,width:0},t.focus,true);
}

assert.deepEqual(failures,[],'full interactive bounds must stay visible at every specified size');
}
const animations=[];
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.style={setProperty(k,v){this[k]=v;(this.customProperties ||= {})[k]=v;},removeProperty(k){delete this[k];}};this.dataset={};this.attrs={};this.events={};this.classes=new Set();this.classList={add:n=>this.classes.add(n),remove:n=>this.classes.delete(n),toggle:(n,v)=>v?this.classes.add(n):this.classes.delete(n)};}
 append(...xs){for(const x of xs){x.parentElement=this;this.children.push(x);}}appendChild(x){this.append(x);}prepend(x){x.parentElement=this;this.children.unshift(x);}setAttribute(k,v){this.attrs[k]=v;if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=v;}
 addEventListener(k,f){(this.events[k] ||= []).push(f);}removeEventListener(k,f){this.events[k]=(this.events[k] || []).filter(fn=>fn!==f);}replaceChildren(...xs){this.children=[];this.append(...xs);}remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(x=>x!==this);}setPointerCapture(){}getBoundingClientRect(){return{left:0,top:0,width:100,height:100};}
 hasAttribute(k){return Object.hasOwn(this.attrs,k);}removeAttribute(k){delete this.attrs[k];if(k==='src')delete this.src;}querySelectorAll(s){return this.children.flatMap(n=>[...(n.tagName===s?[n]:[]),...(n.querySelectorAll?.(s)||[])]);}querySelector(s){return this.children.find(x=>s==='img' && x.tagName==='img' || s==='[data-strategy-next]' && x.attrs?.['data-strategy-next']) || this.children.map(x=>x.querySelector?.(s)).find(Boolean) || null;}
 closest(s){return s==='button' && this.tagName==='button'?this:null;}click(){this.onclick?.();for(const f of this.events.click || [])f({target:this});}
 animate(){const a={cancel(){this.oncancel?.();}};animations.push(a);return a;}
}
globalThis.innerWidth=1366;globalThis.innerHeight=900;
const saved={document:globalThis.document,Image:globalThis.Image,performance:globalThis.performance};let now=1000;globalThis.performance={now:()=>now};globalThis.document={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),createTextNode:t=>({textContent:t})};globalThis.Image=class extends Element{constructor(){super('img');}};
function setup(s,reduced=true,raw){const state=operationState(s,raw),outer=new Element(),host=new Element(),plane=new Element();outer.append(host);host.append(plane);let changes=0,reenter;const ctl=mountOperation(plane,{scene:s,state,reduced:()=>reduced,changed(){changes++;reenter?.();}});const find=id=>plane.children[0].children.find(n=>n.dataset.action===id);return {state,ctl,find,plane,outer,setReenter:fn=>reenter=fn,get changes(){return changes;}};}

try{
 // Real DOM handlers: every action works through pointer or the click/keyboard alternative.
 for(const scene of lesson.scenes)for(const mode of ['click','pointer']){
  const p=setup(scene);p.ctl.setPaused(false);
  for(const[i,id]of scene.operation.steps.entries()){
   const node=p.find(id),spec=scene.operation.objects.find(o=>o.action===id);assert.equal(node.classes.has('fp-tap-cue-below'),spec.tapCue==='below');
   assert.ok(!node.disabled && !node.hidden,`${id} active`);
   p.ctl.setPaused(true);node.onclick();assert.equal(p.state.step,i,'paused no count');p.ctl.setPaused(false);
   p.setReenter(()=>{for(let k=0;k<10;k++)node.onclick();});
   if(spec.gesture==='dragToTarget'){
    const r=scene.operation.regions[spec.region || 'target'];
    node.onpointerdown({button:0,pointerId:1,clientX:spec.x,clientY:spec.y,stopPropagation(){}});node.onpointerup({pointerId:1,clientX:5,clientY:5});assert.equal(p.state.step,i,'wrong target no count');
    await new Promise(r=>setTimeout(r,1));
    if(mode==='click'){node.onclick();const target=scene.operation.objects.find(o=>o.target && (o.region || 'target')===spec.region && i>=o.fromStep && i<=o.toStep);assert.ok(target,`${id} has keyboard target`);p.find(target.action).onclick();}
    else{node.onpointerdown({button:0,pointerId:2,clientX:spec.x,clientY:spec.y,stopPropagation(){}});node.onpointerup({pointerId:2,clientX:(r.left+r.right)/2,clientY:(r.top+r.bottom)/2});}
   }else if(spec.gesture==='tracePath'){
    if(mode==='click')for(const point of spec.path)node.onclick();
    else{const start=spec.path[0],end=spec.path.at(-1);node.onpointerdown({button:0,pointerId:3,clientX:start[0],clientY:start[1],stopPropagation(){}});for(const point of spec.path.slice(1))node.onpointermove({pointerId:3,clientX:point[0],clientY:point[1]});node.onpointerup({pointerId:3,clientX:end[0],clientY:end[1]});}
   }else node.onclick();
   assert.equal(p.state.step,i+1,`${scene.id}/${id}/${mode}`);
   for(let k=0;k<30;k++)node.onclick();assert.equal(p.state.step,i+1,'completed no-op');assert.ok(node.disabled);assert.ok(node.hidden,'completed tool disappears');
   for(const route of p.plane.children[0].children.filter(n=>n.dataset?.traceAction))if(route.dataset.traceAction!==scene.operation.steps[i+1]){assert.ok(route.hidden,'no stale/future path');assert.equal(route.style.display,'none');}
   const guideLine=p.plane.children[0].children.find(n=>n.classes?.has('fp-wood-arrow'));
   if(guideLine){const next=scene.operation.objects.find(o=>o.action===scene.operation.steps[i+1]),r=next?.gesture==='dragToTarget' && scene.operation.regions[next.region];
    assert.equal(guideLine.children[0].attrs.d || '',r?`M${next.x} ${next.y} L${(r.left+r.right)/2} ${(r.top+r.bottom)/2} m-2 -1 L${(r.left+r.right)/2} ${(r.top+r.bottom)/2} l-1 -2`:'',`${scene.id}/${id} guide follows the next step`);}
   await new Promise(r=>setTimeout(r,1));
  }
  assert.ok(operationComplete(scene,p.state));assert.equal(p.changes,scene.operation.steps.length);assert.equal(operationState(scene,p.state).step,scene.operation.steps.length);
  assert.ok(!p.plane.children[0].children.some(n=>n.dataset?.region && !n.hidden));
  const arrow=p.plane.children[0].children.find(n=>n.classes?.has('fp-wood-arrow'));if(arrow)assert.equal(arrow.children[0].attrs.d,'');p.ctl.dispose();
 }
 // Motion completion is the only commit; repeated activation and cancellation cannot count.
 for(const scene of lesson.scenes)for(const spec of scene.operation.objects.filter(o=>o.viewMotion)){
  const step=scene.operation.steps.indexOf(spec.action);const p=setup(scene,false,{step});p.ctl.setPaused(false);const n=p.find(spec.action);n.onclick();const a=animations.at(-1);assert.equal(p.state.step,step);for(let k=0;k<30;k++)n.onclick();assert.equal(p.state.step,step);a.onfinish();assert.equal(p.state.step,step+1);p.ctl.dispose();
  for(const mode of ['pause','dispose']){const q=setup(scene,false,{step});q.ctl.setPaused(false);q.find(spec.action).onclick();if(mode==='pause')q.ctl.setPaused(true);else q.ctl.dispose();assert.equal(q.state.step,step);q.ctl.dispose();}
 }
 // Cancelled pointer drags/paths and wrong-order direct state events never advance.
 for(const scene of lesson.scenes)for(const spec of scene.operation.objects.filter(o=>['dragToTarget','tracePath'].includes(o.gesture))){
  const step=scene.operation.steps.indexOf(spec.action);for(const mode of ['pointercancel','pause','dispose']){const p=setup(scene,true,{step});p.ctl.setPaused(false);const n=p.find(spec.action);n.onpointerdown({button:0,pointerId:1,clientX:spec.x,clientY:spec.y,stopPropagation(){}});if(mode==='pointercancel')n.onpointercancel();else if(mode==='pause')p.ctl.setPaused(true);else p.ctl.dispose();assert.equal(p.state.step,step);p.ctl.dispose();}
 }
 for(const scene of lesson.scenes){const state=operationState(scene);assert.equal(operate(scene,state,scene.operation.steps.at(-1)),false);assert.equal(state.step,0);}
 // Strategy handlers (including wrong choices and double completion) use deterministic seeds.
 for(const scene of lesson.scenes)for(const strategy of scene.strategies){
  const panel=new Element(),plane=new Element(),stage=new Element();let completed=0,words=[];
  const dispose=mountStrategy({strategy,panel,plane,stage,states:lesson.meter.states,onDone(){completed++;},onWords(w){words.push(...w);},focus(){},assetBase:'/assets/'});
  if(strategy.type==='predict'){
   const row=panel.children.find(n=>n.className==='fp-card-row');assert.deepEqual(row.children.map(n=>n.children[0].children[0].textContent),seededOrder(3,strategy.id).map(i=>strategy.options[i]));row.children[0].children[0].click();assert.equal(completed,1);
  }else{
   const buttons=plane.children.filter(n=>n.tagName==='button');for(let i=0;i<strategy.options.length;i++)if(!strategy.answer.includes(i))buttons[i].click();assert.equal(completed,0);
   for(const i of strategy.answer){buttons[i].click();buttons[i].click();}assert.equal(completed,0);const next=panel.querySelector('[data-strategy-next]');assert.ok(next);next.click();next.click();assert.equal(completed,1);if(strategy.type==='emotionClue')assert.deepEqual([...new Set(words)],['不服氣']);
  }dispose();assert.equal(plane.children.length,0);
 }
}finally{Object.assign(globalThis,saved);}


const assetDir=new URL('../public/assets/situation/115BG3H02/',import.meta.url);
const files=readdirSync(assetDir,{recursive:true}).filter(f=>f.endsWith('.webp'));const bytes=files.reduce((n,f)=>n+statSync(new URL(f,assetDir)).size,0);
for(const s of lesson.scenes)for(const f of [...s.art.images,...s.operation.objects.filter(o=>o.sprite).map(o=>`sprites/${o.sprite}.webp`),...s.questions.at(-1).summaryImages,...(s.art.stepOverlays || []).map(o=>`sprites/${o.sprite}.webp`)])assert.ok(files.includes(f),`missing ${f}`);
assert.ok(bytes<=4*1024*1024);
console.log(`PASS one-dot: 48 units, 18 steps (3/6/6/3), ${files.length} WebP, ${bytes} bytes`);
try{checkGeometry();console.log(`PASS one-dot geometry: ${visibilityChecks} visibility checks`);}catch(e){console.error(e.message,e.actual);process.exitCode=1;}
