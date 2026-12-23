// Network-only. Never store league data or intercept API, invite or TV traffic.
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.mode!=='navigate'||request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin||url.pathname!=='/'||url.search)return;
 event.respondWith(fetch(request).catch(()=>new Response(
 '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Turfcare Social League</title><body style="background:#0a3329;color:#fffaf0;font:18px system-ui;padding:10vw"><h1 style="color:#ffda85">Turfcare Social League</h1><p>Reconnect to view current matchups and scores.</p><a href="/" style="color:white">Try again</a></body></html>',
 {status:503,headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})));
});