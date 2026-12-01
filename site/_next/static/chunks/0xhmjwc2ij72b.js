(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,81827,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var r=e.i(1908);e.i(83601);var o=e.i(18153),n=e.i(7627),s=e.i(20897),a=e.i(68823),c=e.i(56600),u=e.i(60871);e.i(57248);var l=e.i(19967);e.i(58755),e.i(46878),e.i(96075),e.i(5786);var d=e.i(50139);let p=d.m`
  :host > wui-grid {
    max-height: 360px;
    overflow: auto;
  }

  wui-flex {
    transition: opacity ${({easings:e})=>e["ease-out-power-1"]}
      ${({durations:e})=>e.md};
    will-change: opacity;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-flex.disabled {
    opacity: 0.3;
    pointer-events: none;
    user-select: none;
  }
`;var f=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let m=class extends t.f{constructor(){super(),this.unsubscribe=[],this.selectedCurrency=a.f.state.paymentCurrency,this.currencies=a.f.state.paymentCurrencies,this.currencyImages=n.f.state.currencyImages,this.checked=u.f.state.isLegalCheckboxChecked,this.unsubscribe.push(a.f.subscribe(e=>{this.selectedCurrency=e.paymentCurrency,this.currencies=e.paymentCurrencies}),n.f.subscribeKey("currencyImages",e=>this.currencyImages=e),u.f.subscribeKey("isLegalCheckboxChecked",e=>{this.checked=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let{termsConditionsUrl:e,privacyPolicyUrl:t}=c.f.state,r=c.f.state.features?.legalCheckbox,n=!!(e||t)&&!!r&&!this.checked;return i.c`
      <w3m-legal-checkbox></w3m-legal-checkbox>
      <wui-flex
        flexDirection="column"
        .padding=${["0","3","3","3"]}
        gap="2"
        class=${(0,o.f)(n?"disabled":void 0)}
      >
        ${this.currenciesTemplate(n)}
      </wui-flex>
    `}currenciesTemplate(e=!1){return this.currencies.map(t=>i.c`
        <wui-list-item
          imageSrc=${(0,o.f)(this.currencyImages?.[t.id])}
          @click=${()=>this.selectCurrency(t)}
          variant="image"
          tabIdx=${(0,o.f)(e?-1:void 0)}
        >
          <wui-text variant="md-medium" color="primary">${t.id}</wui-text>
        </wui-list-item>
      `)}selectCurrency(e){e&&(a.f.setPaymentCurrency(e),s.f.close())}};m.styles=p,f([(0,r.f)()],m.prototype,"selectedCurrency",void 0),f([(0,r.f)()],m.prototype,"currencies",void 0),f([(0,r.f)()],m.prototype,"currencyImages",void 0),f([(0,r.f)()],m.prototype,"checked",void 0),m=f([(0,l.f)("w3m-onramp-fiat-select-view")],m),e.s(["W3mOnrampFiatSelectView",0,m],33063);var h=t,y=e.i(32383),w=e.i(7629),g=e.i(36845),b=e.i(98673),v=e.i(88651),x=e.i(25535),$=t,k=e.i(72072),C=e.i(40168);e.i(23830),e.i(12468),e.i(49038),e.i(38751);let P=d.m`
  button {
    padding: ${({spacing:e})=>e["3"]};
    border-radius: ${({borderRadius:e})=>e["4"]};
    border: none;
    outline: none;
    background-color: ${({tokens:e})=>e.core.glass010};
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: ${({spacing:e})=>e["3"]};
    transition: background-color ${({easings:e})=>e["ease-out-power-1"]}
      ${({durations:e})=>e.md};
    will-change: background-color;
    cursor: pointer;
  }

  button:hover {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  .provider-image {
    width: ${({spacing:e})=>e["10"]};
    min-width: ${({spacing:e})=>e["10"]};
    height: ${({spacing:e})=>e["10"]};
    border-radius: calc(
      ${({borderRadius:e})=>e["4"]} - calc(${({spacing:e})=>e["3"]} / 2)
    );
    position: relative;
    overflow: hidden;
  }

  .network-icon {
    width: ${({spacing:e})=>e["3"]};
    height: ${({spacing:e})=>e["3"]};
    border-radius: calc(${({spacing:e})=>e["3"]} / 2);
    overflow: hidden;
    box-shadow:
      0 0 0 3px ${({tokens:e})=>e.theme.foregroundPrimary},
      0 0 0 3px ${({tokens:e})=>e.theme.backgroundPrimary};
    transition: box-shadow ${({easings:e})=>e["ease-out-power-1"]}
      ${({durations:e})=>e.md};
    will-change: box-shadow;
  }

  button:hover .network-icon {
    box-shadow:
      0 0 0 3px ${({tokens:e})=>e.core.glass010},
      0 0 0 3px ${({tokens:e})=>e.theme.backgroundPrimary};
  }
`;var R=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let O=class extends $.f{constructor(){super(...arguments),this.disabled=!1,this.color="inherit",this.label="",this.feeRange="",this.loading=!1,this.onClick=null}render(){return i.c`
      <button ?disabled=${this.disabled} @click=${this.onClick} ontouchstart>
        <wui-visual name=${(0,o.f)(this.name)} class="provider-image"></wui-visual>
        <wui-flex flexDirection="column" gap="01">
          <wui-text variant="md-regular" color="primary">${this.label}</wui-text>
          <wui-flex alignItems="center" justifyContent="flex-start" gap="4">
            <wui-text variant="sm-medium" color="primary">
              <wui-text variant="sm-regular" color="secondary">Fees</wui-text>
              ${this.feeRange}
            </wui-text>
            <wui-flex gap="2">
              <wui-icon name="bank" size="sm" color="default"></wui-icon>
              <wui-icon name="card" size="sm" color="default"></wui-icon>
            </wui-flex>
            ${this.networksTemplate()}
          </wui-flex>
        </wui-flex>
        ${this.loading?i.c`<wui-loading-spinner color="secondary" size="md"></wui-loading-spinner>`:i.c`<wui-icon name="chevronRight" color="default" size="sm"></wui-icon>`}
      </button>
    `}networksTemplate(){let e=y.f.getAllRequestedCaipNetworks(),t=e?.filter(e=>e?.assets?.imageId)?.slice(0,5);return i.c`
      <wui-flex class="networks">
        ${t?.map(e=>i.c`
            <wui-flex class="network-icon">
              <wui-image src=${(0,o.f)(C.f.getNetworkImage(e))}></wui-image>
            </wui-flex>
          `)}
      </wui-flex>
    `}};O.styles=[P],R([(0,k.f)({type:Boolean})],O.prototype,"disabled",void 0),R([(0,k.f)()],O.prototype,"color",void 0),R([(0,k.f)()],O.prototype,"name",void 0),R([(0,k.f)()],O.prototype,"label",void 0),R([(0,k.f)()],O.prototype,"feeRange",void 0),R([(0,k.f)({type:Boolean})],O.prototype,"loading",void 0),R([(0,k.f)()],O.prototype,"onClick",void 0),O=R([(0,l.f)("w3m-onramp-provider-item")],O),e.i(79091);var I=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let A="width=600,height=800,scrollbars=yes",j=class extends h.f{constructor(){super(),this.unsubscribe=[],this.providers=a.f.state.providers,this.unsubscribe.push(a.f.subscribeKey("providers",e=>{this.providers=e}))}render(){return i.c`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="2">
        ${this.onRampProvidersTemplate()}
      </wui-flex>
    `}onRampProvidersTemplate(){return this.providers.filter(e=>e.supportedChains.includes(y.f.state.activeChain??"eip155")).map(e=>i.c`
          <w3m-onramp-provider-item
            label=${e.label}
            name=${e.name}
            feeRange=${e.feeRange}
            @click=${()=>{this.onClickProvider(e)}}
            ?disabled=${!e.url}
            data-testid=${`onramp-provider-${e.name}`}
          ></w3m-onramp-provider-item>
        `)}async onClickProvider(e){let t=w.f.returnOpenHref("","popupWindow",A);b.f.push("BuyInProgress");try{await a.f.setSelectedProvider(e)}catch(e){throw t?.close(),e}let i=a.f.state.selectedProvider?.url||e.url;t?t.location.href=i:w.f.openHref(i,"popupWindow",A),g.f.sendEvent({type:"track",event:"SELECT_BUY_PROVIDER",properties:{provider:e.name,isSmartAccount:(0,v.P)(y.f.state.activeChain)===x.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}};I([(0,r.f)()],j.prototype,"providers",void 0),j=I([(0,l.f)("w3m-onramp-providers-view")],j),e.s(["W3mOnRampProvidersView",0,j],10970);var T=t;e.i(25597);let W=d.m`
  :host > wui-grid {
    max-height: 360px;
    overflow: auto;
  }

  wui-flex {
    transition: opacity ${({easings:e})=>e["ease-out-power-1"]}
      ${({durations:e})=>e.md};
    will-change: opacity;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-flex.disabled {
    opacity: 0.3;
    pointer-events: none;
    user-select: none;
  }
`;var B=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let D=class extends T.f{constructor(){super(),this.unsubscribe=[],this.selectedCurrency=a.f.state.purchaseCurrencies,this.tokens=a.f.state.purchaseCurrencies,this.tokenImages=n.f.state.tokenImages,this.checked=u.f.state.isLegalCheckboxChecked,this.unsubscribe.push(a.f.subscribe(e=>{this.selectedCurrency=e.purchaseCurrencies,this.tokens=e.purchaseCurrencies}),n.f.subscribeKey("tokenImages",e=>this.tokenImages=e),u.f.subscribeKey("isLegalCheckboxChecked",e=>{this.checked=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let{termsConditionsUrl:e,privacyPolicyUrl:t}=c.f.state,r=c.f.state.features?.legalCheckbox,n=!!(e||t)&&!!r&&!this.checked;return i.c`
      <w3m-legal-checkbox></w3m-legal-checkbox>
      <wui-flex
        flexDirection="column"
        .padding=${["0","3","3","3"]}
        gap="2"
        class=${(0,o.f)(n?"disabled":void 0)}
      >
        ${this.currenciesTemplate(n)}
      </wui-flex>
    `}currenciesTemplate(e=!1){return this.tokens.map(t=>i.c`
        <wui-list-item
          imageSrc=${(0,o.f)(this.tokenImages?.[t.symbol])}
          @click=${()=>this.selectToken(t)}
          variant="image"
          tabIdx=${(0,o.f)(e?-1:void 0)}
        >
          <wui-flex gap="1" alignItems="center">
            <wui-text variant="md-medium" color="primary">${t.name}</wui-text>
            <wui-text variant="sm-regular" color="secondary">${t.symbol}</wui-text>
          </wui-flex>
        </wui-list-item>
      `)}selectToken(e){e&&(a.f.setPurchaseCurrency(e),s.f.close())}};D.styles=W,B([(0,r.f)()],D.prototype,"selectedCurrency",void 0),B([(0,r.f)()],D.prototype,"tokens",void 0),B([(0,r.f)()],D.prototype,"tokenImages",void 0),B([(0,r.f)()],D.prototype,"checked",void 0),D=B([(0,l.f)("w3m-onramp-token-select-view")],D),e.s(["W3mOnrampTokensView",0,D],94985);var S=t,L=e.i(51116),z=e.i(42374),V=e.i(45639);e.i(17119),e.i(4750),e.i(79146),e.i(78989);let E=d.m`
  @keyframes shake {
    0% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(3px);
    }
    50% {
      transform: translateX(-3px);
    }
    75% {
      transform: translateX(3px);
    }
    100% {
      transform: translateX(0);
    }
  }

  wui-flex:first-child:not(:only-child) {
    position: relative;
  }

  wui-loading-thumbnail {
    position: absolute;
  }

  wui-visual {
    border-radius: calc(
      ${({borderRadius:e})=>e["1"]} * 9 - ${({borderRadius:e})=>e["3"]}
    );
    position: relative;
    overflow: hidden;
  }

  wui-icon-box {
    position: absolute;
    right: calc(${({spacing:e})=>e["1"]} * -1);
    bottom: calc(${({spacing:e})=>e["1"]} * -1);
    opacity: 0;
    transform: scale(0.5);
    transition:
      opacity ${({durations:e})=>e.lg} ${({easings:e})=>e["ease-out-power-2"]},
      transform ${({durations:e})=>e.lg}
        ${({easings:e})=>e["ease-out-power-2"]};
    will-change: opacity, transform;
  }

  wui-text[align='center'] {
    width: 100%;
    padding: 0px ${({spacing:e})=>e["4"]};
  }

  [data-error='true'] wui-icon-box {
    opacity: 1;
    transform: scale(1);
  }

  [data-error='true'] > wui-flex:first-child {
    animation: shake 250ms ${({easings:e})=>e["ease-out-power-2"]} both;
  }

  [data-retry='false'] wui-link {
    display: none;
  }

  [data-retry='true'] wui-link {
    display: block;
    opacity: 1;
  }

  wui-link {
    padding: ${({spacing:e})=>e["01"]} ${({spacing:e})=>e["2"]};
  }
`;var K=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let U=class extends S.f{constructor(){super(),this.unsubscribe=[],this.selectedOnRampProvider=a.f.state.selectedProvider,this.uri=L.f.state.wcUri,this.ready=!1,this.showRetry=!1,this.buffering=!1,this.error=!1,this.isMobile=!1,this.onRetry=void 0,this.unsubscribe.push(a.f.subscribeKey("selectedProvider",e=>{this.selectedOnRampProvider=e}))}disconnectedCallback(){this.intervalId&&clearInterval(this.intervalId)}render(){let e="Continue in external window";this.error?e="Buy failed":this.selectedOnRampProvider&&(e=`Buy in ${this.selectedOnRampProvider?.label}`);let t=this.error?"Buy can be declined from your side or due to and error on the provider app":"We’ll notify you once your Buy is processed";return i.c`
      <wui-flex
        data-error=${(0,o.f)(this.error)}
        data-retry=${this.showRetry}
        flexDirection="column"
        alignItems="center"
        .padding=${["10","5","5","5"]}
        gap="5"
      >
        <wui-flex justifyContent="center" alignItems="center">
          <wui-visual
            name=${(0,o.f)(this.selectedOnRampProvider?.name)}
            size="lg"
            class="provider-image"
          >
          </wui-visual>

          ${this.error?null:this.loaderTemplate()}

          <wui-icon-box
            color="error"
            icon="close"
            size="sm"
            border
            borderColor="wui-color-bg-125"
          ></wui-icon-box>
        </wui-flex>

        <wui-flex
          flexDirection="column"
          alignItems="center"
          gap="2"
          .padding=${["4","0","0","0"]}
        >
          <wui-text variant="md-medium" color=${this.error?"error":"primary"}>
            ${e}
          </wui-text>
          <wui-text align="center" variant="sm-medium" color="secondary">${t}</wui-text>
        </wui-flex>

        ${this.error?this.tryAgainTemplate():null}
      </wui-flex>

      <wui-flex .padding=${["0","5","5","5"]} justifyContent="center">
        <wui-link @click=${this.onCopyUri} color="secondary">
          <wui-icon size="sm" color="default" slot="iconLeft" name="copy"></wui-icon>
          Copy link
        </wui-link>
      </wui-flex>
    `}onTryAgain(){this.selectedOnRampProvider&&(this.error=!1,w.f.openHref(this.selectedOnRampProvider.url,"popupWindow","width=600,height=800,scrollbars=yes"))}tryAgainTemplate(){return this.selectedOnRampProvider?.url?i.c`<wui-button size="md" variant="accent" @click=${this.onTryAgain.bind(this)}>
      <wui-icon color="inherit" slot="iconLeft" name="refresh"></wui-icon>
      Try again
    </wui-button>`:null}loaderTemplate(){let e=V.f.state.themeVariables["--w3m-border-radius-master"],t=e?parseInt(e.replace("px",""),10):4;return i.c`<wui-loading-thumbnail radius=${9*t}></wui-loading-thumbnail>`}onCopyUri(){if(!this.selectedOnRampProvider?.url){z.f.showError("No link found"),b.f.goBack();return}try{w.f.copyToClopboard(this.selectedOnRampProvider.url),z.f.showSuccess("Link copied")}catch{z.f.showError("Failed to copy")}}};U.styles=E,K([(0,r.f)()],U.prototype,"intervalId",void 0),K([(0,r.f)()],U.prototype,"selectedOnRampProvider",void 0),K([(0,r.f)()],U.prototype,"uri",void 0),K([(0,r.f)()],U.prototype,"ready",void 0),K([(0,r.f)()],U.prototype,"showRetry",void 0),K([(0,r.f)()],U.prototype,"buffering",void 0),K([(0,r.f)()],U.prototype,"error",void 0),K([(0,k.f)({type:Boolean})],U.prototype,"isMobile",void 0),K([(0,k.f)()],U.prototype,"onRetry",void 0),U=K([(0,l.f)("w3m-buy-in-progress-view")],U),e.s(["W3mBuyInProgressView",0,U],64645);var q=t;let F=class extends q.f{render(){return i.c`
      <wui-flex
        flexDirection="column"
        .padding=${["6","10","5","10"]}
        alignItems="center"
        gap="5"
      >
        <wui-visual name="onrampCard"></wui-visual>
        <wui-flex flexDirection="column" gap="2" alignItems="center">
          <wui-text align="center" variant="md-medium" color="primary">
            Quickly and easily buy digital assets!
          </wui-text>
          <wui-text align="center" variant="sm-regular" color="secondary">
            Simply select your preferred onramp provider and add digital assets to your account
            using your credit card or bank transfer
          </wui-text>
        </wui-flex>
        <wui-button @click=${b.f.goBack}>
          <wui-icon size="sm" color="inherit" name="add" slot="iconLeft"></wui-icon>
          Buy
        </wui-button>
      </wui-flex>
    `}};F=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s}([(0,l.f)("w3m-what-is-a-buy-view")],F),e.s(["W3mWhatIsABuyView",0,F],22431);var N=t,M=t;e.i(39679);let Q=d.m`
  :host {
    width: 100%;
  }

  wui-loading-spinner {
    position: absolute;
    top: 50%;
    right: 20px;
    transform: translateY(-50%);
  }

  .currency-container {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: ${({spacing:e})=>e["2"]};
    height: 40px;
    padding: ${({spacing:e})=>e["2"]} ${({spacing:e})=>e["2"]}
      ${({spacing:e})=>e["2"]} ${({spacing:e})=>e["2"]};
    min-width: 95px;
    border-radius: ${({borderRadius:e})=>e.round};
    border: 1px solid ${({tokens:e})=>e.theme.foregroundPrimary};
    background: ${({tokens:e})=>e.theme.foregroundPrimary};
    cursor: pointer;
  }

  .currency-container > wui-image {
    height: 24px;
    width: 24px;
    border-radius: 50%;
  }
`;var X=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let Y=class extends M.f{constructor(){super(),this.unsubscribe=[],this.type="Token",this.value=0,this.currencies=[],this.selectedCurrency=this.currencies?.[0],this.currencyImages=n.f.state.currencyImages,this.tokenImages=n.f.state.tokenImages,this.unsubscribe.push(a.f.subscribeKey("purchaseCurrency",e=>{e&&"Fiat"!==this.type&&(this.selectedCurrency=this.formatPurchaseCurrency(e))}),a.f.subscribeKey("paymentCurrency",e=>{e&&"Token"!==this.type&&(this.selectedCurrency=this.formatPaymentCurrency(e))}),a.f.subscribe(e=>{"Fiat"===this.type?this.currencies=e.purchaseCurrencies.map(this.formatPurchaseCurrency):this.currencies=e.paymentCurrencies.map(this.formatPaymentCurrency)}),n.f.subscribe(e=>{this.currencyImages={...e.currencyImages},this.tokenImages={...e.tokenImages}}))}firstUpdated(){a.f.getAvailableCurrencies()}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=this.selectedCurrency?.symbol||"",t=this.currencyImages[e]||this.tokenImages[e];return i.c`<wui-input-text type="number" size="lg" value=${this.value}>
      ${this.selectedCurrency?i.c` <wui-flex
            class="currency-container"
            justifyContent="space-between"
            alignItems="center"
            gap="1"
            @click=${()=>s.f.open({view:`OnRamp${this.type}Select`})}
          >
            <wui-image src=${(0,o.f)(t)}></wui-image>
            <wui-text color="primary">${this.selectedCurrency.symbol}</wui-text>
          </wui-flex>`:i.c`<wui-loading-spinner></wui-loading-spinner>`}
    </wui-input-text>`}formatPaymentCurrency(e){return{name:e.id,symbol:e.id}}formatPurchaseCurrency(e){return{name:e.name,symbol:e.symbol}}};Y.styles=Q,X([(0,k.f)({type:String})],Y.prototype,"type",void 0),X([(0,k.f)({type:Number})],Y.prototype,"value",void 0),X([(0,r.f)()],Y.prototype,"currencies",void 0),X([(0,r.f)()],Y.prototype,"selectedCurrency",void 0),X([(0,r.f)()],Y.prototype,"currencyImages",void 0),X([(0,r.f)()],Y.prototype,"tokenImages",void 0),Y=X([(0,l.f)("w3m-onramp-input")],Y);let _=d.m`
  :host > wui-flex {
    width: 100%;
    max-width: 360px;
  }

  :host > wui-flex > wui-flex {
    border-radius: ${({borderRadius:e})=>e["8"]};
    width: 100%;
  }

  .amounts-container {
    width: 100%;
  }
`;var H=function(e,t,i,r){var o,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,i,s):o(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s};let G={USD:"$",EUR:"€",GBP:"£"},J=[100,250,500,1e3],Z=class extends N.f{constructor(){super(),this.unsubscribe=[],this.disabled=!1,this.caipAddress=y.f.state.activeCaipAddress,this.loading=s.f.state.loading,this.paymentCurrency=a.f.state.paymentCurrency,this.paymentAmount=a.f.state.paymentAmount,this.purchaseAmount=a.f.state.purchaseAmount,this.quoteLoading=a.f.state.quotesLoading,this.unsubscribe.push(y.f.subscribeKey("activeCaipAddress",e=>this.caipAddress=e),s.f.subscribeKey("loading",e=>{this.loading=e}),a.f.subscribe(e=>{this.paymentCurrency=e.paymentCurrency,this.paymentAmount=e.paymentAmount,this.purchaseAmount=e.purchaseAmount,this.quoteLoading=e.quotesLoading}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex flexDirection="column" justifyContent="center" alignItems="center">
        <wui-flex flexDirection="column" alignItems="center" gap="2">
          <w3m-onramp-input
            type="Fiat"
            @inputChange=${this.onPaymentAmountChange.bind(this)}
            .value=${this.paymentAmount||0}
          ></w3m-onramp-input>
          <w3m-onramp-input
            type="Token"
            .value=${this.purchaseAmount||0}
            .loading=${this.quoteLoading}
          ></w3m-onramp-input>
          <wui-flex justifyContent="space-evenly" class="amounts-container" gap="2">
            ${J.map(e=>i.c`<wui-button
                  variant=${this.paymentAmount===e?"accent-secondary":"neutral-secondary"}
                  size="md"
                  textVariant="md-medium"
                  fullWidth
                  @click=${()=>this.selectPresetAmount(e)}
                  >${`${G[this.paymentCurrency?.id||"USD"]} ${e}`}</wui-button
                >`)}
          </wui-flex>
          ${this.templateButton()}
        </wui-flex>
      </wui-flex>
    `}templateButton(){return this.caipAddress?i.c`<wui-button
          @click=${this.getQuotes.bind(this)}
          variant="accent-primary"
          fullWidth
          size="lg"
          borderRadius="xs"
        >
          Get quotes
        </wui-button>`:i.c`<wui-button
          @click=${this.openModal.bind(this)}
          variant="accent"
          fullWidth
          size="lg"
          borderRadius="xs"
        >
          Connect wallet
        </wui-button>`}getQuotes(){this.loading||s.f.open({view:"OnRampProviders"})}openModal(){s.f.open({view:"Connect"})}async onPaymentAmountChange(e){a.f.setPaymentAmount(Number(e.detail)),await a.f.getQuote()}async selectPresetAmount(e){a.f.setPaymentAmount(e),await a.f.getQuote()}};Z.styles=_,H([(0,k.f)({type:Boolean})],Z.prototype,"disabled",void 0),H([(0,r.f)()],Z.prototype,"caipAddress",void 0),H([(0,r.f)()],Z.prototype,"loading",void 0),H([(0,r.f)()],Z.prototype,"paymentCurrency",void 0),H([(0,r.f)()],Z.prototype,"paymentAmount",void 0),H([(0,r.f)()],Z.prototype,"purchaseAmount",void 0),H([(0,r.f)()],Z.prototype,"quoteLoading",void 0),Z=H([(0,l.f)("w3m-onramp-widget")],Z),e.s(["W3mOnrampWidget",0,Z],49516),e.i(33063),e.i(10970),e.i(94985),e.i(64645),e.i(22431),e.i(49516),e.s(["W3mBuyInProgressView",0,U,"W3mOnRampProvidersView",0,j,"W3mOnrampFiatSelectView",0,m,"W3mOnrampTokensView",0,D,"W3mOnrampWidget",0,Z,"W3mWhatIsABuyView",0,F],81827)},12468,e=>{"use strict";e.i(29521),e.s([])}]);