import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
export function serve(port=0){return new Promise(ok=>{const server=http.createServer(async(req,res)=>{try{let rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(rel==='/')rel='/index.html';const p=resolve(root,'.'+rel);if(!p.startsWith(root))throw Error('outside');const data=await readFile(p);res.writeHead(200,{'content-type':({'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.json':'application/json','.png':'image/png'})[extname(p)]||'application/octet-stream'});res.end(data)}catch{res.writeHead(404);res.end()}});server.listen(port,'127.0.0.1',()=>ok(server));});}
if(process.argv[1]===fileURLToPath(import.meta.url)){const s=await serve(Number(process.env.PORT||8080));console.log('http://127.0.0.1:'+s.address().port);}
