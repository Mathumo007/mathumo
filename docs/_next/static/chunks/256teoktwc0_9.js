(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,43954,e=>{"use strict";var t=e.i(57478),i=e.i(33302),n=e.i(51011),o=e.i(83423),r=e.i(25535),a=e.i(97580),s=e.i(88651),c=e.i(32713),l=e.i(7629),u=e.i(56461);let d={getGasPriceInEther:(e,t)=>Number(t*e)/1e18,getGasPriceInUSD(e,t,i){let o=d.getGasPriceInEther(t,i);return n.f.bigNumber(e).times(o).toNumber()},getPriceImpact({sourceTokenAmount:e,sourceTokenPriceInUSD:t,toTokenPriceInUSD:i,toTokenAmount:o}){let r=n.f.bigNumber(e).times(t),a=n.f.bigNumber(o).times(i);return r.minus(a).div(r).times(100).toNumber()},getMaxSlippage(e,t){let i=n.f.bigNumber(e).div(100);return n.f.multiply(t,i).toNumber()},getProviderFee:(e,t=.0085)=>n.f.bigNumber(e).times(t).toString(),isInsufficientNetworkTokenForGas:(e,t)=>!!n.f.bigNumber(e).eq(0)||n.f.bigNumber(n.f.bigNumber(t||"0")).gt(e),isInsufficientSourceTokenForSwap(e,t,i){let o=i?.find(e=>e.address===t)?.quantity?.numeric;return n.f.bigNumber(o||"0").lt(e)}};var p=e.i(42261),f=e.i(52414),h=e.i(80389),m=e.i(32383),g=e.i(51116),w=e.i(60226),k=e.i(36845),v=e.i(98673),b=e.i(42374);let y={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,switchingTokens:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:c.W.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0},T=(0,t.s)({...y}),x={state:T,subscribe:e=>(0,t.i)(T,()=>e(T)),subscribeKey:(e,t)=>(0,i.T)(T,e,t),getParams(){let e=m.f.state.activeChain,t=m.f.getAccountData(e)?.caipAddress??m.f.state.activeCaipAddress,i=l.f.getPlainAddress(t),r=(0,s.f)(),a=w.f.getConnectorId(m.f.state.activeChain);if(!i)throw Error("No address found to swap the tokens from.");let c=!T.toToken?.address||!T.toToken?.decimals,u=!T.sourceToken?.address||!T.sourceToken?.decimals||!n.f.bigNumber(T.sourceTokenAmount).gt(0),d=!T.sourceTokenAmount;return{networkAddress:r,fromAddress:i,fromCaipAddress:t,sourceTokenAddress:T.sourceToken?.address,toTokenAddress:T.toToken?.address,toTokenAmount:T.toTokenAmount,toTokenDecimals:T.toToken?.decimals,sourceTokenAmount:T.sourceTokenAmount,sourceTokenDecimals:T.sourceToken?.decimals,invalidToToken:c,invalidSourceToken:u,invalidSourceTokenAmount:d,availableToSwap:t&&!c&&!u&&!d,isAuthConnector:a===o.f.CONNECTOR_ID.AUTH}},async setSourceToken(e){if(!e){T.sourceToken=e,T.sourceTokenAmount="",T.sourceTokenPriceInUSD=0;return}T.sourceToken=e,await A.setTokenPrice(e.address,"sourceToken")},setSourceTokenAmount(e){T.sourceTokenAmount=e},async setToToken(e){if(!e){T.toToken=e,T.toTokenAmount="",T.toTokenPriceInUSD=0;return}T.toToken=e,await A.setTokenPrice(e.address,"toToken")},setToTokenAmount(e){T.toTokenAmount=e?n.f.toFixed(e,6):""},async setTokenPrice(e,t){let i=T.tokensPriceMap[e]||0;i||(T.loadingPrices=!0,i=await A.getAddressPrice(e)),"sourceToken"===t?T.sourceTokenPriceInUSD=i:"toToken"===t&&(T.toTokenPriceInUSD=i),T.loadingPrices&&(T.loadingPrices=!1),A.getParams().availableToSwap&&!T.switchingTokens&&A.swapTokens()},async switchTokens(){if(!T.initializing&&T.initialized&&!T.switchingTokens){T.switchingTokens=!0;try{let e=T.toToken?{...T.toToken}:void 0,t=T.sourceToken?{...T.sourceToken}:void 0,i=e&&""===T.toTokenAmount?"1":T.toTokenAmount;A.setSourceTokenAmount(i),A.setToTokenAmount(""),await A.setSourceToken(e),await A.setToToken(t),T.switchingTokens=!1,A.swapTokens()}catch(e){throw T.switchingTokens=!1,e}}},resetState(){T.myTokensWithBalance=y.myTokensWithBalance,T.tokensPriceMap=y.tokensPriceMap,T.initialized=y.initialized,T.initializing=y.initializing,T.switchingTokens=y.switchingTokens,T.sourceToken=y.sourceToken,T.sourceTokenAmount=y.sourceTokenAmount,T.sourceTokenPriceInUSD=y.sourceTokenPriceInUSD,T.toToken=y.toToken,T.toTokenAmount=y.toTokenAmount,T.toTokenPriceInUSD=y.toTokenPriceInUSD,T.networkPrice=y.networkPrice,T.networkTokenSymbol=y.networkTokenSymbol,T.networkBalanceInUSD=y.networkBalanceInUSD,T.inputError=y.inputError},resetValues(){let{networkAddress:e}=A.getParams(),t=T.tokens?.find(t=>t.address===e);A.setSourceToken(t),A.setToToken(void 0)},getApprovalLoadingState:()=>T.loadingApprovalTransaction,clearError(){T.transactionError=void 0},async initializeState(){if(!T.initializing){if(T.initializing=!0,!T.initialized)try{await A.fetchTokens(),T.initialized=!0}catch(e){T.initialized=!1,b.f.showError("Failed to initialize swap"),v.f.goBack()}T.initializing=!1}},async fetchTokens(){let{networkAddress:e}=A.getParams();await A.getNetworkTokenPrice(),await A.getMyTokensWithBalance();let t=T.myTokensWithBalance?.find(t=>t.address===e);t&&(T.networkTokenSymbol=t.symbol,A.setSourceToken(t),A.setSourceTokenAmount("0"))},async getTokenList(){let e=m.f.state.activeCaipNetwork?.caipNetworkId;if(T.caipNetworkId!==e||!T.tokens)try{T.tokensLoading=!0;let t=await u.f.getTokenList(e);T.tokens=t,T.caipNetworkId=e,T.popularTokens=t.sort((e,t)=>e.symbol<t.symbol?-1:+(e.symbol>t.symbol));let i=(e&&c.W.SUGGESTED_TOKENS_BY_CHAIN?.[e]||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e),n=(c.W.SWAP_SUGGESTED_TOKENS||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e).filter(e=>!i.some(t=>t.address===e.address));T.suggestedTokens=[...i,...n]}catch(e){T.tokens=[],T.popularTokens=[],T.suggestedTokens=[]}finally{T.tokensLoading=!1}},async getAddressPrice(e){let t=T.tokensPriceMap[e];if(t)return t;let i=await h.f.fetchTokenPrice({addresses:[e]}),n=i?.fungibles||[],o=[...T.tokens||[],...T.myTokensWithBalance||[]],r=o?.find(t=>t.address===e)?.symbol,a=parseFloat((n.find(e=>e.symbol.toLowerCase()===r?.toLowerCase())?.price||0).toString());return T.tokensPriceMap[e]=a,a},async getNetworkTokenPrice(){let{networkAddress:e}=A.getParams(),t=await h.f.fetchTokenPrice({addresses:[e]}).catch(()=>(b.f.showError("Failed to fetch network token price"),{fungibles:[]})),i=t.fungibles?.[0],n=i?.price.toString()||"0";T.tokensPriceMap[e]=parseFloat(n),T.networkTokenSymbol=i?.symbol||"",T.networkPrice=n},async getMyTokensWithBalance(e){let t=await a.f.getMyTokensWithBalance({forceUpdate:e,caipNetwork:m.f.state.activeCaipNetwork,address:m.f.getAccountData()?.address}),i=u.f.mapBalancesToSwapTokens(t);i&&(await A.getInitialGasPrice(),A.setBalances(i))},setBalances(e){let{networkAddress:t}=A.getParams(),i=m.f.state.activeCaipNetwork;if(!i)return;let o=e.find(e=>e.address===t);e.forEach(e=>{T.tokensPriceMap[e.address]=e.price||0}),T.myTokensWithBalance=e.filter(e=>e.address.startsWith(i.caipNetworkId)),T.networkBalanceInUSD=o?n.f.multiply(o.quantity.numeric,o.price).toString():"0"},async getInitialGasPrice(){let e=await u.f.fetchGasPrice();if(!e)return{gasPrice:null,gasPriceInUSD:null};switch(m.f.state?.activeCaipNetwork?.chainNamespace){case o.f.CHAIN.SOLANA:return T.gasFee=e.standard??"0",T.gasPriceInUSD=n.f.multiply(e.standard,T.networkPrice).div(1e9).toNumber(),{gasPrice:BigInt(T.gasFee),gasPriceInUSD:Number(T.gasPriceInUSD)};case o.f.CHAIN.EVM:default:let t=e.standard??"0",i=BigInt(t),r=BigInt(15e4),a=d.getGasPriceInUSD(T.networkPrice,r,i);return T.gasFee=t,T.gasPriceInUSD=a,{gasPrice:i,gasPriceInUSD:a}}},async swapTokens(){let e=m.f.getAccountData()?.address,t=T.sourceToken,i=T.toToken,o=n.f.bigNumber(T.sourceTokenAmount).gt(0);if(o||A.setToTokenAmount(""),!i||!t||T.loadingPrices||!o||!e)return;T.loadingQuote=!0;let r=n.f.bigNumber(T.sourceTokenAmount).times(10**t.decimals).round(0).toFixed(0);try{let o=await h.f.fetchSwapQuote({userAddress:e,from:t.address,to:i.address,gasPrice:T.gasFee,amount:r.toString()});T.loadingQuote=!1;let a=o?.quotes?.[0]?.toAmount;if(!a)return void f.f.open({displayMessage:"Incorrect amount",debugMessage:"Please enter a valid amount"},"error");let s=n.f.bigNumber(a).div(10**i.decimals).toString();A.setToTokenAmount(s),A.hasInsufficientToken(T.sourceTokenAmount,t.address)?T.inputError="Insufficient balance":(T.inputError=void 0,A.setTransactionDetails())}catch(t){let e=await u.f.handleSwapError(t);T.loadingQuote=!1,T.inputError=e||"Insufficient balance"}},async getTransaction(){let{fromCaipAddress:e,availableToSwap:t}=A.getParams(),i=T.sourceToken,n=T.toToken;if(e&&t&&i&&n&&!T.loadingQuote)try{let t;return T.loadingBuildTransaction=!0,t=await u.f.fetchSwapAllowance({userAddress:e,tokenAddress:i.address,sourceTokenAmount:T.sourceTokenAmount,sourceTokenDecimals:i.decimals})?await A.createSwapTransaction():await A.createAllowanceTransaction(),T.loadingBuildTransaction=!1,T.fetchError=!1,t}catch(e){v.f.goBack(),b.f.showError("Failed to check allowance"),T.loadingBuildTransaction=!1,T.approvalTransaction=void 0,T.swapTransaction=void 0,T.fetchError=!0;return}},async createAllowanceTransaction(){let{fromCaipAddress:e,sourceTokenAddress:t,toTokenAddress:i}=A.getParams();if(e&&i){if(!t)throw Error("createAllowanceTransaction - No source token address found.");try{let n=await h.f.generateApproveCalldata({from:t,to:i,userAddress:e}),o=l.f.getPlainAddress(n.tx.from);if(!o)throw Error("SwapController:createAllowanceTransaction - address is required");let r={data:n.tx.data,to:o,gasPrice:BigInt(n.tx.eip155.gasPrice),value:BigInt(n.tx.value),toAmount:T.toTokenAmount};return T.swapTransaction=void 0,T.approvalTransaction={data:r.data,to:r.to,gasPrice:r.gasPrice,value:r.value,toAmount:r.toAmount},{data:r.data,to:r.to,gasPrice:r.gasPrice,value:r.value,toAmount:r.toAmount}}catch(e){v.f.goBack(),b.f.showError("Failed to create approval transaction"),T.approvalTransaction=void 0,T.swapTransaction=void 0,T.fetchError=!0;return}}},async createSwapTransaction(){let{networkAddress:e,fromCaipAddress:t,sourceTokenAmount:i}=A.getParams(),n=T.sourceToken,o=T.toToken;if(!t||!i||!n||!o)return;let r=g.f.parseUnits(i,n.decimals)?.toString();try{let i=n.address===e,a=await h.f.generateSwapCalldata({userAddress:t,from:n.address,to:o.address,amount:r,disableEstimate:!0}),s=BigInt(a.tx.eip155.gas),c=BigInt(a.tx.eip155.gasPrice);if(i&&r){let i=T.myTokensWithBalance?.find(t=>t.address===e);if(i){let e=parseInt(i.quantity.decimals,10),l=g.f.parseUnits(i.quantity.numeric,e)??0n,u=s*c;if(BigInt(r)+u>l){let e=l>u?l-u:0n;e>0n&&(a=await h.f.generateSwapCalldata({userAddress:t,from:n.address,to:o.address,amount:e.toString(),disableEstimate:!0}),r=e.toString(),s=BigInt(a.tx.eip155.gas),c=BigInt(a.tx.eip155.gasPrice))}}}let u=l.f.getPlainAddress(a.tx.to);if(!u)throw Error("SwapController:createSwapTransaction - address is required");let p={data:a.tx.data,to:u,gas:s,gasPrice:c,value:i?BigInt(r??"0"):BigInt("0"),toAmount:T.toTokenAmount};return T.gasPriceInUSD=d.getGasPriceInUSD(T.networkPrice,s,c),T.approvalTransaction=void 0,T.swapTransaction=p,p}catch(e){v.f.goBack(),b.f.showError("Failed to create transaction"),T.approvalTransaction=void 0,T.swapTransaction=void 0,T.fetchError=!0;return}},onEmbeddedWalletApprovalSuccess(){b.f.showLoading("Approve limit increase in your wallet"),v.f.replace("SwapPreview")},async sendTransactionForApproval(e){let{fromAddress:t,isAuthConnector:i}=A.getParams();T.loadingApprovalTransaction=!0,i?v.f.pushTransactionStack({onSuccess:A.onEmbeddedWalletApprovalSuccess}):b.f.showLoading("Approve limit increase in your wallet");try{await g.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:o.f.CHAIN.EVM}),await A.swapTokens(),await A.getTransaction(),T.approvalTransaction=void 0,T.loadingApprovalTransaction=!1}catch(e){T.transactionError=e?.displayMessage,T.loadingApprovalTransaction=!1,b.f.showError(e?.displayMessage||"Transaction error"),k.f.sendEvent({type:"track",event:"SWAP_APPROVAL_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:m.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(o.f.CHAIN.EVM)===r.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}},async sendTransactionForSwap(e){if(!e)return;let{fromAddress:t,toTokenAmount:i,isAuthConnector:a}=A.getParams();T.loadingTransaction=!0;let c=`Swapping ${T.sourceToken?.symbol} to ${n.f.formatNumberToLocalString(i,3)} ${T.toToken?.symbol}`,l=`Swapped ${T.sourceToken?.symbol} to ${n.f.formatNumberToLocalString(i,3)} ${T.toToken?.symbol}`;a?v.f.pushTransactionStack({onSuccess(){v.f.replace("Account"),b.f.showLoading(c),x.resetState()}}):b.f.showLoading("Confirm transaction in your wallet");try{let i=[T.sourceToken?.address,T.toToken?.address].join(","),n=await g.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:o.f.CHAIN.EVM});return T.loadingTransaction=!1,b.f.showSuccess(l),k.f.sendEvent({type:"track",event:"SWAP_SUCCESS",properties:{network:m.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(o.f.CHAIN.EVM)===r.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),x.resetState(),a||v.f.replace("Account"),x.getMyTokensWithBalance(i),n}catch(e){T.transactionError=e?.displayMessage,T.loadingTransaction=!1,b.f.showError(e?.displayMessage||"Transaction error"),k.f.sendEvent({type:"track",event:"SWAP_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:m.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(o.f.CHAIN.EVM)===r.P.ACCOUNT_TYPES.SMART_ACCOUNT}});return}},hasInsufficientToken:(e,t)=>d.isInsufficientSourceTokenForSwap(e,t,T.myTokensWithBalance),setTransactionDetails(){let{toTokenAddress:e,toTokenDecimals:t}=A.getParams();e&&t&&(T.gasPriceInUSD=d.getGasPriceInUSD(T.networkPrice,BigInt(T.gasFee),BigInt(15e4)),T.priceImpact=d.getPriceImpact({sourceTokenAmount:T.sourceTokenAmount,sourceTokenPriceInUSD:T.sourceTokenPriceInUSD,toTokenPriceInUSD:T.toTokenPriceInUSD,toTokenAmount:T.toTokenAmount}),T.maxSlippage=d.getMaxSlippage(T.slippage,T.toTokenAmount),T.providerFee=d.getProviderFee(T.sourceTokenAmount))}},A=(0,p.O)(x);e.s(["f",0,A],43954)},92215,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var n=e.i(1908),o=e.i(51011),r=e.i(40168),a=e.i(32383),s=e.i(51116),c=e.i(32713),l=e.i(7629),u=e.i(20897),d=e.i(98673),p=e.i(67884),f=e.i(42374),h=e.i(43954),m=e.i(97580);e.i(57248);var g=e.i(19967);e.i(17119),e.i(58755),e.i(4750),e.i(28848);var w=t,k=e.i(72072);e.i(60589);var v=e.i(86492);e.i(23830),e.i(96075);var b=e.i(50139);let y=b.m`
  :host {
    width: 100%;
    height: 100px;
    border-radius: ${({borderRadius:e})=>e["5"]};
    border: 1px solid ${({tokens:e})=>e.theme.foregroundPrimary};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-1"]};
    will-change: background-color;
    position: relative;
  }

  :host(:hover) {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  wui-flex {
    width: 100%;
    height: fit-content;
  }

  wui-button {
    display: ruby;
    color: ${({tokens:e})=>e.theme.textPrimary};
    margin: 0 ${({spacing:e})=>e["2"]};
  }

  .instruction {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
  }

  .paste {
    display: inline-flex;
  }

  textarea {
    background: transparent;
    width: 100%;
    font-family: ${({fontFamily:e})=>e.regular};
    font-style: normal;
    font-size: ${({textSize:e})=>e.large};
    font-weight: ${({fontWeight:e})=>e.regular};
    line-height: ${({typography:e})=>e["lg-regular"].lineHeight};
    letter-spacing: ${({typography:e})=>e["lg-regular"].letterSpacing};
    color: ${({tokens:e})=>e.theme.textPrimary};
    caret-color: ${({tokens:e})=>e.core.backgroundAccentPrimary};
    box-sizing: border-box;
    -webkit-appearance: none;
    -moz-appearance: textfield;
    padding: 0px;
    border: none;
    outline: none;
    appearance: none;
    resize: none;
    overflow: hidden;
  }
`;var T=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let x=class extends w.f{constructor(){super(...arguments),this.inputElementRef=(0,v.J)(),this.instructionElementRef=(0,v.J)(),this.readOnly=!1,this.instructionHidden=!!this.value,this.pasting=!1,this.onDebouncedSearch=l.f.debounce(async e=>{if(!e.length)return void this.setReceiverAddress("");let t=a.f.state.activeChain;if(l.f.isAddress(e,t))return void this.setReceiverAddress(e);try{let t=await s.f.getEnsAddress(e);if(t){p.f.setReceiverProfileName(e),p.f.setReceiverAddress(t);let i=await s.f.getEnsAvatar(e);p.f.setReceiverProfileImageUrl(i||void 0)}}catch(t){this.setReceiverAddress(e)}finally{p.f.setLoading(!1)}})}firstUpdated(){this.value&&(this.instructionHidden=!0),this.checkHidden()}render(){return this.readOnly?i.c` <wui-flex
        flexDirection="column"
        justifyContent="center"
        gap="01"
        .padding=${["8","4","5","4"]}
      >
        <textarea
          spellcheck="false"
          ?disabled=${!0}
          autocomplete="off"
          .value=${this.value??""}
        ></textarea>
      </wui-flex>`:i.c` <wui-flex
      @click=${this.onBoxClick.bind(this)}
      flexDirection="column"
      justifyContent="center"
      gap="01"
      .padding=${["8","4","5","4"]}
    >
      <wui-text
        ${(0,v.C)(this.instructionElementRef)}
        class="instruction"
        color="secondary"
        variant="md-medium"
      >
        Type or
        <wui-button
          class="paste"
          size="md"
          variant="neutral-secondary"
          iconLeft="copy"
          @click=${this.onPasteClick.bind(this)}
        >
          <wui-icon size="sm" color="inherit" slot="iconLeft" name="copy"></wui-icon>
          Paste
        </wui-button>
        address
      </wui-text>
      <textarea
        spellcheck="false"
        ?disabled=${!this.instructionHidden}
        ${(0,v.C)(this.inputElementRef)}
        @input=${this.onInputChange.bind(this)}
        @blur=${this.onBlur.bind(this)}
        .value=${this.value??""}
        autocomplete="off"
      ></textarea>
    </wui-flex>`}async focusInput(){this.instructionElementRef.value&&(this.instructionHidden=!0,await this.toggleInstructionFocus(!1),this.instructionElementRef.value.style.pointerEvents="none",this.inputElementRef.value?.focus(),this.inputElementRef.value&&(this.inputElementRef.value.selectionStart=this.inputElementRef.value.selectionEnd=this.inputElementRef.value.value.length))}async focusInstruction(){this.instructionElementRef.value&&(this.instructionHidden=!1,await this.toggleInstructionFocus(!0),this.instructionElementRef.value.style.pointerEvents="auto",this.inputElementRef.value?.blur())}async toggleInstructionFocus(e){this.instructionElementRef.value&&await this.instructionElementRef.value.animate([{opacity:+!e},{opacity:+!!e}],{duration:100,easing:"ease",fill:"forwards"}).finished}onBoxClick(){this.value||this.instructionHidden||this.focusInput()}onBlur(){this.value||!this.instructionHidden||this.pasting||this.focusInstruction()}checkHidden(){this.instructionHidden&&this.focusInput()}async onPasteClick(){this.pasting=!0;let e=await navigator.clipboard.readText();p.f.setReceiverAddress(e),this.focusInput()}onInputChange(e){let t=e.target;this.pasting=!1,this.value=e.target?.value,t.value&&!this.instructionHidden&&this.focusInput(),p.f.setLoading(!0),this.onDebouncedSearch(t.value)}setReceiverAddress(e){p.f.setReceiverAddress(e),p.f.setReceiverProfileName(void 0),p.f.setReceiverProfileImageUrl(void 0),p.f.setLoading(!1)}};x.styles=y,T([(0,k.f)()],x.prototype,"value",void 0),T([(0,k.f)({type:Boolean})],x.prototype,"readOnly",void 0),T([(0,n.f)()],x.prototype,"instructionHidden",void 0),T([(0,n.f)()],x.prototype,"pasting",void 0),x=T([(0,g.f)("w3m-input-address")],x);var A=t,S=e.i(48486);e.i(21226),e.i(79146),e.i(37857);let P=b.m`
  :host {
    width: 100%;
    height: 100px;
    border-radius: ${({borderRadius:e})=>e["5"]};
    border: 1px solid ${({tokens:e})=>e.theme.foregroundPrimary};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-1"]};
    will-change: background-color;
    transition: all ${({easings:e})=>e["ease-out-power-1"]}
      ${({durations:e})=>e.lg};
  }

  :host(:hover) {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  wui-flex {
    width: 100%;
    height: fit-content;
  }

  wui-button {
    width: 100%;
    display: flex;
    justify-content: flex-end;
  }

  wui-input-amount {
    mask-image: linear-gradient(
      270deg,
      transparent 0px,
      transparent 8px,
      black 24px,
      black 25px,
      black 32px,
      black 100%
    );
  }

  .totalValue {
    width: 100%;
  }
`;var $=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let C=class extends A.f{constructor(){super(...arguments),this.readOnly=!1,this.isInsufficientBalance=!1}render(){let e=this.readOnly||!this.token;return i.c` <wui-flex
      flexDirection="column"
      gap="01"
      .padding=${["5","3","4","3"]}
    >
      <wui-flex alignItems="center">
        <wui-input-amount
          @inputChange=${this.onInputChange.bind(this)}
          ?disabled=${e}
          .value=${this.sendTokenAmount??""}
          ?error=${!!this.isInsufficientBalance}
        ></wui-input-amount>
        ${this.buttonTemplate()}
      </wui-flex>
      ${this.bottomTemplate()}
    </wui-flex>`}buttonTemplate(){return this.token?i.c`<wui-token-button
        text=${this.token.symbol}
        imageSrc=${this.token.iconUrl}
        @click=${this.handleSelectButtonClick.bind(this)}
      >
      </wui-token-button>`:i.c`<wui-button
      size="md"
      variant="neutral-secondary"
      @click=${this.handleSelectButtonClick.bind(this)}
      >Select token</wui-button
    >`}handleSelectButtonClick(){this.readOnly||d.f.push("WalletSendSelectToken")}sendValueTemplate(){if(!this.readOnly&&this.token&&this.sendTokenAmount){let e=this.token.price*Number(this.sendTokenAmount);return i.c`<wui-text class="totalValue" variant="sm-regular" color="secondary"
        >${e?`$${o.f.formatNumberToLocalString(e,2)}`:"Incorrect value"}</wui-text
      >`}return null}maxAmountTemplate(){return this.token?i.c` <wui-text variant="sm-regular" color="secondary">
        ${S.f.roundNumber(Number(this.token.quantity.numeric),6,5)}
      </wui-text>`:null}actionTemplate(){return this.token?i.c`<wui-link @click=${this.onMaxClick.bind(this)}>Max</wui-link>`:null}bottomTemplate(){return this.readOnly?null:i.c`<wui-flex alignItems="center" justifyContent="space-between">
      ${this.sendValueTemplate()}
      <wui-flex alignItems="center" gap="01" justifyContent="flex-end">
        ${this.maxAmountTemplate()} ${this.actionTemplate()}
      </wui-flex>
    </wui-flex>`}onInputChange(e){p.f.setTokenAmount(String(e.detail))}onMaxClick(){if(this.token){let e=Number(this.token.quantity.decimals),t=o.f.bigNumber(this.token.quantity.numeric);if(!this.token.address&&this.gasPrice){let i=65000n*BigInt(this.gasPrice),n=o.f.bigNumber(i.toString()).div(o.f.bigNumber(10).pow(e)),r=t.minus(n);p.f.setTokenAmount(r.gt(0)?r.toFixed(e,0):"0")}else p.f.setTokenAmount(t.toFixed(e,0))}}};C.styles=P,$([(0,k.f)({type:Object})],C.prototype,"token",void 0),$([(0,k.f)({type:Boolean})],C.prototype,"readOnly",void 0),$([(0,k.f)({type:String})],C.prototype,"sendTokenAmount",void 0),$([(0,k.f)({type:Boolean})],C.prototype,"isInsufficientBalance",void 0),$([(0,k.f)({type:String})],C.prototype,"gasPrice",void 0),C=$([(0,g.f)("w3m-input-token")],C);let I=b.m`
  :host {
    display: block;
  }

  wui-flex {
    position: relative;
  }

  wui-icon-box {
    width: 32px;
    height: 32px;
    border-radius: ${({borderRadius:e})=>e["10"]} !important;
    border: 4px solid ${({tokens:e})=>e.theme.backgroundPrimary};
    background: ${({tokens:e})=>e.theme.foregroundPrimary};
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 3;
  }

  wui-button {
    --local-border-radius: ${({borderRadius:e})=>e["4"]} !important;
  }

  .inputContainer {
    height: fit-content;
  }
`;var N=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let E="Insufficient Funds",R="Preview Send",B=class extends t.f{constructor(){super(),this.unsubscribe=[],this.isTryingToChooseDifferentWallet=!1,this.token=p.f.state.token,this.sendTokenAmount=p.f.state.sendTokenAmount,this.receiverAddress=p.f.state.receiverAddress,this.receiverProfileName=p.f.state.receiverProfileName,this.loading=p.f.state.loading,this.params=d.f.state.data?.send,this.caipAddress=a.f.getAccountData()?.caipAddress,this.disconnecting=!1,this.gasFee=h.f.state.gasFee,this.token&&!this.params&&(this.fetchBalances(),this.fetchNetworkPrice());let e=a.f.subscribeKey("activeCaipAddress",t=>{!t&&this.isTryingToChooseDifferentWallet&&(this.isTryingToChooseDifferentWallet=!1,u.f.open({view:"Connect",data:{redirectView:"WalletSend"}}).catch(()=>null),e())});this.unsubscribe.push(a.f.subscribeAccountStateProp("caipAddress",e=>{this.caipAddress=e}),p.f.subscribe(e=>{this.token=e.token,this.sendTokenAmount=e.sendTokenAmount,this.receiverAddress=e.receiverAddress,this.receiverProfileName=e.receiverProfileName,this.loading=e.loading}),h.f.subscribeKey("gasFee",e=>{this.gasFee=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}async firstUpdated(){await this.handleSendParameters()}render(){let e=this.getMessage(),t=!!this.params;return i.c` <wui-flex flexDirection="column" .padding=${["0","4","4","4"]}>
      <wui-flex class="inputContainer" gap="2" flexDirection="column">
        <w3m-input-token
          .token=${this.token}
          .sendTokenAmount=${this.sendTokenAmount}
          .gasPrice=${this.gasFee}
          ?readOnly=${t}
          ?isInsufficientBalance=${e===E}
        ></w3m-input-token>
        <wui-icon-box size="md" variant="secondary" icon="arrowBottom"></wui-icon-box>
        <w3m-input-address
          ?readOnly=${t}
          .value=${this.receiverProfileName?this.receiverProfileName:this.receiverAddress}
        ></w3m-input-address>
      </wui-flex>
      ${this.buttonTemplate(e)}
    </wui-flex>`}async fetchBalances(){await p.f.fetchTokenBalance(),p.f.fetchNetworkBalance()}async fetchNetworkPrice(){await h.f.getNetworkTokenPrice(),await h.f.getInitialGasPrice()}onButtonClick(){d.f.push("WalletSendPreview",{send:this.params})}onFundWalletClick(){d.f.push("FundWallet",{redirectView:"WalletSend"})}async onConnectDifferentWalletClick(){try{this.isTryingToChooseDifferentWallet=!0,this.disconnecting=!0,await s.f.disconnect()}finally{this.disconnecting=!1}}getMessage(){return this.token?this.sendTokenAmount?this.token.price&&!(Number(this.sendTokenAmount)*this.token.price)?"Incorrect Value":o.f.bigNumber(this.sendTokenAmount).gt(this.token.quantity.numeric)?E:this.receiverAddress?l.f.isAddress(this.receiverAddress,a.f.state.activeChain)?R:"Invalid Address":"Add Address":"Add Amount":"Select Token"}buttonTemplate(e){let t=!e.startsWith(R),n=e===E,o=!!this.params;return n&&!o?i.c`
        <wui-flex .margin=${["4","0","0","0"]} flexDirection="column" gap="4">
          <wui-button
            @click=${this.onFundWalletClick.bind(this)}
            size="lg"
            variant="accent-secondary"
            fullWidth
          >
            Fund Wallet
          </wui-button>

          <wui-separator data-testid="wui-separator" text="or"></wui-separator>

          <wui-button
            @click=${this.onConnectDifferentWalletClick.bind(this)}
            size="lg"
            variant="neutral-secondary"
            fullWidth
            ?loading=${this.disconnecting}
          >
            Connect a different wallet
          </wui-button>
        </wui-flex>
      `:i.c`<wui-flex .margin=${["4","0","0","0"]}>
      <wui-button
        @click=${this.onButtonClick.bind(this)}
        ?disabled=${t}
        size="lg"
        variant="accent-primary"
        ?loading=${this.loading}
        fullWidth
      >
        ${e}
      </wui-button>
    </wui-flex>`}async handleSendParameters(){if(this.loading=!0,!this.params){this.loading=!1;return}let e=Number(this.params.amount);if(isNaN(e)){f.f.showError("Invalid amount"),this.loading=!1;return}let{namespace:t,chainId:i,assetAddress:n}=this.params;if(!c.W.SEND_PARAMS_SUPPORTED_CHAINS.includes(t)){f.f.showError(`Chain "${t}" is not supported for send parameters`),this.loading=!1;return}let o=a.f.getCaipNetworkById(i,t);if(!o){f.f.showError(`Network with id "${i}" not found`),this.loading=!1;return}try{let{balance:t,name:i,symbol:a,decimals:s}=await m.f.fetchERC20Balance({caipAddress:this.caipAddress,assetAddress:n,caipNetwork:o});if(!i||!a||!s||!t)return void f.f.showError("Token not found");p.f.setToken({name:i,symbol:a,chainId:o.id.toString(),address:`${o.chainNamespace}:${o.id}:${n}`,value:0,price:0,quantity:{decimals:s.toString(),numeric:t.toString()},iconUrl:r.f.getTokenImage(a)??""}),p.f.setTokenAmount(String(e)),p.f.setReceiverAddress(this.params.to)}catch(e){console.error("Failed to load token information:",e),f.f.showError("Failed to load token information")}finally{this.loading=!1}}};B.styles=I,N([(0,n.f)()],B.prototype,"token",void 0),N([(0,n.f)()],B.prototype,"sendTokenAmount",void 0),N([(0,n.f)()],B.prototype,"receiverAddress",void 0),N([(0,n.f)()],B.prototype,"receiverProfileName",void 0),N([(0,n.f)()],B.prototype,"loading",void 0),N([(0,n.f)()],B.prototype,"params",void 0),N([(0,n.f)()],B.prototype,"caipAddress",void 0),N([(0,n.f)()],B.prototype,"disconnecting",void 0),N([(0,n.f)()],B.prototype,"gasFee",void 0),B=N([(0,g.f)("w3m-wallet-send-view")],B),e.s(["W3mWalletSendView",0,B],35959);var D=t;e.i(39679),e.i(41123);let z=b.m`
  .contentContainer {
    height: 440px;
    overflow: scroll;
    scrollbar-width: none;
  }

  .contentContainer::-webkit-scrollbar {
    display: none;
  }

  wui-icon-box {
    width: 40px;
    height: 40px;
    border-radius: ${({borderRadius:e})=>e["3"]};
  }
`;var O=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let U=class extends D.f{constructor(){super(),this.unsubscribe=[],this.tokenBalances=p.f.state.tokenBalances,this.search="",this.onDebouncedSearch=l.f.debounce(e=>{this.search=e}),this.fetchBalancesAndNetworkPrice(),this.unsubscribe.push(p.f.subscribe(e=>{this.tokenBalances=e.tokenBalances}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex flexDirection="column">
        ${this.templateSearchInput()} <wui-separator></wui-separator> ${this.templateTokens()}
      </wui-flex>
    `}async fetchBalancesAndNetworkPrice(){this.tokenBalances&&this.tokenBalances?.length!==0||(await this.fetchBalances(),await this.fetchNetworkPrice())}async fetchBalances(){await p.f.fetchTokenBalance(),p.f.fetchNetworkBalance()}async fetchNetworkPrice(){await h.f.getNetworkTokenPrice()}templateSearchInput(){return i.c`
      <wui-flex gap="2" padding="3">
        <wui-input-text
          @inputChange=${this.onInputChange.bind(this)}
          class="network-search-input"
          size="sm"
          placeholder="Search token"
          icon="search"
        ></wui-input-text>
      </wui-flex>
    `}templateTokens(){return this.tokens=this.tokenBalances?.filter(e=>e.chainId===a.f.state.activeCaipNetwork?.caipNetworkId),this.search?this.filteredTokens=this.tokenBalances?.filter(e=>e.name.toLowerCase().includes(this.search.toLowerCase())):this.filteredTokens=this.tokens,i.c`
      <wui-flex
        class="contentContainer"
        flexDirection="column"
        .padding=${["0","3","0","3"]}
      >
        <wui-flex justifyContent="flex-start" .padding=${["4","3","3","3"]}>
          <wui-text variant="md-medium" color="secondary">Your tokens</wui-text>
        </wui-flex>
        <wui-flex flexDirection="column" gap="2">
          ${this.filteredTokens&&this.filteredTokens.length>0?this.filteredTokens.map(e=>i.c`<wui-list-token
                    @click=${this.handleTokenClick.bind(this,e)}
                    ?clickable=${!0}
                    tokenName=${e.name}
                    tokenImageUrl=${e.iconUrl}
                    tokenAmount=${e.quantity.numeric}
                    tokenValue=${e.value}
                    tokenCurrency=${e.symbol}
                  ></wui-list-token>`):i.c`<wui-flex
                .padding=${["20","0","0","0"]}
                alignItems="center"
                flexDirection="column"
                gap="4"
              >
                <wui-icon-box icon="coinPlaceholder" color="default" size="lg"></wui-icon-box>
                <wui-flex
                  class="textContent"
                  gap="2"
                  flexDirection="column"
                  justifyContent="center"
                  flexDirection="column"
                >
                  <wui-text variant="lg-medium" align="center" color="primary">
                    No tokens found
                  </wui-text>
                  <wui-text variant="lg-regular" align="center" color="secondary">
                    Your tokens will appear here
                  </wui-text>
                </wui-flex>
                <wui-link @click=${this.onBuyClick.bind(this)}>Buy</wui-link>
              </wui-flex>`}
        </wui-flex>
      </wui-flex>
    `}onBuyClick(){d.f.push("OnRampProviders")}onInputChange(e){this.onDebouncedSearch(e.detail)}handleTokenClick(e){p.f.setToken(e),p.f.setTokenAmount(void 0),d.f.goBack()}};U.styles=z,O([(0,n.f)()],U.prototype,"tokenBalances",void 0),O([(0,n.f)()],U.prototype,"tokens",void 0),O([(0,n.f)()],U.prototype,"filteredTokens",void 0),O([(0,n.f)()],U.prototype,"search",void 0),U=O([(0,g.f)("w3m-wallet-send-select-token-view")],U),e.s(["W3mSendSelectTokenView",0,U],26257);var j=t,W=e.i(11255),F=e.i(42261),V=e.i(36845);e.i(98661);var M=t;e.i(83601);var _=e.i(18153);e.i(96825);let H=b.m`
  :host {
    display: flex;
    width: auto;
    flex-direction: column;
    gap: ${({spacing:e})=>e["1"]};
    border-radius: ${({borderRadius:e})=>e["5"]};
    background: ${({tokens:e})=>e.theme.foregroundPrimary};
    padding: ${({spacing:e})=>e["3"]} ${({spacing:e})=>e["2"]}
      ${({spacing:e})=>e["2"]} ${({spacing:e})=>e["2"]};
  }

  wui-list-content {
    width: -webkit-fill-available !important;
  }

  wui-text {
    padding: 0 ${({spacing:e})=>e["2"]};
  }

  wui-flex {
    margin-top: ${({spacing:e})=>e["2"]};
  }

  .network {
    cursor: pointer;
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-1"]};
    will-change: background-color;
  }

  .network:focus-visible {
    border: 1px solid ${({tokens:e})=>e.core.textAccentPrimary};
    background-color: ${({tokens:e})=>e.core.glass010};
    -webkit-box-shadow: 0px 0px 0px 4px ${({tokens:e})=>e.core.foregroundAccent010};
    -moz-box-shadow: 0px 0px 0px 4px ${({tokens:e})=>e.core.foregroundAccent010};
    box-shadow: 0px 0px 0px 4px ${({tokens:e})=>e.core.foregroundAccent010};
  }

  .network:hover {
    background-color: ${({tokens:e})=>e.core.glass010};
  }

  .network:active {
    background-color: ${({tokens:e})=>e.core.glass010};
  }
`;var L=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let G=class extends M.f{constructor(){super(...arguments),this.params=d.f.state.data?.send}render(){return i.c` <wui-text variant="sm-regular" color="secondary">Details</wui-text>
      <wui-flex flexDirection="column" gap="1">
        <wui-list-content
          textTitle="Address"
          textValue=${S.f.getTruncateString({string:this.receiverAddress??"",charsStart:4,charsEnd:4,truncate:"middle"})}
        >
        </wui-list-content>
        ${this.networkTemplate()}
      </wui-flex>`}networkTemplate(){return this.caipNetwork?.name?i.c` <wui-list-content
        @click=${()=>this.onNetworkClick(this.caipNetwork)}
        class="network"
        textTitle="Network"
        imageSrc=${(0,_.f)(r.f.getNetworkImage(this.caipNetwork))}
      ></wui-list-content>`:null}onNetworkClick(e){e&&!this.params&&d.f.push("Networks",{network:e})}};G.styles=H,L([(0,k.f)()],G.prototype,"receiverAddress",void 0),L([(0,k.f)({type:Object})],G.prototype,"caipNetwork",void 0),L([(0,n.f)()],G.prototype,"params",void 0),G=L([(0,g.f)("w3m-wallet-send-details")],G);let q=b.m`
  wui-avatar,
  wui-image {
    display: ruby;
    width: 32px;
    height: 32px;
    border-radius: ${({borderRadius:e})=>e["20"]};
  }

  .sendButton {
    width: 70%;
    --local-width: 100% !important;
    --local-border-radius: ${({borderRadius:e})=>e["4"]} !important;
  }

  .cancelButton {
    width: 30%;
    --local-width: 100% !important;
    --local-border-radius: ${({borderRadius:e})=>e["4"]} !important;
  }
`;var Y=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let K=class extends j.f{constructor(){super(),this.unsubscribe=[],this.token=p.f.state.token,this.sendTokenAmount=p.f.state.sendTokenAmount,this.receiverAddress=p.f.state.receiverAddress,this.receiverProfileName=p.f.state.receiverProfileName,this.receiverProfileImageUrl=p.f.state.receiverProfileImageUrl,this.caipNetwork=a.f.state.activeCaipNetwork,this.loading=p.f.state.loading,this.params=d.f.state.data?.send,this.unsubscribe.push(p.f.subscribe(e=>{this.token=e.token,this.sendTokenAmount=e.sendTokenAmount,this.receiverAddress=e.receiverAddress,this.receiverProfileName=e.receiverProfileName,this.receiverProfileImageUrl=e.receiverProfileImageUrl,this.loading=e.loading}),a.f.subscribeKey("activeCaipNetwork",e=>this.caipNetwork=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c` <wui-flex flexDirection="column" .padding=${["0","4","4","4"]}>
      <wui-flex gap="2" flexDirection="column" .padding=${["0","2","0","2"]}>
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-flex flexDirection="column" gap="01">
            <wui-text variant="sm-regular" color="secondary">Send</wui-text>
            ${this.sendValueTemplate()}
          </wui-flex>
          <wui-preview-item
            text="${this.sendTokenAmount?S.f.roundNumber(Number(this.sendTokenAmount),6,5):"unknown"} ${this.token?.symbol}"
            .imageSrc=${this.token?.iconUrl}
          ></wui-preview-item>
        </wui-flex>
        <wui-flex>
          <wui-icon color="default" size="md" name="arrowBottom"></wui-icon>
        </wui-flex>
        <wui-flex alignItems="center" justifyContent="space-between">
          <wui-text variant="sm-regular" color="secondary">To</wui-text>
          <wui-preview-item
            text="${this.receiverProfileName?S.f.getTruncateString({string:this.receiverProfileName,charsStart:20,charsEnd:0,truncate:"end"}):S.f.getTruncateString({string:this.receiverAddress?this.receiverAddress:"",charsStart:4,charsEnd:4,truncate:"middle"})}"
            address=${this.receiverAddress??""}
            .imageSrc=${this.receiverProfileImageUrl??void 0}
            .isAddress=${!0}
          ></wui-preview-item>
        </wui-flex>
      </wui-flex>
      <wui-flex flexDirection="column" .padding=${["6","0","0","0"]}>
        <w3m-wallet-send-details
          .caipNetwork=${this.caipNetwork}
          .receiverAddress=${this.receiverAddress}
        ></w3m-wallet-send-details>
        <wui-flex justifyContent="center" gap="1" .padding=${["3","0","0","0"]}>
          <wui-icon size="sm" color="default" name="warningCircle"></wui-icon>
          <wui-text variant="sm-regular" color="secondary">Review transaction carefully</wui-text>
        </wui-flex>
        <wui-flex justifyContent="center" gap="3" .padding=${["4","0","0","0"]}>
          <wui-button
            class="cancelButton"
            @click=${this.onCancelClick.bind(this)}
            size="lg"
            variant="neutral-secondary"
          >
            Cancel
          </wui-button>
          <wui-button
            class="sendButton"
            @click=${this.onSendClick.bind(this)}
            size="lg"
            variant="accent-primary"
            .loading=${this.loading}
          >
            Send
          </wui-button>
        </wui-flex>
      </wui-flex></wui-flex
    >`}sendValueTemplate(){if(!this.params&&this.token&&this.sendTokenAmount){let e=this.token.price*Number(this.sendTokenAmount);return i.c`<wui-text variant="md-regular" color="primary"
        >$${e.toFixed(2)}</wui-text
      >`}return null}async onSendClick(){if(!this.sendTokenAmount||!this.receiverAddress)return void f.f.showError("Please enter a valid amount and receiver address");try{await p.f.sendToken(),this.params?d.f.reset("WalletSendConfirmed"):(f.f.showSuccess("Transaction started"),d.f.replace("Account"))}catch(n){let e="Failed to send transaction",t=n instanceof F.v&&n.originalName===W.Y.PROVIDER_RPC_ERROR_NAME.USER_REJECTED_REQUEST,i=n instanceof F.v&&n.originalName===W.Y.PROVIDER_RPC_ERROR_NAME.SEND_TRANSACTION_ERROR;(t||i)&&(e=n.message),V.f.sendEvent({type:"track",event:t?"SEND_REJECTED":"SEND_ERROR",properties:p.f.getSdkEventProperties(n)}),f.f.showError(e)}}onCancelClick(){d.f.goBack()}};K.styles=q,Y([(0,n.f)()],K.prototype,"token",void 0),Y([(0,n.f)()],K.prototype,"sendTokenAmount",void 0),Y([(0,n.f)()],K.prototype,"receiverAddress",void 0),Y([(0,n.f)()],K.prototype,"receiverProfileName",void 0),Y([(0,n.f)()],K.prototype,"receiverProfileImageUrl",void 0),Y([(0,n.f)()],K.prototype,"caipNetwork",void 0),Y([(0,n.f)()],K.prototype,"loading",void 0),Y([(0,n.f)()],K.prototype,"params",void 0),K=Y([(0,g.f)("w3m-wallet-send-preview-view")],K),e.s(["W3mWalletSendPreviewView",0,K],40966);var Q=t;let J=b.m`
  .icon-box {
    width: 64px;
    height: 64px;
    border-radius: 16px;
    background-color: ${({spacing:e})=>e[16]};
    border: 8px solid ${({tokens:e})=>e.theme.borderPrimary};
    border-radius: ${({borderRadius:e})=>e.round};
  }
`,X=class extends Q.f{constructor(){super(),this.unsubscribe=[],this.unsubscribe.push()}render(){return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        gap="4"
        .padding="${["1","3","4","3"]}"
      >
        <wui-flex justifyContent="center" alignItems="center" class="icon-box">
          <wui-icon size="xxl" color="success" name="checkmark"></wui-icon>
        </wui-flex>

        <wui-text variant="h6-medium" color="primary">You successfully sent asset</wui-text>

        <wui-button
          fullWidth
          @click=${this.onCloseClick.bind(this)}
          size="lg"
          variant="neutral-secondary"
        >
          Close
        </wui-button>
      </wui-flex>
    `}onCloseClick(){u.f.close()}};X.styles=J,X=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a}([(0,g.f)("w3m-send-confirmed-view")],X),e.s(["W3mSendConfirmedView",0,X],89556),e.i(35959),e.i(26257),e.i(40966),e.i(89556),e.s(["W3mSendConfirmedView",0,X,"W3mSendSelectTokenView",0,U,"W3mWalletSendPreviewView",0,K,"W3mWalletSendView",0,B],92215)},21226,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var n=e.i(72072);e.i(60589);var o=e.i(86492),r=e.i(50139),a=e.i(22900),s=e.i(48486),c=e.i(19967);let l=r.m`
  :host {
    position: relative;
    display: inline-block;
  }

  :host([data-error='true']) > input {
    color: ${({tokens:e})=>e.core.textError};
  }

  :host([data-error='false']) > input {
    color: ${({tokens:e})=>e.theme.textPrimary};
  }

  input {
    background: transparent;
    height: auto;
    box-sizing: border-box;
    color: ${({tokens:e})=>e.theme.textPrimary};
    font-feature-settings: 'case' on;
    font-size: ${({textSize:e})=>e.h4};
    caret-color: ${({tokens:e})=>e.core.backgroundAccentPrimary};
    line-height: ${({typography:e})=>e["h4-regular-mono"].lineHeight};
    letter-spacing: ${({typography:e})=>e["h4-regular-mono"].letterSpacing};
    -webkit-appearance: none;
    -moz-appearance: textfield;
    padding: 0px;
    font-family: ${({fontFamily:e})=>e.mono};
  }

  :host([data-width-variant='auto']) input {
    width: 100%;
  }

  :host([data-width-variant='fit']) input {
    width: 1ch;
  }

  .wui-input-amount-fit-mirror {
    position: absolute;
    visibility: hidden;
    white-space: pre;
    font-size: var(--local-font-size);
    line-height: 130%;
    letter-spacing: -1.28px;
    font-family: ${({fontFamily:e})=>e.mono};
  }

  .wui-input-amount-fit-width {
    display: inline-block;
    position: relative;
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input::placeholder {
    color: ${({tokens:e})=>e.theme.textSecondary};
  }
`;var u=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let d=class extends t.f{constructor(){super(...arguments),this.inputElementRef=(0,o.J)(),this.disabled=!1,this.value="",this.placeholder="0",this.widthVariant="auto",this.maxDecimals=void 0,this.maxIntegers=void 0,this.fontSize="h4",this.error=!1}firstUpdated(){this.resizeInput()}updated(){this.style.setProperty("--local-font-size",r.i.textSize[this.fontSize]),this.resizeInput()}render(){return(this.dataset.widthVariant=this.widthVariant,this.dataset.error=String(this.error),this.inputElementRef?.value&&this.value&&(this.inputElementRef.value.value=this.value),"auto"===this.widthVariant)?this.inputTemplate():i.c`
      <div class="wui-input-amount-fit-width">
        <span class="wui-input-amount-fit-mirror"></span>
        ${this.inputTemplate()}
      </div>
    `}inputTemplate(){return i.c`<input
      ${(0,o.C)(this.inputElementRef)}
      type="text"
      inputmode="decimal"
      pattern="[0-9,.]*"
      placeholder=${this.placeholder}
      ?disabled=${this.disabled}
      autofocus
      value=${this.value??""}
      @input=${this.dispatchInputChangeEvent.bind(this)}
    />`}dispatchInputChangeEvent(){this.inputElementRef.value&&(this.inputElementRef.value.value=s.f.maskInput({value:this.inputElementRef.value.value,decimals:this.maxDecimals,integers:this.maxIntegers}),this.dispatchEvent(new CustomEvent("inputChange",{detail:this.inputElementRef.value.value,bubbles:!0,composed:!0})),this.resizeInput())}resizeInput(){if("fit"===this.widthVariant){let e=this.inputElementRef.value;if(e){let t=e.previousElementSibling;t&&(t.textContent=e.value||"0",e.style.width=`${t.offsetWidth}px`)}}}};d.styles=[a.e,a.j,l],u([(0,n.f)({type:Boolean})],d.prototype,"disabled",void 0),u([(0,n.f)({type:String})],d.prototype,"value",void 0),u([(0,n.f)({type:String})],d.prototype,"placeholder",void 0),u([(0,n.f)({type:String})],d.prototype,"widthVariant",void 0),u([(0,n.f)({type:Number})],d.prototype,"maxDecimals",void 0),u([(0,n.f)({type:Number})],d.prototype,"maxIntegers",void 0),u([(0,n.f)({type:String})],d.prototype,"fontSize",void 0),u([(0,n.f)({type:Boolean})],d.prototype,"error",void 0),d=u([(0,c.f)("wui-input-amount")],d),e.s([],21226)},98661,96825,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var n=e.i(72072);e.i(67695),e.i(29521),e.i(19179),e.i(54650);var o=e.i(22900),r=e.i(19967);e.i(58389);var a=e.i(50139);let s=a.m`
  :host {
    height: 32px;
    display: flex;
    align-items: center;
    gap: ${({spacing:e})=>e[1]};
    border-radius: ${({borderRadius:e})=>e[32]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    padding: ${({spacing:e})=>e[1]};
    padding-left: ${({spacing:e})=>e[2]};
  }

  wui-avatar,
  wui-image {
    width: 24px;
    height: 24px;
    border-radius: ${({borderRadius:e})=>e[16]};
  }

  wui-icon {
    border-radius: ${({borderRadius:e})=>e[16]};
  }
`;var c=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let l=class extends t.f{constructor(){super(...arguments),this.text=""}render(){return i.c`<wui-text variant="lg-regular" color="primary">${this.text}</wui-text>
      ${this.imageTemplate()}`}imageTemplate(){return this.address?i.c`<wui-avatar address=${this.address} .imageSrc=${this.imageSrc}></wui-avatar>`:this.imageSrc?i.c`<wui-image src=${this.imageSrc}></wui-image>`:i.c`<wui-icon size="lg" color="inverse" name="networkPlaceholder"></wui-icon>`}};l.styles=[o.e,o.j,s],c([(0,n.f)({type:String})],l.prototype,"text",void 0),c([(0,n.f)({type:String})],l.prototype,"address",void 0),c([(0,n.f)({type:String})],l.prototype,"imageSrc",void 0),l=c([(0,r.f)("wui-preview-item")],l),e.s([],98661);var u=t;let d=a.m`
  :host {
    display: flex;
    padding: ${({spacing:e})=>e[4]} ${({spacing:e})=>e[3]};
    width: 100%;
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[4]};
  }

  wui-image {
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:e})=>e[16]};
  }

  wui-icon {
    width: 20px;
    height: 20px;
  }
`;var p=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let f=class extends u.f{constructor(){super(...arguments),this.imageSrc=void 0,this.textTitle="",this.textValue=void 0}render(){return i.c`
      <wui-flex justifyContent="space-between" alignItems="center">
        <wui-text variant="lg-regular" color="primary"> ${this.textTitle} </wui-text>
        ${this.templateContent()}
      </wui-flex>
    `}templateContent(){return this.imageSrc?i.c`<wui-image src=${this.imageSrc} alt=${this.textTitle}></wui-image>`:this.textValue?i.c` <wui-text variant="md-regular" color="secondary"> ${this.textValue} </wui-text>`:i.c`<wui-icon size="inherit" color="default" name="networkPlaceholder"></wui-icon>`}};f.styles=[o.e,o.j,d],p([(0,n.f)()],f.prototype,"imageSrc",void 0),p([(0,n.f)()],f.prototype,"textTitle",void 0),p([(0,n.f)()],f.prototype,"textValue",void 0),f=p([(0,r.f)("wui-list-content")],f),e.s([],96825)},37857,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var n=e.i(72072);e.i(67695),e.i(29521),e.i(49087),e.i(19179),e.i(54650);var o=e.i(22900),r=e.i(19967),a=e.i(50139);let s=a.m`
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
`;var c=function(e,t,i,n){var o,r=arguments.length,a=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(r<3?o(a):r>3?o(t,i,a):o(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};let l={lg:"lg-regular",md:"lg-regular",sm:"md-regular"},u={lg:"lg",md:"md",sm:"sm"},d=class extends t.f{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.text="",this.loading=!1}render(){return this.loading?i.c` <wui-flex alignItems="center" gap="01" padding="01">
        <wui-shimmer width="20px" height="20px"></wui-shimmer>
        <wui-shimmer width="32px" height="18px" borderRadius="4xs"></wui-shimmer>
      </wui-flex>`:i.c`
      <button ?disabled=${this.disabled} data-size=${this.size}>
        ${this.imageTemplate()} ${this.textTemplate()}
      </button>
    `}imageTemplate(){if(this.imageSrc&&this.chainImageSrc)return i.c`<wui-flex class="left-image-container">
        <wui-image src=${this.imageSrc} class="token-image"></wui-image>
        <wui-image src=${this.chainImageSrc} class="chain-image"></wui-image>
      </wui-flex>`;if(this.imageSrc)return i.c`<wui-image src=${this.imageSrc} class="token-image"></wui-image>`;let e=u[this.size];return i.c`<wui-flex class="left-icon-container">
      <wui-icon size=${e} name="networkPlaceholder"></wui-icon>
    </wui-flex>`}textTemplate(){let e=l[this.size];return i.c`<wui-text color="primary" variant=${e}
      >${this.text}</wui-text
    >`}};d.styles=[o.e,o.j,s],c([(0,n.f)()],d.prototype,"size",void 0),c([(0,n.f)()],d.prototype,"imageSrc",void 0),c([(0,n.f)()],d.prototype,"chainImageSrc",void 0),c([(0,n.f)({type:Boolean})],d.prototype,"disabled",void 0),c([(0,n.f)()],d.prototype,"text",void 0),c([(0,n.f)({type:Boolean})],d.prototype,"loading",void 0),d=c([(0,r.f)("wui-token-button")],d),e.s([],37857)}]);