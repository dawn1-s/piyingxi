'use strict';
window.CourtMix=function({audio,openPanel,back,fromPause}){
 const controls=[
  ['master','总音量'],['voice','师徒与独白'],['stage','戏中念白'],['crowd','街坊与掌声'],
  ['music','背景弦乐'],['drums','锣鼓与节拍'],['foley','脚步与器物'],['air','风声与水声']
 ];
 const m=audio.mixer,$=s=>document.getElementById(s);
 const rows=controls.map(([key,label])=>`<div class="mixRow">
  <label for="level-${key}">${label}</label>
  <input id="level-${key}" type="range" min="0" max="100" step="1">
  <output for="level-${key}" id="value-${key}"></output>
  <button type="button" aria-label="试听${label}" data-sample="${key}"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L14 8 L4 14Z" fill="currentColor"/></svg>试听</button>
 </div>`).join('');
 openPanel(`<article id="mix62">
  <div class="mixHead"><h2>声音设置</h2><button id="mixBack">${fromPause?'返回暂停菜单':'回到院中'}　×</button></div>
  <div class="mixStyles" role="group" aria-label="声音预设"><button data-style="balanced">均衡</button><button data-style="speech">听清对白</button><button data-style="theatre">戏台现场</button><button id="mixMute"></button></div>
  ${rows}
  <div class="mixEnd"><label><input id="priority62" type="checkbox">说话时压低伴奏和环境声</label><button id="mixReset">恢复默认</button></div>
  <div id="mixNote" role="status"></div>
 </article>`);
 $('overlay').className='overlay sound62';
 const root=$('mix62'),note=$('mixNote');
 const styles=root.querySelectorAll('[data-style]');
 let saveOK=true;
 function info(message){
  const state=m.state;
  note.textContent=message||(state.muted?'全局已静音，打开声音后可试听。':!state.master?'总音量为零，调高后可试听。':saveOK?'音量随调随听，设置自动保存在本机。':'浏览器未允许保存，设置仅本次有效。')
 }
 function draw(){
  const state=m.state;
  for(const [k] of controls){
   $('level-'+k).value=state[k];$('value-'+k).value=state[k]+'%';
   $('level-'+k).style.setProperty('--fill',state[k]+'%')
  }
  $('mixMute').textContent=state.muted?'打开声音':'全部静音';
  $('mixMute').setAttribute('aria-pressed',String(state.muted));
  $('priority62').checked=state.duck;
  for(const b of styles)b.setAttribute('aria-pressed',String(m.matches(b.dataset.style)));
  info()
 }
 function change(k,v){saveOK=m.set(k,v);draw()}
 for(const [key,label] of controls){
  $('level-'+key).oninput=e=>change(key,e.target.valueAsNumber);
  root.querySelector('[data-sample="'+key+'"]').onclick=()=>{
   const st=m.state;
   if(st.muted||!st.master)return info();
   if(st[key]===0||key==='master'&&!st.voice)return info((key==='master'?'师徒与独白':label)+'音量为零。');
   if(m.preview(key))info('试听　·　'+label+'　　'+m.example(key));
   else info('当前浏览器无法播放这段示例。')
  }
 }
 for(const b of styles)b.onclick=()=>change('preset',b.dataset.style);
 $('priority62').onchange=e=>change('duck',e.target.checked);
 $('mixReset').onclick=()=>{m.stop();change('reset',true)};
 $('mixMute').onclick=()=>{saveOK=m.toggle();draw()};
 $('mixBack').onclick=()=>{m.stop();back()};
 root.onkeydown=e=>{
  if(e.key!=='Tab')return;
  const first=$('mixBack'),last=$('mixReset');
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 };
 $('panel').scrollTop=0;draw();$('mixBack').focus({preventScroll:true})
};
