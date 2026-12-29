var GUI;
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/@hcaptcha/react-hcaptcha/lib/dist/esm/index.js"
/*!*********************************************************************!*\
  !*** ./node_modules/@hcaptcha/react-hcaptcha/lib/dist/esm/index.js ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HCaptcha: () => (/* binding */ O),
/* harmony export */   HCaptchaProvider: () => (/* binding */ re),
/* harmony export */   "default": () => (/* binding */ se),
/* harmony export */   useHCaptcha: () => (/* binding */ te)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");
var ae=Object.defineProperty;var D=Object.getOwnPropertySymbols;var oe=Object.prototype.hasOwnProperty,ce=Object.prototype.propertyIsEnumerable;var $=(t,e,n)=>e in t?ae(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,F=(t,e)=>{for(var n in e||(e={}))oe.call(e,n)&&$(t,n,e[n]);if(D)for(var n of D(e))ce.call(e,n)&&$(t,n,e[n]);return t};var N=(t,e,n)=>new Promise((r,i)=>{var a=s=>{try{h(n.next(s))}catch(c){i(c)}},o=s=>{try{h(n.throw(s))}catch(c){i(c)}},h=s=>s.done?r(s.value):Promise.resolve(s.value).then(a,o);h((n=n.apply(t,e)).next())});var he=Object.defineProperty,le=Object.defineProperties,ue=Object.getOwnPropertyDescriptors,j=Object.getOwnPropertySymbols,J=Object.prototype.hasOwnProperty,K=Object.prototype.propertyIsEnumerable,q=(t,e,n)=>e in t?he(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,g=(t,e)=>{for(var n in e||(e={}))J.call(e,n)&&q(t,n,e[n]);if(j)for(var n of j(e))K.call(e,n)&&q(t,n,e[n]);return t},G=(t,e)=>le(t,ue(e)),de=(t,e)=>{var n={};for(var r in t)J.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&j)for(var r of j(t))e.indexOf(r)<0&&K.call(t,r)&&(n[r]=t[r]);return n},l=(t,e,n)=>(q(t,typeof e!="symbol"?e+"":e,n),n),C=(t,e,n)=>new Promise((r,i)=>{var a=s=>{try{h(n.next(s))}catch(c){i(c)}},o=s=>{try{h(n.throw(s))}catch(c){i(c)}},h=s=>s.done?r(s.value):Promise.resolve(s.value).then(a,o);h((n=n.apply(t,e)).next())}),pe="hCaptcha-script",k="hCaptchaOnLoad",W="script-error",b="@hCaptcha/loader";function fe(t){return Object.entries(t).filter(([,e])=>e||e===!1).map(([e,n])=>`${encodeURIComponent(e)}=${encodeURIComponent(String(n))}`).join("&")}function X(t){let e=t&&t.ownerDocument||document,n=e.defaultView||e.parentWindow||window;return{document:e,window:n}}function Q(t){return t||document.head}function me(t){var e;t.setTag("source",b),t.setTag("url",document.URL),t.setContext("os",{UA:navigator.userAgent}),t.setContext("browser",g({},ge())),t.setContext("device",G(g({},ve()),{screen_width_pixels:screen.width,screen_height_pixels:screen.height,language:navigator.language,orientation:((e=screen.orientation)==null?void 0:e.type)||"Unknown",processor_count:navigator.hardwareConcurrency,platform:navigator.platform}))}function ge(){var t,e,n,r,i,a;let o=navigator.userAgent,h,s;return o.indexOf("Firefox")!==-1?(h="Firefox",s=(t=o.match(/Firefox\/([\d.]+)/))==null?void 0:t[1]):o.indexOf("Edg")!==-1?(h="Microsoft Edge",s=(e=o.match(/Edg\/([\d.]+)/))==null?void 0:e[1]):o.indexOf("Chrome")!==-1&&o.indexOf("Safari")!==-1?(h="Chrome",s=(n=o.match(/Chrome\/([\d.]+)/))==null?void 0:n[1]):o.indexOf("Safari")!==-1&&o.indexOf("Chrome")===-1?(h="Safari",s=(r=o.match(/Version\/([\d.]+)/))==null?void 0:r[1]):o.indexOf("Opera")!==-1||o.indexOf("OPR")!==-1?(h="Opera",s=(i=o.match(/(Opera|OPR)\/([\d.]+)/))==null?void 0:i[2]):o.indexOf("MSIE")!==-1||o.indexOf("Trident")!==-1?(h="Internet Explorer",s=(a=o.match(/(MSIE |rv:)([\d.]+)/))==null?void 0:a[2]):(h="Unknown",s="Unknown"),{name:h,version:s}}function ye(t){return new Promise(e=>setTimeout(e,t))}function ve(){let t=navigator.userAgent,e;t.indexOf("Win")!==-1?e="Windows":t.indexOf("Mac")!==-1?e="Mac":t.indexOf("Linux")!==-1?e="Linux":t.indexOf("Android")!==-1?e="Android":t.indexOf("like Mac")!==-1||t.indexOf("iPhone")!==-1||t.indexOf("iPad")!==-1?e="iOS":e="Unknown";let n;return/Mobile|iPhone|iPod|Android/i.test(t)?n="Mobile":/Tablet|iPad/i.test(t)?n="Tablet":n="Desktop",{model:e,family:e,device:n}}var xe=class Y{constructor(e){l(this,"_parent"),l(this,"breadcrumbs",[]),l(this,"context",{}),l(this,"extra",{}),l(this,"tags",{}),l(this,"request"),l(this,"user"),this._parent=e}get parent(){return this._parent}child(){return new Y(this)}setRequest(e){return this.request=e,this}removeRequest(){return this.request=void 0,this}addBreadcrumb(e){return typeof e.timestamp>"u"&&(e.timestamp=new Date().toISOString()),this.breadcrumbs.push(e),this}setExtra(e,n){return this.extra[e]=n,this}removeExtra(e){return delete this.extra[e],this}setContext(e,n){return typeof n.type>"u"&&(n.type=e),this.context[e]=n,this}removeContext(e){return delete this.context[e],this}setTags(e){return this.tags=g(g({},this.tags),e),this}setTag(e,n){return this.tags[e]=n,this}removeTag(e){return delete this.tags[e],this}setUser(e){return this.user=e,this}removeUser(){return this.user=void 0,this}toBody(){let e=[],n=this;for(;n;)e.push(n),n=n.parent;return e.reverse().reduce((r,i)=>{var a;return r.breadcrumbs=[...(a=r.breadcrumbs)!=null?a:[],...i.breadcrumbs],r.extra=g(g({},r.extra),i.extra),r.contexts=g(g({},r.contexts),i.context),r.tags=g(g({},r.tags),i.tags),i.user&&(r.user=i.user),i.request&&(r.request=i.request),r},{breadcrumbs:[],extra:{},contexts:{},tags:{},request:void 0,user:void 0})}clear(){this.breadcrumbs=[],this.context={},this.tags={},this.user=void 0}},be=/^\s*at (?:(.*?) ?\()?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,we=/^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension).*?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js))(?::(\d+))?(?::(\d+))?\s*$/i,Ee=/^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i,Ce=/^(?:(\w+):)\/\/(?:(\w+)(?::(\w+))?@)([\w.-]+)(?::(\d+))?\/(.+)/,S="?",z="An unknown error occurred",Re="0.0.4";function _e(t){for(let e=0;e<t.length;e++)t[e]=Math.floor(Math.random()*256);return t}function p(t){return(t+256).toString(16).substring(1)}function Oe(){let t=_e(new Array(16));return t[6]=t[6]&15|64,t[8]=t[8]&63|128,p(t[0])+p(t[1])+p(t[2])+p(t[3])+"-"+p(t[4])+p(t[5])+"-"+p(t[6])+p(t[7])+"-"+p(t[8])+p(t[9])+"-"+p(t[10])+p(t[11])+p(t[12])+p(t[13])+p(t[14])+p(t[15])}var Pe=[[be,"chrome"],[Ee,"winjs"],[we,"gecko"]];function Se(t){var e,n,r,i;if(!t.stack)return null;let a=[],o=(r=(n=(e=t.stack).split)==null?void 0:n.call(e,`
`))!=null?r:[];for(let h=0;h<o.length;++h){let s=null,c=null,u=null;for(let[y,v]of Pe)if(c=y.exec(o[h]),c){u=v;break}if(!(!c||!u)){if(u==="chrome")s={filename:(i=c[2])!=null&&i.startsWith("address at ")?c[2].substring(11):c[2],function:c[1]||S,lineno:c[3]?+c[3]:null,colno:c[4]?+c[4]:null};else if(u==="winjs")s={filename:c[2],function:c[1]||S,lineno:+c[3],colno:c[4]?+c[4]:null};else if(u==="gecko")h===0&&!c[5]&&t.columnNumber!==void 0&&a.length>0&&(a[0].column=t.columnNumber+1),s={filename:c[3],function:c[1]||S,lineno:c[4]?+c[4]:null,colno:c[5]?+c[5]:null};else continue;!s.function&&s.lineno&&(s.function=S),a.push(s)}}return a.length?a.reverse():null}function Ie(t){let e=Se(t);return{type:t.name,value:t.message,stacktrace:{frames:e!=null?e:[]}}}function ke(t){let e=Ce.exec(t),n=e?e.slice(1):[];if(n.length!==6)throw new Error("Invalid DSN");let r=n[5].split("/"),i=r.slice(0,-1).join("/");return n[0]+"://"+n[3]+(n[4]?":"+n[4]:"")+(i?"/"+i:"")+"/api/"+r.pop()+"/envelope/?sentry_version=7&sentry_key="+n[1]+(n[2]?"&sentry_secret="+n[2]:"")}function je(t,e,n){var r,i;let a=g({event_id:Oe().replaceAll("-",""),platform:"javascript",sdk:{name:"@hcaptcha/sentry",version:Re},environment:e,release:n,timestamp:Date.now()/1e3},t.scope.toBody());if(t.type==="exception"){a.message=(i=(r=t.error)==null?void 0:r.message)!=null?i:"Unknown error",a.fingerprint=[a.message];let o=[],h=t.error;for(let s=0;s<5&&h&&(o.push(Ie(h)),!(!h.cause||!(h.cause instanceof Error)));s++)h=h.cause;a.exception={values:o.reverse()}}return t.type==="message"&&(a.message=t.message,a.level=t.level),a}function Ae(t){if(t instanceof Error)return t;if(typeof t=="string")return new Error(t);if(typeof t=="object"&&t!==null&&!Array.isArray(t)){let n=t,{message:r}=n,i=de(n,["message"]),a=new Error(typeof r=="string"?r:z);return Object.assign(a,i)}let e=new Error(z);return Object.assign(e,{cause:t})}function qe(t,e,n){return C(this,null,function*(){var r,i;try{if(typeof fetch<"u"&&typeof AbortSignal<"u"){let a;if(n){let s=new AbortController;a=s.signal,setTimeout(()=>s.abort(),n)}let o=yield fetch(t,G(g({},e),{signal:a})),h=yield o.text();return{status:o.status,body:h}}return yield new Promise((a,o)=>{var h,s;let c=new XMLHttpRequest;if(c.open((h=e==null?void 0:e.method)!=null?h:"GET",t),c.onload=()=>a({status:c.status,body:c.responseText}),c.onerror=()=>o(new Error("XHR Network Error")),e==null?void 0:e.headers)for(let[u,y]of Object.entries(e.headers))c.setRequestHeader(u,y);if(n){let u=setTimeout(()=>{c.abort(),o(new Error("Request timed out"))},n);c.onloadend=()=>{clearTimeout(u)}}c.send((s=e==null?void 0:e.body)==null?void 0:s.toString())})}catch(a){return{status:0,body:(i=(r=a==null?void 0:a.toString)==null?void 0:r.call(a))!=null?i:"Unknown error"}}})}var m,L=(m=class{constructor(t){l(this,"apiURL"),l(this,"dsn"),l(this,"environment"),l(this,"release"),l(this,"sampleRate"),l(this,"debug"),l(this,"_scope"),l(this,"shouldBuffer",!1),l(this,"bufferlimit",20),l(this,"buffer",[]);var e,n,r,i,a;this.environment=t.environment,this.release=t.release,this.sampleRate=(e=t.sampleRate)!=null?e:1,this.debug=(n=t.debug)!=null?n:!1,this._scope=(r=t.scope)!=null?r:new xe,this.apiURL=ke(t.dsn),this.dsn=t.dsn,this.shouldBuffer=(i=t.buffer)!=null?i:!1,this.bufferlimit=(a=t.bufferLimit)!=null?a:20}static init(t){m._instance||(m._instance=new m(t))}static get instance(){if(!m._instance)throw new Error("Sentry has not been initialized");return m._instance}log(...t){this.debug&&console.log(...t)}get scope(){return this._scope}static get scope(){return m.instance.scope}withScope(t){let e=this._scope.child();t(e)}static withScope(t){m.instance.withScope(t)}captureException(t,e){this.captureEvent({type:"exception",level:"error",error:Ae(t),scope:e!=null?e:this._scope})}static captureException(t,e){m.instance.captureException(t,e)}captureMessage(t,e="info",n){this.captureEvent({type:"message",level:e,message:t,scope:n!=null?n:this._scope})}static captureMessage(t,e="info",n){m.instance.captureMessage(t,e,n)}captureEvent(t){if(Math.random()>=this.sampleRate){this.log("Dropped event due to sample rate");return}if(this.shouldBuffer){if(this.buffer.length>=this.bufferlimit)return;this.buffer.push(t)}else this.sendEvent(t)}sendEvent(t,e=5e3){return C(this,null,function*(){try{this.log("Sending sentry event",t);let n=je(t,this.environment,this.release),r={event_id:n.event_id,dsn:this.dsn},i={type:"event"},a=JSON.stringify(r)+`
`+JSON.stringify(i)+`
`+JSON.stringify(n),o=yield qe(this.apiURL,{method:"POST",headers:{"Content-Type":"application/x-sentry-envelope"},body:a},e);this.log("Sentry response",o.status),o.status!==200&&(console.log(o.body),console.error("Failed to send event to Sentry",o))}catch(n){console.error("Failed to send event",n)}})}flush(t=5e3){return C(this,null,function*(){try{this.log("Flushing sentry events",this.buffer.length);let e=this.buffer.splice(0,this.buffer.length).map(n=>this.sendEvent(n,t));yield Promise.all(e),this.log("Flushed all events")}catch(e){console.error("Failed to flush events",e)}})}static flush(t=5e3){return m.instance.flush(t)}static reset(){m._instance=void 0}},l(m,"_instance"),m),Le="https://d233059272824702afc8c43834c4912d@sentry.hcaptcha.com/6",Me="2.3.0",Te="production";function Ue(t=!0){if(!t)return V();L.init({dsn:Le,release:Me,environment:Te});let e=L.scope;return me(e),V(e)}function V(t=null){return{addBreadcrumb:e=>{t&&t.addBreadcrumb(e)},captureRequest:e=>{t&&t.setRequest(e)},captureException:e=>{t&&L.captureException(e,t)}}}function He({scriptLocation:t,query:e,loadAsync:n=!0,crossOrigin:r="anonymous",apihost:i="https://js.hcaptcha.com",cleanup:a=!1,secureApi:o=!1,scriptSource:h=""}={},s){let c=Q(t),u=X(c);return new Promise((y,v)=>{let d=u.document.createElement("script");d.id=pe,h?d.src=`${h}?onload=${k}`:o?d.src=`${i}/1/secure-api.js?onload=${k}`:d.src=`${i}/1/api.js?onload=${k}`,d.crossOrigin=r,d.async=n;let w=(x,E)=>{try{!o&&a&&c.removeChild(d),E(x)}catch(P){v(P)}};d.onload=x=>w(x,y),d.onerror=x=>{s&&s(d.src),w(x,v)},d.src+=e!==""?`&${e}`:"",c.appendChild(d)})}var I=[];function Be(t={cleanup:!1},e){try{e.addBreadcrumb({category:b,message:"hCaptcha loader params",data:t});let n=Q(t.scriptLocation),r=X(n),i=I.find(({scope:o})=>o===r.window);if(i)return e.addBreadcrumb({category:b,message:"hCaptcha already loaded"}),i.promise;let a=new Promise((o,h)=>C(this,null,function*(){try{r.window[k]=()=>{e.addBreadcrumb({category:b,message:"hCaptcha script called onload function"}),o(r.window.hcaptcha)};let s=fe({custom:t.custom,render:t.render,sentry:t.sentry,assethost:t.assethost,imghost:t.imghost,reportapi:t.reportapi,endpoint:t.endpoint,host:t.host,recaptchacompat:t.recaptchacompat,hl:t.hl,uj:t.uj});yield He(g({query:s},t),c=>{e.captureRequest({url:c,method:"GET"})}),e.addBreadcrumb({category:b,message:"hCaptcha loaded",data:i})}catch(s){e.addBreadcrumb({category:b,message:"hCaptcha failed to load"});let c=I.findIndex(u=>u.scope===r.window);c!==-1&&I.splice(c,1),h(new Error(W))}}));return I.push({promise:a,scope:r.window}),a}catch(n){return e.captureException(n),Promise.reject(new Error(W))}}function Z(t,e,n=0){return C(this,null,function*(){var r,i;let a=(r=t.maxRetries)!=null?r:2,o=(i=t.retryDelay)!=null?i:1e3,h=n<a?"Retry loading hCaptcha Api":"Exceeded maximum retries";try{return yield Be(t,e)}catch(s){return e.addBreadcrumb({category:b,message:h}),n>=a?(e.captureException(s),Promise.reject(s)):(e.addBreadcrumb({category:b,message:`Waiting ${o}ms before retry attempt ${n+1}`}),yield ye(o),n+=1,Z(t,e,n))}})}function ee(){return C(this,arguments,function*(t={}){let e=Ue(t.sentry);return yield Z(t,e)})}function M(t){let e=t&&t.ownerDocument||document,n=e.defaultView||e.parentWindow||window;return{document:e,window:n}}function T(t){return t||document.head}var O=class extends react__WEBPACK_IMPORTED_MODULE_0__.Component{constructor(e){super(e),this._hcaptcha=void 0,this.renderCaptcha=this.renderCaptcha.bind(this),this.resetCaptcha=this.resetCaptcha.bind(this),this.removeCaptcha=this.removeCaptcha.bind(this),this.isReady=this.isReady.bind(this),this._onReady=null,this.loadCaptcha=this.loadCaptcha.bind(this),this.handleOnLoad=this.handleOnLoad.bind(this),this.handleSubmit=this.handleSubmit.bind(this),this.handleExpire=this.handleExpire.bind(this),this.handleError=this.handleError.bind(this),this.handleOpen=this.handleOpen.bind(this),this.handleClose=this.handleClose.bind(this),this.handleChallengeExpired=this.handleChallengeExpired.bind(this),this.ref=react__WEBPACK_IMPORTED_MODULE_0__.createRef(),this.apiScriptRequested=!1,this.sentryHub=null,this.captchaId="",this._pendingExecute=null,this.state={isApiReady:!1,isRemoved:!1,elementId:e.id}}componentDidMount(){let e=T(this.props.scriptLocation),n=M(e);if(this._hcaptcha=n.window.hcaptcha||void 0,typeof this._hcaptcha!="undefined"){this.setState({isApiReady:!0},()=>{this.renderCaptcha()});return}this.loadCaptcha()}componentWillUnmount(){let e=this._hcaptcha,n=this.captchaId;if(this._cancelPendingExecute("react-component-unmounted"),!!this.isReady())try{e.reset(n),e.remove(n)}catch(r){}finally{this.captchaId="",this._onReady=null}}shouldComponentUpdate(e,n){return!(this.state.isApiReady!==n.isApiReady||this.state.isRemoved!==n.isRemoved)}componentDidUpdate(e){["sitekey","size","theme","tabindex","languageOverride","endpoint"].every(i=>e[i]===this.props[i])||this.removeCaptcha(()=>{this.renderCaptcha()})}loadCaptcha(){if(this.apiScriptRequested)return;let{apihost:e,assethost:n,endpoint:r,host:i,imghost:a,languageOverride:o,reCaptchaCompat:h,reportapi:s,sentry:c,custom:u,loadAsync:y,scriptLocation:v,scriptSource:d,secureApi:w,cleanup:x=!0,userJourneys:E}=this.props;ee({render:"explicit",apihost:e,assethost:n,endpoint:r,hl:o,host:i,imghost:a,recaptchacompat:h===!1?"off":null,reportapi:s,sentry:c,custom:u,loadAsync:y,scriptLocation:v,scriptSource:d,secureApi:w,cleanup:x,uj:E!==void 0?E:!1}).then(this.handleOnLoad,()=>{try{this.handleError("script-error")}catch(H){this.handleError("script-load-error-other")}}),this.apiScriptRequested=!0}renderCaptcha(e){let{onReady:n}=this.props,{isApiReady:r}=this.state,i=this.captchaId;if(!r||i)return;let a=Object.assign({"open-callback":this.handleOpen,"close-callback":this.handleClose,"error-callback":this.handleError,"chalexpired-callback":this.handleChallengeExpired,"expired-callback":this.handleExpire,callback:this.handleSubmit},this.props,{hl:this.props.hl||this.props.languageOverride,languageOverride:void 0}),h=this._hcaptcha.render(this.ref.current,a);this.captchaId=h,this.setState({isRemoved:!1},()=>{e&&e(),n&&n(),this._onReady&&this._onReady(h)})}resetCaptcha(){let e=this._hcaptcha,n=this.captchaId;this.isReady()&&(e.reset(n),this._cancelPendingExecute("hcaptcha-reset"))}removeCaptcha(e){let n=this._hcaptcha,r=this.captchaId;this._cancelPendingExecute("hcaptcha-removed"),this.isReady()&&this.setState({isRemoved:!0},()=>{this.captchaId="",n.remove(r),e&&e()})}handleOnLoad(){let e=T(this.props.scriptLocation),n=M(e);this._hcaptcha=n.window.hcaptcha,(0,react_dom__WEBPACK_IMPORTED_MODULE_1__.flushSync)(()=>{this.setState({isApiReady:!0})}),this.renderCaptcha(()=>{let{onLoad:r}=this.props;r&&r()})}handleSubmit(e){let{onVerify:n}=this.props,{isRemoved:r}=this.state,i=this._hcaptcha,a=this.captchaId;if(typeof i=="undefined"||r)return;let o=i.getResponse(a),h=i.getRespKey(a);n&&n(o,h)}handleExpire(){let{onExpire:e}=this.props,n=this._hcaptcha,r=this.captchaId;this.isReady()&&(n.reset(r),e&&e())}handleError(e){let{onError:n}=this.props,r=this._hcaptcha,i=this.captchaId;this.isReady()&&r.reset(i),n&&n(e)}isReady(){let{isApiReady:e,isRemoved:n}=this.state;return e&&!n}_cancelPendingExecute(e){if(!this._pendingExecute)return;let n=this._pendingExecute;this._pendingExecute=null;let r=new Error(e);n.reject(r)}handleOpen(){!this.isReady()||!this.props.onOpen||this.props.onOpen()}handleClose(){!this.isReady()||!this.props.onClose||this.props.onClose()}handleChallengeExpired(){!this.isReady()||!this.props.onChalExpired||this.props.onChalExpired()}execute(e=null){e=typeof e=="object"?e:null;try{let n=this._hcaptcha,r=this.captchaId;if(e&&e.async&&this._pendingExecute&&this._cancelPendingExecute("hcaptcha-execute-replaced"),!this.isReady())return e&&e.async?new Promise((a,o)=>{this._pendingExecute={resolve:a,reject:o},this._onReady=h=>{if(this._pendingExecute)try{let s=n.execute(h,e);s&&typeof s.then=="function"?s.then(c=>{this._pendingExecute=null,a(c)}).catch(c=>{this._pendingExecute=null,o(c)}):(this._pendingExecute=null,o(new Error("hcaptcha-execute-no-promise")))}catch(s){this._pendingExecute=null,o(s)}}}):(this._onReady=a=>{n.execute(a,e)},null);let i=n.execute(r,e);return e&&e.async&&i&&typeof i.then=="function"?new Promise((a,o)=>{this._pendingExecute={resolve:a,reject:o},i.then(h=>{this._pendingExecute=null,a(h)}).catch(h=>{this._pendingExecute=null,o(h)})}):i}catch(n){return e&&e.async?Promise.reject(n):null}}close(){let e=this._hcaptcha,n=this.captchaId;if(this._cancelPendingExecute("hcaptcha-closed"),!!this.isReady())return e.close(n)}setData(e){let n=this._hcaptcha,r=this.captchaId;this.isReady()&&(e&&typeof e!="object"&&(e=null),n.setData(r,e))}getResponse(){return this._hcaptcha.getResponse(this.captchaId)}getRespKey(){return this._hcaptcha.getRespKey(this.captchaId)}render(){let{elementId:e}=this.state;return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{ref:this.ref,id:e})}};var A=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)();var te=()=>(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(A);function re({sitekey:t=null,size:e="normal",theme:n="light",rqdata:r=null,languageOverride:i=null,onVerify:a,onError:o,children:h}){let s=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),[c,u]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!1),[y,v]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),[d,w]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),x=()=>{u(!0)},E=f=>{w(f),o&&o(f)},P=()=>{v(null)},H=f=>{v(f),a&&a(f)},ie=(...yt)=>N(this,[...yt],function*(f={}){try{if(!c)throw new Error("hCaptcha not ready");y&&B();let{response:_}=yield s.current.execute(F({async:!0},f.rqdata?{rqdata:f.rqdata}:{}));return v(_),_}catch(_){w(_),o&&o(_)}}),B=()=>{var f;(f=s==null?void 0:s.current)==null||f.resetCaptcha()};return (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{var f;r&&((f=s==null?void 0:s.current)==null||f.setData(r))},[r]),react__WEBPACK_IMPORTED_MODULE_0__.createElement(A.Provider,{value:{sitekey:t,error:d,token:y,ready:c,executeInstance:ie,resetInstance:B}},h,react__WEBPACK_IMPORTED_MODULE_0__.createElement(se,{sitekey:t,size:e,theme:n,languageOverride:i,onReady:x,onVerify:H,onExpire:P,onError:E,ref:s}))}var se=O;


