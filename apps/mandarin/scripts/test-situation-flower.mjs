import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync,readdirSync} from 'node:fs';
import {webcrypto,createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {homedir} from 'node:os';
import lesson from '../src/data/situationLessons/115BG4K01.js';
import legacy from '../src/data/situationLessons/115AG4K12.js';
import {validateSituationLesson,validateUnlockedLesson,storyUnitKeys,meterFor} from '../src/data/situationLessons/schema.js';
import {splitSentences} from '../src/utils/readingUnits.js';
import {classroomPassword} from './classroom-password.mjs';
import {sceneIllustrationLayout} from '../src/activities/firstPersonLayout.js';
import {operationState,mountOperation,operationComplete,operate} from '../src/activities/firstPersonInteraction.js';
import {mountStrategy,chooseStrategy,storySummary} from '../src/activities/situation/strategies.js';
import {seededOrder} from '../src/utils/shuffle.js';
validateSituationLesson(lesson);
assert.deepEqual(lesson.paragraphCounts,[4,5,7,4,6,7,5,7,10]);assert.equal(lesson.sentenceCount,55);assert.deepEqual(lesson.excludedUnits,[]);assert.ok(!lesson.scriptTap);
const covered=lesson.scenes.flatMap(s=>s.timeline.filter(t=>['intro','read'].includes(t.kind)).flatMap(t=>t.refs.flatMap(r=>r.sentences.map(n=>`${r.para}:${n}`))));
assert.deepEqual(covered,storyUnitKeys(lesson));assert.equal(new Set(covered).size,55);
assert.deepEqual(lesson.scenes.map(s=>s.operation.steps.length),[3,7,5,4]);
assert.deepEqual(lesson.scenes.map(s=>s.operation.steps),[['take','smell','admire'],['find','wash','water','arrange','dust','tidy','place'],['collect','sweep','drink','window','weed'],['mirror','comb','face','coat']]);
assert.deepEqual(Object.entries(lesson.speakers).filter(([,v])=>v),[['9:6','他'],['9:7','他'],['9:8','他']]);
// Only the explicitly approved first opening may run nine adjacent spoken units.
for(const s of lesson.scenes){
 assert.equal(s.operation.focus.length,s.operation.steps.length+1);assert.ok(s.operation.prompts.every(p=>[...p].length<=12 && !/[懶]/.test(p)));assert.ok(s.operation.silentObserve);assert.ok(s.timeline.filter(t=>t.kind==='intro').every(t=>t.hideOperations));assert.equal(s.questions.at(-1).operationType,'summaryCard');assert.equal(new Set(s.questions.at(-1).summaryImages).size,3);
 let run=[];for(const t of s.timeline){if(['act','strategy','question'].includes(t.kind))run=[];if(['intro','read'].includes(t.kind)){run.push(...t.refs.flatMap(r=>r.sentences.map(n=>`${r.para}:${n}`)));if(run.length>8)assert.deepEqual(run,['1:0','1:1','1:2','1:3','2:0','2:1','2:2','2:3','2:4']);}}
 for(const t of s.strategies){assert.ok(t.refs.length);if(t.type==='predict'){assert.ok(!('answer'in t));assert.ok(t.shuffleOptions);}else{assert.ok(t.options.length>t.answer.length);assert.ok(t.options.every(o=>o.refs.length));}}
}
const e=JSON.parse(readFileSync(new URL('../public/data/readings.enc.json',import.meta.url)));
const localFile=homedir()+'/mandarin-work/reading-tool-lessons/115KG4B01.json';
// Import only tokenise, never execute encrypt_readings.py as a program or write readings.
function localParas(){return JSON.parse(execFileSync('python3',['-c',`import importlib.util,json,sys
from pathlib import Path
spec=importlib.util.spec_from_file_location('reading_tokens','tools/encrypt_readings.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
d=json.loads(Path(sys.argv[1]).read_text())
print(json.dumps(m.tokenise(d['text'],d.get('overrides',{})),ensure_ascii=False))`,localFile],{cwd:new URL('..',import.meta.url),encoding:'utf8',stdio:['ignore','pipe','pipe']}));}
let paras;
if(e.lessons.includes(lesson.lessonId)){
 const password=classroomPassword();assert.ok(password,'local classroom credential is required');
 const raw=await webcrypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);const key=await webcrypto.subtle.deriveKey({name:'PBKDF2',salt:Buffer.from(e.salt,'base64'),iterations:e.iter,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['decrypt']);const rs=JSON.parse(new TextDecoder().decode(await webcrypto.subtle.decrypt({name:'AES-GCM',iv:Buffer.from(e.iv,'base64')},key,Buffer.from(e.data,'base64'))));paras=rs[lesson.lessonId].paras;
 console.log('flower: 已核對正式密文與本機來源');
}else{paras=localParas();console.log('密文尚未收錄，只驗本機明碼');}
const ps=new Map();for(const u of splitSentences(paras)){const p=u.paraIndex+1;if(!ps.has(p))ps.set(p,[]);ps.get(p).push(u.text);}await validateUnlockedLesson(lesson,ps);
const digest=t=>createHash('sha256').update(t).digest('hex');
assert.deepEqual(splitSentences(localParas()).map(u=>digest(u.text)),splitSentences(paras).map(u=>digest(u.text)),'local/encrypted unit equality');
const configSource=readFileSync(new URL('../src/data/situationLessons/115BG4K01.js',import.meta.url),'utf8');for(const lines of ps.values())for(const t of lines)for(let n=0;n+15<=t.length;n++)assert.ok(!configSource.includes(t.slice(n,n+15)),'no 15-character original passage in config');
const bad=structuredClone(lesson);bad.scenes[0].clues[0].refs[0].sha[0]='00000000';await assert.rejects(()=>validateUnlockedLesson(bad,ps));
assert.deepEqual(lesson.meter.states,['眼前一亮','美極了','很不滿意','無比舒暢']);assert.equal(lesson.meter.title,'他的心情');assert.equal(lesson.meter.subject,'他');
assert.deepEqual(lesson.meter.events,[{para:3,n:6,state:0,level:1},{para:4,n:1,state:1,level:1},{para:8,n:4,state:2,level:1},{para:9,n:1,state:3,level:1}]);
// Simulate every read/act transition using the same saved read history as the page.
let last=-1;for(const s of lesson.scenes){let step=0,history=[];for(const t of s.timeline){if(['intro','read'].includes(t.kind))for(const r of t.refs)for(const n of r.sentences){history.push(`${r.para}:${n}`);const current=meterFor(lesson,s,step,false,{para:r.para,n},history);const events=lesson.meter.events.filter(e=>e.para<r.para || e.para===r.para && e.n<=n);const expected=events.at(-1);assert.equal(current.level,expected?1:0);if(expected){const index=lesson.meter.states.indexOf(current.label);assert.equal(index,expected.state);assert.ok(index>=last);last=index;}}
 if(t.kind==='act'){for(;step<(t.untilStep || s.operation.steps.length);step++){const value=meterFor(lesson,s,step+1,false,null,history);assert.equal(value.level,last<0?0:1);if(last>=0)assert.equal(value.label,lesson.meter.states[last],'act must retain latest read event');}}}}
assert.equal(meterFor(lesson,lesson.scenes[0],2,false,null,['3:6']).label,'眼前一亮');assert.equal(meterFor(lesson,lesson.scenes[2],5,false,null,['8:4']).label,'很不滿意');
for(const s of legacy.scenes)for(let i=0;i<=s.operation.steps.length;i++)assert.deepEqual(meterFor(legacy,s,i),meterFor(legacy,s,i,false,null,['1:99']),'unconfigured legacy ignores read history');
const third=lesson.scenes[2],fourth=lesson.scenes[3];
for(const t of third.timeline.filter(t=>t.kind==='read' && t.refs[0].para===8))assert.equal(third.art.images[t.imageIndex],t.refs[0].sentences[0]===0?'yard-before.webp':'yard-after.webp');
assert.equal(fourth.art.images[fourth.timeline.find(t=>t.kind==='read').imageIndex],'mirror-before.webp');assert.deepEqual(fourth.art.actStepImages,[0,1,1,1,2]);
assert.deepEqual(fourth.art.stepOverlays.map(o=>[o.x*24,o.y*10.24,o.width*24,o.height*10.24]),[[815,120,485,530],[815,120,485,530]]);
assert.equal(chooseStrategy(lesson.scenes[0].strategies[0],2).feedback,'再看看那束花');assert.equal(chooseStrategy(lesson.scenes[1].strategies[0],1).feedback,'裝水是洗完以後的事，再看看花瓶外面。');
assert.equal(fourth.questions[1].lockOrderSelections,true);assert.equal(new Set(fourth.questions[1].options).size,4);
const done=lesson.scenes.map(()=>({done:true}));assert.equal(storySummary(lesson,done),lesson.scenes.map(s=>s.questions.at(-1).options[0]).join('，')+'。');assert.equal(storySummary({...lesson,summaryLast:undefined},done),lesson.scenes[0].questions[0].options[0]+'。');

let visibilityChecks=0;
const sizes=[[1366,900],[820,1180],[375,812],[678,771]];
const panFor=(w,iw,x)=>Math.max(0,Math.min(1,(iw*x/100-w/2)/(iw-w || 1)));
function geometry(s,w,h,focus){const iw=sceneIllustrationLayout(w,h,.5,s.art).imageWidth;return sceneIllustrationLayout(w,h,panFor(w,iw,focus),s.art);}
function box(g,o){const x=g.left+g.imageWidth*o.x/100,y=g.top+g.imageHeight*o.y/100;return {x,y,rx:Math.max(22,g.imageWidth*(o.width || 0)/200),ry:Math.max(22,g.imageWidth*(o.width || 0)*(o.ratio || 1)/200)};}
function visible(s,w,h,o,focus,panel=false){const b=box(geometry(s,w,h,focus),o);assert.ok(b.x-b.rx>=-1e-8 && b.x+b.rx<=w+1e-8,`${s.id} ${o.action || o.label} x ${w}x${h}`);assert.ok(b.y-b.ry>=0 && b.y+b.ry<=h*(panel?.74:1),`${s.id} ${o.action || o.label} y ${w}x${h}`);visibilityChecks++;}
for(const s of lesson.scenes)for(const[w,h]of sizes){
 for(const read of [false,true])for(const pan of [0,.5,1]){const g=sceneIllustrationLayout(w,h,pan,s.art,read);assert.ok(g.left<=0 && g.top<=0 && g.left+g.imageWidth>=w-1e-8 && g.top+g.imageHeight>=h,'full cover');}
 for(let step=0;step<=s.operation.steps.length;step++){
  const active=s.operation.objects.filter(o=>!o.passive && step>=o.fromStep && step<=o.toStep && !s.operation.steps.slice(0,step).includes(o.action));
  for(const o of active)visible(s,w,h,o,s.operation.focus[step]);
  const g=geometry(s,w,h,s.operation.focus[step]);
  for(const o of active.filter(o=>!o.target && o.sprite))for(const r of s.operation.protectedRegions){const a=box(g,o),b=box(g,r);assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,`${s.id} tool covers protected face`);}
  if(s.act===4)for(const o of active.filter(o=>o.sprite)){const a=box(g,o),b=box(g,{x:44,y:70,width:34,ratio:.5});assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,'tools must rest on the shelf, clear of his body');}
  for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){const a=box(g,active[i]),b=box(g,active[j]);assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,`${s.id} interactive objects overlap`);}
  // Completed sprites must not cover the next interactive object.
  const completed=s.operation.objects.filter(o=>o.sprite && step>=o.fromStep && step<=o.toStep && s.operation.steps.slice(0,step).includes(o.action) && o.destination);
  for(const o of active)for(const c of completed){const a=box(g,o),b=box(g,{...c,x:c.destination[0],y:c.destination[1],width:c.destinationWidth || c.width});assert.ok(Math.abs(a.x-b.x)>=a.rx+b.rx || Math.abs(a.y-b.y)>=a.ry+b.ry,`${s.id} completed sprite covers active object`);}
 }
 for(const t of s.strategies.filter(t=>t.type!=='predict'))for(const o of t.options)visible(s,w,h,{...o,width:0},t.focus,true);
}

