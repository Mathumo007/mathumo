const cors={'Access-Control-Allow-Origin':'*','Access-Control-Expose-Headers':'X-Captured,X-Phase,X-Run,X-Live,X-Video,Content-Range','Cache-Control':'no-store'};
const git='https://github.com/dellmodrun/mathumo.git/info/refs?service=git-upload-pack';
const raw='https://raw.githubusercontent.com/dellmodrun/mathumo/';
let refs=null,validUntil=0;
async function heads(){
 if(Date.now()<validUntil && refs)return refs;
 const res=await fetch(git,{headers:{'User-Agent':'git/2.45.0','Cache-Control':'no-cache'},cf:{cacheTtl:0}});
 if(!res.ok)throw new Error('Directory unavailable');
 const result=new Map();
 for(const m of (await res.text()).matchAll(/([0-9a-f]{40}) refs\/heads\/((?:screen|video)-agent-\d{2})/g))result.set(m[2],m[1]);
 refs=result;validUntil=Date.now()+900;return result;
}
export default {async fetch(req){
 const path=new URL(req.url).pathname;
 const match=path.match(/^\/(agent-(?:0[1-9]|1[0-2]))\/(screen|replay|live\.m3u8|chunk\/([0-9a-f]{40})\/(\d{7}\.ts))$/);
 if(!match)return new Response(null,{status:404,headers:cors});
 if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405,headers:cors});
 try{
  const [,id,kind,chunkSHA,chunkFile]=match;
  if(chunkSHA){
   const response=await fetch(raw+chunkSHA+'/'+chunkFile,{cf:{cacheEverything:true,cacheTtl:3600}});
   return new Response(req.method==='HEAD'?null:response.body,{status:response.status,headers:{...cors,'Content-Type':'video/mp2t','Cache-Control':'public,max-age=3600,immutable'}});
  }
  const video=kind==='live.m3u8';
  const revision=(await heads()).get((video?'video-':'screen-')+id);
  if(video && revision){
   const upstream=await fetch(raw+revision+'/live.m3u8',{cf:{cacheEverything:true,cacheTtl:3600}});
   if(!upstream.ok)return new Response(null,{status:503,headers:cors});
   const playlist=await upstream.text();
   const times=[...playlist.matchAll(/#EXT-X-PROGRAM-DATE-TIME:([^\r\n]+)/g)];
   const live=!playlist.includes('#EXT-X-ENDLIST') && times.length && Date.now()-Date.parse(times.at(-1)[1])<25000;
   return new Response(req.method==='HEAD'?null:playlist.replace(/^(\d{7}\.ts)$/gm,(_,name)=> 'chunk/'+revision+'/'+name),{headers:{...cors,'Content-Type':'application/vnd.apple.mpegurl','X-Video':live?'live':'ended'}});
  }
  if(!revision)return new Response(null,{status:404,headers:cors});
  const root=raw+revision+'/';
  const meta=await fetch(root+'meta.json',{cf:{cacheEverything:true,cacheTtl:3600}});
  if(!meta.ok)return new Response(null,{status:503,headers:cors});
  const record=(await meta.json())[kind];
  if(!record)return new Response(null,{status:404,headers:cors});
  const image=kind==='screen',hdr={...cors,'Content-Type':image?'image/jpeg':'video/webm','X-Captured':record.captured,'X-Phase':record.phase,'X-Run':record.run,'X-Live':record.live?'1':'0','Accept-Ranges':'bytes'};
  if(req.method==='HEAD')return new Response(null,{headers:hdr});
  const range=req.headers.get('Range');
  const file=await fetch(root+(image?'screen.jpg':'replay.webm'),{headers:range?{Range:range}:{},cf:{cacheEverything:true,cacheTtl:3600}});
  if(!file.ok)return new Response(null,{status:503,headers:cors});
  for(const k of ['Content-Length','Content-Range'])if(file.headers.has(k))hdr[k]=file.headers.get(k);
  return new Response(file.body,{status:file.status,headers:hdr});
 }catch{return new Response(null,{status:503,headers:cors});}
}};
