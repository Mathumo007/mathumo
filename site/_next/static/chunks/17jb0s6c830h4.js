(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,88518,34879,e=>{"use strict";var t=e.i(57478),r=e.i(33302),s=e.i(51011),o=e.i(88651),a=e.i(32713),n=e.i(7629),i=e.i(10621),c=e.i(56600);let d={eip155:{native:{assetNamespace:"slip44",assetReference:"60"},defaultTokenNamespace:"erc20"},solana:{native:{assetNamespace:"slip44",assetReference:"501"},defaultTokenNamespace:"token"}},l={56:"714",204:"714"};class u extends Error{}async function h(e,t){let r=function(){let{sdkType:e,sdkVersion:t,projectId:r}=c.f.getSnapshot(),s=new URL("https://rpc.walletconnect.org/v1/json-rpc");return s.searchParams.set("projectId",r),s.searchParams.set("st",e),s.searchParams.set("sv",t),s.searchParams.set("source","fund-wallet"),s.toString()}(),{projectId:s}=c.f.getSnapshot(),o={jsonrpc:"2.0",id:1,method:e,params:{...t||{},projectId:s}},a=await fetch(r,{method:"POST",body:JSON.stringify(o),headers:{"Content-Type":"application/json"}}),n=await a.json();if(n.error)throw new u(n.error.message);return n}async function p(e){return(await h("reown_getExchanges",e)).result}async function f(e){return(await h("reown_getExchangePayUrl",e)).result}async function m(e){return(await h("reown_getExchangeBuyStatus",e)).result}function g(e,t){let{chainNamespace:r,chainId:s}=i.f.parseCaipNetworkId(e),o=d[r];if(!o)throw Error(`Unsupported chain namespace for CAIP-19 formatting: ${r}`);let a=o.native.assetNamespace,n=o.native.assetReference;"native"!==t?(a=o.defaultTokenNamespace,n=t):"eip155"===r&&l[s]&&(n=l[s]);let c=`${r}:${s}`;return`${c}/${a}:${n}`}let w={network:"eip155:8453",asset:"0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},y={ethereumETH:{network:"eip155:1",asset:"native",metadata:{name:"Ethereum",symbol:"ETH",decimals:18}},baseETH:{network:"eip155:8453",asset:"native",metadata:{name:"Ethereum",symbol:"ETH",decimals:18}},baseUSDC:w,baseSepoliaETH:{network:"eip155:84532",asset:"native",metadata:{name:"Ethereum",symbol:"ETH",decimals:18}},ethereumUSDC:{network:"eip155:1",asset:"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},arbitrumUSDC:{network:"eip155:42161",asset:"0xaf88d065e77c8cC2239327C5EDb3A432268e5831",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},polygonUSDC:{network:"eip155:137",asset:"0x2791bca1f2de4661ed88a30c99a7a9449aa84174",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},solanaUSDC:{network:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",asset:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},ethereumUSDT:{network:"eip155:1",asset:"0xdAC17F958D2ee523a2206206994597C13D831ec7",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},optimismUSDT:{network:"eip155:10",asset:"0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},arbitrumUSDT:{network:"eip155:42161",asset:"0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},polygonUSDT:{network:"eip155:137",asset:"0xc2132d05d31c914a87c6611c10748aeb04b58e8f",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},solanaUSDT:{network:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",asset:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",metadata:{name:"Tether USD",symbol:"USDT",decimals:6}},solanaSOL:{network:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",asset:"native",metadata:{name:"Solana",symbol:"SOL",decimals:9}}};function b(e){return Object.values(y).filter(t=>t.network===e)}e.s(["B",0,{network:"eip155:84532",asset:"0x036CbD53842c5426634e7929541eC2318f3dCF7e",metadata:{name:"USD Coin",symbol:"USDC",decimals:6}},"_",0,w,"k",0,g,"W",0,m,"M",0,p,"V",0,f,"O",0,b],34879);var v=e.i(80389),x=e.i(32383),$=e.i(36845),E=e.i(42374);let k={paymentAsset:null,amount:null,tokenAmount:0,priceLoading:!1,error:null,exchanges:[],isLoading:!1,currentPayment:void 0,isPaymentInProgress:!1,paymentId:"",assets:[]},S=(0,t.s)(k),T={state:S,subscribe:e=>(0,t.i)(S,()=>e(S)),subscribeKey:(e,t)=>(0,r.T)(S,e,t),resetState(){Object.assign(S,{...k})},async getAssetsForNetwork(e){let t=b(e),r=await T.getAssetsImageAndPrice(t),s=t.map(e=>{let t="native"===e.asset?(0,o.f)():`${e.network}:${e.asset}`,s=r.find(e=>e.fungibles?.[0]?.address?.toLowerCase()===t.toLowerCase());return{...e,price:s?.fungibles?.[0]?.price||1,metadata:{...e.metadata,iconUrl:s?.fungibles?.[0]?.iconUrl}}});return S.assets=s,s},async getAssetsImageAndPrice(e){let t=e.map(e=>"native"===e.asset?(0,o.f)():`${e.network}:${e.asset}`);return await Promise.all(t.map(e=>v.f.fetchTokenPrice({addresses:[e]})))},getTokenAmount(){if(!S?.paymentAsset?.price)throw Error("Cannot get token price");let e=s.f.bigNumber(S.amount??0).round(8),t=s.f.bigNumber(S.paymentAsset.price).round(8);return e.div(t).round(8).toNumber()},setAmount(e){S.amount=e,S.paymentAsset?.price&&(S.tokenAmount=T.getTokenAmount())},setPaymentAsset(e){S.paymentAsset=e},isPayWithExchangeEnabled:()=>c.f.state.remoteFeatures?.payWithExchange,isPayWithExchangeSupported:()=>T.isPayWithExchangeEnabled()&&x.f.state.activeCaipNetwork&&a.W.PAY_WITH_EXCHANGE_SUPPORTED_CHAIN_NAMESPACES.includes(x.f.state.activeCaipNetwork.chainNamespace),async fetchExchanges(){try{let e=T.isPayWithExchangeSupported();if(!S.paymentAsset||!e){S.exchanges=[],S.isLoading=!1;return}S.isLoading=!0;let t=await p({page:0,asset:g(S.paymentAsset.network,S.paymentAsset.asset),amount:S.amount?.toString()??"0"});S.exchanges=t.exchanges.slice(0,2)}catch(e){throw E.f.showError("Unable to get exchanges"),Error("Unable to get exchanges")}finally{S.isLoading=!1}},async getPayUrl(e,t){try{let r=Number(t.amount),s=await f({exchangeId:e,asset:g(t.network,t.asset),amount:r.toString(),recipient:`${t.network}:${t.recipient}`});return $.f.sendEvent({type:"track",event:"PAY_EXCHANGE_SELECTED",properties:{exchange:{id:e},configuration:{network:t.network,asset:t.asset,recipient:t.recipient,amount:r},currentPayment:{type:"exchange",exchangeId:e},source:"fund-from-exchange",headless:!1}}),s}catch(e){if(e instanceof Error&&e.message.includes("is not supported"))throw Error("Asset not supported");throw Error(e.message)}},async handlePayWithExchange(e){try{let t=x.f.getAccountData()?.address;if(!t)throw Error("No account connected");if(!S.paymentAsset)throw Error("No payment asset selected");let r=n.f.returnOpenHref("","popupWindow","scrollbar=yes,width=480,height=720");if(!r)throw Error("Could not create popup window");S.isPaymentInProgress=!0,S.paymentId=crypto.randomUUID(),S.currentPayment={type:"exchange",exchangeId:e};let{network:s,asset:o}=S.paymentAsset,a={network:s,asset:o,amount:S.tokenAmount,recipient:t},i=await T.getPayUrl(e,a);if(!i){try{r.close()}catch(e){console.error("Unable to close popup window",e)}throw Error("Unable to initiate payment")}S.currentPayment.sessionId=i.sessionId,S.currentPayment.status="IN_PROGRESS",S.currentPayment.exchangeId=e,r.location.href=i.url}catch(e){S.error="Unable to initiate payment",E.f.showError(S.error)}},async waitUntilComplete({exchangeId:e,sessionId:t,paymentId:r,retries:s=20}){let o=await T.getBuyStatus(e,t,r);if("SUCCESS"===o.status||"FAILED"===o.status)return o;if(0===s)throw Error("Unable to get deposit status");return await new Promise(e=>{setTimeout(e,5e3)}),T.waitUntilComplete({exchangeId:e,sessionId:t,paymentId:r,retries:s-1})},async getBuyStatus(e,t,r){try{if(!S.currentPayment)throw Error("No current payment");let s=await m({sessionId:t,exchangeId:e});if(S.currentPayment.status=s.status,"SUCCESS"===s.status||"FAILED"===s.status){let e=x.f.getAccountData()?.address;S.currentPayment.result=s.txHash,S.isPaymentInProgress=!1,$.f.sendEvent({type:"track",event:"SUCCESS"===s.status?"PAY_SUCCESS":"PAY_ERROR",properties:{message:"FAILED"===s.status?n.f.parseError(S.error):void 0,source:"fund-from-exchange",paymentId:r,configuration:{network:S.paymentAsset?.network||"",asset:S.paymentAsset?.asset||"",recipient:e||"",amount:S.amount??0},currentPayment:{type:"exchange",exchangeId:S.currentPayment?.exchangeId,sessionId:S.currentPayment?.sessionId,result:s.txHash}}})}return s}catch(e){return{status:"UNKNOWN",txHash:""}}},reset(){S.currentPayment=void 0,S.isPaymentInProgress=!1,S.paymentId="",S.paymentAsset=null,S.amount=0,S.tokenAmount=0,S.priceLoading=!1,S.error=null,S.exchanges=[],S.isLoading=!1}};e.s(["f",0,T],88518)},15404,e=>{"use strict";e.i(95126);var t=e.i(41449),r=e.i(18444);e.i(75353);var s=e.i(72072);e.i(83601);var o=e.i(18153);e.i(67695),e.i(19179);var a=e.i(22900),n=e.i(19967);e.i(10232);var i=e.i(40697);let c=i.m`
  :host {
    position: relative;
    display: inline-block;
    width: 100%;
  }
`;var d=function(e,t,r,s){var o,a=arguments.length,n=a<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,r):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(o=e[i])&&(n=(a<3?o(n):a>3?o(t,r,n):o(t,r))||n);return a>3&&n&&Object.defineProperty(t,r,n),n};let l=class extends t.f{constructor(){super(...arguments),this.disabled=!1}render(){return r.c`
      <wui-input-text
        type="email"
        placeholder="Email"
        icon="mail"
        size="lg"
        .disabled=${this.disabled}
        .value=${this.value}
        data-testid="wui-email-input"
        tabIdx=${(0,o.f)(this.tabIdx)}
      ></wui-input-text>
      ${this.templateError()}
    `}templateError(){return this.errorMessage?r.c`<wui-text variant="sm-regular" color="error">${this.errorMessage}</wui-text>`:null}};l.styles=[a.e,c],d([(0,s.f)()],l.prototype,"errorMessage",void 0),d([(0,s.f)({type:Boolean})],l.prototype,"disabled",void 0),d([(0,s.f)()],l.prototype,"value",void 0),d([(0,s.f)()],l.prototype,"tabIdx",void 0),l=d([(0,n.f)("wui-email-input")],l),e.s([],15404)},4750,e=>{"use strict";e.i(34142),e.s([])},39679,e=>{"use strict";e.i(10232),e.s([])},41123,e=>{"use strict";e.i(95126);var t=e.i(41449),r=e.i(18444);e.i(75353);var s=e.i(72072),o=e.i(1908),a=e.i(51011);e.i(67695),e.i(29521),e.i(19179),e.i(54650);var n=e.i(22900),i=e.i(19967),c=e.i(50139);let d=c.m`
  :host {
    width: 100%;
  }

  button {
    padding: ${({spacing:e})=>e[3]};
    display: flex;
    gap: ${({spacing:e})=>e[3]};
    justify-content: space-between;
    width: 100%;
    border-radius: ${({borderRadius:e})=>e[4]};
    background-color: transparent;
  }

  @media (hover: hover) {
    button:hover:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }
  }

  button:focus-visible:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:e})=>e.core.foregroundAccent040};
  }

  button[data-clickable='false'] {
    pointer-events: none;
    background-color: transparent;
  }

  wui-image,
  wui-icon {
    width: ${({spacing:e})=>e[10]};
    height: ${({spacing:e})=>e[10]};
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e[16]};
  }

  .token-name-container {
    flex: 1;
  }
`;var l=function(e,t,r,s){var o,a=arguments.length,n=a<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,r):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(o=e[i])&&(n=(a<3?o(n):a>3?o(t,r,n):o(t,r))||n);return a>3&&n&&Object.defineProperty(t,r,n),n};let u=class extends t.f{constructor(){super(...arguments),this.tokenName="",this.tokenImageUrl="",this.tokenValue=0,this.tokenAmount="0.0",this.tokenCurrency="",this.clickable=!1,this.imageError=!1}render(){return r.c`
      <button data-clickable=${String(this.clickable)}>
        <wui-flex gap="2" alignItems="center">
          ${this.visualTemplate()}
          <wui-flex
            flexDirection="column"
            justifyContent="space-between"
            gap="1"
            class="token-name-container"
          >
            <wui-text variant="md-regular" color="primary" lineClamp="1">
              ${this.tokenName}
            </wui-text>
            <wui-text variant="sm-regular-mono" color="secondary">
              ${a.f.formatNumberToLocalString(this.tokenAmount,4)} ${this.tokenCurrency}
            </wui-text>
          </wui-flex>
        </wui-flex>
        <wui-flex
          flexDirection="column"
          justifyContent="space-between"
          gap="1"
          alignItems="flex-end"
          width="auto"
        >
          <wui-text variant="md-regular-mono" color="primary"
            >$${this.tokenValue.toFixed(2)}</wui-text
          >
          <wui-text variant="sm-regular-mono" color="secondary">
            ${a.f.formatNumberToLocalString(this.tokenAmount,4)}
          </wui-text>
        </wui-flex>
      </button>
    `}updated(e){e.has("tokenImageUrl")&&(this.imageError=!1)}visualTemplate(){return this.tokenName&&this.tokenImageUrl&&!this.imageError?r.c`<wui-image
        alt=${this.tokenName}
        src=${this.tokenImageUrl}
        @onLoadError=${this.handleImageError}
      ></wui-image>`:r.c`<wui-icon name="coinPlaceholder" color="default"></wui-icon>`}handleImageError(){this.imageError=!0}};u.styles=[n.e,n.j,d],l([(0,s.f)()],u.prototype,"tokenName",void 0),l([(0,s.f)()],u.prototype,"tokenImageUrl",void 0),l([(0,s.f)({type:Number})],u.prototype,"tokenValue",void 0),l([(0,s.f)()],u.prototype,"tokenAmount",void 0),l([(0,s.f)()],u.prototype,"tokenCurrency",void 0),l([(0,s.f)({type:Boolean})],u.prototype,"clickable",void 0),l([(0,o.f)()],u.prototype,"imageError",void 0),u=l([(0,i.f)("wui-list-token")],u),e.s([],41123)},58389,e=>{"use strict";e.i(95126);var t=e.i(41449),r=e.i(18444);e.i(75353);var s=e.i(72072);e.i(29521);var o=e.i(22900),a=e.i(48486),n=e.i(19967),i=e.i(50139);let c=i.m`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
    border-radius: ${({borderRadius:e})=>e[16]};
    overflow: hidden;
    position: relative;
  }

  :host([data-variant='generated']) {
    --mixed-local-color-1: var(--local-color-1);
    --mixed-local-color-2: var(--local-color-2);
    --mixed-local-color-3: var(--local-color-3);
    --mixed-local-color-4: var(--local-color-4);
    --mixed-local-color-5: var(--local-color-5);
  }

  :host([data-variant='generated']) {
    background: radial-gradient(
      var(--local-radial-circle),
      #fff 0.52%,
      var(--mixed-local-color-5) 31.25%,
      var(--mixed-local-color-3) 51.56%,
      var(--mixed-local-color-2) 65.63%,
      var(--mixed-local-color-1) 82.29%,
      var(--mixed-local-color-4) 100%
    );
  }

  :host([data-variant='default']) {
    background: radial-gradient(
      75.29% 75.29% at 64.96% 24.36%,
      #fff 0.52%,
      #f5ccfc 31.25%,
      #dba4f5 51.56%,
      #9a8ee8 65.63%,
      #6493da 82.29%,
      #6ebdea 100%
    );
  }
`;var d=function(e,t,r,s){var o,a=arguments.length,n=a<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,r):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(o=e[i])&&(n=(a<3?o(n):a>3?o(t,r,n):o(t,r))||n);return a>3&&n&&Object.defineProperty(t,r,n),n};let l=class extends t.f{constructor(){super(...arguments),this.imageSrc=void 0,this.alt=void 0,this.address=void 0,this.size="xl"}render(){let e={inherit:"inherit",xxs:"3",xs:"5",sm:"6",md:"8",mdl:"8",lg:"10",xl:"16",xxl:"20"};return this.style.cssText=`
    --local-width: var(--apkt-spacing-${e[this.size??"xl"]});
    --local-height: var(--apkt-spacing-${e[this.size??"xl"]});
    `,r.c`${this.visualTemplate()}`}visualTemplate(){if(this.imageSrc)return this.dataset.variant="image",r.c`<wui-image src=${this.imageSrc} alt=${this.alt??"avatar"}></wui-image>`;if(this.address){this.dataset.variant="generated";let e=a.f.generateAvatarColors(this.address);return this.style.cssText+=`
 ${e}`,null}return this.dataset.variant="default",null}};l.styles=[o.e,c],d([(0,s.f)()],l.prototype,"imageSrc",void 0),d([(0,s.f)()],l.prototype,"alt",void 0),d([(0,s.f)()],l.prototype,"address",void 0),d([(0,s.f)()],l.prototype,"size",void 0),l=d([(0,n.f)("wui-avatar")],l),e.s([],58389)},10232,e=>{"use strict";e.i(95126);var t=e.i(41449),r=e.i(18444);e.i(75353);var s=e.i(72072);e.i(83601);var o=e.i(18153);e.i(60589);var a=e.i(86492);e.i(67695),e.i(19179);var n=e.i(22900),i=e.i(19967),c=e.i(50139);let d=c.m`
  :host {
    position: relative;
    width: 100%;
    display: inline-flex;
    flex-direction: column;
    gap: ${({spacing:e})=>e[3]};
    color: ${({tokens:e})=>e.theme.textPrimary};
    caret-color: ${({tokens:e})=>e.core.textAccentPrimary};
  }

  .wui-input-text-container {
    position: relative;
    display: flex;
  }

  input {
    width: 100%;
    border-radius: ${({borderRadius:e})=>e[4]};
    color: inherit;
    background: transparent;
    border: 1px solid ${({tokens:e})=>e.theme.borderPrimary};
    caret-color: ${({tokens:e})=>e.core.textAccentPrimary};
    padding: ${({spacing:e})=>e[3]} ${({spacing:e})=>e[3]}
      ${({spacing:e})=>e[3]} ${({spacing:e})=>e[10]};
    font-size: ${({textSize:e})=>e.large};
    line-height: ${({typography:e})=>e["lg-regular"].lineHeight};
    letter-spacing: ${({typography:e})=>e["lg-regular"].letterSpacing};
    font-weight: ${({fontWeight:e})=>e.regular};
    font-family: ${({fontFamily:e})=>e.regular};
  }

  input[data-size='lg'] {
    padding: ${({spacing:e})=>e[4]} ${({spacing:e})=>e[3]}
      ${({spacing:e})=>e[4]} ${({spacing:e})=>e[10]};
  }

  @media (hover: hover) and (pointer: fine) {
    input:hover:enabled {
      border: 1px solid ${({tokens:e})=>e.theme.borderSecondary};
    }
  }

  input:disabled {
    cursor: unset;
    border: 1px solid ${({tokens:e})=>e.theme.borderPrimary};
  }

  input::placeholder {
    color: ${({tokens:e})=>e.theme.textSecondary};
  }

  input:focus:enabled {
    border: 1px solid ${({tokens:e})=>e.theme.borderSecondary};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    -webkit-box-shadow: 0px 0px 0px 4px ${({tokens:e})=>e.core.foregroundAccent040};
    -moz-box-shadow: 0px 0px 0px 4px ${({tokens:e})=>e.core.foregroundAccent040};
    box-shadow: 0px 0px 0px 4px ${({tokens:e})=>e.core.foregroundAccent040};
  }

  div.wui-input-text-container:has(input:disabled) {
    opacity: 0.5;
  }

  wui-icon.wui-input-text-left-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    left: ${({spacing:e})=>e[4]};
    color: ${({tokens:e})=>e.theme.iconDefault};
  }

  button.wui-input-text-submit-button {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: ${({spacing:e})=>e[3]};
    width: 24px;
    height: 24px;
    border: none;
    background: transparent;
    border-radius: ${({borderRadius:e})=>e[2]};
    color: ${({tokens:e})=>e.core.textAccentPrimary};
  }

  button.wui-input-text-submit-button:disabled {
    opacity: 1;
  }

  button.wui-input-text-submit-button.loading wui-icon {
    animation: spin 1s linear infinite;
  }

  button.wui-input-text-submit-button:hover {
    background: ${({tokens:e})=>e.core.foregroundAccent010};
  }

  input:has(+ .wui-input-text-submit-button) {
    padding-right: ${({spacing:e})=>e[12]};
  }

  input[type='number'] {
    -moz-appearance: textfield;
  }

  input[type='search']::-webkit-search-decoration,
  input[type='search']::-webkit-search-cancel-button,
  input[type='search']::-webkit-search-results-button,
  input[type='search']::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  /* -- Keyframes --------------------------------------------------- */
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;var l=function(e,t,r,s){var o,a=arguments.length,n=a<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,r):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,r,s);else for(var i=e.length-1;i>=0;i--)(o=e[i])&&(n=(a<3?o(n):a>3?o(t,r,n):o(t,r))||n);return a>3&&n&&Object.defineProperty(t,r,n),n};let u=class extends t.f{constructor(){super(...arguments),this.inputElementRef=(0,a.J)(),this.disabled=!1,this.loading=!1,this.placeholder="",this.type="text",this.value="",this.size="md"}render(){return r.c` <div class="wui-input-text-container">
        ${this.templateLeftIcon()}
        <input
          data-size=${this.size}
          ${(0,a.C)(this.inputElementRef)}
          data-testid="wui-input-text"
          type=${this.type}
          enterkeyhint=${(0,o.f)(this.enterKeyHint)}
          ?disabled=${this.disabled}
          placeholder=${this.placeholder}
          @input=${this.dispatchInputChangeEvent.bind(this)}
          @keydown=${this.onKeyDown}
          .value=${this.value||""}
        />
        ${this.templateSubmitButton()}
        <slot class="wui-input-text-slot"></slot>
      </div>
      ${this.templateError()} ${this.templateWarning()}`}templateLeftIcon(){return this.icon?r.c`<wui-icon
        class="wui-input-text-left-icon"
        size="md"
        data-size=${this.size}
        color="inherit"
        name=${this.icon}
      ></wui-icon>`:null}templateSubmitButton(){return this.onSubmit?r.c`<button
        class="wui-input-text-submit-button ${this.loading?"loading":""}"
        @click=${this.onSubmit?.bind(this)}
        ?disabled=${this.disabled||this.loading}
      >
        ${this.loading?r.c`<wui-icon name="spinner" size="md"></wui-icon>`:r.c`<wui-icon name="chevronRight" size="md"></wui-icon>`}
      </button>`:null}templateError(){return this.errorText?r.c`<wui-text variant="sm-regular" color="error">${this.errorText}</wui-text>`:null}templateWarning(){return this.warningText?r.c`<wui-text variant="sm-regular" color="warning">${this.warningText}</wui-text>`:null}dispatchInputChangeEvent(){this.dispatchEvent(new CustomEvent("inputChange",{detail:this.inputElementRef.value?.value,bubbles:!0,composed:!0}))}};u.styles=[n.e,n.j,d],l([(0,s.f)()],u.prototype,"icon",void 0),l([(0,s.f)({type:Boolean})],u.prototype,"disabled",void 0),l([(0,s.f)({type:Boolean})],u.prototype,"loading",void 0),l([(0,s.f)()],u.prototype,"placeholder",void 0),l([(0,s.f)()],u.prototype,"type",void 0),l([(0,s.f)()],u.prototype,"value",void 0),l([(0,s.f)()],u.prototype,"errorText",void 0),l([(0,s.f)()],u.prototype,"warningText",void 0),l([(0,s.f)()],u.prototype,"onSubmit",void 0),l([(0,s.f)()],u.prototype,"size",void 0),l([(0,s.f)({attribute:!1})],u.prototype,"onKeyDown",void 0),u=l([(0,i.f)("wui-input-text")],u),e.s([],10232)},60589,86492,e=>{"use strict";var t=e.i(18444);let{I:r}=t.e;var s=e.i(26964);let o=(e,t)=>{let r=e._$AN;if(void 0===r)return!1;for(let e of r)e._$AO?.(t,!1),o(e,t);return!0},a=e=>{let t,r;do{if(void 0===(t=e._$AM))break;(r=t._$AN).delete(e),e=t}while(0===r?.size)},n=e=>{for(let t;t=e._$AM;e=t){let r=t._$AN;if(void 0===r)t._$AN=r=new Set;else if(r.has(e))break;r.add(e),d(t)}};function i(e){void 0!==this._$AN?(a(this),this._$AM=e,n(this)):this._$AM=e}function c(e,t=!1,r=0){let s=this._$AH,n=this._$AN;if(void 0!==n&&0!==n.size)if(t)if(Array.isArray(s))for(let e=r;e<s.length;e++)o(s[e],!1),a(s[e]);else null!=s&&(o(s,!1),a(s));else o(this,e)}let d=e=>{e.type==s.x.CHILD&&(e._$AP??=c,e._$AQ??=i)};class l extends s.C{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,r){super._$AT(e,t,r),n(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(o(this,e),a(this))}setValue(e){if(void 0===this._$Ct.strings)this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}class u{}let h=new WeakMap,p=(0,s.l)(class extends l{render(e){return t.i}update(e,[r]){let s=r!==this.G;return s&&this.rt(void 0),(s||this.lt!==this.ct)&&(this.G=r,this.ht=e.options?.host,this.rt(this.ct=e.element)),t.i}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){let t=this.ht??globalThis,r=h.get(t);void 0===r&&(r=new WeakMap,h.set(t,r)),void 0!==r.get(this.G)&&this.G.call(this.ht,void 0),r.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?h.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});e.s(["J",0,()=>new u,"C",0,p],86492),e.s([],60589)},59148,e=>{"use strict";var t=e.i(16417),r=e.i(51501);e.s(["f",0,function({key:e,methods:s,name:o,request:a,retryCount:n=3,retryDelay:i=150,timeout:c,type:d},l){let u=(0,r.f)();return{config:{key:e,methods:s,name:o,request:a,retryCount:n,retryDelay:i,timeout:c,type:d},request:(0,t.f)(a,{methods:s,retryCount:n,retryDelay:i,uid:u}),value:l}}])},21313,e=>{"use strict";var t=e.i(66858),r=e.i(33936),s=e.i(10433),o=e.i(10239),a=e.i(703),n=e.i(51501),i=e.i(59148);let c=0,d=new WeakMap;e.s(["f",0,function(e,l={}){let{batch:u,fetchFn:h,fetchOptions:p,key:f="http",maxResponseBodySize:m,methods:g,name:w="HTTP JSON-RPC",onFetchRequest:y,onFetchResponse:b,retryDelay:v,raw:x}=l,$=(0,n.f)();return({chain:n,retryCount:E,timeout:k})=>{let{batchSize:S=1e3,wait:T=0}="object"==typeof u?u:{},A=l.retryCount??E,C=k??l.timeout??1e4,P=e||n?.rpcUrls.default.http[0];if(!P)throw new r.f;let R=(0,o.f)(P,{fetchFn:h,fetchOptions:p,maxResponseBodySize:m,onRequest:y,onResponse:b,timeout:C});return(0,i.f)({key:f,methods:g,name:w,async request({method:e,params:r},o){let n={method:e,params:r},i=o?.signal?{signal:o.signal}:void 0,{schedule:l}=(0,s.f)({id:`${$}.${P}.${function(e){if(!e)return"default";let t=d.get(e);if(void 0!==t)return t;let r=c++;return d.set(e,r),r}(o?.signal)}`,wait:T,shouldSplitBatch:e=>e>S,fn:async e=>{let t=e.map(e=>({...e,id:a.f.take()})),r=await R.request({body:t,fetchOptions:i}),s=new Map(t.map(({id:e})=>[String(e),void 0])),o=[];for(let e of r){let t=String(e.id);s.has(t)?s.set(t,e):o.push(e)}return t.map(({id:e})=>s.get(String(e))??o.shift()??{jsonrpc:"2.0",id:e,error:{code:-32603,message:"Missing response for request."}})}}),h=async e=>u?l(e):[await R.request({body:e,fetchOptions:i})],[{error:p,result:f}]=await h(n).catch(e=>{if(x&&e instanceof t.V)return[{error:e.cause,result:void 0}];throw e});if(x)return{error:p,result:f};if(p)throw new t.V({body:n,error:p,url:P});return f},retryCount:A,retryDelay:v,timeout:C,type:"http"},{fetchOptions:p,url:P})}}])},52621,e=>{"use strict";let t="2.58.8",r={getDocsUrl:({docsBaseUrl:e,docsPath:t="",docsSlug:r})=>t?`${e??"https://viem.sh"}${t}${r?`#${r}`:""}`:void 0,version:`viem@${t}`};e.s(["f",0,class e extends Error{details;docsPath;metaMessages;shortMessage;version;name="BaseError";constructor(s,o={}){let a=o.cause instanceof e?o.cause.details:o.cause?.message?o.cause.message:o.details,n=o.cause instanceof e&&o.cause.docsPath||o.docsPath,i=r.getDocsUrl?.({...o,docsPath:n});super([s||"An error occurred.","",...o.metaMessages?[...o.metaMessages,""]:[],...i?[`Docs: ${i}`]:[],...a?[`Details: ${a}`]:[],...r.version?[`Version: ${r.version}`]:[]].join("\n"),o.cause?{cause:o.cause}:void 0),this.details=a,this.docsPath=n,this.metaMessages=o.metaMessages,this.name=o.name??this.name,this.shortMessage=s,this.version=t}walk(e){return function e(t,r){return r?.(t)?t:t&&"object"==typeof t&&"cause"in t&&void 0!==t.cause?e(t.cause,r):r?null:t}(this,e)}}],52621)},58806,e=>{"use strict";var t=e.i(64968),r=e.i(52621);class s extends r.f{static code=3;static nodeMessage=/execution reverted|gas required exceeds allowance/;constructor({cause:e,message:t}={}){let r=t?.replace("execution reverted: ","")?.replace("execution reverted","");super(`Execution reverted ${r?`with reason: ${r}`:"for an unknown reason"}.`,{cause:e,name:"ExecutionRevertedError"})}}class o extends r.f{static nodeMessage=/max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/;constructor({cause:e,maxFeePerGas:r}={}){super(`The fee cap (\`maxFeePerGas\`${"bigint"==typeof r?` = ${(0,t.f)(r)} gwei`:""}) cannot be higher than the maximum allowed value (2^256-1).`,{cause:e,name:"FeeCapTooHighError"})}}class a extends r.f{static nodeMessage=/max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/;constructor({cause:e,maxFeePerGas:r}={}){super(`The fee cap (\`maxFeePerGas\`${"bigint"==typeof r?` = ${(0,t.f)(r)} gwei`:""}) cannot be lower than the block base fee.`,{cause:e,name:"FeeCapTooLowError"})}}class n extends r.f{static nodeMessage=/nonce too high/;constructor({cause:e,nonce:t}={}){super(`Nonce provided for the transaction ${t?`(${t}) `:""}is higher than the next one expected.`,{cause:e,name:"NonceTooHighError"})}}class i extends r.f{static nodeMessage=/nonce too low|transaction already imported|already known/;constructor({cause:e,nonce:t}={}){super(`Nonce provided for the transaction ${t?`(${t}) `:""}is lower than the current nonce of the account.
Try increasing the nonce or find the latest nonce with \`getTransactionCount\`.`,{cause:e,name:"NonceTooLowError"})}}class c extends r.f{static nodeMessage=/nonce has max value/;constructor({cause:e,nonce:t}={}){super(`Nonce provided for the transaction ${t?`(${t}) `:""}exceeds the maximum allowed nonce.`,{cause:e,name:"NonceMaxValueError"})}}class d extends r.f{static nodeMessage=/insufficient funds|exceeds transaction sender account balance|outoffunds/;constructor({cause:e}={}){super("The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account.",{cause:e,metaMessages:["This error could arise when the account does not have enough funds to:"," - pay for the total gas fee,"," - pay for the value to send."," ","The cost of the transaction is calculated as `gas * gas fee + value`, where:"," - `gas` is the amount of gas needed for transaction to execute,"," - `gas fee` is the gas fee,"," - `value` is the amount of ether to send to the recipient."],name:"InsufficientFundsError"})}}class l extends r.f{static nodeMessage=/intrinsic gas too high|gas limit reached/;constructor({cause:e,gas:t}={}){super(`The amount of gas ${t?`(${t}) `:""}provided for the transaction exceeds the limit allowed for the block.`,{cause:e,name:"IntrinsicGasTooHighError"})}}class u extends r.f{static nodeMessage=/intrinsic gas too low/;constructor({cause:e,gas:t}={}){super(`The amount of gas ${t?`(${t}) `:""}provided for the transaction is too low.`,{cause:e,name:"IntrinsicGasTooLowError"})}}class h extends r.f{static nodeMessage=/transaction type not valid/;constructor({cause:e}){super("The transaction type is not supported for this chain.",{cause:e,name:"TransactionTypeNotSupportedError"})}}class p extends r.f{static nodeMessage=/max priority fee per gas higher than max fee per gas|tip higher than fee cap/;constructor({cause:e,maxPriorityFeePerGas:r,maxFeePerGas:s}={}){super(`The provided tip (\`maxPriorityFeePerGas\`${"bigint"==typeof r?` = ${(0,t.f)(r)} gwei`:""}) cannot be higher than the fee cap (\`maxFeePerGas\`${"bigint"==typeof s?` = ${(0,t.f)(s)} gwei`:""}).`,{cause:e,name:"TipAboveFeeCapError"})}}class f extends r.f{constructor({cause:e}){super(`An error occurred while executing: ${e?.shortMessage}`,{cause:e,name:"UnknownNodeError"})}}e.s(["s",0,s,"k",0,o,"L",0,a,"y",0,d,"D",0,l,"m",0,u,"G",0,c,"e",0,n,"q",0,i,"M",0,p,"N",0,h,"b",0,f])},66858,e=>{"use strict";var t=e.i(75853),r=e.i(52621),s=e.i(36368);class o extends r.f{body;headers;status;url;constructor({body:e,cause:r,details:o,headers:a,status:n,url:i}){super("HTTP request failed.",{cause:r,details:o,metaMessages:[n&&`Status: ${n}`,`URL: ${(0,s.p)(i)}`,e&&`Request body: ${(0,t.f)(e)}`].filter(Boolean),name:"HttpRequestError"}),this.body=e,this.headers=a,this.status=n,this.url=i}}class a extends r.f{maxSize;size;constructor({maxSize:e,size:t}){super("HTTP response body exceeded the size limit.",{metaMessages:[`Max: ${e} bytes`,`Received: ${t} bytes`],name:"ResponseBodyTooLargeError"}),this.maxSize=e,this.size=t}}r.f;class n extends r.f{code;data;headers;status;url;constructor({body:e,error:r,headers:o,status:a,url:n}){super("RPC Request failed.",{cause:r,details:r.message,metaMessages:[a&&`Status: ${a}`,`URL: ${(0,s.p)(n)}`,`Request body: ${(0,t.f)(e)}`].filter(Boolean),name:"RpcRequestError"}),this.code=r.code,this.data=r.data,this.headers=o,this.status=a,this.url=n}}r.f;class i extends r.f{url;constructor({body:e,url:r}){super("The request took too long to respond.",{details:"The request timed out.",metaMessages:[`URL: ${(0,s.p)(r)}`,`Request body: ${(0,t.f)(e)}`],name:"TimeoutError"}),this.url=r}}e.s(["y",0,o,"S",0,a,"V",0,n,"t",0,i])},1262,61379,e=>{"use strict";var t=e.i(52621),r=e.i(66858);class s extends t.f{code;constructor(e,{code:t,docsPath:s,metaMessages:o,name:a,shortMessage:n}){super(n,{cause:e,docsPath:s,metaMessages:o||e?.metaMessages,name:a||"RpcError"}),this.name=a||e.name,this.code=e instanceof r.V?e.code:t??-1}}class o extends s{data;constructor(e,t){super(e,t),this.data=t.data}}class a extends s{static code=-32700;constructor(e){super(e,{code:a.code,name:"ParseRpcError",shortMessage:"Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."})}}class n extends s{static code=-32600;constructor(e){super(e,{code:n.code,name:"InvalidRequestRpcError",shortMessage:"JSON is not a valid request object."})}}class i extends s{static code=-32601;constructor(e,{method:t}={}){super(e,{code:i.code,name:"MethodNotFoundRpcError",shortMessage:`The method${t?` "${t}"`:""} does not exist / is not available.`})}}class c extends s{static code=-32602;constructor(e){super(e,{code:c.code,name:"InvalidParamsRpcError",shortMessage:"Invalid parameters were provided to the RPC method.\nDouble check you have provided the correct parameters."})}}class d extends s{static code=-32603;constructor(e){super(e,{code:d.code,name:"InternalRpcError",shortMessage:"An internal error was received."})}}class l extends s{static code=-32e3;constructor(e){super(e,{code:l.code,name:"InvalidInputRpcError",shortMessage:"Missing or invalid parameters.\nDouble check you have provided the correct parameters."})}}class u extends s{name="ResourceNotFoundRpcError";static code=-32001;constructor(e){super(e,{code:u.code,name:"ResourceNotFoundRpcError",shortMessage:"Requested resource not found."})}}class h extends s{static code=-32002;constructor(e){super(e,{code:h.code,name:"ResourceUnavailableRpcError",shortMessage:"Requested resource not available."})}}class p extends s{static code=-32003;constructor(e){super(e,{code:p.code,name:"TransactionRejectedRpcError",shortMessage:"Transaction creation failed."})}}class f extends s{static code=-32004;constructor(e,{method:t}={}){super(e,{code:f.code,name:"MethodNotSupportedRpcError",shortMessage:`Method${t?` "${t}"`:""} is not supported.`})}}class m extends s{static code=-32005;constructor(e){super(e,{code:m.code,name:"LimitExceededRpcError",shortMessage:"Request exceeds defined limit."})}}class g extends s{static code=-32006;constructor(e){super(e,{code:g.code,name:"JsonRpcVersionUnsupportedError",shortMessage:"Version of JSON-RPC protocol is not supported."})}}class w extends o{static code=4001;constructor(e){super(e,{code:w.code,name:"UserRejectedRequestError",shortMessage:"User rejected the request."})}}class y extends o{static code=4100;constructor(e){super(e,{code:y.code,name:"UnauthorizedProviderError",shortMessage:"The requested method and/or account has not been authorized by the user."})}}class b extends o{static code=4200;constructor(e,{method:t}={}){super(e,{code:b.code,name:"UnsupportedProviderMethodError",shortMessage:`The Provider does not support the requested method${t?` " ${t}"`:""}.`})}}class v extends o{static code=4900;constructor(e){super(e,{code:v.code,name:"ProviderDisconnectedError",shortMessage:"The Provider is disconnected from all chains."})}}class x extends o{static code=4901;constructor(e){super(e,{code:x.code,name:"ChainDisconnectedError",shortMessage:"The Provider is not connected to the requested chain."})}}class $ extends o{static code=4902;constructor(e){super(e,{code:$.code,name:"SwitchChainError",shortMessage:"An error occurred when attempting to switch chain."})}}class E extends o{static code=5700;constructor(e){super(e,{code:E.code,name:"UnsupportedNonOptionalCapabilityError",shortMessage:"This Wallet does not support a capability that was not marked as optional."})}}class k extends o{static code=5710;constructor(e){super(e,{code:k.code,name:"UnsupportedChainIdError",shortMessage:"This Wallet does not support the requested chain ID."})}}class S extends o{static code=5720;constructor(e){super(e,{code:S.code,name:"DuplicateIdError",shortMessage:"There is already a bundle submitted with this ID."})}}class T extends o{static code=5730;constructor(e){super(e,{code:T.code,name:"UnknownBundleIdError",shortMessage:"This bundle id is unknown / has not been submitted"})}}class A extends o{static code=5740;constructor(e){super(e,{code:A.code,name:"BundleTooLargeError",shortMessage:"The call bundle is too large for the Wallet to process."})}}class C extends o{static code=5750;constructor(e){super(e,{code:C.code,name:"AtomicReadyWalletRejectedUpgradeError",shortMessage:"The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."})}}class P extends o{static code=5760;constructor(e){super(e,{code:P.code,name:"AtomicityNotSupportedError",shortMessage:"The wallet does not support atomic execution but the request requires it."})}}class R extends o{static code=7e3;constructor(e){super(e,{code:R.code,name:"WalletConnectSessionSettlementError",shortMessage:"WalletConnect session settlement failed."})}}e.s(["Z",0,C,"T",0,P,"Y",0,A,"r",0,x,"a",0,S,"D",0,d,"L",0,l,"u",0,c,"P",0,n,"J",0,g,"H",0,m,"X",0,i,"b",0,f,"Q",0,a,"p",0,v,"V",0,u,"j",0,h,"S",0,$,"g",0,p,"$",0,y,"s",0,T,"U",0,class extends s{constructor(e){super(e,{name:"UnknownRpcError",shortMessage:"An unknown RPC error occurred."})}},"d",0,k,"E",0,E,"q",0,b,"k",0,w,"B",0,R],1262);var U=e.i(36368);async function M(e,{signal:t}={}){return new Promise((r,s)=>{if(t?.aborted)return void s((0,U.l)(t));let o=()=>t?.removeEventListener("abort",n),a=setTimeout(()=>{o(),r()},Math.min(e,0x7fffffff)),n=()=>{clearTimeout(a),o(),s((0,U.l)(t))};t?.addEventListener("abort",n,{once:!0})})}e.s(["f",0,M],61379)},33936,703,10239,e=>{"use strict";var t=e.i(52621);class r extends t.f{constructor(){super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.",{docsPath:"/mathumo/docs/clients/intro",name:"UrlRequiredError"})}}e.s(["f",0,r],33936);var s=e.i(66858),o=e.i(36368),a=e.i(82180),n=e.i(61093),i=e.i(75853);let c={current:0,take(){return this.current++},reset(){this.current=0}};e.s(["f",0,c],703);let d=Error("timed out");function l(e){return"number"==typeof e?.error?.code&&"string"==typeof e?.error?.message}e.s(["f",0,function(e,t={}){let{url:r,headers:u}=function(e){try{let t=new URL(e),r=(()=>{if(t.username){let e=`${decodeURIComponent(t.username)}:${decodeURIComponent(t.password)}`;return t.username="",t.password="",{url:t.toString(),headers:{Authorization:`Basic ${btoa(e)}`}}}})();return{url:t.toString(),...r}}catch{return{url:e}}}(e);return{async request(e){let{body:h,fetchFn:p=t.fetchFn??fetch,maxResponseBodySize:f=t.maxResponseBodySize??0xa00000,onRequest:m=t.onRequest,onResponse:g=t.onResponse,timeout:w=t.timeout??1e4}=e,y={...t.fetchOptions??{},...e.fetchOptions??{}},{headers:b,method:v,signal:x}=y;try{let e,{response:t,responseBody:o}=await (0,n.f)(async({signal:e})=>{let{signal:t,cleanup:s}=(0,a.q)([x,w>0?e:null]);try{let e={};for(let t of[u,{"Content-Type":"application/json"},b])new Headers(t).forEach((t,r)=>{e[r]=t});let s={...y,body:Array.isArray(h)?(0,i.f)(h.map(e=>({jsonrpc:"2.0",id:e.id??c.take(),...e}))):(0,i.f)({jsonrpc:"2.0",id:h.id??c.take(),...h}),headers:e,method:v||"POST",signal:t},o=(m&&await m(new Request(r,s),s))??{...s,url:r},n=await p(o.url??r,o);g&&await g(n);let d=await (0,a.t)(n,{maxResponseBodySize:f});return{response:n,responseBody:d}}finally{s()}},{errorInstance:d,timeout:w,signal:!0});if(t.headers.get("Content-Type")?.startsWith("application/json"))e=JSON.parse(o);else{e=o;try{e=JSON.parse(e||"{}")}catch(r){if(t.ok)throw r;e={error:e}}}let E=Array.isArray(h)&&Array.isArray(e)&&1===e.length?e[0]:e;if(!t.ok){if(l(E))throw new s.V({body:h,error:E.error,headers:t.headers,status:t.status,url:r});throw new s.y({body:h,details:(0,i.f)(e.error)||t.statusText,headers:t.headers,status:t.status,url:r})}if(!Array.isArray(h)||!h.length){var $;if($=e,"object"!=typeof $||null===$||!("result"in $)&&!("error"in $))throw Error("Invalid JSON-RPC response: expected an object with a result or error.");return e}if(Array.isArray(e)&&e.length>=h.length)return e;if(!l(E))throw Error(`Expected ${h.length} responses to batch request.`);return h.map(({id:e})=>({...E,id:e??E.id}))}catch(e){if(x?.aborted)throw(0,o.l)(x);if(e===d)throw new s.t({body:h,url:r});if((0,o.c)(e)||e instanceof s.y||e instanceof s.S||e instanceof s.V||e instanceof s.t)throw e;throw new s.y({body:h,cause:e,url:r})}}}}],10239)},36368,e=>{"use strict";e.s(["l",0,function(e){if(e?.reason)return e.reason;if("function"==typeof DOMException)return new DOMException("This operation was aborted","AbortError");let t=Error("This operation was aborted");return t.name="AbortError",t},"m",0,e=>e,"p",0,e=>{try{let t=new URL(e);if(!t.username&&!t.password)return e;return t.username="",t.password="",t.toString()}catch{return e}},"c",0,function(e){return"object"==typeof e&&null!==e&&"name"in e&&"AbortError"===e.name}])},16417,e=>{"use strict";var t=e.i(52621),r=e.i(66858),s=e.i(1262),o=e.i(36368),a=e.i(387),n=e.i(39793),i=e.i(75853);function c(e){if(e instanceof t.f)return e.walk(e=>e instanceof r.y||e instanceof r.V)}e.s(["f",0,function(e,r={}){return async(d,l={})=>{let{dedupe:u=!1,methods:h,retryDelay:p=150,retryCount:f=3,signal:m,uid:g}={...r,...l},{method:w}=d;if(h?.exclude?.includes(w)||h?.include&&!h.include.includes(w))throw new s.b(Error("method not supported"),{method:w});if(m?.aborted)throw(0,o.l)(m);let y=u?function(e,t=0){let r=0xdeadbeef^t,s=0x41c6ce57^t;for(let t=0;t<e.length;t++){let o=e.charCodeAt(t);r=Math.imul(r^o,0x9e3779b1),s=Math.imul(s^o,0x5f356495)}return r=Math.imul(r^r>>>16,0x85ebca6b)^Math.imul(s^s>>>16,0xc2b2ae35),(0x100000000*(2097151&(s=Math.imul(s^s>>>16,0x85ebca6b)^Math.imul(r^r>>>16,0xc2b2ae35)))+(r>>>0)).toString(36)}(`${g}.${(0,i.f)(d)}`):void 0;return(0,a.f)(()=>(0,n.f)(async()=>{try{return await e(d,m?{signal:m}:void 0)}catch(e){if(m?.aborted)throw(0,o.l)(m);if((0,o.c)(e))throw e;switch(e.code){case s.Q.code:throw new s.Q(e);case s.P.code:throw new s.P(e);case s.X.code:throw new s.X(e,{method:d.method});case s.u.code:throw new s.u(e);case s.D.code:throw new s.D(e);case s.L.code:throw new s.L(e);case s.V.code:throw new s.V(e);case s.j.code:throw new s.j(e);case s.g.code:throw new s.g(e);case s.b.code:throw new s.b(e,{method:d.method});case s.H.code:throw new s.H(e);case s.J.code:throw new s.J(e);case s.k.code:throw new s.k(e);case s.$.code:throw new s.$(e);case s.q.code:throw new s.q(e);case s.p.code:throw new s.p(e);case s.r.code:throw new s.r(e);case s.S.code:throw new s.S(e);case s.E.code:throw new s.E(e);case s.d.code:throw new s.d(e);case s.a.code:throw new s.a(e);case s.s.code:throw new s.s(e);case s.Y.code:throw new s.Y(e);case s.Z.code:throw new s.Z(e);case s.T.code:throw new s.T(e);case 5e3:throw new s.k(e);case s.B.code:throw new s.B(e);default:if(e instanceof t.f)throw e;throw new s.U(e)}}},{delay:({count:e,error:t})=>{let r=c(t)?.headers?.get("Retry-After");if(r){let e=Number.parseInt(r,10);if(!Number.isNaN(e))return 1e3*e;let t=Date.parse(r)-Date.now();if(t>0)return t}return~~(1<<e)*p},retryCount:f,signal:m,shouldRetry:({error:e})=>(function(e){if((0,o.c)(e))return!1;let t=c(e)?.status;if("code"in e&&"number"==typeof e.code){if(-1===e.code||e.code===s.H.code||e.code===s.D.code||429===e.code||-32007===e.code)return!0;if(e.code===s.X.code||e.code===s.b.code||!t)return!1}return!t||403===t||408===t||413===t||429===t||500===t||502===t||503===t||504===t||!1})(e)}),{enabled:u,id:y})}}])},82180,61093,e=>{"use strict";var t=e.i(66858);async function r(e,{maxResponseBodySize:s}){if(!1===s)return e.text();let o=e.headers.get("Content-Length");if(o){let r=Number(o);if(r>s)throw await e.body?.cancel(),new t.S({maxSize:s,size:r})}if(!e.body){let r=await e.text(),o=new TextEncoder().encode(r).length;if(o>s)throw new t.S({maxSize:s,size:o});return r}let a=e.body.getReader(),n=new TextDecoder,i="",c=0;try{for(;;){let{done:e,value:r}=await a.read();if(e)break;if((c+=r.byteLength)>s)throw await a.cancel(),new t.S({maxSize:s,size:c});i+=n.decode(r,{stream:!0})}return i+=n.decode()}finally{a.releaseLock()}}e.s(["q",0,function(e){let t=e.filter(e=>!!e);if(t.length<2)return{signal:t[0]??null,cleanup:()=>{}};let r=new AbortController,s=()=>{o(),r.abort(t.find(e=>e.aborted)?.reason)},o=()=>{for(let e of t)e.removeEventListener("abort",s)};for(let e of t){if(e.aborted){o(),r.abort(e.reason);break}e.addEventListener("abort",s)}return{signal:r.signal,cleanup:o}},"t",0,r],82180);var s=e.i(36368);e.s(["f",0,function(e,{errorInstance:t=Error("timed out"),timeout:r,signal:o}){return new Promise((a,n)=>{(async()=>{let i,c=new AbortController;try{r>0&&(i=setTimeout(()=>{o?c.abort():n(t)},r)),a(await e({signal:c?.signal||null}))}catch(e){if(c?.signal.aborted&&(0,s.c)(e))return void n(t);n(e)}finally{clearTimeout(i)}})()})}],61093)},96924,e=>{"use strict";class t extends Map{maxSize;constructor(e){super(),this.maxSize=e}get(e){let t=super.get(e);return super.has(e)&&(super.delete(e),super.set(e,t)),t}set(e,t){if(super.has(e)&&super.delete(e),super.set(e,t),this.maxSize&&this.size>this.maxSize){let e=super.keys().next().value;void 0!==e&&super.delete(e)}return this}}e.s(["f",0,t])},10433,4316,e=>{"use strict";function t(){let e=()=>void 0,t=()=>void 0;return{promise:new Promise((r,s)=>{e=r,t=s}),resolve:e,reject:t}}e.s(["f",0,t],4316);let r=new Map,s=new Map;e.s(["f",0,function({fn:e,getSize:o=()=>1,id:a,shouldSplitBatch:n,wait:i=0,sort:c}){let d=async()=>{let t=r.get(a)?.items??[];l();let s=t.map(({args:e})=>e);0!==s.length&&new Promise(t=>t(e(s))).then(e=>{c&&Array.isArray(e)&&e.sort(c);for(let r=0;r<t.length;r++){let{resolve:s}=t[r];s?.([e[r],e])}}).catch(e=>{for(let r=0;r<t.length;r++){let{reject:s}=t[r];s?.(e)}})},l=()=>{clearTimeout(s.get(a)),s.delete(a),r.delete(a)};return{flush:l,async schedule(e){let{promise:c,resolve:l,reject:u}=t(),h=o(e),p=r.get(a);p&&n?.(p.size+h)&&d();let f=r.get(a);return f?(f.items.push({args:e,resolve:l,reject:u}),f.size+=h):(r.set(a,{items:[{args:e,resolve:l,reject:u}],size:h}),s.set(a,setTimeout(d,i))),c}}}],10433)},387,e=>{"use strict";let t=new(e.i(96924)).f(8192);e.s(["f",0,function(e,{enabled:r=!0,id:s}){if(!r||!s)return e();let o=t.get(s);if(o)return o;let a=e().finally(()=>t.delete(s));return t.set(s,a),a}])},39793,e=>{"use strict";var t=e.i(36368),r=e.i(61379);e.s(["f",0,function(e,{delay:s=100,retryCount:o=2,shouldRetry:a=()=>!0,signal:n}={}){return new Promise((i,c)=>{let d=()=>c((0,t.l)(n));n?.addEventListener("abort",d,{once:!0});let l=async({count:d=0}={})=>{if(n?.aborted)return void c((0,t.l)(n));let u=async({error:e})=>{let t="function"==typeof s?s({count:d,error:e}):s;if(t)try{await (0,r.f)(t,{signal:n})}catch(e){c(e);return}return l({count:d+1})};try{let t=await e();i(t)}catch(e){if(n?.aborted)return void c((0,t.l)(n));if((0,t.c)(e))return void c(e);if(d<o&&await a({count:d,error:e}))return u({error:e});c(e)}};l().catch(c).finally(()=>n?.removeEventListener("abort",d))})}])},75853,e=>{"use strict";e.s(["f",0,(e,t,r)=>JSON.stringify(e,(e,r)=>{let s="bigint"==typeof r?r.toString():r;return"function"==typeof t?t(e,s):s},r)])},51501,e=>{"use strict";let t,r=256;e.s(["f",0,function(e=11){if(!t||r+e>512){t="",r=0;for(let e=0;e<256;e++)t+=(256+256*Math.random()|0).toString(16).substring(1)}return t.substring(r,r+++e)}])},64968,e=>{"use strict";var t=e.i(77976);e.s(["f",0,function(e,r="wei"){return t.C(e,r)}])}]);