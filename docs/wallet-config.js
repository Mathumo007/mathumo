/* EIP-6963 discovery and EIP-1193 account access. */
(()=>{
 const modal=document.querySelector('#wallet-modal');
 if(!modal)return;
 modal.classList.add('wallet-sheet');
 modal.setAttribute('aria-labelledby','wallet-heading');
 modal.innerHTML='<div class="wallet-sheet-head"><span class="eyebrow">MATHUMO / ELYSIUM</span><button type="button" aria-label="Close wallet selector">×</button></div><h2 id="wallet-heading">Connect a wallet</h2><p class="wallet-intro">Choose an EVM wallet to use with Mathumo on Elysium.</p><div id="wallet-choices"></div><div id="wallet-account" hidden><span>Connected account</span><code></code><button type="button">Disconnect</button></div><p id="wallet-status" role="status"></p>';
 const providers=new Map(), choices=modal.querySelector('#wallet-choices'), box=modal.querySelector('#wallet-account'),msg=modal.querySelector('#wallet-status');
 let selected=null,address='',chain='',busy=false;
 const valid=a=>typeof a==='string'&&/^0x[0-9a-f]{40}$/i.test(a);
 function render(){
  choices.replaceChildren();
  const entries=[...providers.values()];
  if(!entries.length&&window.ethereum?.request)entries.push({name:'Browser wallet',provider:window.ethereum});
  if(!entries.length){const p=document.createElement('p');p.textContent='Open Mathumo in an EVM wallet browser or enable your wallet extension, then reopen this selector.';choices.append(p);}
  for(const entry of entries){
   const btn=document.createElement('button');btn.type='button';btn.className='wallet-choice';btn.disabled=busy;
   if(entry.icon?.startsWith('data:image/')){const img=document.createElement('img');img.src=entry.icon;img.alt='';img.width=32;img.height=32;btn.append(img);}
   const title=document.createElement('strong');title.textContent=entry.name;btn.append(title);btn.onclick=()=>connect(entry.provider);choices.append(btn);
  }
  box.hidden=!address;box.querySelector('code').textContent=address;
  for(const btn of document.querySelectorAll('[data-wallet]'))btn.textContent=address?address.slice(0,6)+'…'+address.slice(-4):'Connect wallet';
  const owner=document.querySelector('#creator-address');if(owner)owner.textContent=address||'Connect wallet';
  if(address)msg.textContent=Number(chain)===99901?'Connected to Elysium.':'Wallet connected. Select Elysium in your wallet for onchain activity.';
 }
 function accounts(list){address=valid(list?.[0])?list[0]:'';wallet=address||null;if(!address)msg.textContent='Wallet disconnected.';render();}
 function network(id){chain=id;render();}
 function detach(){selected?.removeListener?.('accountsChanged',accounts);selected?.removeListener?.('chainChanged',network);selected?.removeListener?.('disconnect',disconnect);selected=null;}
 function disconnect(){detach();accounts([]);}
 async function connect(provider){
  if(busy)return;busy=true;render();
  try{const list=await provider.request({method:'eth_requestAccounts'});if(!valid(list?.[0]))throw Error('No EVM account was returned.');
   const id=await provider.request({method:'eth_chainId'});detach();selected=provider;chain=id;
   provider.on?.('accountsChanged',accounts);provider.on?.('chainChanged',network);provider.on?.('disconnect',disconnect);accounts(list);modal.close();
  }catch(e){msg.textContent=e.code===4001?'Connection declined.':e.message;}finally{busy=false;render();}
 }
 window.addEventListener('eip6963:announceProvider',e=>{const d=e.detail;if(d?.provider?.request&&d.info?.name){providers.set(d.provider,{...d.info,provider:d.provider});render();}});
 function discover(){window.dispatchEvent(new Event('eip6963:requestProvider'));render();}
 function open(){msg.textContent='';discover();if(!modal.open)modal.showModal();}
 modal.querySelector('.wallet-sheet-head button').onclick=()=>modal.close();box.querySelector('button').onclick=disconnect;
 document.querySelectorAll('[data-wallet]').forEach(b=>b.addEventListener('click',open));discover();
 if(path==='explore')import('./community-ui.js').then(m=>m.directory()).catch(()=>{});
  const form=document.querySelector('#create-form');if(!form)return;
  const formStatus=document.querySelector('#form-status');
  const createButton=form.querySelector('[type=submit]');
  const loadButton=document.createElement('button');loadButton.type='button';loadButton.textContent='Restore saved configuration';
  createButton.after(loadButton);

  const say=text=>{formStatus.textContent=text;};
  const name=form.querySelector('#agent-name'),intent=form.querySelector('#agent-desc');
  function snapshot(){
    return {name:name.value.trim(),intent:intent.value.trim(),model:form.querySelector('[data-model-id][aria-pressed=true]')?.dataset.modelId,problem:form.querySelector('[name=research-problem]:checked')?.closest('label').querySelector('b').textContent};
  }
  function restore(d){
    const model=[...form.querySelectorAll('[data-model-id]')].find(b=>b.dataset.modelId===d.model);
    const problem=[...form.querySelectorAll('[data-problem-index]')].find(l=>l.querySelector('b').textContent===d.problem);
    if(!model||!problem)throw Error('This saved configuration uses an unavailable option.');
    name.value=d.name;intent.value=d.intent;
    form.querySelector('#problem-search').value='';form.querySelector('#problem-area').value='';form.querySelector('#problem-search').dispatchEvent(new Event('input',{bubbles:true}));
    model.click();problem.querySelector('input').click();name.dispatchEvent(new Event('input',{bubbles:true}));
  }

 function draftKey(){return 'mathumo:elysium:draft:'+address.toLowerCase();}
 form.addEventListener('submit',e=>{
  e.preventDefault();if(!address){open();return;}
  if(!form.reportValidity()||!name.value.trim()){say('Choose a name, a model and a conjecture.');return;}
  try{localStorage.setItem(draftKey(),JSON.stringify(snapshot()));say('Configuration saved in this browser for '+address+'.');}catch{say('Browser storage is unavailable.');}
 });
 loadButton.onclick=()=>{if(!address){open();return;}try{const data=localStorage.getItem(draftKey());if(data)restore(JSON.parse(data));say(data?'Configuration restored.':'No draft for this wallet in this browser.');}catch{say('The saved draft could not be read.');}};
 import('./community-ui.js').then(m=>m.builder({form,snapshot})).catch(()=>say('The research tools could not load.'));
})();
