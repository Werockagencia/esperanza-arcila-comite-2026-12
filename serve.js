// Servidor local solo para ver la presentación: node serve.js  →  http://localhost:8096
// También abre con doble clic en index.html (todo es local, sin CDN).
const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,port=+process.env.PORT||8096;
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.woff2':'font/woff2','.json':'application/json','.md':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';
  const f=path.join(root,path.normalize(p));
  if(!f.startsWith(root))return res.writeHead(403).end();
  fs.readFile(f,(e,d)=>{
    if(e){res.writeHead(404,{'content-type':'text/plain; charset=utf-8'});return res.end('No encontrado')}
    res.writeHead(200,{'content-type':types[path.extname(f).toLowerCase()]||'application/octet-stream','cache-control':'no-cache'});res.end(d);
  });
}).listen(port,()=>console.log('Comité 17 dic en http://localhost:'+port));
