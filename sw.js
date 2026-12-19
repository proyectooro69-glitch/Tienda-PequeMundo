const CACHE='pequemundo-v2';
const ARCHIVOS=[
 'colorear.html','vestir.html','cuento.html','manifest.webmanifest',
 'colorear-animales-terrestres.js','colorear-bajo-el-mar.js','colorear-dinosaurios.js',
 'colorear-capibara.js','colorear-mi-abecedario-animal.js','colorear-navidad.js',
 'colorear-camiones.js','colorear-ajolote.js','colorear-my-animal-alphabet.js',
 'cuento-la-isla-del-presupuesto.js','cuento-el-club-del-dinero-compartido.js',
 'cuento-la-maquina-del-tiempo-financiero.js'
];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ARCHIVOS.map(a=>c.add(a)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin) return;
 if(url.pathname.includes('descargar')) return;
 e.respondWith(
  fetch(e.request).then(res=>{
   if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
   return res;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match(url.pathname.split('/').pop())))
 );
});
