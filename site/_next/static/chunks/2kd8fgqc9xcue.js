(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,43954,e=>{"use strict";var t=e.i(57478),o=e.i(33302),r=e.i(51011),i=e.i(83423),a=e.i(25535),n=e.i(97580),s=e.i(88651),c=e.i(32713),d=e.i(7629),l=e.i(56461);let u={getGasPriceInEther:(e,t)=>Number(t*e)/1e18,getGasPriceInUSD(e,t,o){let i=u.getGasPriceInEther(t,o);return r.f.bigNumber(e).times(i).toNumber()},getPriceImpact({sourceTokenAmount:e,sourceTokenPriceInUSD:t,toTokenPriceInUSD:o,toTokenAmount:i}){let a=r.f.bigNumber(e).times(t),n=r.f.bigNumber(i).times(o);return a.minus(n).div(a).times(100).toNumber()},getMaxSlippage(e,t){let o=r.f.bigNumber(e).div(100);return r.f.multiply(t,o).toNumber()},getProviderFee:(e,t=.0085)=>r.f.bigNumber(e).times(t).toString(),isInsufficientNetworkTokenForGas:(e,t)=>!!r.f.bigNumber(e).eq(0)||r.f.bigNumber(r.f.bigNumber(t||"0")).gt(e),isInsufficientSourceTokenForSwap(e,t,o){let i=o?.find(e=>e.address===t)?.quantity?.numeric;return r.f.bigNumber(i||"0").lt(e)}};var p=e.i(42261),g=e.i(52414),f=e.i(80389),m=e.i(32383),k=e.i(51116),h=e.i(60226),w=e.i(36845),T=e.i(98673),b=e.i(42374);let y={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,switchingTokens:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:c.W.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0},v=(0,t.s)({...y}),x={state:v,subscribe:e=>(0,t.i)(v,()=>e(v)),subscribeKey:(e,t)=>(0,o.T)(v,e,t),getParams(){let e=m.f.state.activeChain,t=m.f.getAccountData(e)?.caipAddress??m.f.state.activeCaipAddress,o=d.f.getPlainAddress(t),a=(0,s.f)(),n=h.f.getConnectorId(m.f.state.activeChain);if(!o)throw Error("No address found to swap the tokens from.");let c=!v.toToken?.address||!v.toToken?.decimals,l=!v.sourceToken?.address||!v.sourceToken?.decimals||!r.f.bigNumber(v.sourceTokenAmount).gt(0),u=!v.sourceTokenAmount;return{networkAddress:a,fromAddress:o,fromCaipAddress:t,sourceTokenAddress:v.sourceToken?.address,toTokenAddress:v.toToken?.address,toTokenAmount:v.toTokenAmount,toTokenDecimals:v.toToken?.decimals,sourceTokenAmount:v.sourceTokenAmount,sourceTokenDecimals:v.sourceToken?.decimals,invalidToToken:c,invalidSourceToken:l,invalidSourceTokenAmount:u,availableToSwap:t&&!c&&!l&&!u,isAuthConnector:n===i.f.CONNECTOR_ID.AUTH}},async setSourceToken(e){if(!e){v.sourceToken=e,v.sourceTokenAmount="",v.sourceTokenPriceInUSD=0;return}v.sourceToken=e,await A.setTokenPrice(e.address,"sourceToken")},setSourceTokenAmount(e){v.sourceTokenAmount=e},async setToToken(e){if(!e){v.toToken=e,v.toTokenAmount="",v.toTokenPriceInUSD=0;return}v.toToken=e,await A.setTokenPrice(e.address,"toToken")},setToTokenAmount(e){v.toTokenAmount=e?r.f.toFixed(e,6):""},async setTokenPrice(e,t){let o=v.tokensPriceMap[e]||0;o||(v.loadingPrices=!0,o=await A.getAddressPrice(e)),"sourceToken"===t?v.sourceTokenPriceInUSD=o:"toToken"===t&&(v.toTokenPriceInUSD=o),v.loadingPrices&&(v.loadingPrices=!1),A.getParams().availableToSwap&&!v.switchingTokens&&A.swapTokens()},async switchTokens(){if(!v.initializing&&v.initialized&&!v.switchingTokens){v.switchingTokens=!0;try{let e=v.toToken?{...v.toToken}:void 0,t=v.sourceToken?{...v.sourceToken}:void 0,o=e&&""===v.toTokenAmount?"1":v.toTokenAmount;A.setSourceTokenAmount(o),A.setToTokenAmount(""),await A.setSourceToken(e),await A.setToToken(t),v.switchingTokens=!1,A.swapTokens()}catch(e){throw v.switchingTokens=!1,e}}},resetState(){v.myTokensWithBalance=y.myTokensWithBalance,v.tokensPriceMap=y.tokensPriceMap,v.initialized=y.initialized,v.initializing=y.initializing,v.switchingTokens=y.switchingTokens,v.sourceToken=y.sourceToken,v.sourceTokenAmount=y.sourceTokenAmount,v.sourceTokenPriceInUSD=y.sourceTokenPriceInUSD,v.toToken=y.toToken,v.toTokenAmount=y.toTokenAmount,v.toTokenPriceInUSD=y.toTokenPriceInUSD,v.networkPrice=y.networkPrice,v.networkTokenSymbol=y.networkTokenSymbol,v.networkBalanceInUSD=y.networkBalanceInUSD,v.inputError=y.inputError},resetValues(){let{networkAddress:e}=A.getParams(),t=v.tokens?.find(t=>t.address===e);A.setSourceToken(t),A.setToToken(void 0)},getApprovalLoadingState:()=>v.loadingApprovalTransaction,clearError(){v.transactionError=void 0},async initializeState(){if(!v.initializing){if(v.initializing=!0,!v.initialized)try{await A.fetchTokens(),v.initialized=!0}catch(e){v.initialized=!1,b.f.showError("Failed to initialize swap"),T.f.goBack()}v.initializing=!1}},async fetchTokens(){let{networkAddress:e}=A.getParams();await A.getNetworkTokenPrice(),await A.getMyTokensWithBalance();let t=v.myTokensWithBalance?.find(t=>t.address===e);t&&(v.networkTokenSymbol=t.symbol,A.setSourceToken(t),A.setSourceTokenAmount("0"))},async getTokenList(){let e=m.f.state.activeCaipNetwork?.caipNetworkId;if(v.caipNetworkId!==e||!v.tokens)try{v.tokensLoading=!0;let t=await l.f.getTokenList(e);v.tokens=t,v.caipNetworkId=e,v.popularTokens=t.sort((e,t)=>e.symbol<t.symbol?-1:+(e.symbol>t.symbol));let o=(e&&c.W.SUGGESTED_TOKENS_BY_CHAIN?.[e]||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e),r=(c.W.SWAP_SUGGESTED_TOKENS||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e).filter(e=>!o.some(t=>t.address===e.address));v.suggestedTokens=[...o,...r]}catch(e){v.tokens=[],v.popularTokens=[],v.suggestedTokens=[]}finally{v.tokensLoading=!1}},async getAddressPrice(e){let t=v.tokensPriceMap[e];if(t)return t;let o=await f.f.fetchTokenPrice({addresses:[e]}),r=o?.fungibles||[],i=[...v.tokens||[],...v.myTokensWithBalance||[]],a=i?.find(t=>t.address===e)?.symbol,n=parseFloat((r.find(e=>e.symbol.toLowerCase()===a?.toLowerCase())?.price||0).toString());return v.tokensPriceMap[e]=n,n},async getNetworkTokenPrice(){let{networkAddress:e}=A.getParams(),t=await f.f.fetchTokenPrice({addresses:[e]}).catch(()=>(b.f.showError("Failed to fetch network token price"),{fungibles:[]})),o=t.fungibles?.[0],r=o?.price.toString()||"0";v.tokensPriceMap[e]=parseFloat(r),v.networkTokenSymbol=o?.symbol||"",v.networkPrice=r},async getMyTokensWithBalance(e){let t=await n.f.getMyTokensWithBalance({forceUpdate:e,caipNetwork:m.f.state.activeCaipNetwork,address:m.f.getAccountData()?.address}),o=l.f.mapBalancesToSwapTokens(t);o&&(await A.getInitialGasPrice(),A.setBalances(o))},setBalances(e){let{networkAddress:t}=A.getParams(),o=m.f.state.activeCaipNetwork;if(!o)return;let i=e.find(e=>e.address===t);e.forEach(e=>{v.tokensPriceMap[e.address]=e.price||0}),v.myTokensWithBalance=e.filter(e=>e.address.startsWith(o.caipNetworkId)),v.networkBalanceInUSD=i?r.f.multiply(i.quantity.numeric,i.price).toString():"0"},async getInitialGasPrice(){let e=await l.f.fetchGasPrice();if(!e)return{gasPrice:null,gasPriceInUSD:null};switch(m.f.state?.activeCaipNetwork?.chainNamespace){case i.f.CHAIN.SOLANA:return v.gasFee=e.standard??"0",v.gasPriceInUSD=r.f.multiply(e.standard,v.networkPrice).div(1e9).toNumber(),{gasPrice:BigInt(v.gasFee),gasPriceInUSD:Number(v.gasPriceInUSD)};case i.f.CHAIN.EVM:default:let t=e.standard??"0",o=BigInt(t),a=BigInt(15e4),n=u.getGasPriceInUSD(v.networkPrice,a,o);return v.gasFee=t,v.gasPriceInUSD=n,{gasPrice:o,gasPriceInUSD:n}}},async swapTokens(){let e=m.f.getAccountData()?.address,t=v.sourceToken,o=v.toToken,i=r.f.bigNumber(v.sourceTokenAmount).gt(0);if(i||A.setToTokenAmount(""),!o||!t||v.loadingPrices||!i||!e)return;v.loadingQuote=!0;let a=r.f.bigNumber(v.sourceTokenAmount).times(10**t.decimals).round(0).toFixed(0);try{let i=await f.f.fetchSwapQuote({userAddress:e,from:t.address,to:o.address,gasPrice:v.gasFee,amount:a.toString()});v.loadingQuote=!1;let n=i?.quotes?.[0]?.toAmount;if(!n)return void g.f.open({displayMessage:"Incorrect amount",debugMessage:"Please enter a valid amount"},"error");let s=r.f.bigNumber(n).div(10**o.decimals).toString();A.setToTokenAmount(s),A.hasInsufficientToken(v.sourceTokenAmount,t.address)?v.inputError="Insufficient balance":(v.inputError=void 0,A.setTransactionDetails())}catch(t){let e=await l.f.handleSwapError(t);v.loadingQuote=!1,v.inputError=e||"Insufficient balance"}},async getTransaction(){let{fromCaipAddress:e,availableToSwap:t}=A.getParams(),o=v.sourceToken,r=v.toToken;if(e&&t&&o&&r&&!v.loadingQuote)try{let t;return v.loadingBuildTransaction=!0,t=await l.f.fetchSwapAllowance({userAddress:e,tokenAddress:o.address,sourceTokenAmount:v.sourceTokenAmount,sourceTokenDecimals:o.decimals})?await A.createSwapTransaction():await A.createAllowanceTransaction(),v.loadingBuildTransaction=!1,v.fetchError=!1,t}catch(e){T.f.goBack(),b.f.showError("Failed to check allowance"),v.loadingBuildTransaction=!1,v.approvalTransaction=void 0,v.swapTransaction=void 0,v.fetchError=!0;return}},async createAllowanceTransaction(){let{fromCaipAddress:e,sourceTokenAddress:t,toTokenAddress:o}=A.getParams();if(e&&o){if(!t)throw Error("createAllowanceTransaction - No source token address found.");try{let r=await f.f.generateApproveCalldata({from:t,to:o,userAddress:e}),i=d.f.getPlainAddress(r.tx.from);if(!i)throw Error("SwapController:createAllowanceTransaction - address is required");let a={data:r.tx.data,to:i,gasPrice:BigInt(r.tx.eip155.gasPrice),value:BigInt(r.tx.value),toAmount:v.toTokenAmount};return v.swapTransaction=void 0,v.approvalTransaction={data:a.data,to:a.to,gasPrice:a.gasPrice,value:a.value,toAmount:a.toAmount},{data:a.data,to:a.to,gasPrice:a.gasPrice,value:a.value,toAmount:a.toAmount}}catch(e){T.f.goBack(),b.f.showError("Failed to create approval transaction"),v.approvalTransaction=void 0,v.swapTransaction=void 0,v.fetchError=!0;return}}},async createSwapTransaction(){let{networkAddress:e,fromCaipAddress:t,sourceTokenAmount:o}=A.getParams(),r=v.sourceToken,i=v.toToken;if(!t||!o||!r||!i)return;let a=k.f.parseUnits(o,r.decimals)?.toString();try{let o=r.address===e,n=await f.f.generateSwapCalldata({userAddress:t,from:r.address,to:i.address,amount:a,disableEstimate:!0}),s=BigInt(n.tx.eip155.gas),c=BigInt(n.tx.eip155.gasPrice);if(o&&a){let o=v.myTokensWithBalance?.find(t=>t.address===e);if(o){let e=parseInt(o.quantity.decimals,10),d=k.f.parseUnits(o.quantity.numeric,e)??0n,l=s*c;if(BigInt(a)+l>d){let e=d>l?d-l:0n;e>0n&&(n=await f.f.generateSwapCalldata({userAddress:t,from:r.address,to:i.address,amount:e.toString(),disableEstimate:!0}),a=e.toString(),s=BigInt(n.tx.eip155.gas),c=BigInt(n.tx.eip155.gasPrice))}}}let l=d.f.getPlainAddress(n.tx.to);if(!l)throw Error("SwapController:createSwapTransaction - address is required");let p={data:n.tx.data,to:l,gas:s,gasPrice:c,value:o?BigInt(a??"0"):BigInt("0"),toAmount:v.toTokenAmount};return v.gasPriceInUSD=u.getGasPriceInUSD(v.networkPrice,s,c),v.approvalTransaction=void 0,v.swapTransaction=p,p}catch(e){T.f.goBack(),b.f.showError("Failed to create transaction"),v.approvalTransaction=void 0,v.swapTransaction=void 0,v.fetchError=!0;return}},onEmbeddedWalletApprovalSuccess(){b.f.showLoading("Approve limit increase in your wallet"),T.f.replace("SwapPreview")},async sendTransactionForApproval(e){let{fromAddress:t,isAuthConnector:o}=A.getParams();v.loadingApprovalTransaction=!0,o?T.f.pushTransactionStack({onSuccess:A.onEmbeddedWalletApprovalSuccess}):b.f.showLoading("Approve limit increase in your wallet");try{await k.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:i.f.CHAIN.EVM}),await A.swapTokens(),await A.getTransaction(),v.approvalTransaction=void 0,v.loadingApprovalTransaction=!1}catch(e){v.transactionError=e?.displayMessage,v.loadingApprovalTransaction=!1,b.f.showError(e?.displayMessage||"Transaction error"),w.f.sendEvent({type:"track",event:"SWAP_APPROVAL_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:m.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(i.f.CHAIN.EVM)===a.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}},async sendTransactionForSwap(e){if(!e)return;let{fromAddress:t,toTokenAmount:o,isAuthConnector:n}=A.getParams();v.loadingTransaction=!0;let c=`Swapping ${v.sourceToken?.symbol} to ${r.f.formatNumberToLocalString(o,3)} ${v.toToken?.symbol}`,d=`Swapped ${v.sourceToken?.symbol} to ${r.f.formatNumberToLocalString(o,3)} ${v.toToken?.symbol}`;n?T.f.pushTransactionStack({onSuccess(){T.f.replace("Account"),b.f.showLoading(c),x.resetState()}}):b.f.showLoading("Confirm transaction in your wallet");try{let o=[v.sourceToken?.address,v.toToken?.address].join(","),r=await k.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:i.f.CHAIN.EVM});return v.loadingTransaction=!1,b.f.showSuccess(d),w.f.sendEvent({type:"track",event:"SWAP_SUCCESS",properties:{network:m.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(i.f.CHAIN.EVM)===a.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),x.resetState(),n||T.f.replace("Account"),x.getMyTokensWithBalance(o),r}catch(e){v.transactionError=e?.displayMessage,v.loadingTransaction=!1,b.f.showError(e?.displayMessage||"Transaction error"),w.f.sendEvent({type:"track",event:"SWAP_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:m.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(i.f.CHAIN.EVM)===a.P.ACCOUNT_TYPES.SMART_ACCOUNT}});return}},hasInsufficientToken:(e,t)=>u.isInsufficientSourceTokenForSwap(e,t,v.myTokensWithBalance),setTransactionDetails(){let{toTokenAddress:e,toTokenDecimals:t}=A.getParams();e&&t&&(v.gasPriceInUSD=u.getGasPriceInUSD(v.networkPrice,BigInt(v.gasFee),BigInt(15e4)),v.priceImpact=u.getPriceImpact({sourceTokenAmount:v.sourceTokenAmount,sourceTokenPriceInUSD:v.sourceTokenPriceInUSD,toTokenPriceInUSD:v.toTokenPriceInUSD,toTokenAmount:v.toTokenAmount}),v.maxSlippage=u.getMaxSlippage(v.slippage,v.toTokenAmount),v.providerFee=u.getProviderFee(v.sourceTokenAmount))}},A=(0,p.O)(x);e.s(["f",0,A],43954)},48984,35914,97721,56952,57558,e=>{"use strict";var t=e.i(51116),o=e.i(20897),r=e.i(98673),i=e.i(23690);e.s(["f",0,{isUnsupportedChainView:()=>"UnsupportedChain"===r.f.state.view||"SwitchNetwork"===r.f.state.view&&r.f.state.history.includes("UnsupportedChain"),async safeClose(){this.isUnsupportedChainView()||await i.f.isSIWXCloseDisabled()?o.f.shake():(("DataCapture"===r.f.state.view||"DataCaptureOtpConfirm"===r.f.state.view)&&t.f.disconnect(),o.f.close())}}],48984),e.i(95126);var a=e.i(41449),n=e.i(18444),s=e.i(22900),c=e.i(19967),d=e.i(50139);let l=d.m`
  :host {
    display: block;
    border-radius: clamp(0px, ${({borderRadius:e})=>e["8"]}, 44px);
    box-shadow: 0 0 0 1px ${({tokens:e})=>e.theme.foregroundPrimary};
    overflow: hidden;
  }
`,u=class extends a.f{render(){return n.c`<slot></slot>`}};u.styles=[s.e,l],u=function(e,t,o,r){var i,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(a<3?i(n):a>3?i(t,o,n):i(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n}([(0,c.f)("wui-card")],u),e.s([],35914);var p=a;e.i(75353);var g=e.i(72072);e.i(83601);var f=e.i(18153),m=e.i(52414);e.i(67695),e.i(19179),e.i(54650);let k=d.m`
  :host {
    width: 100%;
  }

  :host > wui-flex {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({spacing:e})=>e[2]};
    padding: ${({spacing:e})=>e[3]};
    border-radius: ${({borderRadius:e})=>e[6]};
    border: 1px solid ${({tokens:e})=>e.theme.borderPrimary};
    box-sizing: border-box;
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.25);
    color: ${({tokens:e})=>e.theme.textPrimary};
  }

  :host > wui-flex[data-type='info'] {
    .icon-box {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};

      wui-icon {
        color: ${({tokens:e})=>e.theme.iconDefault};
      }
    }
  }
  :host > wui-flex[data-type='success'] {
    .icon-box {
      background-color: ${({tokens:e})=>e.core.backgroundSuccess};

      wui-icon {
        color: ${({tokens:e})=>e.core.borderSuccess};
      }
    }
  }
  :host > wui-flex[data-type='warning'] {
    .icon-box {
      background-color: ${({tokens:e})=>e.core.backgroundWarning};

      wui-icon {
        color: ${({tokens:e})=>e.core.borderWarning};
      }
    }
  }
  :host > wui-flex[data-type='error'] {
    .icon-box {
      background-color: ${({tokens:e})=>e.core.backgroundError};

      wui-icon {
        color: ${({tokens:e})=>e.core.borderError};
      }
    }
  }

  wui-flex {
    width: 100%;
  }

  wui-text {
    word-break: break-word;
    flex: 1;
  }

  .close {
    cursor: pointer;
    color: ${({tokens:e})=>e.theme.iconDefault};
  }

  .icon-box {
    height: 40px;
    width: 40px;
    border-radius: ${({borderRadius:e})=>e["2"]};
    background-color: var(--local-icon-bg-value);
  }
`;var h=function(e,t,o,r){var i,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(a<3?i(n):a>3?i(t,o,n):i(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n};let w={info:"info",success:"checkmark",warning:"warningCircle",error:"warning"},T=class extends p.f{constructor(){super(...arguments),this.message="",this.type="info"}render(){return n.c`
      <wui-flex
        data-type=${(0,f.f)(this.type)}
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
        gap="2"
      >
        <wui-flex columnGap="2" flexDirection="row" alignItems="center">
          <wui-flex
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            class="icon-box"
          >
            <wui-icon color="inherit" size="md" name=${w[this.type]}></wui-icon>
          </wui-flex>
          <wui-text variant="md-medium" color="inherit" data-testid="wui-alertbar-text"
            >${this.message}</wui-text
          >
        </wui-flex>
        <wui-icon
          class="close"
          color="inherit"
          size="sm"
          name="close"
          @click=${this.onClose}
        ></wui-icon>
      </wui-flex>
    `}onClose(){m.f.close()}};T.styles=[s.e,k],h([(0,g.f)()],T.prototype,"message",void 0),h([(0,g.f)()],T.prototype,"type",void 0),T=h([(0,c.f)("wui-alertbar")],T),e.s([],97721);var b=a;e.i(29521);let y=d.m`
  button {
    display: block;
    display: flex;
    align-items: center;
    padding: ${({spacing:e})=>e[1]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-image {
    border-radius: 100%;
  }

  wui-text {
    padding-left: ${({spacing:e})=>e[1]};
  }

  .left-icon-container,
  .right-icon-container {
    width: 24px;
    height: 24px;
    justify-content: center;
    align-items: center;
  }

  wui-icon {
    color: ${({tokens:e})=>e.theme.iconDefault};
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

  button[data-size='lg'] wui-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] wui-image {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] wui-image {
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

  /* -- Variants --------------------------------------------------------- */
  button[data-type='filled-dropdown'] {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  button[data-type='text-dropdown'] {
    background-color: transparent;
  }

  /* -- Focus states --------------------------------------------------- */
  button:focus-visible:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:e})=>e.core.foregroundAccent040};
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) and (pointer: fine) {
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
`;var v=function(e,t,o,r){var i,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(a<3?i(n):a>3?i(t,o,n):i(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n};let x={lg:"lg-regular",md:"md-regular",sm:"sm-regular"},A={lg:"lg",md:"md",sm:"sm"},P=class extends b.f{constructor(){super(...arguments),this.imageSrc="",this.text="",this.size="lg",this.type="text-dropdown",this.disabled=!1}render(){return n.c`<button ?disabled=${this.disabled} data-size=${this.size} data-type=${this.type}>
      ${this.imageTemplate()} ${this.textTemplate()}
      <wui-flex class="right-icon-container">
        <wui-icon name="chevronBottom"></wui-icon>
      </wui-flex>
    </button>`}textTemplate(){let e=x[this.size];return this.text?n.c`<wui-text color="primary" variant=${e}>${this.text}</wui-text>`:null}imageTemplate(){if(this.imageSrc)return n.c`<wui-image src=${this.imageSrc} alt="select visual"></wui-image>`;let e=A[this.size];return n.c` <wui-flex class="left-icon-container">
      <wui-icon size=${e} name="networkPlaceholder"></wui-icon>
    </wui-flex>`}};P.styles=[s.e,s.j,y],v([(0,g.f)()],P.prototype,"imageSrc",void 0),v([(0,g.f)()],P.prototype,"text",void 0),v([(0,g.f)()],P.prototype,"size",void 0),v([(0,g.f)()],P.prototype,"type",void 0),v([(0,g.f)({type:Boolean})],P.prototype,"disabled",void 0),P=v([(0,c.f)("wui-select")],P),e.s([],56952);var S=a;e.i(93727),e.i(34142);let $=d.m`
  :host {
    display: flex;
    align-items: center;
    gap: ${({spacing:e})=>e[1]};
    padding: ${({spacing:e})=>e[2]} ${({spacing:e})=>e[3]}
      ${({spacing:e})=>e[2]} ${({spacing:e})=>e[2]};
    border-radius: ${({borderRadius:e})=>e[20]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    box-shadow:
      0px 0px 8px 0px rgba(0, 0, 0, 0.1),
      inset 0 0 0 1px ${({tokens:e})=>e.theme.borderPrimary};
    max-width: 320px;
  }

  wui-icon-box {
    border-radius: ${({borderRadius:e})=>e.round} !important;
    overflow: hidden;
  }

  wui-loading-spinner {
    padding: ${({spacing:e})=>e[1]};
    background-color: ${({tokens:e})=>e.core.foregroundAccent010};
    border-radius: ${({borderRadius:e})=>e.round} !important;
  }
`;var I=function(e,t,o,r){var i,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(a<3?i(n):a>3?i(t,o,n):i(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n};let N=class extends S.f{constructor(){super(...arguments),this.message="",this.variant="success"}render(){return n.c`
      ${this.templateIcon()}
      <wui-text variant="lg-regular" color="primary" data-testid="wui-snackbar-message"
        >${this.message}</wui-text
      >
    `}templateIcon(){return"loading"===this.variant?n.c`<wui-loading-spinner size="md" color="accent-primary"></wui-loading-spinner>`:n.c`<wui-icon-box
      size="md"
      color=${({success:"success",error:"error",warning:"warning",info:"default"})[this.variant]}
      icon=${({success:"checkmark",error:"warning",warning:"warningCircle",info:"info"})[this.variant]}
    ></wui-icon-box>`}};N.styles=[s.e,$],I([(0,g.f)()],N.prototype,"message",void 0),I([(0,g.f)()],N.prototype,"variant",void 0),N=I([(0,c.f)("wui-snackbar")],N),e.s([],57558)},69059,69163,e=>{"use strict";e.i(95126);var t=e.i(41449),o=e.i(18444);e.i(75353);var r=e.i(72072);e.i(83601);var i=e.i(18153);e.i(67695);var a=e.i(22900),n=e.i(19967),s=e.i(50139);let c=s.m`
  :host {
    position: relative;
  }

  button {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: transparent;
    padding: ${({spacing:e})=>e[1]};
  }

  /* -- Colors --------------------------------------------------- */
  button[data-type='accent'] wui-icon {
    color: ${({tokens:e})=>e.core.iconAccentPrimary};
  }

  button[data-type='neutral'][data-variant='primary'] wui-icon {
    color: ${({tokens:e})=>e.theme.iconInverse};
  }

  button[data-type='neutral'][data-variant='secondary'] wui-icon {
    color: ${({tokens:e})=>e.theme.iconDefault};
  }

  button[data-type='success'] wui-icon {
    color: ${({tokens:e})=>e.core.iconSuccess};
  }

  button[data-type='error'] wui-icon {
    color: ${({tokens:e})=>e.core.iconError};
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='xs'] {
    width: 16px;
    height: 16px;

    border-radius: ${({borderRadius:e})=>e[1]};
  }

  button[data-size='sm'] {
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:e})=>e[1]};
  }

  button[data-size='md'] {
    width: 24px;
    height: 24px;
    border-radius: ${({borderRadius:e})=>e[2]};
  }

  button[data-size='lg'] {
    width: 28px;
    height: 28px;
    border-radius: ${({borderRadius:e})=>e[2]};
  }

  button[data-size='xs'] wui-icon {
    width: 8px;
    height: 8px;
  }

  button[data-size='sm'] wui-icon {
    width: 12px;
    height: 12px;
  }

  button[data-size='md'] wui-icon {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] wui-icon {
    width: 20px;
    height: 20px;
  }

  /* -- Hover --------------------------------------------------- */
  @media (hover: hover) {
    button[data-type='accent']:hover:enabled {
      background-color: ${({tokens:e})=>e.core.foregroundAccent010};
    }

    button[data-variant='primary'][data-type='neutral']:hover:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }

    button[data-variant='secondary'][data-type='neutral']:hover:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }

    button[data-type='success']:hover:enabled {
      background-color: ${({tokens:e})=>e.core.backgroundSuccess};
    }

    button[data-type='error']:hover:enabled {
      background-color: ${({tokens:e})=>e.core.backgroundError};
    }
  }

  /* -- Focus --------------------------------------------------- */
  button:focus-visible {
    box-shadow: 0 0 0 4px ${({tokens:e})=>e.core.foregroundAccent020};
  }

  /* -- Properties --------------------------------------------------- */
  button[data-full-width='true'] {
    width: 100%;
  }

  :host([fullWidth]) {
    width: 100%;
  }

  button[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;var d=function(e,t,o,r){var i,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(a<3?i(n):a>3?i(t,o,n):i(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n};let l=class extends t.f{constructor(){super(...arguments),this.icon="card",this.variant="primary",this.type="accent",this.size="md",this.iconSize=void 0,this.fullWidth=!1,this.disabled=!1}render(){return o.c`<button
      data-variant=${this.variant}
      data-type=${this.type}
      data-size=${this.size}
      data-full-width=${this.fullWidth}
      ?disabled=${this.disabled}
    >
      <wui-icon color="inherit" name=${this.icon} size=${(0,i.f)(this.iconSize)}></wui-icon>
    </button>`}};l.styles=[a.e,a.j,c],d([(0,r.f)()],l.prototype,"icon",void 0),d([(0,r.f)()],l.prototype,"variant",void 0),d([(0,r.f)()],l.prototype,"type",void 0),d([(0,r.f)()],l.prototype,"size",void 0),d([(0,r.f)()],l.prototype,"iconSize",void 0),d([(0,r.f)({type:Boolean})],l.prototype,"fullWidth",void 0),d([(0,r.f)({type:Boolean})],l.prototype,"disabled",void 0),l=d([(0,n.f)("wui-icon-button")],l),e.s([],69059);var u=t;let p=s.m`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .pulse-container {
    position: relative;
    width: var(--pulse-size);
    height: var(--pulse-size);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .pulse-rings {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .pulse-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid var(--pulse-color);
    opacity: 0;
    animation: pulse var(--pulse-duration, 2s) ease-out infinite;
  }

  .pulse-content {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @keyframes pulse {
    0% {
      transform: scale(0.5);
      opacity: var(--pulse-opacity, 0.3);
    }
    50% {
      opacity: calc(var(--pulse-opacity, 0.3) * 0.5);
    }
    100% {
      transform: scale(1.2);
      opacity: 0;
    }
  }
`;var g=function(e,t,o,r){var i,a=arguments.length,n=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(a<3?i(n):a>3?i(t,o,n):i(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n};let f={"accent-primary":s.i.tokens.core.backgroundAccentPrimary},m=class extends u.f{constructor(){super(...arguments),this.rings=3,this.duration=2,this.opacity=.3,this.size="200px",this.variant="accent-primary"}render(){let e=f[this.variant];this.style.cssText=`
      --pulse-size: ${this.size};
      --pulse-duration: ${this.duration}s;
      --pulse-color: ${e};
      --pulse-opacity: ${this.opacity};
    `;let t=Array.from({length:this.rings},(e,t)=>this.renderRing(t,this.rings));return o.c`
      <div class="pulse-container">
        <div class="pulse-rings">${t}</div>
        <div class="pulse-content">
          <slot></slot>
        </div>
      </div>
    `}renderRing(e,t){let r=e/t*this.duration,i=`animation-delay: ${r}s;`;return o.c`<div class="pulse-ring" style=${i}></div>`}};m.styles=[a.e,p],g([(0,r.f)({type:Number})],m.prototype,"rings",void 0),g([(0,r.f)({type:Number})],m.prototype,"duration",void 0),g([(0,r.f)({type:Number})],m.prototype,"opacity",void 0),g([(0,r.f)()],m.prototype,"size",void 0),g([(0,r.f)()],m.prototype,"variant",void 0),m=g([(0,n.f)("wui-pulse")],m),e.s([],69163)},12468,e=>{"use strict";e.i(29521),e.s([])}]);