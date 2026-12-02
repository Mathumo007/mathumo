/* Solana Wallet Standard discovery with injected-provider support for older extensions. */
(()=>{
  const modal=document.querySelector('#wallet-modal');
  if(!modal)return;
  const wallets=[
    {id:'phantom',name:'Phantom',icon:'phantom.svg',site:'https://phantom.com/download',injected:()=>window.phantom?.solana},
    {id:'solflare',name:'Solflare',icon:'solflare.svg',site:'https://www.solflare.com/download/',injected:()=>window.solflare},
    {id:'backpack',name:'Backpack',icon:'backpack.png',site:'https://backpack.app/download',injected:()=>window.backpack?.solana||(window.backpack?.isBackpack?window.backpack:null)}
  ];
  const registered=new Set();
  let current=null,unsubscribe=()=>{},busy=false,epoch=0;
  modal.classList.add('wallet-sheet');
  modal.setAttribute('aria-labelledby','wallet-heading');
  modal.innerHTML=`<div class="wallet-sheet-head"><span class="eyebrow">MATHUMO / SOLANA</span><button type="button" id="close-wallet" aria-label="Close wallet selector">×</button></div>
  <h2 id="wallet-heading">Connect a wallet</h2><p class="wallet-intro">Choose the wallet that owns your Agent configuration.</p>
  <div id="wallet-choices"></div><div id="wallet-account" hidden><span>Connected address</span><code></code><button type="button">Disconnect</button></div>
  <p id="wallet-status" role="status" aria-live="polite"></p><p class="wallet-foot">Connecting shares your public address. Saving a configuration requests a separate message signature and costs no SOL.</p>`;
  const choices=modal.querySelector('#wallet-choices'),accountBox=modal.querySelector('#wallet-account'),status=modal.querySelector('#wallet-status');
  function standard(w){return [...registered].find(item=>item.name.toLowerCase()===w.name.toLowerCase() && item.features['standard:connect'] && item.chains.some(c=>c.startsWith('solana:')))}
  function render(){
    choices.replaceChildren();
    for(const w of wallets){
      const available=!!(standard(w)||w.injected());
      const row=document.createElement(available?'button':'a');
      row.className='wallet-choice';
      if(available){row.type='button';row.disabled=busy;row.onclick=()=>connect(w);}
      else{row.href=w.site;row.target='_blank';row.rel='noopener noreferrer';}
      const img=document.createElement('img');img.src=ROOT+'wallets/'+w.icon;img.alt='';img.width=32;img.height=32;
      const title=document.createElement('strong');title.textContent=w.name;
      const state=document.createElement('small');state.textContent=current?.id===w.id?'Connected':available?'Detected':'Get wallet ↗';
      row.append(img,title,state);choices.append(row);
    }
    accountBox.hidden=!current;
    accountBox.querySelector('code').textContent=current?.address||'';
    modal.querySelector('#wallet-heading').textContent=current?'Your wallet':'Connect a wallet';
  }
  function publish(next){
    current=next;wallet=next?.address||null;
    const short=wallet?wallet.slice(0,4)+'…'+wallet.slice(-4):'Connect wallet';
    document.querySelectorAll('[data-wallet]').forEach(b=>{b.textContent=short;b.setAttribute('aria-haspopup','dialog');});
    const el=document.querySelector('#creator-address');if(el)el.textContent=wallet||'Connect wallet';
    render();document.dispatchEvent(new Event('mathumo-wallet-change'));
  }
  function forget(){try{sessionStorage.removeItem("mathumo:wallet");}catch{}unsubscribe();unsubscribe=()=>{};epoch++;publish(null);}
  const registry={register(...items){items.forEach(w=>registered.add(w));render();return ()=>{items.forEach(w=>registered.delete(w));render();};}};
  window.addEventListener('wallet-standard:register-wallet',e=>{if(typeof e.detail==='function')e.detail(registry);});
  window.dispatchEvent(new CustomEvent('wallet-standard:app-ready',{detail:registry}));
  async function connect(w,silent=false){
    if(busy)return;
    busy=true;const attempt=++epoch;status.textContent='Approve the connection in '+w.name+'.';render();
    try{
      const sw=standard(w),provider=w.injected();let next,bind;
      if(sw){
        const {accounts}=silent && sw.accounts.length ? sw : await sw.features['standard:connect'].connect(silent?{silent:true}:undefined);
        const choose=list=>list.find(a=>a.chains.some(c=>c.startsWith('solana:')));
        const session=account=>({id:w.id,address:account.address,signTx:sw.features['solana:signTransaction']?async tx=>{
          const [result]=await sw.features['solana:signTransaction'].signTransaction({account,chain:'solana:mainnet',transaction:tx.serialize({requireAllSignatures:false,verifySignatures:false})});
          return result.signedTransaction;
        }:null,disconnect:()=>sw.features['standard:disconnect']?.disconnect(),
          sign:async message=>{
            const feature=sw.features['solana:signMessage'];
            if(!feature)throw Error('This account does not support message signing.');
            const [signed]=await feature.signMessage({account,message});
            if(!signed||signed.signedMessage.length!==message.length||!message.every((b,i)=>b===signed.signedMessage[i]))throw Error('Wallet returned a different message.');
            return signed.signature;
          }});
        const first=choose(accounts);if(!first)throw Error('No Solana account is available.');
        next=session(first);
        bind=()=>sw.features['standard:events']?.on('change',change=>{if(change.accounts){const a=choose(change.accounts);if(a)publish(session(a));else forget();}})||(()=>{});
      }else{
        if(!provider)return;
        if(silent && !provider.publicKey && w.id!=='phantom')return;
        const result=silent && provider.publicKey ? provider : await provider.connect(silent?{onlyIfTrusted:true}:undefined);
        const address=String(provider.publicKey||result?.publicKey||'');if(!address)throw Error('No wallet address returned.');
        const session=a=>({id:w.id,address:String(a),signTx:provider.signTransaction?async tx=>(await provider.signTransaction(tx)).serialize():null,disconnect:()=>provider.disconnect?.(),sign:async message=>{
          if(!provider.signMessage)throw Error('This wallet does not support message signing.');
          const signed=w.id==='backpack' && provider===window.backpack ? await provider.signMessage(message,provider.publicKey) : await provider.signMessage(message,'utf8');return signed.signature||signed;
        }});
        next=session(address);
        bind=()=>{const changed=a=>a?publish(session(a)):forget();provider.on?.('accountChanged',changed);provider.on?.('disconnect',forget);
          return ()=>{provider.removeListener?.('accountChanged',changed);provider.removeListener?.('disconnect',forget);};};
      }
      if(attempt!==epoch)return;
      unsubscribe();unsubscribe=bind();publish(next);
      try{sessionStorage.setItem('mathumo:wallet',w.id);}catch{}
      status.textContent='';if(modal.open)modal.close();
    }catch(e){if(attempt===epoch)status.textContent=e.code===4001?'Connection declined. Choose a wallet to try again.':String(e.message||'Connection failed.');}
    finally{busy=false;render();}
  }
  function open(){status.textContent='';render();if(!modal.open)modal.showModal();}
  document.querySelectorAll('[data-wallet]').forEach(b=>b.addEventListener('click',open));
  modal.querySelector('#close-wallet').onclick=()=>modal.close();
  modal.addEventListener('close',()=>{epoch++;});
  accountBox.querySelector('button').onclick=async()=>{if(busy||!current)return;try{await current.disconnect();}finally{forget();status.textContent='Wallet disconnected.';}};
  publish(null);
  try{
    const saved=wallets.find(w=>w.id===sessionStorage.getItem('mathumo:wallet'));
    if(saved&&(standard(saved)||saved.injected()))connect(saved,true);
  }catch{}
  if(path==='explore')import('./community-ui.js').then(m=>m.directory()).catch(()=>{});
  const form=document.querySelector('#create-form');if(!form)return;
  const formStatus=document.querySelector('#form-status');
  const createButton=form.querySelector('[type=submit]');
  const loadButton=document.createElement('button');loadButton.type='button';loadButton.textContent='Restore saved configuration';
  createButton.after(loadButton);
  let revision=null,working=false,savedDraft=null;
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
  async function signed(action,fields){
    const selected=current;if(!selected)throw Error('Connect your Solana wallet.');
    const message='Mathumo Agent configuration\n'+JSON.stringify({site:'https://mathumo007.github.io/mathumo/',action,wallet:selected.address,time:Date.now(),...fields},null,2);
    const signature=await selected.sign(new TextEncoder().encode(message));
    if(current!==selected)throw Error('Wallet changed. Please retry.');
    const res=await fetch('https://mathumo-ca.zaunmanx.chatgpt.site/agent-config',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',signal:AbortSignal.timeout(40000),body:JSON.stringify({message,signature:btoa(String.fromCharCode(...signature))})});
    const result=await res.json();if(!res.ok)throw Error(result.error||'The research service is unavailable.');
    if(current!==selected)throw Error('Wallet changed. Restore the original wallet.');return result;
  }
  async function operation(action){
    if(working)return;
    if(!current){say('Connect your wallet, then choose Save or Restore.');open();return;}
    if(action==='save' && (!form.reportValidity()||!name.value.trim())){say('Enter an Agent name and select a conjecture.');return;}
    working=true;createButton.disabled=loadButton.disabled=true;say('Review the message in your wallet. No transaction or fee is involved.');
    try{
      const data=await signed(action,{revision,...(action==='save'?{draft:snapshot()}:{})});
      revision=data.revision;savedDraft=data.draft?JSON.stringify(data.draft):null;
      if(action==='read' && data.draft)restore(data.draft);
      document.dispatchEvent(new Event('mathumo-config-saved'));
      say(action==='save'?'Configuration saved to your wallet profile. Research activation opens separately.':data.draft?'Your saved configuration has been restored.':'This wallet has no saved configuration yet.');
    }catch(e){say(e.code===4001?'Signature declined. Your saved configuration is unchanged.':e.message||'Request failed. Try restoring your saved configuration.');}
    finally{working=false;createButton.disabled=loadButton.disabled=false;}
  }
  form.addEventListener('submit',e=>{e.preventDefault();operation('save');});
  loadButton.onclick=()=>operation('read');
  document.addEventListener('mathumo-wallet-change',()=>{revision=null;savedDraft=null;say('');});
  import('./community-ui.js').then(m=>m.builder({form,account:()=>current,snapshot,saved:()=>JSON.stringify(snapshot())===savedDraft?revision:null,signed,restore})).catch(()=>say('Research tools could not load. Configuration saving remains available.'));
})();
