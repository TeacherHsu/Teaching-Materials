import { seededOrder } from '../../utils/shuffle.js';
import { h } from '../../utils/dom.js';
import { SpeakButton } from '../../components/SpeakButton.js';

// Strategies do not award points. Predictions deliberately have no correctness flag.
export function chooseStrategy(strategy, index, selected = []) {
  if(!Number.isInteger(index) || !strategy.options[index])return null;
  if(strategy.type==='predict')return {selected:[index],complete:true};
  if(strategy.type==='summaryCard')return {selected:[index],complete:index===strategy.answer,feedback:index===strategy.answer?strategy.explanation:strategy.why[index]};
  if(!strategy.answer.includes(index))return {selected:[...selected],complete:false,feedback:strategy.hint};
  const next=[...new Set([...selected,index])];
  return {selected:next,complete:strategy.answer.every(i=>next.includes(i)),feedback:strategy.explanation || ''};
}
// 標明是「剛才」的猜測，學生才不會當成故事的結果。提示卡很窄，文字要短。
export const predictionReminder = (strategy, index) => `剛才你猜：${strategy.options[index]}`;
// 每幕一句：完成頁逐句列出，比一整串長句好讀。
export function storySummaryLines(config, states) {
  return config.scenes.filter((s,i)=>states[i]?.done).map(s=>config.summaryLast?s.questions.find(q=>q.operationType==='summaryCard'):s.questions[0]).filter(q=>q?.operationType==='summaryCard').map(q=>q.options[q.answer].replace(/[。！]$/,''));
}
export const storySummary = (config, states) => storySummaryLines(config, states).join('，')+'。';

export function mountStrategy({strategy, panel, plane, stage, states, onWords, onDone, focus, assetBase=''}) {
  let selected=[],result=null,disposed=false,finished=false;
  const nodes=[],timers=[];
  const say=text=>h('div',{class:'fp-spoken'},[h('p',{},text),SpeakButton({text})]);
  panel.append(say(strategy.prompt));
  const status=h('div',{role:'status','aria-live':'polite'});panel.append(status);
  function message(text){status.replaceChildren(say(text));}
  const optionButtons=[];
  function choose(index,button){
    if(disposed || finished || selected.includes(index))return;
    result=chooseStrategy(strategy,index,selected);if(!result)return;
    selected=result.selected;
    if(strategy.type==='predict'){finish();return;}
    if(!strategy.answer.includes(index)){message(result.feedback);return;}
    for(const b of [button,optionButtons[index]])if(b){b.classList.add('fp-strategy-hit');b.setAttribute('aria-pressed','true');}
    const option=strategy.options[index];
    const ring=nodes.find(n=>n.dataset?.faceIndex===String(index));if(ring){ring.classList.add('is-bright');timers.push(setTimeout(()=>ring.classList.remove('is-bright'),650));}
    if(strategy.type==='emotionClue'){
      const words=[...new Set((option.states || []).map(i=>states[i]).concat(option.words || []))];
      onWords(words,strategy.meterTarget);message(words.join('、'));
    }else{
      message(result.feedback);
      // 沒設 result 就不畫因果連線；選項在人臉上時從臉旁的標記出發，不畫過臉。
      if(strategy.result){
        const [dx,dy]=option.face ? (option.markerOffset || [0,0]) : [0,0];
        const sx=option.x+dx,sy=option.y+dy;
        const svg=h('div',{class:'fp-strategy-link','aria-hidden':'true'});
        // Coordinates live in the same full-bleed image plane as both targets.
        svg.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M ${sx} ${sy} Q ${sx} ${strategy.result[1]} ${strategy.result[0]} ${strategy.result[1]}"/></svg>`;
        plane.append(svg);nodes.push(svg);
      }
    }
    if(result.complete && !panel.querySelector('[data-strategy-next]'))panel.append(h('button',{type:'button','data-strategy-next':'true',class:'fp-button',onclick:finish},'繼續'));
  }
  function finish(){if(disposed || finished)return;finished=true;onDone(result);}
  const wrong=e=>{if(!e.target.closest('button'))message(strategy.hint);};
  if(strategy.type==='predict'){
    const row=h('div',{class:'fp-card-row'});panel.append(row);
    const order=strategy.shuffleOptions?seededOrder(strategy.options.length,strategy.id || strategy.prompt):strategy.options.map((_,i)=>i);
    order.forEach(i=>{const label=strategy.options[i];row.append(h('div',{class:'fp-answer-row'},[h('button',{type:'button',class:'fp-button',onclick:()=>choose(i)},label),SpeakButton({text:label})]));});
  }else{
    const panelRows=[];
    strategy.options.forEach((option,i)=>{
      if(option.sprite && option.presentation!=='picture'){
        const art=h('img',{src:`${assetBase}sprites/${option.sprite}.webp`,alt:'','aria-hidden':'true',class:'fp-strategy-evidence',style:`left:${option.x}%;top:${option.y}%;width:${option.width || 10}%`});
        plane.append(art);nodes.push(art);
      }
      const [dx,dy]=option.markerOffset || [0,0];
      const button=h('button',{type:'button',class:`fp-strategy-target${option.face?' fp-face-marker':''}${option.presentation==='picture'?' fp-strategy-picture':''}`,'aria-label':option.label,style:`left:${option.x+dx}%;top:${option.y+dy}%`,onclick:()=>choose(i,button)},'◉');
      button.addEventListener('focus',()=>focus(strategy.focus ?? option.x));
      if(option.presentation==='picture'){button.style.width=`${option.width}%`;button.replaceChildren(h('img',{src:`${assetBase}sprites/${option.sprite}.webp`,alt:''}));}
      plane.append(button);nodes.push(button);
      if(option.face){const ring=h('span',{class:'fp-face-ring','data-face-index':String(i),'aria-hidden':'true',style:`left:${option.x}%;top:${option.y}%;width:${option.face.width}%;height:${option.face.height}%`});plane.append(ring);nodes.push(ring);}
      // 文字選項和圖上標記是同一個答案，點哪一個都可以；朗讀鈕分開，不會誤作答。
      optionButtons[i]=h('button',{type:'button',class:'fp-button fp-strategy-option','aria-pressed':'false',onclick:()=>{focus(strategy.focus ?? option.x);choose(i,button);}},option.label);
      panelRows[i]=h('div',{class:'fp-spoken'},[optionButtons[i],SpeakButton({text:option.label})]);
    });
    // 圖上標記位置不動；面板中的選項文字依題目打亂，避免正解總排第一。
    for(const i of seededOrder(panelRows.length,strategy.id || strategy.prompt))panel.append(panelRows[i]);
    stage.addEventListener('click',wrong);focus(strategy.focus ?? strategy.options[0].x);
  }
  return ()=>{disposed=true;timers.forEach(clearTimeout);nodes.forEach(n=>n.remove());stage.removeEventListener('click',wrong);panel.remove();};
}

