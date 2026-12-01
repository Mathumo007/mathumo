(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,21212,70604,52343,28463,61569,32575,7178,37440,81371,63757,87578,38596,13799,18007,35286,e=>{"use strict";e.i(91096),e.i(16252),e.i(91629),e.i(87218),e.i(67760),e.i(63487),e.i(82742),e.i(69689),e.i(87322),e.i(65480),e.i(53459),e.i(52513),e.i(11361),e.i(55297),e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var a=e.i(72072),n=e.i(1908),o=e.i(11255),r=e.i(42261),s=e.i(32383),c=e.i(51116),l=e.i(7629),d=e.i(36845),u=e.i(16588),h=e.i(20897),f=e.i(56600),p=e.i(98673),w=e.i(42374);e.i(57248);var m=e.i(19967),g=e.i(54726),b=t;e.i(58755),e.i(61903);var y=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let v=class extends b.f{constructor(){super(...arguments),this.platformTabs=[],this.unsubscribe=[],this.platforms=[],this.onSelectPlatfrom=void 0}disconnectCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=this.generateTabs();return i.c`
      <wui-flex justifyContent="center" .padding=${["0","0","4","0"]}>
        <wui-tabs .tabs=${e} .onTabChange=${this.onTabChange.bind(this)}></wui-tabs>
      </wui-flex>
    `}generateTabs(){let e=this.platforms.map(e=>{if("browser"===e)return{label:"Browser",icon:"extension",platform:"browser"};if("mobile"===e)return{label:"Mobile",icon:"mobile",platform:"mobile"};if("qrcode"===e)return{label:"Mobile",icon:"mobile",platform:"qrcode"};if("web"===e)return{label:"Webapp",icon:"browser",platform:"web"};if("desktop"===e)return{label:"Desktop",icon:"desktop",platform:"desktop"};return{label:"Browser",icon:"extension",platform:"unsupported"}});return this.platformTabs=e.map(({platform:e})=>e),e}onTabChange(e){let t=this.platformTabs[e];t&&this.onSelectPlatfrom?.(t)}};y([(0,a.f)({type:Array})],v.prototype,"platforms",void 0),y([(0,a.f)()],v.prototype,"onSelectPlatfrom",void 0),v=y([(0,m.f)("w3m-connecting-header")],v);var C=e.i(60226),x=e.i(23690),k=e.i(59057);let $=class extends k.f{constructor(){if(super(),!this.wallet)throw Error("w3m-connecting-wc-browser: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.onAutoConnect=this.onConnectProxy.bind(this),d.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"browser",displayIndex:this.wallet?.display_index,walletRank:this.wallet.order,view:p.f.state.view}})}async onConnectProxy(){try{this.error=!1;let{connectors:e}=C.f.state,t=e.find(e=>"ANNOUNCED"===e.type&&e.info?.rdns===this.wallet?.rdns||"INJECTED"===e.type||e.name===this.wallet?.name);if(t)await c.f.connectExternal(t,t.chain);else throw Error("w3m-connecting-wc-browser: No connector found");(!f.f.state.siwx||await x.f.isAuthenticated())&&h.f.close()}catch(e){e instanceof r.v&&e.originalName===o.Y.PROVIDER_RPC_ERROR_NAME.USER_REJECTED_REQUEST?d.f.sendEvent({type:"track",event:"USER_REJECTED",properties:{message:e.message}}):d.f.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:e?.message??"Unknown"}}),this.error=!0}}};$=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-connecting-wc-browser")],$);var E=k;let N=class extends E.f{constructor(){if(super(),!this.wallet)throw Error("w3m-connecting-wc-desktop: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.onRender=this.onRenderProxy.bind(this),d.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"desktop",displayIndex:this.wallet?.display_index,walletRank:this.wallet.order,view:p.f.state.view}})}onRenderProxy(){!this.ready&&this.uri&&(this.ready=!0,this.onConnect?.())}onConnectProxy(){if(this.wallet?.desktop_link&&this.uri)try{this.error=!1;let{desktop_link:e,name:t}=this.wallet,{redirect:i,href:a}=l.f.formatNativeUrl(e,this.uri);c.f.setWcLinking({name:t,href:a}),c.f.setRecentWallet(this.wallet),l.f.openHref(i,"_blank")}catch{this.error=!0}}};N=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-connecting-wc-desktop")],N);var A=e.i(57246),S=e.i(32713),T=k,I=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let R=class extends T.f{constructor(){if(super(),this.btnLabelTimeout=void 0,this.redirectDeeplink=void 0,this.redirectUniversalLink=void 0,this.target=void 0,this.preferUniversalLinks=f.f.state.experimental_preferUniversalLinks,this.isLoading=!0,this.onConnect=()=>{A.f.onConnectMobile(this.wallet)},!this.wallet)throw Error("w3m-connecting-wc-mobile: No wallet provided");this.secondaryBtnLabel="Open",this.secondaryLabel=S.W.CONNECT_LABELS.MOBILE,this.secondaryBtnIcon="externalLink",this.onHandleURI(),this.unsubscribe.push(c.f.subscribeKey("wcUri",()=>{this.onHandleURI()})),d.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"mobile",displayIndex:this.wallet?.display_index,walletRank:this.wallet.order,view:p.f.state.view}})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.btnLabelTimeout)}onHandleURI(){this.isLoading=!this.uri,!this.ready&&this.uri&&(this.ready=!0,this.onConnect?.())}onTryAgain(){c.f.setWcError(!1),this.onConnect?.()}};I([(0,n.f)()],R.prototype,"redirectDeeplink",void 0),I([(0,n.f)()],R.prototype,"redirectUniversalLink",void 0),I([(0,n.f)()],R.prototype,"target",void 0),I([(0,n.f)()],R.prototype,"preferUniversalLinks",void 0),I([(0,n.f)()],R.prototype,"isLoading",void 0),R=I([(0,m.f)("w3m-connecting-wc-mobile")],R),e.i(83601);var O=e.i(18153),P=e.i(40168),D=e.i(45639);e.i(23830),e.i(79146),e.i(13542),e.i(77905),e.i(96075),e.i(39758);var W=k;e.i(61084);var L=e.i(50139);let _=L.m`
  wui-shimmer {
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: ${({borderRadius:e})=>e[4]};
  }

  wui-qr-code {
    opacity: 0;
    animation-duration: ${({durations:e})=>e.xl};
    animation-timing-function: ${({easings:e})=>e["ease-out-power-2"]};
    animation-name: fade-in;
    animation-fill-mode: forwards;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;var U=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let j=class extends W.f{constructor(){super(),this.basic=!1}firstUpdated(){this.basic||d.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet?.name??"WalletConnect",platform:"qrcode",displayIndex:this.wallet?.display_index,walletRank:this.wallet?.order,view:p.f.state.view}})}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.forEach(e=>e())}render(){return this.onRenderProxy(),i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["0","5","5","5"]}
        gap="5"
      >
        <wui-shimmer width="100%"> ${this.qrCodeTemplate()} </wui-shimmer>
        <wui-text variant="lg-medium" color="primary"> Scan this QR Code with your phone </wui-text>
        ${this.copyTemplate()}
      </wui-flex>
      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}onRenderProxy(){!this.ready&&this.uri&&(this.ready=!0)}qrCodeTemplate(){if(!this.uri||!this.ready)return null;let e=this.wallet?this.wallet.name:void 0;c.f.setWcLinking(void 0),c.f.setRecentWallet(this.wallet);let t=D.f.state.themeVariables["--apkt-qr-color"]??D.f.state.themeVariables["--w3m-qr-color"];return i.c` <wui-qr-code
      theme=${D.f.state.themeMode}
      uri=${this.uri}
      imageSrc=${(0,O.f)(P.f.getWalletImage(this.wallet))}
      color=${(0,O.f)(t)}
      alt=${(0,O.f)(e)}
      data-testid="wui-qr-code"
    ></wui-qr-code>`}copyTemplate(){let e=!this.uri||!this.ready;return i.c`<wui-button
      .disabled=${e}
      @click=${this.onCopyUri}
      variant="neutral-secondary"
      size="sm"
      data-testid="copy-wc2-uri"
    >
      Copy link
      <wui-icon size="sm" color="inherit" name="copy" slot="iconRight"></wui-icon>
    </wui-button>`}};j.styles=_,U([(0,a.f)({type:Boolean})],j.prototype,"basic",void 0),j=U([(0,m.f)("w3m-connecting-wc-qrcode")],j);var F=t;e.i(92420);let B=class extends F.f{constructor(){if(super(),this.wallet=p.f.state.data?.wallet,!this.wallet)throw Error("w3m-connecting-wc-unsupported: No wallet provided");d.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"browser",displayIndex:this.wallet?.display_index,walletRank:this.wallet?.order,view:p.f.state.view}})}render(){return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["10","5","5","5"]}
        gap="5"
      >
        <wui-wallet-image
          size="lg"
          imageSrc=${(0,O.f)(P.f.getWalletImage(this.wallet))}
        ></wui-wallet-image>

        <wui-text variant="md-regular" color="primary">Not Detected</wui-text>
      </wui-flex>

      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}};B=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-connecting-wc-unsupported")],B);var M=k,V=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let z=class extends M.f{constructor(){if(super(),this.isLoading=!0,!this.wallet)throw Error("w3m-connecting-wc-web: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.secondaryBtnLabel="Open",this.secondaryLabel=S.W.CONNECT_LABELS.MOBILE,this.secondaryBtnIcon="externalLink",this.updateLoadingState(),this.unsubscribe.push(c.f.subscribeKey("wcUri",()=>{this.updateLoadingState()})),d.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"web",displayIndex:this.wallet?.display_index,walletRank:this.wallet?.order,view:p.f.state.view}})}updateLoadingState(){this.isLoading=!this.uri}onConnectProxy(){if(this.wallet?.webapp_link&&this.uri)try{this.error=!1;let{webapp_link:e,name:t}=this.wallet,{redirect:i,href:a}=l.f.formatUniversalUrl(e,this.uri);c.f.setWcLinking({name:t,href:a}),c.f.setRecentWallet(this.wallet),l.f.openHref(i,"_blank")}catch{this.error=!0}}};V([(0,n.f)()],z.prototype,"isLoading",void 0),z=V([(0,m.f)("w3m-connecting-wc-web")],z);let K=L.m`
  :host([data-mobile-fullscreen='true']) {
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  :host([data-mobile-fullscreen='true']) wui-ux-by-reown {
    margin-top: auto;
  }
`;var q=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let H=class extends t.f{constructor(){super(),this.wallet=p.f.state.data?.wallet,this.unsubscribe=[],this.platform=void 0,this.platforms=[],this.isSiwxEnabled=!!f.f.state.siwx,this.remoteFeatures=f.f.state.remoteFeatures,this.displayBranding=!0,this.basic=!1,this.determinePlatforms(),this.initializeConnection(),this.unsubscribe.push(f.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return f.f.state.enableMobileFullScreen&&this.setAttribute("data-mobile-fullscreen","true"),i.c`
      ${this.headerTemplate()}
      <div class="platform-container">${this.platformTemplate()}</div>
      ${this.reownBrandingTemplate()}
    `}reownBrandingTemplate(){return this.remoteFeatures?.reownBranding&&this.displayBranding?i.c`<wui-ux-by-reown></wui-ux-by-reown>`:null}async initializeConnection(e=!1){if("browser"!==this.platform&&(!f.f.state.manualWCControl||e))try{let{wcPairingExpiry:t,status:i}=c.f.state,{redirectView:a}=p.f.state.data??{};if(e||f.f.state.enableEmbedded||l.f.isPairingExpired(t)||"connecting"===i){let e=c.f.getConnections(s.f.state.activeChain),t=this.remoteFeatures?.multiWallet,i=e.length>0;await c.f.connectWalletConnect({cache:"never"}),this.isSiwxEnabled||(i&&t?(p.f.replace("ProfileWallets"),w.f.showSuccess("New Wallet Added")):a?p.f.replace(a):h.f.close())}}catch(e){if(e instanceof Error&&e.message.includes("An error occurred when attempting to switch chain")&&!f.f.state.enableNetworkSwitch&&s.f.state.activeChain){s.f.setActiveCaipNetwork(g.f.getUnsupportedNetwork(`${s.f.state.activeChain}:${s.f.state.activeCaipNetwork?.id}`)),s.f.showUnsupportedChainUI();return}e instanceof r.v&&e.originalName===o.Y.PROVIDER_RPC_ERROR_NAME.USER_REJECTED_REQUEST?d.f.sendEvent({type:"track",event:"USER_REJECTED",properties:{message:e.message}}):d.f.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:e?.message??"Unknown"}}),c.f.setWcError(!0),w.f.showError(e.message??"Connection error"),c.f.resetWcConnection(),p.f.goBack()}}determinePlatforms(){if(!this.wallet){this.platforms.push("qrcode"),this.platform="qrcode";return}if(this.platform)return;let{mobile_link:e,desktop_link:t,webapp_link:i,injected:a,rdns:n}=this.wallet,o=a?.map(({injected_id:e})=>e).filter(Boolean),r=[...n?[n]:o??[]],d=!f.f.state.isUniversalProvider&&r.length,h=c.f.checkInstalled(r),p=d&&h,w=t&&!l.f.isMobile();p&&!s.f.state.noAdapters&&this.platforms.push("browser"),e&&this.platforms.push(l.f.isMobile()?"mobile":"qrcode"),i&&this.platforms.push("web"),w&&this.platforms.push("desktop");let m=u.z.isCustomDeeplinkWallet(this.wallet.id,s.f.state.activeChain);p||!d||s.f.state.noAdapters||m||this.platforms.push("unsupported"),this.platform=this.platforms[0]}platformTemplate(){switch(this.platform){case"browser":return i.c`<w3m-connecting-wc-browser></w3m-connecting-wc-browser>`;case"web":return i.c`<w3m-connecting-wc-web></w3m-connecting-wc-web>`;case"desktop":return i.c`
          <w3m-connecting-wc-desktop .onRetry=${()=>this.initializeConnection(!0)}>
          </w3m-connecting-wc-desktop>
        `;case"mobile":return i.c`
          <w3m-connecting-wc-mobile isMobile .onRetry=${()=>this.initializeConnection(!0)}>
          </w3m-connecting-wc-mobile>
        `;case"qrcode":return i.c`<w3m-connecting-wc-qrcode ?basic=${this.basic}></w3m-connecting-wc-qrcode>`;default:return i.c`<w3m-connecting-wc-unsupported></w3m-connecting-wc-unsupported>`}}headerTemplate(){return this.platforms.length>1?i.c`
      <w3m-connecting-header
        .platforms=${this.platforms}
        .onSelectPlatfrom=${this.onSelectPlatform.bind(this)}
      >
      </w3m-connecting-header>
    `:null}async onSelectPlatform(e){let t=this.shadowRoot?.querySelector("div");t&&(await t.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.platform=e,t.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}};H.styles=K,q([(0,n.f)()],H.prototype,"platform",void 0),q([(0,n.f)()],H.prototype,"platforms",void 0),q([(0,n.f)()],H.prototype,"isSiwxEnabled",void 0),q([(0,n.f)()],H.prototype,"remoteFeatures",void 0),q([(0,a.f)({type:Boolean})],H.prototype,"displayBranding",void 0),q([(0,a.f)({type:Boolean})],H.prototype,"basic",void 0),H=q([(0,m.f)("w3m-connecting-wc-view")],H),e.s(["W3mConnectingWcView",0,H],70604);var G=t,Y=e.i(18032),X=e.i(2477);e.i(48023),e.i(69529);var J=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let Q=class extends G.f{constructor(){super(),this.unsubscribe=[],this.isMobile=l.f.isMobile(),this.remoteFeatures=f.f.state.remoteFeatures,this.unsubscribe.push(f.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){if(this.isMobile){let{featured:e,recommended:t}=Y.f.state,{customWallets:a}=f.f.state,n=X.f.getRecentWallets(),o=e.length||t.length||a?.length||n.length;return i.c`<wui-flex flexDirection="column" gap="2" .margin=${["1","3","3","3"]}>
        ${o?i.c`<w3m-connector-list></w3m-connector-list>`:null}
        <w3m-all-wallets-widget></w3m-all-wallets-widget>
      </wui-flex>`}return i.c`<wui-flex flexDirection="column" .padding=${["0","0","4","0"]}>
        <w3m-connecting-wc-view ?basic=${!0} .displayBranding=${!1}></w3m-connecting-wc-view>
        <wui-flex flexDirection="column" .padding=${["0","3","0","3"]}>
          <w3m-all-wallets-widget></w3m-all-wallets-widget>
        </wui-flex>
      </wui-flex>
      ${this.reownBrandingTemplate()} `}reownBrandingTemplate(){return this.remoteFeatures?.reownBranding?i.c` <wui-flex flexDirection="column" .padding=${["1","0","1","0"]}>
      <wui-ux-by-reown></wui-ux-by-reown>
    </wui-flex>`:null}};J([(0,n.f)()],Q.prototype,"isMobile",void 0),J([(0,n.f)()],Q.prototype,"remoteFeatures",void 0),Q=J([(0,m.f)("w3m-connecting-wc-basic-view")],Q),e.s(["W3mConnectingWcBasicView",0,Q],52343);var Z=t,ee=e.i(41441),et=e.i(88651);e.i(17119),e.i(4750);var ei=e.i(25535),ea=e.i(40697);let en=ea.m`
  .continue-button-container {
    width: 100%;
  }
`;var eo=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let er=class extends Z.f{constructor(){super(...arguments),this.loading=!1}render(){return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        gap="6"
        .padding=${["0","0","4","0"]}
      >
        ${this.onboardingTemplate()} ${this.buttonsTemplate()}
        <wui-link
          @click=${()=>{l.f.openHref(ee.f.URLS.FAQ,"_blank")}}
        >
          Learn more about names
          <wui-icon color="inherit" slot="iconRight" name="externalLink"></wui-icon>
        </wui-link>
      </wui-flex>
    `}onboardingTemplate(){return i.c` <wui-flex
      flexDirection="column"
      gap="6"
      alignItems="center"
      .padding=${["0","6","0","6"]}
    >
      <wui-flex gap="3" alignItems="center" justifyContent="center">
        <wui-icon-box icon="id" size="xl" iconSize="xxl" color="default"></wui-icon-box>
      </wui-flex>
      <wui-flex flexDirection="column" alignItems="center" gap="3">
        <wui-text align="center" variant="lg-medium" color="primary">
          Choose your account name
        </wui-text>
        <wui-text align="center" variant="md-regular" color="primary">
          Finally say goodbye to 0x addresses, name your account to make it easier to exchange
          assets
        </wui-text>
      </wui-flex>
    </wui-flex>`}buttonsTemplate(){return i.c`<wui-flex
      .padding=${["0","8","0","8"]}
      gap="3"
      class="continue-button-container"
    >
      <wui-button
        fullWidth
        .loading=${this.loading}
        size="lg"
        borderRadius="xs"
        @click=${this.handleContinue.bind(this)}
        >Choose name
      </wui-button>
    </wui-flex>`}handleContinue(){p.f.push("RegisterAccountName"),d.f.sendEvent({type:"track",event:"OPEN_ENS_FLOW",properties:{isSmartAccount:(0,et.P)(s.f.state.activeChain)===ei.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}};er.styles=en,eo([(0,n.f)()],er.prototype,"loading",void 0),er=eo([(0,m.f)("w3m-choose-account-name-view")],er),e.s(["W3mChooseAccountNameView",0,er],28463);var es=t;e.i(46878);let ec=class extends es.f{constructor(){super(...arguments),this.wallet=p.f.state.data?.wallet}render(){if(!this.wallet)throw Error("w3m-downloads-view");return i.c`
      <wui-flex gap="2" flexDirection="column" .padding=${["3","3","4","3"]}>
        ${this.chromeTemplate()} ${this.iosTemplate()} ${this.androidTemplate()}
        ${this.homepageTemplate()}
      </wui-flex>
    `}chromeTemplate(){return this.wallet?.chrome_store?i.c`<wui-list-item
      variant="icon"
      icon="chromeStore"
      iconVariant="square"
      @click=${this.onChromeStore.bind(this)}
      chevron
    >
      <wui-text variant="md-medium" color="primary">Chrome Extension</wui-text>
    </wui-list-item>`:null}iosTemplate(){return this.wallet?.app_store?i.c`<wui-list-item
      variant="icon"
      icon="appStore"
      iconVariant="square"
      @click=${this.onAppStore.bind(this)}
      chevron
    >
      <wui-text variant="md-medium" color="primary">iOS App</wui-text>
    </wui-list-item>`:null}androidTemplate(){return this.wallet?.play_store?i.c`<wui-list-item
      variant="icon"
      icon="playStore"
      iconVariant="square"
      @click=${this.onPlayStore.bind(this)}
      chevron
    >
      <wui-text variant="md-medium" color="primary">Android App</wui-text>
    </wui-list-item>`:null}homepageTemplate(){return this.wallet?.homepage?i.c`
      <wui-list-item
        variant="icon"
        icon="browser"
        iconVariant="square-blue"
        @click=${this.onHomePage.bind(this)}
        chevron
      >
        <wui-text variant="md-medium" color="primary">Website</wui-text>
      </wui-list-item>
    `:null}openStore(e){e.href&&this.wallet&&(d.f.sendEvent({type:"track",event:"GET_WALLET",properties:{name:this.wallet.name,walletRank:this.wallet.order,explorerId:this.wallet.id,type:e.type}}),l.f.openHref(e.href,"_blank"))}onChromeStore(){this.wallet?.chrome_store&&this.openStore({href:this.wallet.chrome_store,type:"chrome_store"})}onAppStore(){this.wallet?.app_store&&this.openStore({href:this.wallet.app_store,type:"app_store"})}onPlayStore(){this.wallet?.play_store&&this.openStore({href:this.wallet.play_store,type:"play_store"})}onHomePage(){this.wallet?.homepage&&this.openStore({href:this.wallet.homepage,type:"homepage"})}};ec=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-downloads-view")],ec),e.s(["W3mDownloadsView",0,ec],61569);var el=t;let ed=class extends el.f{render(){return i.c`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="2">
        ${this.recommendedWalletsTemplate()}
        <w3m-list-wallet
          name="Explore all"
          showAllWallets
          walletIcon="allWallets"
          icon="externalLink"
          size="sm"
          @click=${()=>{l.f.openHref("https://walletguide.walletconnect.com/","_blank")}}
        ></w3m-list-wallet>
      </wui-flex>
    `}recommendedWalletsTemplate(){let{recommended:e,featured:t}=Y.f.state,{customWallets:a}=f.f.state;return[...t,...a??[],...e].slice(0,4).map((e,t)=>i.c`
        <w3m-list-wallet
          displayIndex=${t}
          name=${e.name??"Unknown"}
          tagVariant="accent"
          size="sm"
          imageSrc=${(0,O.f)(P.f.getWalletImage(e))}
          @click=${()=>{this.onWalletClick(e)}}
        ></w3m-list-wallet>
      `)}onWalletClick(e){d.f.sendEvent({type:"track",event:"GET_WALLET",properties:{name:e.name,walletRank:void 0,explorerId:e.id,type:"homepage"}}),l.f.openHref(e.homepage??"https://walletguide.walletconnect.com","_blank")}};ed=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-get-wallet-view")],ed),e.s(["W3mGetWalletView",0,ed],32575);var eu=t,eh=t;e.i(38751);var ef=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let ep=class extends eh.f{constructor(){super(...arguments),this.data=[]}render(){return i.c`
      <wui-flex flexDirection="column" alignItems="center" gap="4">
        ${this.data.map(e=>i.c`
            <wui-flex flexDirection="column" alignItems="center" gap="5">
              <wui-flex flexDirection="row" justifyContent="center" gap="1">
                ${e.images.map(e=>i.c`<wui-visual size="sm" name=${e}></wui-visual>`)}
              </wui-flex>
            </wui-flex>
            <wui-flex flexDirection="column" alignItems="center" gap="1">
              <wui-text variant="md-regular" color="primary" align="center">${e.title}</wui-text>
              <wui-text variant="sm-regular" color="secondary" align="center"
                >${e.text}</wui-text
              >
            </wui-flex>
          `)}
      </wui-flex>
    `}};ef([(0,a.f)({type:Array})],ep.prototype,"data",void 0),ep=ef([(0,m.f)("w3m-help-widget")],ep);let ew=[{images:["login","profile","lock"],title:"One login for all of web3",text:"Log in to any app by connecting your wallet. Say goodbye to countless passwords!"},{images:["defi","nft","eth"],title:"A home for your digital assets",text:"A wallet lets you store, send and receive digital assets like cryptocurrencies and NFTs."},{images:["browser","noun","dao"],title:"Your gateway to a new web",text:"With your wallet, you can explore and interact with DeFi, NFTs, DAOs, and much more."}],em=class extends eu.f{render(){return i.c`
      <wui-flex
        flexDirection="column"
        .padding=${["6","5","5","5"]}
        alignItems="center"
        gap="5"
      >
        <w3m-help-widget .data=${ew}></w3m-help-widget>
        <wui-button variant="accent-primary" size="md" @click=${this.onGetWallet.bind(this)}>
          <wui-icon color="inherit" slot="iconLeft" name="wallet"></wui-icon>
          Get a wallet
        </wui-button>
      </wui-flex>
    `}onGetWallet(){d.f.sendEvent({type:"track",event:"CLICK_GET_WALLET_HELP"}),p.f.push("GetWallet")}};em=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-what-is-a-wallet-view")],em),e.s(["W3mWhatIsAWalletView",0,em],7178);var eg=t,eb=e.i(60871);e.i(5786),e.i(56630);let ey=L.m`
  wui-flex {
    max-height: clamp(360px, 540px, 80vh);
    overflow: scroll;
    scrollbar-width: none;
    transition: opacity ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: opacity;
  }
  wui-flex::-webkit-scrollbar {
    display: none;
  }
  wui-flex.disabled {
    opacity: 0.3;
    pointer-events: none;
    user-select: none;
  }
`;var ev=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eC=class extends eg.f{constructor(){super(),this.unsubscribe=[],this.checked=eb.f.state.isLegalCheckboxChecked,this.unsubscribe.push(eb.f.subscribeKey("isLegalCheckboxChecked",e=>{this.checked=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let{termsConditionsUrl:e,privacyPolicyUrl:t}=f.f.state,a=f.f.state.features?.legalCheckbox,n=!!(e||t)&&!!a,o=n&&!this.checked;return i.c`
      <w3m-legal-checkbox></w3m-legal-checkbox>
      <wui-flex
        flexDirection="column"
        .padding=${n?["0","3","3","3"]:"3"}
        gap="2"
        class=${(0,O.f)(o?"disabled":void 0)}
      >
        <w3m-wallet-login-list tabIdx=${(0,O.f)(o?-1:void 0)}></w3m-wallet-login-list>
      </wui-flex>
    `}};eC.styles=ey,ev([(0,n.f)()],eC.prototype,"checked",void 0),eC=ev([(0,m.f)("w3m-connect-wallets-view")],eC),e.s(["W3mConnectWalletsView",0,eC],37440);var ex=t,ek=e.i(83423);e.i(73060),e.i(45493);let e$=ea.m`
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

  @keyframes pulse {
    0% {
      transform: scale(0.8);
      opacity: 0;
    }
    50% {
      transform: scale(1.05);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  wui-flex:first-child:not(:only-child) {
    position: relative;
  }

  wui-loading-hexagon {
    position: absolute;
  }

  wui-icon-box {
    position: absolute;
    right: 4px;
    bottom: 0;
    opacity: 0;
    transform: scale(0.5);
    z-index: 1;
  }

  wui-button {
    display: none;
  }

  [data-error='true'] wui-icon-box {
    opacity: 1;
    transform: scale(1);
  }

  [data-error='true'] > wui-flex:first-child {
    animation: shake 250ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }

  [data-success='true'] wui-icon-box {
    opacity: 1;
    transform: scale(1);
    animation: pulse 400ms ease;
  }

  wui-button[data-retry='true'] {
    display: block;
    opacity: 1;
  }
`;var eE=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eN=class extends ex.f{constructor(){super(),this.network=p.f.state.data?.network,this.unsubscribe=[],this.showRetry=!1,this.error=!1,this.success=!1}disconnectedCallback(){this.unsubscribe.forEach(e=>e()),this.switchSuccessTimeout&&(clearTimeout(this.switchSuccessTimeout),this.switchSuccessTimeout=void 0)}firstUpdated(){this.onSwitchNetwork()}render(){if(!this.network)throw Error("w3m-network-switch-view: No network provided");this.onShowRetry();let e=this.getLabel(),t=this.getSubLabel();return i.c`
      <wui-flex
        data-error=${this.error}
        data-success=${this.success}
        flexDirection="column"
        alignItems="center"
        .padding=${["10","5","10","5"]}
        gap="7"
      >
        <wui-flex justifyContent="center" alignItems="center">
          <wui-network-image
            size="lg"
            imageSrc=${(0,O.f)(P.f.getNetworkImage(this.network))}
          ></wui-network-image>

          ${this.error||this.success?null:i.c`<wui-loading-hexagon></wui-loading-hexagon>`}
          ${this.success?i.c`<wui-icon-box color="success" icon="checkmark" size="sm"></wui-icon-box>`:i.c`<wui-icon-box color="error" icon="close" size="sm"></wui-icon-box>`}
        </wui-flex>

        <wui-flex flexDirection="column" alignItems="center" gap="2">
          <wui-text align="center" variant="h6-regular" color="primary">${e}</wui-text>
          <wui-text align="center" variant="md-regular" color="secondary">${t}</wui-text>
        </wui-flex>

        <wui-button
          data-retry=${this.showRetry}
          variant="accent-primary"
          size="md"
          .disabled=${!this.error}
          @click=${this.onSwitchNetwork.bind(this)}
        >
          <wui-icon color="inherit" slot="iconLeft" name="refresh"></wui-icon>
          Try again
        </wui-button>
      </wui-flex>
    `}getSubLabel(){let e=C.f.getConnectorId(s.f.state.activeChain);return C.f.getAuthConnector()&&e===ek.f.CONNECTOR_ID.AUTH||this.success?"":this.error?"Switch can be declined if chain is not supported by a wallet or previous request is still active":"Accept connection request in your wallet"}getLabel(){let e=C.f.getConnectorId(s.f.state.activeChain);return C.f.getAuthConnector()&&e===ek.f.CONNECTOR_ID.AUTH?`Switching to ${this.network?.name??"Unknown"} network...`:this.success?`Switched to ${this.network?.name??"Unknown"}`:this.error?"Switch declined":"Approve in wallet"}onShowRetry(){if(this.error&&!this.showRetry){this.showRetry=!0;let e=this.shadowRoot?.querySelector("wui-button");e?.animate([{opacity:0},{opacity:1}],{fill:"forwards",easing:"ease"})}}async onSwitchNetwork(){try{this.error=!1,this.success=!1,s.f.state.activeChain!==this.network?.chainNamespace&&s.f.setIsSwitchingNamespace(!0),this.network&&(await s.f.switchActiveNetwork(this.network,{throwOnFailure:!0}),await x.f.isAuthenticated()&&this.onSwitchSuccess())}catch(e){this.error=!0,s.f.setIsSwitchingNamespace(!1)}}async onSwitchSuccess(){this.success=!0,await new Promise(e=>{this.switchSuccessTimeout=setTimeout(e,1100)}),p.f.goBack()}};eN.styles=e$,eE([(0,n.f)()],eN.prototype,"showRetry",void 0),eE([(0,n.f)()],eN.prototype,"error",void 0),eE([(0,n.f)()],eN.prototype,"success",void 0),eN=eE([(0,m.f)("w3m-network-switch-view")],eN),e.s(["W3mNetworkSwitchView",0,eN],81371);var eA=t,eS=e.i(7627),eT=e.i(88527);e.i(39679),e.i(85638);let eI=ea.m`
  .container {
    max-height: 360px;
    overflow: auto;
  }

  .container::-webkit-scrollbar {
    display: none;
  }
`;var eR=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eO=class extends eA.f{constructor(){super(),this.unsubscribe=[],this.network=s.f.state.activeCaipNetwork,this.requestedCaipNetworks=s.f.getCaipNetworks(),this.search="",this.onDebouncedSearch=l.f.debounce(e=>{this.search=e},100),this.unsubscribe.push(eS.f.subscribeNetworkImages(()=>this.requestUpdate()),s.f.subscribeKey("activeCaipNetwork",e=>this.network=e),s.f.subscribe(()=>{this.requestedCaipNetworks=s.f.getAllRequestedCaipNetworks()}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      ${this.templateSearchInput()}
      <wui-flex
        class="container"
        .padding=${["0","3","3","3"]}
        flexDirection="column"
        gap="2"
      >
        ${this.networksTemplate()}
      </wui-flex>
    `}templateSearchInput(){return i.c`
      <wui-flex gap="2" .padding=${["0","3","3","3"]}>
        <wui-input-text
          @inputChange=${this.onInputChange.bind(this)}
          class="network-search-input"
          size="md"
          placeholder="Search network"
          icon="search"
        ></wui-input-text>
      </wui-flex>
    `}onInputChange(e){this.onDebouncedSearch(e.detail)}networksTemplate(){let e=s.f.getAllApprovedCaipNetworkIds(),t=l.f.sortRequestedNetworks(e,this.requestedCaipNetworks);return this.search?this.filteredNetworks=t?.filter(e=>e?.name?.toLowerCase().includes(this.search.toLowerCase())):this.filteredNetworks=t,this.filteredNetworks?.map(e=>i.c`
        <wui-list-network
          .selected=${this.network?.id===e.id}
          imageSrc=${(0,O.f)(P.f.getNetworkImage(e))}
          type="network"
          name=${e.name??e.id}
          @click=${()=>this.onSwitchNetwork(e)}
          .disabled=${s.f.isCaipNetworkDisabled(e)}
          data-testid=${`w3m-network-switch-${e.name??e.id}`}
        ></wui-list-network>
      `)}onSwitchNetwork(e){eT.f.onSwitchNetwork({network:e})}};eO.styles=eI,eR([(0,n.f)()],eO.prototype,"network",void 0),eR([(0,n.f)()],eO.prototype,"requestedCaipNetworks",void 0),eR([(0,n.f)()],eO.prototype,"filteredNetworks",void 0),eR([(0,n.f)()],eO.prototype,"search",void 0),eO=eR([(0,m.f)("w3m-networks-view")],eO),e.s(["W3mNetworksView",0,eO],63757);var eP=t;let eD=L.m`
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

  wui-visual::after {
    content: '';
    display: block;
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    border-radius: calc(
      ${({borderRadius:e})=>e["1"]} * 9 - ${({borderRadius:e})=>e["3"]}
    );
    box-shadow: inset 0 0 0 1px ${({tokens:e})=>e.core.glass010};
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

  .capitalize {
    text-transform: capitalize;
  }
`;var eW=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eL={eip155:"eth",solana:"solana",bip122:"bitcoin",polkadot:void 0},e_=class extends eP.f{constructor(){super(...arguments),this.unsubscribe=[],this.switchToChain=p.f.state.data?.switchToChain,this.caipNetwork=p.f.state.data?.network,this.activeChain=s.f.state.activeChain}firstUpdated(){this.unsubscribe.push(s.f.subscribeKey("activeChain",e=>this.activeChain=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=this.switchToChain?ek.f.CHAIN_NAME_MAP[this.switchToChain]:"supported";if(!this.switchToChain)return null;let t=ek.f.CHAIN_NAME_MAP[this.switchToChain];return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["4","2","2","2"]}
        gap="4"
      >
        <wui-flex justifyContent="center" flexDirection="column" alignItems="center" gap="2">
          <wui-visual
            size="md"
            name=${(0,O.f)(eL[this.switchToChain])}
          ></wui-visual>
          <wui-flex gap="2" flexDirection="column" alignItems="center">
            <wui-text
              data-testid=${`w3m-switch-active-chain-to-${t}`}
              variant="lg-regular"
              color="primary"
              align="center"
              >Switch to <span class="capitalize">${t}</span></wui-text
            >
            <wui-text variant="md-regular" color="secondary" align="center">
              Connected wallet doesn't support connecting to ${e} chain. You
              need to connect with a different wallet.
            </wui-text>
          </wui-flex>
          <wui-button
            data-testid="w3m-switch-active-chain-button"
            size="md"
            @click=${this.switchActiveChain.bind(this)}
            >Switch</wui-button
          >
        </wui-flex>
      </wui-flex>
    `}async switchActiveChain(){this.switchToChain&&(s.f.setIsSwitchingNamespace(!0),C.f.setFilterByNamespace(this.switchToChain),this.caipNetwork?await s.f.switchActiveNetwork(this.caipNetwork):s.f.setActiveNamespace(this.switchToChain),p.f.reset("Connect"))}};e_.styles=eD,eW([(0,a.f)()],e_.prototype,"activeChain",void 0),e_=eW([(0,m.f)("w3m-switch-active-chain-view")],e_),e.s(["W3mSwitchActiveChainView",0,e_],87578);var eU=t;let ej=[{images:["network","layers","system"],title:"The system’s nuts and bolts",text:"A network is what brings the blockchain to life, as this technical infrastructure allows apps to access the ledger and smart contract services."},{images:["noun","defiAlt","dao"],title:"Designed for different uses",text:"Each network is designed differently, and may therefore suit certain apps and experiences."}],eF=class extends eU.f{render(){return i.c`
      <wui-flex
        flexDirection="column"
        .padding=${["6","5","5","5"]}
        alignItems="center"
        gap="5"
      >
        <w3m-help-widget .data=${ej}></w3m-help-widget>
        <wui-button
          variant="accent-primary"
          size="md"
          @click=${()=>{l.f.openHref("https://ethereum.org/en/developers/docs/networks/","_blank")}}
        >
          Learn more
          <wui-icon color="inherit" slot="iconRight" name="externalLink"></wui-icon>
        </wui-button>
      </wui-flex>
    `}};eF=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-what-is-a-network-view")],eF),e.s(["W3mWhatIsANetworkView",0,eF],38596);var eB=t;e.i(28848);let eM=ea.m`
  :host > wui-flex {
    max-height: clamp(360px, 540px, 80vh);
    overflow: scroll;
    scrollbar-width: none;
  }

  :host > wui-flex::-webkit-scrollbar {
    display: none;
  }
`;var eV=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let ez=class extends eB.f{constructor(){super(),this.swapUnsupportedChain=p.f.state.data?.swapUnsupportedChain,this.unsubscribe=[],this.disconnecting=!1,this.remoteFeatures=f.f.state.remoteFeatures,this.unsubscribe.push(eS.f.subscribeNetworkImages(()=>this.requestUpdate()),f.f.subscribeKey("remoteFeatures",e=>{this.remoteFeatures=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex class="container" flexDirection="column" gap="0">
        <wui-flex
          class="container"
          flexDirection="column"
          .padding=${["3","5","2","5"]}
          alignItems="center"
          gap="5"
        >
          ${this.descriptionTemplate()}
        </wui-flex>

        <wui-flex flexDirection="column" padding="3" gap="2"> ${this.networksTemplate()} </wui-flex>

        <wui-separator text="or"></wui-separator>
        <wui-flex flexDirection="column" padding="3" gap="2">
          <wui-list-item
            variant="icon"
            iconVariant="overlay"
            icon="signOut"
            ?chevron=${!1}
            .loading=${this.disconnecting}
            @click=${this.onDisconnect.bind(this)}
            data-testid="disconnect-button"
          >
            <wui-text variant="md-medium" color="secondary">Disconnect</wui-text>
          </wui-list-item>
        </wui-flex>
      </wui-flex>
    `}descriptionTemplate(){return this.swapUnsupportedChain?i.c`
        <wui-text variant="sm-regular" color="secondary" align="center">
          The swap feature doesn’t support your current network. Switch to an available option to
          continue.
        </wui-text>
      `:i.c`
      <wui-text variant="sm-regular" color="secondary" align="center">
        This app doesn’t support your current network. Switch to an available option to continue.
      </wui-text>
    `}networksTemplate(){let e=s.f.getAllRequestedCaipNetworks(),t=s.f.getAllApprovedCaipNetworkIds(),a=l.f.sortRequestedNetworks(t,e);return(this.swapUnsupportedChain?a.filter(e=>S.W.SWAP_SUPPORTED_NETWORKS.includes(e.caipNetworkId)):a).map(e=>i.c`
        <wui-list-network
          imageSrc=${(0,O.f)(P.f.getNetworkImage(e))}
          name=${e.name??"Unknown"}
          @click=${()=>this.onSwitchNetwork(e)}
        >
        </wui-list-network>
      `)}async onDisconnect(){try{this.disconnecting=!0;let e=s.f.state.activeChain,t=c.f.getConnections(e).length>0,i=e&&C.f.state.activeConnectorIds[e],a=this.remoteFeatures?.multiWallet;await c.f.disconnect(a?{id:i,namespace:e}:{}),t&&a&&(p.f.push("ProfileWallets"),w.f.showSuccess("Wallet deleted"))}catch{d.f.sendEvent({type:"track",event:"DISCONNECT_ERROR",properties:{message:"Failed to disconnect"}}),w.f.showError("Failed to disconnect")}finally{this.disconnecting=!1}}async onSwitchNetwork(e){let t=s.f.getActiveCaipAddress(),i=s.f.getAllApprovedCaipNetworkIds(),a=(s.f.getNetworkProp("supportsAllNetworks",e.chainNamespace),p.f.state.data);if(t)if(i?.includes(e.caipNetworkId))try{await s.f.switchActiveNetwork(e,{throwOnFailure:!0})}catch(e){w.f.showError("Failed to switch network")}else p.f.push("SwitchNetwork",{...a,network:e});else t||(s.f.setActiveCaipNetwork(e),p.f.push("Connect"))}};ez.styles=eM,eV([(0,n.f)()],ez.prototype,"disconnecting",void 0),eV([(0,n.f)()],ez.prototype,"remoteFeatures",void 0),ez=eV([(0,m.f)("w3m-unsupported-chain-view")],ez),e.s(["W3mUnsupportedChainView",0,ez],13799);var eK=t;e.i(30328);let eq=ea.m`
  :host > wui-flex {
    max-height: clamp(360px, 540px, 80vh);
    overflow: scroll;
    scrollbar-width: none;
  }

  :host > wui-flex::-webkit-scrollbar {
    display: none;
  }
`,eH=class extends eK.f{constructor(){super(),this.unsubscribe=[]}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c` <wui-flex flexDirection="column" .padding=${["2","3","3","3"]} gap="2">
      <wui-banner
        icon="warningCircle"
        text="You can only receive assets on these networks"
      ></wui-banner>
      ${this.networkTemplate()}
    </wui-flex>`}networkTemplate(){let e=s.f.getAllRequestedCaipNetworks(),t=s.f.getAllApprovedCaipNetworkIds(),a=s.f.state.activeCaipNetwork,n=s.f.checkIfSmartAccountEnabled(),o=l.f.sortRequestedNetworks(t,e);if(n&&(0,et.P)(a?.chainNamespace)===ei.P.ACCOUNT_TYPES.SMART_ACCOUNT){if(!a)return null;o=[a]}return o.filter(e=>e.chainNamespace===a?.chainNamespace).map(e=>i.c`
        <wui-list-network
          imageSrc=${(0,O.f)(P.f.getNetworkImage(e))}
          name=${e.name??"Unknown"}
          ?transparent=${!0}
        >
        </wui-list-network>
      `)}};eH.styles=eq,eH=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-wallet-compatible-networks-view")],eH),e.s(["W3mWalletCompatibleNetworksView",0,eH],18007);var eG=t,eY=t;e.i(42718);let eX=L.m`
  :host {
    display: flex;
    justify-content: center;
    gap: ${({spacing:e})=>e["4"]};
  }

  wui-visual-thumbnail:nth-child(1) {
    z-index: 1;
  }
`,eJ=class extends eY.f{constructor(){super(...arguments),this.dappImageUrl=f.f.state.metadata?.icons,this.walletImageUrl=s.f.getAccountData()?.connectedWalletInfo?.icon}firstUpdated(){let e=this.shadowRoot?.querySelectorAll("wui-visual-thumbnail");e?.[0]&&this.createAnimation(e[0],"translate(18px)"),e?.[1]&&this.createAnimation(e[1],"translate(-18px)")}render(){return i.c`
      <wui-visual-thumbnail
        ?borderRadiusFull=${!0}
        .imageSrc=${this.dappImageUrl?.[0]}
      ></wui-visual-thumbnail>
      <wui-visual-thumbnail .imageSrc=${this.walletImageUrl}></wui-visual-thumbnail>
    `}createAnimation(e,t){e.animate([{transform:"translateX(0px)"},{transform:t}],{duration:1600,easing:"cubic-bezier(0.56, 0, 0.48, 1)",direction:"alternate",iterations:1/0})}};eJ.styles=eX,eJ=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,m.f)("w3m-siwx-sign-message-thumbnails")],eJ);var eQ=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eZ=class extends eG.f{constructor(){super(...arguments),this.dappName=f.f.state.metadata?.name,this.isCancelling=!1,this.isSigning=!1}render(){return i.c`
      <wui-flex justifyContent="center" .padding=${["8","0","6","0"]}>
        <w3m-siwx-sign-message-thumbnails></w3m-siwx-sign-message-thumbnails>
      </wui-flex>
      <wui-flex .padding=${["0","20","5","20"]} gap="3" justifyContent="space-between">
        <wui-text variant="lg-medium" align="center" color="primary"
          >${this.dappName??"Dapp"} needs to connect to your wallet</wui-text
        >
      </wui-flex>
      <wui-flex .padding=${["0","10","4","10"]} gap="3" justifyContent="space-between">
        <wui-text variant="md-regular" align="center" color="secondary"
          >Sign this message to prove you own this wallet and proceed. Canceling will disconnect
          you.</wui-text
        >
      </wui-flex>
      <wui-flex .padding=${["4","5","5","5"]} gap="3" justifyContent="space-between">
        <wui-button
          size="lg"
          borderRadius="xs"
          fullWidth
          variant="neutral-secondary"
          ?loading=${this.isCancelling}
          @click=${this.onCancel.bind(this)}
          data-testid="w3m-connecting-siwe-cancel"
        >
          ${this.isCancelling?"Cancelling...":"Cancel"}
        </wui-button>
        <wui-button
          size="lg"
          borderRadius="xs"
          fullWidth
          variant="neutral-primary"
          @click=${this.onSign.bind(this)}
          ?loading=${this.isSigning}
          data-testid="w3m-connecting-siwe-sign"
        >
          ${this.isSigning?"Signing...":"Sign"}
        </wui-button>
      </wui-flex>
    `}async onSign(){this.isSigning=!0;try{await x.f.requestSignMessage()}catch(e){if(e instanceof Error&&e.message.includes("OTP is required")){w.f.showError({message:"Something went wrong. We need to verify your account again."}),p.f.replace("DataCapture");return}throw e}finally{this.isSigning=!1}}async onCancel(){this.isCancelling=!0,await x.f.cancelSignMessage().finally(()=>this.isCancelling=!1)}};eQ([(0,n.f)()],eZ.prototype,"isCancelling",void 0),eQ([(0,n.f)()],eZ.prototype,"isSigning",void 0),eZ=eQ([(0,m.f)("w3m-siwx-sign-message-view")],eZ),e.s(["W3mSIWXSignMessageView",0,eZ],35286),e.s([],21212)},91096,16252,91629,87218,82742,69689,87322,65480,53459,48023,69529,56630,52513,61084,59057,11361,55297,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var a=e.i(72072),n=e.i(1908);e.i(83601);var o=e.i(18153),r=e.i(7627),s=e.i(40168),c=e.i(32383),l=e.i(7629),d=e.i(20897),u=e.i(56600);e.i(57248);var h=e.i(19967);e.i(53440);var f=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};class p extends t.f{constructor(){super(...arguments),this.unsubscribe=[],this.disabled=!1,this.balance="show",this.charsStart=4,this.charsEnd=6,this.namespace=void 0,this.isSupported=!!u.f.state.allowUnsupportedChain||!c.f.state.activeChain||c.f.checkIfSupportedNetwork(c.f.state.activeChain)}connectedCallback(){super.connectedCallback(),this.setAccountData(c.f.getAccountData(this.namespace)),this.setNetworkData(c.f.getNetworkData(this.namespace))}firstUpdated(){let e=this.namespace;e?this.unsubscribe.push(c.f.subscribeChainProp("accountState",e=>{this.setAccountData(e)},e),c.f.subscribeChainProp("networkState",t=>{this.setNetworkData(t),this.isSupported=c.f.checkIfSupportedNetwork(e,t?.caipNetwork?.caipNetworkId)},e)):this.unsubscribe.push(r.f.subscribeNetworkImages(()=>{this.networkImage=s.f.getNetworkImage(this.network)}),c.f.subscribeKey("activeCaipAddress",e=>{this.caipAddress=e}),c.f.subscribeChainProp("accountState",e=>{this.setAccountData(e)}),c.f.subscribeKey("activeCaipNetwork",e=>{this.network=e,this.networkImage=s.f.getNetworkImage(e),this.isSupported=!e?.chainNamespace||c.f.checkIfSupportedNetwork(e?.chainNamespace),this.fetchNetworkImage(e)}))}updated(){this.fetchNetworkImage(this.network)}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){if(!c.f.state.activeChain)return null;let e="show"===this.balance,t="string"!=typeof this.balanceVal,{formattedText:a}=l.f.parseBalance(this.balanceVal,this.balanceSymbol);return i.c`
      <wui-account-button
        .disabled=${!!this.disabled}
        .isUnsupportedChain=${!u.f.state.allowUnsupportedChain&&!this.isSupported}
        address=${(0,o.f)(l.f.getPlainAddress(this.caipAddress))}
        profileName=${(0,o.f)(this.profileName)}
        networkSrc=${(0,o.f)(this.networkImage)}
        avatarSrc=${(0,o.f)(this.profileImage)}
        balance=${e?a:""}
        @click=${this.onClick.bind(this)}
        data-testid=${`account-button${this.namespace?`-${this.namespace}`:""}`}
        .charsStart=${this.charsStart}
        .charsEnd=${this.charsEnd}
        ?loading=${t}
      >
      </wui-account-button>
    `}onClick(){this.isSupported||u.f.state.allowUnsupportedChain?d.f.open({namespace:this.namespace}):d.f.open({view:"UnsupportedChain"})}async fetchNetworkImage(e){e?.assets?.imageId&&(this.networkImage=await s.f.fetchNetworkImage(e?.assets?.imageId))}setAccountData(e){e&&(this.caipAddress=e.caipAddress,this.balanceVal=e.balance,this.balanceSymbol=e.balanceSymbol,this.profileName=e.profileName,this.profileImage=e.profileImage)}setNetworkData(e){e&&(this.network=e.caipNetwork,this.networkImage=s.f.getNetworkImage(e.caipNetwork))}}f([(0,a.f)({type:Boolean})],p.prototype,"disabled",void 0),f([(0,a.f)()],p.prototype,"balance",void 0),f([(0,a.f)()],p.prototype,"charsStart",void 0),f([(0,a.f)()],p.prototype,"charsEnd",void 0),f([(0,a.f)()],p.prototype,"namespace",void 0),f([(0,n.f)()],p.prototype,"caipAddress",void 0),f([(0,n.f)()],p.prototype,"balanceVal",void 0),f([(0,n.f)()],p.prototype,"balanceSymbol",void 0),f([(0,n.f)()],p.prototype,"profileName",void 0),f([(0,n.f)()],p.prototype,"profileImage",void 0),f([(0,n.f)()],p.prototype,"network",void 0),f([(0,n.f)()],p.prototype,"networkImage",void 0),f([(0,n.f)()],p.prototype,"isSupported",void 0);let w=class extends p{};w=f([(0,h.f)("w3m-account-button")],w);let m=class extends p{};m=f([(0,h.f)("appkit-account-button")],m),e.s(["AppKitAccountButton",0,m,"W3mAccountButton",0,w],91096);var g=t,b=e.i(40697);let y=b.m`
  :host {
    display: block;
    width: max-content;
  }
`;var v=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};class C extends g.f{constructor(){super(...arguments),this.unsubscribe=[],this.disabled=!1,this.balance=void 0,this.size=void 0,this.label=void 0,this.loadingLabel=void 0,this.charsStart=4,this.charsEnd=6,this.namespace=void 0}firstUpdated(){this.caipAddress=this.namespace?c.f.getAccountData(this.namespace)?.caipAddress:c.f.state.activeCaipAddress,this.namespace?this.unsubscribe.push(c.f.subscribeChainProp("accountState",e=>{this.caipAddress=e?.caipAddress},this.namespace)):this.unsubscribe.push(c.f.subscribeKey("activeCaipAddress",e=>this.caipAddress=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return this.caipAddress?i.c`
          <appkit-account-button
            .disabled=${!!this.disabled}
            balance=${(0,o.f)(this.balance)}
            .charsStart=${(0,o.f)(this.charsStart)}
            .charsEnd=${(0,o.f)(this.charsEnd)}
            namespace=${(0,o.f)(this.namespace)}
          >
          </appkit-account-button>
        `:i.c`
          <appkit-connect-button
            size=${(0,o.f)(this.size)}
            label=${(0,o.f)(this.label)}
            loadingLabel=${(0,o.f)(this.loadingLabel)}
            namespace=${(0,o.f)(this.namespace)}
          ></appkit-connect-button>
        `}}C.styles=y,v([(0,a.f)({type:Boolean})],C.prototype,"disabled",void 0),v([(0,a.f)()],C.prototype,"balance",void 0),v([(0,a.f)()],C.prototype,"size",void 0),v([(0,a.f)()],C.prototype,"label",void 0),v([(0,a.f)()],C.prototype,"loadingLabel",void 0),v([(0,a.f)()],C.prototype,"charsStart",void 0),v([(0,a.f)()],C.prototype,"charsEnd",void 0),v([(0,a.f)()],C.prototype,"namespace",void 0),v([(0,n.f)()],C.prototype,"caipAddress",void 0);let x=class extends C{};x=v([(0,h.f)("w3m-button")],x);let k=class extends C{};k=v([(0,h.f)("appkit-button")],k),e.s(["AppKitButton",0,k,"W3mButton",0,x],16252);var $=t;e.i(8307);var E=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};class N extends $.f{constructor(){super(),this.unsubscribe=[],this.size="md",this.label="Connect Wallet",this.loadingLabel="Connecting...",this.open=d.f.state.open,this.loading=this.namespace?d.f.state.loadingNamespaceMap.get(this.namespace):d.f.state.loading,this.unsubscribe.push(d.f.subscribe(e=>{this.open=e.open,this.loading=this.namespace?e.loadingNamespaceMap.get(this.namespace):e.loading}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-connect-button
        size=${(0,o.f)(this.size)}
        .loading=${this.loading}
        @click=${this.onClick.bind(this)}
        data-testid=${`connect-button${this.namespace?`-${this.namespace}`:""}`}
      >
        ${this.loading?this.loadingLabel:this.label}
      </wui-connect-button>
    `}onClick(){this.open?d.f.close():this.loading||d.f.open({view:"Connect",namespace:this.namespace})}}E([(0,a.f)()],N.prototype,"size",void 0),E([(0,a.f)()],N.prototype,"label",void 0),E([(0,a.f)()],N.prototype,"loadingLabel",void 0),E([(0,a.f)()],N.prototype,"namespace",void 0),E([(0,n.f)()],N.prototype,"open",void 0),E([(0,n.f)()],N.prototype,"loading",void 0);let A=class extends N{};A=E([(0,h.f)("w3m-connect-button")],A);let S=class extends N{};S=E([(0,h.f)("appkit-connect-button")],S),e.s(["AppKitConnectButton",0,S,"W3mConnectButton",0,A],91629);var T=t,I=e.i(36845);e.i(71368);let R=b.m`
  :host {
    display: block;
    width: max-content;
  }
`;var O=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};class P extends T.f{constructor(){super(),this.unsubscribe=[],this.disabled=!1,this.network=c.f.state.activeCaipNetwork,this.networkImage=s.f.getNetworkImage(this.network),this.caipAddress=c.f.state.activeCaipAddress,this.loading=d.f.state.loading,this.isSupported=!!u.f.state.allowUnsupportedChain||!c.f.state.activeChain||c.f.checkIfSupportedNetwork(c.f.state.activeChain),this.unsubscribe.push(r.f.subscribeNetworkImages(()=>{this.networkImage=s.f.getNetworkImage(this.network)}),c.f.subscribeKey("activeCaipAddress",e=>{this.caipAddress=e}),c.f.subscribeKey("activeCaipNetwork",e=>{this.network=e,this.networkImage=s.f.getNetworkImage(e),this.isSupported=!e?.chainNamespace||c.f.checkIfSupportedNetwork(e.chainNamespace),s.f.fetchNetworkImage(e?.assets?.imageId)}),d.f.subscribeKey("loading",e=>this.loading=e))}firstUpdated(){s.f.fetchNetworkImage(this.network?.assets?.imageId)}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=!this.network||c.f.checkIfSupportedNetwork(this.network.chainNamespace);return i.c`
      <wui-network-button
        .disabled=${!!(this.disabled||this.loading)}
        .isUnsupportedChain=${!u.f.state.allowUnsupportedChain&&!e}
        imageSrc=${(0,o.f)(this.networkImage)}
        @click=${this.onClick.bind(this)}
        data-testid="w3m-network-button"
      >
        ${this.getLabel()}
        <slot></slot>
      </wui-network-button>
    `}getLabel(){return this.network?this.isSupported||u.f.state.allowUnsupportedChain?this.network.name:"Switch Network":this.label?this.label:this.caipAddress?"Unknown Network":"Select Network"}onClick(){this.loading||(I.f.sendEvent({type:"track",event:"CLICK_NETWORKS"}),d.f.open({view:"Networks"}))}}P.styles=R,O([(0,a.f)({type:Boolean})],P.prototype,"disabled",void 0),O([(0,a.f)({type:String})],P.prototype,"label",void 0),O([(0,n.f)()],P.prototype,"network",void 0),O([(0,n.f)()],P.prototype,"networkImage",void 0),O([(0,n.f)()],P.prototype,"caipAddress",void 0),O([(0,n.f)()],P.prototype,"loading",void 0),O([(0,n.f)()],P.prototype,"isSupported",void 0);let D=class extends P{};D=O([(0,h.f)("w3m-network-button")],D);let W=class extends P{};W=O([(0,h.f)("appkit-network-button")],W),e.s(["AppKitNetworkButton",0,W,"W3mNetworkButton",0,D],87218);var L=t,_=e.i(83423),U=e.i(51116),j=e.i(60226),F=e.i(32713),B=e.i(98673),M=e.i(42374),V=e.i(48486);e.i(73315),e.i(58755),e.i(79873),e.i(46878),e.i(93533),e.i(96075);var z=t,K=e.i(2477),q=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let H=class extends z.f{constructor(){super(),this.unsubscribe=[],this.socialProvider=K.f.getConnectedSocialProvider(),this.socialUsername=K.f.getConnectedSocialUsername(),this.namespace=c.f.state.activeChain,this.unsubscribe.push(c.f.subscribeKey("activeChain",e=>{this.namespace=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=j.f.getConnectorId(this.namespace),t=j.f.getAuthConnector();if(!t||e!==_.f.CONNECTOR_ID.AUTH)return this.style.cssText="display: none",null;let a=t.provider.getEmail()??"";return a||this.socialUsername?i.c`
      <wui-list-item
        ?rounded=${!0}
        icon=${this.socialProvider??"mail"}
        data-testid="w3m-account-email-update"
        ?chevron=${!this.socialProvider}
        @click=${()=>{this.onGoToUpdateEmail(a,this.socialProvider)}}
      >
        <wui-text variant="lg-regular" color="primary">${this.getAuthName(a)}</wui-text>
      </wui-list-item>
    `:(this.style.cssText="display: none",null)}onGoToUpdateEmail(e,t){t||B.f.push("UpdateEmailWallet",{email:e,redirectView:"Account"})}getAuthName(e){return this.socialUsername?"discord"===this.socialProvider&&this.socialUsername.endsWith("0")?this.socialUsername.slice(0,-1):this.socialUsername:e.length>30?`${e.slice(0,-3)}...`:e}};q([(0,n.f)()],H.prototype,"namespace",void 0),H=q([(0,h.f)("w3m-account-auth-button")],H);var G=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let Y=class extends L.f{constructor(){super(),this.usubscribe=[],this.networkImages=r.f.state.networkImages,this.address=c.f.getAccountData()?.address,this.profileImage=c.f.getAccountData()?.profileImage,this.profileName=c.f.getAccountData()?.profileName,this.network=c.f.state.activeCaipNetwork,this.disconnecting=!1,this.remoteFeatures=u.f.state.remoteFeatures,this.usubscribe.push(c.f.subscribeChainProp("accountState",e=>{e&&(this.address=e.address,this.profileImage=e.profileImage,this.profileName=e.profileName)}),c.f.subscribeKey("activeCaipNetwork",e=>{e?.id&&(this.network=e)}),u.f.subscribeKey("remoteFeatures",e=>{this.remoteFeatures=e}))}disconnectedCallback(){this.usubscribe.forEach(e=>e())}render(){if(!this.address)throw Error("w3m-account-settings-view: No account provided");let e=this.networkImages[this.network?.assets?.imageId??""];return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        gap="4"
        .padding=${["0","5","3","5"]}
      >
        <wui-avatar
          alt=${this.address}
          address=${this.address}
          imageSrc=${(0,o.f)(this.profileImage)}
          size="lg"
        ></wui-avatar>
        <wui-flex flexDirection="column" alignItems="center">
          <wui-flex gap="1" alignItems="center" justifyContent="center">
            <wui-text variant="h5-medium" color="primary" data-testid="account-settings-address">
              ${V.f.getTruncateString({string:this.address,charsStart:4,charsEnd:6,truncate:"middle"})}
            </wui-text>
            <wui-icon-link
              size="md"
              icon="copy"
              iconColor="default"
              @click=${this.onCopyAddress}
            ></wui-icon-link>
          </wui-flex>
        </wui-flex>
      </wui-flex>
      <wui-flex flexDirection="column" gap="4">
        <wui-flex flexDirection="column" gap="2" .padding=${["6","4","3","4"]}>
          ${this.authCardTemplate()}
          <w3m-account-auth-button></w3m-account-auth-button>
          <wui-list-item
            imageSrc=${(0,o.f)(e)}
            ?chevron=${this.isAllowedNetworkSwitch()}
            ?fullSize=${!0}
            ?rounded=${!0}
            @click=${this.onNetworks.bind(this)}
            data-testid="account-switch-network-button"
          >
            <wui-text variant="lg-regular" color="primary">
              ${this.network?.name??"Unknown"}
            </wui-text>
          </wui-list-item>
          ${this.smartAccountSettingsTemplate()} ${this.chooseNameButtonTemplate()}
          <wui-list-item
            ?rounded=${!0}
            icon="power"
            iconColor="error"
            ?chevron=${!1}
            .loading=${this.disconnecting}
            @click=${this.onDisconnect.bind(this)}
            data-testid="disconnect-button"
          >
            <wui-text variant="lg-regular" color="primary">Disconnect</wui-text>
          </wui-list-item>
        </wui-flex>
      </wui-flex>
    `}chooseNameButtonTemplate(){let e=this.network?.chainNamespace,t=j.f.getConnectorId(e),a=j.f.getAuthConnector();return c.f.checkIfNamesSupported()&&a&&t===_.f.CONNECTOR_ID.AUTH&&!this.profileName?i.c`
      <wui-list-item
        icon="id"
        ?rounded=${!0}
        ?chevron=${!0}
        @click=${this.onChooseName.bind(this)}
        data-testid="account-choose-name-button"
      >
        <wui-text variant="lg-regular" color="primary">Choose account name </wui-text>
      </wui-list-item>
    `:null}authCardTemplate(){let e=j.f.getConnectorId(this.network?.chainNamespace),t=j.f.getAuthConnector(),{origin:a}=location;return!t||e!==_.f.CONNECTOR_ID.AUTH||a.includes(F.W.SECURE_SITE)?null:i.c`
      <wui-notice-card
        @click=${this.onGoToUpgradeView.bind(this)}
        label="Upgrade your wallet"
        description="Transition to a self-custodial wallet"
        icon="wallet"
        data-testid="w3m-wallet-upgrade-card"
      ></wui-notice-card>
    `}isAllowedNetworkSwitch(){let e=c.f.getAllRequestedCaipNetworks(),t=!!e&&e.length>1,i=e?.find(({id:e})=>e===this.network?.id);return t||!i}onCopyAddress(){try{this.address&&(l.f.copyToClopboard(this.address),M.f.showSuccess("Address copied"))}catch{M.f.showError("Failed to copy")}}smartAccountSettingsTemplate(){let e=this.network?.chainNamespace,t=c.f.checkIfSmartAccountEnabled(),a=j.f.getConnectorId(e);return j.f.getAuthConnector()&&a===_.f.CONNECTOR_ID.AUTH&&t?i.c`
      <wui-list-item
        icon="user"
        ?rounded=${!0}
        ?chevron=${!0}
        @click=${this.onSmartAccountSettings.bind(this)}
        data-testid="account-smart-account-settings-button"
      >
        <wui-text variant="lg-regular" color="primary">Smart Account Settings</wui-text>
      </wui-list-item>
    `:null}onChooseName(){B.f.push("ChooseAccountName")}onNetworks(){this.isAllowedNetworkSwitch()&&B.f.push("Networks")}async onDisconnect(){try{this.disconnecting=!0;let e=this.network?.chainNamespace,t=U.f.getConnections(e).length>0,i=e&&j.f.state.activeConnectorIds[e],a=this.remoteFeatures?.multiWallet;await U.f.disconnect(a?{id:i,namespace:e}:{}),t&&a&&(B.f.push("ProfileWallets"),M.f.showSuccess("Wallet deleted"))}catch{I.f.sendEvent({type:"track",event:"DISCONNECT_ERROR",properties:{message:"Failed to disconnect"}}),M.f.showError("Failed to disconnect")}finally{this.disconnecting=!1}}onGoToUpgradeView(){I.f.sendEvent({type:"track",event:"EMAIL_UPGRADE_FROM_MODAL"}),B.f.push("UpgradeEmailWallet")}onSmartAccountSettings(){B.f.push("SmartAccountSettings")}};G([(0,n.f)()],Y.prototype,"address",void 0),G([(0,n.f)()],Y.prototype,"profileImage",void 0),G([(0,n.f)()],Y.prototype,"profileName",void 0),G([(0,n.f)()],Y.prototype,"network",void 0),G([(0,n.f)()],Y.prototype,"disconnecting",void 0),G([(0,n.f)()],Y.prototype,"remoteFeatures",void 0),Y=G([(0,h.f)("w3m-account-settings-view")],Y),e.s(["W3mAccountSettingsView",0,Y],82742);var X=t,J=t,Q=e.i(88518),Z=e.i(88651);e.i(17119),e.i(23830),e.i(61903),e.i(86686),e.i(37854);var ee=e.i(25535),et=e.i(50139);let ei=et.m`
  wui-icon-link {
    margin-right: calc(${({spacing:e})=>e["8"]} * -1);
  }

  wui-notice-card {
    margin-bottom: ${({spacing:e})=>e["1"]};
  }

  wui-list-item > wui-text {
    flex: 1;
  }

  w3m-transactions-view {
    max-height: 200px;
  }

  .balance-container {
    display: inline;
  }

  .tab-content-container {
    height: 300px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  .symbol {
    transform: translateY(-2px);
  }

  .tab-content-container::-webkit-scrollbar {
    display: none;
  }

  .account-button {
    width: auto;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${({spacing:e})=>e["3"]};
    height: 48px;
    padding: ${({spacing:e})=>e["2"]};
    padding-right: ${({spacing:e})=>e["3"]};
    box-shadow: inset 0 0 0 1px ${({tokens:e})=>e.theme.foregroundPrimary};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[6]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
  }

  .account-button:hover {
    background-color: ${({tokens:e})=>e.core.glass010};
  }

  .avatar-container {
    position: relative;
  }

  wui-avatar.avatar {
    width: 32px;
    height: 32px;
    box-shadow: 0 0 0 2px ${({tokens:e})=>e.core.glass010};
  }

  wui-wallet-switch {
    margin-top: ${({spacing:e})=>e["2"]};
  }

  wui-avatar.network-avatar {
    width: 16px;
    height: 16px;
    position: absolute;
    left: 100%;
    top: 100%;
    transform: translate(-75%, -75%);
    box-shadow: 0 0 0 2px ${({tokens:e})=>e.core.glass010};
  }

  .account-links {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .account-links wui-flex {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    background: red;
    align-items: center;
    justify-content: center;
    height: 48px;
    padding: 10px;
    flex: 1 0 0;
    border-radius: var(--XS, 16px);
    border: 1px solid var(--dark-accent-glass-010, rgba(71, 161, 255, 0.1));
    background: var(--dark-accent-glass-010, rgba(71, 161, 255, 0.1));
    transition:
      background-color ${({durations:e})=>e.md}
        ${({easings:e})=>e["ease-out-power-1"]},
      opacity ${({durations:e})=>e.md} ${({easings:e})=>e["ease-out-power-1"]};
    will-change: background-color, opacity;
  }

  .account-links wui-flex:hover {
    background: var(--dark-accent-glass-015, rgba(71, 161, 255, 0.15));
  }

  .account-links wui-flex wui-icon {
    width: var(--S, 20px);
    height: var(--S, 20px);
  }

  .account-links wui-flex wui-icon svg path {
    stroke: #667dff;
  }
`;var ea=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let en=class extends J.f{constructor(){super(),this.unsubscribe=[],this.caipAddress=c.f.getAccountData()?.caipAddress,this.address=l.f.getPlainAddress(c.f.getAccountData()?.caipAddress),this.profileImage=c.f.getAccountData()?.profileImage,this.profileName=c.f.getAccountData()?.profileName,this.disconnecting=!1,this.balance=c.f.getAccountData()?.balance,this.balanceSymbol=c.f.getAccountData()?.balanceSymbol,this.features=u.f.state.features,this.remoteFeatures=u.f.state.remoteFeatures,this.namespace=c.f.state.activeChain,this.activeConnectorIds=j.f.state.activeConnectorIds,this.unsubscribe.push(c.f.subscribeChainProp("accountState",e=>{this.address=l.f.getPlainAddress(e?.caipAddress),this.caipAddress=e?.caipAddress,this.balance=e?.balance,this.balanceSymbol=e?.balanceSymbol,this.profileName=e?.profileName,this.profileImage=e?.profileImage}),u.f.subscribeKey("features",e=>this.features=e),u.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e),j.f.subscribeKey("activeConnectorIds",e=>{this.activeConnectorIds=e}),c.f.subscribeKey("activeChain",e=>this.namespace=e),c.f.subscribeKey("activeCaipNetwork",e=>{e?.chainNamespace&&(this.namespace=e?.chainNamespace)}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){if(!this.caipAddress||!this.namespace)return null;let e=this.activeConnectorIds[this.namespace],t=e?j.f.getConnectorById(e):void 0,a=s.f.getConnectorImage(t),{value:n,decimals:r,symbol:c}=l.f.parseBalance(this.balance,this.balanceSymbol);return i.c`<wui-flex
        flexDirection="column"
        .padding=${["0","5","4","5"]}
        alignItems="center"
        gap="3"
      >
        <wui-avatar
          alt=${(0,o.f)(this.caipAddress)}
          address=${(0,o.f)(l.f.getPlainAddress(this.caipAddress))}
          imageSrc=${(0,o.f)(null===this.profileImage?void 0:this.profileImage)}
          data-testid="single-account-avatar"
        ></wui-avatar>
        <wui-wallet-switch
          profileName=${this.profileName}
          address=${this.address}
          imageSrc=${a}
          alt=${t?.name}
          @click=${this.onGoToProfileWalletsView.bind(this)}
          data-testid="wui-wallet-switch"
        ></wui-wallet-switch>
        <div class="balance-container">
          <wui-text variant="h3-regular" color="primary">${n}</wui-text>
          <wui-text variant="h3-regular" color="secondary">.${r}</wui-text>
          <wui-text variant="h6-medium" color="primary" class="symbol">${c}</wui-text>
        </div>
        ${this.explorerBtnTemplate()}
      </wui-flex>

      <wui-flex flexDirection="column" gap="2" .padding=${["0","3","3","3"]}>
        ${this.authCardTemplate()} <w3m-account-auth-button></w3m-account-auth-button>
        ${this.orderedFeaturesTemplate()} ${this.activityTemplate()}
        <wui-list-item
          .rounded=${!0}
          icon="power"
          iconColor="error"
          ?chevron=${!1}
          .loading=${this.disconnecting}
          .rightIcon=${!1}
          @click=${this.onDisconnect.bind(this)}
          data-testid="disconnect-button"
        >
          <wui-text variant="lg-regular" color="primary">Disconnect</wui-text>
        </wui-list-item>
      </wui-flex>`}fundWalletTemplate(){if(!this.namespace)return null;let e=F.W.ONRAMP_SUPPORTED_CHAIN_NAMESPACES.includes(this.namespace),t=!!this.features?.receive,a=this.remoteFeatures?.onramp&&e,n=Q.f.isPayWithExchangeEnabled();return a||t||n?i.c`
      <wui-list-item
        .rounded=${!0}
        data-testid="w3m-account-default-fund-wallet-button"
        iconVariant="blue"
        icon="dollar"
        ?chevron=${!0}
        @click=${this.handleClickFundWallet.bind(this)}
      >
        <wui-text variant="lg-regular" color="primary">Fund wallet</wui-text>
      </wui-list-item>
    `:null}orderedFeaturesTemplate(){return(this.features?.walletFeaturesOrder||F.W.DEFAULT_FEATURES.walletFeaturesOrder).map(e=>{switch(e){case"onramp":return this.fundWalletTemplate();case"swaps":return this.swapsTemplate();case"send":return this.sendTemplate();default:return null}})}activityTemplate(){return this.namespace&&this.remoteFeatures?.activity&&F.W.ACTIVITY_ENABLED_CHAIN_NAMESPACES.includes(this.namespace)?i.c` <wui-list-item
          .rounded=${!0}
          icon="clock"
          ?chevron=${!0}
          @click=${this.onTransactions.bind(this)}
          data-testid="w3m-account-default-activity-button"
        >
          <wui-text variant="lg-regular" color="primary">Activity</wui-text>
        </wui-list-item>`:null}swapsTemplate(){let e=this.remoteFeatures?.swaps,t=c.f.state.activeChain===_.f.CHAIN.EVM;return e&&t?i.c`
      <wui-list-item
        .rounded=${!0}
        icon="recycleHorizontal"
        ?chevron=${!0}
        @click=${this.handleClickSwap.bind(this)}
        data-testid="w3m-account-default-swaps-button"
      >
        <wui-text variant="lg-regular" color="primary">Swap</wui-text>
      </wui-list-item>
    `:null}sendTemplate(){let e=this.features?.send,t=c.f.state.activeChain;if(!t)throw Error("SendController:sendTemplate - namespace is required");let a=F.W.SEND_SUPPORTED_NAMESPACES.includes(t);return e&&a?i.c`
      <wui-list-item
        .rounded=${!0}
        icon="send"
        ?chevron=${!0}
        @click=${this.handleClickSend.bind(this)}
        data-testid="w3m-account-default-send-button"
      >
        <wui-text variant="lg-regular" color="primary">Send</wui-text>
      </wui-list-item>
    `:null}authCardTemplate(){let e=c.f.state.activeChain;if(!e)throw Error("AuthCardTemplate:authCardTemplate - namespace is required");let t=j.f.getConnectorId(e),a=j.f.getAuthConnector(),{origin:n}=location;return!a||t!==_.f.CONNECTOR_ID.AUTH||n.includes(F.W.SECURE_SITE)?null:i.c`
      <wui-notice-card
        @click=${this.onGoToUpgradeView.bind(this)}
        label="Upgrade your wallet"
        description="Transition to a self-custodial wallet"
        icon="wallet"
        data-testid="w3m-wallet-upgrade-card"
      ></wui-notice-card>
    `}handleClickFundWallet(){B.f.push("FundWallet")}handleClickSwap(){B.f.push("Swap")}handleClickSend(){B.f.push("WalletSend")}explorerBtnTemplate(){return c.f.getAccountData()?.addressExplorerUrl?i.c`
      <wui-button size="md" variant="accent-primary" @click=${this.onExplorer.bind(this)}>
        <wui-icon size="sm" color="inherit" slot="iconLeft" name="compass"></wui-icon>
        Block Explorer
        <wui-icon size="sm" color="inherit" slot="iconRight" name="externalLink"></wui-icon>
      </wui-button>
    `:null}onTransactions(){I.f.sendEvent({type:"track",event:"CLICK_TRANSACTIONS",properties:{isSmartAccount:(0,Z.P)(c.f.state.activeChain)===ee.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),B.f.push("Transactions")}async onDisconnect(){try{this.disconnecting=!0;let e=U.f.getConnections(this.namespace).length>0,t=this.namespace&&j.f.state.activeConnectorIds[this.namespace],i=this.remoteFeatures?.multiWallet;await U.f.disconnect(i?{id:t,namespace:this.namespace}:{}),e&&i&&(B.f.push("ProfileWallets"),M.f.showSuccess("Wallet deleted"))}catch{I.f.sendEvent({type:"track",event:"DISCONNECT_ERROR",properties:{message:"Failed to disconnect"}}),M.f.showError("Failed to disconnect")}finally{this.disconnecting=!1}}onExplorer(){let e=c.f.getAccountData()?.addressExplorerUrl;e&&l.f.openHref(e,"_blank")}onGoToUpgradeView(){I.f.sendEvent({type:"track",event:"EMAIL_UPGRADE_FROM_MODAL"}),B.f.push("UpgradeEmailWallet")}onGoToProfileWalletsView(){B.f.push("ProfileWallets")}};en.styles=ei,ea([(0,n.f)()],en.prototype,"caipAddress",void 0),ea([(0,n.f)()],en.prototype,"address",void 0),ea([(0,n.f)()],en.prototype,"profileImage",void 0),ea([(0,n.f)()],en.prototype,"profileName",void 0),ea([(0,n.f)()],en.prototype,"disconnecting",void 0),ea([(0,n.f)()],en.prototype,"balance",void 0),ea([(0,n.f)()],en.prototype,"balanceSymbol",void 0),ea([(0,n.f)()],en.prototype,"features",void 0),ea([(0,n.f)()],en.prototype,"remoteFeatures",void 0),ea([(0,n.f)()],en.prototype,"namespace",void 0),ea([(0,n.f)()],en.prototype,"activeConnectorIds",void 0),en=ea([(0,h.f)("w3m-account-default-widget")],en);var eo=t,er=e.i(74398);e.i(44701),e.i(13847);var es=e.i(88304),ec=t;e.i(19575);let el=b.m`
  :host {
    width: 100%;
    max-height: 280px;
    overflow: scroll;
    scrollbar-width: none;
  }

  :host::-webkit-scrollbar {
    display: none;
  }
`,ed=class extends ec.f{render(){return i.c`<w3m-activity-list page="account"></w3m-activity-list>`}};ed.styles=el,ed=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,h.f)("w3m-account-activity-widget")],ed);var eu=t;e.i(92871),e.i(41123);let eh=b.m`
  :host {
    width: 100%;
  }

  wui-flex {
    width: 100%;
  }

  .contentContainer {
    max-height: 280px;
    overflow: scroll;
    scrollbar-width: none;
  }

  .contentContainer::-webkit-scrollbar {
    display: none;
  }
`;var ef=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let ep=class extends eu.f{constructor(){super(),this.unsubscribe=[],this.tokenBalance=c.f.getAccountData()?.tokenBalance,this.remoteFeatures=u.f.state.remoteFeatures,this.unsubscribe.push(c.f.subscribeChainProp("accountState",e=>{this.tokenBalance=e?.tokenBalance}),u.f.subscribeKey("remoteFeatures",e=>{this.remoteFeatures=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`${this.tokenTemplate()}`}tokenTemplate(){return this.tokenBalance&&this.tokenBalance?.length>0?i.c`<wui-flex class="contentContainer" flexDirection="column" gap="2">
        ${this.tokenItemTemplate()}
      </wui-flex>`:i.c` <wui-flex flexDirection="column">
      ${this.onRampTemplate()}
      <wui-list-description
        @click=${this.onReceiveClick.bind(this)}
        text="Receive funds"
        description="Scan the QR code and receive funds"
        icon="qrCode"
        iconColor="fg-200"
        iconBackgroundColor="fg-200"
        data-testid="w3m-account-receive-button"
      ></wui-list-description
    ></wui-flex>`}onRampTemplate(){return this.remoteFeatures?.onramp?i.c`<wui-list-description
        @click=${this.onBuyClick.bind(this)}
        text="Buy Crypto"
        description="Easy with card or bank account"
        icon="card"
        iconColor="success-100"
        iconBackgroundColor="success-100"
        tag="popular"
        data-testid="w3m-account-onramp-button"
      ></wui-list-description>`:i.c``}tokenItemTemplate(){return this.tokenBalance?.map(e=>i.c`<wui-list-token
          tokenName=${e.name}
          tokenImageUrl=${e.iconUrl}
          tokenAmount=${e.quantity.numeric}
          tokenValue=${e.value}
          tokenCurrency=${e.symbol}
        ></wui-list-token>`)}onReceiveClick(){B.f.push("WalletReceive")}onBuyClick(){I.f.sendEvent({type:"track",event:"SELECT_BUY_CRYPTO",properties:{isSmartAccount:(0,Z.P)(c.f.state.activeChain)===ee.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),B.f.push("OnRampProviders")}};ep.styles=eh,ef([(0,n.f)()],ep.prototype,"tokenBalance",void 0),ef([(0,n.f)()],ep.prototype,"remoteFeatures",void 0),ep=ef([(0,h.f)("w3m-account-tokens-widget")],ep),e.i(14767),e.i(20667);let ew=et.m`
  wui-flex {
    width: 100%;
  }

  wui-promo {
    position: absolute;
    top: -32px;
  }

  wui-profile-button {
    margin-top: calc(-1 * ${({spacing:e})=>e["4"]});
  }

  wui-promo + wui-profile-button {
    margin-top: ${({spacing:e})=>e["4"]};
  }

  wui-tabs {
    width: 100%;
  }

  .contentContainer {
    height: 280px;
  }

  .contentContainer > wui-icon-box {
    width: 40px;
    height: 40px;
    border-radius: ${({borderRadius:e})=>e["3"]};
  }

  .contentContainer > .textContent {
    width: 65%;
  }
`;var em=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eg=class extends eo.f{constructor(){super(...arguments),this.unsubscribe=[],this.network=c.f.state.activeCaipNetwork,this.profileName=c.f.getAccountData()?.profileName,this.address=c.f.getAccountData()?.address,this.currentTab=c.f.getAccountData()?.currentTab,this.tokenBalance=c.f.getAccountData()?.tokenBalance,this.features=u.f.state.features,this.namespace=c.f.state.activeChain,this.activeConnectorIds=j.f.state.activeConnectorIds,this.remoteFeatures=u.f.state.remoteFeatures}firstUpdated(){c.f.fetchTokenBalance(),this.unsubscribe.push(c.f.subscribeChainProp("accountState",e=>{e?.address?(this.address=e.address,this.profileName=e.profileName,this.currentTab=e.currentTab,this.tokenBalance=e.tokenBalance):d.f.close()}),j.f.subscribeKey("activeConnectorIds",e=>{this.activeConnectorIds=e}),c.f.subscribeKey("activeChain",e=>this.namespace=e),c.f.subscribeKey("activeCaipNetwork",e=>this.network=e),u.f.subscribeKey("features",e=>this.features=e),u.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e)),this.watchSwapValues()}disconnectedCallback(){this.unsubscribe.forEach(e=>e()),clearInterval(this.watchTokenBalance)}render(){if(!this.address)throw Error("w3m-account-features-widget: No account provided");if(!this.namespace)return null;let e=this.activeConnectorIds[this.namespace],t=e?j.f.getConnectorById(e):void 0,{icon:a,iconSize:n}=this.getAuthData();return i.c`<wui-flex
      flexDirection="column"
      .padding=${["0","3","4","3"]}
      alignItems="center"
      gap="4"
      data-testid="w3m-account-wallet-features-widget"
    >
      <wui-flex flexDirection="column" justifyContent="center" alignItems="center" gap="2">
        <wui-wallet-switch
          profileName=${this.profileName}
          address=${this.address}
          icon=${a}
          iconSize=${n}
          alt=${t?.name}
          @click=${this.onGoToProfileWalletsView.bind(this)}
          data-testid="wui-wallet-switch"
        ></wui-wallet-switch>

        ${this.tokenBalanceTemplate()}
      </wui-flex>
      ${this.orderedWalletFeatures()} ${this.tabsTemplate()} ${this.listContentTemplate()}
    </wui-flex>`}orderedWalletFeatures(){let e=this.features?.walletFeaturesOrder||F.W.DEFAULT_FEATURES.walletFeaturesOrder;if(e.every(e=>"send"===e||"receive"===e?!this.features?.[e]:"swaps"!==e&&"onramp"!==e||!this.remoteFeatures?.[e]))return null;let t=[...new Set(e.map(e=>"receive"===e||"onramp"===e?"fund":e))];return i.c`<wui-flex gap="2">
      ${t.map(e=>{switch(e){case"fund":return this.fundWalletTemplate();case"swaps":return this.swapsTemplate();case"send":return this.sendTemplate();default:return null}})}
    </wui-flex>`}fundWalletTemplate(){if(!this.namespace)return null;let e=F.W.ONRAMP_SUPPORTED_CHAIN_NAMESPACES.includes(this.namespace),t=this.features?.receive,a=this.remoteFeatures?.onramp&&e,n=Q.f.isPayWithExchangeEnabled();return a||t||n?i.c`
      <w3m-tooltip-trigger text="Fund wallet">
        <wui-button
          data-testid="wallet-features-fund-wallet-button"
          @click=${this.onFundWalletClick.bind(this)}
          variant="accent-secondary"
          size="lg"
          fullWidth
        >
          <wui-icon name="dollar"></wui-icon>
        </wui-button>
      </w3m-tooltip-trigger>
    `:null}swapsTemplate(){let e=this.remoteFeatures?.swaps,t=c.f.state.activeChain===_.f.CHAIN.EVM;return e&&t?i.c`
      <w3m-tooltip-trigger text="Swap">
        <wui-button
          fullWidth
          data-testid="wallet-features-swaps-button"
          @click=${this.onSwapClick.bind(this)}
          variant="accent-secondary"
          size="lg"
        >
          <wui-icon name="recycleHorizontal"></wui-icon>
        </wui-button>
      </w3m-tooltip-trigger>
    `:null}sendTemplate(){let e=this.features?.send,t=c.f.state.activeChain,a=F.W.SEND_SUPPORTED_NAMESPACES.includes(t);return e&&a?i.c`
      <w3m-tooltip-trigger text="Send">
        <wui-button
          fullWidth
          data-testid="wallet-features-send-button"
          @click=${this.onSendClick.bind(this)}
          variant="accent-secondary"
          size="lg"
        >
          <wui-icon name="send"></wui-icon>
        </wui-button>
      </w3m-tooltip-trigger>
    `:null}watchSwapValues(){this.watchTokenBalance=setInterval(()=>c.f.fetchTokenBalance(e=>this.onTokenBalanceError(e)),1e4)}onTokenBalanceError(e){e instanceof Error&&e.cause instanceof Response&&e.cause.status===_.f.HTTP_STATUS_CODES.SERVICE_UNAVAILABLE&&clearInterval(this.watchTokenBalance)}listContentTemplate(){return 0===this.currentTab?i.c`<w3m-account-tokens-widget></w3m-account-tokens-widget>`:1===this.currentTab?i.c`<w3m-account-activity-widget></w3m-account-activity-widget>`:i.c`<w3m-account-tokens-widget></w3m-account-tokens-widget>`}tokenBalanceTemplate(){if(this.tokenBalance&&this.tokenBalance?.length>=0){let e=l.f.calculateBalance(this.tokenBalance),{dollars:t="0",pennies:a="00"}=l.f.formatTokenBalance(e);return i.c`<wui-balance dollars=${t} pennies=${a}></wui-balance>`}return i.c`<wui-balance dollars="0" pennies="00"></wui-balance>`}tabsTemplate(){let e=es.f.getTabsByNamespace(c.f.state.activeChain);return 0===e.length?null:i.c`<wui-tabs
      .onTabChange=${this.onTabChange.bind(this)}
      .activeTab=${this.currentTab}
      .tabs=${e}
    ></wui-tabs>`}onTabChange(e){c.f.setAccountProp("currentTab",e,this.namespace)}onFundWalletClick(){B.f.push("FundWallet")}onSwapClick(){this.network?.caipNetworkId&&!F.W.SWAP_SUPPORTED_NETWORKS.includes(this.network?.caipNetworkId)?B.f.push("UnsupportedChain",{swapUnsupportedChain:!0}):(I.f.sendEvent({type:"track",event:"OPEN_SWAP",properties:{network:this.network?.caipNetworkId||"",isSmartAccount:(0,Z.P)(c.f.state.activeChain)===ee.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),B.f.push("Swap"))}getAuthData(){let e=K.f.getConnectedSocialProvider(),t=K.f.getConnectedSocialUsername(),i=j.f.getAuthConnector(),a=i?.provider.getEmail()??"";return{name:er.f.getAuthName({email:a,socialUsername:t,socialProvider:e}),icon:e??"mail",iconSize:e?"xl":"md"}}onGoToProfileWalletsView(){B.f.push("ProfileWallets")}onSendClick(){I.f.sendEvent({type:"track",event:"OPEN_SEND",properties:{network:this.network?.caipNetworkId||"",isSmartAccount:(0,Z.P)(c.f.state.activeChain)===ee.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),B.f.push("WalletSend")}};eg.styles=ew,em([(0,n.f)()],eg.prototype,"watchTokenBalance",void 0),em([(0,n.f)()],eg.prototype,"network",void 0),em([(0,n.f)()],eg.prototype,"profileName",void 0),em([(0,n.f)()],eg.prototype,"address",void 0),em([(0,n.f)()],eg.prototype,"currentTab",void 0),em([(0,n.f)()],eg.prototype,"tokenBalance",void 0),em([(0,n.f)()],eg.prototype,"features",void 0),em([(0,n.f)()],eg.prototype,"namespace",void 0),em([(0,n.f)()],eg.prototype,"activeConnectorIds",void 0),em([(0,n.f)()],eg.prototype,"remoteFeatures",void 0),eg=em([(0,h.f)("w3m-account-wallet-features-widget")],eg);var eb=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let ey=class extends X.f{constructor(){super(),this.unsubscribe=[],this.namespace=c.f.state.activeChain,this.unsubscribe.push(c.f.subscribeKey("activeChain",e=>{this.namespace=e}))}render(){if(!this.namespace)return null;let e=j.f.getConnectorId(this.namespace),t=j.f.getAuthConnector();return i.c`
      ${t&&e===_.f.CONNECTOR_ID.AUTH?this.walletFeaturesTemplate():this.defaultTemplate()}
    `}walletFeaturesTemplate(){return i.c`<w3m-account-wallet-features-widget></w3m-account-wallet-features-widget>`}defaultTemplate(){return i.c`<w3m-account-default-widget></w3m-account-default-widget>`}};eb([(0,n.f)()],ey.prototype,"namespace",void 0),ey=eb([(0,h.f)("w3m-account-view")],ey),e.s(["W3mAccountView",0,ey],69689);var ev=t;e.i(52283);var eC=e.i(36441),ex=e.i(10621),ek=e.i(57246),e$=e.i(87579);e.i(7826),e.i(4750),e.i(15753),e.i(28848);var eE=e.i(3972);let eN={getAuthData(e){let t=e.connectorId===_.f.CONNECTOR_ID.AUTH;if(!t)return{isAuth:!1,icon:void 0,iconSize:void 0,name:void 0};let i=e?.auth?.name??K.f.getConnectedSocialProvider(),a=e?.auth?.username??K.f.getConnectedSocialUsername(),n=j.f.getAuthConnector(),o=n?.provider.getEmail()??"";return{isAuth:!0,icon:i??"mail",iconSize:i?"xl":"md",name:t?er.f.getAuthName({email:o,socialUsername:a,socialProvider:i}):void 0}}},eA=et.m`
  :host {
    --connect-scroll--top-opacity: 0;
    --connect-scroll--bottom-opacity: 0;
  }

  .balance-amount {
    flex: 1;
  }

  .wallet-list {
    scrollbar-width: none;
    overflow-y: scroll;
    overflow-x: hidden;
    transition: opacity ${({easings:e})=>e["ease-out-power-1"]}
      ${({durations:e})=>e.md};
    will-change: opacity;
    mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, calc(1 - var(--connect-scroll--top-opacity))) 0px,
      rgba(200, 200, 200, calc(1 - var(--connect-scroll--top-opacity))) 1px,
      black 40px,
      black calc(100% - 40px),
      rgba(155, 155, 155, calc(1 - var(--connect-scroll--bottom-opacity))) calc(100% - 1px),
      rgba(0, 0, 0, calc(1 - var(--connect-scroll--bottom-opacity))) 100%
    );
  }

  .active-wallets {
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e["4"]};
  }

  .active-wallets-box {
    height: 330px;
  }

  .empty-wallet-list-box {
    height: 400px;
  }

  .empty-box {
    width: 100%;
    padding: ${({spacing:e})=>e["4"]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e["4"]};
  }

  wui-separator {
    margin: ${({spacing:e})=>e["2"]} 0 ${({spacing:e})=>e["2"]} 0;
  }

  .active-connection {
    padding: ${({spacing:e})=>e["2"]};
  }

  .recent-connection {
    padding: ${({spacing:e})=>e["2"]} 0 ${({spacing:e})=>e["2"]} 0;
  }

  @media (max-width: 430px) {
    .active-wallets-box,
    .empty-wallet-list-box {
      height: auto;
      max-height: clamp(360px, 470px, 80vh);
    }
  }
`;var eS=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eT=4,eI=6,eR="md",eO="lightbulb",eP=[0,1],eD={eip155:"ethereum",solana:"solana",bip122:"bitcoin",ton:"ton",tron:"tron"},eW=[{namespace:"eip155",icon:eD.eip155,label:"EVM"},{namespace:"solana",icon:eD.solana,label:"Solana"},{namespace:"bip122",icon:eD.bip122,label:"Bitcoin"},{namespace:"ton",icon:eD.ton,label:"Ton"},{namespace:"tron",icon:eD.tron,label:"Tron"}],eL={eip155:{title:"Add EVM Wallet",description:"Add your first EVM wallet"},solana:{title:"Add Solana Wallet",description:"Add your first Solana wallet"},bip122:{title:"Add Bitcoin Wallet",description:"Add your first Bitcoin wallet"},ton:{title:"Add TON Wallet",description:"Add your first TON wallet"},tron:{title:"Add TRON Wallet",description:"Add your first TRON wallet"}},e_=class extends ev.f{constructor(){super(),this.unsubscribers=[],this.currentTab=0,this.namespace=c.f.state.activeChain,this.namespaces=Array.from(c.f.state.chains.keys()),this.caipAddress=void 0,this.profileName=void 0,this.activeConnectorIds=j.f.state.activeConnectorIds,this.lastSelectedAddress="",this.lastSelectedConnectorId="",this.isSwitching=!1,this.caipNetwork=c.f.state.activeCaipNetwork,this.user=c.f.getAccountData()?.user,this.remoteFeatures=u.f.state.remoteFeatures,this.currentTab=this.namespace?this.namespaces.indexOf(this.namespace):0,this.caipAddress=c.f.getAccountData(this.namespace)?.caipAddress,this.profileName=c.f.getAccountData(this.namespace)?.profileName,this.unsubscribers.push(U.f.subscribeKey("connections",()=>this.onConnectionsChange()),U.f.subscribeKey("recentConnections",()=>this.requestUpdate()),j.f.subscribeKey("activeConnectorIds",e=>{this.activeConnectorIds=e}),c.f.subscribeKey("activeCaipNetwork",e=>this.caipNetwork=e),c.f.subscribeChainProp("accountState",e=>{this.user=e?.user}),u.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e)),this.chainListener=c.f.subscribeChainProp("accountState",e=>{this.caipAddress=e?.caipAddress,this.profileName=e?.profileName},this.namespace)}disconnectedCallback(){this.unsubscribers.forEach(e=>e()),this.resizeObserver?.disconnect(),this.removeScrollListener(),this.chainListener?.()}firstUpdated(){let e=this.shadowRoot?.querySelector(".wallet-list");if(!e)return;let t=()=>this.updateScrollOpacity(e);requestAnimationFrame(t),e.addEventListener("scroll",t),this.resizeObserver=new ResizeObserver(t),this.resizeObserver.observe(e),t()}render(){let e=this.namespace;if(!e)throw Error("Namespace is not set");return i.c`
      <wui-flex flexDirection="column" .padding=${["0","4","4","4"]} gap="4">
        ${this.renderTabs()} ${this.renderHeader(e)} ${this.renderConnections(e)}
        ${this.renderAddConnectionButton(e)}
      </wui-flex>
    `}renderTabs(){let e=this.namespaces.map(e=>eW.find(t=>t.namespace===e)).filter(Boolean);return e.length>1?i.c`
        <wui-tabs
          .onTabChange=${e=>this.handleTabChange(e)}
          .activeTab=${this.currentTab}
          .tabs=${e}
        ></wui-tabs>
      `:null}renderHeader(e){let t=this.getActiveConnections(e).flatMap(({accounts:e})=>e).length+ +!!this.caipAddress;return i.c`
      <wui-flex alignItems="center" columngap="1">
        <wui-icon
          size="sm"
          name=${eD[e]??eD.eip155}
        ></wui-icon>
        <wui-text color="secondary" variant="lg-regular"
          >${t>1?"Wallets":"Wallet"}</wui-text
        >
        <wui-text
          color="primary"
          variant="lg-regular"
          class="balance-amount"
          data-testid="balance-amount"
        >
          ${t}
        </wui-text>
        <wui-link
          color="secondary"
          variant="secondary"
          @click=${()=>U.f.disconnect({namespace:e})}
          ?disabled=${!this.hasAnyConnections(e)}
          data-testid="disconnect-all-button"
        >
          Disconnect All
        </wui-link>
      </wui-flex>
    `}renderConnections(e){let t=this.hasAnyConnections(e);return i.c`
      <wui-flex flexDirection="column" class=${(0,eC.f)({"wallet-list":!0,"active-wallets-box":t,"empty-wallet-list-box":!t})} rowgap="3">
        ${t?this.renderActiveConnections(e):this.renderEmptyState(e)}
      </wui-flex>
    `}renderActiveConnections(e){let t=this.getActiveConnections(e),a=this.activeConnectorIds[e],n=this.getPlainAddress();return i.c`
      ${n||a||t.length>0?i.c`<wui-flex
            flexDirection="column"
            .padding=${["4","0","4","0"]}
            class="active-wallets"
          >
            ${this.renderActiveProfile(e)} ${this.renderActiveConnectionsList(e)}
          </wui-flex>`:null}
      ${this.renderRecentConnections(e)}
    `}renderActiveProfile(e){let t=this.activeConnectorIds[e];if(!t)return null;let{connections:a}=ek.f.getConnectionsData(e),n=j.f.getConnectorById(t),o=s.f.getConnectorImage(n),r=this.getPlainAddress();if(!r)return null;let c=e===_.f.CHAIN.BITCOIN,l=eN.getAuthData({connectorId:t,accounts:[]}),d=this.getActiveConnections(e).flatMap(e=>e.accounts).length>0,u=a.find(e=>e.connectorId===t),h=u?.accounts.filter(e=>!eE.f.isLowerCaseMatch(e.address,r));return i.c`
      <wui-flex flexDirection="column" .padding=${["0","4","0","4"]}>
        <wui-active-profile-wallet-item
          address=${r}
          alt=${n?.name}
          .content=${this.getProfileContent({address:r,connections:a,connectorId:t,namespace:e})}
          .charsStart=${eT}
          .charsEnd=${eI}
          .icon=${l.icon}
          .iconSize=${l.iconSize}
          .iconBadge=${this.isSmartAccount(r)?eO:void 0}
          .iconBadgeSize=${this.isSmartAccount(r)?eR:void 0}
          imageSrc=${o}
          ?enableMoreButton=${l.isAuth}
          @copy=${()=>this.handleCopyAddress(r)}
          @disconnect=${()=>this.handleDisconnect(e,t)}
          @switch=${()=>{c&&u&&h?.[0]&&this.handleSwitchWallet(u,h[0].address,e)}}
          @externalLink=${()=>this.handleExternalLink(r)}
          @more=${()=>this.handleMore()}
          data-testid="wui-active-profile-wallet-item"
        ></wui-active-profile-wallet-item>
        ${d?i.c`<wui-separator></wui-separator>`:null}
      </wui-flex>
    `}renderActiveConnectionsList(e){let t=this.getActiveConnections(e);return 0===t.length?null:i.c`
      <wui-flex flexDirection="column" .padding=${["0","2","0","2"]}>
        ${this.renderConnectionList(t,!1,e)}
      </wui-flex>
    `}renderRecentConnections(e){let{recentConnections:t}=ek.f.getConnectionsData(e);return 0===t.flatMap(e=>e.accounts).length?null:i.c`
      <wui-flex flexDirection="column" .padding=${["0","2","0","2"]} rowGap="2">
        <wui-text color="secondary" variant="sm-medium" data-testid="recently-connected-text"
          >RECENTLY CONNECTED</wui-text
        >
        <wui-flex flexDirection="column" .padding=${["0","2","0","2"]}>
          ${this.renderConnectionList(t,!0,e)}
        </wui-flex>
      </wui-flex>
    `}renderConnectionList(e,t,a){return e.filter(e=>e.accounts.length>0).map((e,n)=>{let o=j.f.getConnectorById(e.connectorId),r=s.f.getConnectorImage(o)??"",c=eN.getAuthData(e);return e.accounts.map((o,s)=>{let l=this.isAccountLoading(e.connectorId,o.address);return i.c`
            <wui-flex flexDirection="column">
              ${0!==n||0!==s?i.c`<wui-separator></wui-separator>`:null}
              <wui-inactive-profile-wallet-item
                address=${o.address}
                alt=${e.connectorId}
                buttonLabel=${t?"Connect":"Switch"}
                buttonVariant=${t?"neutral-secondary":"accent-secondary"}
                rightIcon=${t?"bin":"power"}
                rightIconSize="sm"
                class=${t?"recent-connection":"active-connection"}
                data-testid=${t?"recent-connection":"active-connection"}
                imageSrc=${r}
                .iconBadge=${this.isSmartAccount(o.address)?eO:void 0}
                .iconBadgeSize=${this.isSmartAccount(o.address)?eR:void 0}
                .icon=${c.icon}
                .iconSize=${c.iconSize}
                .loading=${l}
                .showBalance=${!1}
                .charsStart=${eT}
                .charsEnd=${eI}
                @buttonClick=${()=>this.handleSwitchWallet(e,o.address,a)}
                @iconClick=${()=>this.handleWalletAction({connection:e,address:o.address,isRecentConnection:t,namespace:a})}
              ></wui-inactive-profile-wallet-item>
            </wui-flex>
          `})})}renderAddConnectionButton(e){if(!this.isMultiWalletEnabled()&&this.caipAddress||!this.hasAnyConnections(e))return null;let{title:t}=this.getChainLabelInfo(e);return i.c`
      <wui-list-item
        variant="icon"
        iconVariant="overlay"
        icon="plus"
        iconSize="sm"
        ?chevron=${!0}
        @click=${()=>this.handleAddConnection(e)}
        data-testid="add-connection-button"
      >
        <wui-text variant="md-medium" color="secondary">${t}</wui-text>
      </wui-list-item>
    `}renderEmptyState(e){let{title:t,description:a}=this.getChainLabelInfo(e);return i.c`
      <wui-flex alignItems="flex-start" class="empty-template" data-testid="empty-template">
        <wui-flex
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          rowgap="3"
          class="empty-box"
        >
          <wui-icon-box size="xl" icon="wallet" color="secondary"></wui-icon-box>

          <wui-flex flexDirection="column" alignItems="center" justifyContent="center" gap="1">
            <wui-text color="primary" variant="lg-regular" data-testid="empty-state-text"
              >No wallet connected</wui-text
            >
            <wui-text color="secondary" variant="md-regular" data-testid="empty-state-description"
              >${a}</wui-text
            >
          </wui-flex>

          <wui-link
            @click=${()=>this.handleAddConnection(e)}
            data-testid="empty-state-button"
            icon="plus"
          >
            ${t}
          </wui-link>
        </wui-flex>
      </wui-flex>
    `}handleTabChange(e){let t=this.namespaces[e];t&&(this.chainListener?.(),this.currentTab=this.namespaces.indexOf(t),this.namespace=t,this.caipAddress=c.f.getAccountData(t)?.caipAddress,this.profileName=c.f.getAccountData(t)?.profileName,this.chainListener=c.f.subscribeChainProp("accountState",e=>{this.caipAddress=e?.caipAddress},t))}async handleSwitchWallet(e,t,i){let a=j.f.state.filterByNamespace;try{this.isSwitching=!0,this.lastSelectedConnectorId=e.connectorId,this.lastSelectedAddress=t,this.caipNetwork?.chainNamespace!==i&&e?.caipNetwork&&(j.f.setFilterByNamespace(i),await c.f.switchActiveNetwork(e?.caipNetwork,{throwOnFailure:!0})),await U.f.switchConnection({connection:e,address:t,namespace:i,closeModalOnConnect:!1,onChange({hasSwitchedAccount:e,hasSwitchedWallet:t}){t?M.f.showSuccess("Wallet switched"):e&&M.f.showSuccess("Account switched")}})}catch(e){j.f.setFilterByNamespace(a),M.f.showError("Failed to switch wallet")}finally{this.isSwitching=!1}}handleWalletAction(e){let{connection:t,address:i,isRecentConnection:a,namespace:n}=e;a?(K.f.deleteAddressFromConnection({connectorId:t.connectorId,address:i,namespace:n}),U.f.syncStorageConnections(),M.f.showSuccess("Wallet deleted")):this.handleDisconnect(n,t.connectorId)}async handleDisconnect(e,t){try{await U.f.disconnect({id:t,namespace:e}),M.f.showSuccess("Wallet disconnected")}catch{M.f.showError("Failed to disconnect wallet")}}handleCopyAddress(e){l.f.copyToClopboard(e),M.f.showSuccess("Address copied")}handleMore(){B.f.push("AccountSettings")}handleExternalLink(e){let t=this.caipNetwork?.blockExplorers?.default.url;t&&l.f.openHref(`${t}/address/${e}`,"_blank")}handleAddConnection(e){j.f.setFilterByNamespace(e),B.f.push("Connect",{addWalletForNamespace:e})}getChainLabelInfo(e){return eL[e]??{title:"Add Wallet",description:"Add your first wallet"}}isSmartAccount(e){if(!this.namespace)return!1;let t=this.user?.accounts?.find(e=>"smartAccount"===e.type);return!!t&&!!e&&eE.f.isLowerCaseMatch(t.address,e)}getPlainAddress(){return this.caipAddress?l.f.getPlainAddress(this.caipAddress):void 0}getActiveConnections(e){let t=this.activeConnectorIds[e],{connections:i}=ek.f.getConnectionsData(e),[a]=i.filter(e=>eE.f.isLowerCaseMatch(e.connectorId,t));if(!t)return i;let n=e===_.f.CHAIN.BITCOIN,{address:o}=this.caipAddress?ex.f.parseCaipAddress(this.caipAddress):{},r=[...o?[o]:[]];return n&&a&&(r=a.accounts.map(e=>e.address)||[]),ek.f.excludeConnectorAddressFromConnections({connectorId:t,addresses:r,connections:i})}hasAnyConnections(e){let t=this.getActiveConnections(e),{recentConnections:i}=ek.f.getConnectionsData(e);return!!this.caipAddress||t.length>0||i.length>0}isAccountLoading(e,t){return eE.f.isLowerCaseMatch(this.lastSelectedConnectorId,e)&&eE.f.isLowerCaseMatch(this.lastSelectedAddress,t)&&this.isSwitching}getProfileContent(e){let{address:t,connections:i,connectorId:a,namespace:n}=e,[o]=i.filter(e=>eE.f.isLowerCaseMatch(e.connectorId,a));if(n===_.f.CHAIN.BITCOIN&&o?.accounts.every(e=>"string"==typeof e.type))return this.getBitcoinProfileContent(o.accounts,t);let r=eN.getAuthData({connectorId:a,accounts:[]});return[{address:t,tagLabel:"Active",tagVariant:"success",enableButton:!0,profileName:this.profileName,buttonType:"disconnect",buttonLabel:"Disconnect",buttonVariant:"neutral-secondary",...r.isAuth?{description:this.isSmartAccount(t)?"Smart Account":"EOA Account"}:{}}]}getBitcoinProfileContent(e,t){let i=e.length>1,a=this.getPlainAddress();return e.map(e=>{let n=eE.f.isLowerCaseMatch(e.address,a),o="PAYMENT";return"ordinal"===e.type&&(o="ORDINALS"),{address:e.address,tagLabel:eE.f.isLowerCaseMatch(e.address,t)?"Active":void 0,tagVariant:eE.f.isLowerCaseMatch(e.address,t)?"success":void 0,enableButton:!0,...i?{label:o,alignItems:"flex-end",buttonType:n?"disconnect":"switch",buttonLabel:n?"Disconnect":"Switch",buttonVariant:n?"neutral-secondary":"accent-secondary"}:{alignItems:"center",buttonType:"disconnect",buttonLabel:"Disconnect",buttonVariant:"neutral-secondary"}}})}removeScrollListener(){let e=this.shadowRoot?.querySelector(".wallet-list");e&&e.removeEventListener("scroll",()=>this.handleConnectListScroll())}handleConnectListScroll(){let e=this.shadowRoot?.querySelector(".wallet-list");e&&this.updateScrollOpacity(e)}isMultiWalletEnabled(){return!!this.remoteFeatures?.multiWallet}updateScrollOpacity(e){e.style.setProperty("--connect-scroll--top-opacity",e$.f.interpolate([0,50],eP,e.scrollTop).toString()),e.style.setProperty("--connect-scroll--bottom-opacity",e$.f.interpolate([0,50],eP,e.scrollHeight-e.scrollTop-e.offsetHeight).toString())}onConnectionsChange(){if(this.isMultiWalletEnabled()&&this.namespace){let{connections:e}=ek.f.getConnectionsData(this.namespace);0===e.length&&B.f.reset("ProfileWallets")}this.requestUpdate()}};e_.styles=eA,eS([(0,n.f)()],e_.prototype,"currentTab",void 0),eS([(0,n.f)()],e_.prototype,"namespace",void 0),eS([(0,n.f)()],e_.prototype,"namespaces",void 0),eS([(0,n.f)()],e_.prototype,"caipAddress",void 0),eS([(0,n.f)()],e_.prototype,"profileName",void 0),eS([(0,n.f)()],e_.prototype,"activeConnectorIds",void 0),eS([(0,n.f)()],e_.prototype,"lastSelectedAddress",void 0),eS([(0,n.f)()],e_.prototype,"lastSelectedConnectorId",void 0),eS([(0,n.f)()],e_.prototype,"isSwitching",void 0),eS([(0,n.f)()],e_.prototype,"caipNetwork",void 0),eS([(0,n.f)()],e_.prototype,"user",void 0),eS([(0,n.f)()],e_.prototype,"remoteFeatures",void 0),e_=eS([(0,h.f)("w3m-profile-wallets-view")],e_),e.s(["W3mProfileWalletsView",0,e_],87322);var eU=t,ej=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eF=class extends eU.f{constructor(){super(),this.unsubscribe=[],this.activeCaipNetwork=c.f.state.activeCaipNetwork,this.features=u.f.state.features,this.remoteFeatures=u.f.state.remoteFeatures,this.exchangesLoading=Q.f.state.isLoading,this.exchanges=Q.f.state.exchanges,this.unsubscribe.push(u.f.subscribeKey("features",e=>this.features=e),u.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e),c.f.subscribeKey("activeCaipNetwork",e=>{this.activeCaipNetwork=e,this.setDefaultPaymentAsset()}),Q.f.subscribeKey("isLoading",e=>this.exchangesLoading=e),Q.f.subscribeKey("exchanges",e=>this.exchanges=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}async firstUpdated(){Q.f.isPayWithExchangeSupported()&&(await this.setDefaultPaymentAsset(),await Q.f.fetchExchanges())}render(){return i.c`
      <wui-flex flexDirection="column" .padding=${["1","3","3","3"]} gap="2">
        ${this.onrampTemplate()} ${this.receiveTemplate()} ${this.depositFromExchangeTemplate()}
      </wui-flex>
    `}async setDefaultPaymentAsset(){if(!this.activeCaipNetwork)return;let e=await Q.f.getAssetsForNetwork(this.activeCaipNetwork.caipNetworkId),t=e.find(e=>"USDC"===e.metadata.symbol)||e[0];t&&Q.f.setPaymentAsset(t)}onrampTemplate(){if(!this.activeCaipNetwork)return null;let e=this.remoteFeatures?.onramp,t=F.W.ONRAMP_SUPPORTED_CHAIN_NAMESPACES.includes(this.activeCaipNetwork.chainNamespace);return e&&t?i.c`
      <wui-list-item
        @click=${this.onBuyCrypto.bind(this)}
        icon="card"
        data-testid="wallet-features-onramp-button"
      >
        <wui-text variant="lg-regular" color="primary">Buy crypto</wui-text>
      </wui-list-item>
    `:null}depositFromExchangeTemplate(){return this.activeCaipNetwork&&Q.f.isPayWithExchangeSupported()?i.c`
      <wui-list-item
        @click=${this.onDepositFromExchange.bind(this)}
        icon="arrowBottomCircle"
        data-testid="wallet-features-deposit-from-exchange-button"
        ?loading=${this.exchangesLoading}
        ?disabled=${this.exchangesLoading||!this.exchanges.length}
      >
        <wui-text variant="lg-regular" color="primary">Deposit from exchange</wui-text>
      </wui-list-item>
    `:null}receiveTemplate(){return this.features?.receive?i.c`
      <wui-list-item
        @click=${this.onReceive.bind(this)}
        icon="qrCode"
        data-testid="wallet-features-receive-button"
      >
        <wui-text variant="lg-regular" color="primary">Receive funds</wui-text>
      </wui-list-item>
    `:null}onBuyCrypto(){B.f.push("OnRampProviders")}onReceive(){B.f.push("WalletReceive")}onDepositFromExchange(){Q.f.reset(),B.f.push("PayWithExchange",{redirectView:B.f.state.data?.redirectView})}};ej([(0,n.f)()],eF.prototype,"activeCaipNetwork",void 0),ej([(0,n.f)()],eF.prototype,"features",void 0),ej([(0,n.f)()],eF.prototype,"remoteFeatures",void 0),ej([(0,n.f)()],eF.prototype,"exchangesLoading",void 0),ej([(0,n.f)()],eF.prototype,"exchanges",void 0),eF=ej([(0,h.f)("w3m-fund-wallet-view")],eF),e.s(["W3mFundWalletView",0,eF],65480);var eB=t;e.i(41766),e.i(61210);var eM=t,eV=e.i(18032),ez=e.i(42759);e.i(77131),e.i(36591);var eK=t;e.i(77905),e.i(92420);let eq=et.m`
  button {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    width: 104px;
    row-gap: ${({spacing:e})=>e["2"]};
    padding: ${({spacing:e})=>e["3"]} ${({spacing:e})=>e["0"]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: clamp(0px, ${({borderRadius:e})=>e["4"]}, 20px);
    transition:
      color ${({durations:e})=>e.lg} ${({easings:e})=>e["ease-out-power-1"]},
      background-color ${({durations:e})=>e.lg}
        ${({easings:e})=>e["ease-out-power-1"]},
      border-radius ${({durations:e})=>e.lg}
        ${({easings:e})=>e["ease-out-power-1"]};
    will-change: background-color, color, border-radius;
    outline: none;
    border: none;
  }

  button > wui-flex > wui-text {
    color: ${({tokens:e})=>e.theme.textPrimary};
    max-width: 86px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    justify-content: center;
  }

  button > wui-flex > wui-text.certified {
    max-width: 66px;
  }

  @media (hover: hover) and (pointer: fine) {
    button:hover:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }
  }

  button:disabled > wui-flex > wui-text {
    color: ${({tokens:e})=>e.core.glass010};
  }

  [data-selected='true'] {
    background-color: ${({colors:e})=>e.accent020};
  }

  @media (hover: hover) and (pointer: fine) {
    [data-selected='true']:hover:enabled {
      background-color: ${({colors:e})=>e.accent010};
    }
  }

  [data-selected='true']:active:enabled {
    background-color: ${({colors:e})=>e.accent010};
  }

  @media (max-width: 350px) {
    button {
      width: 100%;
    }
  }
`;var eH=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eG=class extends eK.f{constructor(){super(),this.observer=new IntersectionObserver(()=>void 0),this.visible=!1,this.imageSrc=void 0,this.imageLoading=!1,this.isImpressed=!1,this.explorerId="",this.walletQuery="",this.certified=!1,this.displayIndex=0,this.wallet=void 0,this.observer=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?(this.visible=!0,this.fetchImageSrc(),this.sendImpressionEvent()):this.visible=!1})},{threshold:.01})}firstUpdated(){this.observer.observe(this)}disconnectedCallback(){this.observer.disconnect()}render(){let e=this.wallet?.badge_type==="certified";return i.c`
      <button>
        ${this.imageTemplate()}
        <wui-flex flexDirection="row" alignItems="center" justifyContent="center" gap="1">
          <wui-text
            variant="md-regular"
            color="inherit"
            class=${(0,o.f)(e?"certified":void 0)}
            >${this.wallet?.name}</wui-text
          >
          ${e?i.c`<wui-icon size="sm" name="walletConnectBrown"></wui-icon>`:null}
        </wui-flex>
      </button>
    `}imageTemplate(){return(this.visible||this.imageSrc)&&!this.imageLoading?i.c`
      <wui-wallet-image
        size="lg"
        imageSrc=${(0,o.f)(this.imageSrc)}
        name=${(0,o.f)(this.wallet?.name)}
        .installed=${this.wallet?.installed??!1}
        badgeSize="sm"
      >
      </wui-wallet-image>
    `:this.shimmerTemplate()}shimmerTemplate(){return i.c`<wui-shimmer width="56px" height="56px"></wui-shimmer>`}async fetchImageSrc(){!this.wallet||(this.imageSrc=s.f.getWalletImage(this.wallet),this.imageSrc||(this.imageLoading=!0,this.imageSrc=await s.f.fetchWalletImage(this.wallet.image_id),this.imageLoading=!1))}sendImpressionEvent(){this.wallet&&!this.isImpressed&&(this.isImpressed=!0,I.f.sendWalletImpressionEvent({name:this.wallet.name,walletRank:this.wallet.order,explorerId:this.explorerId,view:B.f.state.view,query:this.walletQuery,certified:this.certified,displayIndex:this.displayIndex}))}};eG.styles=eq,eH([(0,n.f)()],eG.prototype,"visible",void 0),eH([(0,n.f)()],eG.prototype,"imageSrc",void 0),eH([(0,n.f)()],eG.prototype,"imageLoading",void 0),eH([(0,n.f)()],eG.prototype,"isImpressed",void 0),eH([(0,a.f)()],eG.prototype,"explorerId",void 0),eH([(0,a.f)()],eG.prototype,"walletQuery",void 0),eH([(0,a.f)()],eG.prototype,"certified",void 0),eH([(0,a.f)()],eG.prototype,"displayIndex",void 0),eH([(0,a.f)({type:Object})],eG.prototype,"wallet",void 0),eG=eH([(0,h.f)("w3m-all-wallets-list-item")],eG);let eY=et.m`
  wui-grid {
    max-height: clamp(360px, 400px, 80vh);
    overflow: scroll;
    scrollbar-width: none;
    grid-auto-rows: min-content;
    grid-template-columns: repeat(auto-fill, 104px);
  }

  :host([data-mobile-fullscreen='true']) wui-grid {
    max-height: none;
  }

  @media (max-width: 350px) {
    wui-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  wui-grid[data-scroll='false'] {
    overflow: hidden;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  w3m-all-wallets-list-item {
    opacity: 0;
    animation-duration: ${({durations:e})=>e.xl};
    animation-timing-function: ${({easings:e})=>e["ease-inout-power-2"]};
    animation-name: fade-in;
    animation-fill-mode: forwards;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  wui-loading-spinner {
    padding-top: ${({spacing:e})=>e["4"]};
    padding-bottom: ${({spacing:e})=>e["4"]};
    justify-content: center;
    grid-column: 1 / span 4;
  }
`;var eX=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let eJ="local-paginator",eQ=class extends eM.f{constructor(){super(),this.unsubscribe=[],this.paginationObserver=void 0,this.loading=!eV.f.state.wallets.length,this.wallets=eV.f.state.wallets,this.mobileFullScreen=u.f.state.enableMobileFullScreen,this.unsubscribe.push(eV.f.subscribeKey("wallets",e=>this.wallets=e))}firstUpdated(){this.mobileFullScreen&&this.setAttribute("data-mobile-fullscreen","true"),this.initialFetch(),this.createPaginationObserver()}disconnectedCallback(){this.unsubscribe.forEach(e=>e()),this.paginationObserver?.disconnect()}render(){return i.c`
      <wui-grid
        data-scroll=${!this.loading}
        .padding=${["0","3","3","3"]}
        gap="2"
        justifyContent="space-between"
      >
        ${this.loading?this.shimmerTemplate(16):this.walletsTemplate()}
        ${this.paginationLoaderTemplate()}
      </wui-grid>
    `}async initialFetch(){this.loading=!0;let e=this.shadowRoot?.querySelector("wui-grid");e&&(await eV.f.fetchWalletsByPage({page:1}),await e.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.loading=!1,e.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}shimmerTemplate(e,t){return[...Array(e)].map(()=>i.c`
        <wui-card-select-loader type="wallet" id=${(0,o.f)(t)}></wui-card-select-loader>
      `)}walletsTemplate(){return ez.f.getWalletConnectWallets(this.wallets).map((e,t)=>i.c`
        <w3m-all-wallets-list-item
          data-testid="wallet-search-item-${e.id}"
          @click=${()=>this.onConnectWallet(e)}
          .wallet=${e}
          explorerId=${e.id}
          certified=${"certified"===this.badge}
          displayIndex=${t}
        ></w3m-all-wallets-list-item>
      `)}paginationLoaderTemplate(){let{wallets:e,recommended:t,featured:i,count:a,mobileFilteredOutWalletsLength:n}=eV.f.state,o=window.innerWidth<352?3:4,r=e.length+t.length,s=Math.ceil(r/o)*o-r+o;return(s-=e.length?i.length%o:0,0===a&&i.length>0)?null:0===a||[...i,...e,...t].length<a-(n??0)?this.shimmerTemplate(s,eJ):null}createPaginationObserver(){let e=this.shadowRoot?.querySelector(`#${eJ}`);e&&(this.paginationObserver=new IntersectionObserver(([e])=>{if(e?.isIntersecting&&!this.loading){let{page:e,count:t,wallets:i}=eV.f.state;i.length<t&&eV.f.fetchWalletsByPage({page:e+1})}}),this.paginationObserver.observe(e))}onConnectWallet(e){j.f.selectWalletConnector(e)}};eQ.styles=eY,eX([(0,n.f)()],eQ.prototype,"loading",void 0),eX([(0,n.f)()],eQ.prototype,"wallets",void 0),eX([(0,n.f)()],eQ.prototype,"badge",void 0),eX([(0,n.f)()],eQ.prototype,"mobileFullScreen",void 0),eQ=eX([(0,h.f)("w3m-all-wallets-list")],eQ);var eZ=t;e.i(49038);let e0=b.m`
  wui-grid,
  wui-loading-spinner,
  wui-flex {
    height: 360px;
  }

  wui-grid {
    overflow: scroll;
    scrollbar-width: none;
    grid-auto-rows: min-content;
    grid-template-columns: repeat(auto-fill, 104px);
  }

  :host([data-mobile-fullscreen='true']) wui-grid {
    max-height: none;
    height: auto;
  }

  wui-grid[data-scroll='false'] {
    overflow: hidden;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-loading-spinner {
    justify-content: center;
    align-items: center;
  }

  @media (max-width: 350px) {
    wui-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;var e3=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let e1=class extends eZ.f{constructor(){super(...arguments),this.prevQuery="",this.prevBadge=void 0,this.loading=!0,this.mobileFullScreen=u.f.state.enableMobileFullScreen,this.query=""}render(){return this.mobileFullScreen&&this.setAttribute("data-mobile-fullscreen","true"),this.onSearch(),this.loading?i.c`<wui-loading-spinner color="accent-primary"></wui-loading-spinner>`:this.walletsTemplate()}async onSearch(){(this.query.trim()!==this.prevQuery.trim()||this.badge!==this.prevBadge)&&(this.prevQuery=this.query,this.prevBadge=this.badge,this.loading=!0,await eV.f.searchWallet({search:this.query,badge:this.badge}),this.loading=!1)}walletsTemplate(){let{search:e}=eV.f.state,t=ez.f.markWalletsAsInstalled(e),a=ez.f.filterWalletsByWcSupport(t);return a.length?i.c`
      <wui-grid
        data-testid="wallet-list"
        .padding=${["0","3","3","3"]}
        rowGap="4"
        columngap="2"
        justifyContent="space-between"
      >
        ${a.map((e,t)=>i.c`
            <w3m-all-wallets-list-item
              @click=${()=>this.onConnectWallet(e)}
              .wallet=${e}
              data-testid="wallet-search-item-${e.id}"
              explorerId=${e.id}
              certified=${"certified"===this.badge}
              walletQuery=${this.query}
              displayIndex=${t}
            ></w3m-all-wallets-list-item>
          `)}
      </wui-grid>
    `:i.c`
        <wui-flex
          data-testid="no-wallet-found"
          justifyContent="center"
          alignItems="center"
          gap="3"
          flexDirection="column"
        >
          <wui-icon-box size="lg" color="default" icon="wallet"></wui-icon-box>
          <wui-text data-testid="no-wallet-found-text" color="secondary" variant="md-medium">
            No Wallet found
          </wui-text>
        </wui-flex>
      `}onConnectWallet(e){j.f.selectWalletConnector(e)}};e1.styles=e0,e3([(0,n.f)()],e1.prototype,"loading",void 0),e3([(0,n.f)()],e1.prototype,"mobileFullScreen",void 0),e3([(0,a.f)()],e1.prototype,"query",void 0),e3([(0,a.f)()],e1.prototype,"badge",void 0),e1=e3([(0,h.f)("w3m-all-wallets-search")],e1);var e5=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let e2=class extends eB.f{constructor(){super(...arguments),this.search="",this.badge=void 0,this.onDebouncedSearch=l.f.debounce(e=>{this.search=e})}render(){let e=this.search.length>=2;return i.c`
      <wui-flex .padding=${["1","3","3","3"]} gap="2" alignItems="center">
        <wui-search-bar @inputChange=${this.onInputChange.bind(this)}></wui-search-bar>
        <wui-certified-switch
          ?checked=${"certified"===this.badge}
          @certifiedSwitchChange=${this.onCertifiedSwitchChange.bind(this)}
          data-testid="wui-certified-switch"
        ></wui-certified-switch>
        ${this.qrButtonTemplate()}
      </wui-flex>
      ${e||this.badge?i.c`<w3m-all-wallets-search
            query=${this.search}
            .badge=${this.badge}
          ></w3m-all-wallets-search>`:i.c`<w3m-all-wallets-list .badge=${this.badge}></w3m-all-wallets-list>`}
    `}onInputChange(e){this.onDebouncedSearch(e.detail)}onCertifiedSwitchChange(e){e.detail?(this.badge="certified",M.f.showSvg("Only WalletConnect certified",{icon:"walletConnectBrown",iconColor:"accent-100"})):this.badge=void 0}qrButtonTemplate(){return l.f.isMobile()?i.c`
        <wui-icon-box
          size="xl"
          iconSize="xl"
          color="accent-primary"
          icon="qrCode"
          border
          borderColor="wui-accent-glass-010"
          @click=${this.onWalletConnectQr.bind(this)}
        ></wui-icon-box>
      `:null}onWalletConnectQr(){B.f.push("ConnectingWalletConnect")}};e5([(0,n.f)()],e2.prototype,"search",void 0),e5([(0,n.f)()],e2.prototype,"badge",void 0),e2=e5([(0,h.f)("w3m-all-wallets-view")],e2),e.s(["W3mAllWalletsView",0,e2],53459);var e4=t;e.i(36907);var e6=e.i(60871);e.i(62532),e.i(39758);var e8=e.i(90177),e7=t;e.i(60589);var e9=e.i(86492),te=e.i(52414);e.i(15404);var tt=e.i(60385);let ti=et.m`
  wui-separator {
    margin: ${({spacing:e})=>e["3"]} calc(${({spacing:e})=>e["3"]} * -1);
    width: calc(100% + ${({spacing:e})=>e["3"]} * 2);
  }

  wui-email-input {
    width: 100%;
  }

  form {
    width: 100%;
    display: block;
    position: relative;
  }

  wui-icon-link,
  wui-loading-spinner {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }

  wui-icon-link {
    right: ${({spacing:e})=>e["2"]};
  }

  wui-loading-spinner {
    right: ${({spacing:e})=>e["3"]};
  }

  wui-text {
    margin: ${({spacing:e})=>e["2"]} ${({spacing:e})=>e["3"]}
      ${({spacing:e})=>e["0"]} ${({spacing:e})=>e["3"]};
  }
`;var ta=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tn=class extends e7.f{constructor(){super(),this.unsubscribe=[],this.formRef=(0,e9.J)(),this.email="",this.loading=!1,this.error="",this.remoteFeatures=u.f.state.remoteFeatures,this.hasExceededUsageLimit=eV.f.state.plan.hasExceededUsageLimit,this.unsubscribe.push(u.f.subscribeKey("remoteFeatures",e=>{this.remoteFeatures=e}),eV.f.subscribeKey("plan",e=>this.hasExceededUsageLimit=e.hasExceededUsageLimit))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}firstUpdated(){this.formRef.value?.addEventListener("keydown",e=>{"Enter"===e.key&&this.onSubmitEmail(e)})}render(){let e=U.f.hasAnyConnection(_.f.CONNECTOR_ID.AUTH);return i.c`
      <form ${(0,e9.C)(this.formRef)} @submit=${this.onSubmitEmail.bind(this)}>
        <wui-email-input
          @focus=${this.onFocusEvent.bind(this)}
          .disabled=${this.loading}
          @inputChange=${this.onEmailInputChange.bind(this)}
          tabIdx=${(0,o.f)(this.tabIdx)}
          ?disabled=${e||this.hasExceededUsageLimit}
        >
        </wui-email-input>

        ${this.submitButtonTemplate()}${this.loadingTemplate()}
        <input type="submit" hidden />
      </form>
      ${this.templateError()}
    `}submitButtonTemplate(){return!this.loading&&this.email.length>3?i.c`
          <wui-icon-link
            size="lg"
            icon="chevronRight"
            iconcolor="accent-100"
            @click=${this.onSubmitEmail.bind(this)}
          >
          </wui-icon-link>
        `:null}loadingTemplate(){return this.loading?i.c`<wui-loading-spinner size="md" color="accent-primary"></wui-loading-spinner>`:null}templateError(){return this.error?i.c`<wui-text variant="sm-medium" color="error">${this.error}</wui-text>`:null}onEmailInputChange(e){this.email=e.detail.trim(),this.error=""}async onSubmitEmail(e){if(!es.f.isValidEmail(this.email))return void te.f.open({displayMessage:tt.f.ALERT_WARNINGS.INVALID_EMAIL.displayMessage},"warning");if(!_.f.AUTH_CONNECTOR_SUPPORTED_CHAINS.find(e=>e===c.f.state.activeChain)){let e=c.f.getFirstCaipNetworkSupportsAuthConnector();if(e)return void B.f.push("SwitchNetwork",{network:e})}try{if(this.loading)return;this.loading=!0,e.preventDefault();let t=j.f.getAuthConnector();if(!t)throw Error("w3m-email-login-widget: Auth connector not found");let{action:i}=await t.provider.connectEmail({email:this.email});if(I.f.sendEvent({type:"track",event:"EMAIL_SUBMITTED"}),"VERIFY_OTP"===i)I.f.sendEvent({type:"track",event:"EMAIL_VERIFICATION_CODE_SENT"}),B.f.push("EmailVerifyOtp",{email:this.email});else if("VERIFY_DEVICE"===i)B.f.push("EmailVerifyDevice",{email:this.email});else if("CONNECT"===i){let e=this.remoteFeatures?.multiWallet;await U.f.connectExternal(t,c.f.state.activeChain),e?(B.f.replace("ProfileWallets"),M.f.showSuccess("New Wallet Added")):B.f.replace("Account")}}catch(t){let e=l.f.parseError(t);e?.includes("Invalid email")?this.error="Invalid email. Try again.":M.f.showError(t)}finally{this.loading=!1}}onFocusEvent(){I.f.sendEvent({type:"track",event:"EMAIL_LOGIN_SELECTED"})}};tn.styles=ti,ta([(0,a.f)()],tn.prototype,"tabIdx",void 0),ta([(0,n.f)()],tn.prototype,"email",void 0),ta([(0,n.f)()],tn.prototype,"loading",void 0),ta([(0,n.f)()],tn.prototype,"error",void 0),ta([(0,n.f)()],tn.prototype,"remoteFeatures",void 0),ta([(0,n.f)()],tn.prototype,"hasExceededUsageLimit",void 0),tn=ta([(0,h.f)("w3m-email-login-widget")],tn),e.i(5786);var to=t,tr=e.i(9413);e.i(7162),e.i(50209);var ts=e.i(31672);let tc=et.m`
  wui-separator {
    margin: ${({spacing:e})=>e["3"]} calc(${({spacing:e})=>e["3"]} * -1)
      ${({spacing:e})=>e["3"]} calc(${({spacing:e})=>e["3"]} * -1);
    width: calc(100% + ${({spacing:e})=>e["3"]} * 2);
  }
`;var tl=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let td=class extends to.f{constructor(){super(),this.unsubscribe=[],this.walletGuide="get-started",this.tabIdx=void 0,this.connectors=j.f.state.connectors,this.remoteFeatures=u.f.state.remoteFeatures,this.authConnector=this.connectors.find(e=>"AUTH"===e.type),this.isPwaLoading=!1,this.hasExceededUsageLimit=eV.f.state.plan.hasExceededUsageLimit,this.unsubscribe.push(j.f.subscribeKey("connectors",e=>{this.connectors=e,this.authConnector=this.connectors.find(e=>"AUTH"===e.type)}),u.f.subscribeKey("remoteFeatures",e=>this.remoteFeatures=e),eV.f.subscribeKey("plan",e=>this.hasExceededUsageLimit=e.hasExceededUsageLimit))}connectedCallback(){super.connectedCallback(),this.handlePwaFrameLoad()}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex
        class="container"
        flexDirection="column"
        gap="2"
        data-testid="w3m-social-login-widget"
      >
        ${this.topViewTemplate()}${this.bottomViewTemplate()}
      </wui-flex>
    `}topViewTemplate(){let e="explore"===this.walletGuide,t=this.remoteFeatures?.socials;return!t&&e?(t=F.W.DEFAULT_SOCIALS,this.renderTopViewContent(t)):t?this.renderTopViewContent(t):null}renderTopViewContent(e){return 2===e.length?i.c` <wui-flex gap="2">
        ${e.slice(0,2).map(e=>i.c`<wui-logo-select
              data-testid=${`social-selector-${e}`}
              @click=${()=>{this.onSocialClick(e)}}
              logo=${e}
              tabIdx=${(0,o.f)(this.tabIdx)}
              ?disabled=${this.isPwaLoading||this.hasConnection()}
            ></wui-logo-select>`)}
      </wui-flex>`:i.c` <wui-list-button
      data-testid=${`social-selector-${e[0]}`}
      @click=${()=>{this.onSocialClick(e[0])}}
      size="lg"
      icon=${(0,o.f)(e[0])}
      text=${`Continue with ${V.f.capitalize(e[0])}`}
      tabIdx=${(0,o.f)(this.tabIdx)}
      ?disabled=${this.isPwaLoading||this.hasConnection()}
    ></wui-list-button>`}bottomViewTemplate(){let e=this.remoteFeatures?.socials,t="explore"===this.walletGuide;return(this.authConnector&&e&&0!==e.length||!t||(e=F.W.DEFAULT_SOCIALS),!e||e.length<=2)?null:e&&e.length>6?i.c`<wui-flex gap="2">
        ${e.slice(1,5).map(e=>i.c`<wui-logo-select
              data-testid=${`social-selector-${e}`}
              @click=${()=>{this.onSocialClick(e)}}
              logo=${e}
              tabIdx=${(0,o.f)(this.tabIdx)}
              ?focusable=${void 0!==this.tabIdx&&this.tabIdx>=0}
              ?disabled=${this.isPwaLoading||this.hasConnection()}
            ></wui-logo-select>`)}
        <wui-logo-select
          logo="more"
          tabIdx=${(0,o.f)(this.tabIdx)}
          @click=${this.onMoreSocialsClick.bind(this)}
          ?disabled=${this.isPwaLoading||this.hasConnection()}
          data-testid="social-selector-more"
        ></wui-logo-select>
      </wui-flex>`:e?i.c`<wui-flex gap="2">
      ${e.slice(1,e.length).map(e=>i.c`<wui-logo-select
            data-testid=${`social-selector-${e}`}
            @click=${()=>{this.onSocialClick(e)}}
            logo=${e}
            tabIdx=${(0,o.f)(this.tabIdx)}
            ?focusable=${void 0!==this.tabIdx&&this.tabIdx>=0}
            ?disabled=${this.isPwaLoading||this.hasConnection()}
          ></wui-logo-select>`)}
    </wui-flex>`:null}onMoreSocialsClick(){B.f.push("ConnectSocials")}async onSocialClick(e){if(this.hasExceededUsageLimit)return void B.f.push("UsageExceeded");if(!_.f.AUTH_CONNECTOR_SUPPORTED_CHAINS.find(e=>e===c.f.state.activeChain)){let e=c.f.getFirstCaipNetworkSupportsAuthConnector();if(e)return void B.f.push("SwitchNetwork",{network:e})}e&&await (0,tr.f)(e)}async handlePwaFrameLoad(){if(l.f.isPWA()){this.isPwaLoading=!0;try{this.authConnector?.provider instanceof ts.f&&await this.authConnector.provider.init()}catch(e){te.f.open({displayMessage:"Error loading embedded wallet in PWA",debugMessage:e.message},"error")}finally{this.isPwaLoading=!1}}}hasConnection(){return U.f.hasAnyConnection(_.f.CONNECTOR_ID.AUTH)}};td.styles=tc,tl([(0,a.f)()],td.prototype,"walletGuide",void 0),tl([(0,a.f)()],td.prototype,"tabIdx",void 0),tl([(0,n.f)()],td.prototype,"connectors",void 0),tl([(0,n.f)()],td.prototype,"remoteFeatures",void 0),tl([(0,n.f)()],td.prototype,"authConnector",void 0),tl([(0,n.f)()],td.prototype,"isPwaLoading",void 0),tl([(0,n.f)()],td.prototype,"hasExceededUsageLimit",void 0),td=tl([(0,h.f)("w3m-social-login-widget")],td);var tu=t,th=t;e.i(23016);var tf=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tp=class extends th.f{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=j.f.state.connectors,this.count=eV.f.state.count,this.filteredCount=eV.f.state.filteredWallets.length,this.isFetchingRecommendedWallets=eV.f.state.isFetchingRecommendedWallets,this.unsubscribe.push(j.f.subscribeKey("connectors",e=>this.connectors=e),eV.f.subscribeKey("count",e=>this.count=e),eV.f.subscribeKey("filteredWallets",e=>this.filteredCount=e.length),eV.f.subscribeKey("isFetchingRecommendedWallets",e=>this.isFetchingRecommendedWallets=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){let e=this.connectors.find(e=>"walletConnect"===e.id),{allWallets:t}=u.f.state;if(!e||"HIDE"===t||"ONLY_MOBILE"===t&&!l.f.isMobile())return null;let a=eV.f.state.featured.length,n=this.count+a,r=n<10?n:10*Math.floor(n/10),s=this.filteredCount>0?this.filteredCount:r,c=`${s}`;this.filteredCount>0?c=`${this.filteredCount}`:s<n&&(c=`${s}+`);let d=U.f.hasAnyConnection(_.f.CONNECTOR_ID.WALLET_CONNECT);return i.c`
      <wui-list-wallet
        name="Search Wallet"
        walletIcon="search"
        showAllWallets
        @click=${this.onAllWallets.bind(this)}
        tagLabel=${c}
        tagVariant="info"
        data-testid="all-wallets"
        tabIdx=${(0,o.f)(this.tabIdx)}
        .loading=${this.isFetchingRecommendedWallets}
        ?disabled=${d}
        size="sm"
      ></wui-list-wallet>
    `}onAllWallets(){I.f.sendEvent({type:"track",event:"CLICK_ALL_WALLETS"}),B.f.push("AllWallets",{redirectView:B.f.state.data?.redirectView})}};tf([(0,a.f)()],tp.prototype,"tabIdx",void 0),tf([(0,n.f)()],tp.prototype,"connectors",void 0),tf([(0,n.f)()],tp.prototype,"count",void 0),tf([(0,n.f)()],tp.prototype,"filteredCount",void 0),tf([(0,n.f)()],tp.prototype,"isFetchingRecommendedWallets",void 0),tp=tf([(0,h.f)("w3m-all-wallets-widget")],tp),e.s([],48023);var tw=t;let tm=et.m`
  :host {
    margin-top: ${({spacing:e})=>e["1"]};
  }
  wui-separator {
    margin: ${({spacing:e})=>e["3"]} calc(${({spacing:e})=>e["3"]} * -1)
      ${({spacing:e})=>e["2"]} calc(${({spacing:e})=>e["3"]} * -1);
    width: calc(100% + ${({spacing:e})=>e["3"]} * 2);
  }
`;var tg=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tb=class extends tw.f{constructor(){super(),this.unsubscribe=[],this.explorerWallets=eV.f.state.explorerWallets,this.connections=U.f.state.connections,this.connectorImages=r.f.state.connectorImages,this.loadingTelegram=!1,this.unsubscribe.push(U.f.subscribeKey("connections",e=>this.connections=e),r.f.subscribeKey("connectorImages",e=>this.connectorImages=e),eV.f.subscribeKey("explorerFilteredWallets",e=>{this.explorerWallets=e?.length?e:eV.f.state.explorerWallets}),eV.f.subscribeKey("explorerWallets",e=>{this.explorerWallets?.length||(this.explorerWallets=e)})),l.f.isTelegram()&&l.f.isIos()&&(this.loadingTelegram=!U.f.state.wcUri,this.unsubscribe.push(U.f.subscribeKey("wcUri",e=>this.loadingTelegram=!e)))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex flexDirection="column" gap="2"> ${this.connectorListTemplate()} </wui-flex>
    `}connectorListTemplate(){return er.f.connectorList().map((e,t)=>"connector"===e.kind?this.renderConnector(e,t):this.renderWallet(e,t))}getConnectorNamespaces(e){return"walletConnect"===e.subtype?[]:"multiChain"===e.subtype?e.connector.connectors?.map(e=>e.chain)||[]:[e.connector.chain]}renderConnector(e,t){let a,n,r=e.connector,c=s.f.getConnectorImage(r)||this.connectorImages[r?.imageId??""],l=(this.connections.get(r.chain)??[]).some(e=>eE.f.isLowerCaseMatch(e.connectorId,r.id));"walletConnect"===e.subtype?(a="qr code",n="accent"):"injected"===e.subtype||"announced"===e.subtype?(a=l?"connected":"installed",n=l?"info":"success"):(a=void 0,n=void 0);let d=U.f.hasAnyConnection(_.f.CONNECTOR_ID.WALLET_CONNECT),u=("walletConnect"===e.subtype||"external"===e.subtype)&&d;return i.c`
      <w3m-list-wallet
        displayIndex=${t}
        imageSrc=${(0,o.f)(c)}
        .installed=${!0}
        name=${r.name??"Unknown"}
        .tagVariant=${n}
        tagLabel=${(0,o.f)(a)}
        data-testid=${`wallet-selector-${r.id.toLowerCase()}`}
        size="sm"
        @click=${()=>this.onClickConnector(e)}
        tabIdx=${(0,o.f)(this.tabIdx)}
        ?disabled=${u}
        rdnsId=${(0,o.f)(r.explorerWallet?.rdns||void 0)}
        walletRank=${(0,o.f)(r.explorerWallet?.order)}
        .namespaces=${this.getConnectorNamespaces(e)}
      >
      </w3m-list-wallet>
    `}onClickConnector(e){let t=B.f.state.data?.redirectView;if("walletConnect"===e.subtype){j.f.setActiveConnector(e.connector),l.f.isMobile()?B.f.push("AllWallets"):B.f.push("ConnectingWalletConnect",{redirectView:t});return}if("multiChain"===e.subtype){j.f.setActiveConnector(e.connector),B.f.push("ConnectingMultiChain",{redirectView:t});return}if("injected"===e.subtype){j.f.setActiveConnector(e.connector),B.f.push("ConnectingExternal",{connector:e.connector,redirectView:t,wallet:e.connector.explorerWallet});return}if("announced"===e.subtype)return"walletConnect"===e.connector.id?void(l.f.isMobile()?B.f.push("AllWallets"):B.f.push("ConnectingWalletConnect",{redirectView:t})):(B.f.push("ConnectingExternal",{connector:e.connector,redirectView:t,wallet:e.connector.explorerWallet}),void 0);B.f.push("ConnectingExternal",{connector:e.connector,redirectView:t})}renderWallet(e,t){let a=e.wallet,n=s.f.getWalletImage(a),r=U.f.hasAnyConnection(_.f.CONNECTOR_ID.WALLET_CONNECT),c=this.loadingTelegram,l="recent"===e.subtype?"recent":void 0,d="recent"===e.subtype?"info":void 0;return i.c`
      <w3m-list-wallet
        displayIndex=${t}
        imageSrc=${(0,o.f)(n)}
        name=${a.name??"Unknown"}
        @click=${()=>this.onClickWallet(e)}
        size="sm"
        data-testid=${`wallet-selector-${a.id}`}
        tabIdx=${(0,o.f)(this.tabIdx)}
        ?loading=${c}
        ?disabled=${r}
        rdnsId=${(0,o.f)(a.rdns||void 0)}
        walletRank=${(0,o.f)(a.order)}
        tagLabel=${(0,o.f)(l)}
        .tagVariant=${d}
      >
      </w3m-list-wallet>
    `}onClickWallet(e){let t=B.f.state.data?.redirectView,i=c.f.state.activeChain;if("featured"===e.subtype)return void j.f.selectWalletConnector(e.wallet);if("recent"===e.subtype){if(this.loadingTelegram)return;j.f.selectWalletConnector(e.wallet);return}if("custom"===e.subtype){if(this.loadingTelegram)return;B.f.push("ConnectingWalletConnect",{wallet:e.wallet,redirectView:t});return}if(this.loadingTelegram)return;let a=i?j.f.getConnector({id:e.wallet.id,namespace:i}):void 0;a?B.f.push("ConnectingExternal",{connector:a,redirectView:t}):B.f.push("ConnectingWalletConnect",{wallet:e.wallet,redirectView:t})}};tb.styles=tm,tg([(0,a.f)({type:Number})],tb.prototype,"tabIdx",void 0),tg([(0,n.f)()],tb.prototype,"explorerWallets",void 0),tg([(0,n.f)()],tb.prototype,"connections",void 0),tg([(0,n.f)()],tb.prototype,"connectorImages",void 0),tg([(0,n.f)()],tb.prototype,"loadingTelegram",void 0),tb=tg([(0,h.f)("w3m-connector-list")],tb),e.s([],69529);var ty=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tv=class extends tu.f{constructor(){super(...arguments),this.tabIdx=void 0}render(){return i.c`
      <wui-flex flexDirection="column" gap="2">
        <w3m-connector-list tabIdx=${(0,o.f)(this.tabIdx)}></w3m-connector-list>
        <w3m-all-wallets-widget tabIdx=${(0,o.f)(this.tabIdx)}></w3m-all-wallets-widget>
      </wui-flex>
    `}};ty([(0,a.f)()],tv.prototype,"tabIdx",void 0),tv=ty([(0,h.f)("w3m-wallet-login-list")],tv),e.s([],56630);let tC=et.m`
  :host {
    --connect-scroll--top-opacity: 0;
    --connect-scroll--bottom-opacity: 0;
    --connect-mask-image: none;
  }

  .connect {
    max-height: clamp(360px, 470px, 80vh);
    scrollbar-width: none;
    overflow-y: scroll;
    overflow-x: hidden;
    transition: opacity ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: opacity;
    mask-image: var(--connect-mask-image);
  }

  .guide {
    transition: opacity ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: opacity;
  }

  .connect::-webkit-scrollbar {
    display: none;
  }

  .all-wallets {
    flex-flow: column;
  }

  .connect.disabled,
  .guide.disabled {
    opacity: 0.3;
    pointer-events: none;
    user-select: none;
  }

  wui-separator {
    margin: ${({spacing:e})=>e["3"]} calc(${({spacing:e})=>e["3"]} * -1);
    width: calc(100% + ${({spacing:e})=>e["3"]} * 2);
  }
`;var tx=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tk=class extends e4.f{constructor(){super(),this.unsubscribe=[],this.connectors=j.f.state.connectors,this.authConnector=this.connectors.find(e=>"AUTH"===e.type),this.features=u.f.state.features,this.remoteFeatures=u.f.state.remoteFeatures,this.enableWallets=u.f.state.enableWallets,this.noAdapters=c.f.state.noAdapters,this.walletGuide="get-started",this.checked=e6.f.state.isLegalCheckboxChecked,this.isEmailEnabled=this.remoteFeatures?.email&&!c.f.state.noAdapters,this.isSocialEnabled=this.remoteFeatures?.socials&&this.remoteFeatures.socials.length>0&&!c.f.state.noAdapters,this.isAuthEnabled=this.checkIfAuthEnabled(this.connectors),this.unsubscribe.push(j.f.subscribeKey("connectors",e=>{this.connectors=e,this.authConnector=this.connectors.find(e=>"AUTH"===e.type),this.isAuthEnabled=this.checkIfAuthEnabled(this.connectors)}),u.f.subscribeKey("features",e=>{this.features=e}),u.f.subscribeKey("remoteFeatures",e=>{this.remoteFeatures=e,this.setEmailAndSocialEnableCheck(this.noAdapters,this.remoteFeatures)}),u.f.subscribeKey("enableWallets",e=>this.enableWallets=e),c.f.subscribeKey("noAdapters",e=>this.setEmailAndSocialEnableCheck(e,this.remoteFeatures)),e6.f.subscribeKey("isLegalCheckboxChecked",e=>this.checked=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e()),this.resizeObserver?.disconnect();let e=this.shadowRoot?.querySelector(".connect");e?.removeEventListener("scroll",this.handleConnectListScroll.bind(this))}firstUpdated(){let e=this.shadowRoot?.querySelector(".connect");e&&(requestAnimationFrame(this.handleConnectListScroll.bind(this)),e?.addEventListener("scroll",this.handleConnectListScroll.bind(this)),this.resizeObserver=new ResizeObserver(()=>{this.handleConnectListScroll()}),this.resizeObserver?.observe(e),this.handleConnectListScroll())}render(){let{termsConditionsUrl:e,privacyPolicyUrl:t}=u.f.state,a=u.f.state.features?.legalCheckbox,n=!!(e||t)&&!!a&&"get-started"===this.walletGuide&&!this.checked,o=u.f.state.enableWalletGuide,r=this.enableWallets,s=this.isSocialEnabled||this.authConnector;return i.c`
      <wui-flex flexDirection="column">
        ${this.legalCheckboxTemplate()}
        <wui-flex
          data-testid="w3m-connect-scroll-view"
          flexDirection="column"
          .padding=${["0","0","4","0"]}
          class=${(0,eC.f)({connect:!0,disabled:n})}
        >
          <wui-flex
            class="connect-methods"
            flexDirection="column"
            gap="2"
            .padding=${s&&r&&o&&"get-started"===this.walletGuide?["0","3","0","3"]:["0","3","3","3"]}
          >
            ${this.renderConnectMethod(n?-1:void 0)}
          </wui-flex>
        </wui-flex>
        ${this.reownBrandingTemplate()}
      </wui-flex>
    `}reownBrandingTemplate(){return es.f.hasFooter()||!this.remoteFeatures?.reownBranding?null:i.c`<wui-ux-by-reown></wui-ux-by-reown>`}setEmailAndSocialEnableCheck(e,t){this.isEmailEnabled=t?.email&&!e,this.isSocialEnabled=t?.socials&&t.socials.length>0&&!e,this.remoteFeatures=t,this.noAdapters=e}checkIfAuthEnabled(e){let t=e.filter(e=>e.type===e8.f.CONNECTOR_TYPE_AUTH).map(e=>e.chain);return _.f.AUTH_CONNECTOR_SUPPORTED_CHAINS.some(e=>t.includes(e))}renderConnectMethod(e){let t=ez.f.getConnectOrderMethod(this.features,this.connectors);return i.c`${t.map((t,a)=>{switch(t){case"email":return i.c`${this.emailTemplate(e)} ${this.separatorTemplate(a,"email")}`;case"social":return i.c`${this.socialListTemplate(e)}
          ${this.separatorTemplate(a,"social")}`;case"wallet":return i.c`${this.walletListTemplate(e)}
          ${this.separatorTemplate(a,"wallet")}`;default:return null}})}`}checkMethodEnabled(e){switch(e){case"wallet":return this.enableWallets;case"social":return this.isSocialEnabled&&this.isAuthEnabled;case"email":return this.isEmailEnabled&&this.isAuthEnabled;default:return null}}checkIsThereNextMethod(e){let t=ez.f.getConnectOrderMethod(this.features,this.connectors)[e+1];return t?this.checkMethodEnabled(t)?t:this.checkIsThereNextMethod(e+1):void 0}separatorTemplate(e,t){let a=this.checkIsThereNextMethod(e),n="explore"===this.walletGuide;switch(t){case"wallet":return this.enableWallets&&a&&!n?i.c`<wui-separator data-testid="wui-separator" text="or"></wui-separator>`:null;case"email":return this.isAuthEnabled&&this.isEmailEnabled&&"social"!==a&&a?i.c`<wui-separator
              data-testid="w3m-email-login-or-separator"
              text="or"
            ></wui-separator>`:null;case"social":return this.isAuthEnabled&&this.isSocialEnabled&&"email"!==a&&a?i.c`<wui-separator data-testid="wui-separator" text="or"></wui-separator>`:null;default:return null}}emailTemplate(e){return this.isEmailEnabled&&this.isAuthEnabled?i.c`<w3m-email-login-widget tabIdx=${(0,o.f)(e)}></w3m-email-login-widget>`:null}socialListTemplate(e){return this.isSocialEnabled&&this.isAuthEnabled?i.c`<w3m-social-login-widget
      walletGuide=${this.walletGuide}
      tabIdx=${(0,o.f)(e)}
    ></w3m-social-login-widget>`:null}walletListTemplate(e){let t=this.enableWallets,a=this.features?.emailShowWallets===!1,n=this.features?.collapseWallets;return t?(l.f.isTelegram()&&(l.f.isSafari()||l.f.isIos())&&U.f.connectWalletConnect().catch(e=>({})),"explore"===this.walletGuide)?null:this.isAuthEnabled&&(this.isEmailEnabled||this.isSocialEnabled)&&(a||n)?i.c`<wui-list-button
        data-testid="w3m-collapse-wallets-button"
        tabIdx=${(0,o.f)(e)}
        @click=${this.onContinueWalletClick.bind(this)}
        text="Continue with a wallet"
        icon="wallet"
      ></wui-list-button>`:i.c`<w3m-wallet-login-list tabIdx=${(0,o.f)(e)}></w3m-wallet-login-list>`:null}legalCheckboxTemplate(){return"explore"===this.walletGuide?null:i.c`<w3m-legal-checkbox data-testid="w3m-legal-checkbox"></w3m-legal-checkbox>`}handleConnectListScroll(){let e=this.shadowRoot?.querySelector(".connect");e&&(e.scrollHeight>470?(e.style.setProperty("--connect-mask-image",`linear-gradient(
          to bottom,
          rgba(0, 0, 0, calc(1 - var(--connect-scroll--top-opacity))) 0px,
          rgba(200, 200, 200, calc(1 - var(--connect-scroll--top-opacity))) 1px,
          black 100px,
          black calc(100% - 100px),
          rgba(155, 155, 155, calc(1 - var(--connect-scroll--bottom-opacity))) calc(100% - 1px),
          rgba(0, 0, 0, calc(1 - var(--connect-scroll--bottom-opacity))) 100%
        )`),e.style.setProperty("--connect-scroll--top-opacity",e$.f.interpolate([0,50],[0,1],e.scrollTop).toString()),e.style.setProperty("--connect-scroll--bottom-opacity",e$.f.interpolate([0,50],[0,1],e.scrollHeight-e.scrollTop-e.offsetHeight).toString())):(e.style.setProperty("--connect-mask-image","none"),e.style.setProperty("--connect-scroll--top-opacity","0"),e.style.setProperty("--connect-scroll--bottom-opacity","0")))}onContinueWalletClick(){B.f.push("ConnectWallets")}};tk.styles=tC,tx([(0,n.f)()],tk.prototype,"connectors",void 0),tx([(0,n.f)()],tk.prototype,"authConnector",void 0),tx([(0,n.f)()],tk.prototype,"features",void 0),tx([(0,n.f)()],tk.prototype,"remoteFeatures",void 0),tx([(0,n.f)()],tk.prototype,"enableWallets",void 0),tx([(0,n.f)()],tk.prototype,"noAdapters",void 0),tx([(0,a.f)()],tk.prototype,"walletGuide",void 0),tx([(0,n.f)()],tk.prototype,"checked",void 0),tx([(0,n.f)()],tk.prototype,"isEmailEnabled",void 0),tx([(0,n.f)()],tk.prototype,"isSocialEnabled",void 0),tx([(0,n.f)()],tk.prototype,"isAuthEnabled",void 0),tk=tx([(0,h.f)("w3m-connect-view")],tk),e.s(["W3mConnectView",0,tk],52513);var t$=e.i(11255),tE=e.i(42261),tN=t,tA=e.i(45639);e.i(79146),e.i(78989);var tS=t;e.i(24420);let tT=et.m`
  :host {
    display: block;
    padding: 0 ${({spacing:e})=>e["5"]} ${({spacing:e})=>e["5"]};
  }
`;var tI=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tR=class extends tS.f{constructor(){super(...arguments),this.wallet=void 0}render(){if(!this.wallet)return this.style.display="none",null;let{name:e,app_store:t,play_store:a,chrome_store:n,homepage:o}=this.wallet,r=l.f.isMobile(),s=l.f.isIos(),c=l.f.isAndroid(),d=[t,a,o,n].filter(Boolean).length>1;return d&&!r?i.c`
        <wui-cta-button
          label=${`Don't have ${e}?`}
          buttonLabel="Get"
          @click=${()=>B.f.push("Downloads",{wallet:this.wallet})}
        ></wui-cta-button>
      `:!d&&o?i.c`
        <wui-cta-button
          label=${`Don't have ${e}?`}
          buttonLabel="Get"
          @click=${this.onHomePage.bind(this)}
        ></wui-cta-button>
      `:t&&s?i.c`
        <wui-cta-button
          label=${`Don't have ${e}?`}
          buttonLabel="Get"
          @click=${this.onAppStore.bind(this)}
        ></wui-cta-button>
      `:a&&c?i.c`
        <wui-cta-button
          label=${`Don't have ${e}?`}
          buttonLabel="Get"
          @click=${this.onPlayStore.bind(this)}
        ></wui-cta-button>
      `:(this.style.display="none",null)}onAppStore(){this.wallet?.app_store&&l.f.openHref(this.wallet.app_store,"_blank")}onPlayStore(){this.wallet?.play_store&&l.f.openHref(this.wallet.play_store,"_blank")}onHomePage(){this.wallet?.homepage&&l.f.openHref(this.wallet.homepage,"_blank")}};tR.styles=[tT],tI([(0,a.f)({type:Object})],tR.prototype,"wallet",void 0),tR=tI([(0,h.f)("w3m-mobile-download-links")],tR),e.s([],61084);let tO=et.m`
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

  wui-wallet-image {
    width: 56px;
    height: 56px;
  }

  wui-loading-thumbnail {
    position: absolute;
  }

  wui-icon-box {
    position: absolute;
    right: calc(${({spacing:e})=>e["1"]} * -1);
    bottom: calc(${({spacing:e})=>e["1"]} * -1);
    opacity: 0;
    transform: scale(0.5);
    transition-property: opacity, transform;
    transition-duration: ${({durations:e})=>e.lg};
    transition-timing-function: ${({easings:e})=>e["ease-out-power-2"]};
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

  w3m-mobile-download-links {
    padding: 0px;
    width: 100%;
  }
`;var tP=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};class tD extends tN.f{constructor(){super(),this.wallet=B.f.state.data?.wallet,this.connector=B.f.state.data?.connector,this.timeout=void 0,this.secondaryBtnIcon="refresh",this.onConnect=void 0,this.onRender=void 0,this.onAutoConnect=void 0,this.isWalletConnect=!0,this.unsubscribe=[],this.imageSrc=s.f.getConnectorImage(this.connector)??s.f.getWalletImage(this.wallet),this.name=this.wallet?.name??this.connector?.name??"Wallet",this.isRetrying=!1,this.uri=U.f.state.wcUri,this.error=U.f.state.wcError,this.ready=!1,this.showRetry=!1,this.label=void 0,this.secondaryBtnLabel="Try again",this.secondaryLabel="Accept connection request in the wallet",this.isLoading=!1,this.isMobile=!1,this.onRetry=void 0,this.unsubscribe.push(U.f.subscribeKey("wcUri",e=>{this.uri=e,this.isRetrying&&this.onRetry&&(this.isRetrying=!1,this.onConnect?.())}),U.f.subscribeKey("wcError",e=>this.error=e)),(l.f.isTelegram()||l.f.isSafari())&&l.f.isIos()&&U.f.state.wcUri&&this.onConnect?.()}firstUpdated(){this.onAutoConnect?.(),this.showRetry=!this.onAutoConnect}disconnectedCallback(){this.unsubscribe.forEach(e=>e()),U.f.setWcError(!1),clearTimeout(this.timeout)}render(){this.onRender?.(),this.onShowRetry();let e=this.error?"Connection can be declined if a previous request is still active":this.secondaryLabel,t="";return this.label?t=this.label:(t=`Continue in ${this.name}`,this.error&&(t="Connection declined")),i.c`
      <wui-flex
        data-error=${(0,o.f)(this.error)}
        data-retry=${this.showRetry}
        flexDirection="column"
        alignItems="center"
        .padding=${["10","5","5","5"]}
        gap="6"
      >
        <wui-flex gap="2" justifyContent="center" alignItems="center">
          <wui-wallet-image size="lg" imageSrc=${(0,o.f)(this.imageSrc)}></wui-wallet-image>

          ${this.error?null:this.loaderTemplate()}

          <wui-icon-box
            color="error"
            icon="close"
            size="sm"
            border
            borderColor="wui-color-bg-125"
          ></wui-icon-box>
        </wui-flex>

        <wui-flex flexDirection="column" alignItems="center" gap="6"> <wui-flex
          flexDirection="column"
          alignItems="center"
          gap="2"
          .padding=${["2","0","0","0"]}
        >
          <wui-text align="center" variant="lg-medium" color=${this.error?"error":"primary"}>
            ${t}
          </wui-text>
          <wui-text align="center" variant="lg-regular" color="secondary">${e}</wui-text>
        </wui-flex>

        ${this.secondaryBtnLabel?i.c`
                <wui-button
                  variant="neutral-secondary"
                  size="md"
                  ?disabled=${this.isRetrying||this.isLoading}
                  @click=${this.onTryAgain.bind(this)}
                  data-testid="w3m-connecting-widget-secondary-button"
                >
                  <wui-icon
                    color="inherit"
                    slot="iconLeft"
                    name=${this.secondaryBtnIcon}
                  ></wui-icon>
                  ${this.secondaryBtnLabel}
                </wui-button>
              `:null}
      </wui-flex>

      ${this.isWalletConnect?i.c`
              <wui-flex .padding=${["0","5","5","5"]} justifyContent="center">
                <wui-link
                  @click=${this.onCopyUri}
                  variant="secondary"
                  icon="copy"
                  data-testid="wui-link-copy"
                >
                  Copy link
                </wui-link>
              </wui-flex>
            `:null}

      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links></wui-flex>
      </wui-flex>
    `}onShowRetry(){if(this.error&&!this.showRetry){this.showRetry=!0;let e=this.shadowRoot?.querySelector("wui-button");e?.animate([{opacity:0},{opacity:1}],{fill:"forwards",easing:"ease"})}}onTryAgain(){U.f.setWcError(!1),this.onRetry?(this.isRetrying=!0,this.onRetry?.()):this.onConnect?.()}loaderTemplate(){let e=tA.f.state.themeVariables["--w3m-border-radius-master"],t=e?parseInt(e.replace("px",""),10):4;return i.c`<wui-loading-thumbnail radius=${9*t}></wui-loading-thumbnail>`}onCopyUri(){try{this.uri&&(l.f.copyToClopboard(this.uri),M.f.showSuccess("Link copied"))}catch{M.f.showError("Failed to copy")}}}tD.styles=tO,tP([(0,n.f)()],tD.prototype,"isRetrying",void 0),tP([(0,n.f)()],tD.prototype,"uri",void 0),tP([(0,n.f)()],tD.prototype,"error",void 0),tP([(0,n.f)()],tD.prototype,"ready",void 0),tP([(0,n.f)()],tD.prototype,"showRetry",void 0),tP([(0,n.f)()],tD.prototype,"label",void 0),tP([(0,n.f)()],tD.prototype,"secondaryBtnLabel",void 0),tP([(0,n.f)()],tD.prototype,"secondaryLabel",void 0),tP([(0,n.f)()],tD.prototype,"isLoading",void 0),tP([(0,a.f)({type:Boolean})],tD.prototype,"isMobile",void 0),tP([(0,a.f)()],tD.prototype,"onRetry",void 0),e.s(["f",0,tD],59057);let tW=class extends tD{constructor(){if(super(),this.externalViewUnsubscribe=[],this.connectionsByNamespace=U.f.getConnections(this.connector?.chain),this.hasMultipleConnections=this.connectionsByNamespace.length>0,this.remoteFeatures=u.f.state.remoteFeatures,this.currentActiveConnectorId=j.f.state.activeConnectorIds[this.connector?.chain],!this.connector)throw Error("w3m-connecting-view: No connector provided");let e=this.connector?.chain;this.isAlreadyConnected(this.connector)&&(this.secondaryBtnLabel=void 0,this.label=`This account is already linked, change your account in ${this.connector.name}`,this.secondaryLabel=`To link a new account, open ${this.connector.name} and switch to the account you want to link`),I.f.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.connector.name??"Unknown",platform:"browser",displayIndex:this.wallet?.display_index,walletRank:this.wallet?.order,view:B.f.state.view}}),this.onConnect=this.onConnectProxy.bind(this),this.onAutoConnect=this.onConnectProxy.bind(this),this.isWalletConnect=!1,this.externalViewUnsubscribe.push(j.f.subscribeKey("activeConnectorIds",t=>{let i=t[e],a=this.remoteFeatures?.multiWallet,{redirectView:n}=B.f.state.data??{};i!==this.currentActiveConnectorId&&(this.hasMultipleConnections&&a?(B.f.replace("ProfileWallets"),M.f.showSuccess("New Wallet Added")):n?B.f.replace(n):d.f.close())}),U.f.subscribeKey("connections",this.onConnectionsChange.bind(this)))}disconnectedCallback(){this.externalViewUnsubscribe.forEach(e=>e())}async onConnectProxy(){try{if(this.error=!1,this.connector){if(this.isAlreadyConnected(this.connector))return;(this.connector.id===_.f.CONNECTOR_ID.COINBASE_SDK||this.connector.id===_.f.CONNECTOR_ID.BASE_ACCOUNT)&&this.error||await U.f.connectExternal(this.connector,this.connector.chain)}}catch(e){e instanceof tE.v&&e.originalName===t$.Y.PROVIDER_RPC_ERROR_NAME.USER_REJECTED_REQUEST?I.f.sendEvent({type:"track",event:"USER_REJECTED",properties:{message:e.message}}):I.f.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:e?.message??"Unknown"}}),this.error=!0}}onConnectionsChange(e){if(this.connector?.chain&&e.get(this.connector.chain)&&this.isAlreadyConnected(this.connector)){let t=e.get(this.connector.chain)??[],i=this.remoteFeatures?.multiWallet;if(0===t.length)B.f.replace("Connect");else{let e=ek.f.getConnectionsByConnectorId(this.connectionsByNamespace,this.connector.id).flatMap(e=>e.accounts),a=ek.f.getConnectionsByConnectorId(t,this.connector.id).flatMap(e=>e.accounts);0===a.length?this.hasMultipleConnections&&i?(B.f.replace("ProfileWallets"),M.f.showSuccess("Wallet deleted")):d.f.close():!e.every(e=>a.some(t=>eE.f.isLowerCaseMatch(e.address,t.address)))&&i&&B.f.replace("ProfileWallets")}}}isAlreadyConnected(e){return!!e&&this.connectionsByNamespace.some(t=>eE.f.isLowerCaseMatch(t.connectorId,e.id))}};tW=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r}([(0,h.f)("w3m-connecting-external-view")],tW),e.s(["W3mConnectingExternalView",0,tW],11361);var tL=t;let t_=b.m`
  wui-flex,
  wui-list-wallet {
    width: 100%;
  }
`;var tU=function(e,t,i,a){var n,o=arguments.length,r=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(r=(o<3?n(r):o>3?n(t,i,r):n(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};let tj=class extends tL.f{constructor(){super(),this.unsubscribe=[],this.activeConnector=j.f.state.activeConnector,this.unsubscribe.push(j.f.subscribeKey("activeConnector",e=>this.activeConnector=e))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){return i.c`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["3","5","5","5"]}
        gap="5"
      >
        <wui-flex justifyContent="center" alignItems="center">
          <wui-wallet-image
            size="lg"
            imageSrc=${(0,o.f)(s.f.getConnectorImage(this.activeConnector))}
          ></wui-wallet-image>
        </wui-flex>
        <wui-flex
          flexDirection="column"
          alignItems="center"
          gap="2"
          .padding=${["0","3","0","3"]}
        >
          <wui-text variant="lg-medium" color="primary">
            Select Chain for ${this.activeConnector?.name}
          </wui-text>
          <wui-text align="center" variant="lg-regular" color="secondary"
            >Select which chain to connect to your multi chain wallet</wui-text
          >
        </wui-flex>
        <wui-flex
          flexGrow="1"
          flexDirection="column"
          alignItems="center"
          gap="2"
          .padding=${["2","0","2","0"]}
        >
          ${this.networksTemplate()}
        </wui-flex>
      </wui-flex>
    `}networksTemplate(){return this.activeConnector?.connectors?.map((e,t)=>e.name?i.c`
            <w3m-list-wallet
              displayIndex=${t}
              imageSrc=${(0,o.f)(s.f.getChainImage(e.chain))}
              name=${_.f.CHAIN_NAME_MAP[e.chain]}
              @click=${()=>this.onConnector(e)}
              size="sm"
              data-testid="wui-list-chain-${e.chain}"
              rdnsId=${e.explorerWallet?.rdns}
            ></w3m-list-wallet>
          `:null)}onConnector(e){let t=this.activeConnector?.connectors?.find(t=>t.chain===e.chain),i=B.f.state.data?.redirectView;t?"walletConnect"===t.id?l.f.isMobile()?B.f.push("AllWallets"):B.f.push("ConnectingWalletConnect",{redirectView:i}):B.f.push("ConnectingExternal",{connector:t,redirectView:i,wallet:this.activeConnector?.explorerWallet}):M.f.showError("Failed to find connector")}};tj.styles=t_,tU([(0,n.f)()],tj.prototype,"activeConnector",void 0),tj=tU([(0,h.f)("w3m-connecting-multi-chain-view")],tj),e.s(["W3mConnectingMultiChainView",0,tj],55297)},54726,e=>{"use strict";var t=e.i(9456),i=e.i(21313),a=e.i(83423),n=e.i(32383),o=e.i(2477),r=e.i(90177);a.f.CONNECTOR_ID.COINBASE,a.f.CONNECTOR_ID.COINBASE_SDK,a.f.CONNECTOR_ID.BASE_ACCOUNT,a.f.CONNECTOR_ID.SAFE,a.f.CONNECTOR_ID.LEDGER,a.f.CONNECTOR_ID.OKX,r.f.METMASK_CONNECTOR_NAME,r.f.TRUST_CONNECTOR_NAME,r.f.SOLFLARE_CONNECTOR_NAME,r.f.PHANTOM_CONNECTOR_NAME,r.f.COIN98_CONNECTOR_NAME,r.f.MAGIC_EDEN_CONNECTOR_NAME,r.f.BACKPACK_CONNECTOR_NAME,r.f.BITGET_CONNECTOR_NAME,r.f.FRONTIER_CONNECTOR_NAME,r.f.XVERSE_CONNECTOR_NAME,r.f.LEATHER_CONNECTOR_NAME,r.f.OKX_CONNECTOR_NAME,r.f.BINANCE_CONNECTOR_NAME;let s={1:"ba0ba0cd-17c6-4806-ad93-f9d174f17900",42161:"3bff954d-5cb0-47a0-9a23-d20192e74600",43114:"30c46e53-e989-45fb-4549-be3bd4eb3b00",56:"93564157-2e8e-4ce7-81df-b264dbee9b00",250:"06b26297-fe0c-4733-5d6b-ffa5498aac00",10:"ab9c186a-c52f-464b-2906-ca59d760a400",137:"41d04d42-da3b-4453-8506-668cc0727900",5e3:"e86fae9b-b770-4eea-e520-150e12c81100",295:"6a97d510-cac8-4e58-c7ce-e8681b044c00",0xaa36a7:"e909ea0a-f92a-4512-c8fc-748044ea6800",84532:"a18a7ecd-e307-4360-4746-283182228e00",1301:"4eeea7ef-0014-4649-5d1d-07271a80f600",130:"2257980a-3463-48c6-cbac-a42d2a956e00",10143:"0a728e83-bacb-46db-7844-948f05434900",143:"0a728e83-bacb-46db-7844-948f05434900",100:"02b53f6a-e3d4-479e-1cb4-21178987d100",9001:"f926ff41-260d-4028-635e-91913fc28e00",324:"b310f07f-4ef7-49f3-7073-2a0a39685800",314:"5a73b3dd-af74-424e-cae0-0de859ee9400",4689:"34e68754-e536-40da-c153-6ef2e7188a00",1088:"3897a66d-40b9-4833-162f-a2c90531c900",1284:"161038da-44ae-4ec7-1208-0ea569454b00",1285:"f1d73bb6-5450-4e18-38f7-fb6484264a00",7777777:"845c60df-d429-4991-e687-91ae45791600",42220:"ab781bbc-ccc6-418d-d32d-789b15da1f00",8453:"7289c336-3981-4081-c5f4-efc26ac64a00",0x4e454152:"3ff73439-a619-4894-9262-4470c773a100",2020:"b8101fc0-9c19-4b6f-ec65-f6dfff106e00",2021:"b8101fc0-9c19-4b6f-ec65-f6dfff106e00",80094:"e329c2c9-59b0-4a02-83e4-212ff3779900",2741:"fc2427d1-5af9-4a9c-8da5-6f94627cd900",30:"fb7e1624-99e3-4c36-ea01-4cfe46c4a300",31:"2eb3d92a-3d77-42aa-87c9-190adb144800","5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp":"a1b58899-f671-4276-6a5e-56ca5bd59700","4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z":"a1b58899-f671-4276-6a5e-56ca5bd59700",EtWTRABZaYq6iMfeYKouRu166VU2xqa1:"a1b58899-f671-4276-6a5e-56ca5bd59700","000000000019d6689c085ae165831e93":"0b4838db-0161-4ffe-022d-532bf03dba00","000000000933ea01ad0ee984209779ba":"39354064-d79b-420b-065d-f980c4b78200","00000008819873e925422c1ff0f99f7c":"b3406e4a-bbfc-44fb-e3a6-89673c78b700","-239":"20f673c0-095e-49b2-07cf-eb5049dcf600","-3":"20f673c0-095e-49b2-07cf-eb5049dcf600","0x2b6653dc":"3502bb86-cc4e-420f-a387-59ea63a28b00","0x94a9059e":"3502bb86-cc4e-420f-a387-59ea63a28b00","0xcd8690dc":"3502bb86-cc4e-420f-a387-59ea63a28b00",pubnet:"778123dc-b439-4766-47b6-f33d4220fe00",testnet:"be768f49-1f36-4a9b-994b-efcd94e7fc00"};function c(e,t){let i=new URL("https://rpc.walletconnect.org/v1/");return i.searchParams.set("chainId",e),i.searchParams.set("projectId",t),i.toString()}a.f.CONNECTOR_ID.COINBASE,a.f.CONNECTOR_ID.COINBASE_SDK,a.f.CONNECTOR_ID.BASE_ACCOUNT,a.f.CONNECTOR_ID.SAFE,a.f.CONNECTOR_ID.LEDGER,a.f.CONNECTOR_ID.WALLET_CONNECT,a.f.CONNECTOR_ID.INJECTED,a.f.CONNECTOR_ID.INJECTED,a.f.CONNECTOR_ID.WALLET_CONNECT,a.f.CONNECTOR_ID.COINBASE,a.f.CONNECTOR_ID.COINBASE_SDK,a.f.CONNECTOR_ID.BASE_ACCOUNT,a.f.CONNECTOR_ID.LEDGER,a.f.CONNECTOR_ID.SAFE,a.f.CONNECTOR_ID.INJECTED,a.f.CONNECTOR_ID.WALLET_CONNECT,a.f.CONNECTOR_ID.EIP6963,a.f.CONNECTOR_ID.AUTH,a.f.CONNECTOR_ID.COINBASE,a.f.CONNECTOR_ID.COINBASE_SDK,a.f.CONNECTOR_ID.BASE_ACCOUNT,r.f.CONNECTOR_TYPE_AUTH;let l=["near:mainnet","solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp","eip155:1101","eip155:56","eip155:42161","eip155:7777777","eip155:59144","eip155:324","solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1","eip155:5000","solana:4sgjmw1sunhzsxgspuhpqldx6wiyjntz","eip155:80084","eip155:5003","eip155:100","eip155:8453","eip155:42220","eip155:1313161555","eip155:17000","eip155:1","eip155:300","eip155:1313161554","eip155:1329","eip155:84532","eip155:421614","eip155:11155111","eip155:8217","eip155:43114","solana:4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z","eip155:999999999","eip155:11155420","eip155:80002","eip155:97","eip155:43113","eip155:137","eip155:10","eip155:1301","eip155:80094","eip155:80069","eip155:560048","eip155:31","eip155:2818","eip155:57054","eip155:911867","eip155:534351","eip155:1112","eip155:534352","eip155:1111","eip155:146","eip155:130","eip155:1284","eip155:30","eip155:2810","eip155:55931","eip155:5042","bip122:000000000019d6689c085ae165831e93","bip122:000000000933ea01ad0ee984209779ba","tron:0x2b6653dc","tron:0xcd8690dc"],d={extendRpcUrlWithProjectId(e,t){let i=!1;try{i="rpc.walletconnect.org"===new URL(e).host}catch(e){i=!1}if(i){let i=new URL(e);return i.searchParams.has("projectId")||i.searchParams.set("projectId",t),i.toString()}return e},isCaipNetwork:e=>"chainNamespace"in e&&"caipNetworkId"in e,getChainNamespace(e){return this.isCaipNetwork(e)?e.chainNamespace:a.f.CHAIN.EVM},getCaipNetworkId(e){return this.isCaipNetwork(e)?e.caipNetworkId:`${a.f.CHAIN.EVM}:${e.id}`},getDefaultRpcUrl(e,t,i){let a=e.rpcUrls?.default?.http?.[0];return l.includes(t)?c(t,i):a||""},isWcHttpRpcSupported:e=>l.includes(e),extendCaipNetwork(e,{customNetworkImageUrls:t,projectId:i,customRpcUrls:a}){let n=this.getChainNamespace(e),o=this.getCaipNetworkId(e),r=e.rpcUrls?.default?.http?.[0],c=this.getDefaultRpcUrl(e,o,i),l=e?.rpcUrls?.chainDefault?.http?.[0]||r,d=a?.[o]?.map(e=>e.url)||[],u=[...d,...c?[c]:[]],h=[...d];return l&&!h.includes(l)&&h.push(l),{...e,chainNamespace:n,caipNetworkId:o,assets:{imageId:s[e.id],imageUrl:t?.[e.id]},rpcUrls:{...e.rpcUrls,default:{http:u},chainDefault:{http:h}}}},extendCaipNetworks:(e,{customNetworkImageUrls:t,projectId:i,customRpcUrls:a})=>e.map(e=>d.extendCaipNetwork(e,{customNetworkImageUrls:t,customRpcUrls:a,projectId:i})),getViemTransport(e,a,n){let o=[];return n?.forEach(e=>{o.push((0,i.f)(e.url,e.config))}),l.includes(e.caipNetworkId)&&o.push((0,i.f)(c(e.caipNetworkId,a),{fetchOptions:{headers:{"Content-Type":"text/plain"}}})),e?.rpcUrls?.default?.http?.forEach(e=>{o.push((0,i.f)(e))}),(0,t.f)(o)},extendWagmiTransports(e,a,n){if(l.includes(e.caipNetworkId)){let o=this.getDefaultRpcUrl(e,e.caipNetworkId,a);return(0,t.f)([n,(0,i.f)(o)])}return n},getUnsupportedNetwork:e=>({id:e.split(":")[1],caipNetworkId:e,name:a.f.UNSUPPORTED_NETWORK_NAME,chainNamespace:e.split(":")[0],nativeCurrency:{name:"",decimals:0,symbol:""},rpcUrls:{default:{http:[]}}}),getCaipNetworkFromStorage(e){let t=o.f.getActiveCaipNetworkId(),i=n.f.getAllRequestedCaipNetworks(),a=Array.from(n.f.state.chains?.keys()||[]),r=t?.split(":")[0],s=!!r&&a.includes(r),c=i?.find(e=>e.caipNetworkId===t);return s&&!c&&t?this.getUnsupportedNetwork(t):c||e||i?.[0]}};e.s(["f",0,d],54726)}]);