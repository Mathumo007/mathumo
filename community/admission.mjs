/* Mainnet admission verifies the finalized transaction independently of the browser. */
export const TOKEN='TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA';
export const TOKEN22='TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb';
export const MEMO='MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr';
const GENESIS='5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d';
const scope='community-v1/';
const hexId=/^[0-9a-f]{64}$/;
const txId=/^[1-9A-HJ-NP-Za-km-z]{64,88}$/;
const json=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':'*'}});
const digest=async str=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str))),b=>b.toString(16).padStart(2,'0')).join('');
const read=async(bucket,key)=>{const v=await bucket.get(scope+key);return v?await v.json():null;};
async function create(bucket,key,data){return bucket.put(scope+key,JSON.stringify(data),{onlyIf:{etagDoesNotMatch:'*'}});}
async function rpc(endpoint,method,params=[]){
 const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params}),signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error('Mainnet RPC unavailable.');
 const msg=await r.json();if(msg.error)throw Error('Mainnet RPC unavailable.');return msg.result;
}
const rpcUrls=['https://api.mainnet-beta.solana.com','https://solana-rpc.publicnode.com'];
async function mainnetCall(method,params){
 for(const url of rpcUrls){try{if(await rpc(url,'getGenesisHash')===GENESIS)return await rpc(url,method,params);}catch{}}
 throw Error('Mainnet is temporarily unavailable. Retry shortly.');
}
function parseMint(account){
 const info=account?.data?.parsed?.info;
 if(!info?.isInitialized||![TOKEN,TOKEN22].includes(account.owner)||account.data.parsed.type!=='mint'||!Number.isInteger(info.decimals)||info.decimals<0||info.decimals>15)throw Error('Unsupported or uninitialized mint.');
 const raw=10000n*10n**BigInt(info.decimals);
 if(raw>18446744073709551615n||BigInt(info.supply)<raw)throw Error('Mint supply cannot cover one activation.');
 return {program:account.owner,decimals:info.decimals,amount:String(raw)};
}
export function receiptMatches(tx,intent,sig,reservation=null){
 const msg=tx?.transaction?.message,meta=tx?.meta;
 if(!msg||!meta||meta.err!==null||!Number.isSafeInteger(tx.blockTime)||tx.blockTime<intent.issued-60||(tx.blockTime>intent.expires&&reservation?.signature!==sig)||tx.transaction.signatures.length!==1||tx.transaction.signatures[0]!==sig)return false;
 const keys=msg.accountKeys,ix=msg.instructions;
 if(!Array.isArray(keys)||keys[0]?.pubkey!==intent.wallet||!keys[0].signer||!Array.isArray(ix)||ix.length!==2)return false;
 const [burn,memo]=ix;
 if(burn?.programId!==intent.program||burn.parsed?.type!=='burnChecked'||memo?.programId!==MEMO||memo.parsed!=='Mathumo:v1:'+intent.id)return false;
 const i=burn.parsed.info,amt=i?.tokenAmount;
 if(!amt||amt.amount!==intent.amount||amt.decimals!==intent.decimals||i.mint!==intent.mint||i.authority!==intent.wallet)return false;
 const n=keys.findIndex(k=>k.pubkey===i.account);
 const match=b=>b.accountIndex===n&&b.mint===intent.mint&&b.owner===intent.wallet&&b.uiTokenAmount.decimals===intent.decimals;
 const pre=meta.preTokenBalances?.find(match),post=meta.postTokenBalances?.find(match);
 return !!pre&&!!post&&BigInt(pre.uiTokenAmount.amount)-BigInt(post.uiTokenAmount.amount)===BigInt(intent.amount);
}
async function currentMint(env){
 const ca=(await (await env.BUCKET.get('ca.json'))?.json())?.ca;
 if(!ca||ca==='TBA')throw Error('The official mint has not been announced.');
 return {mint:ca,...parseMint((await mainnetCall('getAccountInfo',[ca,{encoding:'jsonParsed',commitment:'finalized'}])).value)};
}
export async function signedResearch(m,env,record,routes){
 if(m.action==='prepare'){
  if(!record?.draft||record.revision!==m.revision)return json({error:'Save or restore this configuration first.'},409);
  const {name,model,problem}=record.draft;
  if(!routes[model]||typeof m.note!=='string'||m.note.trim().length<20||m.note.length>8000)return json({error:'Run a supported model on this device before activation.'},400);
  const chain=await currentMint(env);
  // One wallet configuration revision maps to one activation per mint.
  const id=await digest(JSON.stringify([m.wallet,m.revision,chain.mint]));
  const issued=Math.floor(Date.now()/1000);
  const intent={id,wallet:m.wallet,name,model,problem,note:m.note,runtime:routes[model],issued,expires:issued+1800,...chain};
  await create(env.BUCKET,'intents/'+id,intent);
  return json({intent:await read(env.BUCKET,'intents/'+id)});
 }
 if(m.action==='reserve'){
  if(!hexId.test(m.agent||'')||!txId.test(m.signature||'')||!Number.isSafeInteger(m.height))return json({error:'Invalid reservation.'},400);
  const intent=await read(env.BUCKET,'intents/'+m.agent);
  if(!intent||intent.wallet!==m.wallet)return json({error:'Unknown activation.'},403);
  const existing=await read(env.BUCKET,'agents/'+m.agent);
  if(existing)return json({agent:existing});
  const receiptKey=scope+'reservations/'+m.agent;
  const prior=await env.BUCKET.get(receiptKey);
  const prev=prior?await prior.json():null;
  if(prev&&prev.signature!==m.signature)return json({signature:prev.signature,existing:true});
  if(intent.expires<Date.now()/1000||intent.mint!==(await currentMint(env)).mint)return json({error:'Preparation expired or mint changed. Do not send this transaction.'},409);
  if(prev)return json(prev);
  const height=await mainnetCall('getBlockHeight',[{commitment:'confirmed'}]);
  if(m.height<height||m.height>height+220)return json({error:'Blockhash expired. Prepare a fresh transaction.'},409);
  const value={signature:m.signature,height:m.height};
  const stored=await env.BUCKET.put(receiptKey,JSON.stringify(value),{onlyIf:{etagDoesNotMatch:'*'}});
  if(!stored)return json({...(await (await env.BUCKET.get(receiptKey)).json()),existing:true});
  return json(value);
 }
 if(!hexId.test(m.agent||''))return json({error:'Unknown Agent.'},400);
 const profile=await read(env.BUCKET,'agents/'+m.agent);
 if(!profile||profile.wallet!==m.wallet)return json({error:'Wallet does not own this Agent.'},403);
 if(typeof m.note!=='string'||m.note.trim().length<20||m.note.length>8000)return json({error:'Invalid research note.'},400);
 const id=await digest(JSON.stringify([m.agent,m.time,m.note]));
 await create(env.BUCKET,'notes/'+m.agent+'/'+id,{id,note:m.note,at:new Date(m.time).toISOString(),runtime:profile.runtime});
 return json({saved:true});
}
export async function publicCommunity(req,env,routes){
 const u=new URL(req.url),p=u.pathname.slice('/community/'.length);
 try{
  if(req.method==='GET'&&p==='status'){
   const ca=(await (await env.BUCKET.get('ca.json'))?.json())?.ca||'TBA';
   return json({mint:ca,models:routes});
  }
  if(req.method==='GET'&&p==='readiness'){
   const ca=(await (await env.BUCKET.get('ca.json'))?.json())?.ca||'TBA';
   if(ca==='TBA')return json({mint:ca,activation:false,finalizedSlot:await mainnetCall('getSlot',[{commitment:'finalized'}])});
   const details=await currentMint(env);return json({...details,activation:true});
  }
  if(req.method==='GET'&&p==='agents'){
   const listing=await env.BUCKET.list({prefix:scope+'agents/',limit:15,cursor:u.searchParams.get('cursor')||undefined});
   const agents=await Promise.all(listing.objects.map(async o=>{const v=await (await env.BUCKET.get(o.key)).json();return {id:v.id,name:v.name,model:v.model,problem:v.problem};}));
   return json({agents,cursor:listing.truncated?listing.cursor:null});
  }
  if(req.method==='GET'&&p.startsWith('agents/')&&hexId.test(p.slice(7))){
   const id=p.slice(7),agent=await read(env.BUCKET,'agents/'+id);
   if(!agent)return json({error:'Agent not found.'},404);
   const ls=await env.BUCKET.list({prefix:scope+'notes/'+id+'/',limit:12,cursor:u.searchParams.get('cursor')||undefined});
   const notes=await Promise.all(ls.objects.map(async o=>await (await env.BUCKET.get(o.key)).json()));
   return json({agent,notes,cursor:ls.truncated?ls.cursor:null});
  }
  if(req.method==='POST'&&p==='confirm'){
   const bytes=Number(req.headers.get('Content-Length'));if(!bytes||bytes>512)return json({error:'Invalid receipt.'},400);
   const {id,signature}=await req.json();
   if(!hexId.test(id)||!txId.test(signature))return json({error:'Invalid receipt.'},400);
   const existing=await read(env.BUCKET,'agents/'+id);if(existing)return json({agent:existing});
   const intent=await read(env.BUCKET,'intents/'+id);if(!intent)return json({error:'Unknown preparation.'},404);
   const tx=await mainnetCall('getTransaction',[signature,{encoding:'jsonParsed',commitment:'finalized',maxSupportedTransactionVersion:0}]);
   if(!tx){
    const res=await read(env.BUCKET,'reservations/'+id);
    if(!res && Date.now()/1000>intent.expires+120)return json({expired:true,error:'The unsigned reservation period has ended. Save a new configuration revision.'},410);
    if(res?.signature===signature && await mainnetCall('getBlockHeight',[{commitment:'finalized'}])>res.height+200){
      const statuses=await mainnetCall('getSignatureStatuses',[[signature],{searchTransactionHistory:true}]);
      if(!statuses.value[0])return json({expired:true,error:'No finalized receipt was found after expiry. Save a new configuration version before trying again.'},410);
    }
    return json({pending:true},202);
   }
   if(tx.meta?.err)return json({failed:true,error:'The transaction failed. No activation burn was confirmed.'},422);
   const authorized=await read(env.BUCKET,'reservations/'+id);
   if(authorized?.signature!==signature||!receiptMatches(tx,intent,signature,authorized))return json({error:'This finalized transaction does not match the prepared activation.'},422);
   // A transaction contains exactly one unique intent memo. One key and a conditional write admit it once.
   const profile={id,name:intent.name,model:intent.model,problem:intent.problem,wallet:intent.wallet,mint:intent.mint,signature,runtime:intent.runtime,firstNote:intent.note,createdAt:new Date(tx.blockTime*1000).toISOString()};
   await create(env.BUCKET,'agents/'+id,profile);
   return json({agent:await read(env.BUCKET,'agents/'+id)});
  }
  return json({error:'Not found.'},404);
 }catch(e){return json({error:'Research service or chain data temporarily unavailable.'},503);}
}
