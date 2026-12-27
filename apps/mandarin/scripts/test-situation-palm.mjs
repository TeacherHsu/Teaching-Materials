import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {homedir} from 'node:os';
import lesson from '../src/data/situationLessons/115BG4K12.js';
import legacy from '../src/data/situationLessons/115AG4K12.js';
import {validateSituationLesson,validateUnlockedLesson,storyUnitKeys,meterFor} from '../src/data/situationLessons/schema.js';
import {splitSentences} from '../src/utils/readingUnits.js';
import {sceneIllustrationLayout} from '../src/activities/firstPersonLayout.js';
import {operationState,mountOperation,operationComplete,operate} from '../src/activities/firstPersonInteraction.js';
import {mountStrategy,storySummary} from '../src/activities/situation/strategies.js';
import {meterRevealed} from '../src/activities/firstPersonPresentation.js';
import {seededOrder} from '../src/utils/shuffle.js';
validateSituationLesson(lesson);
assert.deepEqual(lesson.paragraphCounts,[9,8,2,7,4,15,5,4,8,2]);assert.equal(lesson.sentenceCount,64);assert.deepEqual(lesson.excludedUnits,[]);assert.ok(!lesson.scriptTap);
const covered=lesson.scenes.flatMap(s=>s.timeline.filter(t=>['intro','read'].includes(t.kind)).flatMap(t=>t.refs.flatMap(r=>r.sentences.map(n=>`${r.para}:${n}`))));
assert.deepEqual(covered,storyUnitKeys(lesson));assert.equal(new Set(covered).size,64);
assert.deepEqual(lesson.scenes.map(s=>s.operation.steps.length),[3,5,5,3]);
assert.deepEqual(lesson.scenes.map(s=>s.operation.steps),[['look','wave','gate'],['swing','ride','jump','chant','fly'],['pass','take','blow','write','back'],['near','find','flee']]);
// Read only the authorized local source; no encryption program or credentials.
const sourceFile=homedir()+'/mandarin-work/reading-tool-lessons/115KG4B12.json',hasLocalSource=existsSync(sourceFile);
const ps=new Map();
if(hasLocalSource){
const raw=JSON.parse(readFileSync(sourceFile));
const paras=raw.text.trim().split(/\n\s*\n/).map(p=>p.split('\n').map(line=>line.split('|').filter(Boolean).map(t=>[t.replace(/\s/g,''),'',null])));
for(const u of splitSentences(paras)){const p=u.paraIndex+1;if(!ps.has(p))ps.set(p,[]);ps.get(p).push(u.text);}await validateUnlockedLesson(lesson,ps);
}else{
 // CI has no lesson text: only hash/quotation checks are skipped; every other check still runs with placeholder quotes.
 console.log('⏭ 略過原文核對：這台電腦沒有本機朗讀檔');
 ps.set(6,Array(15).fill('「佔位文字」'));ps.set(9,Array(8).fill('「佔位文字」'));
}
assert.ok(JSON.parse(readFileSync(new URL('../public/data/readings.enc.json',import.meta.url))).lessons.includes(lesson.lessonId),'existing encrypted lesson registered');
const configSource=readFileSync(new URL('../src/data/situationLessons/115BG4K12.js',import.meta.url),'utf8');
const testSource=readFileSync(new URL('./test-situation-palm.mjs',import.meta.url),'utf8');
for(const lines of ps.values())for(const t of lines)for(let n=0;n+15<=t.length;n++)assert.ok(!configSource.includes(t.slice(n,n+15)),'no 15-character original passage in config');
const inscription=ps.get(6)[14].match(/「([^「」]+)」/)[1];assert.ok(inscription.length>0);assert.equal(ps.get(9)[1].match(/「([^「」]+)」/)[1],inscription);
if(hasLocalSource)assert.ok(!configSource.includes(inscription) && !testSource.includes(inscription),'inscription only from runtime memory');
const bad=structuredClone(lesson);bad.scenes[0].clues[0].refs[0].sha[0]='00000000';if(hasLocalSource)await assert.rejects(()=>validateUnlockedLesson(bad,ps));
for(const s of lesson.scenes){
 assert.equal(s.operation.focus.length,s.operation.steps.length+1);assert.ok(s.operation.prompts.every(p=>[...p].length<=12));assert.ok(s.operation.silentObserve && s.operation.hideOnResult && s.operation.traceCurrentOnly);
 assert.equal(s.questions.at(-1).operationType,'summaryCard');
 for(const q of s.questions){assert.equal(q.why.length,q.options.length);assert.equal(q.hints.length,3);assert.ok(q.refs.length);assert.ok(q.shuffleOptions);}
 let run=0;for(const t of s.timeline){if(['act','strategy','question'].includes(t.kind))run=0;if(['intro','read'].includes(t.kind)){run+=t.refs.reduce((n,r)=>n+r.sentences.length,0);assert.ok(run<=8,'adjacent reading limit');}}
 for(const t of s.strategies){assert.ok(t.refs.length);assert.ok([...t.prompt].length<=12);if(t.type==='predict'){assert.ok(!('answer'in t));assert.ok(t.shuffleOptions);}else assert.ok(t.options.length>t.answer.length && t.options.every(o=>o.refs.length));}
 assert.deepEqual(s.art.memoryImages,s.art.images.flatMap((name,i)=>name==='sky.webp'?[]:[i]));
}
assert.deepEqual(lesson.scenes[2].operation.focus,[54,52,50,50,50,50]);
for(const [sceneIndex,expected]of [[2,{para:6,n:14,x:46.5,y:23,width:7,height:48,fromStep:4,toStep:5,imageIndices:[0]}],[3,{para:9,n:1,x:47.2,y:22,width:5,height:34,fromStep:1,toStep:3,imageIndices:[1]}]]){
 const spec=lesson.scenes[sceneIndex].art.sourceLabels[0];const {para,n,...box}=expected;
 assert.deepEqual(spec,{ref:{para,n,sha:hasLocalSource?createHash('sha256').update(ps.get(para)[n]).digest('hex').slice(0,8):spec.ref.sha},quoted:true,...box});
}
const expectedReads=[
 [[1,0,3,'sky'],[1,4,8,'sky'],[2,0,0,'sea-calm'],[2,1,1,'sea-wave'],[2,2,5,'gate-open'],[2,6,7,'gate-open'],[3,0,1,'gate-open']],
 [[4,0,6,'buddha-meet'],[5,0,3,'buddha-meet'],[6,0,2,'palm-clouds'],[6,3,5,'west-flight'],[6,6,7,'pillars']],
 [[6,8,10,'pillars'],[6,11,13,'pillars'],[6,14,14,'pillars'],[7,0,4,'buddha-meet']],
 [[8,0,2,'buddha-smile'],[8,3,3,'palm-near'],[9,0,1,'palm-near'],[9,2,3,'palm-near'],[9,4,7,'mountain-fall'],[10,0,1,'mountain-fall']]
];
for(const [i,s]of lesson.scenes.entries())assert.deepEqual(s.timeline.filter(t=>['intro','read'].includes(t.kind)).flatMap(t=>t.refs.map(r=>[r.para,r.sentences[0],r.sentences.at(-1),s.art.images[t.imageIndex].replace('.webp','')])),expectedReads[i]);
assert.equal(lesson.scenes[0].art.images[lesson.scenes[0].timeline[0].imageIndex],'sky.webp');assert.equal(lesson.scenes[3].art.images[lesson.scenes[3].timeline.at(-1).imageIndex],'sky.webp');
assert.deepEqual(lesson.scenes[1].art.actStepImages,[1,1,1,2,2,3]);assert.deepEqual(lesson.scenes[0].art.actStepImages,[0,1,3,4]);
assert.deepEqual(lesson.meter.states,['洋洋得意','自豪','不敢相信']);assert.deepEqual(lesson.meter.faces,['😎','😤','😲']);assert.equal(lesson.meter.title,'我的心情');assert.equal(lesson.meter.subject,'我');assert.ok(lesson.meter.preserveReadState);
assert.deepEqual(lesson.meter.events,[{para:2,n:5,state:0,level:1},{para:5,n:3,state:1,level:2},{para:9,n:0,state:2,level:3}]);assert.deepEqual(lesson.scenes[0].meterRevealAt,{para:2,n:5});
let history=[],last=0;for(const s of lesson.scenes){let step=0;for(const t of s.timeline){if(['intro','read'].includes(t.kind))for(const r of t.refs)for(const n of r.sentences){history.push(`${r.para}:${n}`);const current=meterFor(lesson,s,step,false,{para:r.para,n},history);const e=lesson.meter.events.filter(e=>e.para<r.para || e.para===r.para && e.n<=n).at(-1);assert.equal(current.level,e?.level || 0);assert.equal(current.label,lesson.meter.states[e?.state || 0]);assert.ok(current.level>=last);last=current.level;}
 if(t.kind==='act')for(;step<(t.untilStep || s.operation.steps.length);step++)assert.equal(meterFor(lesson,s,step+1,false,null,history).level,last,'act preserves latest read event');}}
