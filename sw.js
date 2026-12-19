// Tolle Lege : fonctionnement hors connexion
const V="tollelege-v3";
const BOOKS="Gn Ex Lv Nb Dt Jos Jg Rt 1S 2S 1R 2R 1Ch 2Ch Esd Ne Tb Jdt Est 1M 2M Jb Ps Pr Qo Ct Sg Si Is Jr Lm Ba Ez Dn Os Jl Am Ab Jon Mi Na Ha So Ag Za Ml Mt Mc Lc Jn Ac Rm 1Co 2Co Ga Ep Ph Col 1Th 2Th 1Tm 2Tm Tt Phm He Jc 1P 2P 1Jn 2Jn 3Jn Jude Ap".split(" ");
const SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(V).then(async c=>{
    await c.addAll(SHELL);
    // la Bible entière, pour la lire sans réseau
    await Promise.all(BOOKS.map(b=>c.add("bible/"+b+".json").catch(()=>{})));
    await Promise.all(BOOKS.map(b=>c.add("xref/"+b+".json").catch(()=>{})));
  }).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V&&k!="aelf").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!="GET")return;
  if(u.hostname=="api.aelf.org"){
    // réseau d'abord, puis la copie gardée en mémoire
    e.respondWith(caches.open("aelf").then(async c=>{
      const key=u.origin+u.pathname;
      try{const r=await fetch(e.request);if(r.ok)c.put(key,r.clone());return r}
      catch(err){const m=await c.match(key);if(m)return m;throw err}
    }));
    return;
  }
  if(u.origin==location.origin&&(u.pathname.endsWith("/")||u.pathname.endsWith("index.html"))){
    // la page : réseau d'abord pour recevoir les mises à jour
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
    return;
  }
  if(u.origin==location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type=="opaque"){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r})));
  }
});