/***/ },

/***/ "./src/components/menu-bar/lazy-menu-bar.jsx"
/*!***************************************************!*\
  !*** ./src/components/menu-bar/lazy-menu-bar.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! redux */ "./node_modules/redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _button_button_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../coming-soon/coming-soon.jsx */ "./src/components/coming-soon/coming-soon.jsx");
/* harmony import */ var _divider_divider_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../divider/divider.jsx */ "./src/components/divider/divider.jsx");
/* harmony import */ var _menu_menu_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../menu/menu.jsx */ "./src/components/menu/menu.jsx");
/* harmony import */ var _containers_menu_bar_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../containers/menu-bar-hoc.jsx */ "./src/containers/menu-bar-hoc.jsx");
/* harmony import */ var _containers_tw_theme_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../containers/tw-theme-manager-hoc.jsx */ "./src/containers/tw-theme-manager-hoc.jsx");
/* harmony import */ var _lazy_settings_menu_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./lazy-settings-menu.jsx */ "./src/components/menu-bar/lazy-settings-menu.jsx");
/* harmony import */ var _containers_account_nav_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../containers/account-nav.jsx */ "./src/containers/account-nav.jsx");
/* harmony import */ var _tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./tw-news.jsx */ "./src/components/menu-bar/tw-news.jsx");
/* harmony import */ var _components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../components/dash-new-year-mode/new-year-mode.jsx */ "./src/components/dash-new-year-mode/new-year-mode.jsx");
/* harmony import */ var _reducers_dash__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../reducers/dash */ "./src/reducers/dash.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _reducers_menus__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../reducers/menus */ "./src/reducers/menus.js");
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _icon_messages_png__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./icon--messages.png */ "./src/components/menu-bar/icon--messages.png");
/* harmony import */ var _icon_messages_png__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(_icon_messages_png__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var _icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./icon--mystuff.png */ "./src/components/menu-bar/icon--mystuff.png");
/* harmony import */ var _icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(_icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var _dash_png__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./dash.png */ "./src/components/menu-bar/dash.png");
/* harmony import */ var _dash_png__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(_dash_png__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var _dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./dash-new-year.svg */ "./src/components/menu-bar/dash-new-year.svg");
/* harmony import */ var _dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(_dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _dash_zippr_collab_logo_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./dash-zippr-collab-logo.svg */ "./src/components/menu-bar/dash-zippr-collab-logo.svg");
/* harmony import */ var _icon_search_png__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./icon--search.png */ "./src/components/menu-bar/icon--search.png");
/* harmony import */ var _icon_search_png__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(_icon_search_png__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var _lib_isScratchDesktop_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../lib/isScratchDesktop.js */ "./src/lib/isScratchDesktop.js");
/* harmony import */ var _lib_brand_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../lib/brand.js */ "./src/lib/brand.js");


























