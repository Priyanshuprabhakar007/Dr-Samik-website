// Preview/test-only R2 adapter. Never included in production artifact.
export class LocalBucket {
 constructor(){this.objects=new Map()}
 async put(key,data,opts={}){
  const bytes=typeof data==='string'?new TextEncoder().encode(data):new Uint8Array(data);
  this.objects.set(key,{key,bytes:new Uint8Array(bytes),size:bytes.length,uploaded:new Date(),customMetadata:opts.customMetadata||{},httpMetadata:opts.httpMetadata||{}});
 }
 async head(key){const o=this.objects.get(key);return o?{...o}:null}
 async get(key){const o=this.objects.get(key);return o?{...o,body:o.bytes}:null}
 async list({prefix=''}){return {objects:[...this.objects.values()].filter(o=>o.key.startsWith(prefix)).map(o=>({...o})),truncated:false}}
}
