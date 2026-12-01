(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,49283,60632,17287,67750,53962,21355,e=>{"use strict";e.s(["D",()=>eh,"Q",()=>em,"M",()=>ef,"T",()=>ew],60632),e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var a=e.i(1908);e.i(83601);var n=e.i(18153),s=e.i(40168),r=e.i(32383),o=e.i(51116),c=e.i(60226),l=e.i(20897),u=e.i(98673),d=e.i(42374);e.i(57248);var p=e.i(19967);e.i(17119),e.i(58755),e.i(23830),e.i(69059),e.i(79873),e.i(12468),e.i(46878),e.i(49038),e.i(45493),e.i(28848),e.i(96075),e.i(92420);var m=e.i(57478),h=e.i(33302),f=e.i(83423),g=e.i(51011),w=e.i(10621),y=e.i(7629),x=e.i(36845),b=e.i(97580),v=e.i(3972);let k="INVALID_PAYMENT_CONFIG",I="INVALID_RECIPIENT",A="INVALID_ASSET",P="INVALID_AMOUNT",E="UNABLE_TO_INITIATE_PAYMENT",S="INVALID_CHAIN_NAMESPACE",C="GENERIC_PAYMENT_ERROR",$="UNABLE_TO_GET_EXCHANGES",N="ASSET_NOT_SUPPORTED",T="UNABLE_TO_GET_PAY_URL",q="UNABLE_TO_GET_BUY_STATUS",R="UNABLE_TO_GET_QUOTE",O="UNABLE_TO_GET_QUOTE_STATUS",U="INVALID_RECIPIENT_ADDRESS_FOR_ASSET",_={[k]:"Invalid payment configuration",[I]:"Invalid recipient address",[A]:"Invalid asset specified",[P]:"Invalid payment amount",[U]:"Invalid recipient address for the asset selected",UNKNOWN_ERROR:"Unknown payment error occurred",[E]:"Unable to initiate payment",[S]:"Invalid chain namespace",[C]:"Unable to process payment",[$]:"Unable to get exchanges",[N]:"Asset not supported by the selected exchange",[T]:"Unable to get payment URL",[q]:"Unable to get buy status",UNABLE_TO_GET_TOKEN_BALANCES:"Unable to get token balances",[R]:"Unable to get quote. Please choose a different token",[O]:"Unable to get quote status"};class j extends Error{get message(){return _[this.code]}constructor(e,t){super(_[e]),this.name="AppKitPayError",this.code=e,this.details=t,Error.captureStackTrace&&Error.captureStackTrace(this,j)}}var L=e.i(80563),F=e.i(56600),D=e.i(88651);let B="reown_test";var Q=e.i(96392),W=e.i(29606);async function z(e,t,i){if(t!==f.f.CHAIN.EVM)throw new j(S);if(!i.fromAddress)throw new j(k,"fromAddress is required for native EVM payments.");let a="string"==typeof i.amount?parseFloat(i.amount):i.amount;if(isNaN(a))throw new j(k);let n=e.metadata?.decimals??18,s=o.f.parseUnits(a.toString(),n);if("bigint"!=typeof s)throw new j(C);return await o.f.sendTransaction({chainNamespace:t,to:i.recipient,address:i.fromAddress,value:s,data:"0x"})??void 0}async function M(e,t){if(!t.fromAddress)throw new j(k,"fromAddress is required for ERC20 EVM payments.");let i=e.asset,a=t.recipient,n=Number(e.metadata.decimals),s=o.f.parseUnits(t.amount.toString(),n);if(void 0===s)throw new j(C);return await o.f.writeContract({fromAddress:t.fromAddress,tokenAddress:i,args:[a,s],method:"transfer",abi:Q.f.getERC20Abi(i),chainNamespace:f.f.CHAIN.EVM})??void 0}async function K(e,t){if(e!==f.f.CHAIN.SOLANA)throw new j(S);if(!t.fromAddress)throw new j(k,"fromAddress is required for Solana payments.");let i="string"==typeof t.amount?parseFloat(t.amount):t.amount;if(isNaN(i)||i<=0)throw new j(k,"Invalid payment amount.");try{if(!W.f.getProvider(e))throw new j(C,"No Solana provider available.");let a=await o.f.sendTransaction({chainNamespace:f.f.CHAIN.SOLANA,to:t.recipient,value:i,tokenMint:t.tokenMint});if(!a)throw new j(C,"Transaction failed.");return a}catch(e){if(e instanceof j)throw e;throw new j(C,`Solana payment failed: ${e}`)}}async function G({sourceToken:e,toToken:t,amount:i,recipient:a}){let n=o.f.parseUnits(i,e.metadata.decimals),s=o.f.parseUnits(i,t.metadata.decimals);return Promise.resolve({type:em,origin:{amount:n?.toString()??"0",currency:e},destination:{amount:s?.toString()??"0",currency:t},fees:[{id:"service",label:"Service Fee",amount:"0",currency:t}],steps:[{requestId:em,type:"deposit",deposit:{amount:n?.toString()??"0",currency:e.asset,receiver:a}}],timeInSeconds:6})}function H(e){if(!e)return null;let t=e.steps[0];return t&&t.type===eh?t:null}function V(e,t=0){if(!e)return[];let i=e.steps.filter(e=>e.type===ef),a=i.filter((e,i)=>i+1>t);return i.length>0&&i.length<3?a:[]}let Y=new L.f({baseUrl:y.f.getApiUrl(),clientId:null});class X extends Error{}function Z(){let{projectId:e,sdkType:t,sdkVersion:i}=F.f.state;return{projectId:e,st:t||"appkit",sv:i||"html-wagmi-4.2.2"}}async function J(e,t){let i,a=(i=F.f.getSnapshot().projectId,`https://rpc.walletconnect.org/v1/json-rpc?projectId=${i}`),{sdkType:n,sdkVersion:s,projectId:r}=F.f.getSnapshot(),o={jsonrpc:"2.0",id:1,method:e,params:{...t||{},st:n,sv:s,projectId:r}},c=await fetch(a,{method:"POST",body:JSON.stringify(o),headers:{"Content-Type":"application/json"}}),l=await c.json();if(l.error)throw new X(l.error.message);return l}async function ee(e){return(await J("reown_getExchanges",e)).result}async function et(e){return(await J("reown_getExchangePayUrl",e)).result}async function ei(e){return(await J("reown_getExchangeBuyStatus",e)).result}async function ea(e){let t=g.f.bigNumber(e.amount).times(10**e.toToken.metadata.decimals).toString(),{chainId:i,chainNamespace:a}=w.f.parseCaipNetworkId(e.sourceToken.network),{chainId:n,chainNamespace:s}=w.f.parseCaipNetworkId(e.toToken.network),r="native"===e.sourceToken.asset?(0,D.Z)(a):e.sourceToken.asset,o="native"===e.toToken.asset?(0,D.Z)(s):e.toToken.asset;return await Y.post({path:"/appkit/v1/transfers/quote",body:{user:e.address,originChainId:i.toString(),originCurrency:r,destinationChainId:n.toString(),destinationCurrency:o,recipient:e.recipient,amount:t},params:Z()})}async function en(e){let t=v.f.isLowerCaseMatch(e.sourceToken.network,e.toToken.network),i=v.f.isLowerCaseMatch(e.sourceToken.asset,e.toToken.asset);return t&&i?G(e):ea(e)}async function es(e){return await Y.get({path:"/appkit/v1/transfers/status",params:{requestId:e.requestId,...Z()}})}async function er(e){return await Y.get({path:`/appkit/v1/transfers/assets/exchanges/${e}`,params:Z()})}let eo=["eip155","solana"],ec={eip155:{native:{assetNamespace:"slip44",assetReference:"60"},defaultTokenNamespace:"erc20"},solana:{native:{assetNamespace:"slip44",assetReference:"501"},defaultTokenNamespace:"token"}},el={56:"714",204:"714"};function eu(e,t){let{chainNamespace:i,chainId:a}=w.f.parseCaipNetworkId(e),n=ec[i];if(!n)throw Error(`Unsupported chain namespace for CAIP-19 formatting: ${i}`);let s=n.native.assetNamespace,r=n.native.assetReference;"native"!==t?(s=n.defaultTokenNamespace,r=t):"eip155"===i&&el[a]&&(r=el[a]);let o=`${i}:${a}`;return`${o}/${s}:${r}`}function ed(e){let t=g.f.bigNumber(e,{safe:!0});return t.lt(.001)?"<0.001":t.round(4).toString()}let ep="unknown",em="direct-transfer",eh="deposit",ef="transaction",eg=(0,m.s)({paymentAsset:{network:"eip155:1",asset:"0x0",metadata:{name:"0x0",symbol:"0x0",decimals:0}},recipient:"0x0",amount:0,isConfigured:!1,error:null,isPaymentInProgress:!1,exchanges:[],isLoading:!1,openInNewTab:!0,redirectUrl:void 0,payWithExchange:void 0,currentPayment:void 0,analyticsSet:!1,paymentId:void 0,choice:"pay",tokenBalances:{[f.f.CHAIN.EVM]:[],[f.f.CHAIN.SOLANA]:[]},isFetchingTokenBalances:!1,selectedPaymentAsset:null,quote:void 0,quoteStatus:"waiting",quoteError:null,isFetchingQuote:!1,selectedExchange:void 0,exchangeUrlForQuote:void 0,requestId:void 0}),ew={state:eg,subscribe:e=>(0,m.i)(eg,()=>e(eg)),subscribeKey:(e,t)=>(0,h.T)(eg,e,t),async handleOpenPay(e){this.resetState(),this.setPaymentConfig(e),this.initializeAnalytics(),function(){let{chainNamespace:e}=w.f.parseCaipNetworkId(ew.state.paymentAsset.network);if(!y.f.isAddress(ew.state.recipient,e))throw new j(U,`Provide valid recipient address for namespace "${e}"`)}(),await this.prepareTokenLogo(),eg.isConfigured=!0,x.f.sendEvent({type:"track",event:"PAY_MODAL_OPEN",properties:{exchanges:eg.exchanges,configuration:{network:eg.paymentAsset.network,asset:eg.paymentAsset.asset,recipient:eg.recipient,amount:eg.amount}}}),await l.f.open({view:"Pay"})},resetState(){eg.paymentAsset={network:"eip155:1",asset:"0x0",metadata:{name:"0x0",symbol:"0x0",decimals:0}},eg.recipient="0x0",eg.amount=0,eg.isConfigured=!1,eg.error=null,eg.isPaymentInProgress=!1,eg.isLoading=!1,eg.currentPayment=void 0,eg.selectedExchange=void 0,eg.exchangeUrlForQuote=void 0,eg.requestId=void 0},resetQuoteState(){eg.quote=void 0,eg.quoteStatus="waiting",eg.quoteError=null,eg.isFetchingQuote=!1,eg.requestId=void 0},setPaymentConfig(e){if(!e.paymentAsset)throw new j(k);try{eg.choice=e.choice??"pay",eg.paymentAsset=e.paymentAsset,eg.recipient=e.recipient,eg.amount=e.amount,eg.openInNewTab=e.openInNewTab??!0,eg.redirectUrl=e.redirectUrl,eg.payWithExchange=e.payWithExchange,eg.error=null}catch(e){throw new j(k,e.message)}},setSelectedPaymentAsset(e){eg.selectedPaymentAsset=e},setSelectedExchange(e){eg.selectedExchange=e},setRequestId(e){eg.requestId=e},setPaymentInProgress(e){eg.isPaymentInProgress=e},getPaymentAsset:()=>eg.paymentAsset,getExchanges:()=>eg.exchanges,async fetchExchanges(){try{eg.isLoading=!0,eg.exchanges=(await ee({page:0})).exchanges.slice(0,2)}catch(e){throw d.f.showError(_.UNABLE_TO_GET_EXCHANGES),new j($)}finally{eg.isLoading=!1}},async getAvailableExchanges(e){try{let t=e?.asset&&e?.network?eu(e.network,e.asset):void 0;return await ee({page:e?.page??0,asset:t,amount:e?.amount?.toString()})}catch(e){throw new j($)}},async getPayUrl(e,t,i=!1){try{let a=Number(t.amount),n=await et({exchangeId:e,asset:eu(t.network,t.asset),amount:a.toString(),recipient:`${t.network}:${t.recipient}`});return x.f.sendEvent({type:"track",event:"PAY_EXCHANGE_SELECTED",properties:{source:"pay",exchange:{id:e},configuration:{network:t.network,asset:t.asset,recipient:t.recipient,amount:a},currentPayment:{type:"exchange",exchangeId:e},headless:i}}),i&&(this.initiatePayment(),x.f.sendEvent({type:"track",event:"PAY_INITIATED",properties:{source:"pay",paymentId:eg.paymentId||ep,configuration:{network:t.network,asset:t.asset,recipient:t.recipient,amount:a},currentPayment:{type:"exchange",exchangeId:e}}})),n}catch(e){if(e instanceof Error&&e.message.includes("is not supported"))throw new j(N);throw Error(e.message)}},async generateExchangeUrlForQuote({exchangeId:e,paymentAsset:t,amount:i,recipient:a}){let n=await et({exchangeId:e,asset:eu(t.network,t.asset),amount:i.toString(),recipient:a});eg.exchangeSessionId=n.sessionId,eg.exchangeUrlForQuote=n.url},async openPayUrl(e,t,i=!1){try{let a=await this.getPayUrl(e.exchangeId,t,i);if(!a)throw new j(T);let n=e.openInNewTab??!0;return y.f.openHref(a.url,n?"_blank":"_self"),a}catch(e){throw e instanceof j?eg.error=e.message:eg.error=_.GENERIC_PAYMENT_ERROR,new j(T)}},async onTransfer({chainNamespace:e,fromAddress:t,toAddress:i,amount:a,paymentAsset:n}){if(eg.currentPayment={type:"wallet",status:"IN_PROGRESS"},!eg.isPaymentInProgress)try{this.initiatePayment();let s=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===n.network);if(!s)throw Error("Target network not found");let o=r.f.state.activeCaipNetwork;switch(!v.f.isLowerCaseMatch(o?.caipNetworkId,s.caipNetworkId)&&await r.f.switchActiveNetwork(s),e){case f.f.CHAIN.EVM:"native"===n.asset&&(eg.currentPayment.result=await z(n,e,{recipient:i,amount:a,fromAddress:t})),n.asset.startsWith("0x")&&(eg.currentPayment.result=await M(n,{recipient:i,amount:a,fromAddress:t})),eg.currentPayment.status="SUCCESS";break;case f.f.CHAIN.SOLANA:eg.currentPayment.result=await K(e,{recipient:i,amount:a,fromAddress:t,tokenMint:"native"===n.asset?void 0:n.asset}),eg.currentPayment.status="SUCCESS";break;default:throw new j(S)}}catch(e){throw e instanceof j?eg.error=e.message:eg.error=_.GENERIC_PAYMENT_ERROR,eg.currentPayment.status="FAILED",d.f.showError(eg.error),e}finally{eg.isPaymentInProgress=!1}},async onSendTransaction(e){try{let{namespace:t,transactionStep:i}=e;ew.initiatePayment();let a=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===eg.paymentAsset?.network);if(!a)throw Error("Target network not found");let n=r.f.state.activeCaipNetwork;if(v.f.isLowerCaseMatch(n?.caipNetworkId,a.caipNetworkId)||await r.f.switchActiveNetwork(a),t===f.f.CHAIN.EVM){let{from:e,to:a,data:n,value:s}=i.transaction;await o.f.sendTransaction({address:e,to:a,data:n,value:BigInt(s),chainNamespace:t})}else if(t===f.f.CHAIN.SOLANA){let{instructions:e}=i.transaction;await o.f.writeSolanaTransaction({instructions:e})}}catch(e){throw e instanceof j?eg.error=e.message:eg.error=_.GENERIC_PAYMENT_ERROR,d.f.showError(eg.error),e}finally{eg.isPaymentInProgress=!1}},getExchangeById:e=>eg.exchanges.find(t=>t.id===e),validatePayConfig(e){let{paymentAsset:t,recipient:i,amount:a}=e;if(!t)throw new j(k);if(!i)throw new j(I);if(!t.asset)throw new j(A);if(null==a||a<=0)throw new j(P)},async handlePayWithExchange(e){try{eg.currentPayment={type:"exchange",exchangeId:e};let{network:t,asset:i}=eg.paymentAsset,a={network:t,asset:i,amount:eg.amount,recipient:eg.recipient},n=await this.getPayUrl(e,a);if(!n)throw new j(E);return eg.currentPayment.sessionId=n.sessionId,eg.currentPayment.status="IN_PROGRESS",eg.currentPayment.exchangeId=e,this.initiatePayment(),{url:n.url,openInNewTab:eg.openInNewTab}}catch(e){return e instanceof j?eg.error=e.message:eg.error=_.GENERIC_PAYMENT_ERROR,eg.isPaymentInProgress=!1,d.f.showError(eg.error),null}},async getBuyStatus(e,t){try{let i=await ei({sessionId:t,exchangeId:e});return("SUCCESS"===i.status||"FAILED"===i.status)&&x.f.sendEvent({type:"track",event:"SUCCESS"===i.status?"PAY_SUCCESS":"PAY_ERROR",properties:{message:"FAILED"===i.status?y.f.parseError(eg.error):void 0,source:"pay",paymentId:eg.paymentId||ep,configuration:{network:eg.paymentAsset.network,asset:eg.paymentAsset.asset,recipient:eg.recipient,amount:eg.amount},currentPayment:{type:"exchange",exchangeId:eg.currentPayment?.exchangeId,sessionId:eg.currentPayment?.sessionId,result:i.txHash}}}),i}catch(e){throw new j(q)}},async fetchTokensFromEOA({caipAddress:e,caipNetwork:t,namespace:i}){if(!e)return[];let{address:a}=w.f.parseCaipAddress(e),n=t;return i===f.f.CHAIN.EVM&&(n=void 0),await b.f.getMyTokensWithBalance({address:a,caipNetwork:n})},async fetchTokensFromExchange(){if(!eg.selectedExchange)return[];let e=Object.values((await er(eg.selectedExchange.id)).assets).flat();return await Promise.all(e.map(async e=>{let t={chainId:e.network,address:`${e.network}:${e.asset}`,symbol:e.metadata.symbol,name:e.metadata.name,iconUrl:e.metadata.logoURI||"",price:0,quantity:{numeric:"0",decimals:e.metadata.decimals.toString()}},{chainNamespace:i}=w.f.parseCaipNetworkId(t.chainId),a=t.address;if(y.f.isCaipAddress(a)){let{address:e}=w.f.parseCaipAddress(a);a=e}return t.iconUrl=await s.f.getImageByToken(a??"",i).catch(()=>void 0)??"",t}))},async fetchTokens({caipAddress:e,caipNetwork:t,namespace:i}){try{eg.isFetchingTokenBalances=!0;let a=eg.selectedExchange?this.fetchTokensFromExchange():this.fetchTokensFromEOA({caipAddress:e,caipNetwork:t,namespace:i}),n=await a;eg.tokenBalances={...eg.tokenBalances,[i]:n}}catch(t){let e=t instanceof Error?t.message:"Unable to get token balances";d.f.showError(e)}finally{eg.isFetchingTokenBalances=!1}},async fetchQuote({amount:e,address:t,sourceToken:i,toToken:a,recipient:n}){try{ew.resetQuoteState(),eg.isFetchingQuote=!0;let s=await en({amount:e,address:eg.selectedExchange?void 0:t,sourceToken:i,toToken:a,recipient:n});if(eg.selectedExchange){let e=H(s);if(e){let t=`${i.network}:${e.deposit.receiver}`,a=g.f.formatNumber(e.deposit.amount,{decimals:i.metadata.decimals??0,round:8});await ew.generateExchangeUrlForQuote({exchangeId:eg.selectedExchange.id,paymentAsset:i,amount:a.toString(),recipient:t})}}eg.quote=s}catch(t){let e=_.UNABLE_TO_GET_QUOTE;if(t instanceof Error&&t.cause&&t.cause instanceof Response)try{let i=await t.cause.json();i.error&&"string"==typeof i.error&&(e=i.error)}catch{}throw eg.quoteError=e,d.f.showError(e),new j(R)}finally{eg.isFetchingQuote=!1}},async fetchQuoteStatus({requestId:e}){try{if(e===em){let e=eg.selectedExchange,t=eg.exchangeSessionId;if(e&&t){switch((await this.getBuyStatus(e.id,t)).status){case"IN_PROGRESS":case"UNKNOWN":default:eg.quoteStatus="waiting";break;case"SUCCESS":eg.quoteStatus="success",eg.isPaymentInProgress=!1;break;case"FAILED":eg.quoteStatus="failure",eg.isPaymentInProgress=!1}return}eg.quoteStatus="success";return}let{status:t}=await es({requestId:e});eg.quoteStatus=t}catch{throw eg.quoteStatus="failure",new j(O)}},initiatePayment(){eg.isPaymentInProgress=!0,eg.paymentId=crypto.randomUUID()},initializeAnalytics(){eg.analyticsSet||(eg.analyticsSet=!0,this.subscribeKey("isPaymentInProgress",e=>{if(eg.currentPayment?.status&&"UNKNOWN"!==eg.currentPayment.status){let e={IN_PROGRESS:"PAY_INITIATED",SUCCESS:"PAY_SUCCESS",FAILED:"PAY_ERROR"}[eg.currentPayment.status];x.f.sendEvent({type:"track",event:e,properties:{message:"FAILED"===eg.currentPayment.status?y.f.parseError(eg.error):void 0,source:"pay",paymentId:eg.paymentId||ep,configuration:{network:eg.paymentAsset.network,asset:eg.paymentAsset.asset,recipient:eg.recipient,amount:eg.amount},currentPayment:{type:eg.currentPayment.type,exchangeId:eg.currentPayment.exchangeId,sessionId:eg.currentPayment.sessionId,result:eg.currentPayment.result}}})}}))},async prepareTokenLogo(){if(!eg.paymentAsset.metadata.logoURI)try{let{chainNamespace:e}=w.f.parseCaipNetworkId(eg.paymentAsset.network),t=await s.f.getImageByToken(eg.paymentAsset.asset,e);eg.paymentAsset.metadata.logoURI=t}catch{}}};var ey=e.i(50139);let ex=ey.m`
  wui-separator {
    margin: var(--apkt-spacing-3) calc(var(--apkt-spacing-3) * -1) var(--apkt-spacing-2)
      calc(var(--apkt-spacing-3) * -1);
    width: calc(100% + var(--apkt-spacing-3) * 2);
  }

  .token-display {
    padding: var(--apkt-spacing-3) var(--apkt-spacing-3);
    border-radius: var(--apkt-borderRadius-5);
    background-color: var(--apkt-tokens-theme-backgroundPrimary);
    margin-top: var(--apkt-spacing-3);
    margin-bottom: var(--apkt-spacing-3);
  }

  .token-display wui-text {
    text-transform: none;
  }

  wui-loading-spinner {
    padding: var(--apkt-spacing-2);
  }

  .left-image-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .token-image {
    border-radius: ${({borderRadius:e})=>e.round};
    width: 40px;
    height: 40px;
  }

  .chain-image {
    position: absolute;
    width: 20px;
    height: 20px;
    bottom: -3px;
    right: -5px;
    border-radius: ${({borderRadius:e})=>e.round};
    border: 2px solid ${({tokens:e})=>e.theme.backgroundPrimary};
  }

  .payment-methods-container {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-top-right-radius: ${({borderRadius:e})=>e[8]};
    border-top-left-radius: ${({borderRadius:e})=>e[8]};
  }
`;var eb=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r};let ev=class extends t.f{constructor(){super(),this.unsubscribe=[],this.amount=ew.state.amount,this.namespace=void 0,this.paymentAsset=ew.state.paymentAsset,this.activeConnectorIds=c.f.state.activeConnectorIds,this.caipAddress=void 0,this.exchanges=ew.state.exchanges,this.isLoading=ew.state.isLoading,this.initializeNamespace(),this.unsubscribe.push(ew.subscribeKey("amount",e=>this.amount=e)),this.unsubscribe.push(c.f.subscribeKey("activeConnectorIds",e=>this.activeConnectorIds=e)),this.unsubscribe.push(ew.subscribeKey("exchanges",e=>this.exchanges=e)),this.unsubscribe.push(ew.subscribeKey("isLoading",e=>this.isLoading=e)),ew.fetchExchanges(),ew.setSelectedExchange(void 0)}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex flexDirection="column">
        ${this.paymentDetailsTemplate()} ${this.paymentMethodsTemplate()}
      </wui-flex>
    `}paymentMethodsTemplate(){return i.c`
      <wui-flex flexDirection="column" padding="3" gap="2" class="payment-methods-container">
        ${this.payWithWalletTemplate()} ${this.templateSeparator()}
        ${this.templateExchangeOptions()}
      </wui-flex>
    `}initializeNamespace(){let e=r.f.state.activeChain;this.namespace=e,this.caipAddress=r.f.getAccountData(e)?.caipAddress,this.unsubscribe.push(r.f.subscribeChainProp("accountState",e=>{this.caipAddress=e?.caipAddress},e))}paymentDetailsTemplate(){let e=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===this.paymentAsset.network);return i.c`
      <wui-flex
        alignItems="center"
        justifyContent="space-between"
        .padding=${["6","8","6","8"]}
        gap="2"
      >
        <wui-flex alignItems="center" gap="1">
          <wui-text variant="h1-regular" color="primary">
            ${ed(this.amount||"0")}
          </wui-text>

          <wui-flex flexDirection="column">
            <wui-text variant="h6-regular" color="secondary">
              ${this.paymentAsset.metadata.symbol||"Unknown"}
            </wui-text>
            <wui-text variant="md-medium" color="secondary"
              >on ${e?.name||"Unknown"}</wui-text
            >
          </wui-flex>
        </wui-flex>

        <wui-flex class="left-image-container">
          <wui-image
            src=${(0,n.f)(this.paymentAsset.metadata.logoURI)}
            class="token-image"
          ></wui-image>
          <wui-image
            src=${(0,n.f)(s.f.getNetworkImage(e))}
            class="chain-image"
          ></wui-image>
        </wui-flex>
      </wui-flex>
    `}payWithWalletTemplate(){return!function(e){let{chainNamespace:t}=w.f.parseCaipNetworkId(e);return eo.includes(t)}(this.paymentAsset.network)?i.c``:this.caipAddress?this.connectedWalletTemplate():this.disconnectedWalletTemplate()}connectedWalletTemplate(){let{name:e,image:t}=this.getWalletProperties({namespace:this.namespace});return i.c`
      <wui-flex flexDirection="column" gap="3">
        <wui-list-item
          type="secondary"
          boxColor="foregroundSecondary"
          @click=${this.onWalletPayment}
          .boxed=${!1}
          ?chevron=${!0}
          ?fullSize=${!1}
          ?rounded=${!0}
          data-testid="wallet-payment-option"
          imageSrc=${(0,n.f)(t)}
          imageSize="3xl"
        >
          <wui-text variant="lg-regular" color="primary">Pay with ${e}</wui-text>
        </wui-list-item>

        <wui-list-item
          type="secondary"
          icon="power"
          iconColor="error"
          @click=${this.onDisconnect}
          data-testid="disconnect-button"
          ?chevron=${!1}
          boxColor="foregroundSecondary"
        >
          <wui-text variant="lg-regular" color="secondary">Disconnect</wui-text>
        </wui-list-item>
      </wui-flex>
    `}disconnectedWalletTemplate(){return i.c`<wui-list-item
      type="secondary"
      boxColor="foregroundSecondary"
      variant="icon"
      iconColor="default"
      iconVariant="overlay"
      icon="wallet"
      @click=${this.onWalletPayment}
      ?chevron=${!0}
      data-testid="wallet-payment-option"
    >
      <wui-text variant="lg-regular" color="primary">Pay with wallet</wui-text>
    </wui-list-item>`}templateExchangeOptions(){if(this.isLoading)return i.c`<wui-flex justifyContent="center" alignItems="center">
        <wui-loading-spinner size="md"></wui-loading-spinner>
      </wui-flex>`;let e=this.exchanges.filter(e=>{var t;let i;return(t=this.paymentAsset,(i=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===t.network))&&i.testnet)?e.id===B:e.id!==B});return 0===e.length?i.c`<wui-flex justifyContent="center" alignItems="center">
        <wui-text variant="md-medium" color="primary">No exchanges available</wui-text>
      </wui-flex>`:e.map(e=>i.c`
        <wui-list-item
          type="secondary"
          boxColor="foregroundSecondary"
          @click=${()=>this.onExchangePayment(e)}
          data-testid="exchange-option-${e.id}"
          ?chevron=${!0}
          imageSrc=${(0,n.f)(e.imageUrl)}
        >
          <wui-text flexGrow="1" variant="lg-regular" color="primary">
            Pay with ${e.name}
          </wui-text>
        </wui-list-item>
      `)}templateSeparator(){return i.c`<wui-separator text="or" bgColor="secondary"></wui-separator>`}async onWalletPayment(){if(!this.namespace)throw Error("Namespace not found");this.caipAddress?u.f.push("PayQuote"):(await c.f.connect(),await l.f.open({view:"PayQuote"}))}onExchangePayment(e){ew.setSelectedExchange(e),u.f.push("PayQuote")}async onDisconnect(){try{await o.f.disconnect(),await l.f.open({view:"Pay"})}catch{console.error("Failed to disconnect"),d.f.showError("Failed to disconnect")}}getWalletProperties({namespace:e}){if(!e)return{name:void 0,image:void 0};let t=this.activeConnectorIds[e];if(!t)return{name:void 0,image:void 0};let i=c.f.getConnector({id:t,namespace:e});if(!i)return{name:void 0,image:void 0};let a=s.f.getConnectorImage(i);return{name:i.name,image:a}}};ev.styles=ex,eb([(0,a.f)()],ev.prototype,"amount",void 0),eb([(0,a.f)()],ev.prototype,"namespace",void 0),eb([(0,a.f)()],ev.prototype,"paymentAsset",void 0),eb([(0,a.f)()],ev.prototype,"activeConnectorIds",void 0),eb([(0,a.f)()],ev.prototype,"caipAddress",void 0),eb([(0,a.f)()],ev.prototype,"exchanges",void 0),eb([(0,a.f)()],ev.prototype,"isLoading",void 0),ev=eb([(0,p.f)("w3m-pay-view")],ev),e.s(["W3mPayView",0,ev],17287);var ek=t;e.i(52283);var eI=e.i(36441),eA=e.i(48486);e.i(69163);let eP=[{id:"received",title:"Receiving funds",icon:"dollar"},{id:"processing",title:"Swapping asset",icon:"recycleHorizontal"},{id:"sending",title:"Sending asset to the recipient address",icon:"send"}],eE=["success","submitted","failure","timeout","refund"],eS=ey.m`
  :host {
    display: block;
    height: 100%;
    width: 100%;
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e.round};
  }

  .token-badge-container {
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: ${({borderRadius:e})=>e[4]};
    z-index: 3;
    min-width: 105px;
  }

  .token-badge-container.loading {
    background-color: ${({tokens:e})=>e.theme.backgroundPrimary};
    border: 3px solid ${({tokens:e})=>e.theme.backgroundPrimary};
  }

  .token-badge-container.success {
    background-color: ${({tokens:e})=>e.theme.backgroundPrimary};
    border: 3px solid ${({tokens:e})=>e.theme.backgroundPrimary};
  }

  .token-image-container {
    position: relative;
  }

  .token-image {
    border-radius: ${({borderRadius:e})=>e.round};
    width: 64px;
    height: 64px;
  }

  .token-image.success {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  .token-image.error {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  .token-image.loading {
    background: ${({colors:e})=>e.accent010};
  }

  .token-image wui-icon {
    width: 32px;
    height: 32px;
  }

  .token-badge {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border: 1px solid ${({tokens:e})=>e.theme.foregroundSecondary};
    border-radius: ${({borderRadius:e})=>e[4]};
  }

  .token-badge wui-text {
    white-space: nowrap;
  }

  .payment-lifecycle-container {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-top-right-radius: ${({borderRadius:e})=>e[6]};
    border-top-left-radius: ${({borderRadius:e})=>e[6]};
  }

  .payment-step-badge {
    padding: ${({spacing:e})=>e[1]} ${({spacing:e})=>e[2]};
    border-radius: ${({borderRadius:e})=>e[1]};
  }

  .payment-step-badge.loading {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  .payment-step-badge.error {
    background-color: ${({tokens:e})=>e.core.backgroundError};
  }

  .payment-step-badge.success {
    background-color: ${({tokens:e})=>e.core.backgroundSuccess};
  }

  .step-icon-container {
    position: relative;
    height: 40px;
    width: 40px;
    border-radius: ${({borderRadius:e})=>e.round};
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  .step-icon-box {
    position: absolute;
    right: -4px;
    bottom: -1px;
    padding: 2px;
    border-radius: ${({borderRadius:e})=>e.round};
    border: 2px solid ${({tokens:e})=>e.theme.backgroundPrimary};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  .step-icon-box.success {
    background-color: ${({tokens:e})=>e.core.backgroundSuccess};
  }
`;var eC=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r};let e$={received:["pending","success","submitted"],processing:["success","submitted"],sending:["success","submitted"]},eN=class extends ek.f{constructor(){super(),this.unsubscribe=[],this.pollingInterval=null,this.paymentAsset=ew.state.paymentAsset,this.quoteStatus=ew.state.quoteStatus,this.quote=ew.state.quote,this.amount=ew.state.amount,this.namespace=void 0,this.caipAddress=void 0,this.profileName=null,this.activeConnectorIds=c.f.state.activeConnectorIds,this.selectedExchange=ew.state.selectedExchange,this.initializeNamespace(),this.unsubscribe.push(ew.subscribeKey("quoteStatus",e=>this.quoteStatus=e),ew.subscribeKey("quote",e=>this.quote=e),c.f.subscribeKey("activeConnectorIds",e=>this.activeConnectorIds=e),ew.subscribeKey("selectedExchange",e=>this.selectedExchange=e))}connectedCallback(){super.connectedCallback(),this.startPolling()}disconnectedCallback(){super.disconnectedCallback(),this.stopPolling(),this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex flexDirection="column" .padding=${["3","0","0","0"]} gap="2">
        ${this.tokenTemplate()} ${this.paymentTemplate()} ${this.paymentLifecycleTemplate()}
      </wui-flex>
    `}tokenTemplate(){let e=ed(this.amount||"0"),t=this.paymentAsset.metadata.symbol??"Unknown",a=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===this.paymentAsset.network),o="failure"===this.quoteStatus||"timeout"===this.quoteStatus||"refund"===this.quoteStatus;return"success"===this.quoteStatus||"submitted"===this.quoteStatus?i.c`<wui-flex alignItems="center" justifyContent="center">
        <wui-flex justifyContent="center" alignItems="center" class="token-image success">
          <wui-icon name="checkmark" color="success" size="inherit"></wui-icon>
        </wui-flex>
      </wui-flex>`:o?i.c`<wui-flex alignItems="center" justifyContent="center">
        <wui-flex justifyContent="center" alignItems="center" class="token-image error">
          <wui-icon name="close" color="error" size="inherit"></wui-icon>
        </wui-flex>
      </wui-flex>`:i.c`
      <wui-flex alignItems="center" justifyContent="center">
        <wui-flex class="token-image-container">
          <wui-pulse size="125px" rings="3" duration="4" opacity="0.5" variant="accent-primary">
            <wui-flex justifyContent="center" alignItems="center" class="token-image loading">
              <wui-icon name="paperPlaneTitle" color="accent-primary" size="inherit"></wui-icon>
            </wui-flex>
          </wui-pulse>

          <wui-flex
            justifyContent="center"
            alignItems="center"
            class="token-badge-container loading"
          >
            <wui-flex
              alignItems="center"
              justifyContent="center"
              gap="01"
              padding="1"
              class="token-badge"
            >
              <wui-image
                src=${(0,n.f)(s.f.getNetworkImage(a))}
                class="chain-image"
                size="mdl"
              ></wui-image>

              <wui-text variant="lg-regular" color="primary">${e} ${t}</wui-text>
            </wui-flex>
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}paymentTemplate(){return i.c`
      <wui-flex flexDirection="column" gap="2" .padding=${["0","6","0","6"]}>
        ${this.renderPayment()}
        <wui-separator></wui-separator>
        ${this.renderWallet()}
      </wui-flex>
    `}paymentLifecycleTemplate(){let e=this.getStepsWithStatus();return i.c`
      <wui-flex flexDirection="column" padding="4" gap="2" class="payment-lifecycle-container">
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">PAYMENT CYCLE</wui-text>

          ${this.renderPaymentCycleBadge()}
        </wui-flex>

        <wui-flex flexDirection="column" gap="5" .padding=${["2","0","2","0"]}>
          ${e.map(e=>this.renderStep(e))}
        </wui-flex>
      </wui-flex>
    `}renderPaymentCycleBadge(){let e="failure"===this.quoteStatus||"timeout"===this.quoteStatus||"refund"===this.quoteStatus,t="success"===this.quoteStatus||"submitted"===this.quoteStatus;if(e)return i.c`
        <wui-flex
          justifyContent="center"
          alignItems="center"
          class="payment-step-badge error"
          gap="1"
        >
          <wui-icon name="close" color="error" size="xs"></wui-icon>
          <wui-text variant="sm-regular" color="error">Failed</wui-text>
        </wui-flex>
      `;if(t)return i.c`
        <wui-flex
          justifyContent="center"
          alignItems="center"
          class="payment-step-badge success"
          gap="1"
        >
          <wui-icon name="checkmark" color="success" size="xs"></wui-icon>
          <wui-text variant="sm-regular" color="success">Completed</wui-text>
        </wui-flex>
      `;let a=this.quote?.timeInSeconds??0;return i.c`
      <wui-flex alignItems="center" justifyContent="space-between" gap="3">
        <wui-flex
          justifyContent="center"
          alignItems="center"
          class="payment-step-badge loading"
          gap="1"
        >
          <wui-icon name="clock" color="default" size="xs"></wui-icon>
          <wui-text variant="sm-regular" color="primary">Est. ${a} sec</wui-text>
        </wui-flex>

        <wui-icon name="chevronBottom" color="default" size="xxs"></wui-icon>
      </wui-flex>
    `}renderPayment(){let e=r.f.getAllRequestedCaipNetworks().find(e=>{let t=this.quote?.origin.currency.network;if(!t)return!1;let{chainId:i}=w.f.parseCaipNetworkId(t);return v.f.isLowerCaseMatch(e.id.toString(),i.toString())}),t=ed(g.f.formatNumber(this.quote?.origin.amount||"0",{decimals:this.quote?.origin.currency.metadata.decimals??0}).toString()),a=this.quote?.origin.currency.metadata.symbol??"Unknown";return i.c`
      <wui-flex
        alignItems="flex-start"
        justifyContent="space-between"
        .padding=${["3","0","3","0"]}
      >
        <wui-text variant="lg-regular" color="secondary">Payment Method</wui-text>

        <wui-flex flexDirection="column" alignItems="flex-end" gap="1">
          <wui-flex alignItems="center" gap="01">
            <wui-text variant="lg-regular" color="primary">${t}</wui-text>
            <wui-text variant="lg-regular" color="secondary">${a}</wui-text>
          </wui-flex>

          <wui-flex alignItems="center" gap="1">
            <wui-text variant="md-regular" color="secondary">on</wui-text>
            <wui-image
              src=${(0,n.f)(s.f.getNetworkImage(e))}
              size="xs"
            ></wui-image>
            <wui-text variant="md-regular" color="secondary">${e?.name}</wui-text>
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}renderWallet(){return i.c`
      <wui-flex
        alignItems="flex-start"
        justifyContent="space-between"
        .padding=${["3","0","3","0"]}
      >
        <wui-text variant="lg-regular" color="secondary"
          >${this.selectedExchange?"Exchange":"Wallet"}</wui-text
        >

        ${this.renderWalletText()}
      </wui-flex>
    `}renderWalletText(){let{image:e}=this.getWalletProperties({namespace:this.namespace}),{address:t}=this.caipAddress?w.f.parseCaipAddress(this.caipAddress):{},a=this.selectedExchange?.name;return this.selectedExchange?i.c`
        <wui-flex alignItems="center" justifyContent="flex-end" gap="1">
          <wui-text variant="lg-regular" color="primary">${a}</wui-text>
          <wui-image src=${(0,n.f)(this.selectedExchange.imageUrl)} size="mdl"></wui-image>
        </wui-flex>
      `:i.c`
      <wui-flex alignItems="center" justifyContent="flex-end" gap="1">
        <wui-text variant="lg-regular" color="primary">
          ${eA.f.getTruncateString({string:this.profileName||t||a||"",charsStart:this.profileName?16:4,charsEnd:6*!this.profileName,truncate:this.profileName?"end":"middle"})}
        </wui-text>

        <wui-image src=${(0,n.f)(e)} size="mdl"></wui-image>
      </wui-flex>
    `}getStepsWithStatus(){return"failure"===this.quoteStatus||"timeout"===this.quoteStatus||"refund"===this.quoteStatus?eP.map(e=>({...e,status:"failed"})):eP.map(e=>{let t=(e$[e.id]??[]).includes(this.quoteStatus)?"completed":"pending";return{...e,status:t}})}renderStep({title:e,icon:t,status:a}){return i.c`
      <wui-flex alignItems="center" gap="3">
        <wui-flex justifyContent="center" alignItems="center" class="step-icon-container">
          <wui-icon name=${t} color="default" size="mdl"></wui-icon>

          <wui-flex alignItems="center" justifyContent="center" class=${(0,eI.f)({"step-icon-box":!0,success:"completed"===a})}>
            ${this.renderStatusIndicator(a)}
          </wui-flex>
        </wui-flex>

        <wui-text variant="md-regular" color="primary">${e}</wui-text>
      </wui-flex>
    `}renderStatusIndicator(e){return"completed"===e?i.c`<wui-icon size="sm" color="success" name="checkmark"></wui-icon>`:"failed"===e?i.c`<wui-icon size="sm" color="error" name="close"></wui-icon>`:"pending"===e?i.c`<wui-loading-spinner color="accent-primary" size="sm"></wui-loading-spinner>`:null}startPolling(){this.pollingInterval||(this.fetchQuoteStatus(),this.pollingInterval=setInterval(()=>{this.fetchQuoteStatus()},3e3))}stopPolling(){this.pollingInterval&&(clearInterval(this.pollingInterval),this.pollingInterval=null)}async fetchQuoteStatus(){let e=ew.state.requestId;if(!e||eE.includes(this.quoteStatus))this.stopPolling();else try{await ew.fetchQuoteStatus({requestId:e}),eE.includes(this.quoteStatus)&&this.stopPolling()}catch{this.stopPolling()}}initializeNamespace(){let e=r.f.state.activeChain;this.namespace=e,this.caipAddress=r.f.getAccountData(e)?.caipAddress,this.profileName=r.f.getAccountData(e)?.profileName??null,this.unsubscribe.push(r.f.subscribeChainProp("accountState",e=>{this.caipAddress=e?.caipAddress,this.profileName=e?.profileName??null},e))}getWalletProperties({namespace:e}){if(!e)return{name:void 0,image:void 0};let t=this.activeConnectorIds[e];if(!t)return{name:void 0,image:void 0};let i=c.f.getConnector({id:t,namespace:e});if(!i)return{name:void 0,image:void 0};let a=s.f.getConnectorImage(i);return{name:i.name,image:a}}};eN.styles=eS,eC([(0,a.f)()],eN.prototype,"paymentAsset",void 0),eC([(0,a.f)()],eN.prototype,"quoteStatus",void 0),eC([(0,a.f)()],eN.prototype,"quote",void 0),eC([(0,a.f)()],eN.prototype,"amount",void 0),eC([(0,a.f)()],eN.prototype,"namespace",void 0),eC([(0,a.f)()],eN.prototype,"caipAddress",void 0),eC([(0,a.f)()],eN.prototype,"profileName",void 0),eC([(0,a.f)()],eN.prototype,"activeConnectorIds",void 0),eC([(0,a.f)()],eN.prototype,"selectedExchange",void 0),eN=eC([(0,p.f)("w3m-pay-loading-view")],eN),e.s(["W3mPayLoadingView",0,eN],67750);var eT=t;e.i(37854);var eq=t;e.i(77905);var eR=e.i(40697);let eO=eR.m`
  :host {
    display: block;
  }
`,eU=class extends eq.f{render(){return i.c`
      <wui-flex flexDirection="column" gap="4">
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Pay</wui-text>
          <wui-shimmer width="60px" height="16px" borderRadius="4xs" variant="light"></wui-shimmer>
        </wui-flex>

        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Network Fee</wui-text>

          <wui-flex flexDirection="column" alignItems="flex-end" gap="2">
            <wui-shimmer
              width="75px"
              height="16px"
              borderRadius="4xs"
              variant="light"
            ></wui-shimmer>

            <wui-flex alignItems="center" gap="01">
              <wui-shimmer width="14px" height="14px" rounded variant="light"></wui-shimmer>
              <wui-shimmer
                width="49px"
                height="14px"
                borderRadius="4xs"
                variant="light"
              ></wui-shimmer>
            </wui-flex>
          </wui-flex>
        </wui-flex>

        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Service Fee</wui-text>
          <wui-shimmer width="75px" height="16px" borderRadius="4xs" variant="light"></wui-shimmer>
        </wui-flex>
      </wui-flex>
    `}};eU.styles=[eO],eU=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r}([(0,p.f)("w3m-pay-fees-skeleton")],eU);var e_=t;let ej=ey.m`
  :host {
    display: block;
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e.round};
  }
`;var eL=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r};let eF=class extends e_.f{constructor(){super(),this.unsubscribe=[],this.quote=ew.state.quote,this.unsubscribe.push(ew.subscribeKey("quote",e=>this.quote=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=g.f.formatNumber(this.quote?.origin.amount||"0",{decimals:this.quote?.origin.currency.metadata.decimals??0,round:6}).toString();return i.c`
      <wui-flex flexDirection="column" gap="4">
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">Pay</wui-text>
          <wui-text variant="md-regular" color="primary">
            ${e} ${this.quote?.origin.currency.metadata.symbol||"Unknown"}
          </wui-text>
        </wui-flex>

        ${this.quote&&this.quote.fees.length>0?this.quote.fees.map(e=>this.renderFee(e)):null}
      </wui-flex>
    `}renderFee(e){let t="network"===e.id,a=g.f.formatNumber(e.amount||"0",{decimals:e.currency.metadata.decimals??0,round:6}).toString();if(t){let t=r.f.getAllRequestedCaipNetworks().find(t=>v.f.isLowerCaseMatch(t.caipNetworkId,e.currency.network));return i.c`
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="md-regular" color="secondary">${e.label}</wui-text>

          <wui-flex flexDirection="column" alignItems="flex-end" gap="2">
            <wui-text variant="md-regular" color="primary">
              ${a} ${e.currency.metadata.symbol||"Unknown"}
            </wui-text>

            <wui-flex alignItems="center" gap="01">
              <wui-image
                src=${(0,n.f)(s.f.getNetworkImage(t))}
                size="xs"
              ></wui-image>
              <wui-text variant="sm-regular" color="secondary">
                ${t?.name||"Unknown"}
              </wui-text>
            </wui-flex>
          </wui-flex>
        </wui-flex>
      `}return i.c`
      <wui-flex alignItems="center" justifyContent="space-between">
        <wui-text variant="md-regular" color="secondary">${e.label}</wui-text>
        <wui-text variant="md-regular" color="primary">
          ${a} ${e.currency.metadata.symbol||"Unknown"}
        </wui-text>
      </wui-flex>
    `}};eF.styles=[ej],eL([(0,a.f)()],eF.prototype,"quote",void 0),eF=eL([(0,p.f)("w3m-pay-fees")],eF);var eD=t,eB=e.i(72072);let eQ=ey.m`
  :host {
    display: block;
    width: 100%;
  }

  .disabled-container {
    padding: ${({spacing:e})=>e[2]};
    min-height: 168px;
  }

  wui-icon {
    width: ${({spacing:e})=>e[8]};
    height: ${({spacing:e})=>e[8]};
  }

  wui-flex > wui-text {
    max-width: 273px;
  }
`;var eW=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r};let ez=class extends eD.f{constructor(){super(),this.unsubscribe=[],this.selectedExchange=ew.state.selectedExchange,this.unsubscribe.push(ew.subscribeKey("selectedExchange",e=>this.selectedExchange=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=!!this.selectedExchange;return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        gap="3"
        class="disabled-container"
      >
        <wui-icon name="coins" color="default" size="inherit"></wui-icon>

        <wui-text variant="md-regular" color="primary" align="center">
          You don't have enough funds to complete this transaction
        </wui-text>

        ${e?null:i.c`<wui-button
              size="md"
              variant="neutral-secondary"
              @click=${this.dispatchConnectOtherWalletEvent.bind(this)}
              >Connect other wallet</wui-button
            >`}
      </wui-flex>
    `}dispatchConnectOtherWalletEvent(){this.dispatchEvent(new CustomEvent("connectOtherWallet",{detail:!0,bubbles:!0,composed:!0}))}};ez.styles=[eQ],eW([(0,eB.f)({type:Array})],ez.prototype,"selectedExchange",void 0),ez=eW([(0,p.f)("w3m-pay-options-empty")],ez);var eM=t;let eK=ey.m`
  :host {
    display: block;
    width: 100%;
  }

  .pay-options-container {
    max-height: 196px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  .pay-options-container::-webkit-scrollbar {
    display: none;
  }

  .pay-option-container {
    border-radius: ${({borderRadius:e})=>e[4]};
    padding: ${({spacing:e})=>e[3]};
    min-height: 60px;
  }

  .token-images-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .chain-image {
    position: absolute;
    bottom: -3px;
    right: -5px;
    border: 2px solid ${({tokens:e})=>e.theme.foregroundSecondary};
  }
`,eG=class extends eM.f{render(){return i.c`
      <wui-flex flexDirection="column" gap="2" class="pay-options-container">
        ${this.renderOptionEntry()} ${this.renderOptionEntry()} ${this.renderOptionEntry()}
      </wui-flex>
    `}renderOptionEntry(){return i.c`
      <wui-flex
        alignItems="center"
        justifyContent="space-between"
        gap="2"
        class="pay-option-container"
      >
        <wui-flex alignItems="center" gap="2">
          <wui-flex class="token-images-container">
            <wui-shimmer
              width="32px"
              height="32px"
              rounded
              variant="light"
              class="token-image"
            ></wui-shimmer>
            <wui-shimmer
              width="16px"
              height="16px"
              rounded
              variant="light"
              class="chain-image"
            ></wui-shimmer>
          </wui-flex>

          <wui-flex flexDirection="column" gap="1">
            <wui-shimmer
              width="74px"
              height="16px"
              borderRadius="4xs"
              variant="light"
            ></wui-shimmer>
            <wui-shimmer
              width="46px"
              height="14px"
              borderRadius="4xs"
              variant="light"
            ></wui-shimmer>
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}};eG.styles=[eK],eG=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r}([(0,p.f)("w3m-pay-options-skeleton")],eG);var eH=t,eV=e.i(87579);let eY=ey.m`
  :host {
    display: block;
    width: 100%;
  }

  .pay-options-container {
    max-height: 196px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    mask-image: var(--options-mask-image);
    -webkit-mask-image: var(--options-mask-image);
  }

  .pay-options-container::-webkit-scrollbar {
    display: none;
  }

  .pay-option-container {
    cursor: pointer;
    border-radius: ${({borderRadius:e})=>e[4]};
    padding: ${({spacing:e})=>e[3]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-1"]};
    will-change: background-color;
  }

  .token-images-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .token-image {
    border-radius: ${({borderRadius:e})=>e.round};
    width: 32px;
    height: 32px;
  }

  .chain-image {
    position: absolute;
    width: 16px;
    height: 16px;
    bottom: -3px;
    right: -5px;
    border-radius: ${({borderRadius:e})=>e.round};
    border: 2px solid ${({tokens:e})=>e.theme.backgroundPrimary};
  }

  @media (hover: hover) and (pointer: fine) {
    .pay-option-container:hover {
      background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    }
  }
`;var eX=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r};let eZ=class extends eH.f{constructor(){super(),this.unsubscribe=[],this.options=[],this.selectedPaymentAsset=null}disconnectedCallback(){this.unsubscribe.forEach(e=>e()),this.resizeObserver?.disconnect();let e=this.shadowRoot?.querySelector(".pay-options-container");e?.removeEventListener("scroll",this.handleOptionsListScroll.bind(this))}firstUpdated(){let e=this.shadowRoot?.querySelector(".pay-options-container");e&&(requestAnimationFrame(this.handleOptionsListScroll.bind(this)),e?.addEventListener("scroll",this.handleOptionsListScroll.bind(this)),this.resizeObserver=new ResizeObserver(()=>{this.handleOptionsListScroll()}),this.resizeObserver?.observe(e),this.handleOptionsListScroll())}render(){return i.c`
      <wui-flex flexDirection="column" gap="2" class="pay-options-container">
        ${this.options.map(e=>this.payOptionTemplate(e))}
      </wui-flex>
    `}payOptionTemplate(e){let{network:t,metadata:a,asset:o,amount:c="0"}=e,l=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===t),u=`${t}:${o}`,d=`${this.selectedPaymentAsset?.network}:${this.selectedPaymentAsset?.asset}`,p=g.f.bigNumber(c,{safe:!0}),m=p.gt(0);return i.c`
      <wui-flex
        alignItems="center"
        justifyContent="space-between"
        gap="2"
        @click=${()=>this.onSelect?.(e)}
        class="pay-option-container"
      >
        <wui-flex alignItems="center" gap="2">
          <wui-flex class="token-images-container">
            <wui-image
              src=${(0,n.f)(a.logoURI)}
              class="token-image"
              size="3xl"
            ></wui-image>
            <wui-image
              src=${(0,n.f)(s.f.getNetworkImage(l))}
              class="chain-image"
              size="md"
            ></wui-image>
          </wui-flex>

          <wui-flex flexDirection="column" gap="1">
            <wui-text variant="lg-regular" color="primary">${a.symbol}</wui-text>
            ${m?i.c`<wui-text variant="sm-regular" color="secondary">
                  ${p.round(6).toString()} ${a.symbol}
                </wui-text>`:null}
          </wui-flex>
        </wui-flex>

        ${u===d?i.c`<wui-icon name="checkmark" size="md" color="success"></wui-icon>`:null}
      </wui-flex>
    `}handleOptionsListScroll(){let e=this.shadowRoot?.querySelector(".pay-options-container");e&&(e.scrollHeight>300?(e.style.setProperty("--options-mask-image",`linear-gradient(
          to bottom,
          rgba(0, 0, 0, calc(1 - var(--options-scroll--top-opacity))) 0px,
          rgba(200, 200, 200, calc(1 - var(--options-scroll--top-opacity))) 1px,
          black 50px,
          black calc(100% - 50px),
          rgba(155, 155, 155, calc(1 - var(--options-scroll--bottom-opacity))) calc(100% - 1px),
          rgba(0, 0, 0, calc(1 - var(--options-scroll--bottom-opacity))) 100%
        )`),e.style.setProperty("--options-scroll--top-opacity",eV.f.interpolate([0,50],[0,1],e.scrollTop).toString()),e.style.setProperty("--options-scroll--bottom-opacity",eV.f.interpolate([0,50],[0,1],e.scrollHeight-e.scrollTop-e.offsetHeight).toString())):(e.style.setProperty("--options-mask-image","none"),e.style.setProperty("--options-scroll--top-opacity","0"),e.style.setProperty("--options-scroll--bottom-opacity","0")))}};eZ.styles=[eY],eX([(0,eB.f)({type:Array})],eZ.prototype,"options",void 0),eX([(0,eB.f)()],eZ.prototype,"selectedPaymentAsset",void 0),eX([(0,eB.f)()],eZ.prototype,"onSelect",void 0),eZ=eX([(0,p.f)("w3m-pay-options")],eZ);let eJ=ey.m`
  .payment-methods-container {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-top-right-radius: ${({borderRadius:e})=>e[5]};
    border-top-left-radius: ${({borderRadius:e})=>e[5]};
  }

  .pay-options-container {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    border-radius: ${({borderRadius:e})=>e[5]};
    padding: ${({spacing:e})=>e[1]};
  }

  w3m-tooltip-trigger {
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: fit-content;
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e.round};
  }

  w3m-pay-options.disabled {
    opacity: 0.5;
    pointer-events: none;
  }
`;var e0=function(e,t,i,a){var n,s=arguments.length,r=s<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(r=(s<3?n(r):s>3?n(t,i,r):n(t,i))||r);return s>3&&r&&Object.defineProperty(t,i,r),r};let e1={eip155:{icon:"ethereum",label:"EVM"},solana:{icon:"solana",label:"Solana"},bip122:{icon:"bitcoin",label:"Bitcoin"},ton:{icon:"ton",label:"Ton"}},e3=class extends eT.f{constructor(){super(),this.unsubscribe=[],this.profileName=null,this.paymentAsset=ew.state.paymentAsset,this.namespace=void 0,this.caipAddress=void 0,this.amount=ew.state.amount,this.recipient=ew.state.recipient,this.activeConnectorIds=c.f.state.activeConnectorIds,this.selectedPaymentAsset=ew.state.selectedPaymentAsset,this.selectedExchange=ew.state.selectedExchange,this.isFetchingQuote=ew.state.isFetchingQuote,this.quoteError=ew.state.quoteError,this.quote=ew.state.quote,this.isFetchingTokenBalances=ew.state.isFetchingTokenBalances,this.tokenBalances=ew.state.tokenBalances,this.isPaymentInProgress=ew.state.isPaymentInProgress,this.exchangeUrlForQuote=ew.state.exchangeUrlForQuote,this.completedTransactionsCount=0,this.unsubscribe.push(ew.subscribeKey("paymentAsset",e=>this.paymentAsset=e)),this.unsubscribe.push(ew.subscribeKey("tokenBalances",e=>this.onTokenBalancesChanged(e))),this.unsubscribe.push(ew.subscribeKey("isFetchingTokenBalances",e=>this.isFetchingTokenBalances=e)),this.unsubscribe.push(c.f.subscribeKey("activeConnectorIds",e=>this.activeConnectorIds=e)),this.unsubscribe.push(ew.subscribeKey("selectedPaymentAsset",e=>this.selectedPaymentAsset=e)),this.unsubscribe.push(ew.subscribeKey("isFetchingQuote",e=>this.isFetchingQuote=e)),this.unsubscribe.push(ew.subscribeKey("quoteError",e=>this.quoteError=e)),this.unsubscribe.push(ew.subscribeKey("quote",e=>this.quote=e)),this.unsubscribe.push(ew.subscribeKey("amount",e=>this.amount=e)),this.unsubscribe.push(ew.subscribeKey("recipient",e=>this.recipient=e)),this.unsubscribe.push(ew.subscribeKey("isPaymentInProgress",e=>this.isPaymentInProgress=e)),this.unsubscribe.push(ew.subscribeKey("selectedExchange",e=>this.selectedExchange=e)),this.unsubscribe.push(ew.subscribeKey("exchangeUrlForQuote",e=>this.exchangeUrlForQuote=e)),this.resetQuoteState(),this.initializeNamespace(),this.fetchTokens()}disconnectedCallback(){super.disconnectedCallback(),this.resetAssetsState(),this.unsubscribe.forEach(e=>e())}updated(e){super.updated(e),e.has("selectedPaymentAsset")&&this.fetchQuote()}render(){return i.c`
      <wui-flex flexDirection="column">
        ${this.profileTemplate()}

        <wui-flex
          flexDirection="column"
          gap="4"
          class="payment-methods-container"
          .padding=${["4","4","5","4"]}
        >
          ${this.paymentOptionsViewTemplate()} ${this.amountWithFeeTemplate()}

          <wui-flex
            alignItems="center"
            justifyContent="space-between"
            .padding=${["1","0","1","0"]}
          >
            <wui-separator></wui-separator>
          </wui-flex>

          ${this.paymentActionsTemplate()}
        </wui-flex>
      </wui-flex>
    `}profileTemplate(){if(this.selectedExchange){let e=g.f.formatNumber(this.quote?.origin.amount,{decimals:this.quote?.origin.currency.metadata.decimals??0}).toString();return i.c`
        <wui-flex
          .padding=${["4","3","4","3"]}
          alignItems="center"
          justifyContent="space-between"
          gap="2"
        >
          <wui-text variant="lg-regular" color="secondary">Paying with</wui-text>

          ${this.quote?i.c`<wui-text variant="lg-regular" color="primary">
                ${g.f.bigNumber(e,{safe:!0}).round(6).toString()}
                ${this.quote.origin.currency.metadata.symbol}
              </wui-text>`:i.c`<wui-shimmer width="80px" height="18px" variant="light"></wui-shimmer>`}
        </wui-flex>
      `}let e=y.f.getPlainAddress(this.caipAddress)??"",{name:t,image:a}=this.getWalletProperties({namespace:this.namespace}),{icon:s,label:r}=e1[this.namespace]??{};return i.c`
      <wui-flex
        .padding=${["4","3","4","3"]}
        alignItems="center"
        justifyContent="space-between"
        gap="2"
      >
        <wui-wallet-switch
          profileName=${(0,n.f)(this.profileName)}
          address=${(0,n.f)(e)}
          imageSrc=${(0,n.f)(a)}
          alt=${(0,n.f)(t)}
          @click=${this.onConnectOtherWallet.bind(this)}
          data-testid="wui-wallet-switch"
        ></wui-wallet-switch>

        <wui-wallet-switch
          profileName=${(0,n.f)(r)}
          address=${(0,n.f)(e)}
          icon=${(0,n.f)(s)}
          iconSize="xs"
          .enableGreenCircle=${!1}
          alt=${(0,n.f)(r)}
          @click=${this.onConnectOtherWallet.bind(this)}
          data-testid="wui-wallet-switch"
        ></wui-wallet-switch>
      </wui-flex>
    `}initializeNamespace(){let e=r.f.state.activeChain;this.namespace=e,this.caipAddress=r.f.getAccountData(e)?.caipAddress,this.profileName=r.f.getAccountData(e)?.profileName??null,this.unsubscribe.push(r.f.subscribeChainProp("accountState",e=>this.onAccountStateChanged(e),e))}async fetchTokens(){if(this.namespace){let e;if(this.caipAddress){let{chainId:t,chainNamespace:i}=w.f.parseCaipAddress(this.caipAddress),a=`${i}:${t}`;e=r.f.getAllRequestedCaipNetworks().find(e=>e.caipNetworkId===a)}await ew.fetchTokens({caipAddress:this.caipAddress,caipNetwork:e,namespace:this.namespace})}}fetchQuote(){if(this.amount&&this.recipient&&this.selectedPaymentAsset&&this.paymentAsset){let{address:e}=this.caipAddress?w.f.parseCaipAddress(this.caipAddress):{};ew.fetchQuote({amount:this.amount.toString(),address:e,sourceToken:this.selectedPaymentAsset,toToken:this.paymentAsset,recipient:this.recipient})}}getWalletProperties({namespace:e}){if(!e)return{name:void 0,image:void 0};let t=this.activeConnectorIds[e];if(!t)return{name:void 0,image:void 0};let i=c.f.getConnector({id:t,namespace:e});if(!i)return{name:void 0,image:void 0};let a=s.f.getConnectorImage(i);return{name:i.name,image:a}}paymentOptionsViewTemplate(){return i.c`
      <wui-flex flexDirection="column" gap="2">
        <wui-text variant="sm-regular" color="secondary">CHOOSE PAYMENT OPTION</wui-text>
        <wui-flex class="pay-options-container">${this.paymentOptionsTemplate()}</wui-flex>
      </wui-flex>
    `}paymentOptionsTemplate(){let e=this.getPaymentAssetFromTokenBalances();if(this.isFetchingTokenBalances)return i.c`<w3m-pay-options-skeleton></w3m-pay-options-skeleton>`;if(0===e.length)return i.c`<w3m-pay-options-empty
        @connectOtherWallet=${this.onConnectOtherWallet.bind(this)}
      ></w3m-pay-options-empty>`;let t={disabled:this.isFetchingQuote};return i.c`<w3m-pay-options
      class=${(0,eI.f)(t)}
      .options=${e}
      .selectedPaymentAsset=${(0,n.f)(this.selectedPaymentAsset)}
      .onSelect=${this.onSelectedPaymentAssetChanged.bind(this)}
    ></w3m-pay-options>`}amountWithFeeTemplate(){return this.isFetchingQuote||!this.selectedPaymentAsset||this.quoteError?i.c`<w3m-pay-fees-skeleton></w3m-pay-fees-skeleton>`:i.c`<w3m-pay-fees></w3m-pay-fees>`}paymentActionsTemplate(){let e=this.isFetchingQuote||this.isFetchingTokenBalances,t=this.isFetchingQuote||this.isFetchingTokenBalances||!this.selectedPaymentAsset||!!this.quoteError,a=g.f.formatNumber(this.quote?.origin.amount??0,{decimals:this.quote?.origin.currency.metadata.decimals??0}).toString();return this.selectedExchange?e||t?i.c`
          <wui-shimmer width="100%" height="48px" variant="light" ?rounded=${!0}></wui-shimmer>
        `:i.c`<wui-button
        size="lg"
        fullWidth
        variant="accent-secondary"
        @click=${this.onPayWithExchange.bind(this)}
      >
        ${`Continue in ${this.selectedExchange.name}`}

        <wui-icon name="arrowRight" color="inherit" size="sm" slot="iconRight"></wui-icon>
      </wui-button>`:i.c`
      <wui-flex alignItems="center" justifyContent="space-between">
        <wui-flex flexDirection="column" gap="1">
          <wui-text variant="md-regular" color="secondary">Order Total</wui-text>

          ${e||t?i.c`<wui-shimmer width="58px" height="32px" variant="light"></wui-shimmer>`:i.c`<wui-flex alignItems="center" gap="01">
                <wui-text variant="h4-regular" color="primary">${ed(a)}</wui-text>

                <wui-text variant="lg-regular" color="secondary">
                  ${this.quote?.origin.currency.metadata.symbol||"Unknown"}
                </wui-text>
              </wui-flex>`}
        </wui-flex>

        ${this.actionButtonTemplate({isLoading:e,isDisabled:t})}
      </wui-flex>
    `}actionButtonTemplate(e){let t=V(this.quote),{isLoading:a,isDisabled:n}=e,s="Pay";return t.length>1&&0===this.completedTransactionsCount&&(s="Approve"),i.c`
      <wui-button
        size="lg"
        variant="accent-primary"
        ?loading=${a||this.isPaymentInProgress}
        ?disabled=${n||this.isPaymentInProgress}
        @click=${()=>{t.length>0?this.onSendTransactions():this.onTransfer()}}
      >
        ${s}
        ${a?null:i.c`<wui-icon
              name="arrowRight"
              color="inherit"
              size="sm"
              slot="iconRight"
            ></wui-icon>`}
      </wui-button>
    `}getPaymentAssetFromTokenBalances(){return this.namespace?(this.tokenBalances[this.namespace]??[]).map(e=>{try{return function(e){let t=r.f.getAllRequestedCaipNetworks().find(t=>t.caipNetworkId===e.chainId),i=e.address;if(!t)throw Error(`Target network not found for balance chainId "${e.chainId}"`);if(v.f.isLowerCaseMatch(e.symbol,t.nativeCurrency.symbol))i="native";else if(y.f.isCaipAddress(i)){let{address:e}=w.f.parseCaipAddress(i);i=e}else if(!i)throw Error(`Balance address not found for balance symbol "${e.symbol}"`);return{network:t.caipNetworkId,asset:i,metadata:{name:e.name,symbol:e.symbol,decimals:Number(e.quantity.decimals),logoURI:e.iconUrl},amount:e.quantity.numeric}}(e)}catch(e){return null}}).filter(e=>!!e).filter(e=>{let{chainId:t}=w.f.parseCaipNetworkId(e.network),{chainId:i}=w.f.parseCaipNetworkId(this.paymentAsset.network);return!!v.f.isLowerCaseMatch(e.asset,this.paymentAsset.asset)||!this.selectedExchange||!v.f.isLowerCaseMatch(t.toString(),i.toString())}):[]}onTokenBalancesChanged(e){this.tokenBalances=e;let[t]=this.getPaymentAssetFromTokenBalances();t&&ew.setSelectedPaymentAsset(t)}async onConnectOtherWallet(){await c.f.connect(),await l.f.open({view:"PayQuote"})}onAccountStateChanged(e){let{address:t}=this.caipAddress?w.f.parseCaipAddress(this.caipAddress):{};if(this.caipAddress=e?.caipAddress,this.profileName=e?.profileName??null,t){let{address:e}=this.caipAddress?w.f.parseCaipAddress(this.caipAddress):{};e?v.f.isLowerCaseMatch(e,t)||(this.resetAssetsState(),this.resetQuoteState(),this.fetchTokens()):l.f.close()}}onSelectedPaymentAssetChanged(e){this.isFetchingQuote||ew.setSelectedPaymentAsset(e)}async onTransfer(){let e=H(this.quote);if(e){if(!v.f.isLowerCaseMatch(this.selectedPaymentAsset?.asset,e.deposit.currency))throw Error("Quote asset is not the same as the selected payment asset");let t=this.selectedPaymentAsset?.amount??"0",i=g.f.formatNumber(e.deposit.amount,{decimals:this.selectedPaymentAsset?.metadata.decimals??0}).toString();if(!g.f.bigNumber(t).gte(i))return void d.f.showError("Insufficient funds");if(this.quote&&this.selectedPaymentAsset&&this.caipAddress&&this.namespace){let{address:t}=w.f.parseCaipAddress(this.caipAddress);await ew.onTransfer({chainNamespace:this.namespace,fromAddress:t,toAddress:e.deposit.receiver,amount:i,paymentAsset:this.selectedPaymentAsset}),ew.setRequestId(e.requestId),u.f.push("PayLoading")}}}async onSendTransactions(){let e=this.selectedPaymentAsset?.amount??"0",t=g.f.formatNumber(this.quote?.origin.amount??0,{decimals:this.selectedPaymentAsset?.metadata.decimals??0}).toString();if(!g.f.bigNumber(e).gte(t))return void d.f.showError("Insufficient funds");let i=V(this.quote),[a]=V(this.quote,this.completedTransactionsCount);a&&this.namespace&&(await ew.onSendTransaction({namespace:this.namespace,transactionStep:a}),this.completedTransactionsCount+=1,this.completedTransactionsCount===i.length&&(ew.setRequestId(a.requestId),u.f.push("PayLoading")))}onPayWithExchange(){if(this.exchangeUrlForQuote){let e=y.f.returnOpenHref("","popupWindow","scrollbar=yes,width=480,height=720");if(!e)throw Error("Could not create popup window");e.location.href=this.exchangeUrlForQuote;let t=H(this.quote);t&&ew.setRequestId(t.requestId),ew.initiatePayment(),u.f.push("PayLoading")}}resetAssetsState(){ew.setSelectedPaymentAsset(null)}resetQuoteState(){ew.resetQuoteState()}};async function e2(e){return ew.handleOpenPay(e)}async function e4(e,t=3e5){if(t<=0)throw new j(k,"Timeout must be greater than 0");try{await e2(e)}catch(e){if(e instanceof j)throw e;throw new j(E,e.message)}return new Promise((e,i)=>{var a;let n=!1,s=setTimeout(()=>{n||(n=!0,o(),i(new j(C,"Payment timeout")))},t);function r(){if(n)return;let t=ew.state.currentPayment,i=ew.state.error,a=ew.state.isPaymentInProgress;if(t?.status==="SUCCESS"){n=!0,o(),clearTimeout(s),e({success:!0,result:t.result});return}if(t?.status==="FAILED"){n=!0,o(),clearTimeout(s),e({success:!1,error:i||"Payment failed"});return}!i||a||t||(n=!0,o(),clearTimeout(s),e({success:!1,error:i}))}let o=(a=[e5("currentPayment",r),e5("error",r),e5("isPaymentInProgress",r)],()=>{a.forEach(e=>{try{e()}catch{}})});r()})}function e5(e,t){return ew.subscribeKey(e,t)}e3.styles=eJ,e0([(0,a.f)()],e3.prototype,"profileName",void 0),e0([(0,a.f)()],e3.prototype,"paymentAsset",void 0),e0([(0,a.f)()],e3.prototype,"namespace",void 0),e0([(0,a.f)()],e3.prototype,"caipAddress",void 0),e0([(0,a.f)()],e3.prototype,"amount",void 0),e0([(0,a.f)()],e3.prototype,"recipient",void 0),e0([(0,a.f)()],e3.prototype,"activeConnectorIds",void 0),e0([(0,a.f)()],e3.prototype,"selectedPaymentAsset",void 0),e0([(0,a.f)()],e3.prototype,"selectedExchange",void 0),e0([(0,a.f)()],e3.prototype,"isFetchingQuote",void 0),e0([(0,a.f)()],e3.prototype,"quoteError",void 0),e0([(0,a.f)()],e3.prototype,"quote",void 0),e0([(0,a.f)()],e3.prototype,"isFetchingTokenBalances",void 0),e0([(0,a.f)()],e3.prototype,"tokenBalances",void 0),e0([(0,a.f)()],e3.prototype,"isPaymentInProgress",void 0),e0([(0,a.f)()],e3.prototype,"exchangeUrlForQuote",void 0),e0([(0,a.f)()],e3.prototype,"completedTransactionsCount",void 0),e3=e0([(0,p.f)("w3m-pay-quote-view")],e3),e.s(["W3mPayQuoteView",0,e3],53962),e.s(["M",0,function(){return ew.getExchanges()},"G",0,function(){return ew.state.isPaymentInProgress},"A",0,function(){return ew.state.error},"Z",0,function(){return ew.state.currentPayment?.result},"V",0,e2,"v",0,e4],21355),e.s([],49283)}]);