// eslint-disable-next-line no-unused-vars




const MenuBarItemTooltip = _ref => {
  let children = _ref.children,
    className = _ref.className,
    enable = _ref.enable,
    id = _ref.id,
    _ref$place = _ref.place,
    place = _ref$place === void 0 ? 'bottom' : _ref$place;
  if (enable) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, children);
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__.ComingSoonTooltip, {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoon, className),
    place: place,
    tooltipClassName: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoonTooltip,
    tooltipId: id
  }, children);
};
MenuBarItemTooltip.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  enable: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  place: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOf(['top', 'bottom', 'left', 'right'])
};
const MenuItemTooltip = _ref2 => {
  let id = _ref2.id,
    isRtl = _ref2.isRtl,
    children = _ref2.children,
    className = _ref2.className;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__.ComingSoonTooltip, {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoon, className),
    isRtl: isRtl,
    place: isRtl ? 'left' : 'right',
    tooltipClassName: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoonTooltip,
    tooltipId: id
  }, children);
};
MenuItemTooltip.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool)
};
const searchMessages = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.defineMessages)({
  searchPlaceholder: {
    "id": "dash.menuBar.searchPlaceholder",
    "defaultMessage": "Search"
  }
});

// Unlike <MenuItem href="">, this uses an actual <a>
const MenuItemLink = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
  href: props.href,
  rel: "noreferrer",
  target: "_blank",
  className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuItemLink
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_menu_menu_jsx__WEBPACK_IMPORTED_MODULE_11__.MenuItem, null, props.children));
MenuItemLink.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node).isRequired,
  href: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired
};
class LazyMenuBar extends react__WEBPACK_IMPORTED_MODULE_6__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default()(this, ['handleClickLogOut']);
  }
  async handleClickLogOut() {
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_19__.requestDashApi)('/auth/logout', {
        credentials: 'include'
      });
      const data = await response.json();
      // eslint-disable-next-line no-alert
      if (!data.ok) return alert('Sign out failed');
      this.props.setSession({});
      window.location.reload();
    } catch (error) {
      console.warn((error === null || error === void 0 ? void 0 : error.message) || error);
      // eslint-disable-next-line no-alert
      alert('Sign out failed');
    }
  }
  handleSearchSubmit(e) {
    var _e$currentTarget$quer, _e$currentTarget$quer2;
    e.preventDefault();
    const query = (_e$currentTarget$quer = e.currentTarget.querySelector('input')) === null || _e$currentTarget$quer === void 0 ? void 0 : (_e$currentTarget$quer2 = _e$currentTarget$quer.value) === null || _e$currentTarget$quer2 === void 0 ? void 0 : _e$currentTarget$quer2.trim();
    if (!query) return;
    const encodedQuery = encodeURIComponent(query);
    window.open("search?q=".concat(encodedQuery), '_blank');
  }
  render() {
    var _this$props$session, _this$props$session2, _this$props$session3;
    const searchPlaceholder = this.props.intl.formatMessage(searchMessages.searchPlaceholder);
    const searchValue = new URLSearchParams(window.location.search).get('q');
    const menuBar = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(this.props.className, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBar, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.centered)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsMenu
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsGroup
    }, (this.props.canChangeTheme || this.props.canChangeLanguage) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_lazy_settings_menu_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsGroup,
      canChangeLanguage: this.props.canChangeLanguage,
      canChangeTheme: this.props.canChangeTheme,
      isRtl: this.props.isRtl,
      onClickDesktopSettings: this.props.onClickDesktopSettings && this.handleClickDesktopSettings
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onOpenCustomSettings: this.props.onClickAddonSettings && this.props.onClickAddonSettings.bind(null, 'editor-theme3'),
      onRequestClose: this.props.onRequestCloseSettings,
      onRequestOpen: this.props.onClickSettings,
      settingsMenuOpen: this.props.settingsMenuOpen
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mainMenu
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "/",
      rel: "noreferrer",
      target: "_blank"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.dashLogo,
      src: (0,_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_17__.isNewYearMode)() ? (_dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25___default()) : (_dash_png__WEBPACK_IMPORTED_MODULE_24___default()),
      draggable: false
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.divider
    }), !(0,_lib_isScratchDesktop_js__WEBPACK_IMPORTED_MODULE_28__["default"])() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.editorButton)
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open('./editor', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Editor",
      id: "dash.editor"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("form", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearch,
      onSubmit: this.handleSearchSubmit
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("input", {
      type: "search",
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchInput,
      placeholder: searchPlaceholder,
      "aria-label": searchPlaceholder,
      defaultValue: searchValue
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("button", {
      type: "submit",
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchButton,
      "aria-label": searchPlaceholder
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchIcon,
      src: (_icon_search_png__WEBPACK_IMPORTED_MODULE_27___default()),
      alt: ""
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.accountInfoGroup
    }, this.props.sessionExists && (_this$props$session = this.props.session) !== null && _this$props$session !== void 0 && _this$props$session.username ?
    /*#__PURE__*/
    // User is logged in
    react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "messages"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesButton)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("span", {
      className: ((_this$props$session2 = this.props.session) === null || _this$props$session2 === void 0 ? void 0 : _this$props$session2.profile.unreadMessages) > 0 ? _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesCountVisible : _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesCount
    }, (_this$props$session3 = this.props.session) === null || _this$props$session3 === void 0 ? void 0 : _this$props$session3.profile.unreadMessages), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesIcon,
      src: (_icon_messages_png__WEBPACK_IMPORTED_MODULE_22___default())
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "mystuff"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mystuffButton)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mystuffIcon,
      src: (_icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23___default())
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_containers_account_nav_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, {
        [_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.active]: this.props.accountMenuOpen
      }),
      isOpen: this.props.accountMenuOpen,
      isRtl: this.props.isRtl,
      menuBarMenuClassName: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarMenu),
      onClick: this.props.onClickAccount,
      onClose: this.props.onRequestCloseAccount,
      onLogOut: this.handleClickLogOut
    })) :
    /*#__PURE__*/
    // User not logged in
    react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable),
      key: "join"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onMouseUp: () => window.open('./register', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Join Dash",
      id: "dash.menuBar.joinDash"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable),
      key: "login"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onMouseUp: () => window.open('./login', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Sign in",
      id: "dash.menuBar.signIn"
    })))));
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      dir: this.props.isRtl ? 'rtl' : 'ltr'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, menuBar, window.location.href.startsWith('https://dashblocks.org/scratch-gui') && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news2",
      id: "dev-version"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news3",
      id: "new-year"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news4",
      id: "support"
    })));
  }
}
LazyMenuBar.propTypes = {
  accountMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  canChangeLanguage: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  canChangeTheme: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  onClickAccount: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickAddonSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickDesktopSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRequestCloseAccount: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRequestCloseSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  session: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object),
  sessionExists: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  settingsMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  setSession: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func)
};
LazyMenuBar.defaultProps = {
  canChangeLanguage: true,
  canChangeTheme: true
};
const mapStateToProps = state => {
  const session = state.scratchGui.dash.session;
  return {
    accountMenuOpen: (0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.accountMenuOpen)(state),
    currentLocale: state.locales.locale,
    isRtl: state.locales.isRtl,
    locale: state.locales.locale,
    sessionExists: typeof session === 'object' && session !== null,
    settingsMenuOpen: (0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.settingsMenuOpen)(state),
    session: session || null,
    vm: state.scratchGui.vm
  };
};
const mapDispatchToProps = dispatch => ({
  onClickAccount: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.openAccountMenu)()),
  onRequestCloseAccount: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.closeAccountMenu)()),
  onClickSettings: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.openSettingsMenu)()),
  onRequestCloseSettings: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.closeSettingsMenu)()),
  setSession: session => dispatch((0,_reducers_dash__WEBPACK_IMPORTED_MODULE_18__.setSession)(session))
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,redux__WEBPACK_IMPORTED_MODULE_2__.compose)(react_intl__WEBPACK_IMPORTED_MODULE_3__.injectIntl, _containers_menu_bar_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], _containers_tw_theme_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], (0,react_redux__WEBPACK_IMPORTED_MODULE_1__.connect)(mapStateToProps, mapDispatchToProps))(LazyMenuBar));

