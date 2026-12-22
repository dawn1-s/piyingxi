'use strict';
(()=>{
 const id=s=>document.getElementById(s),box=id('boot'),status=id('bootText'),bar=id('bootProgress'),retry=id('retry');
 const slim=new URLSearchParams(location.search).has('lite');
 let finished=false,failed=false;
 const requests=new Map();
 function once(path,attempt){
  return new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   const finish=ok=>{
    clearTimeout(timer);tag.onload=tag.onerror=null;tag.remove();
    if(ok)resolve();else reject(new Error(path+' 未能载入'));
   };
   const timer=setTimeout(()=>finish(false),attempt?45000:22000);
   tag.src=path+(attempt?'?retry='+Date.now():'');
   tag.onload=()=>finish(true);tag.onerror=()=>finish(false);
   document.head.append(tag);
  })
 }
 function load(path){
  if(!requests.has(path)){
   const request=once(path,0).catch(()=>{
    if(!finished&&!failed)status.textContent='网络较慢，正在重试 '+path;
    return once(path,1)
   }).catch(e=>{requests.delete(path);throw e});
   requests.set(path,request);
  }
  return requests.get(path)
 }
 function fail(message){
  if(failed)return;
  failed=true;box.hidden=false;
  id('bootTitle').textContent='小院暂时未能打开';
  status.textContent=message;
  retry.hidden=false;bar.hidden=true;
 }
 window.addEventListener('error',e=>{
  if(!finished&&e.message&&(!e.filename||e.filename.startsWith(new URL('.',location.href).href)))fail(e.message)
 });
 id('world').addEventListener('webglcontextlost',()=>fail('显卡连接中断，请尝试低负载模式。'));
 const background=key=>load('web/'+key+'.js');
 const warm=key=>background(key).catch(e=>console.warn(e.message));
 window.CourtBoot={
  slim,fail,costumes:()=>warm('guests'),
  async clip(line){
   await background(line.pack);
   return window.CourtBanks[line.pack][line.track]
  },
  render(){
   if(failed||finished)return;
   finished=true;box.hidden=true;
   warm('aside');warm('crowd');warm('guests');
  }
 };
 let n=0;
 const required=['vendor/three.min.js','web/trees.js','web/lines.js','web/runtime.js','web/court.js'];
 Promise.all(required.map(async path=>{
  await load(path);
  if(failed)return;
  bar.value=++n;
  status.textContent='正在准备小院　'+n+' / '+required.length;
 })).then(()=>{
  if(failed)return;
  warm('opening');
  status.textContent='正在布置戏台，准备第一帧…';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(failed)return;
   try{window.startCourtyard()}catch(e){console.error(e);fail(e.message)}
  }));
 }).catch(e=>fail(e.message+'。请检查网络后重试。'));
 setTimeout(()=>{if(!finished&&!failed)retry.hidden=false},12000);
 retry.onclick=()=>location.reload();
})();
