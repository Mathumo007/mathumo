const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'ETag,X-Captured,X-Phase,X-Run,X-Live,Content-Range','Cache-Control':'no-store'};
export default {async fetch(req,env){
 const path=new URL(req.url).pathname;
 if(!/^\/agent-(0[1-9]|1[0-2])\/(screen|replay)$/.test(path))return new Response(null,{status:404,headers:cors});
 const key=path.slice(1), image=key.endsWith('/screen');
 if(req.method==='PUT'){
  const token=req.headers.get('Authorization')||'';
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
  if(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')!=='1825f4c0a6c527cd634abe366e520aec4da039e40df05bda834d835d173b1cfa')return new Response(null,{status:401});
  const run=req.headers.get('X-Run')||'',phase=req.headers.get('X-Phase')||'';
  if(!/^\d+-\d+$/.test(run)||!/^[- a-zA-Z]{1,45}$/.test(phase))return new Response(null,{status:400});
  const size=Number(req.headers.get('Content-Length'));
  if(!size || size>(image?650000:16000000))return new Response(null,{status:413});
  await env.BUCKET.put(key,req.body,{httpMetadata:{contentType:image?'image/jpeg':'video/webm'},customMetadata:{captured:new Date().toISOString(),run,phase,live:req.headers.get('X-Live')==='1'?'1':'0'}});
  return new Response(null,{status:204});
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return new Response(null,{status:405,headers:cors});
 const object=req.method==='HEAD'?await env.BUCKET.head(key):await env.BUCKET.get(key,{range:req.headers});
 if(!object)return new Response(null,{status:404,headers:cors});
 const m=object.customMetadata, hdr={...cors,'Content-Type':image?'image/jpeg':'video/webm',ETag:object.httpEtag,'X-Captured':m.captured,'X-Run':m.run,'X-Phase':m.phase,'X-Live':m.live};
 const range=object.range;
 if(range && Number.isFinite(range.offset) && Number.isFinite(range.length)){
  hdr['Content-Range']='bytes '+range.offset+'-'+(range.offset+range.length-1)+'/'+object.size;hdr['Accept-Ranges']='bytes';
  return new Response(object.body,{status:206,headers:hdr});
 }
 return new Response(object.body||null,{headers:hdr});
}};