/***/ },

/***/ "./src/components/menu-bar/lazy-settings-menu.jsx"
/*!********************************************************!*\
  !*** ./src/components/menu-bar/lazy-settings-menu.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _language_menu_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./language-menu.jsx */ "./src/components/menu-bar/language-menu.jsx");
/* harmony import */ var _menu_bar_menu_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./menu-bar-menu.jsx */ "./src/components/menu-bar/menu-bar-menu.jsx");
/* harmony import */ var _menu_menu_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../menu/menu.jsx */ "./src/components/menu/menu.jsx");
/* harmony import */ var _tw_menu_label_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./tw-menu-label.jsx */ "./src/components/menu-bar/tw-menu-label.jsx");
/* harmony import */ var _tw_theme_accent_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./tw-theme-accent.jsx */ "./src/components/menu-bar/tw-theme-accent.jsx");
/* harmony import */ var _tw_theme_gui_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./tw-theme-gui.jsx */ "./src/components/menu-bar/tw-theme-gui.jsx");
/* harmony import */ var _dash_theme_font_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./dash-theme-font.jsx */ "./src/components/menu-bar/dash-theme-font.jsx");
/* harmony import */ var _tw_desktop_settings_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./tw-desktop-settings.jsx */ "./src/components/menu-bar/tw-desktop-settings.jsx");
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _settings_menu_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./settings-menu.css */ "./src/components/menu-bar/settings-menu.css");
/* harmony import */ var _dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./dropdown-caret.svg */ "./src/components/menu-bar/dropdown-caret.svg");
/* harmony import */ var _dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(_dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var _icon_settings_svg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./icon--settings.svg */ "./src/components/menu-bar/icon--settings.svg");
/* harmony import */ var _icon_settings_svg__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_icon_settings_svg__WEBPACK_IMPORTED_MODULE_14__);















