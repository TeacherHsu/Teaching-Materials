import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
import {homedir} from 'node:os';
import lesson from '../src/data/situationLessons/115BG2H02.js';
import {validateSituationLesson,validateUnlockedLesson,storyUnitKeys,meterFor} from '../src/data/situationLessons/schema.js';
import {splitSentences} from '../src/utils/readingUnits.js';
import {sceneIllustrationLayout} from '../src/activities/firstPersonLayout.js';
import {operationState,mountOperation,operationComplete,operate} from '../src/activities/firstPersonInteraction.js';
import {mountStrategy} from '../src/activities/situation/strategies.js';
import {seededOrder} from '../src/utils/shuffle.js';
validateSituationLesson(lesson);
assert.deepEqual(lesson.paragraphCounts,[7,12,11,8]);assert.equal(lesson.sentenceCount,38);
const covered=lesson.scenes.flatMap(s=>s.timeline.filter(t=>['intro','read'].includes(t.kind)).flatMap(t=>t.refs.flatMap(r=>r.sentences.map(n=>`${r.para}:${n}`))));
assert.deepEqual(covered,storyUnitKeys(lesson));assert.equal(new Set(covered).size,38);
assert.deepEqual(lesson.scenes.map(s=>s.operation.steps),[['near','roll'],['jump','spin','tree','road','river','shout'],['rise','plants','animals'],['hold','fall','land','bloom']]);
// 原文只在家中 Mac；沒有時只略過原文與雜湊核對，其餘照跑。
const sourceFile=homedir()+'/mandarin-work/reading-tool-lessons/115HG2B02.json';
if(existsSync(sourceFile)){
 const paras=JSON.parse(readFileSync(sourceFile)).text.trim().split(/\n\s*\n/).map(p=>p.split('\n').map(line=>line.split('|').filter(Boolean).map(t=>[t.replace(/\s/g,''),'',null])));
 const ps=new Map();for(const u of splitSentences(paras)){const p=u.paraIndex+1;if(!ps.has(p))ps.set(p,[]);ps.get(p).push(u.text);}
 await validateUnlockedLesson(lesson,ps);
 const bad=structuredClone(lesson);bad.scenes[0].clues[0].refs[0].sha[0]='00000000';await assert.rejects(()=>validateUnlockedLesson(bad,ps));
 const config=readFileSync(new URL('../src/data/situationLessons/115BG2H02.js',import.meta.url),'utf8');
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
// 每段原文搭配的圖：花海不可在讀到第4段後半前出現。
assert.deepEqual(lesson.scenes.map(s=>s.timeline.filter(t=>t.refs).map(t=>[t.refs[0].para,t.refs[0].sentences[0],s.art.images[t.imageIndex].replace('.webp','')])),[
 [[1,0,'cloud'],[1,1,'cloud'],[1,3,'lily'],[1,6,'cloud']],
 [[2,0,'wind'],[2,4,'treeroad'],[2,5,'treeroad'],[2,6,'river'],[2,9,'sea']],
 [[3,0,'sunray'],[3,3,'cloud'],[3,5,'earth'],[3,8,'cloud']],
 [[4,0,'desert-rain'],[4,4,'flowers']]]);
{const t=lesson.scenes[3].timeline,i=lesson.scenes[3].art.images.indexOf('flowers.webp'),predict=t.findIndex(e=>e.kind==='strategy');assert.ok(t.findIndex(e=>e.imageIndex===i)>predict && predict>0,'no flowers before the prediction');}
// 量表只在讀到原文後前進，讀到「害怕」前不出現。
assert.deepEqual(lesson.meter.events,[{para:3,n:2,state:0,level:3},{para:3,n:9,state:1,level:2},{para:4,n:6,state:2,level:3}]);
const history=[];for(const s of lesson.scenes)for(const t of s.timeline)for(const r of t.refs || [])for(const n of r.sentences){history.push(`${r.para}:${n}`);const m=meterFor(lesson,s,0,false,{para:r.para,n},history);const e=lesson.meter.events.filter(e=>e.para<r.para || e.para===r.para && e.n<=n).at(-1);assert.equal(m.level,e?.level || 0);}
for(const n of [0,1,2])assert.deepEqual(lesson.scenes[n].meterRevealAt,{para:3,n:2});
assert.deepEqual(lesson.scenes[3].strategies[0].revealAt,{para:4,n:5});
const said=k=>Object.entries(lesson.speakers).filter(([,v])=>v===k).map(([k])=>k);assert.deepEqual(said('泡泡'),['1:3','1:4','1:5']);assert.deepEqual(said('波波'),['2:11']);assert.deepEqual(said('雲媽媽'),['3:4','3:5','3:6','3:7']);
// 淺色背景上的虛線和放置框要用深色，否則看不見。
assert.ok(lesson.scenes[1].operation.traceDark && lesson.scenes[1].operation.dropDark && lesson.scenes[2].operation.traceDark && lesson.scenes[3].operation.dropDark);
{const c=structuredClone(lesson);c.scenes[1].operation.dropDark='yes';assert.throws(()=>validateSituationLesson(c),/drop dark/);}
// 角色跟著步驟換：荷葉上只有泡泡（那是泡泡的探險），波波的表情照原文改變。
const drawn=(n,step,k)=>lesson.scenes[n-1].art.stepOverlays.filter(o=>step>=o.fromStep && step<=o.toStep && o.imageIndices.includes(k)).map(o=>o.sprite);
assert.ok(lesson.scenes[0].art.stepOverlays.filter(o=>o.imageIndices.includes(1)).every(o=>o.sprite==='paopao'));
for(const [n,step,k,want] of [[1,0,0,['bobo','paopao']],[1,1,1,[]],[1,2,1,['paopao']],[1,2,0,['bobo-happy','paopao']],
 [2,0,0,['paopao']],[2,1,1,[]],[2,2,1,['bobo-scared']],[2,2,2,[]],[2,3,2,[]],[2,3,5,['bobo-scared']],[2,4,5,[]],[2,4,2,['bobo-scared']],[2,4,3,[]],[2,5,3,['bobo-scared']],[2,5,4,['bobo-scared']],[2,6,4,['bobo-scared']],
 [3,0,0,[]],[3,1,0,['bobo-scared']],[3,3,1,['bobo-scared']],[3,3,3,['bobo']],
 [4,0,0,['bobo','friends']],[4,1,0,[]],[4,2,1,[]],[4,3,2,['trio']],[4,4,3,['bobo-happy']]])assert.deepEqual(drawn(n,step,k),want,`${n}/${step}/${k}`);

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
   for(const i of strategy.answer){buttons[i].click();buttons[i].click();}assert.equal(completed,0);const next=panel.querySelector('[data-strategy-next]');assert.ok(next);next.click();next.click();assert.equal(completed,1);
  }dispose();assert.equal(plane.children.length,0);
 }
}finally{Object.assign(globalThis,saved);}


const assetDir=new URL('../public/assets/situation/115BG2H02/',import.meta.url);
const files=readdirSync(assetDir,{recursive:true}).filter(f=>f.endsWith('.webp'));const bytes=files.reduce((n,f)=>n+statSync(new URL(f,assetDir)).size,0);
for(const s of lesson.scenes)for(const f of [...s.art.images,...s.operation.objects.filter(o=>o.sprite).map(o=>`sprites/${o.sprite}.webp`),...s.questions.at(-1).summaryImages,...(s.art.stepOverlays || []).map(o=>`sprites/${o.sprite}.webp`)])assert.ok(files.includes(f),`missing ${f}`);
assert.ok(bytes<=4*1024*1024);
console.log(`PASS waterdrop: 38 units, 15 steps (2/6/3/4), ${files.length} WebP, ${bytes} bytes`);
try{checkGeometry();console.log(`PASS waterdrop geometry: ${visibilityChecks} visibility checks`);}catch(e){console.error(e.message,e.actual);process.exitCode=1;}
