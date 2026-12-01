import {readFile,readdir,mkdir,writeFile,rm,copyFile} from 'node:fs/promises';
import {join,extname} from 'node:path';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.otf':'font/otf','.txt':'text/plain; charset=utf-8'};
const assets={};
async function walk(dir,base=''){for(const ent of await readdir(dir,{withFileTypes:true})){const p=join(dir,ent.name),url=base+'/'+ent.name;if(ent.isDirectory())await walk(p,url);else if(types[extname(ent.name)])assets[url]=[types[extname(ent.name)],(await readFile(p)).toString('base64')]}}
await walk('site');const source=(await readFile('worker/index.js','utf8')).replace('__ASSETS__',JSON.stringify(assets));
await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});await writeFile('dist/server/index.js',source);await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
const app=await import('../dist/server/index.js?build='+Date.now());if(typeof app.default?.fetch!=='function')throw Error('Invalid Worker export');console.log('Built worker with '+Object.keys(assets).length+' embedded website files.');