const LazySettingsMenu = _ref => {
  let canChangeLanguage = _ref.canChangeLanguage,
    canChangeTheme = _ref.canChangeTheme,
    isRtl = _ref.isRtl,
    onClickDesktopSettings = _ref.onClickDesktopSettings,
    onRequestClose = _ref.onRequestClose,
    onRequestOpen = _ref.onRequestOpen,
    settingsMenuOpen = _ref.settingsMenuOpen;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_menu_label_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    open: settingsMenuOpen,
    onOpen: onRequestOpen,
    onClose: onRequestClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: (_icon_settings_svg__WEBPACK_IMPORTED_MODULE_14___default()),
    draggable: false,
    width: 20,
    height: 20
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _settings_menu_css__WEBPACK_IMPORTED_MODULE_12__.dropdownLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Settings",
    id: "gui.menuBar.settings"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: (_dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13___default()),
    draggable: false,
    width: 8,
    height: 5
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_menu_bar_menu_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_11__.menuBarMenu,
    open: settingsMenuOpen,
    place: isRtl ? 'left' : 'right'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_menu_menu_jsx__WEBPACK_IMPORTED_MODULE_5__.MenuSection, null, canChangeLanguage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_language_menu_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    onRequestCloseSettings: onRequestClose
  }), canChangeTheme && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_theme_gui_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_theme_accent_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dash_theme_font_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], null)), onClickDesktopSettings && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_desktop_settings_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
    onClick: onClickDesktopSettings
  }))));
};
LazySettingsMenu.propTypes = {
  canChangeLanguage: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  canChangeTheme: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  onClickDesktopSettings: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  onRequestOpen: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  settingsMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LazySettingsMenu);

