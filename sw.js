const CACHE='kedy-v1';
const PAGES=['/index.html','/about.html','/services.html','/gallery.html','/contact.html','/offline.html','/manifest.json'];
const FONTS='https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500;600&display=swap';

// Cloudflare redirects /page.html to /page. A redirected response cannot answer a navigation, so copy it.
const clean=async r=>r.redirected?new Response(await r.blob(),{status:r.status,headers:r.headers}):r;
const save=async(key,res)=>(await caches.open(CACHE)).put(key,res);

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    await Promise.all(PAGES.map(async p=>{
      const r=await fetch(p,{cache:'reload'});
      if(!r.ok)throw new Error(p);
      await save(p,await clean(r));
    }));
    try{await (await caches.open(CACHE)).add(FONTS)}catch(err){}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET')return;

  if(url.origin===location.origin&&url.pathname==='/api/data'){
    e.respondWith(fetch(req).then(r=>{
      if(r.ok)e.waitUntil(save(req,r.clone()));
      return r;
    }).catch(async()=>(await caches.match(req))||Response.error()));
    return;
  }

  if(req.mode==='navigate'){
    let path=url.pathname==='/'?'/index.html':url.pathname;
    if(!path.endsWith('.html'))path+='.html';
    if(PAGES.includes(path)){
      // Serve the saved page and refresh it in the background, so new deploys show on the next visit.
      const fresh=fetch(req.url).then(clean).then(async r=>{if(r.ok)await save(path,r.clone());return r});
      e.waitUntil(fresh.catch(()=>{}));
      e.respondWith(caches.match(path).then(hit=>hit||fresh).catch(()=>caches.match('/offline.html')));
    }else if(!path.startsWith('/admin')){
      e.respondWith(fetch(req).catch(()=>caches.match('/offline.html')));
    }
    return;
  }

  if(url.pathname.startsWith('/api/'))return;
  const isStatic=url.pathname==='/manifest.json'||['fonts.googleapis.com','fonts.gstatic.com','res.cloudinary.com'].includes(url.hostname);
  if(!isStatic)return;
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{
    if(r.ok||r.type==='opaque')e.waitUntil(save(req,r.clone()));
    return r;
  })));
});
