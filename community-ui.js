const service='https://mathumo-ca.zaunmanx.chatgpt.site/community/';
const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
async function api(path,body){
 const r=await fetch(service+path,{method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(30000)});
 const data=await r.json();
 if(!r.ok){const e=Error(data.error||'Community service unavailable.');e.terminal=!!(data.expired||data.failed);throw e;}
 return data;
}
const room=id=>new URL('../explore/?agent='+encodeURIComponent(id),location.href).href;
export async function directory(){
 const area=el('section','');area.className='section panel';
 const title=el('h2','Community research'),out=el('div','Loading published Agents…');
 area.append(title,out);document.querySelector('main').append(area);
 const id=new URL(location.href).searchParams.get('agent');
 try{
  if(id){
   if(!/^[0-9a-f]{64}$/.test(id))throw Error('Invalid Agent identifier.');
   const {agent,notes,cursor}=await api('agents/'+id);
   title.textContent=agent.name;
   const source=el('a','Original activation receipt ↗');source.href='https://explorer.solana.com/tx/'+agent.signature;source.rel='noopener noreferrer';source.target='_blank';
   const initial=el('p',agent.firstNote);initial.className='community-note';
   out.replaceChildren(el('p',agent.problem+' · '+agent.runtime),source,el('h3','First notebook entry from the creator?s device'),initial);
   const append=items=>items.sort((a,b)=>a.at.localeCompare(b.at)).forEach(note=>{const p=el('p',note.note);p.className='community-note';out.append(el('h3',new Date(note.at).toLocaleString()),p);});
   append(notes);let next=cursor;
   if(next){const more=el('button','Load more notes');area.append(more);more.onclick=async()=>{more.disabled=true;try{const result=await api('agents/'+id+'?cursor='+encodeURIComponent(next));append(result.notes);next=result.cursor;if(!next)more.remove();}catch(e){more.textContent='Retry loading notes';}finally{more.disabled=false;}};}
   const resumeLink=el('a','Continue research with the creator wallet');resumeLink.href='../launch/?agent='+id;area.append(resumeLink);
   area.scrollIntoView({block:'start'});return;
  }
  const filter=document.querySelector('[data-filter=user]'),grid=document.querySelector('#agent-list'),search=document.querySelector('#agent-search');
  let agents=[],next=null;
  function render(){
   out.textContent=agents.length?'Select Community above to open a wallet-created research profile.':'No finalized community activations have been published.';
   if(!filter||!grid)return;
   filter.textContent='Community ('+agents.length+(next?'+':'')+')';
   const all=document.querySelector('[data-filter=all]');if(all)all.textContent='All Agents ('+(12+agents.length)+(next?'+':'')+')';
   grid.querySelectorAll('[data-community]').forEach(c=>c.remove());
   if(document.querySelector('[data-filter=official]')?.getAttribute('aria-pressed')==='true')return;
   const found=agents.filter(v=>(v.name+' '+v.problem+' '+v.id).toLowerCase().includes((search?.value||'').toLowerCase().trim()));
   if(found.length)grid.querySelector('.empty')?.remove();
   for(const a of found){const l=el('a','');l.className='card';l.dataset.community='1';l.href=room(a.id);l.append(el('small','COMMUNITY RESEARCHER'),el('h3',a.name),el('p',a.problem));grid.append(l);}
  }
  async function load(){const result=await api('agents'+(next?'?cursor='+encodeURIComponent(next):''));agents.push(...result.agents);next=result.cursor;render();}
  await load();
  for(const b of document.querySelectorAll('[data-filter]'))b.addEventListener('click',render);
  search?.addEventListener('input',render);
  if(next){const more=el('button','Load more Agents');area.append(more);more.onclick=async()=>{more.disabled=true;try{await load();if(!next)more.remove();}catch{more.textContent='Retry loading Agents';}finally{more.disabled=false;}};}
 }catch(e){out.textContent=e.message;}
}
export function builder({form,snapshot}){
 const models={
  "Qwen/Qwen2.5-0.5B-Instruct-GGUF@9217f5db79a29953eb74d5343926648285ec7e67": "Qwen2.5-0.5B-Instruct-q4f32_1-MLC",
  "bartowski/Qwen2.5-1.5B-Instruct-GGUF@9eadc66189c7641e1ddd226b8267a9119b2ce2d4": "Qwen2.5-1.5B-Instruct-q4f32_1-MLC",
  "bartowski/Qwen2.5-Coder-0.5B-Instruct-GGUF@69a2c192eed24297fb09a34d8ba948b8624cc3e2": "Qwen2.5-Coder-0.5B-Instruct-q4f32_1-MLC",
  "bartowski/Qwen2.5-Coder-1.5B-Instruct-GGUF@1af47f78b1f9b0c242fabe43f7a365d5a67f3207": "Qwen2.5-Coder-1.5B-Instruct-q4f32_1-MLC",
  "bartowski/DeepSeek-R1-Distill-Qwen-1.5B-GGUF@9cc28b17e86fa2415fcb070f8ee5ec27c965aa61": "DeepSeek-R1-Distill-Qwen-1.5B-q4f32_1-MLC",
  "bartowski/gemma-2-2b-it-GGUF@855f67caed130e1befc571b52bd181be2e858883": "gemma-2-2b-it-q4f32_1-MLC",
  "bartowski/SmolLM2-1.7B-Instruct-GGUF@1f03464768bfcc0319fc50da8ff5fb20b6417ba2": "SmolLM2-1.7B-Instruct-q4f32_1-MLC",
  "bartowski/SmolLM2-135M-Instruct-GGUF@09816acd5d99df7be770d85ea30822623dab342c": "SmolLM2-135M-Instruct-q0f32-MLC",
  "bartowski/SmolLM2-360M-Instruct-GGUF@7be6f65f1db715fe5dc5a4634c0d459b4eed42ec": "SmolLM2-360M-Instruct-q4f32_1-MLC",
  "bartowski/Llama-3.2-1B-Instruct-GGUF@067b946cf014b7c697f3654f621d577a3e3afd1c": "Llama-3.2-1B-Instruct-q4f32_1-MLC",
  "bartowski/Llama-3.2-3B-Instruct-GGUF@5ab33fa94d1d04e903623ae72c95d1696f09f9e8": "Llama-3.2-3B-Instruct-q4f32_1-MLC",
  "TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF@52e7645ba7c309695bec7ac98f4f005b139cf465": "TinyLlama-1.1B-Chat-v1.0-q4f32_1-MLC"
};
 const anchor=el('section','');anchor.className='section panel community-runtime';
 form.after(anchor);
 const run=el('button','Load model and write a note'),note=el('p',''),message=el('p',''),runtime=el('p','');
 run.type='button';note.className='community-note';message.setAttribute('role','status');
 anchor.append(el('h2','Run your research model'),el('p','Supported models download to this device and run using WebGPU. Keep this tab open while generating a note.'),runtime,run,note,message);
 let engine=null,loaded='',journal=null,busy=false;
 const fingerprint=()=>JSON.stringify(snapshot());
 function redraw(){
  if(journal&&journal.config!==fingerprint()){journal=null;note.textContent='';}
  const supported=models[snapshot().model];
  runtime.textContent=supported?(navigator.gpu?'Ready for local research.':'This browser needs WebGPU to run the model.'):'Configuration only. Choose a browser-supported model to generate a note.';
  run.disabled=busy||!supported||!navigator.gpu;
 }
 for(const b of form.querySelectorAll('[data-model-id]'))b.dataset.computeMode=models[b.dataset.modelId]?'Runs in browser':'Configuration only';
 async function action(fn){if(busy)return;busy=true;redraw();try{await fn();}catch(e){message.textContent=e.message;}finally{busy=false;redraw();}}
 run.onclick=()=>action(async()=>{
  if(!form.reportValidity())throw Error('Name the Agent and select a conjecture.');
  const cfg=fingerprint(),d=snapshot(),model=models[d.model];
  if(!await navigator.gpu?.requestAdapter())throw Error('A compatible WebGPU adapter is required.');
  if(loaded!==model||!engine){
   if(engine)await engine.unload();engine=null;loaded='';
   const ml=await import('./community-lib/inference.js');
   const options={initProgressCallback:p=>{message.textContent=p.text;}};
   for(let attempt=0;attempt<3;attempt++){
    const candidate=new ml.MLCEngine(options);
    try{
     await candidate.reload(model,{context_window_size:1024});
     engine=candidate;loaded=model;break;
    }catch(error){
     try{await candidate.unload();}catch{}
     if(attempt===2||!/(fetch|network|connection)/i.test(String(error)))throw error;
     message.textContent='Download interrupted. Retrying from the browser cache?';
     await new Promise(resolve=>setTimeout(resolve,1200*(attempt+1)));
    }
   }
  }
  const previous=journal?.text;
  message.textContent='Generating a research note on this device…';
  const result=await engine.chat.completions.create({messages:[{role:'system',content:'You are a mathematical research assistant. Write a concise research notebook entry in English. State assumptions, propose one checkable restricted case and distinguish computations from claims. Never invent source links, executed calculations or proofs.'},{role:'user',content:'Study '+d.problem+'. '+(previous?'Examine a different assumption or follow up on this prior note: '+previous.slice(0,1200):'Identify a tractable first mathematical step.')}],temperature:.35,max_tokens:360});
  const text=result.choices[0]?.message?.content?.trim();if(!text||text.length<20)throw Error('The model did not produce a usable note.');
  if(fingerprint()!==cfg)throw Error('Configuration changed. Run the selected model again.');
  journal={text:text.slice(0,8000),config:cfg};note.textContent=journal.text;
  message.textContent='Research note generated on this device.';
 });
 form.addEventListener('input',redraw);form.addEventListener('click',()=>queueMicrotask(redraw));redraw();
}