/***/ },

/***/ "./src/playground/register/register.jsx"
/*!**********************************************!*\
  !*** ./src/playground/register/register.jsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _hcaptcha_react_hcaptcha__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @hcaptcha/react-hcaptcha */ "./node_modules/@hcaptcha/react-hcaptcha/lib/dist/esm/index.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _app_target__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../app-target */ "./src/playground/app-target.js");
/* harmony import */ var _components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/menu-bar/lazy-menu-bar.jsx */ "./src/components/menu-bar/lazy-menu-bar.jsx");
/* harmony import */ var _components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/forms/input.jsx */ "./src/components/forms/input.jsx");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../render-interface.jsx */ "./src/playground/render-interface.jsx");
/* harmony import */ var _register_css__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./register.css */ "./src/playground/register/register.css");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../lib/themes/guiHelpers */ "./src/lib/themes/guiHelpers.js");
/* harmony import */ var _lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../lib/themes/themePersistance */ "./src/lib/themes/themePersistance.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

















const theme = (0,_lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_17__.detectTheme)();
(0,_lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_16__.applyGuiColors)(theme);
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.defineMessages)({
  title: {
    "id": "dash.register.title",
    "defaultMessage": "Join"
  },
  failedToSignUp: {
    "id": "dash.register.failedToSignUp",
    "defaultMessage": "Failed to create account, try again later"
  },
  passwordsDontMatch: {
    "id": "dash.account.passwordsDontMatch",
    "defaultMessage": "Passwords don't match"
  }
});
class Register extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_2___default()(this, ['handleSubmit', 'handleChange']);
    this.state = {
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      verificationCode: '',
      captchaToken: '',
      requiresVerification: false,
      waiting: true,
      error: null
    };
    this.captchaRef = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createRef();
  }
  componentDidMount() {
    document.title = "".concat(this.props.intl.formatMessage(messages.title), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_14__.APP_NAME);
    if (this.props.session && this.props.session.username) {
      window.location.href = '/';
    }
  }
  handleChange(e) {
    this.setState({
      [e.target.name]: e.target.value
    });
  }
  async handleSubmit(e) {
    e.preventDefault();
    this.setState({
      waiting: true,
      error: null
    });
    const _this$state = this.state,
      email = _this$state.email,
      username = _this$state.username,
      password = _this$state.password,
      confirmPassword = _this$state.confirmPassword,
      verificationCode = _this$state.verificationCode,
      captchaToken = _this$state.captchaToken;
    try {
      // Maybe better to do this on backend ¯\_(ツ)_/¯
      if (password !== confirmPassword) {
        throw new Error(this.props.intl.formatMessage(messages.passwordsDontMatch));
      }
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_15__.requestDashApi)('/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(_objectSpread(_objectSpread({
          email,
          username,
          password
        }, verificationCode ? {
          verificationCode
        } : {}), captchaToken ? {
          captchaToken
        } : {})),
        credentials: 'include'
      });
      if (response.status === 201) {
        this.setState({
          requiresVerification: true
        });
        return;
      }
      const result = await response.json();
      if (!result.ok) {
        throw new Error(result.error || this.props.intl.formatMessage(messages.failedToSignUp));
      }
      window.location.href = '/login';
    } catch (error) {
      this.setState({
        error: error.message
      });
      this.captchaRef.current.resetCaptcha();
    } finally {
      this.setState({
        waiting: false
      });
    }
  }
  render() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.container,
      dir: this.props.isRtl ? 'rtl' : 'ltr'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.registerWrapper
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.section
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Join Dash",
      id: "dash.register.joinDash"
    })), this.state.requiresVerification ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("form", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.register,
      onSubmit: this.handleSubmit
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      htmlFor: "verificationCode"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Verification Code",
      id: "dash.register.verificationCode"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Please enter the verification code sent to {email}",
      id: "dash.register.verificationCode.instructions",
      values: {
        email: this.state.email
      }
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      required: true,
      name: "verificationCode",
      type: "text",
      value: this.state.verificationCode,
      onChange: this.handleChange
    })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("form", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.register,
      onSubmit: this.handleSubmit
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      htmlFor: "email"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Email",
      id: "dash.register.email"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      required: true,
      name: "email",
      type: "email",
      value: this.state.email,
      onChange: this.handleChange
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      htmlFor: "username"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Create Username",
      id: "dash.register.username"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      required: true,
      name: "username",
      type: "text",
      minLength: 3,
      maxLength: 20,
      value: this.state.username,
      onChange: this.handleChange
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      htmlFor: "password"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Create Password",
      id: "general.password"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      required: true,
      name: "password",
      type: "password",
      minLength: 8,
      maxLength: 100,
      value: this.state.password,
      onChange: this.handleChange
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("label", {
      htmlFor: "confirmPassword"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Confirm Password",
      id: "dash.account.confirmPassword"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
      required: true,
      name: "confirmPassword",
      type: "password",
      minLength: 8,
      maxLength: 100,
      value: this.state.confirmPassword,
      onChange: this.handleChange
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_hcaptcha_react_hcaptcha__WEBPACK_IMPORTED_MODULE_5__["default"], {
      ref: this.captchaRef,
      sitekey: "71b6ee4a-c34c-4340-9a52-9e5a648e1348"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onVerify: token => this.setState({
        waiting: false,
        captchaToken: token
      })
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage
    // eslint-disable-next-line max-len
    , {
      defaultMessage: "By using Dash, you agree to our {termsOfService} and {privacyPolicy}."
      // eslint-disable-next-line max-len
      ,

      id: "dash.tosAndPrivacy",
      values: {
        termsOfService: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
          href: "".concat("", "tos"),
          target: "_blank",
          rel: "noreferrer"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "Terms of Service",
          id: "dash.tosAndPrivacy.tos"
        })),
        privacyPolicy: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
          href: "".concat("", "privacy"),
          target: "_blank",
          rel: "noreferrer"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "Privacy Policy",
          id: "dash.tosAndPrivacy.privacy"
        }))
      }
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.submitRow
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.submitButton,
      disabled: this.state.waiting,
      onClick: this.handleSubmit
    }, this.state.waiting ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.spinner,
      small: true
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Submit",
      id: "dash.register.submit"
    }))), this.state.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", {
      className: _register_css__WEBPACK_IMPORTED_MODULE_13__.error
    }, this.state.error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
      defaultMessage: "Already have an account? {logIn}",
      id: "dash.register.logIn",
      values: {
        logIn: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("a", {
          href: "./login",
          target: "_blank"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
          defaultMessage: "Log in",
          id: "dash.register.logInLink"
        }))
      }
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_12__.Footer, null)));
  }
}
Register.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_4__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().bool),
  session: (prop_types__WEBPACK_IMPORTED_MODULE_1___default().object)
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl,
  session: state.scratchGui.dash.session
});
const ConnectedRegister = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_3__.connect)(mapStateToProps)(Register));
const WrappedRegister = (0,_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_6__["default"])(ConnectedRegister);
(0,_app_target__WEBPACK_IMPORTED_MODULE_7__["default"])(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(WrappedRegister, null));

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/register/register.css"
/*!*********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/register/register.css ***!
  \*********************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   error: () => (/* binding */ error),