for(const s of legacy.scenes)for(let i=0;i<=s.operation.steps.length;i++)assert.deepEqual(meterFor(legacy,s,i),meterFor(legacy,s,i,false,null,['1:99']));
assert.deepEqual(lesson.scenes[1].strategies[0].revealAt,{para:10,n:1});assert.deepEqual(lesson.scenes[2].strategies[0].revealAt,{para:9,n:1});assert.ok(!('result'in lesson.scenes[2].strategies[1]));assert.ok(lesson.scenes[3].questions[1].lockOrderSelections);
const expectedSpeakers=Object.fromEntries(covered.map(k=>[k,'']));for(const [p,a,b,name]of [[2,7,7,'遠處的聲音'],[4,0,6,'如來佛'],[8,0,2,'如來佛'],[3,0,1,'孫悟空'],[5,0,2,'孫悟空'],[7,2,4,'孫悟空']])for(let n=a;n<=b;n++)expectedSpeakers[`${p}:${n}`]=name;assert.deepEqual(lesson.speakers,expectedSpeakers);
for(const mutate of [
 s=>s.art.memoryImages=[-1],s=>s.art.memoryImages=[0,0],s=>s.art.memoryImages='0',s=>s.operation.objects[0].tapCue='above',
 s=>s.art.sourceLabels=[{...lesson.scenes[2].art.sourceLabels[0],ref:{para:6,n:14,sha:'00000000'}}],
 s=>s.art.sourceLabels=[{...lesson.scenes[2].art.sourceLabels[0],quoted:false}],
 s=>s.art.sourceLabels=[{...lesson.scenes[2].art.sourceLabels[0],x:99}],
 s=>s.art.sourceLabels=[{...lesson.scenes[2].art.sourceLabels[0],fromStep:6}],
 s=>s.art.sourceLabels=[{...lesson.scenes[2].art.sourceLabels[0],imageIndices:[99]}]
]){const l=structuredClone(lesson);mutate(l.scenes[2]);assert.throws(()=>validateSituationLesson(l));}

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
   for(const i of strategy.answer){buttons[i].click();buttons[i].click();}assert.equal(completed,0);const next=panel.querySelector('[data-strategy-next]');assert.ok(next);next.click();next.click();assert.equal(completed,1);if(strategy.type==='emotionClue')assert.deepEqual([...new Set(words)],['不敢相信']);
  }dispose();assert.equal(plane.children.length,0);
 }
}finally{Object.assign(globalThis,saved);}

