'use strict';
(()=>{
 const id=s=>document.getElementById(s),box=id('boot'),status=id('bootText'),bar=id('bootProgress'),retry=id('retry');
 const slim=new URLSearchParams(location.search).has('lite');
 let finished=false,failed=false;
 const requests=new Map();
 // Keep the hosted build responsive on slow connections. Only a stalled request
 // times out. Local files still use script tags so the game works without HTTP.
 const transfers=new Map();
 function showProgress(){
  if(failed||finished||n>=required.length)return;
  const total=Array.from(transfers.values()).reduce((sum,size)=>sum+size,0);
  bar.max=required.length;
  bar.value=n;
  status.textContent='正在准备小院　'+n+' / '+required.length+(total?'　已接收 '+(total/1000000).toFixed(2)+' MB':'');
 }
 function once(path,attempt){
  return new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   const url=path+(attempt?'?retry='+Date.now():(['web/lines.js','web/runtime.js'].includes(path)?'?voice=66':''));
   if(/^https?:$/.test(location.protocol)&&required.includes(path)){
    const xhr=new XMLHttpRequest();
    let idle;
    const reset=()=>{clearTimeout(idle);idle=setTimeout(()=>xhr.abort(),attempt?60000:30000)};
    const error=()=>{clearTimeout(idle);transfers.delete(path);reject(new Error(path+' 未能载入'))};
    xhr.open('GET',url);
    xhr.onerror=xhr.onabort=error;
    xhr.onprogress=e=>{reset();transfers.set(path,e.loaded);showProgress()};
    xhr.onload=()=>{
     clearTimeout(idle);
     if(xhr.status!==200||!xhr.responseText||new URL(xhr.responseURL).origin!==location.origin)return error();
     tag.text=xhr.responseText+'\n//# sourceURL='+xhr.responseURL;
     document.head.append(tag);tag.remove();resolve();
    };
    reset();xhr.send();return;
   }
   const finish=ok=>{
    clearTimeout(timer);tag.onload=tag.onerror=null;tag.remove();
    if(ok)resolve();else reject(new Error(path+' 未能载入'));
   };
   const timer=setTimeout(()=>finish(false),attempt?90000:60000);
   tag.src=url;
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
   warm('walk65');warm('walk66');warm('aside');warm('memories');warm('lane');
   warm('crowd');warm('guests');
  }
 };
 let n=0;
 const required=['vendor/three.min.js','web/trees.js','web/lines.js','web/runtime.js','web/court.js'];
 Promise.all(required.map(async path=>{
  await load(path);
  if(failed)return;
  bar.value=++n;showProgress();
 })).then(()=>{
  if(failed)return;
  if(!window.CourtDialogue?.[0]?.audio)return fail('开场配音载入失败，请重新载入。');
  status.textContent='正在布置戏台，准备第一帧…';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(failed)return;
   try{window.startCourtyard()}catch(e){console.error(e);fail(e.message)}
  }));
 }).catch(e=>fail(e.message+'。请检查网络后重试。'));
 setTimeout(()=>{if(!finished&&!failed)retry.hidden=false},12000);
 retry.onclick=()=>location.reload();
})();
