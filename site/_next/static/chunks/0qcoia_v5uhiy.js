(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,97723,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var r=e.i(1908);e.i(83601);var o=e.i(18153),a=e.i(40168),s=e.i(32383),n=e.i(7629),c=e.i(98673),l=e.i(42374),u=e.i(45639),d=e.i(88651);e.i(57248);var w=e.i(48486),p=e.i(19967);e.i(60233),e.i(58755),e.i(13542),e.i(96075);var f=e.i(25535),h=e.i(50139);let m=h.m`
  wui-compatible-network {
    margin-top: ${({spacing:e})=>e["4"]};
    width: 100%;
  }

  wui-qr-code {
    width: unset !important;
    height: unset !important;
  }

  wui-icon {
    align-items: normal;
  }
`;var g=function(e,t,i,r){var o,a=arguments.length,s=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var n=e.length-1;n>=0;n--)(o=e[n])&&(s=(a<3?o(s):a>3?o(t,i,s):o(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s};let b=class extends t.f{constructor(){super(),this.unsubscribe=[],this.address=s.f.getAccountData()?.address,this.profileName=s.f.getAccountData()?.profileName,this.network=s.f.state.activeCaipNetwork,this.unsubscribe.push(s.f.subscribeChainProp("accountState",e=>{e?(this.address=e.address,this.profileName=e.profileName):l.f.showError("Account not found")}),s.f.subscribeKey("activeCaipNetwork",e=>{e?.id&&(this.network=e)}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){if(!this.address)throw Error("w3m-wallet-receive-view: No account provided");let e=a.f.getNetworkImage(this.network);return i.c` <wui-flex
      flexDirection="column"
      .padding=${["0","4","4","4"]}
      alignItems="center"
    >
      <wui-chip-button
        data-testid="receive-address-copy-button"
        @click=${this.onCopyClick.bind(this)}
        text=${w.f.getTruncateString({string:this.profileName||this.address||"",charsStart:this.profileName?18:4,charsEnd:4*!this.profileName,truncate:this.profileName?"end":"middle"})}
        icon="copy"
        size="sm"
        imageSrc=${e||""}
        variant="gray"
      ></wui-chip-button>
      <wui-flex
        flexDirection="column"
        .padding=${["4","0","0","0"]}
        alignItems="center"
        gap="4"
      >
        <wui-qr-code
          size=${232}
          theme=${u.f.state.themeMode}
          uri=${this.address}
          ?arenaClear=${!0}
          color=${(0,o.f)(u.f.state.themeVariables["--apkt-qr-color"]??u.f.state.themeVariables["--w3m-qr-color"])}
          data-testid="wui-qr-code"
        ></wui-qr-code>
        <wui-text variant="lg-regular" color="primary" align="center">
          Copy your address or scan this QR code
        </wui-text>
        <wui-button @click=${this.onCopyClick.bind(this)} size="sm" variant="neutral-secondary">
          <wui-icon slot="iconLeft" size="sm" color="inherit" name="copy"></wui-icon>
          <wui-text variant="md-regular" color="inherit">Copy address</wui-text>
        </wui-button>
      </wui-flex>
      ${this.networkTemplate()}
    </wui-flex>`}networkTemplate(){let e=s.f.getAllRequestedCaipNetworks(),t=s.f.checkIfSmartAccountEnabled(),r=s.f.state.activeCaipNetwork,o=e.filter(e=>e?.chainNamespace===r?.chainNamespace);if((0,d.P)(r?.chainNamespace)===f.P.ACCOUNT_TYPES.SMART_ACCOUNT&&t)return r?i.c`<wui-compatible-network
        @click=${this.onReceiveClick.bind(this)}
        text="Only receive assets on this network"
        .networkImages=${[a.f.getNetworkImage(r)??""]}
      ></wui-compatible-network>`:null;let n=(o?.filter(e=>e?.assets?.imageId)?.slice(0,5)).map(a.f.getNetworkImage).filter(Boolean);return i.c`<wui-compatible-network
      @click=${this.onReceiveClick.bind(this)}
      text="Only receive assets on these networks"
      .networkImages=${n}
    ></wui-compatible-network>`}onReceiveClick(){c.f.push("WalletCompatibleNetworks")}onCopyClick(){try{this.address&&(n.f.copyToClopboard(this.address),l.f.showSuccess("Address copied"))}catch{l.f.showError("Failed to copy")}}};b.styles=m,g([(0,r.f)()],b.prototype,"address",void 0),g([(0,r.f)()],b.prototype,"profileName",void 0),g([(0,r.f)()],b.prototype,"network",void 0),b=g([(0,p.f)("w3m-wallet-receive-view")],b),e.s(["W3mWalletReceiveView",0,b],60522),e.i(60522),e.s(["W3mWalletReceiveView",0,b],97723)},60233,e=>{"use strict";e.i(95126);var t=e.i(41449),i=e.i(18444);e.i(75353);var r=e.i(72072);e.i(67695),e.i(29521),e.i(19179),e.i(54650);var o=e.i(22900),a=e.i(19967),s=e.i(50139);let n=s.m`
  button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({spacing:e})=>e[4]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[3]};
    border: none;
    padding: ${({spacing:e})=>e[3]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  button:hover:enabled,
  button:active:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  wui-text {
    flex: 1;
    color: ${({tokens:e})=>e.theme.textSecondary};
  }

  wui-flex {
    width: auto;
    display: flex;
    align-items: center;
    gap: ${({spacing:e})=>e["01"]};
  }

  wui-icon {
    color: ${({tokens:e})=>e.theme.iconDefault};
  }

  .network-icon {
    position: relative;
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:e})=>e[4]};
    overflow: hidden;
    margin-left: -8px;
  }

  .network-icon:first-child {
    margin-left: 0px;
  }

  .network-icon:after {
    position: absolute;
    inset: 0;
    content: '';
    display: block;
    height: 100%;
    width: 100%;
    border-radius: ${({borderRadius:e})=>e[4]};
    box-shadow: inset 0 0 0 1px ${({tokens:e})=>e.core.glass010};
  }
`;var c=function(e,t,i,r){var o,a=arguments.length,s=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var n=e.length-1;n>=0;n--)(o=e[n])&&(s=(a<3?o(s):a>3?o(t,i,s):o(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s};let l=class extends t.f{constructor(){super(...arguments),this.networkImages=[""],this.text=""}render(){return i.c`
      <button>
        <wui-text variant="md-regular" color="inherit">${this.text}</wui-text>
        <wui-flex>
          ${this.networksTemplate()}
          <wui-icon name="chevronRight" size="sm" color="inherit"></wui-icon>
        </wui-flex>
      </button>
    `}networksTemplate(){let e=this.networkImages.slice(0,5);return i.c` <wui-flex class="networks">
      ${e?.map(e=>i.c` <wui-flex class="network-icon"> <wui-image src=${e}></wui-image> </wui-flex>`)}
    </wui-flex>`}};l.styles=[o.e,o.j,n],c([(0,r.f)({type:Array})],l.prototype,"networkImages",void 0),c([(0,r.f)()],l.prototype,"text",void 0),l=c([(0,a.f)("wui-compatible-network")],l),e.s([],60233)}]);