/* harmony export */   register: () => (/* binding */ register),
/* harmony export */   "register-wrapper": () => (/* binding */ _1),
/* harmony export */   registerWrapper: () => (/* binding */ registerWrapper),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   "submit-button": () => (/* binding */ _3),
/* harmony export */   "submit-row": () => (/* binding */ _2),
/* harmony export */   submitButton: () => (/* binding */ submitButton),
/* harmony export */   submitRow: () => (/* binding */ submitRow)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

/* make sure to keep these in sync with other constants,
e.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */

/* layout contants from \`layout-constants.js\` */

/*
    Contains constants for the z-index values of elements that are part of the global stack context.
    In other words, z-index values that are "inside" a component are not added here.
    This prevents conflicts between identical z-index values in different components.
*/

/* Toolbox z-index: 40; set in scratch-blocks */

/* tooltips should go over add buttons if they overlap */

/* monitors go over add buttons */

/* "ask" block text input goes above monitors */

/* menu-bar should go over monitors, alerts and tutorials */

/* behind menu-bar */

/* Block drag z-index: 1000; default 50 is overriden in blocks.css */

/* so it is draggable into other panes */

/* behind modals */

/* behind modals */

/* in most interfaces, the context menu is always on top */

/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */

h1,
h2,
h3,
h4,
h5,
p {
    margin: 0;
    padding: 0;
    border: 0;
}