// A reusable interlude with no contents rendered inside the opened container.
export function mountBag({entry,panel,plane,assetBase,onDone}) {
  const say=text=>h('div',{class:'fp-spoken'},[h('p',{},text),SpeakButton({text})]);
  panel.append(say(entry.prompt));
  const bag=h('button',{type:'button',class:`fp-strategy-bag${entry.object.opening===false?' fp-bag-no-opening':''}`,style:`left:${entry.object.x}%;top:${entry.object.y}%;width:${entry.object.width}%`,'aria-label':entry.label},[h('img',{src:`${assetBase}sprites/${entry.object.sprite}.webp`,alt:''})]);plane.append(bag);
  let opened=false,origin=null,disposed=false;
  const open=()=>{
    if(opened || disposed)return;opened=true;bag.classList.add('is-open');bag.setAttribute('aria-label',entry.openedMessage);
    panel.replaceChildren(say(entry.openedMessage),h('button',{type:'button',class:'fp-button',onclick:()=>{if(!disposed)onDone();}},'繼續'));
  };
  bag.onclick=open;
  bag.onpointerdown=e=>{origin=[e.clientX,e.clientY];bag.setPointerCapture(e.pointerId);};
  bag.onpointerup=e=>{if(origin && Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>=20)open();origin=null;};
  bag.onpointercancel=()=>{origin=null;};
  return ()=>{disposed=true;bag.remove();panel.remove();};
}

// A support note is shown only after a completed order question, once per page session.
export function appendOrderSupport({question, done, shown, host}) {
  if(!done || question.operationType!=='orderCards' || !question.afterOrderSupport || shown.has(question.id))return false;
  shown.add(question.id);
  host.append(h('aside',{class:'fp-support-card',role:'note'},[h('p',{},question.afterOrderSupport),SpeakButton({text:question.afterOrderSupport})]));
  return true;
}
