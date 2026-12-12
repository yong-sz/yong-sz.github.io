// 首页和练唱程序配套更新。两种可选录音由音色选择器分别缓存。
const version='tianyin-site-57d9bb1d5b6c';
const program=new URL('./practice.js?v=48de51070767',self.location).href;
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(version);
    await cache.addAll([new Request('./',{cache:'no-cache'}),new Request(program,{cache:'force-cache'})]);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith('tianyin-site-')&&name!==version)await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  const home=req.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html');
  if(!home&&url.href!==program)return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    const local=await cache.match(home?'./':req);
    return local||fetch(req);
  })());
});
