(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,12753,87474,7402,e=>{"use strict";e.s(["f",0,{numericInputKeyDown(e,t,o){let i=e.metaKey||e.ctrlKey,a=e.key,r=a.toLocaleLowerCase(),n=","===a,s="."===a,c=a>="0"&&a<="9";i||"a"!==r&&"c"!==r&&"v"!==r&&"x"!==r||e.preventDefault(),"0"!==t||n||s||"0"!==a||e.preventDefault(),"0"===t&&c&&(o(a),e.preventDefault()),(n||s)&&(t||(o("0."),e.preventDefault()),(t?.includes(".")||t?.includes(","))&&e.preventDefault()),c||["Backspace","Meta","Ctrl","a","A","c","C","x","X","v","V","ArrowLeft","ArrowRight","Tab"].includes(a)||s||n||e.preventDefault()}}],12753),e.i(95126);var t=e.i(41449),o=e.i(18444);e.i(75353);var i=e.i(72072),a=e.i(1908),r=e.i(51011);e.i(29521),e.i(19179),e.i(54650);var n=e.i(22900),s=e.i(19967),c=e.i(50139);let l=c.m`
  :host {
    width: 100%;
    height: 60px;
    min-height: 60px;
  }

  :host > wui-flex {
    cursor: pointer;
    height: 100%;
    display: flex;
    column-gap: ${({spacing:e})=>e["3"]};
    padding: ${({spacing:e})=>e["2"]};
    padding-right: ${({spacing:e})=>e["4"]};
    width: 100%;
    background-color: transparent;
    border-radius: ${({borderRadius:e})=>e["4"]};
    color: ${({tokens:e})=>e.theme.foregroundSecondary};
    transition:
      background-color ${({durations:e})=>e.lg}
        ${({easings:e})=>e["ease-out-power-2"]},
      opacity ${({durations:e})=>e.lg} ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color, opacity;
  }

  @media (hover: hover) and (pointer: fine) {
    :host > wui-flex:hover {
      background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    }

    :host > wui-flex:active {
      background-color: ${({tokens:e})=>e.core.glass010};
    }
  }

  :host([disabled]) > wui-flex {
    opacity: 0.6;
  }

  :host([disabled]) > wui-flex:hover {
    background-color: transparent;
  }

  :host > wui-flex > wui-flex {
    flex: 1;
  }

  :host > wui-flex > wui-image,
  :host > wui-flex > .token-item-image-placeholder {
    width: 40px;
    max-width: 40px;
    height: 40px;
    border-radius: ${({borderRadius:e})=>e["20"]};
    position: relative;
  }

  :host > wui-flex > .token-item-image-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :host > wui-flex > wui-image::after,
  :host > wui-flex > .token-item-image-placeholder::after {
    position: absolute;
    content: '';
    inset: 0;
    box-shadow: inset 0 0 0 1px ${({tokens:e})=>e.core.glass010};
    border-radius: ${({borderRadius:e})=>e["8"]};
  }

  button > wui-icon-box[data-variant='square-blue'] {
    border-radius: ${({borderRadius:e})=>e["2"]};
    position: relative;
    border: none;
    width: 36px;
    height: 36px;
  }
`;var d=function(e,t,o,i){var a,r=arguments.length,n=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,i);else for(var s=e.length-1;s>=0;s--)(a=e[s])&&(n=(r<3?a(n):r>3?a(t,o,n):a(t,o))||n);return r>3&&n&&Object.defineProperty(t,o,n),n};let u=class extends t.f{constructor(){super(),this.observer=new IntersectionObserver(()=>void 0),this.imageSrc=void 0,this.name=void 0,this.symbol=void 0,this.price=void 0,this.amount=void 0,this.visible=!1,this.imageError=!1,this.observer=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?this.visible=!0:this.visible=!1})},{threshold:.1})}firstUpdated(){this.observer.observe(this)}disconnectedCallback(){this.observer.disconnect()}render(){if(!this.visible)return null;let e=this.amount&&this.price?r.f.multiply(this.price,this.amount)?.toFixed(3):null;return o.c`
      <wui-flex alignItems="center">
        ${this.visualTemplate()}
        <wui-flex flexDirection="column" gap="1">
          <wui-flex justifyContent="space-between">
            <wui-text variant="md-medium" color="primary" lineClamp="1">${this.name}</wui-text>
            ${e?o.c`
                  <wui-text variant="md-medium" color="primary">
                    $${r.f.formatNumberToLocalString(e,3)}
                  </wui-text>
                `:null}
          </wui-flex>
          <wui-flex justifyContent="space-between">
            <wui-text variant="sm-regular" color="secondary" lineClamp="1">${this.symbol}</wui-text>
            ${this.amount?o.c`<wui-text variant="sm-regular" color="secondary">
                  ${r.f.formatNumberToLocalString(this.amount,5)}
                </wui-text>`:null}
          </wui-flex>
        </wui-flex>
      </wui-flex>
    `}visualTemplate(){return this.imageError?o.c`<wui-flex class="token-item-image-placeholder">
        <wui-icon name="image" color="inherit"></wui-icon>
      </wui-flex>`:this.imageSrc?o.c`<wui-image
        width="40"
        height="40"
        src=${this.imageSrc}
        @onLoadError=${this.imageLoadError}
      ></wui-image>`:null}imageLoadError(){this.imageError=!0}};u.styles=[n.e,n.j,l],d([(0,i.f)()],u.prototype,"imageSrc",void 0),d([(0,i.f)()],u.prototype,"name",void 0),d([(0,i.f)()],u.prototype,"symbol",void 0),d([(0,i.f)()],u.prototype,"price",void 0),d([(0,i.f)()],u.prototype,"amount",void 0),d([(0,a.f)()],u.prototype,"visible",void 0),d([(0,a.f)()],u.prototype,"imageError",void 0),u=d([(0,s.f)("wui-token-list-item")],u),e.s([],87474);var m=t;e.i(49087);let g=c.m`
  :host {
    width: 100%;
  }

  :host > wui-flex {
    cursor: pointer;
    height: 100%;
    width: 100%;
    display: flex;
    column-gap: ${({spacing:e})=>e["3"]};
    padding: ${({spacing:e})=>e["2"]};
    padding-right: ${({spacing:e})=>e["4"]};
  }

  wui-flex {
    display: flex;
    flex: 1;
  }
`,p=class extends m.f{render(){return o.c`
      <wui-flex alignItems="center">
        <wui-shimmer width="40px" height="40px"></wui-shimmer>
        <wui-flex flexDirection="column" gap="1">
          <wui-shimmer width="72px" height="16px" borderRadius="4xs"></wui-shimmer>
          <wui-shimmer width="148px" height="14px" borderRadius="4xs"></wui-shimmer>
        </wui-flex>
        <wui-flex flexDirection="column" gap="1" alignItems="flex-end">
          <wui-shimmer width="24px" height="12px" borderRadius="4xs"></wui-shimmer>
          <wui-shimmer width="32px" height="12px" borderRadius="4xs"></wui-shimmer>
        </wui-flex>
      </wui-flex>
    `}};p.styles=[n.e,g],p=function(e,t,o,i){var a,r=arguments.length,n=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,i);else for(var s=e.length-1;s>=0;s--)(a=e[s])&&(n=(r<3?a(n):r>3?a(t,o,n):a(t,o))||n);return r>3&&n&&Object.defineProperty(t,o,n),n}([(0,s.f)("wui-token-list-item-loader")],p),e.s([],7402)},43954,e=>{"use strict";var t=e.i(57478),o=e.i(33302),i=e.i(51011),a=e.i(83423),r=e.i(25535),n=e.i(97580),s=e.i(88651),c=e.i(32713),l=e.i(7629),d=e.i(56461);let u={getGasPriceInEther:(e,t)=>Number(t*e)/1e18,getGasPriceInUSD(e,t,o){let a=u.getGasPriceInEther(t,o);return i.f.bigNumber(e).times(a).toNumber()},getPriceImpact({sourceTokenAmount:e,sourceTokenPriceInUSD:t,toTokenPriceInUSD:o,toTokenAmount:a}){let r=i.f.bigNumber(e).times(t),n=i.f.bigNumber(a).times(o);return r.minus(n).div(r).times(100).toNumber()},getMaxSlippage(e,t){let o=i.f.bigNumber(e).div(100);return i.f.multiply(t,o).toNumber()},getProviderFee:(e,t=.0085)=>i.f.bigNumber(e).times(t).toString(),isInsufficientNetworkTokenForGas:(e,t)=>!!i.f.bigNumber(e).eq(0)||i.f.bigNumber(i.f.bigNumber(t||"0")).gt(e),isInsufficientSourceTokenForSwap(e,t,o){let a=o?.find(e=>e.address===t)?.quantity?.numeric;return i.f.bigNumber(a||"0").lt(e)}};var m=e.i(42261),g=e.i(52414),p=e.i(80389),f=e.i(32383),h=e.i(51116),k=e.i(60226),w=e.i(36845),T=e.i(98673),b=e.i(42374);let v={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,switchingTokens:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:c.W.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0},y=(0,t.s)({...v}),x={state:y,subscribe:e=>(0,t.i)(y,()=>e(y)),subscribeKey:(e,t)=>(0,o.T)(y,e,t),getParams(){let e=f.f.state.activeChain,t=f.f.getAccountData(e)?.caipAddress??f.f.state.activeCaipAddress,o=l.f.getPlainAddress(t),r=(0,s.f)(),n=k.f.getConnectorId(f.f.state.activeChain);if(!o)throw Error("No address found to swap the tokens from.");let c=!y.toToken?.address||!y.toToken?.decimals,d=!y.sourceToken?.address||!y.sourceToken?.decimals||!i.f.bigNumber(y.sourceTokenAmount).gt(0),u=!y.sourceTokenAmount;return{networkAddress:r,fromAddress:o,fromCaipAddress:t,sourceTokenAddress:y.sourceToken?.address,toTokenAddress:y.toToken?.address,toTokenAmount:y.toTokenAmount,toTokenDecimals:y.toToken?.decimals,sourceTokenAmount:y.sourceTokenAmount,sourceTokenDecimals:y.sourceToken?.decimals,invalidToToken:c,invalidSourceToken:d,invalidSourceTokenAmount:u,availableToSwap:t&&!c&&!d&&!u,isAuthConnector:n===a.f.CONNECTOR_ID.AUTH}},async setSourceToken(e){if(!e){y.sourceToken=e,y.sourceTokenAmount="",y.sourceTokenPriceInUSD=0;return}y.sourceToken=e,await A.setTokenPrice(e.address,"sourceToken")},setSourceTokenAmount(e){y.sourceTokenAmount=e},async setToToken(e){if(!e){y.toToken=e,y.toTokenAmount="",y.toTokenPriceInUSD=0;return}y.toToken=e,await A.setTokenPrice(e.address,"toToken")},setToTokenAmount(e){y.toTokenAmount=e?i.f.toFixed(e,6):""},async setTokenPrice(e,t){let o=y.tokensPriceMap[e]||0;o||(y.loadingPrices=!0,o=await A.getAddressPrice(e)),"sourceToken"===t?y.sourceTokenPriceInUSD=o:"toToken"===t&&(y.toTokenPriceInUSD=o),y.loadingPrices&&(y.loadingPrices=!1),A.getParams().availableToSwap&&!y.switchingTokens&&A.swapTokens()},async switchTokens(){if(!y.initializing&&y.initialized&&!y.switchingTokens){y.switchingTokens=!0;try{let e=y.toToken?{...y.toToken}:void 0,t=y.sourceToken?{...y.sourceToken}:void 0,o=e&&""===y.toTokenAmount?"1":y.toTokenAmount;A.setSourceTokenAmount(o),A.setToTokenAmount(""),await A.setSourceToken(e),await A.setToToken(t),y.switchingTokens=!1,A.swapTokens()}catch(e){throw y.switchingTokens=!1,e}}},resetState(){y.myTokensWithBalance=v.myTokensWithBalance,y.tokensPriceMap=v.tokensPriceMap,y.initialized=v.initialized,y.initializing=v.initializing,y.switchingTokens=v.switchingTokens,y.sourceToken=v.sourceToken,y.sourceTokenAmount=v.sourceTokenAmount,y.sourceTokenPriceInUSD=v.sourceTokenPriceInUSD,y.toToken=v.toToken,y.toTokenAmount=v.toTokenAmount,y.toTokenPriceInUSD=v.toTokenPriceInUSD,y.networkPrice=v.networkPrice,y.networkTokenSymbol=v.networkTokenSymbol,y.networkBalanceInUSD=v.networkBalanceInUSD,y.inputError=v.inputError},resetValues(){let{networkAddress:e}=A.getParams(),t=y.tokens?.find(t=>t.address===e);A.setSourceToken(t),A.setToToken(void 0)},getApprovalLoadingState:()=>y.loadingApprovalTransaction,clearError(){y.transactionError=void 0},async initializeState(){if(!y.initializing){if(y.initializing=!0,!y.initialized)try{await A.fetchTokens(),y.initialized=!0}catch(e){y.initialized=!1,b.f.showError("Failed to initialize swap"),T.f.goBack()}y.initializing=!1}},async fetchTokens(){let{networkAddress:e}=A.getParams();await A.getNetworkTokenPrice(),await A.getMyTokensWithBalance();let t=y.myTokensWithBalance?.find(t=>t.address===e);t&&(y.networkTokenSymbol=t.symbol,A.setSourceToken(t),A.setSourceTokenAmount("0"))},async getTokenList(){let e=f.f.state.activeCaipNetwork?.caipNetworkId;if(y.caipNetworkId!==e||!y.tokens)try{y.tokensLoading=!0;let t=await d.f.getTokenList(e);y.tokens=t,y.caipNetworkId=e,y.popularTokens=t.sort((e,t)=>e.symbol<t.symbol?-1:+(e.symbol>t.symbol));let o=(e&&c.W.SUGGESTED_TOKENS_BY_CHAIN?.[e]||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e),i=(c.W.SWAP_SUGGESTED_TOKENS||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e).filter(e=>!o.some(t=>t.address===e.address));y.suggestedTokens=[...o,...i]}catch(e){y.tokens=[],y.popularTokens=[],y.suggestedTokens=[]}finally{y.tokensLoading=!1}},async getAddressPrice(e){let t=y.tokensPriceMap[e];if(t)return t;let o=await p.f.fetchTokenPrice({addresses:[e]}),i=o?.fungibles||[],a=[...y.tokens||[],...y.myTokensWithBalance||[]],r=a?.find(t=>t.address===e)?.symbol,n=parseFloat((i.find(e=>e.symbol.toLowerCase()===r?.toLowerCase())?.price||0).toString());return y.tokensPriceMap[e]=n,n},async getNetworkTokenPrice(){let{networkAddress:e}=A.getParams(),t=await p.f.fetchTokenPrice({addresses:[e]}).catch(()=>(b.f.showError("Failed to fetch network token price"),{fungibles:[]})),o=t.fungibles?.[0],i=o?.price.toString()||"0";y.tokensPriceMap[e]=parseFloat(i),y.networkTokenSymbol=o?.symbol||"",y.networkPrice=i},async getMyTokensWithBalance(e){let t=await n.f.getMyTokensWithBalance({forceUpdate:e,caipNetwork:f.f.state.activeCaipNetwork,address:f.f.getAccountData()?.address}),o=d.f.mapBalancesToSwapTokens(t);o&&(await A.getInitialGasPrice(),A.setBalances(o))},setBalances(e){let{networkAddress:t}=A.getParams(),o=f.f.state.activeCaipNetwork;if(!o)return;let a=e.find(e=>e.address===t);e.forEach(e=>{y.tokensPriceMap[e.address]=e.price||0}),y.myTokensWithBalance=e.filter(e=>e.address.startsWith(o.caipNetworkId)),y.networkBalanceInUSD=a?i.f.multiply(a.quantity.numeric,a.price).toString():"0"},async getInitialGasPrice(){let e=await d.f.fetchGasPrice();if(!e)return{gasPrice:null,gasPriceInUSD:null};switch(f.f.state?.activeCaipNetwork?.chainNamespace){case a.f.CHAIN.SOLANA:return y.gasFee=e.standard??"0",y.gasPriceInUSD=i.f.multiply(e.standard,y.networkPrice).div(1e9).toNumber(),{gasPrice:BigInt(y.gasFee),gasPriceInUSD:Number(y.gasPriceInUSD)};case a.f.CHAIN.EVM:default:let t=e.standard??"0",o=BigInt(t),r=BigInt(15e4),n=u.getGasPriceInUSD(y.networkPrice,r,o);return y.gasFee=t,y.gasPriceInUSD=n,{gasPrice:o,gasPriceInUSD:n}}},async swapTokens(){let e=f.f.getAccountData()?.address,t=y.sourceToken,o=y.toToken,a=i.f.bigNumber(y.sourceTokenAmount).gt(0);if(a||A.setToTokenAmount(""),!o||!t||y.loadingPrices||!a||!e)return;y.loadingQuote=!0;let r=i.f.bigNumber(y.sourceTokenAmount).times(10**t.decimals).round(0).toFixed(0);try{let a=await p.f.fetchSwapQuote({userAddress:e,from:t.address,to:o.address,gasPrice:y.gasFee,amount:r.toString()});y.loadingQuote=!1;let n=a?.quotes?.[0]?.toAmount;if(!n)return void g.f.open({displayMessage:"Incorrect amount",debugMessage:"Please enter a valid amount"},"error");let s=i.f.bigNumber(n).div(10**o.decimals).toString();A.setToTokenAmount(s),A.hasInsufficientToken(y.sourceTokenAmount,t.address)?y.inputError="Insufficient balance":(y.inputError=void 0,A.setTransactionDetails())}catch(t){let e=await d.f.handleSwapError(t);y.loadingQuote=!1,y.inputError=e||"Insufficient balance"}},async getTransaction(){let{fromCaipAddress:e,availableToSwap:t}=A.getParams(),o=y.sourceToken,i=y.toToken;if(e&&t&&o&&i&&!y.loadingQuote)try{let t;return y.loadingBuildTransaction=!0,t=await d.f.fetchSwapAllowance({userAddress:e,tokenAddress:o.address,sourceTokenAmount:y.sourceTokenAmount,sourceTokenDecimals:o.decimals})?await A.createSwapTransaction():await A.createAllowanceTransaction(),y.loadingBuildTransaction=!1,y.fetchError=!1,t}catch(e){T.f.goBack(),b.f.showError("Failed to check allowance"),y.loadingBuildTransaction=!1,y.approvalTransaction=void 0,y.swapTransaction=void 0,y.fetchError=!0;return}},async createAllowanceTransaction(){let{fromCaipAddress:e,sourceTokenAddress:t,toTokenAddress:o}=A.getParams();if(e&&o){if(!t)throw Error("createAllowanceTransaction - No source token address found.");try{let i=await p.f.generateApproveCalldata({from:t,to:o,userAddress:e}),a=l.f.getPlainAddress(i.tx.from);if(!a)throw Error("SwapController:createAllowanceTransaction - address is required");let r={data:i.tx.data,to:a,gasPrice:BigInt(i.tx.eip155.gasPrice),value:BigInt(i.tx.value),toAmount:y.toTokenAmount};return y.swapTransaction=void 0,y.approvalTransaction={data:r.data,to:r.to,gasPrice:r.gasPrice,value:r.value,toAmount:r.toAmount},{data:r.data,to:r.to,gasPrice:r.gasPrice,value:r.value,toAmount:r.toAmount}}catch(e){T.f.goBack(),b.f.showError("Failed to create approval transaction"),y.approvalTransaction=void 0,y.swapTransaction=void 0,y.fetchError=!0;return}}},async createSwapTransaction(){let{networkAddress:e,fromCaipAddress:t,sourceTokenAmount:o}=A.getParams(),i=y.sourceToken,a=y.toToken;if(!t||!o||!i||!a)return;let r=h.f.parseUnits(o,i.decimals)?.toString();try{let o=i.address===e,n=await p.f.generateSwapCalldata({userAddress:t,from:i.address,to:a.address,amount:r,disableEstimate:!0}),s=BigInt(n.tx.eip155.gas),c=BigInt(n.tx.eip155.gasPrice);if(o&&r){let o=y.myTokensWithBalance?.find(t=>t.address===e);if(o){let e=parseInt(o.quantity.decimals,10),l=h.f.parseUnits(o.quantity.numeric,e)??0n,d=s*c;if(BigInt(r)+d>l){let e=l>d?l-d:0n;e>0n&&(n=await p.f.generateSwapCalldata({userAddress:t,from:i.address,to:a.address,amount:e.toString(),disableEstimate:!0}),r=e.toString(),s=BigInt(n.tx.eip155.gas),c=BigInt(n.tx.eip155.gasPrice))}}}let d=l.f.getPlainAddress(n.tx.to);if(!d)throw Error("SwapController:createSwapTransaction - address is required");let m={data:n.tx.data,to:d,gas:s,gasPrice:c,value:o?BigInt(r??"0"):BigInt("0"),toAmount:y.toTokenAmount};return y.gasPriceInUSD=u.getGasPriceInUSD(y.networkPrice,s,c),y.approvalTransaction=void 0,y.swapTransaction=m,m}catch(e){T.f.goBack(),b.f.showError("Failed to create transaction"),y.approvalTransaction=void 0,y.swapTransaction=void 0,y.fetchError=!0;return}},onEmbeddedWalletApprovalSuccess(){b.f.showLoading("Approve limit increase in your wallet"),T.f.replace("SwapPreview")},async sendTransactionForApproval(e){let{fromAddress:t,isAuthConnector:o}=A.getParams();y.loadingApprovalTransaction=!0,o?T.f.pushTransactionStack({onSuccess:A.onEmbeddedWalletApprovalSuccess}):b.f.showLoading("Approve limit increase in your wallet");try{await h.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:a.f.CHAIN.EVM}),await A.swapTokens(),await A.getTransaction(),y.approvalTransaction=void 0,y.loadingApprovalTransaction=!1}catch(e){y.transactionError=e?.displayMessage,y.loadingApprovalTransaction=!1,b.f.showError(e?.displayMessage||"Transaction error"),w.f.sendEvent({type:"track",event:"SWAP_APPROVAL_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:f.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(a.f.CHAIN.EVM)===r.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}},async sendTransactionForSwap(e){if(!e)return;let{fromAddress:t,toTokenAmount:o,isAuthConnector:n}=A.getParams();y.loadingTransaction=!0;let c=`Swapping ${y.sourceToken?.symbol} to ${i.f.formatNumberToLocalString(o,3)} ${y.toToken?.symbol}`,l=`Swapped ${y.sourceToken?.symbol} to ${i.f.formatNumberToLocalString(o,3)} ${y.toToken?.symbol}`;n?T.f.pushTransactionStack({onSuccess(){T.f.replace("Account"),b.f.showLoading(c),x.resetState()}}):b.f.showLoading("Confirm transaction in your wallet");try{let o=[y.sourceToken?.address,y.toToken?.address].join(","),i=await h.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:a.f.CHAIN.EVM});return y.loadingTransaction=!1,b.f.showSuccess(l),w.f.sendEvent({type:"track",event:"SWAP_SUCCESS",properties:{network:f.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(a.f.CHAIN.EVM)===r.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),x.resetState(),n||T.f.replace("Account"),x.getMyTokensWithBalance(o),i}catch(e){y.transactionError=e?.displayMessage,y.loadingTransaction=!1,b.f.showError(e?.displayMessage||"Transaction error"),w.f.sendEvent({type:"track",event:"SWAP_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:f.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(a.f.CHAIN.EVM)===r.P.ACCOUNT_TYPES.SMART_ACCOUNT}});return}},hasInsufficientToken:(e,t)=>u.isInsufficientSourceTokenForSwap(e,t,y.myTokensWithBalance),setTransactionDetails(){let{toTokenAddress:e,toTokenDecimals:t}=A.getParams();e&&t&&(y.gasPriceInUSD=u.getGasPriceInUSD(y.networkPrice,BigInt(y.gasFee),BigInt(15e4)),y.priceImpact=u.getPriceImpact({sourceTokenAmount:y.sourceTokenAmount,sourceTokenPriceInUSD:y.sourceTokenPriceInUSD,toTokenPriceInUSD:y.toTokenPriceInUSD,toTokenAmount:y.toTokenAmount}),y.maxSlippage=u.getMaxSlippage(y.slippage,y.toTokenAmount),y.providerFee=u.getProviderFee(y.sourceTokenAmount))}},A=(0,m.O)(x);e.s(["f",0,A],43954)},37857,e=>{"use strict";e.i(95126);var t=e.i(41449),o=e.i(18444);e.i(75353);var i=e.i(72072);e.i(67695),e.i(29521),e.i(49087),e.i(19179),e.i(54650);var a=e.i(22900),r=e.i(19967),n=e.i(50139);let s=n.m`
  button {
    display: block;
    display: flex;
    align-items: center;
    padding: ${({spacing:e})=>e[1]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-text {
    padding-left: ${({spacing:e})=>e[1]};
    padding-right: ${({spacing:e})=>e[1]};
  }

  .left-icon-container {
    width: 24px;
    height: 24px;
    justify-content: center;
    align-items: center;
  }

  .left-image-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .chain-image {
    position: absolute;
    border: 1px solid ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='lg'] {
    height: 32px;
  }

  button[data-size='md'] {
    height: 28px;
  }

  button[data-size='sm'] {
    height: 24px;
  }

  button[data-size='lg'] .token-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .token-image {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .token-image {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .left-icon-container {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .left-icon-container {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .left-icon-container {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .chain-image {
    width: 12px;
    height: 12px;
    bottom: 2px;
    right: -4px;
  }

  button[data-size='md'] .chain-image {
    width: 10px;
    height: 10px;
    bottom: 2px;
    right: -4px;
  }

  button[data-size='sm'] .chain-image {
    width: 8px;
    height: 8px;
    bottom: 2px;
    right: -3px;
  }

  /* -- Focus states --------------------------------------------------- */
  button:focus-visible:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:e})=>e.core.foregroundAccent040};
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) {
    button:hover:enabled,
    button:active:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }
  }

  /* -- Disabled states --------------------------------------------------- */
  button:disabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    opacity: 0.5;
  }
`;var c=function(e,t,o,i){var a,r=arguments.length,n=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,i);else for(var s=e.length-1;s>=0;s--)(a=e[s])&&(n=(r<3?a(n):r>3?a(t,o,n):a(t,o))||n);return r>3&&n&&Object.defineProperty(t,o,n),n};let l={lg:"lg-regular",md:"lg-regular",sm:"md-regular"},d={lg:"lg",md:"md",sm:"sm"},u=class extends t.f{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.text="",this.loading=!1}render(){return this.loading?o.c` <wui-flex alignItems="center" gap="01" padding="01">
        <wui-shimmer width="20px" height="20px"></wui-shimmer>
        <wui-shimmer width="32px" height="18px" borderRadius="4xs"></wui-shimmer>
      </wui-flex>`:o.c`
      <button ?disabled=${this.disabled} data-size=${this.size}>
        ${this.imageTemplate()} ${this.textTemplate()}
      </button>
    `}imageTemplate(){if(this.imageSrc&&this.chainImageSrc)return o.c`<wui-flex class="left-image-container">
        <wui-image src=${this.imageSrc} class="token-image"></wui-image>
        <wui-image src=${this.chainImageSrc} class="chain-image"></wui-image>
      </wui-flex>`;if(this.imageSrc)return o.c`<wui-image src=${this.imageSrc} class="token-image"></wui-image>`;let e=d[this.size];return o.c`<wui-flex class="left-icon-container">
      <wui-icon size=${e} name="networkPlaceholder"></wui-icon>
    </wui-flex>`}textTemplate(){let e=l[this.size];return o.c`<wui-text color="primary" variant=${e}
      >${this.text}</wui-text
    >`}};u.styles=[a.e,a.j,s],c([(0,i.f)()],u.prototype,"size",void 0),c([(0,i.f)()],u.prototype,"imageSrc",void 0),c([(0,i.f)()],u.prototype,"chainImageSrc",void 0),c([(0,i.f)({type:Boolean})],u.prototype,"disabled",void 0),c([(0,i.f)()],u.prototype,"text",void 0),c([(0,i.f)({type:Boolean})],u.prototype,"loading",void 0),u=c([(0,r.f)("wui-token-button")],u),e.s([],37857)}]);