const rendererSource=readFileSync(new URL('../src/activities/firstPersonIllustrated.js',import.meta.url),'utf8').replaceAll('import.meta.env.BASE_URL',"'/'").replace(/from '(\.[^']+)'/g,(_,p)=>`from '${new URL(p,new URL('../src/activities/firstPersonIllustrated.js',import.meta.url)).href}'`);
const {mountFirstPersonScene}=await import('data:text/javascript,'+encodeURIComponent(rendererSource+'\n//# sourceURL=flower-renderer-test.js'));
const rendererGlobals=Object.fromEntries(['document','Image','matchMedia','ResizeObserver','requestAnimationFrame','cancelAnimationFrame'].map(k=>[k,globalThis[k]]));
globalThis.document={hidden:false,createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),createTextNode:t=>({textContent:t}),addEventListener(){},removeEventListener(){}};
globalThis.Image=class extends Element{constructor(){super('img');}};
globalThis.matchMedia=()=>({addEventListener(){},removeEventListener(){}});globalThis.ResizeObserver=class{observe(){}disconnect(){}};globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};

try{
 for(const scene of [...lesson.scenes,legacy.scenes[0]]){
  const host=new Element();host.clientWidth=375;host.clientHeight=812;const operation=operationState(scene);
  let hasSource=true;const ctl=await mountFirstPersonScene(host,{phase:scene,operation,calm:true,sourceText:r=>hasSource?ps.get(r.para)?.[r.n]:undefined});
  const plane=host.children[0].children[0];const recall=plane.children.find(n=>n.className==='fp-memory-frame');const labels=plane.children.filter(n=>n.className==='fp-source-label');
  assert.equal(Boolean(recall),Boolean(scene.art.memoryImages));assert.equal(labels.length,scene.art.sourceLabels?.length || 0);
  for(const [w,h]of sizes){host.clientWidth=w;host.clientHeight=h;
   for(let step=0;step<=scene.operation.steps.length;step++)for(let imageIndex=0;imageIndex<scene.art.images.length;imageIndex++){
    operation.step=step;ctl.setOptions({beat:'read',imageIndex,calm:true,paused:true});
    if(recall){assert.equal(recall.hidden,!scene.art.memoryImages.includes(imageIndex));assert.equal(recall.style.width,`${w}px`);assert.equal(recall.style.height,`${h}px`);assert.equal(recall.style.customProperties['--fp-memory-edge'],`${Math.min(w,h)*.07}px`);assert.equal(recall.children[0].textContent,'回想那天');}
    for(const [i,node]of labels.entries()){
     const spec=scene.art.sourceLabels[i],shown=step>=spec.fromStep && step<=spec.toStep && spec.imageIndices.includes(imageIndex);
     assert.equal(node.hidden,!shown);assert.equal(node.textContent,shown?ps.get(spec.ref.para)[spec.ref.n].match(/「([^「」]+)」/)[1]:'');
     for(const key of ['left','top','width','height'])assert.equal(node.style[key],`${spec[{left:'x',top:'y',width:'width',height:'height'}[key]]}%`);
     assert.equal(node.style.pointerEvents,'none');assert.equal(node.attrs['aria-hidden'],'true');assert.ok(!node.onclick && !node.onpointerdown);if(shown)assert.ok(parseFloat(node.style.fontSize)*[...node.textContent].length<=h*spec.height/100+1e-8);
    }
   }
  }
  if(labels.length){
   const spec=scene.art.sourceLabels[0];operation.step=spec.fromStep;hasSource=false;ctl.setOptions({beat:'read',imageIndex:spec.imageIndices[0],paused:true});assert.ok(labels.every(n=>n.hidden && n.textContent===''),'missing source is safe');
   hasSource=true;operation.step=spec.fromStep-1;ctl.setOptions({beat:'act',imageIndex:spec.imageIndices[0],paused:true});assert.ok(labels.every(n=>n.hidden),'no text before write/near');
   operation.step=spec.fromStep;ctl.setOptions({beat:'act',imageIndex:spec.imageIndices[0],paused:true});assert.ok(labels.every(n=>!n.hidden),'immediately after successful action');
  }
  ctl.dispose();assert.ok(labels.every(n=>n.textContent===''),'source DOM cleared on dispose');
 }
 // Quote extraction must not fall back to an unquoted sentence.
 const scene=lesson.scenes[2],host=new Element();host.clientWidth=678;host.clientHeight=771;
 const ctl=await mountFirstPersonScene(host,{phase:scene,operation:operationState(scene,{step:4}),calm:true,sourceText:()=> '沒有引號的測試內容'});
 ctl.setOptions({beat:'read',imageIndex:0,paused:true});assert.ok(host.children[0].children[0].children.filter(n=>n.className==='fp-source-label').every(n=>n.hidden));ctl.dispose();
}finally{Object.assign(globalThis,rendererGlobals);}
const css=readFileSync(new URL('../src/styles/first-person.css',import.meta.url),'utf8');
assert.match(css,/\.fp-memory-frame\{[^}]*z-index:2;pointer-events:none/);assert.match(css,/\.fp-source-label\{[^}]*writing-mode:vertical-rl/);assert.match(css,/\.fp-page \.fp-tap-cue-below::after\{top:calc\(100% \+ 8px\)/);
for(const s of lesson.scenes)for(const o of s.operation.objects)if(!o.sprite && !o.target)assert.ok(o.tapCue===true || o.tapCue==='below');
assert.equal(lesson.scenes[3].operation.objects.find(o=>o.action==='find').tapCue,'below');
const page=readFileSync(new URL('../src/pages/FirstPersonPage.js',import.meta.url),'utf8');assert.match(page,/meterRevealed/);assert.equal(meterRevealed(lesson.scenes[0],['2:4']),false);assert.equal(meterRevealed(lesson.scenes[0],['2:5']),true);assert.match(page,/remembered, readRef, state.read/);assert.match(page,/subtitle\?\.remove\(\); subtitle=null; beat=value/);
const folder=new URL('../public/'+lesson.assetBase,import.meta.url);
const all=readdirSync(folder).flatMap(f=>f==='sprites'?readdirSync(new URL('sprites/',folder)).map(n=>'sprites/'+n):[f]);
const used=new Set(lesson.scenes.flatMap(s=>[...s.art.images,...s.questions.flatMap(q=>q.summaryImages || []),...s.operation.objects.filter(o=>o.sprite).map(o=>'sprites/'+o.sprite+'.webp')]));
assert.ok([...used].every(f=>all.includes(f)),'all referenced assets exist');
function dimensions(b){const tag=b.toString('ascii',12,16);if(tag==='VP8X')return[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];if(tag==='VP8 ')return[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];if(tag==='VP8L'){const v=b.readUInt32LE(21);return[(v&16383)+1,((v>>>14)&16383)+1];}throw Error('unsupported WebP');}
let total=0;for(const f of all){const b=readFileSync(new URL(f,folder));total+=b.length;assert.ok(b.length<=(f.startsWith('sprites/')?120:300)*1024,f);assert.deepEqual(dimensions(b),!f.startsWith('sprites/')?[2400,1024]:f.startsWith('sprites/summary-')?[720,300]:[420,420]);}assert.ok(total<=4*1024*1024);
console.log(`PASS palm core: 64 units/hash/source, 16 steps (3/5/5/3), exact timeline, meter, sourceLabels/recall renderer across four sizes, real pointer/click/repeat/cancel/strategy handlers; ${all.length} WebP, ${total} bytes`);
checkGeometry();
console.log(`PASS palm geometry: ${visibilityChecks} four-size visibility checks`);