const animations=[];
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.style={setProperty(k,v){this[k]=v;},removeProperty(k){delete this[k];}};this.dataset={};this.attrs={};this.events={};this.classes=new Set();this.classList={add:n=>this.classes.add(n),remove:n=>this.classes.delete(n),toggle:(n,v)=>v?this.classes.add(n):this.classes.delete(n)};}
 append(...xs){for(const x of xs){x.parentElement=this;this.children.push(x);}}appendChild(x){this.append(x);}prepend(x){x.parentElement=this;this.children.unshift(x);}setAttribute(k,v){this.attrs[k]=v;if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=v;}
 addEventListener(k,f){(this.events[k] ||= []).push(f);}removeEventListener(k,f){this.events[k]=(this.events[k] || []).filter(fn=>fn!==f);}replaceChildren(...xs){this.children=[];this.append(...xs);}remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(x=>x!==this);}setPointerCapture(){}getBoundingClientRect(){return{left:0,top:0,width:100,height:100};}
 hasAttribute(k){return Object.hasOwn(this.attrs,k);}removeAttribute(k){delete this.attrs[k];if(k==='src')delete this.src;}querySelectorAll(s){return this.children.flatMap(n=>[...(n.tagName===s?[n]:[]),...(n.querySelectorAll?.(s)||[])]);}querySelector(s){return this.children.find(x=>s==='img' && x.tagName==='img' || s==='[data-strategy-next]' && x.attrs?.['data-strategy-next']) || this.children.map(x=>x.querySelector?.(s)).find(Boolean) || null;}
 closest(s){return s==='button' && this.tagName==='button'?this:null;}click(){this.onclick?.();for(const f of this.events.click || [])f({target:this});}
 animate(){const a={cancel(){this.oncancel?.();}};animations.push(a);return a;}
}
globalThis.innerWidth=1366;globalThis.innerHeight=900;
const saved={document:globalThis.document,Image:globalThis.Image,performance:globalThis.performance};let now=1000;globalThis.performance={now:()=>now};globalThis.document={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),createTextNode:t=>({textContent:t})};globalThis.Image=class extends Element{constructor(){super('img');}};
function setup(s,reduced=true,raw){const state=operationState(s,raw),outer=new Element(),host=new Element(),plane=new Element();outer.append(host);host.append(plane);let changes=0,reenter;const ctl=mountOperation(plane,{scene:s,state,reduced:()=>reduced,changed(){changes++;reenter?.();}});const find=id=>plane.children[0].children.find(n=>n.dataset.action===id);return {state,ctl,find,plane,outer,setReenter:fn=>reenter=fn,get changes(){return changes;}};}