h1,
h2,
h3,
h4,
h5 {
    font-weight: bold;
    line-height: 1.7em;
}

h1 {
    font-weight: 2.5rem;
}

h2 {
    font-weight: 2rem;
}

h3 {
    font-size: 1.4rem;
}

h4 {
    font-size: 1rem;
}

a {
    color: var(--link-color);
    cursor: pointer;
    text-decoration: underline;
}

* {
    box-sizing: border-box;
}

body {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    margin: 0px;
}

.register_container_yTpKR {
    position: absolute;
    left: 0;
    width: 100%;
    max-width: 100%;
    background: var(--page-background);
    color: var(--page-foreground);
}

.register_register-wrapper_E_Dje {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    width: 100%;
}

.register_section_aoRZr {
    width: 100%;
    max-width: 500px;
    background: var(--ui-white);
    margin: 0px;
    padding: 0.5rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.register_register_fgTNy {
    display: flex;
    flex-direction: column;
    gap: calc(0.5rem / 2);
}

.register_spinner_LCr2P {
    vertical-align: middle;
}

.register_submit-row_QX68h {
    display: flex;
}

.register_error_JqLy7 {
    border: 1px solid var(--ui-black-transparent);
    border-radius: calc(0.5rem / 2);
    background-color: var(--error-primary);
    color: white;
    padding: 0.75rem 1rem;
}

.register_submit-button_rV6YQ {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: white;
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
}
`, "",{"version":3,"sources":["webpack://./src/playground/register/register.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,OAAO;IACP,WAAW;IACX,eAAe;IACf,kCAAkC;IAClC,6BAA6B;AACjC;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,WAAW;AACf;;AAEA;IACI,WAAW;IACX,gBAAgB;IAChB,2BAA2B;IAC3B,WAAW;IACX,eAAe;IACf,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,qBAAqB;AACzB;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,6CAA6C;IAC7C,+BAA+B;IAC/B,sCAAsC;IACtC,YAAY;IACZ,qBAAqB;AACzB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,YAAY;IACZ,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;AACtB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n* {\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    margin: 0px;\n}\n\n.container {\n    position: absolute;\n    left: 0;\n    width: 100%;\n    max-width: 100%;\n    background: var(--page-background);\n    color: var(--page-foreground);\n}\n\n.register-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    width: 100%;\n}\n\n.section {\n    width: 100%;\n    max-width: 500px;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 0.5rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.register {\n    display: flex;\n    flex-direction: column;\n    gap: calc(0.5rem / 2);\n}\n\n.spinner {\n    vertical-align: middle;\n}\n\n.submit-row {\n    display: flex;\n}\n\n.error {\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: calc(0.5rem / 2);\n    background-color: var(--error-primary);\n    color: white;\n    padding: 0.75rem 1rem;\n}\n\n.submit-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: white;\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `register_container_yTpKR`;
var _1 = `register_register-wrapper_E_Dje`;

var registerWrapper = `register_register-wrapper_E_Dje`;
var section = `register_section_aoRZr`;
var register = `register_register_fgTNy`;
var spinner = `register_spinner_LCr2P`;
var _2 = `register_submit-row_QX68h`;

var submitRow = `register_submit-row_QX68h`;
var error = `register_error_JqLy7`;
var _3 = `register_submit-button_rV6YQ`;

var submitButton = `register_submit-button_rV6YQ`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./src/playground/register/register.css"
/*!**********************************************!*\
  !*** ./src/playground/register/register.css ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   error: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.error),
/* harmony export */   register: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.register),
/* harmony export */   "register-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["register-wrapper"]),
/* harmony export */   registerWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.registerWrapper),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   "submit-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["submit-button"]),
/* harmony export */   "submit-row": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["submit-row"]),
/* harmony export */   submitButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.submitButton),
/* harmony export */   submitRow: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__.submitRow)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./register.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/register/register.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_register_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/menu-bar/dash-new-year.svg"
/*!***************************************************!*\
  !*** ./src/components/menu-bar/dash-new-year.svg ***!
  \***************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/6b7a81832fede6a938c2a1425f786d07.svg";

/***/ },

/***/ "./src/components/menu-bar/dash.png"
/*!******************************************!*\
  !*** ./src/components/menu-bar/dash.png ***!
  \******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/8b6dbeced2aabdb7501ad6df8cba1464.png";

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/amd define */
/******/ 	__webpack_require__.amdD = function () {
/******/ 		throw new Error('define cannot be used indirect');
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/amd options */
/******/ 	__webpack_require__.amdO = {};
/******/ 	
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		const getProto = Object.getPrototypeOf;
/******/ 		let leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			const ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			const def = Object.create(null);
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	__webpack_require__.f = {};
/******/ 	// This file contains only the entry chunk.
/******/ 	// The chunk loading function for additional chunks
/******/ 	__webpack_require__.e = (chunkId) => {
/******/ 		const promises = [];
/******/ 		__webpack_require__.f.j(chunkId, promises);
/******/ 		return Promise.all(promises);
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	// This function allow to reference async chunks
/******/ 	__webpack_require__.u = (chunkId) => ("js/" + chunkId + ".js");
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/harmony module decorator */
/******/ 	__webpack_require__.hmd = (module) => {
/******/ 		module = Object.create(module);
/******/ 		if (!module.children) module.children = [];
/******/ 		Object.defineProperty(module, 'exports', {
/******/ 			enumerable: true,
/******/ 			set() {
/******/ 				throw new Error('ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: ' + module.id);
/******/ 			}
/******/ 		});
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		const inProgress = {};
/******/ 		const dataWebpackPrefix = "GUI:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			let script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					const s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			const onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				const doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			const timeout = setTimeout(onScriptComplete.bind(0, 0, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(0, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(0, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	__webpack_require__.nmd = (module) => {
/******/ 		module.paths = [];
/******/ 		if (!module.children) module.children = [];
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	__webpack_require__.p = "";
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"register": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				let installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							const promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							const error = new Error();
/******/ 							const loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										const errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										const realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										error.event = event;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(__webpack_require__.p + __webpack_require__.u(chunkId), loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(self["webpackChunkGUI"]) ? self["webpackChunkGUI"] : (self["webpackChunkGUI"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_classnames_index_js-node_modules_css-loader_dist_runtime_api_js-node_mod-a64886","vendors-node_modules_microbit_microbit-universal-hex_dist_esm5_universal-hex_js-node_modules_-b8081a","src_addons_settings-store-singleton_js","src_components_tw-fancy-checkbox_checkbox_jsx-src_lib_brand_js-src_lib_detect-locale_js-src_l-7e08ad","src_addons_entry_js-src_lib_app-state-hoc_jsx-src_lib_tw-state-manager-hoc_jsx-src_playground-50f80e","src_playground_render-interface_jsx"], () => (__webpack_require__("./src/playground/register/register.jsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	GUI = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=register.js.map