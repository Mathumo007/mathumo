import {Buffer} from 'buffer';
import {Connection, PublicKey, Transaction, TransactionInstruction} from '@solana/web3.js';
import {createBurnCheckedInstruction} from '@solana/spl-token';
import bs58 from 'bs58';
if(!globalThis.Buffer)globalThis.Buffer=Buffer;
const genesis='5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d';
async function mainnet(){
 for(const url of ['https://api.mainnet-beta.solana.com','https://solana-rpc.publicnode.com']){
  try{const c=new Connection(url,{commitment:'confirmed',disableRetryOnRateLimit:true,fetch:(url,opt)=>fetch(url,{...opt,signal:AbortSignal.timeout(9000)})});if(await c.getGenesisHash()===genesis)return c;}catch{}
 }
 throw Error('Mainnet is unavailable. No transaction was sent.');
}
export async function buildBurn(intent){
 const connection=await mainnet(),owner=new PublicKey(intent.wallet),mint=new PublicKey(intent.mint),program=new PublicKey(intent.program);
 const response=await connection.getParsedTokenAccountsByOwner(owner,{mint},'confirmed');
 const token=response.value.find(v=>v.account.owner.equals(program)&&v.account.data.parsed.info.state==='initialized'&&BigInt(v.account.data.parsed.info.tokenAmount.amount)>=BigInt(intent.amount));
 if(!token)throw Error('No spendable token account in this wallet holds 10,000 tokens of the announced mint.');
 const latest=await connection.getLatestBlockhash('confirmed');
 const tx=new Transaction({feePayer:owner,blockhash:latest.blockhash,lastValidBlockHeight:latest.lastValidBlockHeight})
  .add(createBurnCheckedInstruction(token.pubkey,mint,owner,BigInt(intent.amount),intent.decimals,[],program))
  .add(new TransactionInstruction({programId:new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr'),keys:[],data:Buffer.from('Mathumo:v1:'+intent.id)}));
 const dry=await connection.simulateTransaction(tx);if(dry.value.err)throw Error('Mainnet simulation failed. Check token balance, token restrictions and SOL for the network fee.');
 return {tx,height:latest.lastValidBlockHeight};
}
export async function signBurn(plan,account){
 const original=plan.tx.serializeMessage();
 const wire=await account.signTx(plan.tx);
 const signed=Transaction.from(wire);
 if(!signed.serializeMessage().equals(original)||!signed.signature||!signed.verifySignatures())throw Error('Wallet returned a different or invalid transaction.');
 return {signature:bs58.encode(signed.signature),wire:btoa(String.fromCharCode(...wire)),height:plan.height};
}
export async function broadcast(pending){
 const c=await mainnet();
 if(await c.getBlockHeight('confirmed')>pending.height)return;
 const sig=await c.sendRawTransaction(Uint8Array.from(atob(pending.wire),ch=>ch.charCodeAt(0)),{skipPreflight:false,maxRetries:3});
 if(sig!==pending.signature)throw Error('Unexpected transaction identifier. Check the original receipt.');
}