// 只點場景的步驟要有明顯提示，且點擊處真的落在窗戶與鏡子上（CF 2026-12-26 試玩回報不知道點哪裡）。
for(const s of lesson.scenes)for(const o of s.operation.objects)if(!o.sprite && !o.target)assert.equal(o.tapCue,true,`${o.action} needs a visible cue`);
{const at=(s,a)=>lesson.scenes[s].operation.objects.find(o=>o.action===a),w=at(2,'window'),m=at(3,'mirror');
 assert.ok(w.x>=50 && w.x<=78 && w.y>=5 && w.y<=37,'window cue on the window');assert.ok(Math.abs(m.x-34)<=2 && Math.abs(m.y-22.5)<=3,'mirror cue on the mirror');}
try{
 // Real DOM handlers: every action works through pointer or the click/keyboard alternative.
 for(const scene of lesson.scenes)for(const mode of ['click','pointer']){
  const p=setup(scene);p.ctl.setPaused(false);
  for(const[i,id]of scene.operation.steps.entries()){
   const node=p.find(id),spec=scene.operation.objects.find(o=>o.action===id);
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
    else{const start=spec.path[0],end=spec.path.at(-1);node.onpointerdown({button:0,pointerId:3,clientX:start[0],clientY:start[1],stopPropagation(){}});node.onpointermove({pointerId:3,clientX:end[0],clientY:end[1]});node.onpointerup({pointerId:3,clientX:end[0],clientY:end[1]});}
   }else node.onclick();
   assert.equal(p.state.step,i+1,`${scene.id}/${id}/${mode}`);
   for(let k=0;k<30;k++)node.onclick();assert.equal(p.state.step,i+1,'completed no-op');assert.ok(node.disabled);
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
   for(const i of strategy.answer){buttons[i].click();buttons[i].click();}assert.equal(completed,0);const next=panel.querySelector('[data-strategy-next]');assert.ok(next);next.click();next.click();assert.equal(completed,1);if(strategy.type==='emotionClue')assert.deepEqual([...new Set(words)],['眼前一亮']);
  }dispose();assert.equal(plane.children.length,0);
 }
}finally{Object.assign(globalThis,saved);}
// Mount the actual renderer with a minimal host: local patches follow source geometry,
// image overrides do not win over an opted-in act transition, old art is unchanged.
const rendererSource=readFileSync(new URL('../src/activities/firstPersonIllustrated.js',import.meta.url),'utf8').replaceAll('import.meta.env.BASE_URL',"'/'").replace(/from '(\.[^']+)'/g,(_,p)=>`from '${new URL(p,new URL('../src/activities/firstPersonIllustrated.js',import.meta.url)).href}'`);
const {mountFirstPersonScene}=await import('data:text/javascript,'+encodeURIComponent(rendererSource+'\n//# sourceURL=flower-renderer-test.js'));
const rendererGlobals=Object.fromEntries(['document','Image','matchMedia','ResizeObserver','requestAnimationFrame','cancelAnimationFrame'].map(k=>[k,globalThis[k]]));
globalThis.document={hidden:false,createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),createTextNode:t=>({textContent:t}),addEventListener(){},removeEventListener(){}};
globalThis.Image=class extends Element{constructor(){super('img');}};
globalThis.matchMedia=()=>({addEventListener(){},removeEventListener(){}});globalThis.ResizeObserver=class{observe(){}disconnect(){}};globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
try{
 for(const scene of [fourth,lesson.scenes[0],legacy.scenes[0]]){
  const host=new Element();host.clientWidth=678;host.clientHeight=771;const operation=operationState(scene);
  const ctl=await mountFirstPersonScene(host,{phase:scene,operation,calm:true});
  const plane=host.children[0].children[0];const frames=plane.children.filter(n=>n.className==='fp-illustration-frame');const patches=plane.children.filter(n=>n.src?.includes('/sprites/') && !n.className);
  if(scene===fourth){
   for(let step=0;step<=4;step++){operation.step=step;ctl.setOptions({beat:'act',imageIndex:step?1:0,calm:true,paused:true});assert.equal(ctl.imageIndex,[0,1,1,1,2][step]);assert.equal(frames[ctl.imageIndex].style.opacity,'1');assert.deepEqual(patches.map(n=>!n.hidden),[step===2,step===3]);}
   for(let i=0;i<patches.length;i++){const o=scene.art.stepOverlays[i],p=patches[i];assert.equal(p.style.left,`${o.x}%`);assert.equal(p.style.top,`${o.y}%`);assert.equal(p.style.width,`${o.width}%`);assert.equal(p.style.height,`${o.height}%`);assert.equal(p.style.pointerEvents,'none');assert.equal(p.attrs['aria-hidden'],'true');assert.ok(!p.onclick && !p.onpointerdown);}
   operation.step=3;ctl.setOptions({beat:'read',imageIndex:2,calm:true,paused:true});assert.ok(patches.every(n=>n.hidden),'patches must not leak onto other frames');
  }else{for(const imageIndex of [0,1])if(scene.art.images[imageIndex]){ctl.setOptions({beat:'act',imageIndex,calm:true,paused:true});assert.equal(ctl.imageIndex,imageIndex,'unconfigured art obeys existing explicit image override');}}
  ctl.dispose();assert.ok(patches.every(n=>!n.attrs.src));
 }
}finally{Object.assign(globalThis,rendererGlobals);}
const page=readFileSync(new URL('../src/pages/FirstPersonPage.js',import.meta.url),'utf8');assert.match(page,/pick.disabled=place>=0/);assert.match(page,/第\$\{place\+1\}排序格已填好/);assert.match(page,/remembered, readRef, state.read/);assert.match(page,/subtitle\?\.remove\(\); subtitle=null; beat=value/);assert.match(readFileSync(new URL('../src/utils/speech.js',import.meta.url),'utf8'),/utter.lang = 'zh-TW'/);
const folder=new URL('../public/'+lesson.assetBase,import.meta.url);
const all=readdirSync(folder).flatMap(f=>f==='sprites'?readdirSync(new URL('sprites/',folder)).map(n=>'sprites/'+n):[f]);
const used=new Set(lesson.scenes.flatMap(s=>[...s.art.images,...s.questions.flatMap(q=>q.summaryImages || []),...s.operation.objects.flatMap(o=>[o.sprite,o.completedSprite].filter(Boolean).map(n=>'sprites/'+n+'.webp')),...(s.art.stepOverlays || []).map(o=>'sprites/'+o.sprite+'.webp')]));
assert.deepEqual([...used].sort(),all.sort(),'all supplied assets accounted for');
function dimensions(b){const tag=b.toString('ascii',12,16);if(tag==='VP8X')return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(tag==='VP8 ')return[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];if(tag==='VP8L'){const v=b.readUInt32LE(21);return[(v&16383)+1,((v>>>14)&16383)+1];}throw Error('unsupported WebP');}
let total=0;for(const f of all){const b=readFileSync(new URL(f,folder));total+=b.length;assert.ok(b.length<=(f.startsWith('sprites/')?120:300)*1024,f);assert.deepEqual(dimensions(b),!f.startsWith('sprites/')?[2400,1024]:f.startsWith('sprites/summary-')?[720,300]:f.startsWith('sprites/mirror-')?[485,530]:[320,320]);}assert.ok(total<=4*1024*1024);
console.log(`PASS flower: 55 units/hash/source, 19 steps (3/7/5/4), timeline, meter, real pointer/click/repeat/cancel/strategy handlers, ${visibilityChecks} four-size visibility checks; ${all.length} WebP, ${total} bytes`);
