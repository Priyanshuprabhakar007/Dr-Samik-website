import {createServer} from 'node:http';
import {spawnSync} from 'node:child_process';
import {LocalBucket} from './local-bucket.mjs';
const build=spawnSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'});if(build.status!==0)process.exit(build.status||1);
const worker=(await import('../dist/server/index.js')).default;const env={BUCKET:new LocalBucket()};
const args=process.argv.slice(2);const port=Number(process.env.PORT||args[args.indexOf('--port')+1]||4173)||4173;
createServer(async(req,res)=>{try{const headers=new Headers(req.headers);headers.set('oai-authenticated-user-id','local-preview-test');const origin='http://'+(req.headers.host||'127.0.0.1:'+port);const request=new Request(origin+req.url,{method:req.method,headers,...(!['GET','HEAD'].includes(req.method)?{body:req,duplex:'half'}:{})});const r=await worker.fetch(request,env);res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch(e){res.writeHead(500);res.end('Preview error')}}).listen(port,'0.0.0.0',()=>console.log('Local preview with isolated mock media storage at http://127.0.0.1:'+port));
