import test from 'node:test';
import assert from 'node:assert/strict';
import {receiptMatches,signedResearch,publicCommunity,TOKEN,MEMO} from './admission.mjs';
const id='a'.repeat(64),sig='1'.repeat(88),wallet='owner',mint='mint';
const intent={id,wallet,mint,amount:'10000000000',decimals:6,issued:1000,expires:2800,program:TOKEN};
function balance(amount){return {accountIndex:1,mint,owner:wallet,uiTokenAmount:{amount,decimals:6}};}
function receipt(){return {blockTime:1200,transaction:{signatures:[sig],message:{accountKeys:[{pubkey:wallet,signer:true},{pubkey:'ata'}],instructions:[
 {programId:TOKEN,parsed:{type:'burnChecked',info:{tokenAmount:{amount:intent.amount,decimals:6},mint,authority:wallet,account:'ata'}}},
 {programId:MEMO,parsed:'Mathumo:v1:'+id}]}},meta:{err:null,preTokenBalances:[balance(intent.amount)],postTokenBalances:[balance('0')]}};}
test('exact finalized burn and memo',()=>assert.ok(receiptMatches(receipt(),intent,sig)));
for(const [name,change] of Object.entries({
 amount:t=>t.transaction.message.instructions[0].parsed.info.tokenAmount.amount='1',
 mint:t=>t.transaction.message.instructions[0].parsed.info.mint='other',
 owner:t=>t.transaction.message.instructions[0].parsed.info.authority='other',
 memo:t=>t.transaction.message.instructions[1].parsed='wrong',
 balance:t=>t.meta.postTokenBalances=[balance('1')],
 failed:t=>t.meta.err={error:true},expired:t=>t.blockTime=2888,
 duplicate:t=>t.transaction.message.instructions.push(t.transaction.message.instructions[0]),
 signature:t=>t.transaction.signatures=['other']
}))test('reject '+name,()=>{const t=receipt();change(t);assert.equal(receiptMatches(t,intent,sig),false);});
test('TBA blocks preparation before any RPC or storage write',async()=>{
 const env={BUCKET:{get:async()=>({json:async()=>({ca:'TBA'})})}};
 await assert.rejects(()=>signedResearch({action:'prepare',wallet,revision:'r',note:'A note from a local research model.'},env,{revision:'r',draft:{name:'Test',model:'m',problem:'p'}},{m:'runtime'}),/not been announced/);
});
test('same finalized receipt only creates one public agent',async()=>{
 const data=new Map([['community-v1/intents/'+id,intent],['community-v1/reservations/'+id,{signature:sig}]]);let writes=0;
 const env={BUCKET:{get:async key=>data.has(key)?{json:async()=>data.get(key)}:null,put:async(key,value)=>{if(data.has(key))return null;writes++;data.set(key,JSON.parse(value));return {};}}};
 const before=globalThis.fetch;
 globalThis.fetch=async(url,opt)=>Response.json({result:JSON.parse(opt.body).method==='getGenesisHash'?'5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d':receipt()});
 try{for(let i=0;i<2;i++){const body=JSON.stringify({id,signature:sig});const r=await publicCommunity(new Request('https://unit.test/community/confirm',{method:'POST',headers:{'Content-Length':String(body.length)},body}),env,{});
 assert.equal(r.status,200);assert.equal((await r.json()).agent.signature,sig);}
 assert.equal(writes,1);}finally{globalThis.fetch=before;}
});

test('honor the reserved burn when its block lands after preparation expires',()=>{const t=receipt();t.blockTime=intent.expires+10;assert.ok(receiptMatches(t,intent,sig,{signature:sig}));assert.equal(receiptMatches(t,intent,sig,{signature:'other'}),false);});
