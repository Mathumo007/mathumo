const assert=require('node:assert/strict');
const {LiteSVM,FailedTransactionMetadata}=require('litesvm');
const {getTransactionDecoder}=require('@solana/kit');
const {Keypair,PublicKey,Transaction,TransactionInstruction,SystemProgram}=require('@solana/web3.js');
const spl=require('@solana/spl-token');
const svm=new LiteSVM(),payer=Keypair.generate(),mint=Keypair.generate(),token=Keypair.generate();
svm.airdrop(payer.publicKey.toString(),2_000_000_000n);
function apply(ix,extra=[]){
 const tx=new Transaction({recentBlockhash:svm.latestBlockhash(),feePayer:payer.publicKey}).add(...ix);tx.sign(payer,...extra);
 const result=svm.sendTransaction(getTransactionDecoder().decode(tx.serialize()));
 if(result instanceof FailedTransactionMetadata)throw Error(result.toString());
}
function allocate(key,space){return SystemProgram.createAccount({fromPubkey:payer.publicKey,newAccountPubkey:key.publicKey,lamports:5_000_000,space,programId:spl.TOKEN_PROGRAM_ID});}
const units=10000n*1000000n;
apply([allocate(mint,spl.MINT_SIZE),spl.createInitializeMintInstruction(mint.publicKey,6,payer.publicKey,null),allocate(token,spl.ACCOUNT_SIZE),spl.createInitializeAccountInstruction(token.publicKey,mint.publicKey,payer.publicKey),spl.createMintToInstruction(mint.publicKey,token.publicKey,payer.publicKey,2n*units)],[mint,token]);
apply([spl.createBurnCheckedInstruction(token.publicKey,mint.publicKey,payer.publicKey,units,6),new TransactionInstruction({programId:new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr'),keys:[],data:Buffer.from('Mathumo:v1:'+'a'.repeat(64))})]);
assert.equal(spl.AccountLayout.decode(svm.getAccount(token.publicKey.toString()).data).amount,units);
assert.equal(spl.MintLayout.decode(svm.getAccount(mint.publicKey.toString()).data).supply,units);
console.log('Local SPL execution: reduced balance and mint supply by exactly 10,000 tokens; memo executed');
