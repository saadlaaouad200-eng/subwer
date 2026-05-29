var YS=Object.defineProperty;var jS=(o,t,i)=>t in o?YS(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var Gt=(o,t,i)=>jS(o,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function iv(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var oh={exports:{}},ko={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vg;function ZS(){if(Vg)return ko;Vg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return ko.Fragment=t,ko.jsx=i,ko.jsxs=i,ko}var kg;function KS(){return kg||(kg=1,oh.exports=ZS()),oh.exports}var bt=KS(),lh={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xg;function QS(){if(Xg)return re;Xg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),M=Symbol.for("react.activity"),g=Symbol.iterator;function E(I){return I===null||typeof I!="object"?null:(I=g&&I[g]||I["@@iterator"],typeof I=="function"?I:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,S={};function x(I,J,vt){this.props=I,this.context=J,this.refs=S,this.updater=vt||T}x.prototype.isReactComponent={},x.prototype.setState=function(I,J){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,J,"setState")},x.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function A(){}A.prototype=x.prototype;function D(I,J,vt){this.props=I,this.context=J,this.refs=S,this.updater=vt||T}var U=D.prototype=new A;U.constructor=D,L(U,x.prototype),U.isPureReactComponent=!0;var F=Array.isArray;function O(){}var P={H:null,A:null,T:null,S:null},y=Object.prototype.hasOwnProperty;function w(I,J,vt){var At=vt.ref;return{$$typeof:o,type:I,key:J,ref:At!==void 0?At:null,props:vt}}function V(I,J){return w(I.type,J,I.props)}function z(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function W(I){var J={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(vt){return J[vt]})}var ot=/\/+/g;function ct(I,J){return typeof I=="object"&&I!==null&&I.key!=null?W(""+I.key):J.toString(36)}function q(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(O,O):(I.status="pending",I.then(function(J){I.status==="pending"&&(I.status="fulfilled",I.value=J)},function(J){I.status==="pending"&&(I.status="rejected",I.reason=J)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function B(I,J,vt,At,Dt){var st=typeof I;(st==="undefined"||st==="boolean")&&(I=null);var xt=!1;if(I===null)xt=!0;else switch(st){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(I.$$typeof){case o:case t:xt=!0;break;case v:return xt=I._init,B(xt(I._payload),J,vt,At,Dt)}}if(xt)return Dt=Dt(I),xt=At===""?"."+ct(I,0):At,F(Dt)?(vt="",xt!=null&&(vt=xt.replace(ot,"$&/")+"/"),B(Dt,J,vt,"",function(ee){return ee})):Dt!=null&&(z(Dt)&&(Dt=V(Dt,vt+(Dt.key==null||I&&I.key===Dt.key?"":(""+Dt.key).replace(ot,"$&/")+"/")+xt)),J.push(Dt)),1;xt=0;var Et=At===""?".":At+":";if(F(I))for(var Ht=0;Ht<I.length;Ht++)At=I[Ht],st=Et+ct(At,Ht),xt+=B(At,J,vt,st,Dt);else if(Ht=E(I),typeof Ht=="function")for(I=Ht.call(I),Ht=0;!(At=I.next()).done;)At=At.value,st=Et+ct(At,Ht++),xt+=B(At,J,vt,st,Dt);else if(st==="object"){if(typeof I.then=="function")return B(q(I),J,vt,At,Dt);throw J=String(I),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return xt}function G(I,J,vt){if(I==null)return I;var At=[],Dt=0;return B(I,At,"","",function(st){return J.call(vt,st,Dt++)}),At}function rt(I){if(I._status===-1){var J=I._result;J=J(),J.then(function(vt){(I._status===0||I._status===-1)&&(I._status=1,I._result=vt)},function(vt){(I._status===0||I._status===-1)&&(I._status=2,I._result=vt)}),I._status===-1&&(I._status=0,I._result=J)}if(I._status===1)return I._result.default;throw I._result}var pt=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)},Mt={map:G,forEach:function(I,J,vt){G(I,function(){J.apply(this,arguments)},vt)},count:function(I){var J=0;return G(I,function(){J++}),J},toArray:function(I){return G(I,function(J){return J})||[]},only:function(I){if(!z(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return re.Activity=M,re.Children=Mt,re.Component=x,re.Fragment=i,re.Profiler=l,re.PureComponent=D,re.StrictMode=s,re.Suspense=m,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,re.__COMPILER_RUNTIME={__proto__:null,c:function(I){return P.H.useMemoCache(I)}},re.cache=function(I){return function(){return I.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(I,J,vt){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var At=L({},I.props),Dt=I.key;if(J!=null)for(st in J.key!==void 0&&(Dt=""+J.key),J)!y.call(J,st)||st==="key"||st==="__self"||st==="__source"||st==="ref"&&J.ref===void 0||(At[st]=J[st]);var st=arguments.length-2;if(st===1)At.children=vt;else if(1<st){for(var xt=Array(st),Et=0;Et<st;Et++)xt[Et]=arguments[Et+2];At.children=xt}return w(I.type,Dt,At)},re.createContext=function(I){return I={$$typeof:h,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:c,_context:I},I},re.createElement=function(I,J,vt){var At,Dt={},st=null;if(J!=null)for(At in J.key!==void 0&&(st=""+J.key),J)y.call(J,At)&&At!=="key"&&At!=="__self"&&At!=="__source"&&(Dt[At]=J[At]);var xt=arguments.length-2;if(xt===1)Dt.children=vt;else if(1<xt){for(var Et=Array(xt),Ht=0;Ht<xt;Ht++)Et[Ht]=arguments[Ht+2];Dt.children=Et}if(I&&I.defaultProps)for(At in xt=I.defaultProps,xt)Dt[At]===void 0&&(Dt[At]=xt[At]);return w(I,st,Dt)},re.createRef=function(){return{current:null}},re.forwardRef=function(I){return{$$typeof:p,render:I}},re.isValidElement=z,re.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:rt}},re.memo=function(I,J){return{$$typeof:d,type:I,compare:J===void 0?null:J}},re.startTransition=function(I){var J=P.T,vt={};P.T=vt;try{var At=I(),Dt=P.S;Dt!==null&&Dt(vt,At),typeof At=="object"&&At!==null&&typeof At.then=="function"&&At.then(O,pt)}catch(st){pt(st)}finally{J!==null&&vt.types!==null&&(J.types=vt.types),P.T=J}},re.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},re.use=function(I){return P.H.use(I)},re.useActionState=function(I,J,vt){return P.H.useActionState(I,J,vt)},re.useCallback=function(I,J){return P.H.useCallback(I,J)},re.useContext=function(I){return P.H.useContext(I)},re.useDebugValue=function(){},re.useDeferredValue=function(I,J){return P.H.useDeferredValue(I,J)},re.useEffect=function(I,J){return P.H.useEffect(I,J)},re.useEffectEvent=function(I){return P.H.useEffectEvent(I)},re.useId=function(){return P.H.useId()},re.useImperativeHandle=function(I,J,vt){return P.H.useImperativeHandle(I,J,vt)},re.useInsertionEffect=function(I,J){return P.H.useInsertionEffect(I,J)},re.useLayoutEffect=function(I,J){return P.H.useLayoutEffect(I,J)},re.useMemo=function(I,J){return P.H.useMemo(I,J)},re.useOptimistic=function(I,J){return P.H.useOptimistic(I,J)},re.useReducer=function(I,J,vt){return P.H.useReducer(I,J,vt)},re.useRef=function(I){return P.H.useRef(I)},re.useState=function(I){return P.H.useState(I)},re.useSyncExternalStore=function(I,J,vt){return P.H.useSyncExternalStore(I,J,vt)},re.useTransition=function(){return P.H.useTransition()},re.version="19.2.6",re}var Wg;function Fd(){return Wg||(Wg=1,lh.exports=QS()),lh.exports}var Qe=Fd();const JS=iv(Qe);var ch={exports:{}},Xo={},uh={exports:{}},fh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qg;function $S(){return qg||(qg=1,(function(o){function t(B,G){var rt=B.length;B.push(G);t:for(;0<rt;){var pt=rt-1>>>1,Mt=B[pt];if(0<l(Mt,G))B[pt]=G,B[rt]=Mt,rt=pt;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var G=B[0],rt=B.pop();if(rt!==G){B[0]=rt;t:for(var pt=0,Mt=B.length,I=Mt>>>1;pt<I;){var J=2*(pt+1)-1,vt=B[J],At=J+1,Dt=B[At];if(0>l(vt,rt))At<Mt&&0>l(Dt,vt)?(B[pt]=Dt,B[At]=rt,pt=At):(B[pt]=vt,B[J]=rt,pt=J);else if(At<Mt&&0>l(Dt,rt))B[pt]=Dt,B[At]=rt,pt=At;else break t}}return G}function l(B,G){var rt=B.sortIndex-G.sortIndex;return rt!==0?rt:B.id-G.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,p=h.now();o.unstable_now=function(){return h.now()-p}}var m=[],d=[],v=1,M=null,g=3,E=!1,T=!1,L=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function U(B){for(var G=i(d);G!==null;){if(G.callback===null)s(d);else if(G.startTime<=B)s(d),G.sortIndex=G.expirationTime,t(m,G);else break;G=i(d)}}function F(B){if(L=!1,U(B),!T)if(i(m)!==null)T=!0,O||(O=!0,W());else{var G=i(d);G!==null&&q(F,G.startTime-B)}}var O=!1,P=-1,y=5,w=-1;function V(){return S?!0:!(o.unstable_now()-w<y)}function z(){if(S=!1,O){var B=o.unstable_now();w=B;var G=!0;try{t:{T=!1,L&&(L=!1,A(P),P=-1),E=!0;var rt=g;try{e:{for(U(B),M=i(m);M!==null&&!(M.expirationTime>B&&V());){var pt=M.callback;if(typeof pt=="function"){M.callback=null,g=M.priorityLevel;var Mt=pt(M.expirationTime<=B);if(B=o.unstable_now(),typeof Mt=="function"){M.callback=Mt,U(B),G=!0;break e}M===i(m)&&s(m),U(B)}else s(m);M=i(m)}if(M!==null)G=!0;else{var I=i(d);I!==null&&q(F,I.startTime-B),G=!1}}break t}finally{M=null,g=rt,E=!1}G=void 0}}finally{G?W():O=!1}}}var W;if(typeof D=="function")W=function(){D(z)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,ct=ot.port2;ot.port1.onmessage=z,W=function(){ct.postMessage(null)}}else W=function(){x(z,0)};function q(B,G){P=x(function(){B(o.unstable_now())},G)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(B){switch(g){case 1:case 2:case 3:var G=3;break;default:G=g}var rt=g;g=G;try{return B()}finally{g=rt}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var rt=g;g=B;try{return G()}finally{g=rt}},o.unstable_scheduleCallback=function(B,G,rt){var pt=o.unstable_now();switch(typeof rt=="object"&&rt!==null?(rt=rt.delay,rt=typeof rt=="number"&&0<rt?pt+rt:pt):rt=pt,B){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=rt+Mt,B={id:v++,callback:G,priorityLevel:B,startTime:rt,expirationTime:Mt,sortIndex:-1},rt>pt?(B.sortIndex=rt,t(d,B),i(m)===null&&B===i(d)&&(L?(A(P),P=-1):L=!0,q(F,rt-pt))):(B.sortIndex=Mt,t(m,B),T||E||(T=!0,O||(O=!0,W()))),B},o.unstable_shouldYield=V,o.unstable_wrapCallback=function(B){var G=g;return function(){var rt=g;g=G;try{return B.apply(this,arguments)}finally{g=rt}}}})(fh)),fh}var Yg;function tM(){return Yg||(Yg=1,uh.exports=$S()),uh.exports}var hh={exports:{}},Fn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jg;function eM(){if(jg)return Fn;jg=1;var o=Fd();function t(m){var d="https://react.dev/errors/"+m;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)d+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,d,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:""+M,children:m,containerInfo:d,implementation:v}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,d){if(m==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Fn.createPortal=function(m,d){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(t(299));return c(m,d,null,v)},Fn.flushSync=function(m){var d=h.T,v=s.p;try{if(h.T=null,s.p=2,m)return m()}finally{h.T=d,s.p=v,s.d.f()}},Fn.preconnect=function(m,d){typeof m=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,s.d.C(m,d))},Fn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Fn.preinit=function(m,d){if(typeof m=="string"&&d&&typeof d.as=="string"){var v=d.as,M=p(v,d.crossOrigin),g=typeof d.integrity=="string"?d.integrity:void 0,E=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;v==="style"?s.d.S(m,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:M,integrity:g,fetchPriority:E}):v==="script"&&s.d.X(m,{crossOrigin:M,integrity:g,fetchPriority:E,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Fn.preinitModule=function(m,d){if(typeof m=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var v=p(d.as,d.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&s.d.M(m)},Fn.preload=function(m,d){if(typeof m=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var v=d.as,M=p(v,d.crossOrigin);s.d.L(m,v,{crossOrigin:M,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Fn.preloadModule=function(m,d){if(typeof m=="string")if(d){var v=p(d.as,d.crossOrigin);s.d.m(m,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else s.d.m(m)},Fn.requestFormReset=function(m){s.d.r(m)},Fn.unstable_batchedUpdates=function(m,d){return m(d)},Fn.useFormState=function(m,d,v){return h.H.useFormState(m,d,v)},Fn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Fn.version="19.2.6",Fn}var Zg;function nM(){if(Zg)return hh.exports;Zg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),hh.exports=eM(),hh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kg;function iM(){if(Kg)return Xo;Kg=1;var o=tM(),t=Fd(),i=nM();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(s(188))}function d(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,C=u.child;C;){if(C===a){_=!0,a=u,r=f;break}if(C===r){_=!0,r=u,a=f;break}C=C.sibling}if(!_){for(C=f.child;C;){if(C===a){_=!0,a=f,r=u;break}if(C===r){_=!0,r=f,a=u;break}C=C.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var M=Object.assign,g=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),A=Symbol.for("react.consumer"),D=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),w=Symbol.for("react.activity"),V=Symbol.for("react.memo_cache_sentinel"),z=Symbol.iterator;function W(e){return e===null||typeof e!="object"?null:(e=z&&e[z]||e["@@iterator"],typeof e=="function"?e:null)}var ot=Symbol.for("react.client.reference");function ct(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ot?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case L:return"Fragment";case x:return"Profiler";case S:return"StrictMode";case F:return"Suspense";case O:return"SuspenseList";case w:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case T:return"Portal";case D:return e.displayName||"Context";case A:return(e._context.displayName||"Context")+".Consumer";case U:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return n=e.displayName||null,n!==null?n:ct(e.type)||"Memo";case y:n=e._payload,e=e._init;try{return ct(e(n))}catch{}}return null}var q=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,rt={pending:!1,data:null,method:null,action:null},pt=[],Mt=-1;function I(e){return{current:e}}function J(e){0>Mt||(e.current=pt[Mt],pt[Mt]=null,Mt--)}function vt(e,n){Mt++,pt[Mt]=e.current,e.current=n}var At=I(null),Dt=I(null),st=I(null),xt=I(null);function Et(e,n){switch(vt(st,n),vt(Dt,e),vt(At,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?fg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=fg(n),e=hg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}J(At),vt(At,e)}function Ht(){J(At),J(Dt),J(st)}function ee(e){e.memoizedState!==null&&vt(xt,e);var n=At.current,a=hg(n,e.type);n!==a&&(vt(Dt,e),vt(At,a))}function $t(e){Dt.current===e&&(J(At),J(Dt)),xt.current===e&&(J(xt),Fo._currentValue=rt)}var We,de;function xe(e){if(We===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);We=n&&n[1]||"",de=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+We+e+de}var Oe=!1;function ue(e,n){if(!e||Oe)return"";Oe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var at=lt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(lt){at=lt}e.call(_t.prototype)}}else{try{throw Error()}catch(lt){at=lt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&at&&typeof lt.stack=="string")return[lt.stack,at.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],C=f[1];if(_&&C){var H=_.split(`
`),tt=C.split(`
`);for(u=r=0;r<H.length&&!H[r].includes("DetermineComponentFrameRoot");)r++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(r===H.length||u===tt.length)for(r=H.length-1,u=tt.length-1;1<=r&&0<=u&&H[r]!==tt[u];)u--;for(;1<=r&&0<=u;r--,u--)if(H[r]!==tt[u]){if(r!==1||u!==1)do if(r--,u--,0>u||H[r]!==tt[u]){var ht=`
`+H[r].replace(" at new "," at ");return e.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",e.displayName)),ht}while(1<=r&&0<=u);break}}}finally{Oe=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?xe(a):""}function cn(e,n){switch(e.tag){case 26:case 27:case 5:return xe(e.type);case 16:return xe("Lazy");case 13:return e.child!==n&&n!==null?xe("Suspense Fallback"):xe("Suspense");case 19:return xe("SuspenseList");case 0:case 15:return ue(e.type,!1);case 11:return ue(e.type.render,!1);case 1:return ue(e.type,!0);case 31:return xe("Activity");default:return""}}function je(e){try{var n="",a=null;do n+=cn(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var wn=Object.prototype.hasOwnProperty,Y=o.unstable_scheduleCallback,nn=o.unstable_cancelCallback,pe=o.unstable_shouldYield,He=o.unstable_requestPaint,Rt=o.unstable_now,Je=o.unstable_getCurrentPriorityLevel,N=o.unstable_ImmediatePriority,b=o.unstable_UserBlockingPriority,Q=o.unstable_NormalPriority,gt=o.unstable_LowPriority,yt=o.unstable_IdlePriority,Ct=o.log,Nt=o.unstable_setDisableYieldValue,ut=null,ft=null;function Ot(e){if(typeof Ct=="function"&&Nt(e),ft&&typeof ft.setStrictMode=="function")try{ft.setStrictMode(ut,e)}catch{}}var Pt=Math.clz32?Math.clz32:ae,Ut=Math.log,wt=Math.LN2;function ae(e){return e>>>=0,e===0?32:31-(Ut(e)/wt|0)|0}var se=256,me=262144,k=4194304;function Tt(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function dt(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var C=r&134217727;return C!==0?(r=C&~f,r!==0?u=Tt(r):(_&=C,_!==0?u=Tt(_):a||(a=C&~e,a!==0&&(u=Tt(a))))):(C=r&~f,C!==0?u=Tt(C):_!==0?u=Tt(_):a||(a=r&~e,a!==0&&(u=Tt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function zt(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Lt(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function St(){var e=k;return k<<=1,(k&62914560)===0&&(k=4194304),e}function Yt(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ne(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function an(e,n,a,r,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var C=e.entanglements,H=e.expirationTimes,tt=e.hiddenUpdates;for(a=_&~a;0<a;){var ht=31-Pt(a),_t=1<<ht;C[ht]=0,H[ht]=-1;var at=tt[ht];if(at!==null)for(tt[ht]=null,ht=0;ht<at.length;ht++){var lt=at[ht];lt!==null&&(lt.lane&=-536870913)}a&=~_t}r!==0&&Ue(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function Ue(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Pt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function di(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Pt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function ti(e,n){var a=n&-n;return a=(a&42)!==0?1:ms(a),(a&(e.suspendedLanes|n))!==0?0:a}function ms(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Kr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Qr(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Pg(e.type))}function Jr(e,n){var a=G.p;try{return G.p=e,n()}finally{G.p=a}}var In=Math.random().toString(36).slice(2),un="__reactFiber$"+In,Dn="__reactProps$"+In,$i="__reactContainer$"+In,wa="__reactEvents$"+In,sl="__reactListeners$"+In,Zs="__reactHandles$"+In,$r="__reactResources$"+In,Da="__reactMarker$"+In;function to(e){delete e[un],delete e[Dn],delete e[wa],delete e[sl],delete e[Zs]}function Ua(e){var n=e[un];if(n)return n;for(var a=e.parentNode;a;){if(n=a[$i]||a[un]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=xg(e);e!==null;){if(a=e[un])return a;e=xg(e)}return n}e=a,a=e.parentNode}return null}function La(e){if(e=e[un]||e[$i]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function gs(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Na(e){var n=e[$r];return n||(n=e[$r]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function mn(e){e[Da]=!0}var rl=new Set,R={};function j(e,n){it(e,n),it(e+"Capture",n)}function it(e,n){for(R[e]=n,e=0;e<n.length;e++)rl.add(n[e])}var et=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),nt={},It={};function kt(e){return wn.call(It,e)?!0:wn.call(nt,e)?!1:et.test(e)?It[e]=!0:(nt[e]=!0,!1)}function Bt(e,n,a){if(kt(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Wt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Xt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function Kt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function le(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Zt(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ce(e){if(!e._valueTracker){var n=le(e)?"checked":"value";e._valueTracker=Zt(e,n,""+e[n])}}function $e(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=le(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function qe(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Pe=/[\n"\\]/g;function Be(e){return e.replace(Pe,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Vt(e,n,a,r,u,f,_,C){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Kt(n)):e.value!==""+Kt(n)&&(e.value=""+Kt(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?ge(e,_,Kt(n)):a!=null?ge(e,_,Kt(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+Kt(C):e.removeAttribute("name")}function zn(e,n,a,r,u,f,_,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Ce(e);return}a=a!=null?""+Kt(a):"",n=n!=null?""+Kt(n):a,C||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=C?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),Ce(e)}function ge(e,n,a){n==="number"&&qe(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function yn(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Kt(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ei(e,n,a){if(n!=null&&(n=""+Kt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Kt(a):""}function Ai(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(q(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Kt(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),Ce(e)}function ni(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Ie=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tn(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||Ie.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Ri(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&tn(e,u,r)}else for(var f in n)n.hasOwnProperty(f)&&tn(e,f,n[f])}function Ne(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ii=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Oa=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _s(e){return Oa.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ta(){}var iu=null;function au(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ks=null,Qs=null;function up(e){var n=La(e);if(n&&(e=n.stateNode)){var a=e[Dn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Vt(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Be(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[Dn]||null;if(!u)throw Error(s(90));Vt(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&$e(r)}break t;case"textarea":ei(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&yn(e,!!a.multiple,n,!1)}}}var su=!1;function fp(e,n,a){if(su)return e(n,a);su=!0;try{var r=e(n);return r}finally{if(su=!1,(Ks!==null||Qs!==null)&&(Yl(),Ks&&(n=Ks,e=Qs,Qs=Ks=null,up(n),e)))for(n=0;n<e.length;n++)up(e[n])}}function eo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Dn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ru=!1;if(ea)try{var no={};Object.defineProperty(no,"passive",{get:function(){ru=!0}}),window.addEventListener("test",no,no),window.removeEventListener("test",no,no)}catch{ru=!1}var Pa=null,ou=null,ol=null;function hp(){if(ol)return ol;var e,n=ou,a=n.length,r,u="value"in Pa?Pa.value:Pa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return ol=u.slice(e,1<r?1-r:void 0)}function ll(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function cl(){return!0}function dp(){return!1}function Yn(e){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(a=e[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?cl:dp,this.isPropagationStopped=dp,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),n}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ul=Yn(vs),io=M({},vs,{view:0,detail:0}),Wv=Yn(io),lu,cu,ao,fl=M({},io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ao&&(ao&&e.type==="mousemove"?(lu=e.screenX-ao.screenX,cu=e.screenY-ao.screenY):cu=lu=0,ao=e),lu)},movementY:function(e){return"movementY"in e?e.movementY:cu}}),pp=Yn(fl),qv=M({},fl,{dataTransfer:0}),Yv=Yn(qv),jv=M({},io,{relatedTarget:0}),uu=Yn(jv),Zv=M({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),Kv=Yn(Zv),Qv=M({},vs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Jv=Yn(Qv),$v=M({},vs,{data:0}),mp=Yn($v),tx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ex={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ix(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=nx[e])?!!n[e]:!1}function fu(){return ix}var ax=M({},io,{key:function(e){if(e.key){var n=tx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ll(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ex[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fu,charCode:function(e){return e.type==="keypress"?ll(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ll(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sx=Yn(ax),rx=M({},fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gp=Yn(rx),ox=M({},io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fu}),lx=Yn(ox),cx=M({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ux=Yn(cx),fx=M({},fl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hx=Yn(fx),dx=M({},vs,{newState:0,oldState:0}),px=Yn(dx),mx=[9,13,27,32],hu=ea&&"CompositionEvent"in window,so=null;ea&&"documentMode"in document&&(so=document.documentMode);var gx=ea&&"TextEvent"in window&&!so,_p=ea&&(!hu||so&&8<so&&11>=so),vp=" ",xp=!1;function Sp(e,n){switch(e){case"keyup":return mx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Js=!1;function _x(e,n){switch(e){case"compositionend":return Mp(n);case"keypress":return n.which!==32?null:(xp=!0,vp);case"textInput":return e=n.data,e===vp&&xp?null:e;default:return null}}function vx(e,n){if(Js)return e==="compositionend"||!hu&&Sp(e,n)?(e=hp(),ol=ou=Pa=null,Js=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return _p&&n.locale!=="ko"?null:n.data;default:return null}}var xx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xx[e.type]:n==="textarea"}function Ep(e,n,a,r){Ks?Qs?Qs.push(r):Qs=[r]:Ks=r,n=tc(n,"onChange"),0<n.length&&(a=new ul("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var ro=null,oo=null;function Sx(e){sg(e,0)}function hl(e){var n=gs(e);if($e(n))return e}function bp(e,n){if(e==="change")return n}var Tp=!1;if(ea){var du;if(ea){var pu="oninput"in document;if(!pu){var Ap=document.createElement("div");Ap.setAttribute("oninput","return;"),pu=typeof Ap.oninput=="function"}du=pu}else du=!1;Tp=du&&(!document.documentMode||9<document.documentMode)}function Rp(){ro&&(ro.detachEvent("onpropertychange",Cp),oo=ro=null)}function Cp(e){if(e.propertyName==="value"&&hl(oo)){var n=[];Ep(n,oo,e,au(e)),fp(Sx,n)}}function Mx(e,n,a){e==="focusin"?(Rp(),ro=n,oo=a,ro.attachEvent("onpropertychange",Cp)):e==="focusout"&&Rp()}function yx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return hl(oo)}function Ex(e,n){if(e==="click")return hl(n)}function bx(e,n){if(e==="input"||e==="change")return hl(n)}function Tx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ii=typeof Object.is=="function"?Object.is:Tx;function lo(e,n){if(ii(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!wn.call(n,u)||!ii(e[u],n[u]))return!1}return!0}function wp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dp(e,n){var a=wp(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=wp(a)}}function Up(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Up(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Lp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=qe(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=qe(e.document)}return n}function mu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Ax=ea&&"documentMode"in document&&11>=document.documentMode,$s=null,gu=null,co=null,_u=!1;function Np(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_u||$s==null||$s!==qe(r)||(r=$s,"selectionStart"in r&&mu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),co&&lo(co,r)||(co=r,r=tc(gu,"onSelect"),0<r.length&&(n=new ul("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=$s)))}function xs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var tr={animationend:xs("Animation","AnimationEnd"),animationiteration:xs("Animation","AnimationIteration"),animationstart:xs("Animation","AnimationStart"),transitionrun:xs("Transition","TransitionRun"),transitionstart:xs("Transition","TransitionStart"),transitioncancel:xs("Transition","TransitionCancel"),transitionend:xs("Transition","TransitionEnd")},vu={},Op={};ea&&(Op=document.createElement("div").style,"AnimationEvent"in window||(delete tr.animationend.animation,delete tr.animationiteration.animation,delete tr.animationstart.animation),"TransitionEvent"in window||delete tr.transitionend.transition);function Ss(e){if(vu[e])return vu[e];if(!tr[e])return e;var n=tr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Op)return vu[e]=n[a];return e}var Pp=Ss("animationend"),Bp=Ss("animationiteration"),Ip=Ss("animationstart"),Rx=Ss("transitionrun"),Cx=Ss("transitionstart"),wx=Ss("transitioncancel"),zp=Ss("transitionend"),Fp=new Map,xu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xu.push("scrollEnd");function Ci(e,n){Fp.set(e,n),j(n,[e])}var dl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},pi=[],er=0,Su=0;function pl(){for(var e=er,n=Su=er=0;n<e;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var u=pi[n];pi[n++]=null;var f=pi[n];if(pi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&Gp(a,u,f)}}function ml(e,n,a,r){pi[er++]=e,pi[er++]=n,pi[er++]=a,pi[er++]=r,Su|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Mu(e,n,a,r){return ml(e,n,a,r),gl(e)}function Ms(e,n){return ml(e,null,null,n),gl(e)}function Gp(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Pt(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function gl(e){if(50<Lo)throw Lo=0,Uf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var nr={};function Dx(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(e,n,a,r){return new Dx(e,n,a,r)}function yu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function na(e,n){var a=e.alternate;return a===null?(a=ai(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Hp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function _l(e,n,a,r,u,f){var _=0;if(r=e,typeof e=="function")yu(e)&&(_=1);else if(typeof e=="string")_=PS(e,a,At.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case w:return e=ai(31,a,n,u),e.elementType=w,e.lanes=f,e;case L:return ys(a.children,u,f,n);case S:_=8,u|=24;break;case x:return e=ai(12,a,n,u|2),e.elementType=x,e.lanes=f,e;case F:return e=ai(13,a,n,u),e.elementType=F,e.lanes=f,e;case O:return e=ai(19,a,n,u),e.elementType=O,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:_=10;break t;case A:_=9;break t;case U:_=11;break t;case P:_=14;break t;case y:_=16,r=null;break t}_=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ai(_,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function ys(e,n,a,r){return e=ai(7,e,r,n),e.lanes=a,e}function Eu(e,n,a){return e=ai(6,e,null,n),e.lanes=a,e}function Vp(e){var n=ai(18,null,null,0);return n.stateNode=e,n}function bu(e,n,a){return n=ai(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var kp=new WeakMap;function mi(e,n){if(typeof e=="object"&&e!==null){var a=kp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:je(n)},kp.set(e,n),n)}return{value:e,source:n,stack:je(n)}}var ir=[],ar=0,vl=null,uo=0,gi=[],_i=0,Ba=null,zi=1,Fi="";function ia(e,n){ir[ar++]=uo,ir[ar++]=vl,vl=e,uo=n}function Xp(e,n,a){gi[_i++]=zi,gi[_i++]=Fi,gi[_i++]=Ba,Ba=e;var r=zi;e=Fi;var u=32-Pt(r)-1;r&=~(1<<u),a+=1;var f=32-Pt(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,zi=1<<32-Pt(n)+u|a<<u|r,Fi=f+e}else zi=1<<f|a<<u|r,Fi=e}function Tu(e){e.return!==null&&(ia(e,1),Xp(e,1,0))}function Au(e){for(;e===vl;)vl=ir[--ar],ir[ar]=null,uo=ir[--ar],ir[ar]=null;for(;e===Ba;)Ba=gi[--_i],gi[_i]=null,Fi=gi[--_i],gi[_i]=null,zi=gi[--_i],gi[_i]=null}function Wp(e,n){gi[_i++]=zi,gi[_i++]=Fi,gi[_i++]=Ba,zi=n.id,Fi=n.overflow,Ba=e}var Un=null,Ze=null,ye=!1,Ia=null,vi=!1,Ru=Error(s(519));function za(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fo(mi(n,e)),Ru}function qp(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[un]=e,n[Dn]=r,a){case"dialog":ve("cancel",n),ve("close",n);break;case"iframe":case"object":case"embed":ve("load",n);break;case"video":case"audio":for(a=0;a<Oo.length;a++)ve(Oo[a],n);break;case"source":ve("error",n);break;case"img":case"image":case"link":ve("error",n),ve("load",n);break;case"details":ve("toggle",n);break;case"input":ve("invalid",n),zn(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",n);break;case"textarea":ve("invalid",n),Ai(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||cg(n.textContent,a)?(r.popover!=null&&(ve("beforetoggle",n),ve("toggle",n)),r.onScroll!=null&&ve("scroll",n),r.onScrollEnd!=null&&ve("scrollend",n),r.onClick!=null&&(n.onclick=ta),n=!0):n=!1,n||za(e,!0)}function Yp(e){for(Un=e.return;Un;)switch(Un.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Un=Un.return}}function sr(e){if(e!==Un)return!1;if(!ye)return Yp(e),ye=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||qf(e.type,e.memoizedProps)),a=!a),a&&Ze&&za(e),Yp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ze=vg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ze=vg(e)}else n===27?(n=Ze,Ja(e.type)?(e=Qf,Qf=null,Ze=e):Ze=n):Ze=Un?Si(e.stateNode.nextSibling):null;return!0}function Es(){Ze=Un=null,ye=!1}function Cu(){var e=Ia;return e!==null&&(Qn===null?Qn=e:Qn.push.apply(Qn,e),Ia=null),e}function fo(e){Ia===null?Ia=[e]:Ia.push(e)}var wu=I(null),bs=null,aa=null;function Fa(e,n,a){vt(wu,n._currentValue),n._currentValue=a}function sa(e){e._currentValue=wu.current,J(wu)}function Du(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Uu(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=u;for(var H=0;H<n.length;H++)if(C.context===n[H]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),Du(f.return,a,e),r||(_=null);break t}f=C.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Du(_,a,e),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function rr(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var C=u.type;ii(u.pendingProps.value,_.value)||(e!==null?e.push(C):e=[C])}}else if(u===xt.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Fo):e=[Fo])}u=u.return}e!==null&&Uu(n,e,a,r),n.flags|=262144}function xl(e){for(e=e.firstContext;e!==null;){if(!ii(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ts(e){bs=e,aa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ln(e){return jp(bs,e)}function Sl(e,n){return bs===null&&Ts(e),jp(e,n)}function jp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},aa===null){if(e===null)throw Error(s(308));aa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else aa=aa.next=n;return a}var Ux=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Lx=o.unstable_scheduleCallback,Nx=o.unstable_NormalPriority,gn={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Lu(){return{controller:new Ux,data:new Map,refCount:0}}function ho(e){e.refCount--,e.refCount===0&&Lx(Nx,function(){e.controller.abort()})}var po=null,Nu=0,or=0,lr=null;function Ox(e,n){if(po===null){var a=po=[];Nu=0,or=If(),lr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Nu++,n.then(Zp,Zp),n}function Zp(){if(--Nu===0&&po!==null){lr!==null&&(lr.status="fulfilled");var e=po;po=null,or=0,lr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Px(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Kp=B.S;B.S=function(e,n){N0=Rt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ox(e,n),Kp!==null&&Kp(e,n)};var As=I(null);function Ou(){var e=As.current;return e!==null?e:Ye.pooledCache}function Ml(e,n){n===null?vt(As,As.current):vt(As,n.pool)}function Qp(){var e=Ou();return e===null?null:{parent:gn._currentValue,pool:e}}var cr=Error(s(460)),Pu=Error(s(474)),yl=Error(s(542)),El={then:function(){}};function Jp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $p(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ta,ta),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,em(e),e;default:if(typeof n.status=="string")n.then(ta,ta);else{if(e=Ye,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,em(e),e}throw Cs=n,cr}}function Rs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cs=a,cr):a}}var Cs=null;function tm(){if(Cs===null)throw Error(s(459));var e=Cs;return Cs=null,e}function em(e){if(e===cr||e===yl)throw Error(s(483))}var ur=null,mo=0;function bl(e){var n=mo;return mo+=1,ur===null&&(ur=[]),$p(ur,e,n)}function go(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Tl(e,n){throw n.$$typeof===g?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function nm(e){function n(Z,X){if(e){var $=Z.deletions;$===null?(Z.deletions=[X],Z.flags|=16):$.push(X)}}function a(Z,X){if(!e)return null;for(;X!==null;)n(Z,X),X=X.sibling;return null}function r(Z){for(var X=new Map;Z!==null;)Z.key!==null?X.set(Z.key,Z):X.set(Z.index,Z),Z=Z.sibling;return X}function u(Z,X){return Z=na(Z,X),Z.index=0,Z.sibling=null,Z}function f(Z,X,$){return Z.index=$,e?($=Z.alternate,$!==null?($=$.index,$<X?(Z.flags|=67108866,X):$):(Z.flags|=67108866,X)):(Z.flags|=1048576,X)}function _(Z){return e&&Z.alternate===null&&(Z.flags|=67108866),Z}function C(Z,X,$,mt){return X===null||X.tag!==6?(X=Eu($,Z.mode,mt),X.return=Z,X):(X=u(X,$),X.return=Z,X)}function H(Z,X,$,mt){var Qt=$.type;return Qt===L?ht(Z,X,$.props.children,mt,$.key):X!==null&&(X.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===y&&Rs(Qt)===X.type)?(X=u(X,$.props),go(X,$),X.return=Z,X):(X=_l($.type,$.key,$.props,null,Z.mode,mt),go(X,$),X.return=Z,X)}function tt(Z,X,$,mt){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=bu($,Z.mode,mt),X.return=Z,X):(X=u(X,$.children||[]),X.return=Z,X)}function ht(Z,X,$,mt,Qt){return X===null||X.tag!==7?(X=ys($,Z.mode,mt,Qt),X.return=Z,X):(X=u(X,$),X.return=Z,X)}function _t(Z,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Eu(""+X,Z.mode,$),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case E:return $=_l(X.type,X.key,X.props,null,Z.mode,$),go($,X),$.return=Z,$;case T:return X=bu(X,Z.mode,$),X.return=Z,X;case y:return X=Rs(X),_t(Z,X,$)}if(q(X)||W(X))return X=ys(X,Z.mode,$,null),X.return=Z,X;if(typeof X.then=="function")return _t(Z,bl(X),$);if(X.$$typeof===D)return _t(Z,Sl(Z,X),$);Tl(Z,X)}return null}function at(Z,X,$,mt){var Qt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Qt!==null?null:C(Z,X,""+$,mt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case E:return $.key===Qt?H(Z,X,$,mt):null;case T:return $.key===Qt?tt(Z,X,$,mt):null;case y:return $=Rs($),at(Z,X,$,mt)}if(q($)||W($))return Qt!==null?null:ht(Z,X,$,mt,null);if(typeof $.then=="function")return at(Z,X,bl($),mt);if($.$$typeof===D)return at(Z,X,Sl(Z,$),mt);Tl(Z,$)}return null}function lt(Z,X,$,mt,Qt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Z=Z.get($)||null,C(X,Z,""+mt,Qt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case E:return Z=Z.get(mt.key===null?$:mt.key)||null,H(X,Z,mt,Qt);case T:return Z=Z.get(mt.key===null?$:mt.key)||null,tt(X,Z,mt,Qt);case y:return mt=Rs(mt),lt(Z,X,$,mt,Qt)}if(q(mt)||W(mt))return Z=Z.get($)||null,ht(X,Z,mt,Qt,null);if(typeof mt.then=="function")return lt(Z,X,$,bl(mt),Qt);if(mt.$$typeof===D)return lt(Z,X,$,Sl(X,mt),Qt);Tl(X,mt)}return null}function qt(Z,X,$,mt){for(var Qt=null,we=null,jt=X,fe=X=0,Me=null;jt!==null&&fe<$.length;fe++){jt.index>fe?(Me=jt,jt=null):Me=jt.sibling;var De=at(Z,jt,$[fe],mt);if(De===null){jt===null&&(jt=Me);break}e&&jt&&De.alternate===null&&n(Z,jt),X=f(De,X,fe),we===null?Qt=De:we.sibling=De,we=De,jt=Me}if(fe===$.length)return a(Z,jt),ye&&ia(Z,fe),Qt;if(jt===null){for(;fe<$.length;fe++)jt=_t(Z,$[fe],mt),jt!==null&&(X=f(jt,X,fe),we===null?Qt=jt:we.sibling=jt,we=jt);return ye&&ia(Z,fe),Qt}for(jt=r(jt);fe<$.length;fe++)Me=lt(jt,Z,fe,$[fe],mt),Me!==null&&(e&&Me.alternate!==null&&jt.delete(Me.key===null?fe:Me.key),X=f(Me,X,fe),we===null?Qt=Me:we.sibling=Me,we=Me);return e&&jt.forEach(function(is){return n(Z,is)}),ye&&ia(Z,fe),Qt}function te(Z,X,$,mt){if($==null)throw Error(s(151));for(var Qt=null,we=null,jt=X,fe=X=0,Me=null,De=$.next();jt!==null&&!De.done;fe++,De=$.next()){jt.index>fe?(Me=jt,jt=null):Me=jt.sibling;var is=at(Z,jt,De.value,mt);if(is===null){jt===null&&(jt=Me);break}e&&jt&&is.alternate===null&&n(Z,jt),X=f(is,X,fe),we===null?Qt=is:we.sibling=is,we=is,jt=Me}if(De.done)return a(Z,jt),ye&&ia(Z,fe),Qt;if(jt===null){for(;!De.done;fe++,De=$.next())De=_t(Z,De.value,mt),De!==null&&(X=f(De,X,fe),we===null?Qt=De:we.sibling=De,we=De);return ye&&ia(Z,fe),Qt}for(jt=r(jt);!De.done;fe++,De=$.next())De=lt(jt,Z,fe,De.value,mt),De!==null&&(e&&De.alternate!==null&&jt.delete(De.key===null?fe:De.key),X=f(De,X,fe),we===null?Qt=De:we.sibling=De,we=De);return e&&jt.forEach(function(qS){return n(Z,qS)}),ye&&ia(Z,fe),Qt}function Xe(Z,X,$,mt){if(typeof $=="object"&&$!==null&&$.type===L&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case E:t:{for(var Qt=$.key;X!==null;){if(X.key===Qt){if(Qt=$.type,Qt===L){if(X.tag===7){a(Z,X.sibling),mt=u(X,$.props.children),mt.return=Z,Z=mt;break t}}else if(X.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===y&&Rs(Qt)===X.type){a(Z,X.sibling),mt=u(X,$.props),go(mt,$),mt.return=Z,Z=mt;break t}a(Z,X);break}else n(Z,X);X=X.sibling}$.type===L?(mt=ys($.props.children,Z.mode,mt,$.key),mt.return=Z,Z=mt):(mt=_l($.type,$.key,$.props,null,Z.mode,mt),go(mt,$),mt.return=Z,Z=mt)}return _(Z);case T:t:{for(Qt=$.key;X!==null;){if(X.key===Qt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){a(Z,X.sibling),mt=u(X,$.children||[]),mt.return=Z,Z=mt;break t}else{a(Z,X);break}else n(Z,X);X=X.sibling}mt=bu($,Z.mode,mt),mt.return=Z,Z=mt}return _(Z);case y:return $=Rs($),Xe(Z,X,$,mt)}if(q($))return qt(Z,X,$,mt);if(W($)){if(Qt=W($),typeof Qt!="function")throw Error(s(150));return $=Qt.call($),te(Z,X,$,mt)}if(typeof $.then=="function")return Xe(Z,X,bl($),mt);if($.$$typeof===D)return Xe(Z,X,Sl(Z,$),mt);Tl(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(a(Z,X.sibling),mt=u(X,$),mt.return=Z,Z=mt):(a(Z,X),mt=Eu($,Z.mode,mt),mt.return=Z,Z=mt),_(Z)):a(Z,X)}return function(Z,X,$,mt){try{mo=0;var Qt=Xe(Z,X,$,mt);return ur=null,Qt}catch(jt){if(jt===cr||jt===yl)throw jt;var we=ai(29,jt,null,Z.mode);return we.lanes=mt,we.return=Z,we}finally{}}}var ws=nm(!0),im=nm(!1),Ga=!1;function Bu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Iu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ha(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Va(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=gl(e),Gp(e,null,a),n}return ml(e,r,n,a),gl(e)}function _o(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,di(e,a)}}function zu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Fu=!1;function vo(){if(Fu){var e=lr;if(e!==null)throw e}}function xo(e,n,a,r){Fu=!1;var u=e.updateQueue;Ga=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var H=C,tt=H.next;H.next=null,_===null?f=tt:_.next=tt,_=H;var ht=e.alternate;ht!==null&&(ht=ht.updateQueue,C=ht.lastBaseUpdate,C!==_&&(C===null?ht.firstBaseUpdate=tt:C.next=tt,ht.lastBaseUpdate=H))}if(f!==null){var _t=u.baseState;_=0,ht=tt=H=null,C=f;do{var at=C.lane&-536870913,lt=at!==C.lane;if(lt?(Se&at)===at:(r&at)===at){at!==0&&at===or&&(Fu=!0),ht!==null&&(ht=ht.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var qt=e,te=C;at=n;var Xe=a;switch(te.tag){case 1:if(qt=te.payload,typeof qt=="function"){_t=qt.call(Xe,_t,at);break t}_t=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=te.payload,at=typeof qt=="function"?qt.call(Xe,_t,at):qt,at==null)break t;_t=M({},_t,at);break t;case 2:Ga=!0}}at=C.callback,at!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[at]:lt.push(at))}else lt={lane:at,tag:C.tag,payload:C.payload,callback:C.callback,next:null},ht===null?(tt=ht=lt,H=_t):ht=ht.next=lt,_|=at;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;lt=C,C=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ht===null&&(H=_t),u.baseState=H,u.firstBaseUpdate=tt,u.lastBaseUpdate=ht,f===null&&(u.shared.lanes=0),Ya|=_,e.lanes=_,e.memoizedState=_t}}function am(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function sm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)am(a[e],n)}var fr=I(null),Al=I(0);function rm(e,n){e=pa,vt(Al,e),vt(fr,n),pa=e|n.baseLanes}function Gu(){vt(Al,pa),vt(fr,fr.current)}function Hu(){pa=Al.current,J(fr),J(Al)}var si=I(null),xi=null;function ka(e){var n=e.alternate;vt(fn,fn.current&1),vt(si,e),xi===null&&(n===null||fr.current!==null||n.memoizedState!==null)&&(xi=e)}function Vu(e){vt(fn,fn.current),vt(si,e),xi===null&&(xi=e)}function om(e){e.tag===22?(vt(fn,fn.current),vt(si,e),xi===null&&(xi=e)):Xa()}function Xa(){vt(fn,fn.current),vt(si,si.current)}function ri(e){J(si),xi===e&&(xi=null),J(fn)}var fn=I(0);function Rl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Zf(a)||Kf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ra=0,ce=null,Ve=null,_n=null,Cl=!1,hr=!1,Ds=!1,wl=0,So=0,dr=null,Bx=0;function sn(){throw Error(s(321))}function ku(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ii(e[a],n[a]))return!1;return!0}function Xu(e,n,a,r,u,f){return ra=f,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?Xm:rf,Ds=!1,f=a(r,u),Ds=!1,hr&&(f=cm(n,a,r,u)),lm(e),f}function lm(e){B.H=Eo;var n=Ve!==null&&Ve.next!==null;if(ra=0,_n=Ve=ce=null,Cl=!1,So=0,dr=null,n)throw Error(s(300));e===null||vn||(e=e.dependencies,e!==null&&xl(e)&&(vn=!0))}function cm(e,n,a,r){ce=e;var u=0;do{if(hr&&(dr=null),So=0,hr=!1,25<=u)throw Error(s(301));if(u+=1,_n=Ve=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=Wm,f=n(a,r)}while(hr);return f}function Ix(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?Mo(n):n,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(ce.flags|=1024),n}function Wu(){var e=wl!==0;return wl=0,e}function qu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Yu(e){if(Cl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Cl=!1}ra=0,_n=Ve=ce=null,hr=!1,So=wl=0,dr=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?ce.memoizedState=_n=e:_n=_n.next=e,_n}function hn(){if(Ve===null){var e=ce.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var n=_n===null?ce.memoizedState:_n.next;if(n!==null)_n=n,Ve=e;else{if(e===null)throw ce.alternate===null?Error(s(467)):Error(s(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},_n===null?ce.memoizedState=_n=e:_n=_n.next=e}return _n}function Dl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mo(e){var n=So;return So+=1,dr===null&&(dr=[]),e=$p(dr,e,n),n=ce,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?Xm:rf),e}function Ul(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Mo(e);if(e.$$typeof===D)return Ln(e)}throw Error(s(438,String(e)))}function ju(e){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Dl(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=V;return n.index++,a}function oa(e,n){return typeof n=="function"?n(e):n}function Ll(e){var n=hn();return Zu(n,Ve,e)}function Zu(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var C=_=null,H=null,tt=n,ht=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(Se&_t)===_t:(ra&_t)===_t){var at=tt.revertLane;if(at===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===or&&(ht=!0);else if((ra&at)===at){tt=tt.next,at===or&&(ht=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(C=H=_t,_=f):H=H.next=_t,ce.lanes|=at,Ya|=at;_t=tt.action,Ds&&a(f,_t),f=tt.hasEagerState?tt.eagerState:a(f,_t)}else at={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(C=H=at,_=f):H=H.next=at,ce.lanes|=_t,Ya|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(H===null?_=f:H.next=C,!ii(f,e.memoizedState)&&(vn=!0,ht&&(a=lr,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=H,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ku(e){var n=hn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);ii(f,n.memoizedState)||(vn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function um(e,n,a){var r=ce,u=hn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Ve||u).memoizedState,a);if(_&&(u.memoizedState=a,vn=!0),u=u.queue,$u(dm.bind(null,r,u,e),[e]),u.getSnapshot!==n||_||_n!==null&&_n.memoizedState.tag&1){if(r.flags|=2048,pr(9,{destroy:void 0},hm.bind(null,r,u,a,n),null),Ye===null)throw Error(s(349));f||(ra&127)!==0||fm(r,n,a)}return a}function fm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=Dl(),ce.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function hm(e,n,a,r){n.value=a,n.getSnapshot=r,pm(n)&&mm(e)}function dm(e,n,a){return a(function(){pm(n)&&mm(e)})}function pm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ii(e,a)}catch{return!0}}function mm(e){var n=Ms(e,2);n!==null&&Jn(n,e,2)}function Qu(e){var n=Xn();if(typeof e=="function"){var a=e;if(e=a(),Ds){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:e},n}function gm(e,n,a,r){return e.baseState=a,Zu(e,Ve,typeof r=="function"?r:oa)}function zx(e,n,a,r,u){if(Pl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};B.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,_m(n,f)):(f.next=a.next,n.pending=a.next=f)}}function _m(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=B.T,_={};B.T=_;try{var C=a(u,r),H=B.S;H!==null&&H(_,C),vm(e,n,C)}catch(tt){Ju(e,n,tt)}finally{f!==null&&_.types!==null&&(f.types=_.types),B.T=f}}else try{f=a(u,r),vm(e,n,f)}catch(tt){Ju(e,n,tt)}}function vm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){xm(e,n,r)},function(r){return Ju(e,n,r)}):xm(e,n,a)}function xm(e,n,a){n.status="fulfilled",n.value=a,Sm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,_m(e,a)))}function Ju(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Sm(n),n=n.next;while(n!==r)}e.action=null}function Sm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Mm(e,n){return n}function ym(e,n){if(ye){var a=Ye.formState;if(a!==null){t:{var r=ce;if(ye){if(Ze){e:{for(var u=Ze,f=vi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Si(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ze=Si(u.nextSibling),r=u.data==="F!";break t}}za(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mm,lastRenderedState:n},a.queue=r,a=Hm.bind(null,ce,r),r.dispatch=a,r=Qu(!1),f=sf.bind(null,ce,!1,r.queue),r=Xn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=zx.bind(null,ce,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function Em(e){var n=hn();return bm(n,Ve,e)}function bm(e,n,a){if(n=Zu(e,n,Mm)[0],e=Ll(oa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Mo(n)}catch(_){throw _===cr?yl:_}else r=n;n=hn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,pr(9,{destroy:void 0},Fx.bind(null,u,a),null)),[r,f,e]}function Fx(e,n){e.action=n}function Tm(e){var n=hn(),a=Ve;if(a!==null)return bm(n,a,e);hn(),n=n.memoizedState,a=hn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function pr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=ce.updateQueue,n===null&&(n=Dl(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Am(){return hn().memoizedState}function Nl(e,n,a,r){var u=Xn();ce.flags|=e,u.memoizedState=pr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Ol(e,n,a,r){var u=hn();r=r===void 0?null:r;var f=u.memoizedState.inst;Ve!==null&&r!==null&&ku(r,Ve.memoizedState.deps)?u.memoizedState=pr(n,f,a,r):(ce.flags|=e,u.memoizedState=pr(1|n,f,a,r))}function Rm(e,n){Nl(8390656,8,e,n)}function $u(e,n){Ol(2048,8,e,n)}function Gx(e){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=Dl(),ce.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Cm(e){var n=hn().memoizedState;return Gx({ref:n,nextImpl:e}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function wm(e,n){return Ol(4,2,e,n)}function Dm(e,n){return Ol(4,4,e,n)}function Um(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Lm(e,n,a){a=a!=null?a.concat([e]):null,Ol(4,4,Um.bind(null,n,e),a)}function tf(){}function Nm(e,n){var a=hn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&ku(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Om(e,n){var a=hn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&ku(n,r[1]))return r[0];if(r=e(),Ds){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r}function ef(e,n,a){return a===void 0||(ra&1073741824)!==0&&(Se&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=P0(),ce.lanes|=e,Ya|=e,a)}function Pm(e,n,a,r){return ii(a,n)?a:fr.current!==null?(e=ef(e,a,r),ii(e,n)||(vn=!0),e):(ra&42)===0||(ra&1073741824)!==0&&(Se&261930)===0?(vn=!0,e.memoizedState=a):(e=P0(),ce.lanes|=e,Ya|=e,n)}function Bm(e,n,a,r,u){var f=G.p;G.p=f!==0&&8>f?f:8;var _=B.T,C={};B.T=C,sf(e,!1,n,a);try{var H=u(),tt=B.S;if(tt!==null&&tt(C,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ht=Px(H,r);yo(e,n,ht,ci(e))}else yo(e,n,r,ci(e))}catch(_t){yo(e,n,{then:function(){},status:"rejected",reason:_t},ci())}finally{G.p=f,_!==null&&C.types!==null&&(_.types=C.types),B.T=_}}function Hx(){}function nf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Im(e).queue;Bm(e,u,n,rt,a===null?Hx:function(){return zm(e),a(r)})}function Im(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:rt,baseState:rt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:rt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zm(e){var n=Im(e);n.next===null&&(n=e.alternate.memoizedState),yo(e,n.next.queue,{},ci())}function af(){return Ln(Fo)}function Fm(){return hn().memoizedState}function Gm(){return hn().memoizedState}function Vx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();e=Ha(a);var r=Va(n,e,a);r!==null&&(Jn(r,n,a),_o(r,n,a)),n={cache:Lu()},e.payload=n;return}n=n.return}}function kx(e,n,a){var r=ci();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pl(e)?Vm(n,a):(a=Mu(e,n,a,r),a!==null&&(Jn(a,e,r),km(a,n,r)))}function Hm(e,n,a){var r=ci();yo(e,n,a,r)}function yo(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pl(e))Vm(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,C=f(_,a);if(u.hasEagerState=!0,u.eagerState=C,ii(C,_))return ml(e,n,u,0),Ye===null&&pl(),!1}catch{}finally{}if(a=Mu(e,n,u,r),a!==null)return Jn(a,e,r),km(a,n,r),!0}return!1}function sf(e,n,a,r){if(r={lane:2,revertLane:If(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Pl(e)){if(n)throw Error(s(479))}else n=Mu(e,a,r,2),n!==null&&Jn(n,e,2)}function Pl(e){var n=e.alternate;return e===ce||n!==null&&n===ce}function Vm(e,n){hr=Cl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function km(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,di(e,a)}}var Eo={readContext:Ln,use:Ul,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn};Eo.useEffectEvent=sn;var Xm={readContext:Ln,use:Ul,useCallback:function(e,n){return Xn().memoizedState=[e,n===void 0?null:n],e},useContext:Ln,useEffect:Rm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Nl(4194308,4,Um.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Nl(4194308,4,e,n)},useInsertionEffect:function(e,n){Nl(4,2,e,n)},useMemo:function(e,n){var a=Xn();n=n===void 0?null:n;var r=e();if(Ds){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Xn();if(a!==void 0){var u=a(n);if(Ds){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=kx.bind(null,ce,e),[r.memoizedState,e]},useRef:function(e){var n=Xn();return e={current:e},n.memoizedState=e},useState:function(e){e=Qu(e);var n=e.queue,a=Hm.bind(null,ce,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:tf,useDeferredValue:function(e,n){var a=Xn();return ef(a,e,n)},useTransition:function(){var e=Qu(!1);return e=Bm.bind(null,ce,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=ce,u=Xn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ye===null)throw Error(s(349));(Se&127)!==0||fm(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Rm(dm.bind(null,r,f,e),[e]),r.flags|=2048,pr(9,{destroy:void 0},hm.bind(null,r,f,a,n),null),a},useId:function(){var e=Xn(),n=Ye.identifierPrefix;if(ye){var a=Fi,r=zi;a=(r&~(1<<32-Pt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=wl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Bx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:af,useFormState:ym,useActionState:ym,useOptimistic:function(e){var n=Xn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sf.bind(null,ce,!0,a),a.dispatch=n,[e,n]},useMemoCache:ju,useCacheRefresh:function(){return Xn().memoizedState=Vx.bind(null,ce)},useEffectEvent:function(e){var n=Xn(),a={impl:e};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},rf={readContext:Ln,use:Ul,useCallback:Nm,useContext:Ln,useEffect:$u,useImperativeHandle:Lm,useInsertionEffect:wm,useLayoutEffect:Dm,useMemo:Om,useReducer:Ll,useRef:Am,useState:function(){return Ll(oa)},useDebugValue:tf,useDeferredValue:function(e,n){var a=hn();return Pm(a,Ve.memoizedState,e,n)},useTransition:function(){var e=Ll(oa)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Mo(e),n]},useSyncExternalStore:um,useId:Fm,useHostTransitionStatus:af,useFormState:Em,useActionState:Em,useOptimistic:function(e,n){var a=hn();return gm(a,Ve,e,n)},useMemoCache:ju,useCacheRefresh:Gm};rf.useEffectEvent=Cm;var Wm={readContext:Ln,use:Ul,useCallback:Nm,useContext:Ln,useEffect:$u,useImperativeHandle:Lm,useInsertionEffect:wm,useLayoutEffect:Dm,useMemo:Om,useReducer:Ku,useRef:Am,useState:function(){return Ku(oa)},useDebugValue:tf,useDeferredValue:function(e,n){var a=hn();return Ve===null?ef(a,e,n):Pm(a,Ve.memoizedState,e,n)},useTransition:function(){var e=Ku(oa)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Mo(e),n]},useSyncExternalStore:um,useId:Fm,useHostTransitionStatus:af,useFormState:Tm,useActionState:Tm,useOptimistic:function(e,n){var a=hn();return Ve!==null?gm(a,Ve,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ju,useCacheRefresh:Gm};Wm.useEffectEvent=Cm;function of(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var lf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=ci(),u=Ha(r);u.payload=n,a!=null&&(u.callback=a),n=Va(e,u,r),n!==null&&(Jn(n,e,r),_o(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=ci(),u=Ha(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(e,u,r),n!==null&&(Jn(n,e,r),_o(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ci(),r=Ha(a);r.tag=2,n!=null&&(r.callback=n),n=Va(e,r,a),n!==null&&(Jn(n,e,a),_o(n,e,a))}};function qm(e,n,a,r,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!lo(a,r)||!lo(u,f):!0}function Ym(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&lf.enqueueReplaceState(n,n.state,null)}function Us(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=M({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function jm(e){dl(e)}function Zm(e){console.error(e)}function Km(e){dl(e)}function Bl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Qm(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function cf(e,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){Bl(e,n)},a}function Jm(e){return e=Ha(e),e.tag=3,e}function $m(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){Qm(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){Qm(n,a,r),typeof u!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})})}function Xx(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&rr(n,a,u,!0),a=si.current,a!==null){switch(a.tag){case 31:case 13:return xi===null?jl():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===El?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Of(e,r,u)),!1;case 22:return a.flags|=65536,r===El?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Of(e,r,u)),!1}throw Error(s(435,a.tag))}return Of(e,r,u),jl(),!1}if(ye)return n=si.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Ru&&(e=Error(s(422),{cause:r}),fo(mi(e,a)))):(r!==Ru&&(n=Error(s(423),{cause:r}),fo(mi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=mi(r,a),u=cf(e.stateNode,r,u),zu(e,u),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=mi(f,a),Uo===null?Uo=[f]:Uo.push(f),rn!==4&&(rn=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=cf(a.stateNode,r,e),zu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ja===null||!ja.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Jm(u),$m(u,e,a,r),zu(a,u),!1}a=a.return}while(a!==null);return!1}var uf=Error(s(461)),vn=!1;function Nn(e,n,a,r){n.child=e===null?im(n,null,a,r):ws(n,e.child,a,r)}function t0(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var C in r)C!=="ref"&&(_[C]=r[C])}else _=r;return Ts(n),r=Xu(e,n,a,_,f,u),C=Wu(),e!==null&&!vn?(qu(e,n,u),la(e,n,u)):(ye&&C&&Tu(n),n.flags|=1,Nn(e,n,r,u),n.child)}function e0(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!yu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,n0(e,n,f,r,u)):(e=_l(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!vf(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:lo,a(_,r)&&e.ref===n.ref)return la(e,n,u)}return n.flags|=1,e=na(f,r),e.ref=n.ref,e.return=n,n.child=e}function n0(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(lo(f,r)&&e.ref===n.ref)if(vn=!1,n.pendingProps=r=f,vf(e,u))(e.flags&131072)!==0&&(vn=!0);else return n.lanes=e.lanes,la(e,n,u)}return ff(e,n,a,r,u)}function i0(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return a0(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ml(n,f!==null?f.cachePool:null),f!==null?rm(n,f):Gu(),om(n);else return r=n.lanes=536870912,a0(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Ml(n,f.cachePool),rm(n,f),Xa(),n.memoizedState=null):(e!==null&&Ml(n,null),Gu(),Xa());return Nn(e,n,u,a),n.child}function bo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function a0(e,n,a,r,u){var f=Ou();return f=f===null?null:{parent:gn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Ml(n,null),Gu(),om(n),e!==null&&rr(e,n,r,!0),n.childLanes=u,null}function Il(e,n){return n=Fl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function s0(e,n,a){return ws(n,e.child,null,a),e=Il(n,n.pendingProps),e.flags|=2,ri(n),n.memoizedState=null,e}function Wx(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ye){if(r.mode==="hidden")return e=Il(n,r),n.lanes=536870912,bo(null,e);if(Vu(n),(e=Ze)?(e=_g(e,vi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ba!==null?{id:zi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Vp(e),a.return=n,n.child=a,Un=n,Ze=null)):e=null,e===null)throw za(n);return n.lanes=536870912,null}return Il(n,r)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(Vu(n),u)if(n.flags&256)n.flags&=-257,n=s0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(vn||rr(e,n,a,!1),u=(a&e.childLanes)!==0,vn||u){if(r=Ye,r!==null&&(_=ti(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ms(e,_),Jn(r,e,_),uf;jl(),n=s0(e,n,a)}else e=f.treeContext,Ze=Si(_.nextSibling),Un=n,ye=!0,Ia=null,vi=!1,e!==null&&Wp(n,e),n=Il(n,r),n.flags|=4096;return n}return e=na(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function zl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ff(e,n,a,r,u){return Ts(n),a=Xu(e,n,a,r,void 0,u),r=Wu(),e!==null&&!vn?(qu(e,n,u),la(e,n,u)):(ye&&r&&Tu(n),n.flags|=1,Nn(e,n,a,u),n.child)}function r0(e,n,a,r,u,f){return Ts(n),n.updateQueue=null,a=cm(n,r,a,u),lm(e),r=Wu(),e!==null&&!vn?(qu(e,n,f),la(e,n,f)):(ye&&r&&Tu(n),n.flags|=1,Nn(e,n,a,f),n.child)}function o0(e,n,a,r,u){if(Ts(n),n.stateNode===null){var f=nr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Ln(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=lf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Bu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Ln(_):nr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(of(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&lf.enqueueReplaceState(f,f.state,null),xo(n,r,f,u),vo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var C=n.memoizedProps,H=Us(a,C);f.props=H;var tt=f.context,ht=a.contextType;_=nr,typeof ht=="object"&&ht!==null&&(_=Ln(ht));var _t=a.getDerivedStateFromProps;ht=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,ht||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||tt!==_)&&Ym(n,f,r,_),Ga=!1;var at=n.memoizedState;f.state=at,xo(n,r,f,u),vo(),tt=n.memoizedState,C||at!==tt||Ga?(typeof _t=="function"&&(of(n,a,_t,r),tt=n.memoizedState),(H=Ga||qm(n,a,H,r,at,tt,_))?(ht||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=_,r=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Iu(e,n),_=n.memoizedProps,ht=Us(a,_),f.props=ht,_t=n.pendingProps,at=f.context,tt=a.contextType,H=nr,typeof tt=="object"&&tt!==null&&(H=Ln(tt)),C=a.getDerivedStateFromProps,(tt=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==_t||at!==H)&&Ym(n,f,r,H),Ga=!1,at=n.memoizedState,f.state=at,xo(n,r,f,u),vo();var lt=n.memoizedState;_!==_t||at!==lt||Ga||e!==null&&e.dependencies!==null&&xl(e.dependencies)?(typeof C=="function"&&(of(n,a,C,r),lt=n.memoizedState),(ht=Ga||qm(n,a,ht,r,at,lt,H)||e!==null&&e.dependencies!==null&&xl(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,lt,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,lt,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&at===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&at===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),f.props=r,f.state=lt,f.context=H,r=ht):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&at===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&at===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,zl(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=ws(n,e.child,null,u),n.child=ws(n,null,a,u)):Nn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=la(e,n,u),e}function l0(e,n,a,r){return Es(),n.flags|=256,Nn(e,n,a,r),n.child}var hf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function df(e){return{baseLanes:e,cachePool:Qp()}}function pf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=li),e}function c0(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(fn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(ye){if(u?ka(n):Xa(),(e=Ze)?(e=_g(e,vi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ba!==null?{id:zi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Vp(e),a.return=n,n.child=a,Un=n,Ze=null)):e=null,e===null)throw za(n);return Kf(e)?n.lanes=32:n.lanes=536870912,null}var C=r.children;return r=r.fallback,u?(Xa(),u=n.mode,C=Fl({mode:"hidden",children:C},u),r=ys(r,u,a,null),C.return=n,r.return=n,C.sibling=r,n.child=C,r=n.child,r.memoizedState=df(a),r.childLanes=pf(e,_,a),n.memoizedState=hf,bo(null,r)):(ka(n),mf(n,C))}var H=e.memoizedState;if(H!==null&&(C=H.dehydrated,C!==null)){if(f)n.flags&256?(ka(n),n.flags&=-257,n=gf(e,n,a)):n.memoizedState!==null?(Xa(),n.child=e.child,n.flags|=128,n=null):(Xa(),C=r.fallback,u=n.mode,r=Fl({mode:"visible",children:r.children},u),C=ys(C,u,a,null),C.flags|=2,r.return=n,C.return=n,r.sibling=C,n.child=r,ws(n,e.child,null,a),r=n.child,r.memoizedState=df(a),r.childLanes=pf(e,_,a),n.memoizedState=hf,n=bo(null,r));else if(ka(n),Kf(C)){if(_=C.nextSibling&&C.nextSibling.dataset,_)var tt=_.dgst;_=tt,r=Error(s(419)),r.stack="",r.digest=_,fo({value:r,source:null,stack:null}),n=gf(e,n,a)}else if(vn||rr(e,n,a,!1),_=(a&e.childLanes)!==0,vn||_){if(_=Ye,_!==null&&(r=ti(_,a),r!==0&&r!==H.retryLane))throw H.retryLane=r,Ms(e,r),Jn(_,e,r),uf;Zf(C)||jl(),n=gf(e,n,a)}else Zf(C)?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,Ze=Si(C.nextSibling),Un=n,ye=!0,Ia=null,vi=!1,e!==null&&Wp(n,e),n=mf(n,r.children),n.flags|=4096);return n}return u?(Xa(),C=r.fallback,u=n.mode,H=e.child,tt=H.sibling,r=na(H,{mode:"hidden",children:r.children}),r.subtreeFlags=H.subtreeFlags&65011712,tt!==null?C=na(tt,C):(C=ys(C,u,a,null),C.flags|=2),C.return=n,r.return=n,r.sibling=C,n.child=r,bo(null,r),r=n.child,C=e.child.memoizedState,C===null?C=df(a):(u=C.cachePool,u!==null?(H=gn._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=Qp(),C={baseLanes:C.baseLanes|a,cachePool:u}),r.memoizedState=C,r.childLanes=pf(e,_,a),n.memoizedState=hf,bo(e.child,r)):(ka(n),a=e.child,e=a.sibling,a=na(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function mf(e,n){return n=Fl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Fl(e,n){return e=ai(22,e,null,n),e.lanes=0,e}function gf(e,n,a){return ws(n,e.child,null,a),e=mf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function u0(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Du(e.return,n,a)}function _f(e,n,a,r,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function f0(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=fn.current,C=(_&2)!==0;if(C?(_=_&1|2,n.flags|=128):_&=1,vt(fn,_),Nn(e,n,r,a),r=ye?uo:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&u0(e,a,n);else if(e.tag===19)u0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Rl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),_f(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Rl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}_f(n,!0,a,null,f,r);break;case"together":_f(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function la(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(rr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=na(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=na(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function vf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&xl(e)))}function qx(e,n,a){switch(n.tag){case 3:Et(n,n.stateNode.containerInfo),Fa(n,gn,e.memoizedState.cache),Es();break;case 27:case 5:ee(n);break;case 4:Et(n,n.stateNode.containerInfo);break;case 10:Fa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(ka(n),n.flags|=128,null):(a&n.child.childLanes)!==0?c0(e,n,a):(ka(n),e=la(e,n,a),e!==null?e.sibling:null);ka(n);break;case 19:var u=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(rr(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return f0(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),vt(fn,fn.current),r)break;return null;case 22:return n.lanes=0,i0(e,n,a,n.pendingProps);case 24:Fa(n,gn,e.memoizedState.cache)}return la(e,n,a)}function h0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)vn=!0;else{if(!vf(e,a)&&(n.flags&128)===0)return vn=!1,qx(e,n,a);vn=(e.flags&131072)!==0}else vn=!1,ye&&(n.flags&1048576)!==0&&Xp(n,uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Rs(n.elementType),n.type=e,typeof e=="function")yu(e)?(r=Us(e,r),n.tag=1,n=o0(null,n,e,r,a)):(n.tag=0,n=ff(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===U){n.tag=11,n=t0(null,n,e,r,a);break t}else if(u===P){n.tag=14,n=e0(null,n,e,r,a);break t}}throw n=ct(e)||e,Error(s(306,n,""))}}return n;case 0:return ff(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Us(r,n.pendingProps),o0(e,n,r,u,a);case 3:t:{if(Et(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Iu(e,n),xo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Fa(n,gn,r),r!==f.cache&&Uu(n,[gn],a,!0),vo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=l0(e,n,r,a);break t}else if(r!==u){u=mi(Error(s(424)),n),fo(u),n=l0(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=Si(e.firstChild),Un=n,ye=!0,Ia=null,vi=!0,a=im(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Es(),r===u){n=la(e,n,a);break t}Nn(e,n,r,a)}n=n.child}return n;case 26:return zl(e,n),e===null?(a=Eg(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(a=n.type,e=n.pendingProps,r=ec(st.current).createElement(a),r[un]=n,r[Dn]=e,On(r,a,e),mn(r),n.stateNode=r):n.memoizedState=Eg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ee(n),e===null&&ye&&(r=n.stateNode=Sg(n.type,n.pendingProps,st.current),Un=n,vi=!0,u=Ze,Ja(n.type)?(Qf=u,Ze=Si(r.firstChild)):Ze=u),Nn(e,n,n.pendingProps.children,a),zl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ye&&((u=r=Ze)&&(r=yS(r,n.type,n.pendingProps,vi),r!==null?(n.stateNode=r,Un=n,Ze=Si(r.firstChild),vi=!1,u=!0):u=!1),u||za(n)),ee(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,r=f.children,qf(u,f)?r=null:_!==null&&qf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Xu(e,n,Ix,null,null,a),Fo._currentValue=u),zl(e,n),Nn(e,n,r,a),n.child;case 6:return e===null&&ye&&((e=a=Ze)&&(a=ES(a,n.pendingProps,vi),a!==null?(n.stateNode=a,Un=n,Ze=null,e=!0):e=!1),e||za(n)),null;case 13:return c0(e,n,a);case 4:return Et(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=ws(n,null,r,a):Nn(e,n,r,a),n.child;case 11:return t0(e,n,n.type,n.pendingProps,a);case 7:return Nn(e,n,n.pendingProps,a),n.child;case 8:return Nn(e,n,n.pendingProps.children,a),n.child;case 12:return Nn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,Fa(n,n.type,r.value),Nn(e,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,Ts(n),u=Ln(u),r=r(u),n.flags|=1,Nn(e,n,r,a),n.child;case 14:return e0(e,n,n.type,n.pendingProps,a);case 15:return n0(e,n,n.type,n.pendingProps,a);case 19:return f0(e,n,a);case 31:return Wx(e,n,a);case 22:return i0(e,n,a,n.pendingProps);case 24:return Ts(n),r=Ln(gn),e===null?(u=Ou(),u===null&&(u=Ye,f=Lu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Bu(n),Fa(n,gn,u)):((e.lanes&a)!==0&&(Iu(e,n),xo(n,null,null,a),vo()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Fa(n,gn,r)):(r=f.cache,Fa(n,gn,r),r!==u.cache&&Uu(n,[gn],a,!0))),Nn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ca(e){e.flags|=4}function xf(e,n,a,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(F0())e.flags|=8192;else throw Cs=El,Pu}else e.flags&=-16777217}function d0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Cg(n))if(F0())e.flags|=8192;else throw Cs=El,Pu}function Gl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?St():536870912,e.lanes|=n,vr|=n)}function To(e,n){if(!ye)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function Yx(e,n,a){var r=n.pendingProps;switch(Au(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),sa(gn),Ht(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(sr(n)?ca(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Cu())),Ke(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(ca(n),f!==null?(Ke(n),d0(n,f)):(Ke(n),xf(n,u,null,r,a))):f?f!==e.memoizedState?(ca(n),Ke(n),d0(n,f)):(Ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&ca(n),Ke(n),xf(n,u,e,r,a)),null;case 27:if($t(n),a=st.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),null}e=At.current,sr(n)?qp(n):(e=Sg(u,r,a),n.stateNode=e,ca(n))}return Ke(n),null;case 5:if($t(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),null}if(f=At.current,sr(n))qp(n);else{var _=ec(st.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[un]=n,f[Dn]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(On(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ca(n)}}return Ke(n),xf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&ca(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=st.current,sr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=Un,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[un]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||cg(e.nodeValue,a)),e||za(n,!0)}else e=ec(e).createTextNode(r),e[un]=n,n.stateNode=e}return Ke(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=sr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[un]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),e=!1}else a=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ke(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=sr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[un]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),u=!1}else u=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Gl(n,n.updateQueue),Ke(n),null);case 4:return Ht(),e===null&&Hf(n.stateNode.containerInfo),Ke(n),null;case 10:return sa(n.type),Ke(n),null;case 19:if(J(fn),r=n.memoizedState,r===null)return Ke(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)To(r,!1);else{if(rn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Rl(e),f!==null){for(n.flags|=128,To(r,!1),e=f.updateQueue,n.updateQueue=e,Gl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Hp(a,e),a=a.sibling;return vt(fn,fn.current&1|2),ye&&ia(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&Rt()>Wl&&(n.flags|=128,u=!0,To(r,!1),n.lanes=4194304)}else{if(!u)if(e=Rl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Gl(n,e),To(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!ye)return Ke(n),null}else 2*Rt()-r.renderingStartTime>Wl&&a!==536870912&&(n.flags|=128,u=!0,To(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Rt(),e.sibling=null,a=fn.current,vt(fn,u?a&1|2:a&1),ye&&ia(n,r.treeForkCount),e):(Ke(n),null);case 22:case 23:return ri(n),Hu(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&Gl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&J(As),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),sa(gn),Ke(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function jx(e,n){switch(Au(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return sa(gn),Ht(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return $t(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(s(340));Es()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ri(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Es()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return J(fn),null;case 4:return Ht(),null;case 10:return sa(n.type),null;case 22:case 23:return ri(n),Hu(),e!==null&&J(As),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return sa(gn),null;case 25:return null;default:return null}}function p0(e,n){switch(Au(n),n.tag){case 3:sa(gn),Ht();break;case 26:case 27:case 5:$t(n);break;case 4:Ht();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:J(fn);break;case 10:sa(n.type);break;case 22:case 23:ri(n),Hu(),e!==null&&J(As);break;case 24:sa(gn)}}function Ao(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(C){Fe(n,n.return,C)}}function Wa(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var _=r.inst,C=_.destroy;if(C!==void 0){_.destroy=void 0,u=n;var H=a,tt=C;try{tt()}catch(ht){Fe(u,H,ht)}}}r=r.next}while(r!==f)}}catch(ht){Fe(n,n.return,ht)}}function m0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{sm(n,a)}catch(r){Fe(e,e.return,r)}}}function g0(e,n,a){a.props=Us(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Fe(e,n,r)}}function Ro(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(u){Fe(e,n,u)}}function Gi(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Fe(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Fe(e,n,u)}else a.current=null}function _0(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Fe(e,e.return,u)}}function Sf(e,n,a){try{var r=e.stateNode;gS(r,e.type,a,n),r[Dn]=n}catch(u){Fe(e,e.return,u)}}function v0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ja(e.type)||e.tag===4}function Mf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||v0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ja(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yf(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ta));else if(r!==4&&(r===27&&Ja(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(yf(e,n,a),e=e.sibling;e!==null;)yf(e,n,a),e=e.sibling}function Hl(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Ja(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Hl(e,n,a),e=e.sibling;e!==null;)Hl(e,n,a),e=e.sibling}function x0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);On(n,r,a),n[un]=e,n[Dn]=a}catch(f){Fe(e,e.return,f)}}var ua=!1,xn=!1,Ef=!1,S0=typeof WeakSet=="function"?WeakSet:Set,An=null;function Zx(e,n){if(e=e.containerInfo,Xf=lc,e=Lp(e),mu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,C=-1,H=-1,tt=0,ht=0,_t=e,at=null;e:for(;;){for(var lt;_t!==a||u!==0&&_t.nodeType!==3||(C=_+u),_t!==f||r!==0&&_t.nodeType!==3||(H=_+r),_t.nodeType===3&&(_+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)at=_t,_t=lt;for(;;){if(_t===e)break e;if(at===a&&++tt===u&&(C=_),at===f&&++ht===r&&(H=_),(lt=_t.nextSibling)!==null)break;_t=at,at=_t.parentNode}_t=lt}a=C===-1||H===-1?null:{start:C,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wf={focusedElem:e,selectionRange:a},lc=!1,An=n;An!==null;)if(n=An,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,An=e;else for(;An!==null;){switch(n=An,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var qt=Us(a.type,u);e=r.getSnapshotBeforeUpdate(qt,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(te){Fe(a,a.return,te)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)jf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":jf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,An=e;break}An=n.return}}function M0(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ha(e,a),r&4&&Ao(5,a);break;case 1:if(ha(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Fe(a,a.return,_)}else{var u=Us(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Fe(a,a.return,_)}}r&64&&m0(a),r&512&&Ro(a,a.return);break;case 3:if(ha(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{sm(e,n)}catch(_){Fe(a,a.return,_)}}break;case 27:n===null&&r&4&&x0(a);case 26:case 5:ha(e,a),n===null&&r&4&&_0(a),r&512&&Ro(a,a.return);break;case 12:ha(e,a);break;case 31:ha(e,a),r&4&&b0(e,a);break;case 13:ha(e,a),r&4&&T0(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=aS.bind(null,a),bS(e,a))));break;case 22:if(r=a.memoizedState!==null||ua,!r){n=n!==null&&n.memoizedState!==null||xn,u=ua;var f=xn;ua=r,(xn=n)&&!f?da(e,a,(a.subtreeFlags&8772)!==0):ha(e,a),ua=u,xn=f}break;case 30:break;default:ha(e,a)}}function y0(e){var n=e.alternate;n!==null&&(e.alternate=null,y0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&to(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var en=null,jn=!1;function fa(e,n,a){for(a=a.child;a!==null;)E0(e,n,a),a=a.sibling}function E0(e,n,a){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(ut,a)}catch{}switch(a.tag){case 26:xn||Gi(a,n),fa(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:xn||Gi(a,n);var r=en,u=jn;Ja(a.type)&&(en=a.stateNode,jn=!1),fa(e,n,a),Bo(a.stateNode),en=r,jn=u;break;case 5:xn||Gi(a,n);case 6:if(r=en,u=jn,en=null,fa(e,n,a),en=r,jn=u,en!==null)if(jn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode)}catch(f){Fe(a,n,f)}else try{en.removeChild(a.stateNode)}catch(f){Fe(a,n,f)}break;case 18:en!==null&&(jn?(e=en,mg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ar(e)):mg(en,a.stateNode));break;case 4:r=en,u=jn,en=a.stateNode.containerInfo,jn=!0,fa(e,n,a),en=r,jn=u;break;case 0:case 11:case 14:case 15:Wa(2,a,n),xn||Wa(4,a,n),fa(e,n,a);break;case 1:xn||(Gi(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&g0(a,n,r)),fa(e,n,a);break;case 21:fa(e,n,a);break;case 22:xn=(r=xn)||a.memoizedState!==null,fa(e,n,a),xn=r;break;default:fa(e,n,a)}}function b0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ar(e)}catch(a){Fe(n,n.return,a)}}}function T0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ar(e)}catch(a){Fe(n,n.return,a)}}function Kx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new S0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new S0),n;default:throw Error(s(435,e.tag))}}function Vl(e,n){var a=Kx(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=sS.bind(null,e,r);r.then(u,u)}})}function Zn(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=e,_=n,C=_;t:for(;C!==null;){switch(C.tag){case 27:if(Ja(C.type)){en=C.stateNode,jn=!1;break t}break;case 5:en=C.stateNode,jn=!1;break t;case 3:case 4:en=C.stateNode.containerInfo,jn=!0;break t}C=C.return}if(en===null)throw Error(s(160));E0(f,_,u),en=null,jn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)A0(n,e),n=n.sibling}var wi=null;function A0(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Zn(n,e),Kn(e),r&4&&(Wa(3,e,e.return),Ao(3,e),Wa(5,e,e.return));break;case 1:Zn(n,e),Kn(e),r&512&&(xn||a===null||Gi(a,a.return)),r&64&&ua&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=wi;if(Zn(n,e),Kn(e),r&512&&(xn||a===null||Gi(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){t:{r=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Da]||f[un]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),On(f,r,a),f[un]=e,mn(f),r=f;break t;case"link":var _=Ag("link","href",u).get(r+(a.href||""));if(_){for(var C=0;C<_.length;C++)if(f=_[C],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(C,1);break e}}f=u.createElement(r),On(f,r,a),u.head.appendChild(f);break;case"meta":if(_=Ag("meta","content",u).get(r+(a.content||""))){for(C=0;C<_.length;C++)if(f=_[C],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(C,1);break e}}f=u.createElement(r),On(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[un]=e,mn(f),r=f}e.stateNode=r}else Rg(u,e.type,e.stateNode);else e.stateNode=Tg(u,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?Rg(u,e.type,e.stateNode):Tg(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&Sf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Zn(n,e),Kn(e),r&512&&(xn||a===null||Gi(a,a.return)),a!==null&&r&4&&Sf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Zn(n,e),Kn(e),r&512&&(xn||a===null||Gi(a,a.return)),e.flags&32){u=e.stateNode;try{ni(u,"")}catch(qt){Fe(e,e.return,qt)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,Sf(e,u,a!==null?a.memoizedProps:u)),r&1024&&(Ef=!0);break;case 6:if(Zn(n,e),Kn(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(qt){Fe(e,e.return,qt)}}break;case 3:if(ac=null,u=wi,wi=nc(n.containerInfo),Zn(n,e),wi=u,Kn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Ar(n.containerInfo)}catch(qt){Fe(e,e.return,qt)}Ef&&(Ef=!1,R0(e));break;case 4:r=wi,wi=nc(e.stateNode.containerInfo),Zn(n,e),Kn(e),wi=r;break;case 12:Zn(n,e),Kn(e);break;case 31:Zn(n,e),Kn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Vl(e,r)));break;case 13:Zn(n,e),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Xl=Rt()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Vl(e,r)));break;case 22:u=e.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,tt=ua,ht=xn;if(ua=tt||u,xn=ht||H,Zn(n,e),xn=ht,ua=tt,Kn(e),r&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||ua||xn||Ls(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(f=H.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{C=H.stateNode;var _t=H.memoizedProps.style,at=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;C.style.display=at==null||typeof at=="boolean"?"":(""+at).trim()}}catch(qt){Fe(H,H.return,qt)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(qt){Fe(H,H.return,qt)}}}else if(n.tag===18){if(a===null){H=n;try{var lt=H.stateNode;u?gg(lt,!0):gg(H.stateNode,!1)}catch(qt){Fe(H,H.return,qt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Vl(e,a))));break;case 19:Zn(n,e),Kn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Vl(e,r)));break;case 30:break;case 21:break;default:Zn(n,e),Kn(e)}}function Kn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(v0(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=Mf(e);Hl(e,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(ni(_,""),a.flags&=-33);var C=Mf(e);Hl(e,C,_);break;case 3:case 4:var H=a.stateNode.containerInfo,tt=Mf(e);yf(e,tt,H);break;default:throw Error(s(161))}}catch(ht){Fe(e,e.return,ht)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function R0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;R0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function ha(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)M0(e,n.alternate,n),n=n.sibling}function Ls(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Wa(4,n,n.return),Ls(n);break;case 1:Gi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&g0(n,n.return,a),Ls(n);break;case 27:Bo(n.stateNode);case 26:case 5:Gi(n,n.return),Ls(n);break;case 22:n.memoizedState===null&&Ls(n);break;case 30:Ls(n);break;default:Ls(n)}e=e.sibling}}function da(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:da(u,f,a),Ao(4,f);break;case 1:if(da(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Fe(r,r.return,tt)}if(r=f,u=r.updateQueue,u!==null){var C=r.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)am(H[u],C)}catch(tt){Fe(r,r.return,tt)}}a&&_&64&&m0(f),Ro(f,f.return);break;case 27:x0(f);case 26:case 5:da(u,f,a),a&&r===null&&_&4&&_0(f),Ro(f,f.return);break;case 12:da(u,f,a);break;case 31:da(u,f,a),a&&_&4&&b0(u,f);break;case 13:da(u,f,a),a&&_&4&&T0(u,f);break;case 22:f.memoizedState===null&&da(u,f,a),Ro(f,f.return);break;case 30:break;default:da(u,f,a)}n=n.sibling}}function bf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ho(a))}function Tf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ho(e))}function Di(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)C0(e,n,a,r),n=n.sibling}function C0(e,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Di(e,n,a,r),u&2048&&Ao(9,n);break;case 1:Di(e,n,a,r);break;case 3:Di(e,n,a,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ho(e)));break;case 12:if(u&2048){Di(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,_=f.id,C=f.onPostCommit;typeof C=="function"&&C(_,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Fe(n,n.return,H)}}else Di(e,n,a,r);break;case 31:Di(e,n,a,r);break;case 13:Di(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Di(e,n,a,r):Co(e,n):f._visibility&2?Di(e,n,a,r):(f._visibility|=2,mr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&bf(_,n);break;case 24:Di(e,n,a,r),u&2048&&Tf(n.alternate,n);break;default:Di(e,n,a,r)}}function mr(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,C=a,H=r,tt=_.flags;switch(_.tag){case 0:case 11:case 15:mr(f,_,C,H,u),Ao(8,_);break;case 23:break;case 22:var ht=_.stateNode;_.memoizedState!==null?ht._visibility&2?mr(f,_,C,H,u):Co(f,_):(ht._visibility|=2,mr(f,_,C,H,u)),u&&tt&2048&&bf(_.alternate,_);break;case 24:mr(f,_,C,H,u),u&&tt&2048&&Tf(_.alternate,_);break;default:mr(f,_,C,H,u)}n=n.sibling}}function Co(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:Co(a,r),u&2048&&bf(r.alternate,r);break;case 24:Co(a,r),u&2048&&Tf(r.alternate,r);break;default:Co(a,r)}n=n.sibling}}var wo=8192;function gr(e,n,a){if(e.subtreeFlags&wo)for(e=e.child;e!==null;)w0(e,n,a),e=e.sibling}function w0(e,n,a){switch(e.tag){case 26:gr(e,n,a),e.flags&wo&&e.memoizedState!==null&&BS(a,wi,e.memoizedState,e.memoizedProps);break;case 5:gr(e,n,a);break;case 3:case 4:var r=wi;wi=nc(e.stateNode.containerInfo),gr(e,n,a),wi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=wo,wo=16777216,gr(e,n,a),wo=r):gr(e,n,a));break;default:gr(e,n,a)}}function D0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Do(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];An=r,L0(r,e)}D0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)U0(e),e=e.sibling}function U0(e){switch(e.tag){case 0:case 11:case 15:Do(e),e.flags&2048&&Wa(9,e,e.return);break;case 3:Do(e);break;case 12:Do(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,kl(e)):Do(e);break;default:Do(e)}}function kl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];An=r,L0(r,e)}D0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),kl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kl(n));break;default:kl(n)}e=e.sibling}}function L0(e,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ho(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,An=r;else t:for(a=e;An!==null;){r=An;var u=r.sibling,f=r.return;if(y0(r),r===a){An=null;break t}if(u!==null){u.return=f,An=u;break t}An=f}}}var Qx={getCacheForType:function(e){var n=Ln(gn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Ln(gn).controller.signal}},Jx=typeof WeakMap=="function"?WeakMap:Map,Le=0,Ye=null,_e=null,Se=0,ze=0,oi=null,qa=!1,_r=!1,Af=!1,pa=0,rn=0,Ya=0,Ns=0,Rf=0,li=0,vr=0,Uo=null,Qn=null,Cf=!1,Xl=0,N0=0,Wl=1/0,ql=null,ja=null,En=0,Za=null,xr=null,ma=0,wf=0,Df=null,O0=null,Lo=0,Uf=null;function ci(){return(Le&2)!==0&&Se!==0?Se&-Se:B.T!==null?If():Qr()}function P0(){if(li===0)if((Se&536870912)===0||ye){var e=me;me<<=1,(me&3932160)===0&&(me=262144),li=e}else li=536870912;return e=si.current,e!==null&&(e.flags|=32),li}function Jn(e,n,a){(e===Ye&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(Sr(e,0),Ka(e,Se,li,!1)),ne(e,a),((Le&2)===0||e!==Ye)&&(e===Ye&&((Le&2)===0&&(Ns|=a),rn===4&&Ka(e,Se,li,!1)),Hi(e))}function B0(e,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||zt(e,n),u=r?eS(e,n):Nf(e,n,!0),f=r;do{if(u===0){_r&&!r&&Ka(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!$x(a)){u=Nf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var C=e;u=Uo;var H=C.current.memoizedState.isDehydrated;if(H&&(Sr(C,_).flags|=256),_=Nf(C,_,!1),_!==2){if(Af&&!H){C.errorRecoveryDisabledLanes|=f,Ns|=f,u=4;break t}f=Qn,Qn=u,f!==null&&(Qn===null?Qn=f:Qn.push.apply(Qn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Sr(e,0),Ka(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ka(r,n,li,!qa);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Xl+300-Rt(),10<u)){if(Ka(r,n,li,!qa),dt(r,0,!0)!==0)break t;ma=n,r.timeoutHandle=dg(I0.bind(null,r,a,Qn,ql,Cf,n,li,Ns,vr,qa,f,"Throttled",-0,0),u);break t}I0(r,a,Qn,ql,Cf,n,li,Ns,vr,qa,f,null,-0,0)}}break}while(!0);Hi(e)}function I0(e,n,a,r,u,f,_,C,H,tt,ht,_t,at,lt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},w0(n,f,_t);var qt=(f&62914560)===f?Xl-Rt():(f&4194048)===f?N0-Rt():0;if(qt=IS(_t,qt),qt!==null){ma=f,e.cancelPendingCommit=qt(W0.bind(null,e,n,f,a,r,u,_,C,H,ht,_t,null,at,lt)),Ka(e,f,_,!tt);return}}W0(e,n,f,a,r,u,_,C,H)}function $x(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ii(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(e,n,a,r){n&=~Rf,n&=~Ns,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Pt(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Ue(e,a,n)}function Yl(){return(Le&6)===0?(No(0),!1):!0}function Lf(){if(_e!==null){if(ze===0)var e=_e.return;else e=_e,aa=bs=null,Yu(e),ur=null,mo=0,e=_e;for(;e!==null;)p0(e.alternate,e),e=e.return;_e=null}}function Sr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,xS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ma=0,Lf(),Ye=e,_e=a=na(e.current,null),Se=n,ze=0,oi=null,qa=!1,_r=zt(e,n),Af=!1,vr=li=Rf=Ns=Ya=rn=0,Qn=Uo=null,Cf=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-Pt(r),f=1<<u;n|=e[u],r&=~f}return pa=n,pl(),a}function z0(e,n){ce=null,B.H=Eo,n===cr||n===yl?(n=tm(),ze=3):n===Pu?(n=tm(),ze=4):ze=n===uf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,_e===null&&(rn=1,Bl(e,mi(n,e.current)))}function F0(){var e=si.current;return e===null?!0:(Se&4194048)===Se?xi===null:(Se&62914560)===Se||(Se&536870912)!==0?e===xi:!1}function G0(){var e=B.H;return B.H=Eo,e===null?Eo:e}function H0(){var e=B.A;return B.A=Qx,e}function jl(){rn=4,qa||(Se&4194048)!==Se&&si.current!==null||(_r=!0),(Ya&134217727)===0&&(Ns&134217727)===0||Ye===null||Ka(Ye,Se,li,!1)}function Nf(e,n,a){var r=Le;Le|=2;var u=G0(),f=H0();(Ye!==e||Se!==n)&&(ql=null,Sr(e,n)),n=!1;var _=rn;t:do try{if(ze!==0&&_e!==null){var C=_e,H=oi;switch(ze){case 8:Lf(),_=6;break t;case 3:case 2:case 9:case 6:si.current===null&&(n=!0);var tt=ze;if(ze=0,oi=null,Mr(e,C,H,tt),a&&_r){_=0;break t}break;default:tt=ze,ze=0,oi=null,Mr(e,C,H,tt)}}tS(),_=rn;break}catch(ht){z0(e,ht)}while(!0);return n&&e.shellSuspendCounter++,aa=bs=null,Le=r,B.H=u,B.A=f,_e===null&&(Ye=null,Se=0,pl()),_}function tS(){for(;_e!==null;)V0(_e)}function eS(e,n){var a=Le;Le|=2;var r=G0(),u=H0();Ye!==e||Se!==n?(ql=null,Wl=Rt()+500,Sr(e,n)):_r=zt(e,n);t:do try{if(ze!==0&&_e!==null){n=_e;var f=oi;e:switch(ze){case 1:ze=0,oi=null,Mr(e,n,f,1);break;case 2:case 9:if(Jp(f)){ze=0,oi=null,k0(n);break}n=function(){ze!==2&&ze!==9||Ye!==e||(ze=7),Hi(e)},f.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Jp(f)?(ze=0,oi=null,k0(n)):(ze=0,oi=null,Mr(e,n,f,7));break;case 5:var _=null;switch(_e.tag){case 26:_=_e.memoizedState;case 5:case 27:var C=_e;if(_?Cg(_):C.stateNode.complete){ze=0,oi=null;var H=C.sibling;if(H!==null)_e=H;else{var tt=C.return;tt!==null?(_e=tt,Zl(tt)):_e=null}break e}}ze=0,oi=null,Mr(e,n,f,5);break;case 6:ze=0,oi=null,Mr(e,n,f,6);break;case 8:Lf(),rn=6;break t;default:throw Error(s(462))}}nS();break}catch(ht){z0(e,ht)}while(!0);return aa=bs=null,B.H=r,B.A=u,Le=a,_e!==null?0:(Ye=null,Se=0,pl(),rn)}function nS(){for(;_e!==null&&!pe();)V0(_e)}function V0(e){var n=h0(e.alternate,e,pa);e.memoizedProps=e.pendingProps,n===null?Zl(e):_e=n}function k0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=r0(a,n,n.pendingProps,n.type,void 0,Se);break;case 11:n=r0(a,n,n.pendingProps,n.type.render,n.ref,Se);break;case 5:Yu(n);default:p0(a,n),n=_e=Hp(n,pa),n=h0(a,n,pa)}e.memoizedProps=e.pendingProps,n===null?Zl(e):_e=n}function Mr(e,n,a,r){aa=bs=null,Yu(n),ur=null,mo=0;var u=n.return;try{if(Xx(e,u,n,a,Se)){rn=1,Bl(e,mi(a,e.current)),_e=null;return}}catch(f){if(u!==null)throw _e=u,f;rn=1,Bl(e,mi(a,e.current)),_e=null;return}n.flags&32768?(ye||r===1?e=!0:_r||(Se&536870912)!==0?e=!1:(qa=e=!0,(r===2||r===9||r===3||r===6)&&(r=si.current,r!==null&&r.tag===13&&(r.flags|=16384))),X0(n,e)):Zl(n)}function Zl(e){var n=e;do{if((n.flags&32768)!==0){X0(n,qa);return}e=n.return;var a=Yx(n.alternate,n,pa);if(a!==null){_e=a;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=e}while(n!==null);rn===0&&(rn=5)}function X0(e,n){do{var a=jx(e.alternate,e);if(a!==null){a.flags&=32767,_e=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){_e=e;return}_e=e=a}while(e!==null);rn=6,_e=null}function W0(e,n,a,r,u,f,_,C,H){e.cancelPendingCommit=null;do Kl();while(En!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=Su,an(e,a,f,_,C,H),e===Ye&&(_e=Ye=null,Se=0),xr=n,Za=e,ma=a,wf=f,Df=u,O0=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,rS(Q,function(){return K0(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=B.T,B.T=null,u=G.p,G.p=2,_=Le,Le|=4;try{Zx(e,n,a)}finally{Le=_,G.p=u,B.T=r}}En=1,q0(),Y0(),j0()}}function q0(){if(En===1){En=0;var e=Za,n=xr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var r=G.p;G.p=2;var u=Le;Le|=4;try{A0(n,e);var f=Wf,_=Lp(e.containerInfo),C=f.focusedElem,H=f.selectionRange;if(_!==C&&C&&C.ownerDocument&&Up(C.ownerDocument.documentElement,C)){if(H!==null&&mu(C)){var tt=H.start,ht=H.end;if(ht===void 0&&(ht=tt),"selectionStart"in C)C.selectionStart=tt,C.selectionEnd=Math.min(ht,C.value.length);else{var _t=C.ownerDocument||document,at=_t&&_t.defaultView||window;if(at.getSelection){var lt=at.getSelection(),qt=C.textContent.length,te=Math.min(H.start,qt),Xe=H.end===void 0?te:Math.min(H.end,qt);!lt.extend&&te>Xe&&(_=Xe,Xe=te,te=_);var Z=Dp(C,te),X=Dp(C,Xe);if(Z&&X&&(lt.rangeCount!==1||lt.anchorNode!==Z.node||lt.anchorOffset!==Z.offset||lt.focusNode!==X.node||lt.focusOffset!==X.offset)){var $=_t.createRange();$.setStart(Z.node,Z.offset),lt.removeAllRanges(),te>Xe?(lt.addRange($),lt.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),lt.addRange($))}}}}for(_t=[],lt=C;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<_t.length;C++){var mt=_t[C];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}lc=!!Xf,Wf=Xf=null}finally{Le=u,G.p=r,B.T=a}}e.current=n,En=2}}function Y0(){if(En===2){En=0;var e=Za,n=xr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var r=G.p;G.p=2;var u=Le;Le|=4;try{M0(e,n.alternate,n)}finally{Le=u,G.p=r,B.T=a}}En=3}}function j0(){if(En===4||En===3){En=0,He();var e=Za,n=xr,a=ma,r=O0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?En=5:(En=0,xr=Za=null,Z0(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(ja=null),Kr(a),n=n.stateNode,ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(ut,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=B.T,u=G.p,G.p=2,B.T=null;try{for(var f=e.onRecoverableError,_=0;_<r.length;_++){var C=r[_];f(C.value,{componentStack:C.stack})}}finally{B.T=n,G.p=u}}(ma&3)!==0&&Kl(),Hi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Uf?Lo++:(Lo=0,Uf=e):Lo=0,No(0)}}function Z0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ho(n)))}function Kl(){return q0(),Y0(),j0(),K0()}function K0(){if(En!==5)return!1;var e=Za,n=wf;wf=0;var a=Kr(ma),r=B.T,u=G.p;try{G.p=32>a?32:a,B.T=null,a=Df,Df=null;var f=Za,_=ma;if(En=0,xr=Za=null,ma=0,(Le&6)!==0)throw Error(s(331));var C=Le;if(Le|=4,U0(f.current),C0(f,f.current,_,a),Le=C,No(0,!1),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(ut,f)}catch{}return!0}finally{G.p=u,B.T=r,Z0(e,n)}}function Q0(e,n,a){n=mi(a,n),n=cf(e.stateNode,n,2),e=Va(e,n,2),e!==null&&(ne(e,2),Hi(e))}function Fe(e,n,a){if(e.tag===3)Q0(e,e,a);else for(;n!==null;){if(n.tag===3){Q0(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){e=mi(a,e),a=Jm(2),r=Va(n,a,2),r!==null&&($m(a,r,n,e),ne(r,2),Hi(r));break}}n=n.return}}function Of(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Jx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Af=!0,u.add(a),e=iS.bind(null,e,n,a),n.then(e,e))}function iS(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ye===e&&(Se&a)===a&&(rn===4||rn===3&&(Se&62914560)===Se&&300>Rt()-Xl?(Le&2)===0&&Sr(e,0):Rf|=a,vr===Se&&(vr=0)),Hi(e)}function J0(e,n){n===0&&(n=St()),e=Ms(e,n),e!==null&&(ne(e,n),Hi(e))}function aS(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),J0(e,a)}function sS(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),J0(e,a)}function rS(e,n){return Y(e,n)}var Ql=null,yr=null,Pf=!1,Jl=!1,Bf=!1,Qa=0;function Hi(e){e!==yr&&e.next===null&&(yr===null?Ql=yr=e:yr=yr.next=e),Jl=!0,Pf||(Pf=!0,lS())}function No(e,n){if(!Bf&&Jl){Bf=!0;do for(var a=!1,r=Ql;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,C=r.pingedLanes;f=(1<<31-Pt(42|e)+1)-1,f&=u&~(_&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,ng(r,f))}else f=Se,f=dt(r,r===Ye?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||zt(r,f)||(a=!0,ng(r,f));r=r.next}while(a);Bf=!1}}function oS(){$0()}function $0(){Jl=Pf=!1;var e=0;Qa!==0&&vS()&&(e=Qa);for(var n=Rt(),a=null,r=Ql;r!==null;){var u=r.next,f=tg(r,n);f===0?(r.next=null,a===null?Ql=u:a.next=u,u===null&&(yr=a)):(a=r,(e!==0||(f&3)!==0)&&(Jl=!0)),r=u}En!==0&&En!==5||No(e),Qa!==0&&(Qa=0)}function tg(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-Pt(f),C=1<<_,H=u[_];H===-1?((C&a)===0||(C&r)!==0)&&(u[_]=Lt(C,n)):H<=n&&(e.expiredLanes|=C),f&=~C}if(n=Ye,a=Se,a=dt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&nn(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||zt(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&nn(r),Kr(a)){case 2:case 8:a=b;break;case 32:a=Q;break;case 268435456:a=yt;break;default:a=Q}return r=eg.bind(null,e),a=Y(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&nn(r),e.callbackPriority=2,e.callbackNode=null,2}function eg(e,n){if(En!==0&&En!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Kl()&&e.callbackNode!==a)return null;var r=Se;return r=dt(e,e===Ye?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(B0(e,r,n),tg(e,Rt()),e.callbackNode!=null&&e.callbackNode===a?eg.bind(null,e):null)}function ng(e,n){if(Kl())return null;B0(e,n,!0)}function lS(){SS(function(){(Le&6)!==0?Y(N,oS):$0()})}function If(){if(Qa===0){var e=or;e===0&&(e=se,se<<=1,(se&261888)===0&&(se=256)),Qa=e}return Qa}function ig(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:_s(""+e)}function ag(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function cS(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=ig((u[Dn]||null).action),_=r.submitter;_&&(n=(n=_[Dn]||null)?ig(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var C=new ul("action","action",null,r,u);e.push({event:C,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Qa!==0){var H=_?ag(u,_):new FormData(u);nf(a,{pending:!0,data:H,method:u.method,action:f},null,H)}}else typeof f=="function"&&(C.preventDefault(),H=_?ag(u,_):new FormData(u),nf(a,{pending:!0,data:H,method:u.method,action:f},f,H))},currentTarget:u}]})}}for(var zf=0;zf<xu.length;zf++){var Ff=xu[zf],uS=Ff.toLowerCase(),fS=Ff[0].toUpperCase()+Ff.slice(1);Ci(uS,"on"+fS)}Ci(Pp,"onAnimationEnd"),Ci(Bp,"onAnimationIteration"),Ci(Ip,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(Rx,"onTransitionRun"),Ci(Cx,"onTransitionStart"),Ci(wx,"onTransitionCancel"),Ci(zp,"onTransitionEnd"),it("onMouseEnter",["mouseout","mouseover"]),it("onMouseLeave",["mouseout","mouseover"]),it("onPointerEnter",["pointerout","pointerover"]),it("onPointerLeave",["pointerout","pointerover"]),j("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),j("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),j("onBeforeInput",["compositionend","keypress","textInput","paste"]),j("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),j("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),j("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oo));function sg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var C=r[_],H=C.instance,tt=C.currentTarget;if(C=C.listener,H!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=tt;try{f(u)}catch(ht){dl(ht)}u.currentTarget=null,f=H}else for(_=0;_<r.length;_++){if(C=r[_],H=C.instance,tt=C.currentTarget,C=C.listener,H!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=tt;try{f(u)}catch(ht){dl(ht)}u.currentTarget=null,f=H}}}}function ve(e,n){var a=n[wa];a===void 0&&(a=n[wa]=new Set);var r=e+"__bubble";a.has(r)||(rg(n,e,2,!1),a.add(r))}function Gf(e,n,a){var r=0;n&&(r|=4),rg(a,e,r,n)}var $l="_reactListening"+Math.random().toString(36).slice(2);function Hf(e){if(!e[$l]){e[$l]=!0,rl.forEach(function(a){a!=="selectionchange"&&(hS.has(a)||Gf(a,!1,e),Gf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[$l]||(n[$l]=!0,Gf("selectionchange",!1,n))}}function rg(e,n,a,r){switch(Pg(n)){case 2:var u=GS;break;case 8:u=HS;break;default:u=nh}a=u.bind(null,n,a,e),u=void 0,!ru||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Vf(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var C=r.stateNode.containerInfo;if(C===u)break;if(_===4)for(_=r.return;_!==null;){var H=_.tag;if((H===3||H===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;C!==null;){if(_=Ua(C),_===null)return;if(H=_.tag,H===5||H===6||H===26||H===27){r=f=_;continue t}C=C.parentNode}}r=r.return}fp(function(){var tt=f,ht=au(a),_t=[];t:{var at=Fp.get(e);if(at!==void 0){var lt=ul,qt=e;switch(e){case"keypress":if(ll(a)===0)break t;case"keydown":case"keyup":lt=sx;break;case"focusin":qt="focus",lt=uu;break;case"focusout":qt="blur",lt=uu;break;case"beforeblur":case"afterblur":lt=uu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=pp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Yv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=lx;break;case Pp:case Bp:case Ip:lt=Kv;break;case zp:lt=ux;break;case"scroll":case"scrollend":lt=Wv;break;case"wheel":lt=hx;break;case"copy":case"cut":case"paste":lt=Jv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=gp;break;case"toggle":case"beforetoggle":lt=px}var te=(n&4)!==0,Xe=!te&&(e==="scroll"||e==="scrollend"),Z=te?at!==null?at+"Capture":null:at;te=[];for(var X=tt,$;X!==null;){var mt=X;if($=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||$===null||Z===null||(mt=eo(X,Z),mt!=null&&te.push(Po(X,mt,$))),Xe)break;X=X.return}0<te.length&&(at=new lt(at,qt,null,a,ht),_t.push({event:at,listeners:te}))}}if((n&7)===0){t:{if(at=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",at&&a!==iu&&(qt=a.relatedTarget||a.fromElement)&&(Ua(qt)||qt[$i]))break t;if((lt||at)&&(at=ht.window===ht?ht:(at=ht.ownerDocument)?at.defaultView||at.parentWindow:window,lt?(qt=a.relatedTarget||a.toElement,lt=tt,qt=qt?Ua(qt):null,qt!==null&&(Xe=c(qt),te=qt.tag,qt!==Xe||te!==5&&te!==27&&te!==6)&&(qt=null)):(lt=null,qt=tt),lt!==qt)){if(te=pp,mt="onMouseLeave",Z="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&(te=gp,mt="onPointerLeave",Z="onPointerEnter",X="pointer"),Xe=lt==null?at:gs(lt),$=qt==null?at:gs(qt),at=new te(mt,X+"leave",lt,a,ht),at.target=Xe,at.relatedTarget=$,mt=null,Ua(ht)===tt&&(te=new te(Z,X+"enter",qt,a,ht),te.target=$,te.relatedTarget=Xe,mt=te),Xe=mt,lt&&qt)e:{for(te=dS,Z=lt,X=qt,$=0,mt=Z;mt;mt=te(mt))$++;mt=0;for(var Qt=X;Qt;Qt=te(Qt))mt++;for(;0<$-mt;)Z=te(Z),$--;for(;0<mt-$;)X=te(X),mt--;for(;$--;){if(Z===X||X!==null&&Z===X.alternate){te=Z;break e}Z=te(Z),X=te(X)}te=null}else te=null;lt!==null&&og(_t,at,lt,te,!1),qt!==null&&Xe!==null&&og(_t,Xe,qt,te,!0)}}t:{if(at=tt?gs(tt):window,lt=at.nodeName&&at.nodeName.toLowerCase(),lt==="select"||lt==="input"&&at.type==="file")var we=bp;else if(yp(at))if(Tp)we=bx;else{we=yx;var jt=Mx}else lt=at.nodeName,!lt||lt.toLowerCase()!=="input"||at.type!=="checkbox"&&at.type!=="radio"?tt&&Ne(tt.elementType)&&(we=bp):we=Ex;if(we&&(we=we(e,tt))){Ep(_t,we,a,ht);break t}jt&&jt(e,at,tt),e==="focusout"&&tt&&at.type==="number"&&tt.memoizedProps.value!=null&&ge(at,"number",at.value)}switch(jt=tt?gs(tt):window,e){case"focusin":(yp(jt)||jt.contentEditable==="true")&&($s=jt,gu=tt,co=null);break;case"focusout":co=gu=$s=null;break;case"mousedown":_u=!0;break;case"contextmenu":case"mouseup":case"dragend":_u=!1,Np(_t,a,ht);break;case"selectionchange":if(Ax)break;case"keydown":case"keyup":Np(_t,a,ht)}var fe;if(hu)t:{switch(e){case"compositionstart":var Me="onCompositionStart";break t;case"compositionend":Me="onCompositionEnd";break t;case"compositionupdate":Me="onCompositionUpdate";break t}Me=void 0}else Js?Sp(e,a)&&(Me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Me="onCompositionStart");Me&&(_p&&a.locale!=="ko"&&(Js||Me!=="onCompositionStart"?Me==="onCompositionEnd"&&Js&&(fe=hp()):(Pa=ht,ou="value"in Pa?Pa.value:Pa.textContent,Js=!0)),jt=tc(tt,Me),0<jt.length&&(Me=new mp(Me,e,null,a,ht),_t.push({event:Me,listeners:jt}),fe?Me.data=fe:(fe=Mp(a),fe!==null&&(Me.data=fe)))),(fe=gx?_x(e,a):vx(e,a))&&(Me=tc(tt,"onBeforeInput"),0<Me.length&&(jt=new mp("onBeforeInput","beforeinput",null,a,ht),_t.push({event:jt,listeners:Me}),jt.data=fe)),cS(_t,e,tt,a,ht)}sg(_t,n)})}function Po(e,n,a){return{instance:e,listener:n,currentTarget:a}}function tc(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=eo(e,a),u!=null&&r.unshift(Po(e,u,f)),u=eo(e,n),u!=null&&r.push(Po(e,u,f))),e.tag===3)return r;e=e.return}return[]}function dS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function og(e,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var C=a,H=C.alternate,tt=C.stateNode;if(C=C.tag,H!==null&&H===r)break;C!==5&&C!==26&&C!==27||tt===null||(H=tt,u?(tt=eo(a,f),tt!=null&&_.unshift(Po(a,tt,H))):u||(tt=eo(a,f),tt!=null&&_.push(Po(a,tt,H)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var pS=/\r\n?/g,mS=/\u0000|\uFFFD/g;function lg(e){return(typeof e=="string"?e:""+e).replace(pS,`
`).replace(mS,"")}function cg(e,n){return n=lg(n),lg(e)===n}function ke(e,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||ni(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&ni(e,""+r);break;case"className":Wt(e,"class",r);break;case"tabIndex":Wt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Wt(e,a,r);break;case"style":Ri(e,r,f);break;case"data":if(n!=="object"){Wt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=_s(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&ke(e,n,"name",u.name,u,null),ke(e,n,"formEncType",u.formEncType,u,null),ke(e,n,"formMethod",u.formMethod,u,null),ke(e,n,"formTarget",u.formTarget,u,null)):(ke(e,n,"encType",u.encType,u,null),ke(e,n,"method",u.method,u,null),ke(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=_s(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=ta);break;case"onScroll":r!=null&&ve("scroll",e);break;case"onScrollEnd":r!=null&&ve("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=_s(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":ve("beforetoggle",e),ve("toggle",e),Bt(e,"popover",r);break;case"xlinkActuate":Xt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Xt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Xt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Xt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Xt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Xt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Xt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Bt(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Ii.get(a)||a,Bt(e,a,r))}}function kf(e,n,a,r,u,f){switch(a){case"style":Ri(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?ni(e,r):(typeof r=="number"||typeof r=="bigint")&&ni(e,""+r);break;case"onScroll":r!=null&&ve("scroll",e);break;case"onScrollEnd":r!=null&&ve("scrollend",e);break;case"onClick":r!=null&&(e.onclick=ta);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!R.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Dn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,u);break t}a in e?e[a]=r:r===!0?e.setAttribute(a,""):Bt(e,a,r)}}}function On(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",e),ve("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(e,n,f,_,a,null)}}u&&ke(e,n,"srcSet",a.srcSet,a,null),r&&ke(e,n,"src",a.src,a,null);return;case"input":ve("invalid",e);var C=f=_=u=null,H=null,tt=null;for(r in a)if(a.hasOwnProperty(r)){var ht=a[r];if(ht!=null)switch(r){case"name":u=ht;break;case"type":_=ht;break;case"checked":H=ht;break;case"defaultChecked":tt=ht;break;case"value":f=ht;break;case"defaultValue":C=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(s(137,n));break;default:ke(e,n,r,ht,a,null)}}zn(e,f,C,H,tt,_,u,!1);return;case"select":ve("invalid",e),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(C=a[u],C!=null))switch(u){case"value":f=C;break;case"defaultValue":_=C;break;case"multiple":r=C;default:ke(e,n,u,C,a,null)}n=f,a=_,e.multiple=!!r,n!=null?yn(e,!!r,n,!1):a!=null&&yn(e,!!r,a,!0);return;case"textarea":ve("invalid",e),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(C=a[_],C!=null))switch(_){case"value":r=C;break;case"defaultValue":u=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:ke(e,n,_,C,a,null)}Ai(e,r,u,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(r=a[H],r!=null))switch(H){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:ke(e,n,H,r,a,null)}return;case"dialog":ve("beforetoggle",e),ve("toggle",e),ve("cancel",e),ve("close",e);break;case"iframe":case"object":ve("load",e);break;case"video":case"audio":for(r=0;r<Oo.length;r++)ve(Oo[r],e);break;case"image":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"embed":case"source":case"link":ve("error",e),ve("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(r=a[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:ke(e,n,tt,r,a,null)}return;default:if(Ne(n)){for(ht in a)a.hasOwnProperty(ht)&&(r=a[ht],r!==void 0&&kf(e,n,ht,r,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(r=a[C],r!=null&&ke(e,n,C,r,a,null))}function gS(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,C=null,H=null,tt=null,ht=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=_t;default:r.hasOwnProperty(lt)||ke(e,n,lt,null,r,_t)}}for(var at in r){var lt=r[at];if(_t=a[at],r.hasOwnProperty(at)&&(lt!=null||_t!=null))switch(at){case"type":f=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":ht=lt;break;case"value":_=lt;break;case"defaultValue":C=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&ke(e,n,at,lt,r,_t)}}Vt(e,_,C,H,tt,ht,f,u);return;case"select":lt=_=C=at=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":lt=H;default:r.hasOwnProperty(f)||ke(e,n,f,null,r,H)}for(u in r)if(f=r[u],H=a[u],r.hasOwnProperty(u)&&(f!=null||H!=null))switch(u){case"value":at=f;break;case"defaultValue":C=f;break;case"multiple":_=f;default:f!==H&&ke(e,n,u,f,r,H)}n=C,a=_,r=lt,at!=null?yn(e,!!a,at,!1):!!r!=!!a&&(n!=null?yn(e,!!a,n,!0):yn(e,!!a,a?[]:"",!1));return;case"textarea":lt=at=null;for(C in a)if(u=a[C],a.hasOwnProperty(C)&&u!=null&&!r.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:ke(e,n,C,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":at=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&ke(e,n,_,u,r,f)}ei(e,at,lt);return;case"option":for(var qt in a)if(at=a[qt],a.hasOwnProperty(qt)&&at!=null&&!r.hasOwnProperty(qt))switch(qt){case"selected":e.selected=!1;break;default:ke(e,n,qt,null,r,at)}for(H in r)if(at=r[H],lt=a[H],r.hasOwnProperty(H)&&at!==lt&&(at!=null||lt!=null))switch(H){case"selected":e.selected=at&&typeof at!="function"&&typeof at!="symbol";break;default:ke(e,n,H,at,r,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)at=a[te],a.hasOwnProperty(te)&&at!=null&&!r.hasOwnProperty(te)&&ke(e,n,te,null,r,at);for(tt in r)if(at=r[tt],lt=a[tt],r.hasOwnProperty(tt)&&at!==lt&&(at!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:ke(e,n,tt,at,r,lt)}return;default:if(Ne(n)){for(var Xe in a)at=a[Xe],a.hasOwnProperty(Xe)&&at!==void 0&&!r.hasOwnProperty(Xe)&&kf(e,n,Xe,void 0,r,at);for(ht in r)at=r[ht],lt=a[ht],!r.hasOwnProperty(ht)||at===lt||at===void 0&&lt===void 0||kf(e,n,ht,at,r,lt);return}}for(var Z in a)at=a[Z],a.hasOwnProperty(Z)&&at!=null&&!r.hasOwnProperty(Z)&&ke(e,n,Z,null,r,at);for(_t in r)at=r[_t],lt=a[_t],!r.hasOwnProperty(_t)||at===lt||at==null&&lt==null||ke(e,n,_t,at,r,lt)}function ug(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _S(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,C=u.duration;if(f&&C&&ug(_)){for(_=0,C=u.responseEnd,r+=1;r<a.length;r++){var H=a[r],tt=H.startTime;if(tt>C)break;var ht=H.transferSize,_t=H.initiatorType;ht&&ug(_t)&&(H=H.responseEnd,_+=ht*(H<C?1:(C-tt)/(H-tt)))}if(--r,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Xf=null,Wf=null;function ec(e){return e.nodeType===9?e:e.ownerDocument}function fg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function qf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yf=null;function vS(){var e=window.event;return e&&e.type==="popstate"?e===Yf?!1:(Yf=e,!0):(Yf=null,!1)}var dg=typeof setTimeout=="function"?setTimeout:void 0,xS=typeof clearTimeout=="function"?clearTimeout:void 0,pg=typeof Promise=="function"?Promise:void 0,SS=typeof queueMicrotask=="function"?queueMicrotask:typeof pg<"u"?function(e){return pg.resolve(null).then(e).catch(MS)}:dg;function MS(e){setTimeout(function(){throw e})}function Ja(e){return e==="head"}function mg(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),Ar(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Bo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Bo(a);for(var f=a.firstChild;f;){var _=f.nextSibling,C=f.nodeName;f[Da]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Bo(e.ownerDocument.body);a=u}while(a);Ar(n)}function gg(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function jf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jf(a),to(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function yS(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Da])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Si(e.nextSibling),e===null)break}return null}function ES(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Si(e.nextSibling),e===null))return null;return e}function _g(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Si(e.nextSibling),e===null))return null;return e}function Zf(e){return e.data==="$?"||e.data==="$~"}function Kf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function bS(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Si(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Qf=null;function vg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Si(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function xg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Sg(e,n,a){switch(n=ec(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Bo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);to(e)}var Mi=new Map,Mg=new Set;function nc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ga=G.d;G.d={f:TS,r:AS,D:RS,C:CS,L:wS,m:DS,X:LS,S:US,M:NS};function TS(){var e=ga.f(),n=Yl();return e||n}function AS(e){var n=La(e);n!==null&&n.tag===5&&n.type==="form"?zm(n):ga.r(e)}var Er=typeof document>"u"?null:document;function yg(e,n,a){var r=Er;if(r&&typeof n=="string"&&n){var u=Be(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Mg.has(u)||(Mg.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),On(n,"link",e),mn(n),r.head.appendChild(n)))}}function RS(e){ga.D(e),yg("dns-prefetch",e,null)}function CS(e,n){ga.C(e,n),yg("preconnect",e,n)}function wS(e,n,a){ga.L(e,n,a);var r=Er;if(r&&e&&n){var u='link[rel="preload"][as="'+Be(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Be(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Be(a.imageSizes)+'"]')):u+='[href="'+Be(e)+'"]';var f=u;switch(n){case"style":f=br(e);break;case"script":f=Tr(e)}Mi.has(f)||(e=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Mi.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(Io(f))||n==="script"&&r.querySelector(zo(f))||(n=r.createElement("link"),On(n,"link",e),mn(n),r.head.appendChild(n)))}}function DS(e,n){ga.m(e,n);var a=Er;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Be(r)+'"][href="'+Be(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Tr(e)}if(!Mi.has(f)&&(e=M({rel:"modulepreload",href:e},n),Mi.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(zo(f)))return}r=a.createElement("link"),On(r,"link",e),mn(r),a.head.appendChild(r)}}}function US(e,n,a){ga.S(e,n,a);var r=Er;if(r&&e){var u=Na(r).hoistableStyles,f=br(e);n=n||"default";var _=u.get(f);if(!_){var C={loading:0,preload:null};if(_=r.querySelector(Io(f)))C.loading=5;else{e=M({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Mi.get(f))&&Jf(e,a);var H=_=r.createElement("link");mn(H),On(H,"link",e),H._p=new Promise(function(tt,ht){H.onload=tt,H.onerror=ht}),H.addEventListener("load",function(){C.loading|=1}),H.addEventListener("error",function(){C.loading|=2}),C.loading|=4,ic(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:C},u.set(f,_)}}}function LS(e,n){ga.X(e,n);var a=Er;if(a&&e){var r=Na(a).hoistableScripts,u=Tr(e),f=r.get(u);f||(f=a.querySelector(zo(u)),f||(e=M({src:e,async:!0},n),(n=Mi.get(u))&&$f(e,n),f=a.createElement("script"),mn(f),On(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function NS(e,n){ga.M(e,n);var a=Er;if(a&&e){var r=Na(a).hoistableScripts,u=Tr(e),f=r.get(u);f||(f=a.querySelector(zo(u)),f||(e=M({src:e,async:!0,type:"module"},n),(n=Mi.get(u))&&$f(e,n),f=a.createElement("script"),mn(f),On(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Eg(e,n,a,r){var u=(u=st.current)?nc(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=br(a.href),a=Na(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=br(a.href);var f=Na(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(Io(e)))&&!f._p&&(_.instance=f,_.state.loading=5),Mi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Mi.set(e,a),f||OS(u,e,a,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Tr(a),a=Na(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function br(e){return'href="'+Be(e)+'"'}function Io(e){return'link[rel="stylesheet"]['+e+"]"}function bg(e){return M({},e,{"data-precedence":e.precedence,precedence:null})}function OS(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),On(n,"link",a),mn(n),e.head.appendChild(n))}function Tr(e){return'[src="'+Be(e)+'"]'}function zo(e){return"script[async]"+e}function Tg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Be(a.href)+'"]');if(r)return n.instance=r,mn(r),r;var u=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),mn(r),On(r,"style",u),ic(r,a.precedence,e),n.instance=r;case"stylesheet":u=br(a.href);var f=e.querySelector(Io(u));if(f)return n.state.loading|=4,n.instance=f,mn(f),f;r=bg(a),(u=Mi.get(u))&&Jf(r,u),f=(e.ownerDocument||e).createElement("link"),mn(f);var _=f;return _._p=new Promise(function(C,H){_.onload=C,_.onerror=H}),On(f,"link",r),n.state.loading|=4,ic(f,a.precedence,e),n.instance=f;case"script":return f=Tr(a.src),(u=e.querySelector(zo(f)))?(n.instance=u,mn(u),u):(r=a,(u=Mi.get(f))&&(r=M({},a),$f(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),mn(u),On(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ic(r,a.precedence,e));return n.instance}function ic(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var C=r[_];if(C.dataset.precedence===n)f=C;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Jf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function $f(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var ac=null;function Ag(e,n,a){if(ac===null){var r=new Map,u=ac=new Map;u.set(a,r)}else u=ac,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Da]||f[un]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var C=r.get(_);C?C.push(f):r.set(_,[f])}}return r}function Rg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function PS(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Cg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function BS(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=br(r.href),f=n.querySelector(Io(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=sc.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,mn(f);return}f=n.ownerDocument||n,r=bg(r),(u=Mi.get(u))&&Jf(r,u),f=f.createElement("link"),mn(f);var _=f;_._p=new Promise(function(C,H){_.onload=C,_.onerror=H}),On(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=sc.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var th=0;function IS(e,n){return e.stylesheets&&e.count===0&&oc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&oc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&th===0&&(th=62500*_S());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>th?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function sc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)oc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var rc=null;function oc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,rc=new Map,n.forEach(zS,e),rc=null,sc.call(e))}function zS(e,n){if(!(n.state.loading&4)){var a=rc.get(e);if(a)var r=a.get(null);else{a=new Map,rc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=sc.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Fo={$$typeof:D,Provider:null,Consumer:null,_currentValue:rt,_currentValue2:rt,_threadCount:0};function FS(e,n,a,r,u,f,_,C,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Yt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yt(0),this.hiddenUpdates=Yt(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function wg(e,n,a,r,u,f,_,C,H,tt,ht,_t){return e=new FS(e,n,a,_,H,tt,ht,_t,C),n=1,f===!0&&(n|=24),f=ai(3,null,null,n),e.current=f,f.stateNode=e,n=Lu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Bu(f),e}function Dg(e){return e?(e=nr,e):nr}function Ug(e,n,a,r,u,f){u=Dg(u),r.context===null?r.context=u:r.pendingContext=u,r=Ha(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Va(e,r,n),a!==null&&(Jn(a,e,n),_o(a,e,n))}function Lg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function eh(e,n){Lg(e,n),(e=e.alternate)&&Lg(e,n)}function Ng(e){if(e.tag===13||e.tag===31){var n=Ms(e,67108864);n!==null&&Jn(n,e,67108864),eh(e,67108864)}}function Og(e){if(e.tag===13||e.tag===31){var n=ci();n=ms(n);var a=Ms(e,n);a!==null&&Jn(a,e,n),eh(e,n)}}var lc=!0;function GS(e,n,a,r){var u=B.T;B.T=null;var f=G.p;try{G.p=2,nh(e,n,a,r)}finally{G.p=f,B.T=u}}function HS(e,n,a,r){var u=B.T;B.T=null;var f=G.p;try{G.p=8,nh(e,n,a,r)}finally{G.p=f,B.T=u}}function nh(e,n,a,r){if(lc){var u=ih(r);if(u===null)Vf(e,n,r,cc,a),Bg(e,r);else if(kS(u,e,n,a,r))r.stopPropagation();else if(Bg(e,r),n&4&&-1<VS.indexOf(e)){for(;u!==null;){var f=La(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Tt(f.pendingLanes);if(_!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;_;){var H=1<<31-Pt(_);C.entanglements[1]|=H,_&=~H}Hi(f),(Le&6)===0&&(Wl=Rt()+500,No(0))}}break;case 31:case 13:C=Ms(f,2),C!==null&&Jn(C,f,2),Yl(),eh(f,2)}if(f=ih(r),f===null&&Vf(e,n,r,cc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Vf(e,n,r,null,a)}}function ih(e){return e=au(e),ah(e)}var cc=null;function ah(e){if(cc=null,e=Ua(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=p(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return cc=e,null}function Pg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Je()){case N:return 2;case b:return 8;case Q:case gt:return 32;case yt:return 268435456;default:return 32}default:return 32}}var sh=!1,$a=null,ts=null,es=null,Go=new Map,Ho=new Map,ns=[],VS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Bg(e,n){switch(e){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":Go.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(n.pointerId)}}function Vo(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=La(n),n!==null&&Ng(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function kS(e,n,a,r,u){switch(n){case"focusin":return $a=Vo($a,e,n,a,r,u),!0;case"dragenter":return ts=Vo(ts,e,n,a,r,u),!0;case"mouseover":return es=Vo(es,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Go.set(f,Vo(Go.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Ho.set(f,Vo(Ho.get(f)||null,e,n,a,r,u)),!0}return!1}function Ig(e){var n=Ua(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Jr(e.priority,function(){Og(a)});return}}else if(n===31){if(n=p(a),n!==null){e.blockedOn=n,Jr(e.priority,function(){Og(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ih(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);iu=r,a.target.dispatchEvent(r),iu=null}else return n=La(a),n!==null&&Ng(n),e.blockedOn=a,!1;n.shift()}return!0}function zg(e,n,a){uc(e)&&a.delete(n)}function XS(){sh=!1,$a!==null&&uc($a)&&($a=null),ts!==null&&uc(ts)&&(ts=null),es!==null&&uc(es)&&(es=null),Go.forEach(zg),Ho.forEach(zg)}function fc(e,n){e.blockedOn===n&&(e.blockedOn=null,sh||(sh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,XS)))}var hc=null;function Fg(e){hc!==e&&(hc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){hc===e&&(hc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(ah(r||a)===null)continue;break}var f=La(a);f!==null&&(e.splice(n,3),n-=3,nf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Ar(e){function n(H){return fc(H,e)}$a!==null&&fc($a,e),ts!==null&&fc(ts,e),es!==null&&fc(es,e),Go.forEach(n),Ho.forEach(n);for(var a=0;a<ns.length;a++){var r=ns[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)Ig(a),a.blockedOn===null&&ns.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Dn]||null;if(typeof f=="function")_||Fg(a);else if(_){var C=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Dn]||null)C=_.formAction;else if(ah(u)!==null)continue}else C=_.action;typeof C=="function"?a[r+1]=C:(a.splice(r,3),r-=3),Fg(a)}}}function Gg(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function rh(e){this._internalRoot=e}dc.prototype.render=rh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ci();Ug(a,r,e,n,null,null)},dc.prototype.unmount=rh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Ug(e.current,2,null,e,null,null),Yl(),n[$i]=null}};function dc(e){this._internalRoot=e}dc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Qr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ns.length&&n!==0&&n<ns[a].priority;a++);ns.splice(a,0,e),a===0&&Ig(e)}};var Hg=t.version;if(Hg!=="19.2.6")throw Error(s(527,Hg,"19.2.6"));G.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=d(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var WS={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pc.isDisabled&&pc.supportsFiber)try{ut=pc.inject(WS),ft=pc}catch{}}return Xo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=jm,f=Zm,_=Km;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=wg(e,1,!1,null,null,a,r,null,u,f,_,Gg),e[$i]=n.current,Hf(e),new rh(n)},Xo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=jm,_=Zm,C=Km,H=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=wg(e,1,!0,n,a??null,r,u,H,f,_,C,Gg),n.context=Dg(null),a=n.current,r=ci(),r=ms(r),u=Ha(r),u.callback=null,Va(a,u,r),a=r,n.current.lanes=a,ne(n,a),Hi(n),e[$i]=n.current,Hf(e),new dc(n)},Xo.version="19.2.6",Xo}var Qg;function aM(){if(Qg)return ch.exports;Qg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),ch.exports=iM(),ch.exports}var sM=aM();const rM=iv(sM);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),lM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),Jg=o=>{const t=lM(o);return t.charAt(0).toUpperCase()+t.slice(1)},av=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),cM=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=Qe.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...p},m)=>Qe.createElement("svg",{ref:m,...uM,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:av("lucide",l),...!c&&!cM(p)&&{"aria-hidden":"true"},...p},[...h.map(([d,v])=>Qe.createElement(d,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ys=(o,t)=>{const i=Qe.forwardRef(({className:s,...l},c)=>Qe.createElement(fM,{ref:c,iconNode:t,className:av(`lucide-${oM(Jg(o))}`,`lucide-${o}`,s),...l}));return i.displayName=Jg(o),i};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],dM=Ys("circle-check-big",hM);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],$g=Ys("coins",pM);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],gM=Ys("play",mM);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],vM=Ys("rotate-ccw",_M);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],SM=Ys("target",xM);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],yM=Ys("volume-2",MM);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],bM=Ys("volume-x",EM);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gd="184",TM=0,t_=1,AM=2,Fc=1,sv=2,Jo=3,ds=0,qn=1,ya=2,Ta=0,Hr=1,e_=2,n_=3,i_=4,RM=5,Gs=100,CM=101,wM=102,DM=103,UM=104,LM=200,NM=201,OM=202,PM=203,jh=204,Zh=205,BM=206,IM=207,zM=208,FM=209,GM=210,HM=211,VM=212,kM=213,XM=214,Kh=0,Qh=1,Jh=2,kr=3,$h=4,td=5,ed=6,nd=7,rv=0,WM=1,qM=2,Zi=0,ov=1,lv=2,cv=3,Hd=4,uv=5,fv=6,hv=7,dv=300,Ws=301,Xr=302,dh=303,ph=304,tu=306,Vs=1e3,Ea=1001,id=1002,Pn=1003,YM=1004,mc=1005,Vn=1006,mh=1007,ks=1008,hi=1009,pv=1010,mv=1011,tl=1012,Vd=1013,Ji=1014,Yi=1015,Ra=1016,kd=1017,Xd=1018,el=1020,gv=35902,_v=35899,vv=1021,xv=1022,Pi=1023,Ca=1026,Xs=1027,Sv=1028,Wd=1029,qs=1030,qd=1031,Yd=1033,Gc=33776,Hc=33777,Vc=33778,kc=33779,ad=35840,sd=35841,rd=35842,od=35843,ld=36196,cd=37492,ud=37496,fd=37488,hd=37489,Yc=37490,dd=37491,pd=37808,md=37809,gd=37810,_d=37811,vd=37812,xd=37813,Sd=37814,Md=37815,yd=37816,Ed=37817,bd=37818,Td=37819,Ad=37820,Rd=37821,Cd=36492,wd=36494,Dd=36495,Ud=36283,Ld=36284,jc=36285,Nd=36286,jM=3200,Od=0,ZM=1,fs="",Ei="srgb",Zc="srgb-linear",Kc="linear",Ge="srgb",Rr=7680,a_=519,KM=512,QM=513,JM=514,jd=515,$M=516,ty=517,Zd=518,ey=519,s_=35044,r_="300 es",ji=2e3,nl=2001;function ny(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Qc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function iy(){const o=Qc("canvas");return o.style.display="block",o}const o_={};function l_(...o){const t="THREE."+o.shift();console.log(t,...o)}function Mv(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ie(...o){o=Mv(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Re(...o){o=Mv(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Pd(...o){const t=o.join(" ");t in o_||(o_[t]=!0,ie(...o))}function ay(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const sy={[Kh]:Qh,[Jh]:ed,[$h]:nd,[kr]:td,[Qh]:Kh,[ed]:Jh,[nd]:$h,[td]:kr};class js{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=Math.PI/180,Bd=180/Math.PI;function il(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[i&63|128]+Gn[i>>8&255]+"-"+Gn[i>>16&255]+Gn[i>>24&255]+Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]).toLowerCase()}function be(o,t,i){return Math.max(t,Math.min(i,o))}function ry(o,t){return(o%t+t)%t}function _h(o,t,i){return(1-i)*o+i*t}function Wo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $n(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const sp=class sp{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sp.prototype.isVector2=!0;let Ae=sp;class jr{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,p){let m=s[l+0],d=s[l+1],v=s[l+2],M=s[l+3],g=c[h+0],E=c[h+1],T=c[h+2],L=c[h+3];if(M!==L||m!==g||d!==E||v!==T){let S=m*g+d*E+v*T+M*L;S<0&&(g=-g,E=-E,T=-T,L=-L,S=-S);let x=1-p;if(S<.9995){const A=Math.acos(S),D=Math.sin(A);x=Math.sin(x*A)/D,p=Math.sin(p*A)/D,m=m*x+g*p,d=d*x+E*p,v=v*x+T*p,M=M*x+L*p}else{m=m*x+g*p,d=d*x+E*p,v=v*x+T*p,M=M*x+L*p;const A=1/Math.sqrt(m*m+d*d+v*v+M*M);m*=A,d*=A,v*=A,M*=A}}t[i]=m,t[i+1]=d,t[i+2]=v,t[i+3]=M}static multiplyQuaternionsFlat(t,i,s,l,c,h){const p=s[l],m=s[l+1],d=s[l+2],v=s[l+3],M=c[h],g=c[h+1],E=c[h+2],T=c[h+3];return t[i]=p*T+v*M+m*E-d*g,t[i+1]=m*T+v*g+d*M-p*E,t[i+2]=d*T+v*E+p*g-m*M,t[i+3]=v*T-p*M-m*g-d*E,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,p=Math.cos,m=Math.sin,d=p(s/2),v=p(l/2),M=p(c/2),g=m(s/2),E=m(l/2),T=m(c/2);switch(h){case"XYZ":this._x=g*v*M+d*E*T,this._y=d*E*M-g*v*T,this._z=d*v*T+g*E*M,this._w=d*v*M-g*E*T;break;case"YXZ":this._x=g*v*M+d*E*T,this._y=d*E*M-g*v*T,this._z=d*v*T-g*E*M,this._w=d*v*M+g*E*T;break;case"ZXY":this._x=g*v*M-d*E*T,this._y=d*E*M+g*v*T,this._z=d*v*T+g*E*M,this._w=d*v*M-g*E*T;break;case"ZYX":this._x=g*v*M-d*E*T,this._y=d*E*M+g*v*T,this._z=d*v*T-g*E*M,this._w=d*v*M+g*E*T;break;case"YZX":this._x=g*v*M+d*E*T,this._y=d*E*M+g*v*T,this._z=d*v*T-g*E*M,this._w=d*v*M-g*E*T;break;case"XZY":this._x=g*v*M-d*E*T,this._y=d*E*M-g*v*T,this._z=d*v*T+g*E*M,this._w=d*v*M+g*E*T;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],p=i[5],m=i[9],d=i[2],v=i[6],M=i[10],g=s+p+M;if(g>0){const E=.5/Math.sqrt(g+1);this._w=.25/E,this._x=(v-m)*E,this._y=(c-d)*E,this._z=(h-l)*E}else if(s>p&&s>M){const E=2*Math.sqrt(1+s-p-M);this._w=(v-m)/E,this._x=.25*E,this._y=(l+h)/E,this._z=(c+d)/E}else if(p>M){const E=2*Math.sqrt(1+p-s-M);this._w=(c-d)/E,this._x=(l+h)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+M-s-p);this._w=(h-l)/E,this._x=(c+d)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,p=i._x,m=i._y,d=i._z,v=i._w;return this._x=s*v+h*p+l*d-c*m,this._y=l*v+h*m+c*p-s*d,this._z=c*v+h*d+s*m-l*p,this._w=h*v-s*p-l*m-c*d,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,p=this.dot(t);p<0&&(s=-s,l=-l,c=-c,h=-h,p=-p);let m=1-i;if(p<.9995){const d=Math.acos(p),v=Math.sin(d);m=Math.sin(m*d)/v,i=Math.sin(i*d)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rp=class rp{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(c_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(c_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,p=t.z,m=t.w,d=2*(h*l-p*s),v=2*(p*i-c*l),M=2*(c*s-h*i);return this.x=i+m*d+h*M-p*v,this.y=s+m*v+p*d-c*M,this.z=l+m*M+c*v-h*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this.z=be(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this.z=be(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*h-s*m,this.z=s*p-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rp.prototype.isVector3=!0;let K=rp;const vh=new K,c_=new jr,op=class op{constructor(t,i,s,l,c,h,p,m,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,p,m,d)}set(t,i,s,l,c,h,p,m,d){const v=this.elements;return v[0]=t,v[1]=l,v[2]=p,v[3]=i,v[4]=c,v[5]=m,v[6]=s,v[7]=h,v[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],p=s[3],m=s[6],d=s[1],v=s[4],M=s[7],g=s[2],E=s[5],T=s[8],L=l[0],S=l[3],x=l[6],A=l[1],D=l[4],U=l[7],F=l[2],O=l[5],P=l[8];return c[0]=h*L+p*A+m*F,c[3]=h*S+p*D+m*O,c[6]=h*x+p*U+m*P,c[1]=d*L+v*A+M*F,c[4]=d*S+v*D+M*O,c[7]=d*x+v*U+M*P,c[2]=g*L+E*A+T*F,c[5]=g*S+E*D+T*O,c[8]=g*x+E*U+T*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],p=t[5],m=t[6],d=t[7],v=t[8];return i*h*v-i*p*d-s*c*v+s*p*m+l*c*d-l*h*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],p=t[5],m=t[6],d=t[7],v=t[8],M=v*h-p*d,g=p*m-v*c,E=d*c-h*m,T=i*M+s*g+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const L=1/T;return t[0]=M*L,t[1]=(l*d-v*s)*L,t[2]=(p*s-l*h)*L,t[3]=g*L,t[4]=(v*i-l*m)*L,t[5]=(l*c-p*i)*L,t[6]=E*L,t[7]=(s*m-d*i)*L,t[8]=(h*i-s*c)*L,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,p){const m=Math.cos(c),d=Math.sin(c);return this.set(s*m,s*d,-s*(m*h+d*p)+h+t,-l*d,l*m,-l*(-d*h+m*p)+p+i,0,0,1),this}scale(t,i){return this.premultiply(xh.makeScale(t,i)),this}rotate(t){return this.premultiply(xh.makeRotation(-t)),this}translate(t,i){return this.premultiply(xh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};op.prototype.isMatrix3=!0;let oe=op;const xh=new oe,u_=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f_=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oy(){const o={enabled:!0,workingColorSpace:Zc,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ge&&(l.r=Aa(l.r),l.g=Aa(l.g),l.b=Aa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(l.r=Vr(l.r),l.g=Vr(l.g),l.b=Vr(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===fs?Kc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Pd("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Pd("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Zc]:{primaries:t,whitePoint:s,transfer:Kc,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:t,whitePoint:s,transfer:Ge,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),o}const Ee=oy();function Aa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Vr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Cr;class ly{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Cr===void 0&&(Cr=Qc("canvas")),Cr.width=t.width,Cr.height=t.height;const l=Cr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Cr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Qc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Aa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Aa(i[s]/255)*255):i[s]=Aa(i[s]);return{data:i,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cy=0;class Kd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=il(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,p=l.length;h<p;h++)l[h].isDataTexture?c.push(Sh(l[h].image)):c.push(Sh(l[h]))}else c=Sh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function Sh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ly.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let uy=0;const Mh=new K;class kn extends js{constructor(t=kn.DEFAULT_IMAGE,i=kn.DEFAULT_MAPPING,s=Ea,l=Ea,c=Vn,h=ks,p=Pi,m=hi,d=kn.DEFAULT_ANISOTROPY,v=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=il(),this.name="",this.source=new Kd(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=d,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ie(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case Ea:t.x=t.x<0?0:1;break;case id:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case Ea:t.y=t.y<0?0:1;break;case id:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=dv;kn.DEFAULT_ANISOTROPY=1;const lp=class lp{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const m=t.elements,d=m[0],v=m[4],M=m[8],g=m[1],E=m[5],T=m[9],L=m[2],S=m[6],x=m[10];if(Math.abs(v-g)<.01&&Math.abs(M-L)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+g)<.1&&Math.abs(M+L)<.1&&Math.abs(T+S)<.1&&Math.abs(d+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(d+1)/2,U=(E+1)/2,F=(x+1)/2,O=(v+g)/4,P=(M+L)/4,y=(T+S)/4;return D>U&&D>F?D<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(D),l=O/s,c=P/s):U>F?U<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),s=O/l,c=y/l):F<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),s=P/c,l=y/c),this.set(s,l,c,i),this}let A=Math.sqrt((S-T)*(S-T)+(M-L)*(M-L)+(g-v)*(g-v));return Math.abs(A)<.001&&(A=1),this.x=(S-T)/A,this.y=(M-L)/A,this.z=(g-v)/A,this.w=Math.acos((d+E+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this.z=be(this.z,t.z,i.z),this.w=be(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this.z=be(this.z,t,i),this.w=be(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lp.prototype.isVector4=!0;let ln=lp;class fy extends js{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new ln(0,0,t,i),this.scissorTest=!1,this.viewport=new ln(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:s.depth},c=new kn(l),h=s.count;for(let p=0;p<h;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){const i={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Kd(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends fy{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class yv extends kn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hy extends kn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $c=class $c{constructor(t,i,s,l,c,h,p,m,d,v,M,g,E,T,L,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,p,m,d,v,M,g,E,T,L,S)}set(t,i,s,l,c,h,p,m,d,v,M,g,E,T,L,S){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=p,x[13]=m,x[2]=d,x[6]=v,x[10]=M,x[14]=g,x[3]=E,x[7]=T,x[11]=L,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $c().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinant()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const i=this.elements,s=t.elements,l=1/wr.setFromMatrixColumn(t,0).length(),c=1/wr.setFromMatrixColumn(t,1).length(),h=1/wr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),p=Math.sin(s),m=Math.cos(l),d=Math.sin(l),v=Math.cos(c),M=Math.sin(c);if(t.order==="XYZ"){const g=h*v,E=h*M,T=p*v,L=p*M;i[0]=m*v,i[4]=-m*M,i[8]=d,i[1]=E+T*d,i[5]=g-L*d,i[9]=-p*m,i[2]=L-g*d,i[6]=T+E*d,i[10]=h*m}else if(t.order==="YXZ"){const g=m*v,E=m*M,T=d*v,L=d*M;i[0]=g+L*p,i[4]=T*p-E,i[8]=h*d,i[1]=h*M,i[5]=h*v,i[9]=-p,i[2]=E*p-T,i[6]=L+g*p,i[10]=h*m}else if(t.order==="ZXY"){const g=m*v,E=m*M,T=d*v,L=d*M;i[0]=g-L*p,i[4]=-h*M,i[8]=T+E*p,i[1]=E+T*p,i[5]=h*v,i[9]=L-g*p,i[2]=-h*d,i[6]=p,i[10]=h*m}else if(t.order==="ZYX"){const g=h*v,E=h*M,T=p*v,L=p*M;i[0]=m*v,i[4]=T*d-E,i[8]=g*d+L,i[1]=m*M,i[5]=L*d+g,i[9]=E*d-T,i[2]=-d,i[6]=p*m,i[10]=h*m}else if(t.order==="YZX"){const g=h*m,E=h*d,T=p*m,L=p*d;i[0]=m*v,i[4]=L-g*M,i[8]=T*M+E,i[1]=M,i[5]=h*v,i[9]=-p*v,i[2]=-d*v,i[6]=E*M+T,i[10]=g-L*M}else if(t.order==="XZY"){const g=h*m,E=h*d,T=p*m,L=p*d;i[0]=m*v,i[4]=-M,i[8]=d*v,i[1]=g*M+L,i[5]=h*v,i[9]=E*M-T,i[2]=T*M-E,i[6]=p*v,i[10]=L*M+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dy,t,py)}lookAt(t,i,s){const l=this.elements;return ui.subVectors(t,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),as.crossVectors(s,ui),as.lengthSq()===0&&(Math.abs(s.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),as.crossVectors(s,ui)),as.normalize(),gc.crossVectors(ui,as),l[0]=as.x,l[4]=gc.x,l[8]=ui.x,l[1]=as.y,l[5]=gc.y,l[9]=ui.y,l[2]=as.z,l[6]=gc.z,l[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],p=s[4],m=s[8],d=s[12],v=s[1],M=s[5],g=s[9],E=s[13],T=s[2],L=s[6],S=s[10],x=s[14],A=s[3],D=s[7],U=s[11],F=s[15],O=l[0],P=l[4],y=l[8],w=l[12],V=l[1],z=l[5],W=l[9],ot=l[13],ct=l[2],q=l[6],B=l[10],G=l[14],rt=l[3],pt=l[7],Mt=l[11],I=l[15];return c[0]=h*O+p*V+m*ct+d*rt,c[4]=h*P+p*z+m*q+d*pt,c[8]=h*y+p*W+m*B+d*Mt,c[12]=h*w+p*ot+m*G+d*I,c[1]=v*O+M*V+g*ct+E*rt,c[5]=v*P+M*z+g*q+E*pt,c[9]=v*y+M*W+g*B+E*Mt,c[13]=v*w+M*ot+g*G+E*I,c[2]=T*O+L*V+S*ct+x*rt,c[6]=T*P+L*z+S*q+x*pt,c[10]=T*y+L*W+S*B+x*Mt,c[14]=T*w+L*ot+S*G+x*I,c[3]=A*O+D*V+U*ct+F*rt,c[7]=A*P+D*z+U*q+F*pt,c[11]=A*y+D*W+U*B+F*Mt,c[15]=A*w+D*ot+U*G+F*I,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],p=t[5],m=t[9],d=t[13],v=t[2],M=t[6],g=t[10],E=t[14],T=t[3],L=t[7],S=t[11],x=t[15],A=m*E-d*g,D=p*E-d*M,U=p*g-m*M,F=h*E-d*v,O=h*g-m*v,P=h*M-p*v;return i*(L*A-S*D+x*U)-s*(T*A-S*F+x*O)+l*(T*D-L*F+x*P)-c*(T*U-L*O+S*P)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],p=t[5],m=t[6],d=t[7],v=t[8],M=t[9],g=t[10],E=t[11],T=t[12],L=t[13],S=t[14],x=t[15],A=i*p-s*h,D=i*m-l*h,U=i*d-c*h,F=s*m-l*p,O=s*d-c*p,P=l*d-c*m,y=v*L-M*T,w=v*S-g*T,V=v*x-E*T,z=M*S-g*L,W=M*x-E*L,ot=g*x-E*S,ct=A*ot-D*W+U*z+F*V-O*w+P*y;if(ct===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/ct;return t[0]=(p*ot-m*W+d*z)*q,t[1]=(l*W-s*ot-c*z)*q,t[2]=(L*P-S*O+x*F)*q,t[3]=(g*O-M*P-E*F)*q,t[4]=(m*V-h*ot-d*w)*q,t[5]=(i*ot-l*V+c*w)*q,t[6]=(S*U-T*P-x*D)*q,t[7]=(v*P-g*U+E*D)*q,t[8]=(h*W-p*V+d*y)*q,t[9]=(s*V-i*W-c*y)*q,t[10]=(T*O-L*U+x*A)*q,t[11]=(M*U-v*O-E*A)*q,t[12]=(p*w-h*z-m*y)*q,t[13]=(i*z-s*w+l*y)*q,t[14]=(L*D-T*F-S*A)*q,t[15]=(v*F-M*D+g*A)*q,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,p=t.y,m=t.z,d=c*h,v=c*p;return this.set(d*h+s,d*p-l*m,d*m+l*p,0,d*p+l*m,v*p+s,v*m-l*h,0,d*m-l*p,v*m+l*h,c*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,p=i._z,m=i._w,d=c+c,v=h+h,M=p+p,g=c*d,E=c*v,T=c*M,L=h*v,S=h*M,x=p*M,A=m*d,D=m*v,U=m*M,F=s.x,O=s.y,P=s.z;return l[0]=(1-(L+x))*F,l[1]=(E+U)*F,l[2]=(T-D)*F,l[3]=0,l[4]=(E-U)*O,l[5]=(1-(g+x))*O,l[6]=(S+A)*O,l[7]=0,l[8]=(T+D)*P,l[9]=(S-A)*P,l[10]=(1-(g+L))*P,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinant();if(c===0)return s.set(1,1,1),i.identity(),this;let h=wr.set(l[0],l[1],l[2]).length();const p=wr.set(l[4],l[5],l[6]).length(),m=wr.set(l[8],l[9],l[10]).length();c<0&&(h=-h),Ui.copy(this);const d=1/h,v=1/p,M=1/m;return Ui.elements[0]*=d,Ui.elements[1]*=d,Ui.elements[2]*=d,Ui.elements[4]*=v,Ui.elements[5]*=v,Ui.elements[6]*=v,Ui.elements[8]*=M,Ui.elements[9]*=M,Ui.elements[10]*=M,i.setFromRotationMatrix(Ui),s.x=h,s.y=p,s.z=m,this}makePerspective(t,i,s,l,c,h,p=ji,m=!1){const d=this.elements,v=2*c/(i-t),M=2*c/(s-l),g=(i+t)/(i-t),E=(s+l)/(s-l);let T,L;if(m)T=c/(h-c),L=h*c/(h-c);else if(p===ji)T=-(h+c)/(h-c),L=-2*h*c/(h-c);else if(p===nl)T=-h/(h-c),L=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return d[0]=v,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=M,d[9]=E,d[13]=0,d[2]=0,d[6]=0,d[10]=T,d[14]=L,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,i,s,l,c,h,p=ji,m=!1){const d=this.elements,v=2/(i-t),M=2/(s-l),g=-(i+t)/(i-t),E=-(s+l)/(s-l);let T,L;if(m)T=1/(h-c),L=h/(h-c);else if(p===ji)T=-2/(h-c),L=-(h+c)/(h-c);else if(p===nl)T=-1/(h-c),L=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return d[0]=v,d[4]=0,d[8]=0,d[12]=g,d[1]=0,d[5]=M,d[9]=0,d[13]=E,d[2]=0,d[6]=0,d[10]=T,d[14]=L,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};$c.prototype.isMatrix4=!0;let pn=$c;const wr=new K,Ui=new pn,dy=new K(0,0,0),py=new K(1,1,1),as=new K,gc=new K,ui=new K,h_=new pn,d_=new jr;class ps{constructor(t=0,i=0,s=0,l=ps.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],p=l[8],m=l[1],d=l[5],v=l[9],M=l[2],g=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(g,d),this._z=0);break;case"YXZ":this._x=Math.asin(-be(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,E),this._z=Math.atan2(m,d)):(this._y=Math.atan2(-M,c),this._z=0);break;case"ZXY":this._x=Math.asin(be(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-M,E),this._z=Math.atan2(-h,d)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-be(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(g,E),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,d));break;case"YZX":this._z=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,d),this._y=Math.atan2(-M,c)):(this._x=0,this._y=Math.atan2(p,E));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,d),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-v,E),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return h_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(h_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return d_.setFromEuler(this),this.setFromQuaternion(d_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ps.DEFAULT_ORDER="XYZ";class Ev{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let my=0;const p_=new K,Dr=new jr,_a=new pn,_c=new K,qo=new K,gy=new K,_y=new jr,m_=new K(1,0,0),g_=new K(0,1,0),__=new K(0,0,1),v_={type:"added"},vy={type:"removed"},Ur={type:"childadded",child:null},yh={type:"childremoved",child:null};class Bn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const t=new K,i=new ps,s=new jr,l=new K(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new pn},normalMatrix:{value:new oe}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ev,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Dr.setFromAxisAngle(t,i),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,i){return Dr.setFromAxisAngle(t,i),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(m_,t)}rotateY(t){return this.rotateOnAxis(g_,t)}rotateZ(t){return this.rotateOnAxis(__,t)}translateOnAxis(t,i){return p_.copy(t).applyQuaternion(this.quaternion),this.position.add(p_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(m_,t)}translateY(t){return this.translateOnAxis(g_,t)}translateZ(t){return this.translateOnAxis(__,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?_c.copy(t):_c.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(qo,_c,this.up):_a.lookAt(_c,qo,this.up),this.quaternion.setFromRotationMatrix(_a),l&&(_a.extractRotation(l.matrixWorld),Dr.setFromRotationMatrix(_a),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(v_),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(vy),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_a.multiply(t.parent.matrixWorld)),t.applyMatrix4(_a),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(v_),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,gy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,_y,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let d=0,v=m.length;d<v;d++){const M=m[d];c(t.shapes,M)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,d=this.material.length;m<d;m++)p.push(c(t.materials,this.material[m]));l.material=p}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(t.animations,m))}}if(i){const p=h(t.geometries),m=h(t.materials),d=h(t.textures),v=h(t.images),M=h(t.shapes),g=h(t.skeletons),E=h(t.animations),T=h(t.nodes);p.length>0&&(s.geometries=p),m.length>0&&(s.materials=m),d.length>0&&(s.textures=d),v.length>0&&(s.images=v),M.length>0&&(s.shapes=M),g.length>0&&(s.skeletons=g),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(p){const m=[];for(const d in p){const v=p[d];delete v.metadata,m.push(v)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}Bn.DEFAULT_UP=new K(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dn extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xy={type:"move"};class Eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const p=this._targetRay,m=this._grip,d=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(d&&t.hand){h=!0;for(const L of t.hand.values()){const S=i.getJointPose(L,s),x=this._getHandJoint(d,L);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=d.joints["index-finger-tip"],M=d.joints["thumb-tip"],g=v.position.distanceTo(M.position),E=.02,T=.005;d.inputState.pinching&&g>E+T?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&g<=E-T&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));p!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),d!==null&&(d.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new dn;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const bv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},vc={h:0,s:0,l:0};function bh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Te{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ee.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ee.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ee.workingColorSpace){if(t=ry(t,1),i=be(i,0,1),s=be(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=bh(h,c,t+1/3),this.g=bh(h,c,t),this.b=bh(h,c,t-1/3)}return Ee.colorSpaceToWorking(this,l),this}setStyle(t,i=Ei){function s(c){c!==void 0&&parseFloat(c)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],p=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ie("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ei){const s=bv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Aa(t.r),this.g=Aa(t.g),this.b=Aa(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ei){return Ee.workingToColorSpace(Hn.copy(this),t),Math.round(be(Hn.r*255,0,255))*65536+Math.round(be(Hn.g*255,0,255))*256+Math.round(be(Hn.b*255,0,255))}getHexString(t=Ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ee.workingColorSpace){Ee.workingToColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,c=Hn.b,h=Math.max(s,l,c),p=Math.min(s,l,c);let m,d;const v=(p+h)/2;if(p===h)m=0,d=0;else{const M=h-p;switch(d=v<=.5?M/(h+p):M/(2-h-p),h){case s:m=(l-c)/M+(l<c?6:0);break;case l:m=(c-s)/M+2;break;case c:m=(s-l)/M+4;break}m/=6}return t.h=m,t.s=d,t.l=v,t}getRGB(t,i=Ee.workingColorSpace){return Ee.workingToColorSpace(Hn.copy(this),i),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Ei){Ee.workingToColorSpace(Hn.copy(this),t);const i=Hn.r,s=Hn.g,l=Hn.b;return t!==Ei?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+i,ss.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ss),t.getHSL(vc);const s=_h(ss.h,vc.h,i),l=_h(ss.s,vc.s,i),c=_h(ss.l,vc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Te;Te.NAMES=bv;class Qd{constructor(t,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new Te(t),this.near=i,this.far=s}clone(){return new Qd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sy extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Li=new K,va=new K,Th=new K,xa=new K,Lr=new K,Nr=new K,x_=new K,Ah=new K,Rh=new K,Ch=new K,wh=new ln,Dh=new ln,Uh=new ln;class Oi{constructor(t=new K,i=new K,s=new K){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Li.subVectors(t,i),l.cross(Li);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Li.subVectors(l,i),va.subVectors(s,i),Th.subVectors(t,i);const h=Li.dot(Li),p=Li.dot(va),m=Li.dot(Th),d=va.dot(va),v=va.dot(Th),M=h*d-p*p;if(M===0)return c.set(0,0,0),null;const g=1/M,E=(d*m-p*v)*g,T=(h*v-p*m)*g;return c.set(1-E-T,T,E)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(t,i,s,l,c,h,p,m){return this.getBarycoord(t,i,s,l,xa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,xa.x),m.addScaledVector(h,xa.y),m.addScaledVector(p,xa.z),m)}static getInterpolatedAttribute(t,i,s,l,c,h){return wh.setScalar(0),Dh.setScalar(0),Uh.setScalar(0),wh.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,s),Uh.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(wh,c.x),h.addScaledVector(Dh,c.y),h.addScaledVector(Uh,c.z),h}static isFrontFacing(t,i,s,l){return Li.subVectors(s,i),va.subVectors(t,i),Li.cross(va).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Li.cross(va).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Oi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Oi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,p;Lr.subVectors(l,s),Nr.subVectors(c,s),Ah.subVectors(t,s);const m=Lr.dot(Ah),d=Nr.dot(Ah);if(m<=0&&d<=0)return i.copy(s);Rh.subVectors(t,l);const v=Lr.dot(Rh),M=Nr.dot(Rh);if(v>=0&&M<=v)return i.copy(l);const g=m*M-v*d;if(g<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(Lr,h);Ch.subVectors(t,c);const E=Lr.dot(Ch),T=Nr.dot(Ch);if(T>=0&&E<=T)return i.copy(c);const L=E*d-m*T;if(L<=0&&d>=0&&T<=0)return p=d/(d-T),i.copy(s).addScaledVector(Nr,p);const S=v*T-E*M;if(S<=0&&M-v>=0&&E-T>=0)return x_.subVectors(c,l),p=(M-v)/(M-v+(E-T)),i.copy(l).addScaledVector(x_,p);const x=1/(S+L+g);return h=L*x,p=g*x,i.copy(s).addScaledVector(Lr,h).addScaledVector(Nr,p)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ba{constructor(t=new K(1/0,1/0,1/0),i=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Ni.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Ni.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Ni.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,p=c.count;h<p;h++)t.isMesh===!0?t.getVertexPosition(h,Ni):Ni.fromBufferAttribute(c,h),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),xc.copy(s.boundingBox)),xc.applyMatrix4(t.matrixWorld),this.union(xc)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),Sc.subVectors(this.max,Yo),Or.subVectors(t.a,Yo),Pr.subVectors(t.b,Yo),Br.subVectors(t.c,Yo),rs.subVectors(Pr,Or),os.subVectors(Br,Pr),Os.subVectors(Or,Br);let i=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Os.z,Os.y,rs.z,0,-rs.x,os.z,0,-os.x,Os.z,0,-Os.x,-rs.y,rs.x,0,-os.y,os.x,0,-Os.y,Os.x,0];return!Lh(i,Or,Pr,Br,Sc)||(i=[1,0,0,0,1,0,0,0,1],!Lh(i,Or,Pr,Br,Sc))?!1:(Mc.crossVectors(rs,os),i=[Mc.x,Mc.y,Mc.z],Lh(i,Or,Pr,Br,Sc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Sa=[new K,new K,new K,new K,new K,new K,new K,new K],Ni=new K,xc=new ba,Or=new K,Pr=new K,Br=new K,rs=new K,os=new K,Os=new K,Yo=new K,Sc=new K,Mc=new K,Ps=new K;function Lh(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Ps.fromArray(o,c);const p=l.x*Math.abs(Ps.x)+l.y*Math.abs(Ps.y)+l.z*Math.abs(Ps.z),m=t.dot(Ps),d=i.dot(Ps),v=s.dot(Ps);if(Math.max(-Math.max(m,d,v),Math.min(m,d,v))>p)return!1}return!0}const Sn=new K,yc=new Ae;let My=0;class Qi extends js{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:My++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=s_,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)yc.fromBufferAttribute(this,i),yc.applyMatrix3(t),this.setXY(i,yc.x,yc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Wo(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Wo(i,this.array)),i}setX(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Wo(i,this.array)),i}setY(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Wo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Wo(i,this.array)),i}setW(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),c=$n(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==s_&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Tv extends Qi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Av extends Qi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Cn extends Qi{constructor(t,i,s){super(new Float32Array(t),i,s)}}const yy=new ba,jo=new K,Nh=new K;class Jd{constructor(t=new K,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):yy.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jo.subVectors(t,this.center);const i=jo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(jo,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jo.copy(t.center).add(Nh)),this.expandByPoint(jo.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ey=0;const yi=new pn,Oh=new Bn,Ir=new K,fi=new ba,Zo=new ba,Rn=new K;class Ti extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ny(t)?Av:Tv)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,i,s){return yi.makeTranslation(t,i,s),this.applyMatrix4(yi),this}scale(t,i,s){return yi.makeScale(t,i,s),this.applyMatrix4(yi),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Cn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];fi.setFromBufferAttribute(c),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jd);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const p=i[c];Zo.setFromBufferAttribute(p),this.morphTargetsRelative?(Rn.addVectors(fi.min,Zo.min),fi.expandByPoint(Rn),Rn.addVectors(fi.max,Zo.max),fi.expandByPoint(Rn)):(fi.expandByPoint(Zo.min),fi.expandByPoint(Zo.max))}fi.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Rn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Rn));if(i)for(let c=0,h=i.length;c<h;c++){const p=i[c],m=this.morphTargetsRelative;for(let d=0,v=p.count;d<v;d++)Rn.fromBufferAttribute(p,d),m&&(Ir.fromBufferAttribute(t,d),Rn.add(Ir)),l=Math.max(l,s.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),p=[],m=[];for(let y=0;y<s.count;y++)p[y]=new K,m[y]=new K;const d=new K,v=new K,M=new K,g=new Ae,E=new Ae,T=new Ae,L=new K,S=new K;function x(y,w,V){d.fromBufferAttribute(s,y),v.fromBufferAttribute(s,w),M.fromBufferAttribute(s,V),g.fromBufferAttribute(c,y),E.fromBufferAttribute(c,w),T.fromBufferAttribute(c,V),v.sub(d),M.sub(d),E.sub(g),T.sub(g);const z=1/(E.x*T.y-T.x*E.y);isFinite(z)&&(L.copy(v).multiplyScalar(T.y).addScaledVector(M,-E.y).multiplyScalar(z),S.copy(M).multiplyScalar(E.x).addScaledVector(v,-T.x).multiplyScalar(z),p[y].add(L),p[w].add(L),p[V].add(L),m[y].add(S),m[w].add(S),m[V].add(S))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let y=0,w=A.length;y<w;++y){const V=A[y],z=V.start,W=V.count;for(let ot=z,ct=z+W;ot<ct;ot+=3)x(t.getX(ot+0),t.getX(ot+1),t.getX(ot+2))}const D=new K,U=new K,F=new K,O=new K;function P(y){F.fromBufferAttribute(l,y),O.copy(F);const w=p[y];D.copy(w),D.sub(F.multiplyScalar(F.dot(w))).normalize(),U.crossVectors(O,w);const z=U.dot(m[y])<0?-1:1;h.setXYZW(y,D.x,D.y,D.z,z)}for(let y=0,w=A.length;y<w;++y){const V=A[y],z=V.start,W=V.count;for(let ot=z,ct=z+W;ot<ct;ot+=3)P(t.getX(ot+0)),P(t.getX(ot+1)),P(t.getX(ot+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,E=s.count;g<E;g++)s.setXYZ(g,0,0,0);const l=new K,c=new K,h=new K,p=new K,m=new K,d=new K,v=new K,M=new K;if(t)for(let g=0,E=t.count;g<E;g+=3){const T=t.getX(g+0),L=t.getX(g+1),S=t.getX(g+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),v.subVectors(h,c),M.subVectors(l,c),v.cross(M),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,L),d.fromBufferAttribute(s,S),p.add(v),m.add(v),d.add(v),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(L,m.x,m.y,m.z),s.setXYZ(S,d.x,d.y,d.z)}else for(let g=0,E=i.count;g<E;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),h.fromBufferAttribute(i,g+2),v.subVectors(h,c),M.subVectors(l,c),v.cross(M),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Rn.fromBufferAttribute(t,i),Rn.normalize(),t.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(p,m){const d=p.array,v=p.itemSize,M=p.normalized,g=new d.constructor(m.length*v);let E=0,T=0;for(let L=0,S=m.length;L<S;L++){p.isInterleavedBufferAttribute?E=m[L]*p.data.stride+p.offset:E=m[L]*v;for(let x=0;x<v;x++)g[T++]=d[E++]}return new Qi(g,v,M)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ti,s=this.index.array,l=this.attributes;for(const p in l){const m=l[p],d=t(m,s);i.setAttribute(p,d)}const c=this.morphAttributes;for(const p in c){const m=[],d=c[p];for(let v=0,M=d.length;v<M;v++){const g=d[v],E=t(g,s);m.push(E)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let p=0,m=h.length;p<m;p++){const d=h[p];i.addGroup(d.start,d.count,d.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const d in m)m[d]!==void 0&&(t[d]=m[d]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const d=s[m];t.data.attributes[m]=d.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const d=this.morphAttributes[m],v=[];for(let M=0,g=d.length;M<g;M++){const E=d[M];v.push(E.toJSON(t.data))}v.length>0&&(l[m]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const p=this.boundingSphere;return p!==null&&(t.data.boundingSphere=p.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const d in l){const v=l[d];this.setAttribute(d,v.clone(i))}const c=t.morphAttributes;for(const d in c){const v=[],M=c[d];for(let g=0,E=M.length;g<E;g++)v.push(M[g].clone(i));this.morphAttributes[d]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let d=0,v=h.length;d<v;d++){const M=h[d];this.addGroup(M.start,M.count,M.materialIndex)}const p=t.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let by=0;class al extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=il(),this.name="",this.type="Material",this.blending=Hr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Zh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ie(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(s.blending=this.blending),this.side!==ds&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==jh&&(s.blendSrc=this.blendSrc),this.blendDst!==Zh&&(s.blendDst=this.blendDst),this.blendEquation!==Gs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==a_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const p in c){const m=c[p];delete m.metadata,h.push(m)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ma=new K,Ph=new K,Ec=new K,ls=new K,Bh=new K,bc=new K,Ih=new K;class Ty{constructor(t=new K,i=new K(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ma)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ma.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ma.copy(this.origin).addScaledVector(this.direction,i),Ma.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Ph.copy(t).add(i).multiplyScalar(.5),Ec.copy(i).sub(t).normalize(),ls.copy(this.origin).sub(Ph);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Ec),p=ls.dot(this.direction),m=-ls.dot(Ec),d=ls.lengthSq(),v=Math.abs(1-h*h);let M,g,E,T;if(v>0)if(M=h*m-p,g=h*p-m,T=c*v,M>=0)if(g>=-T)if(g<=T){const L=1/v;M*=L,g*=L,E=M*(M+h*g+2*p)+g*(h*M+g+2*m)+d}else g=c,M=Math.max(0,-(h*g+p)),E=-M*M+g*(g+2*m)+d;else g=-c,M=Math.max(0,-(h*g+p)),E=-M*M+g*(g+2*m)+d;else g<=-T?(M=Math.max(0,-(-h*c+p)),g=M>0?-c:Math.min(Math.max(-c,-m),c),E=-M*M+g*(g+2*m)+d):g<=T?(M=0,g=Math.min(Math.max(-c,-m),c),E=g*(g+2*m)+d):(M=Math.max(0,-(h*c+p)),g=M>0?c:Math.min(Math.max(-c,-m),c),E=-M*M+g*(g+2*m)+d);else g=h>0?-c:c,M=Math.max(0,-(h*g+p)),E=-M*M+g*(g+2*m)+d;return s&&s.copy(this.origin).addScaledVector(this.direction,M),l&&l.copy(Ph).addScaledVector(Ec,g),E}intersectSphere(t,i){Ma.subVectors(t.center,this.origin);const s=Ma.dot(this.direction),l=Ma.dot(Ma)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),p=s-h,m=s+h;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,p,m;const d=1/this.direction.x,v=1/this.direction.y,M=1/this.direction.z,g=this.origin;return d>=0?(s=(t.min.x-g.x)*d,l=(t.max.x-g.x)*d):(s=(t.max.x-g.x)*d,l=(t.min.x-g.x)*d),v>=0?(c=(t.min.y-g.y)*v,h=(t.max.y-g.y)*v):(c=(t.max.y-g.y)*v,h=(t.min.y-g.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),M>=0?(p=(t.min.z-g.z)*M,m=(t.max.z-g.z)*M):(p=(t.max.z-g.z)*M,m=(t.min.z-g.z)*M),s>m||p>l)||((p>s||s!==s)&&(s=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ma)!==null}intersectTriangle(t,i,s,l,c){Bh.subVectors(i,t),bc.subVectors(s,t),Ih.crossVectors(Bh,bc);let h=this.direction.dot(Ih),p;if(h>0){if(l)return null;p=1}else if(h<0)p=-1,h=-h;else return null;ls.subVectors(this.origin,t);const m=p*this.direction.dot(bc.crossVectors(ls,bc));if(m<0)return null;const d=p*this.direction.dot(Bh.cross(ls));if(d<0||m+d>h)return null;const v=-p*ls.dot(Ih);return v<0?null:this.at(v/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jc extends al{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=rv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const S_=new pn,Bs=new Ty,Tc=new Jd,M_=new K,Ac=new K,Rc=new K,Cc=new K,zh=new K,wc=new K,y_=new K,Dc=new K;class Jt extends Bn{constructor(t=new Ti,i=new Jc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const p=this.morphTargetInfluences;if(c&&p){wc.set(0,0,0);for(let m=0,d=c.length;m<d;m++){const v=p[m],M=c[m];v!==0&&(zh.fromBufferAttribute(M,t),h?wc.addScaledVector(zh,v):wc.addScaledVector(zh.sub(i),v))}i.add(wc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Tc.copy(s.boundingSphere),Tc.applyMatrix4(c),Bs.copy(t.ray).recast(t.near),!(Tc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Tc,M_)===null||Bs.origin.distanceToSquared(M_)>(t.far-t.near)**2))&&(S_.copy(c).invert(),Bs.copy(t.ray).applyMatrix4(S_),!(s.boundingBox!==null&&Bs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Bs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,p=c.index,m=c.attributes.position,d=c.attributes.uv,v=c.attributes.uv1,M=c.attributes.normal,g=c.groups,E=c.drawRange;if(p!==null)if(Array.isArray(h))for(let T=0,L=g.length;T<L;T++){const S=g[T],x=h[S.materialIndex],A=Math.max(S.start,E.start),D=Math.min(p.count,Math.min(S.start+S.count,E.start+E.count));for(let U=A,F=D;U<F;U+=3){const O=p.getX(U),P=p.getX(U+1),y=p.getX(U+2);l=Uc(this,x,t,s,d,v,M,O,P,y),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(p.count,E.start+E.count);for(let S=T,x=L;S<x;S+=3){const A=p.getX(S),D=p.getX(S+1),U=p.getX(S+2);l=Uc(this,h,t,s,d,v,M,A,D,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,L=g.length;T<L;T++){const S=g[T],x=h[S.materialIndex],A=Math.max(S.start,E.start),D=Math.min(m.count,Math.min(S.start+S.count,E.start+E.count));for(let U=A,F=D;U<F;U+=3){const O=U,P=U+1,y=U+2;l=Uc(this,x,t,s,d,v,M,O,P,y),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),L=Math.min(m.count,E.start+E.count);for(let S=T,x=L;S<x;S+=3){const A=S,D=S+1,U=S+2;l=Uc(this,h,t,s,d,v,M,A,D,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function Ay(o,t,i,s,l,c,h,p){let m;if(t.side===qn?m=s.intersectTriangle(h,c,l,!0,p):m=s.intersectTriangle(l,c,h,t.side===ds,p),m===null)return null;Dc.copy(p),Dc.applyMatrix4(o.matrixWorld);const d=i.ray.origin.distanceTo(Dc);return d<i.near||d>i.far?null:{distance:d,point:Dc.clone(),object:o}}function Uc(o,t,i,s,l,c,h,p,m,d){o.getVertexPosition(p,Ac),o.getVertexPosition(m,Rc),o.getVertexPosition(d,Cc);const v=Ay(o,t,i,s,Ac,Rc,Cc,y_);if(v){const M=new K;Oi.getBarycoord(y_,Ac,Rc,Cc,M),l&&(v.uv=Oi.getInterpolatedAttribute(l,p,m,d,M,new Ae)),c&&(v.uv1=Oi.getInterpolatedAttribute(c,p,m,d,M,new Ae)),h&&(v.normal=Oi.getInterpolatedAttribute(h,p,m,d,M,new K),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:p,b:m,c:d,normal:new K,materialIndex:0};Oi.getNormal(Ac,Rc,Cc,g.normal),v.face=g,v.barycoord=M}return v}class Ry extends kn{constructor(t=null,i=1,s=1,l,c,h,p,m,d=Pn,v=Pn,M,g){super(null,h,p,m,d,v,l,c,M,g),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fh=new K,Cy=new K,wy=new oe;class Fs{constructor(t=new K(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Fh.subVectors(s,i).cross(Cy.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Fh),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||wy.getNormalMatrix(t),l=this.coplanarPoint(Fh).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new Jd,Dy=new Ae(.5,.5),Lc=new K;class $d{constructor(t=new Fs,i=new Fs,s=new Fs,l=new Fs,c=new Fs,h=new Fs){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const p=this.planes;return p[0].copy(t),p[1].copy(i),p[2].copy(s),p[3].copy(l),p[4].copy(c),p[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ji,s=!1){const l=this.planes,c=t.elements,h=c[0],p=c[1],m=c[2],d=c[3],v=c[4],M=c[5],g=c[6],E=c[7],T=c[8],L=c[9],S=c[10],x=c[11],A=c[12],D=c[13],U=c[14],F=c[15];if(l[0].setComponents(d-h,E-v,x-T,F-A).normalize(),l[1].setComponents(d+h,E+v,x+T,F+A).normalize(),l[2].setComponents(d+p,E+M,x+L,F+D).normalize(),l[3].setComponents(d-p,E-M,x-L,F-D).normalize(),s)l[4].setComponents(m,g,S,U).normalize(),l[5].setComponents(d-m,E-g,x-S,F-U).normalize();else if(l[4].setComponents(d-m,E-g,x-S,F-U).normalize(),i===ji)l[5].setComponents(d+m,E+g,x+S,F+U).normalize();else if(i===nl)l[5].setComponents(m,g,S,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);const i=Dy.distanceTo(t.center);return Is.radius=.7071067811865476+i,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Lc.x=l.normal.x>0?t.max.x:t.min.x,Lc.y=l.normal.y>0?t.max.y:t.min.y,Lc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rv extends kn{constructor(t=[],i=Ws,s,l,c,h,p,m,d,v){super(t,i,s,l,c,h,p,m,d,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class E_ extends kn{constructor(t,i,s,l,c,h,p,m,d){super(t,i,s,l,c,h,p,m,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wr extends kn{constructor(t,i,s=Ji,l,c,h,p=Pn,m=Pn,d,v=Ca,M=1){if(v!==Ca&&v!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:i,depth:M};super(g,l,c,h,p,m,v,s,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Uy extends Wr{constructor(t,i=Ji,s=Ws,l,c,h=Pn,p=Pn,m,d=Ca){const v={width:t,height:t,depth:1},M=[v,v,v,v,v,v];super(t,t,i,s,l,c,h,p,m,d),this.image=M,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Cv extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mn extends Ti{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const p=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],d=[],v=[],M=[];let g=0,E=0;T("z","y","x",-1,-1,s,i,t,h,c,0),T("z","y","x",1,-1,s,i,-t,h,c,1),T("x","z","y",1,1,t,s,i,l,h,2),T("x","z","y",1,-1,t,s,-i,l,h,3),T("x","y","z",1,-1,t,i,s,l,c,4),T("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new Cn(d,3)),this.setAttribute("normal",new Cn(v,3)),this.setAttribute("uv",new Cn(M,2));function T(L,S,x,A,D,U,F,O,P,y,w){const V=U/P,z=F/y,W=U/2,ot=F/2,ct=O/2,q=P+1,B=y+1;let G=0,rt=0;const pt=new K;for(let Mt=0;Mt<B;Mt++){const I=Mt*z-ot;for(let J=0;J<q;J++){const vt=J*V-W;pt[L]=vt*A,pt[S]=I*D,pt[x]=ct,d.push(pt.x,pt.y,pt.z),pt[L]=0,pt[S]=0,pt[x]=O>0?1:-1,v.push(pt.x,pt.y,pt.z),M.push(J/P),M.push(1-Mt/y),G+=1}}for(let Mt=0;Mt<y;Mt++)for(let I=0;I<P;I++){const J=g+I+q*Mt,vt=g+I+q*(Mt+1),At=g+(I+1)+q*(Mt+1),Dt=g+(I+1)+q*Mt;m.push(J,vt,Dt),m.push(vt,At,Dt),rt+=6}p.addGroup(E,rt,w),E+=rt,g+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wi extends Ti{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,p=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:p,thetaLength:m};const d=this;l=Math.floor(l),c=Math.floor(c);const v=[],M=[],g=[],E=[];let T=0;const L=[],S=s/2;let x=0;A(),h===!1&&(t>0&&D(!0),i>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new Cn(M,3)),this.setAttribute("normal",new Cn(g,3)),this.setAttribute("uv",new Cn(E,2));function A(){const U=new K,F=new K;let O=0;const P=(i-t)/s;for(let y=0;y<=c;y++){const w=[],V=y/c,z=V*(i-t)+t;for(let W=0;W<=l;W++){const ot=W/l,ct=ot*m+p,q=Math.sin(ct),B=Math.cos(ct);F.x=z*q,F.y=-V*s+S,F.z=z*B,M.push(F.x,F.y,F.z),U.set(q,P,B).normalize(),g.push(U.x,U.y,U.z),E.push(ot,1-V),w.push(T++)}L.push(w)}for(let y=0;y<l;y++)for(let w=0;w<c;w++){const V=L[w][y],z=L[w+1][y],W=L[w+1][y+1],ot=L[w][y+1];(t>0||w!==0)&&(v.push(V,z,ot),O+=3),(i>0||w!==c-1)&&(v.push(z,W,ot),O+=3)}d.addGroup(x,O,0),x+=O}function D(U){const F=T,O=new Ae,P=new K;let y=0;const w=U===!0?t:i,V=U===!0?1:-1;for(let W=1;W<=l;W++)M.push(0,S*V,0),g.push(0,V,0),E.push(.5,.5),T++;const z=T;for(let W=0;W<=l;W++){const ct=W/l*m+p,q=Math.cos(ct),B=Math.sin(ct);P.x=w*B,P.y=S*V,P.z=w*q,M.push(P.x,P.y,P.z),g.push(0,V,0),O.x=q*.5+.5,O.y=B*.5*V+.5,E.push(O.x,O.y),T++}for(let W=0;W<l;W++){const ot=F+W,ct=z+W;U===!0?v.push(ct,ct+1,ot):v.push(ct+1,ct,ot),y+=3}d.addGroup(x,y,U===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tp extends Wi{constructor(t=1,i=1,s=32,l=1,c=!1,h=0,p=Math.PI*2){super(0,t,i,s,l,c,h,p),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:p}}static fromJSON(t){return new tp(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ep extends Ti{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],h=[];p(l),d(s),v(),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(c.slice(),3)),this.setAttribute("uv",new Cn(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function p(A){const D=new K,U=new K,F=new K;for(let O=0;O<i.length;O+=3)E(i[O+0],D),E(i[O+1],U),E(i[O+2],F),m(D,U,F,A)}function m(A,D,U,F){const O=F+1,P=[];for(let y=0;y<=O;y++){P[y]=[];const w=A.clone().lerp(U,y/O),V=D.clone().lerp(U,y/O),z=O-y;for(let W=0;W<=z;W++)W===0&&y===O?P[y][W]=w:P[y][W]=w.clone().lerp(V,W/z)}for(let y=0;y<O;y++)for(let w=0;w<2*(O-y)-1;w++){const V=Math.floor(w/2);w%2===0?(g(P[y][V+1]),g(P[y+1][V]),g(P[y][V])):(g(P[y][V+1]),g(P[y+1][V+1]),g(P[y+1][V]))}}function d(A){const D=new K;for(let U=0;U<c.length;U+=3)D.x=c[U+0],D.y=c[U+1],D.z=c[U+2],D.normalize().multiplyScalar(A),c[U+0]=D.x,c[U+1]=D.y,c[U+2]=D.z}function v(){const A=new K;for(let D=0;D<c.length;D+=3){A.x=c[D+0],A.y=c[D+1],A.z=c[D+2];const U=S(A)/2/Math.PI+.5,F=x(A)/Math.PI+.5;h.push(U,1-F)}T(),M()}function M(){for(let A=0;A<h.length;A+=6){const D=h[A+0],U=h[A+2],F=h[A+4],O=Math.max(D,U,F),P=Math.min(D,U,F);O>.9&&P<.1&&(D<.2&&(h[A+0]+=1),U<.2&&(h[A+2]+=1),F<.2&&(h[A+4]+=1))}}function g(A){c.push(A.x,A.y,A.z)}function E(A,D){const U=A*3;D.x=t[U+0],D.y=t[U+1],D.z=t[U+2]}function T(){const A=new K,D=new K,U=new K,F=new K,O=new Ae,P=new Ae,y=new Ae;for(let w=0,V=0;w<c.length;w+=9,V+=6){A.set(c[w+0],c[w+1],c[w+2]),D.set(c[w+3],c[w+4],c[w+5]),U.set(c[w+6],c[w+7],c[w+8]),O.set(h[V+0],h[V+1]),P.set(h[V+2],h[V+3]),y.set(h[V+4],h[V+5]),F.copy(A).add(D).add(U).divideScalar(3);const z=S(F);L(O,V+0,A,z),L(P,V+2,D,z),L(y,V+4,U,z)}}function L(A,D,U,F){F<0&&A.x===1&&(h[D]=A.x-1),U.x===0&&U.z===0&&(h[D]=F/2/Math.PI+.5)}function S(A){return Math.atan2(A.z,-A.x)}function x(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ep(t.vertices,t.indices,t.radius,t.detail)}}class np extends ep{constructor(t=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new np(t.radius,t.detail)}}class qr extends Ti{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,p=Math.floor(s),m=Math.floor(l),d=p+1,v=m+1,M=t/p,g=i/m,E=[],T=[],L=[],S=[];for(let x=0;x<v;x++){const A=x*g-h;for(let D=0;D<d;D++){const U=D*M-c;T.push(U,-A,0),L.push(0,0,1),S.push(D/p),S.push(1-x/m)}}for(let x=0;x<m;x++)for(let A=0;A<p;A++){const D=A+d*x,U=A+d*(x+1),F=A+1+d*(x+1),O=A+1+d*x;E.push(D,U,O),E.push(U,F,O)}this.setIndex(E),this.setAttribute("position",new Cn(T,3)),this.setAttribute("normal",new Cn(L,3)),this.setAttribute("uv",new Cn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.width,t.height,t.widthSegments,t.heightSegments)}}class us extends Ti{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,h=0,p=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:p},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(h+p,Math.PI);let d=0;const v=[],M=new K,g=new K,E=[],T=[],L=[],S=[];for(let x=0;x<=s;x++){const A=[],D=x/s;let U=0;x===0&&h===0?U=.5/i:x===s&&m===Math.PI&&(U=-.5/i);for(let F=0;F<=i;F++){const O=F/i;M.x=-t*Math.cos(l+O*c)*Math.sin(h+D*p),M.y=t*Math.cos(h+D*p),M.z=t*Math.sin(l+O*c)*Math.sin(h+D*p),T.push(M.x,M.y,M.z),g.copy(M).normalize(),L.push(g.x,g.y,g.z),S.push(O+U,1-D),A.push(d++)}v.push(A)}for(let x=0;x<s;x++)for(let A=0;A<i;A++){const D=v[x][A+1],U=v[x][A],F=v[x+1][A],O=v[x+1][A+1];(x!==0||h>0)&&E.push(D,U,O),(x!==s-1||m<Math.PI)&&E.push(U,F,O)}this.setIndex(E),this.setAttribute("position",new Cn(T,3)),this.setAttribute("normal",new Cn(L,3)),this.setAttribute("uv",new Cn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Yr(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(b_(l))l.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(b_(l[0])){const c=[];for(let h=0,p=l.length;h<p;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Wn(o){const t={};for(let i=0;i<o.length;i++){const s=Yr(o[i]);for(const l in s)t[l]=s[l]}return t}function b_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Ly(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function wv(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Ny={clone:Yr,merge:Wn};var Oy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends al{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oy,this.fragmentShader=Py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=Ly(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class By extends Bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class on extends al{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Iy extends al{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zy extends al{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ip extends Bn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class Fy extends ip{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const Gh=new pn,T_=new K,A_=new K;class Gy{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $d,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;T_.setFromMatrixPosition(t.matrixWorld),i.position.copy(T_),A_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(A_),i.updateMatrixWorld(),Gh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,i.coordinateSystem,i.reversedDepth),i.coordinateSystem===nl||i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nc=new K,Oc=new jr,Vi=new K;class Dv extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nc,Oc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Oc,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorld.decompose(Nc,Oc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Oc,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const cs=new K,R_=new Ae,C_=new Ae;class bi extends Dv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Bd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bd*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,i){return this.getViewBounds(t,R_,C_),i.subVectors(C_,R_)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(gh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,d=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*s/d,l*=h.width/m,s*=h.height/d}const p=this.filmOffset;p!==0&&(c+=t*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class ap extends Dv{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=d*this.view.offsetX,h=c+d*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Hy extends Gy{constructor(){super(new ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vy extends ip{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new Hy}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class ky extends ip{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const zr=-90,Fr=1;class Xy extends Bn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new bi(zr,Fr,t,i);l.layers=this.layers,this.add(l);const c=new bi(zr,Fr,t,i);c.layers=this.layers,this.add(c);const h=new bi(zr,Fr,t,i);h.layers=this.layers,this.add(h);const p=new bi(zr,Fr,t,i);p.layers=this.layers,this.add(p);const m=new bi(zr,Fr,t,i);m.layers=this.layers,this.add(m);const d=new bi(zr,Fr,t,i);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,p,m]=i;for(const d of i)this.remove(d);if(t===ji)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===nl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of i)this.add(d),d.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,p,m,d,v]=this.children,M=t.getRenderTarget(),g=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const L=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,3,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(s,4,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),s.texture.generateMipmaps=L,t.setRenderTarget(s,5,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(M,g,E),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Wy extends bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const cp=class cp{constructor(t,i,s,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let s=0;s<4;s++)this.elements[s]=t[s+i];return this}set(t,i,s,l){const c=this.elements;return c[0]=t,c[2]=i,c[1]=s,c[3]=l,this}};cp.prototype.isMatrix2=!0;let w_=cp;function D_(o,t,i,s){const l=qy(s);switch(i){case vv:return o*t;case Sv:return o*t/l.components*l.byteLength;case Wd:return o*t/l.components*l.byteLength;case qs:return o*t*2/l.components*l.byteLength;case qd:return o*t*2/l.components*l.byteLength;case xv:return o*t*3/l.components*l.byteLength;case Pi:return o*t*4/l.components*l.byteLength;case Yd:return o*t*4/l.components*l.byteLength;case Gc:case Hc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Vc:case kc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sd:case od:return Math.max(o,16)*Math.max(t,8)/4;case ad:case rd:return Math.max(o,8)*Math.max(t,8)/2;case ld:case cd:case fd:case hd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ud:case Yc:case dd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case pd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case md:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case gd:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case _d:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case vd:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case xd:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Md:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case yd:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ed:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case bd:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Td:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ad:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Rd:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Cd:case wd:case Dd:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Ud:case Ld:return Math.ceil(o/4)*Math.ceil(t/4)*8;case jc:case Nd:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qy(o){switch(o){case hi:case pv:return{byteLength:1,components:1};case tl:case mv:case Ra:return{byteLength:2,components:1};case kd:case Xd:return{byteLength:2,components:4};case Ji:case Vd:case Yi:return{byteLength:4,components:1};case gv:case _v:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gd}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uv(){let o=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Yy(o){const t=new WeakMap;function i(p,m){const d=p.array,v=p.usage,M=d.byteLength,g=o.createBuffer();o.bindBuffer(m,g),o.bufferData(m,d,v),p.onUploadCallback();let E;if(d instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)E=o.HALF_FLOAT;else if(d instanceof Uint16Array)p.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(d instanceof Int16Array)E=o.SHORT;else if(d instanceof Uint32Array)E=o.UNSIGNED_INT;else if(d instanceof Int32Array)E=o.INT;else if(d instanceof Int8Array)E=o.BYTE;else if(d instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:E,bytesPerElement:d.BYTES_PER_ELEMENT,version:p.version,size:M}}function s(p,m,d){const v=m.array,M=m.updateRanges;if(o.bindBuffer(d,p),M.length===0)o.bufferSubData(d,0,v);else{M.sort((E,T)=>E.start-T.start);let g=0;for(let E=1;E<M.length;E++){const T=M[g],L=M[E];L.start<=T.start+T.count+1?T.count=Math.max(T.count,L.start+L.count-T.start):(++g,M[g]=L)}M.length=g+1;for(let E=0,T=M.length;E<T;E++){const L=M[E];o.bufferSubData(d,L.start*v.BYTES_PER_ELEMENT,v,L.start,L.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=t.get(p);m&&(o.deleteBuffer(m.buffer),t.delete(p))}function h(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=t.get(p);(!v||v.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const d=t.get(p);if(d===void 0)t.set(p,i(p,m));else if(d.version<p.version){if(d.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,p,m),d.version=p.version}}return{get:l,remove:c,update:h}}var jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,eE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,iE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,oE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_E=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,SE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ME=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bE="gl_FragColor = linearToOutputTexel( gl_FragColor );",TE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,RE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,CE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,UE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,BE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,GE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,HE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,YE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ZE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KE=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,QE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ab=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ob=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ub=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,db=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_b=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ob=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ib=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,e1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,i1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,d1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,m1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,x1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:jy,alphahash_pars_fragment:Zy,alphamap_fragment:Ky,alphamap_pars_fragment:Qy,alphatest_fragment:Jy,alphatest_pars_fragment:$y,aomap_fragment:tE,aomap_pars_fragment:eE,batching_pars_vertex:nE,batching_vertex:iE,begin_vertex:aE,beginnormal_vertex:sE,bsdfs:rE,iridescence_fragment:oE,bumpmap_pars_fragment:lE,clipping_planes_fragment:cE,clipping_planes_pars_fragment:uE,clipping_planes_pars_vertex:fE,clipping_planes_vertex:hE,color_fragment:dE,color_pars_fragment:pE,color_pars_vertex:mE,color_vertex:gE,common:_E,cube_uv_reflection_fragment:vE,defaultnormal_vertex:xE,displacementmap_pars_vertex:SE,displacementmap_vertex:ME,emissivemap_fragment:yE,emissivemap_pars_fragment:EE,colorspace_fragment:bE,colorspace_pars_fragment:TE,envmap_fragment:AE,envmap_common_pars_fragment:RE,envmap_pars_fragment:CE,envmap_pars_vertex:wE,envmap_physical_pars_fragment:GE,envmap_vertex:DE,fog_vertex:UE,fog_pars_vertex:LE,fog_fragment:NE,fog_pars_fragment:OE,gradientmap_pars_fragment:PE,lightmap_pars_fragment:BE,lights_lambert_fragment:IE,lights_lambert_pars_fragment:zE,lights_pars_begin:FE,lights_toon_fragment:HE,lights_toon_pars_fragment:VE,lights_phong_fragment:kE,lights_phong_pars_fragment:XE,lights_physical_fragment:WE,lights_physical_pars_fragment:qE,lights_fragment_begin:YE,lights_fragment_maps:jE,lights_fragment_end:ZE,lightprobes_pars_fragment:KE,logdepthbuf_fragment:QE,logdepthbuf_pars_fragment:JE,logdepthbuf_pars_vertex:$E,logdepthbuf_vertex:tb,map_fragment:eb,map_pars_fragment:nb,map_particle_fragment:ib,map_particle_pars_fragment:ab,metalnessmap_fragment:sb,metalnessmap_pars_fragment:rb,morphinstance_vertex:ob,morphcolor_vertex:lb,morphnormal_vertex:cb,morphtarget_pars_vertex:ub,morphtarget_vertex:fb,normal_fragment_begin:hb,normal_fragment_maps:db,normal_pars_fragment:pb,normal_pars_vertex:mb,normal_vertex:gb,normalmap_pars_fragment:_b,clearcoat_normal_fragment_begin:vb,clearcoat_normal_fragment_maps:xb,clearcoat_pars_fragment:Sb,iridescence_pars_fragment:Mb,opaque_fragment:yb,packing:Eb,premultiplied_alpha_fragment:bb,project_vertex:Tb,dithering_fragment:Ab,dithering_pars_fragment:Rb,roughnessmap_fragment:Cb,roughnessmap_pars_fragment:wb,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:Ub,shadowmap_vertex:Lb,shadowmask_pars_fragment:Nb,skinbase_vertex:Ob,skinning_pars_vertex:Pb,skinning_vertex:Bb,skinnormal_vertex:Ib,specularmap_fragment:zb,specularmap_pars_fragment:Fb,tonemapping_fragment:Gb,tonemapping_pars_fragment:Hb,transmission_fragment:Vb,transmission_pars_fragment:kb,uv_pars_fragment:Xb,uv_pars_vertex:Wb,uv_vertex:qb,worldpos_vertex:Yb,background_vert:jb,background_frag:Zb,backgroundCube_vert:Kb,backgroundCube_frag:Qb,cube_vert:Jb,cube_frag:$b,depth_vert:t1,depth_frag:e1,distance_vert:n1,distance_frag:i1,equirect_vert:a1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:u1,meshlambert_frag:f1,meshmatcap_vert:h1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:_1,meshphysical_vert:v1,meshphysical_frag:x1,meshtoon_vert:S1,meshtoon_frag:M1,points_vert:y1,points_frag:E1,shadow_vert:b1,shadow_frag:T1,sprite_vert:A1,sprite_frag:R1},Ft={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},qi={basic:{uniforms:Wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Wn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Wn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Te(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Wn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Wn([Ft.points,Ft.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Wn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Wn([Ft.common,Ft.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Wn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Wn([Ft.sprite,Ft.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Wn([Ft.common,Ft.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Wn([Ft.lights,Ft.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};qi.physical={uniforms:Wn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Pc={r:0,b:0,g:0},C1=new pn,Lv=new oe;Lv.set(-1,0,0,0,1,0,0,0,1);function w1(o,t,i,s,l,c){const h=new Te(0);let p=l===!0?0:1,m,d,v=null,M=0,g=null;function E(A){let D=A.isScene===!0?A.background:null;if(D&&D.isTexture){const U=A.backgroundBlurriness>0;D=t.get(D,U)}return D}function T(A){let D=!1;const U=E(A);U===null?S(h,p):U&&U.isColor&&(S(U,1),D=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,c):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||D)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function L(A,D){const U=E(D);U&&(U.isCubeTexture||U.mapping===tu)?(d===void 0&&(d=new Jt(new Mn(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Yr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),d.material.uniforms.envMap.value=U,d.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(D.backgroundRotation)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Lv),d.material.toneMapped=Ee.getTransfer(U.colorSpace)!==Ge,(v!==U||M!==U.version||g!==o.toneMapping)&&(d.material.needsUpdate=!0,v=U,M=U.version,g=o.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new Jt(new qr(2,2),new Bi({name:"BackgroundMaterial",uniforms:Yr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ee.getTransfer(U.colorSpace)!==Ge,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(v!==U||M!==U.version||g!==o.toneMapping)&&(m.material.needsUpdate=!0,v=U,M=U.version,g=o.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null))}function S(A,D){A.getRGB(Pc,wv(o)),i.buffers.color.setClear(Pc.r,Pc.g,Pc.b,D,c)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(A,D=1){h.set(A),p=D,S(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(A){p=A,S(h,p)},render:T,addToRenderList:L,dispose:x}}function D1(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,h=!1;function p(z,W,ot,ct,q){let B=!1;const G=M(z,ct,ot,W);c!==G&&(c=G,d(c.object)),B=E(z,ct,ot,q),B&&T(z,ct,ot,q),q!==null&&t.update(q,o.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,U(z,W,ot,ct),q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function m(){return o.createVertexArray()}function d(z){return o.bindVertexArray(z)}function v(z){return o.deleteVertexArray(z)}function M(z,W,ot,ct){const q=ct.wireframe===!0;let B=s[W.id];B===void 0&&(B={},s[W.id]=B);const G=z.isInstancedMesh===!0?z.id:0;let rt=B[G];rt===void 0&&(rt={},B[G]=rt);let pt=rt[ot.id];pt===void 0&&(pt={},rt[ot.id]=pt);let Mt=pt[q];return Mt===void 0&&(Mt=g(m()),pt[q]=Mt),Mt}function g(z){const W=[],ot=[],ct=[];for(let q=0;q<i;q++)W[q]=0,ot[q]=0,ct[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:ot,attributeDivisors:ct,object:z,attributes:{},index:null}}function E(z,W,ot,ct){const q=c.attributes,B=W.attributes;let G=0;const rt=ot.getAttributes();for(const pt in rt)if(rt[pt].location>=0){const I=q[pt];let J=B[pt];if(J===void 0&&(pt==="instanceMatrix"&&z.instanceMatrix&&(J=z.instanceMatrix),pt==="instanceColor"&&z.instanceColor&&(J=z.instanceColor)),I===void 0||I.attribute!==J||J&&I.data!==J.data)return!0;G++}return c.attributesNum!==G||c.index!==ct}function T(z,W,ot,ct){const q={},B=W.attributes;let G=0;const rt=ot.getAttributes();for(const pt in rt)if(rt[pt].location>=0){let I=B[pt];I===void 0&&(pt==="instanceMatrix"&&z.instanceMatrix&&(I=z.instanceMatrix),pt==="instanceColor"&&z.instanceColor&&(I=z.instanceColor));const J={};J.attribute=I,I&&I.data&&(J.data=I.data),q[pt]=J,G++}c.attributes=q,c.attributesNum=G,c.index=ct}function L(){const z=c.newAttributes;for(let W=0,ot=z.length;W<ot;W++)z[W]=0}function S(z){x(z,0)}function x(z,W){const ot=c.newAttributes,ct=c.enabledAttributes,q=c.attributeDivisors;ot[z]=1,ct[z]===0&&(o.enableVertexAttribArray(z),ct[z]=1),q[z]!==W&&(o.vertexAttribDivisor(z,W),q[z]=W)}function A(){const z=c.newAttributes,W=c.enabledAttributes;for(let ot=0,ct=W.length;ot<ct;ot++)W[ot]!==z[ot]&&(o.disableVertexAttribArray(ot),W[ot]=0)}function D(z,W,ot,ct,q,B,G){G===!0?o.vertexAttribIPointer(z,W,ot,q,B):o.vertexAttribPointer(z,W,ot,ct,q,B)}function U(z,W,ot,ct){L();const q=ct.attributes,B=ot.getAttributes(),G=W.defaultAttributeValues;for(const rt in B){const pt=B[rt];if(pt.location>=0){let Mt=q[rt];if(Mt===void 0&&(rt==="instanceMatrix"&&z.instanceMatrix&&(Mt=z.instanceMatrix),rt==="instanceColor"&&z.instanceColor&&(Mt=z.instanceColor)),Mt!==void 0){const I=Mt.normalized,J=Mt.itemSize,vt=t.get(Mt);if(vt===void 0)continue;const At=vt.buffer,Dt=vt.type,st=vt.bytesPerElement,xt=Dt===o.INT||Dt===o.UNSIGNED_INT||Mt.gpuType===Vd;if(Mt.isInterleavedBufferAttribute){const Et=Mt.data,Ht=Et.stride,ee=Mt.offset;if(Et.isInstancedInterleavedBuffer){for(let $t=0;$t<pt.locationSize;$t++)x(pt.location+$t,Et.meshPerAttribute);z.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let $t=0;$t<pt.locationSize;$t++)S(pt.location+$t);o.bindBuffer(o.ARRAY_BUFFER,At);for(let $t=0;$t<pt.locationSize;$t++)D(pt.location+$t,J/pt.locationSize,Dt,I,Ht*st,(ee+J/pt.locationSize*$t)*st,xt)}else{if(Mt.isInstancedBufferAttribute){for(let Et=0;Et<pt.locationSize;Et++)x(pt.location+Et,Mt.meshPerAttribute);z.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Et=0;Et<pt.locationSize;Et++)S(pt.location+Et);o.bindBuffer(o.ARRAY_BUFFER,At);for(let Et=0;Et<pt.locationSize;Et++)D(pt.location+Et,J/pt.locationSize,Dt,I,J*st,J/pt.locationSize*Et*st,xt)}}else if(G!==void 0){const I=G[rt];if(I!==void 0)switch(I.length){case 2:o.vertexAttrib2fv(pt.location,I);break;case 3:o.vertexAttrib3fv(pt.location,I);break;case 4:o.vertexAttrib4fv(pt.location,I);break;default:o.vertexAttrib1fv(pt.location,I)}}}}A()}function F(){w();for(const z in s){const W=s[z];for(const ot in W){const ct=W[ot];for(const q in ct){const B=ct[q];for(const G in B)v(B[G].object),delete B[G];delete ct[q]}}delete s[z]}}function O(z){if(s[z.id]===void 0)return;const W=s[z.id];for(const ot in W){const ct=W[ot];for(const q in ct){const B=ct[q];for(const G in B)v(B[G].object),delete B[G];delete ct[q]}}delete s[z.id]}function P(z){for(const W in s){const ot=s[W];for(const ct in ot){const q=ot[ct];if(q[z.id]===void 0)continue;const B=q[z.id];for(const G in B)v(B[G].object),delete B[G];delete q[z.id]}}}function y(z){for(const W in s){const ot=s[W],ct=z.isInstancedMesh===!0?z.id:0,q=ot[ct];if(q!==void 0){for(const B in q){const G=q[B];for(const rt in G)v(G[rt].object),delete G[rt];delete q[B]}delete ot[ct],Object.keys(ot).length===0&&delete s[W]}}}function w(){V(),h=!0,c!==l&&(c=l,d(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:w,resetDefaultState:V,dispose:F,releaseStatesOfGeometry:O,releaseStatesOfObject:y,releaseStatesOfProgram:P,initAttributes:L,enableAttribute:S,disableUnusedAttributes:A}}function U1(o,t,i){let s;function l(m){s=m}function c(m,d){o.drawArrays(s,m,d),i.update(d,s,1)}function h(m,d,v){v!==0&&(o.drawArraysInstanced(s,m,d,v),i.update(d,s,v))}function p(m,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,d,0,v);let g=0;for(let E=0;E<v;E++)g+=d[E];i.update(g,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function L1(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Pi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(P){const y=P===Ra&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==hi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Yi&&!y)}function m(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=i.precision!==void 0?i.precision:"highp";const v=m(d);v!==d&&(ie("WebGLRenderer:",d,"not supported, using",v,"instead."),d=v);const M=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),D=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:p,precision:d,logarithmicDepthBuffer:M,reversedDepthBuffer:g,maxTextures:E,maxVertexTextures:T,maxTextureSize:L,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:A,maxVaryings:D,maxFragmentUniforms:U,maxSamples:F,samples:O}}function N1(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Fs,p=new oe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(M,g){const E=M.length!==0||g||s!==0||l;return l=g,s=M.length,E},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(M,g){i=v(M,g,0)},this.setState=function(M,g,E){const T=M.clippingPlanes,L=M.clipIntersection,S=M.clipShadows,x=o.get(M);if(!l||T===null||T.length===0||c&&!S)c?v(null):d();else{const A=c?0:s,D=A*4;let U=x.clippingState||null;m.value=U,U=v(T,g,D,E);for(let F=0;F!==D;++F)U[F]=i[F];x.clippingState=U,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=A}};function d(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(M,g,E,T){const L=M!==null?M.length:0;let S=null;if(L!==0){if(S=m.value,T!==!0||S===null){const x=E+L*4,A=g.matrixWorldInverse;p.getNormalMatrix(A),(S===null||S.length<x)&&(S=new Float32Array(x));for(let D=0,U=E;D!==L;++D,U+=4)h.copy(M[D]).applyMatrix4(A,p),h.normal.toArray(S,U),S[U+3]=h.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=L,t.numIntersection=0,S}}const hs=4,U_=[.125,.215,.35,.446,.526,.582],Hs=20,O1=256,Ko=new ap,L_=new Te;let Hh=null,Vh=0,kh=0,Xh=!1;const P1=new K;class N_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:p=P1}=c;Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,s,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hh,Vh,kh),this._renderer.xr.enabled=Xh,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ws||t.mapping===Xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hh=this._renderer.getRenderTarget(),Vh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ra,format:Pi,colorSpace:Zc,depthBuffer:!1},l=O_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O_(t,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=B1(c)),this._blurMaterial=z1(c,t,i),this._ggxMaterial=I1(c,t,i)}return l}_compileMaterial(t){const i=new Jt(new Ti,t);this._renderer.compile(i,Ko)}_sceneToCubeUV(t,i,s,l,c){const m=new bi(90,1,i,s),d=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],M=this._renderer,g=M.autoClear,E=M.toneMapping;M.getClearColor(L_),M.toneMapping=Zi,M.autoClear=!1,M.state.buffers.depth.getReversed()&&(M.setRenderTarget(l),M.clearDepth(),M.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new Mn,new Jc({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1})));const L=this._backgroundBox,S=L.material;let x=!1;const A=t.background;A?A.isColor&&(S.color.copy(A),t.background=null,x=!0):(S.color.copy(L_),x=!0);for(let D=0;D<6;D++){const U=D%3;U===0?(m.up.set(0,d[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[D],c.y,c.z)):U===1?(m.up.set(0,0,d[D]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[D],c.z)):(m.up.set(0,d[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[D]));const F=this._cubeSize;Gr(l,U*F,D>2?F:0,F,F),M.setRenderTarget(l),x&&M.render(L,m),M.render(t,m)}M.toneMapping=E,M.autoClear=g,t.background=A}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Ws||t.mapping===Xr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=B_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=P_());const c=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=c;const p=c.uniforms;p.envMap.value=t;const m=this._cubeSize;Gr(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,Ko)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(t,c-1,c);i.autoClear=s}_applyGGXFilter(t,i,s){const l=this._renderer,c=this._pingPongRenderTarget,h=this._ggxMaterial,p=this._lodMeshes[s];p.material=h;const m=h.uniforms,d=s/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),M=Math.sqrt(d*d-v*v),g=0+d*1.25,E=M*g,{_lodMax:T}=this,L=this._sizeLods[s],S=3*L*(s>T-hs?s-T+hs:0),x=4*(this._cubeSize-L);m.envMap.value=t.texture,m.roughness.value=E,m.mipInt.value=T-i,Gr(c,S,x,3*L,2*L),l.setRenderTarget(c),l.render(p,Ko),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=T-s,Gr(t,S,x,3*L,2*L),l.setRenderTarget(t),l.render(p,Ko)}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,p){const m=this._renderer,d=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&Re("blur direction must be either latitudinal or longitudinal!");const v=3,M=this._lodMeshes[l];M.material=d;const g=d.uniforms,E=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*Hs-1),L=c/T,S=isFinite(c)?1+Math.floor(v*L):Hs;S>Hs&&ie(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Hs}`);const x=[];let A=0;for(let P=0;P<Hs;++P){const y=P/L,w=Math.exp(-y*y/2);x.push(w),P===0?A+=w:P<S&&(A+=2*w)}for(let P=0;P<x.length;P++)x[P]=x[P]/A;g.envMap.value=t.texture,g.samples.value=S,g.weights.value=x,g.latitudinal.value=h==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:D}=this;g.dTheta.value=T,g.mipInt.value=D-s;const U=this._sizeLods[l],F=3*U*(l>D-hs?l-D+hs:0),O=4*(this._cubeSize-U);Gr(i,F,O,3*U,2*U),m.setRenderTarget(i),m.render(M,Ko)}}function B1(o){const t=[],i=[],s=[];let l=o;const c=o-hs+1+U_.length;for(let h=0;h<c;h++){const p=Math.pow(2,l);t.push(p);let m=1/p;h>o-hs?m=U_[h-o+hs-1]:h===0&&(m=0),i.push(m);const d=1/(p-2),v=-d,M=1+d,g=[v,v,M,v,M,M,v,v,M,M,v,M],E=6,T=6,L=3,S=2,x=1,A=new Float32Array(L*T*E),D=new Float32Array(S*T*E),U=new Float32Array(x*T*E);for(let O=0;O<E;O++){const P=O%3*2/3-1,y=O>2?0:-1,w=[P,y,0,P+2/3,y,0,P+2/3,y+1,0,P,y,0,P+2/3,y+1,0,P,y+1,0];A.set(w,L*T*O),D.set(g,S*T*O);const V=[O,O,O,O,O,O];U.set(V,x*T*O)}const F=new Ti;F.setAttribute("position",new Qi(A,L)),F.setAttribute("uv",new Qi(D,S)),F.setAttribute("faceIndex",new Qi(U,x)),s.push(new Jt(F,null)),l>hs&&l--}return{lodMeshes:s,sizeLods:t,sigmas:i}}function O_(o,t,i){const s=new Ki(o,t,i);return s.texture.mapping=tu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Gr(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function I1(o,t,i){return new Bi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:O1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:eu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function z1(o,t,i){const s=new Float32Array(Hs),l=new K(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function P_(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function B_(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ta,depthTest:!1,depthWrite:!1})}function eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Nv extends Ki{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Rv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Mn(5,5,5),c=new Bi({name:"CubemapFromEquirect",uniforms:Yr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:qn,blending:Ta});c.uniforms.tEquirect.value=i;const h=new Jt(l,c),p=i.minFilter;return i.minFilter===ks&&(i.minFilter=Vn),new Xy(1,10,this).update(t,h),i.minFilter=p,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}function F1(o){let t=new WeakMap,i=new WeakMap,s=null;function l(g,E=!1){return g==null?null:E?h(g):c(g)}function c(g){if(g&&g.isTexture){const E=g.mapping;if(E===dh||E===ph)if(t.has(g)){const T=t.get(g).texture;return p(T,g.mapping)}else{const T=g.image;if(T&&T.height>0){const L=new Nv(T.height);return L.fromEquirectangularTexture(o,g),t.set(g,L),g.addEventListener("dispose",d),p(L.texture,g.mapping)}else return null}}return g}function h(g){if(g&&g.isTexture){const E=g.mapping,T=E===dh||E===ph,L=E===Ws||E===Xr;if(T||L){let S=i.get(g);const x=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return s===null&&(s=new N_(o)),S=T?s.fromEquirectangular(g,S):s.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,i.set(g,S),S.texture;if(S!==void 0)return S.texture;{const A=g.image;return T&&A&&A.height>0||L&&A&&m(A)?(s===null&&(s=new N_(o)),S=T?s.fromEquirectangular(g):s.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,i.set(g,S),g.addEventListener("dispose",v),S.texture):null}}}return g}function p(g,E){return E===dh?g.mapping=Ws:E===ph&&(g.mapping=Xr),g}function m(g){let E=0;const T=6;for(let L=0;L<T;L++)g[L]!==void 0&&E++;return E===T}function d(g){const E=g.target;E.removeEventListener("dispose",d);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function v(g){const E=g.target;E.removeEventListener("dispose",v);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function M(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:M}}function G1(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Pd("WebGLRenderer: "+s+" extension not supported."),l}}}function H1(o,t,i,s){const l={},c=new WeakMap;function h(M){const g=M.target;g.index!==null&&t.remove(g.index);for(const T in g.attributes)t.remove(g.attributes[T]);g.removeEventListener("dispose",h),delete l[g.id];const E=c.get(g);E&&(t.remove(E),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(M,g){return l[g.id]===!0||(g.addEventListener("dispose",h),l[g.id]=!0,i.memory.geometries++),g}function m(M){const g=M.attributes;for(const E in g)t.update(g[E],o.ARRAY_BUFFER)}function d(M){const g=[],E=M.index,T=M.attributes.position;let L=0;if(T===void 0)return;if(E!==null){const A=E.array;L=E.version;for(let D=0,U=A.length;D<U;D+=3){const F=A[D+0],O=A[D+1],P=A[D+2];g.push(F,O,O,P,P,F)}}else{const A=T.array;L=T.version;for(let D=0,U=A.length/3-1;D<U;D+=3){const F=D+0,O=D+1,P=D+2;g.push(F,O,O,P,P,F)}}const S=new(T.count>=65535?Av:Tv)(g,1);S.version=L;const x=c.get(M);x&&t.remove(x),c.set(M,S)}function v(M){const g=c.get(M);if(g){const E=M.index;E!==null&&g.version<E.version&&d(M)}else d(M);return c.get(M)}return{get:p,update:m,getWireframeAttribute:v}}function V1(o,t,i){let s;function l(M){s=M}let c,h;function p(M){c=M.type,h=M.bytesPerElement}function m(M,g){o.drawElements(s,g,c,M*h),i.update(g,s,1)}function d(M,g,E){E!==0&&(o.drawElementsInstanced(s,g,c,M*h,E),i.update(g,s,E))}function v(M,g,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,c,M,0,E);let L=0;for(let S=0;S<E;S++)L+=g[S];i.update(L,s,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=d,this.renderMultiDraw=v}function k1(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,p){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=p*(c/3);break;case o.LINES:i.lines+=p*(c/2);break;case o.LINE_STRIP:i.lines+=p*(c-1);break;case o.LINE_LOOP:i.lines+=p*c;break;case o.POINTS:i.points+=p*c;break;default:Re("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function X1(o,t,i){const s=new WeakMap,l=new ln;function c(h,p,m){const d=h.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,M=v!==void 0?v.length:0;let g=s.get(p);if(g===void 0||g.count!==M){let V=function(){y.dispose(),s.delete(p),p.removeEventListener("dispose",V)};var E=V;g!==void 0&&g.texture.dispose();const T=p.morphAttributes.position!==void 0,L=p.morphAttributes.normal!==void 0,S=p.morphAttributes.color!==void 0,x=p.morphAttributes.position||[],A=p.morphAttributes.normal||[],D=p.morphAttributes.color||[];let U=0;T===!0&&(U=1),L===!0&&(U=2),S===!0&&(U=3);let F=p.attributes.position.count*U,O=1;F>t.maxTextureSize&&(O=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const P=new Float32Array(F*O*4*M),y=new yv(P,F,O,M);y.type=Yi,y.needsUpdate=!0;const w=U*4;for(let z=0;z<M;z++){const W=x[z],ot=A[z],ct=D[z],q=F*O*4*z;for(let B=0;B<W.count;B++){const G=B*w;T===!0&&(l.fromBufferAttribute(W,B),P[q+G+0]=l.x,P[q+G+1]=l.y,P[q+G+2]=l.z,P[q+G+3]=0),L===!0&&(l.fromBufferAttribute(ot,B),P[q+G+4]=l.x,P[q+G+5]=l.y,P[q+G+6]=l.z,P[q+G+7]=0),S===!0&&(l.fromBufferAttribute(ct,B),P[q+G+8]=l.x,P[q+G+9]=l.y,P[q+G+10]=l.z,P[q+G+11]=ct.itemSize===4?l.w:1)}}g={count:M,texture:y,size:new Ae(F,O)},s.set(p,g),p.addEventListener("dispose",V)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<d.length;S++)T+=d[S];const L=p.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",L),m.getUniforms().setValue(o,"morphTargetInfluences",d)}m.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:c}}function W1(o,t,i,s,l){let c=new WeakMap;function h(d){const v=l.render.frame,M=d.geometry,g=t.get(d,M);if(c.get(g)!==v&&(t.update(g),c.set(g,v)),d.isInstancedMesh&&(d.hasEventListener("dispose",m)===!1&&d.addEventListener("dispose",m),c.get(d)!==v&&(i.update(d.instanceMatrix,o.ARRAY_BUFFER),d.instanceColor!==null&&i.update(d.instanceColor,o.ARRAY_BUFFER),c.set(d,v))),d.isSkinnedMesh){const E=d.skeleton;c.get(E)!==v&&(E.update(),c.set(E,v))}return g}function p(){c=new WeakMap}function m(d){const v=d.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:p}}const q1={[ov]:"LINEAR_TONE_MAPPING",[lv]:"REINHARD_TONE_MAPPING",[cv]:"CINEON_TONE_MAPPING",[Hd]:"ACES_FILMIC_TONE_MAPPING",[fv]:"AGX_TONE_MAPPING",[hv]:"NEUTRAL_TONE_MAPPING",[uv]:"CUSTOM_TONE_MAPPING"};function Y1(o,t,i,s,l){const c=new Ki(t,i,{type:o,depthBuffer:s,stencilBuffer:l,depthTexture:s?new Wr(t,i):void 0}),h=new Ki(t,i,{type:Ra,depthBuffer:!1,stencilBuffer:!1}),p=new Ti;p.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Cn([0,2,0,0,2,0],2));const m=new By({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(p,m),v=new ap(-1,1,1,-1,0,1);let M=null,g=null,E=!1,T,L=null,S=[],x=!1;this.setSize=function(A,D){c.setSize(A,D),h.setSize(A,D);for(let U=0;U<S.length;U++){const F=S[U];F.setSize&&F.setSize(A,D)}},this.setEffects=function(A){S=A,x=S.length>0&&S[0].isRenderPass===!0;const D=c.width,U=c.height;for(let F=0;F<S.length;F++){const O=S[F];O.setSize&&O.setSize(D,U)}},this.begin=function(A,D){if(E||A.toneMapping===Zi&&S.length===0)return!1;if(L=D,D!==null){const U=D.width,F=D.height;(c.width!==U||c.height!==F)&&this.setSize(U,F)}return x===!1&&A.setRenderTarget(c),T=A.toneMapping,A.toneMapping=Zi,!0},this.hasRenderPass=function(){return x},this.end=function(A,D){A.toneMapping=T,E=!0;let U=c,F=h;for(let O=0;O<S.length;O++){const P=S[O];if(P.enabled!==!1&&(P.render(A,F,U,D),P.needsSwap!==!1)){const y=U;U=F,F=y}}if(M!==A.outputColorSpace||g!==A.toneMapping){M=A.outputColorSpace,g=A.toneMapping,m.defines={},Ee.getTransfer(M)===Ge&&(m.defines.SRGB_TRANSFER="");const O=q1[g];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=U.texture,A.setRenderTarget(L),A.render(d,v),L=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),h.dispose(),p.dispose(),m.dispose()}}const Ov=new kn,Id=new Wr(1,1),Pv=new yv,Bv=new hy,Iv=new Rv,I_=[],z_=[],F_=new Float32Array(16),G_=new Float32Array(9),H_=new Float32Array(4);function Zr(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=I_[l];if(c===void 0&&(c=new Float32Array(l),I_[l]=c),t!==0){s.toArray(c,0);for(let h=1,p=0;h!==t;++h)p+=i,o[h].toArray(c,p)}return c}function bn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function nu(o,t){let i=z_[t];i===void 0&&(i=new Int32Array(t),z_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function j1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function Z1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function K1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(bn(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function Q1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function J1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;H_.set(s),o.uniformMatrix2fv(this.addr,!1,H_),Tn(i,s)}}function $1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;G_.set(s),o.uniformMatrix3fv(this.addr,!1,G_),Tn(i,s)}}function tT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;F_.set(s),o.uniformMatrix4fv(this.addr,!1,F_),Tn(i,s)}}function eT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function nT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function iT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function aT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function sT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function rT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function oT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function lT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function cT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Id.compareFunction=i.isReversedDepthBuffer()?Zd:jd,c=Id):c=Ov,i.setTexture2D(t||c,l)}function uT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Bv,l)}function fT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||Iv,l)}function hT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||Pv,l)}function dT(o){switch(o){case 5126:return j1;case 35664:return Z1;case 35665:return K1;case 35666:return Q1;case 35674:return J1;case 35675:return $1;case 35676:return tT;case 5124:case 35670:return eT;case 35667:case 35671:return nT;case 35668:case 35672:return iT;case 35669:case 35673:return aT;case 5125:return sT;case 36294:return rT;case 36295:return oT;case 36296:return lT;case 35678:case 36198:case 36298:case 36306:case 35682:return cT;case 35679:case 36299:case 36307:return uT;case 35680:case 36300:case 36308:case 36293:return fT;case 36289:case 36303:case 36311:case 36292:return hT}}function pT(o,t){o.uniform1fv(this.addr,t)}function mT(o,t){const i=Zr(t,this.size,2);o.uniform2fv(this.addr,i)}function gT(o,t){const i=Zr(t,this.size,3);o.uniform3fv(this.addr,i)}function _T(o,t){const i=Zr(t,this.size,4);o.uniform4fv(this.addr,i)}function vT(o,t){const i=Zr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function xT(o,t){const i=Zr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function ST(o,t){const i=Zr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function MT(o,t){o.uniform1iv(this.addr,t)}function yT(o,t){o.uniform2iv(this.addr,t)}function ET(o,t){o.uniform3iv(this.addr,t)}function bT(o,t){o.uniform4iv(this.addr,t)}function TT(o,t){o.uniform1uiv(this.addr,t)}function AT(o,t){o.uniform2uiv(this.addr,t)}function RT(o,t){o.uniform3uiv(this.addr,t)}function CT(o,t){o.uniform4uiv(this.addr,t)}function wT(o,t,i){const s=this.cache,l=t.length,c=nu(i,l);bn(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=Id:h=Ov;for(let p=0;p!==l;++p)i.setTexture2D(t[p]||h,c[p])}function DT(o,t,i){const s=this.cache,l=t.length,c=nu(i,l);bn(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||Bv,c[h])}function UT(o,t,i){const s=this.cache,l=t.length,c=nu(i,l);bn(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||Iv,c[h])}function LT(o,t,i){const s=this.cache,l=t.length,c=nu(i,l);bn(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||Pv,c[h])}function NT(o){switch(o){case 5126:return pT;case 35664:return mT;case 35665:return gT;case 35666:return _T;case 35674:return vT;case 35675:return xT;case 35676:return ST;case 5124:case 35670:return MT;case 35667:case 35671:return yT;case 35668:case 35672:return ET;case 35669:case 35673:return bT;case 5125:return TT;case 36294:return AT;case 36295:return RT;case 36296:return CT;case 35678:case 36198:case 36298:case 36306:case 35682:return wT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return UT;case 36289:case 36303:case 36311:case 36292:return LT}}class OT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=dT(i.type)}}class PT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=NT(i.type)}}class BT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const p=l[c];p.setValue(t,i[p.id],s)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function V_(o,t){o.seq.push(t),o.map[t.id]=t}function IT(o,t,i){const s=o.name,l=s.length;for(Wh.lastIndex=0;;){const c=Wh.exec(s),h=Wh.lastIndex;let p=c[1];const m=c[2]==="]",d=c[3];if(m&&(p=p|0),d===void 0||d==="["&&h+2===l){V_(i,d===void 0?new OT(p,o,t):new PT(p,o,t));break}else{let M=i.map[p];M===void 0&&(M=new BT(p),V_(i,M)),i=M}}}class Xc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const p=t.getActiveUniform(i,h),m=t.getUniformLocation(i,p.name);IT(p,m,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const p=i[c],m=s[p.id];m.needsUpdate!==!1&&p.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function k_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const zT=37297;let FT=0;function GT(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const p=h+1;s.push(`${p===t?">":" "} ${p}: ${i[h]}`)}return s.join(`
`)}const X_=new oe;function HT(o){Ee._getMatrix(X_,Ee.workingColorSpace,o);const t=`mat3( ${X_.elements.map(i=>i.toFixed(4))} )`;switch(Ee.getTransfer(o)){case Kc:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function W_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const p=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+GT(o.getShaderSource(t),p)}else return c}function VT(o,t){const i=HT(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const kT={[ov]:"Linear",[lv]:"Reinhard",[cv]:"Cineon",[Hd]:"ACESFilmic",[fv]:"AgX",[hv]:"Neutral",[uv]:"Custom"};function XT(o,t){const i=kT[t];return i===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Bc=new K;function WT(){Ee.getLuminanceCoefficients(Bc);const o=Bc.x.toFixed(4),t=Bc.y.toFixed(4),i=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function YT(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function jT(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let p=1;c.type===o.FLOAT_MAT2&&(p=2),c.type===o.FLOAT_MAT3&&(p=3),c.type===o.FLOAT_MAT4&&(p=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:p}}return i}function $o(o){return o!==""}function q_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Y_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ZT=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(o){return o.replace(ZT,QT)}const KT=new Map;function QT(o,t){let i=he[t];if(i===void 0){const s=KT.get(t);if(s!==void 0)i=he[s],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return zd(i)}const JT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j_(o){return o.replace(JT,$T)}function $T(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Z_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const tA={[Fc]:"SHADOWMAP_TYPE_PCF",[Jo]:"SHADOWMAP_TYPE_VSM"};function eA(o){return tA[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const nA={[Ws]:"ENVMAP_TYPE_CUBE",[Xr]:"ENVMAP_TYPE_CUBE",[tu]:"ENVMAP_TYPE_CUBE_UV"};function iA(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":nA[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const aA={[Xr]:"ENVMAP_MODE_REFRACTION"};function sA(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":aA[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rA={[rv]:"ENVMAP_BLENDING_MULTIPLY",[WM]:"ENVMAP_BLENDING_MIX",[qM]:"ENVMAP_BLENDING_ADD"};function oA(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":rA[o.combine]||"ENVMAP_BLENDING_NONE"}function lA(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function cA(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,p=i.fragmentShader;const m=eA(i),d=iA(i),v=sA(i),M=oA(i),g=lA(i),E=qT(i),T=YT(c),L=l.createProgram();let S,x,A=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter($o).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter($o).join(`
`),x.length>0&&(x+=`
`)):(S=[Z_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),x=[Z_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+d:"",i.envMap?"#define "+v:"",i.envMap?"#define "+M:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zi?"#define TONE_MAPPING":"",i.toneMapping!==Zi?he.tonemapping_pars_fragment:"",i.toneMapping!==Zi?XT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,VT("linearToOutputTexel",i.outputColorSpace),WT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($o).join(`
`)),h=zd(h),h=q_(h,i),h=Y_(h,i),p=zd(p),p=q_(p,i),p=Y_(p,i),h=j_(h),p=j_(p),i.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,S=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===r_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===r_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=A+S+h,U=A+x+p,F=k_(l,l.VERTEX_SHADER,D),O=k_(l,l.FRAGMENT_SHADER,U);l.attachShader(L,F),l.attachShader(L,O),i.index0AttributeName!==void 0?l.bindAttribLocation(L,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(L,0,"position"),l.linkProgram(L);function P(z){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(L)||"",ot=l.getShaderInfoLog(F)||"",ct=l.getShaderInfoLog(O)||"",q=W.trim(),B=ot.trim(),G=ct.trim();let rt=!0,pt=!0;if(l.getProgramParameter(L,l.LINK_STATUS)===!1)if(rt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,L,F,O);else{const Mt=W_(l,F,"vertex"),I=W_(l,O,"fragment");Re("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(L,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+q+`
`+Mt+`
`+I)}else q!==""?ie("WebGLProgram: Program Info Log:",q):(B===""||G==="")&&(pt=!1);pt&&(z.diagnostics={runnable:rt,programLog:q,vertexShader:{log:B,prefix:S},fragmentShader:{log:G,prefix:x}})}l.deleteShader(F),l.deleteShader(O),y=new Xc(l,L),w=jT(l,L)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let V=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=l.getProgramParameter(L,zT)),V},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(L),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=FT++,this.cacheKey=t,this.usedTimes=1,this.program=L,this.vertexShader=F,this.fragmentShader=O,this}let uA=0;class fA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new hA(t),i.set(t,s)),s}}class hA{constructor(t){this.id=uA++,this.code=t,this.usedTimes=0}}function dA(o){return o===qs||o===Yc||o===jc}function pA(o,t,i,s,l,c){const h=new Ev,p=new fA,m=new Set,d=[],v=new Map,M=s.logarithmicDepthBuffer;let g=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(y){return m.add(y),y===0?"uv":`uv${y}`}function L(y,w,V,z,W,ot){const ct=z.fog,q=W.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,rt=t.get(y.envMap||B,G),pt=rt&&rt.mapping===tu?rt.image.height:null,Mt=E[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&ie("WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const I=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,J=I!==void 0?I.length:0;let vt=0;q.morphAttributes.position!==void 0&&(vt=1),q.morphAttributes.normal!==void 0&&(vt=2),q.morphAttributes.color!==void 0&&(vt=3);let At,Dt,st,xt;if(Mt){const ne=qi[Mt];At=ne.vertexShader,Dt=ne.fragmentShader}else At=y.vertexShader,Dt=y.fragmentShader,p.update(y),st=p.getVertexShaderID(y),xt=p.getFragmentShaderID(y);const Et=o.getRenderTarget(),Ht=o.state.buffers.depth.getReversed(),ee=W.isInstancedMesh===!0,$t=W.isBatchedMesh===!0,We=!!y.map,de=!!y.matcap,xe=!!rt,Oe=!!y.aoMap,ue=!!y.lightMap,cn=!!y.bumpMap,je=!!y.normalMap,wn=!!y.displacementMap,Y=!!y.emissiveMap,nn=!!y.metalnessMap,pe=!!y.roughnessMap,He=y.anisotropy>0,Rt=y.clearcoat>0,Je=y.dispersion>0,N=y.iridescence>0,b=y.sheen>0,Q=y.transmission>0,gt=He&&!!y.anisotropyMap,yt=Rt&&!!y.clearcoatMap,Ct=Rt&&!!y.clearcoatNormalMap,Nt=Rt&&!!y.clearcoatRoughnessMap,ut=N&&!!y.iridescenceMap,ft=N&&!!y.iridescenceThicknessMap,Ot=b&&!!y.sheenColorMap,Pt=b&&!!y.sheenRoughnessMap,Ut=!!y.specularMap,wt=!!y.specularColorMap,ae=!!y.specularIntensityMap,se=Q&&!!y.transmissionMap,me=Q&&!!y.thicknessMap,k=!!y.gradientMap,Tt=!!y.alphaMap,dt=y.alphaTest>0,zt=!!y.alphaHash,Lt=!!y.extensions;let St=Zi;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(St=o.toneMapping);const Yt={shaderID:Mt,shaderType:y.type,shaderName:y.name,vertexShader:At,fragmentShader:Dt,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:$t,batchingColor:$t&&W._colorsTexture!==null,instancing:ee,instancingColor:ee&&W.instanceColor!==null,instancingMorph:ee&&W.morphTexture!==null,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:de,envMap:xe,envMapMode:xe&&rt.mapping,envMapCubeUVHeight:pt,aoMap:Oe,lightMap:ue,bumpMap:cn,normalMap:je,displacementMap:wn,emissiveMap:Y,normalMapObjectSpace:je&&y.normalMapType===ZM,normalMapTangentSpace:je&&y.normalMapType===Od,packedNormalMap:je&&y.normalMapType===Od&&dA(y.normalMap.format),metalnessMap:nn,roughnessMap:pe,anisotropy:He,anisotropyMap:gt,clearcoat:Rt,clearcoatMap:yt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Nt,dispersion:Je,iridescence:N,iridescenceMap:ut,iridescenceThicknessMap:ft,sheen:b,sheenColorMap:Ot,sheenRoughnessMap:Pt,specularMap:Ut,specularColorMap:wt,specularIntensityMap:ae,transmission:Q,transmissionMap:se,thicknessMap:me,gradientMap:k,opaque:y.transparent===!1&&y.blending===Hr&&y.alphaToCoverage===!1,alphaMap:Tt,alphaTest:dt,alphaHash:zt,combine:y.combine,mapUv:We&&T(y.map.channel),aoMapUv:Oe&&T(y.aoMap.channel),lightMapUv:ue&&T(y.lightMap.channel),bumpMapUv:cn&&T(y.bumpMap.channel),normalMapUv:je&&T(y.normalMap.channel),displacementMapUv:wn&&T(y.displacementMap.channel),emissiveMapUv:Y&&T(y.emissiveMap.channel),metalnessMapUv:nn&&T(y.metalnessMap.channel),roughnessMapUv:pe&&T(y.roughnessMap.channel),anisotropyMapUv:gt&&T(y.anisotropyMap.channel),clearcoatMapUv:yt&&T(y.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&T(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&T(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&T(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&T(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&T(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&T(y.sheenRoughnessMap.channel),specularMapUv:Ut&&T(y.specularMap.channel),specularColorMapUv:wt&&T(y.specularColorMap.channel),specularIntensityMapUv:ae&&T(y.specularIntensityMap.channel),transmissionMapUv:se&&T(y.transmissionMap.channel),thicknessMapUv:me&&T(y.thicknessMap.channel),alphaMapUv:Tt&&T(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(je||He),vertexNormals:!!q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!q.attributes.uv&&(We||Tt),fog:!!ct,useFog:y.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||q.attributes.normal===void 0&&je===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:Ht,skinning:W.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:vt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:ot.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:y.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:St,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&Ee.getTransfer(y.map.colorSpace)===Ge,decodeVideoTextureEmissive:Y&&y.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(y.emissiveMap.colorSpace)===Ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ya,flipSided:y.side===qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Lt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&y.extensions.multiDraw===!0||$t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Yt.vertexUv1s=m.has(1),Yt.vertexUv2s=m.has(2),Yt.vertexUv3s=m.has(3),m.clear(),Yt}function S(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const V in y.defines)w.push(V),w.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(x(w,y),A(w,y),w.push(o.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function A(y,w){h.disableAll(),w.instancing&&h.enable(0),w.instancingColor&&h.enable(1),w.instancingMorph&&h.enable(2),w.matcap&&h.enable(3),w.envMap&&h.enable(4),w.normalMapObjectSpace&&h.enable(5),w.normalMapTangentSpace&&h.enable(6),w.clearcoat&&h.enable(7),w.iridescence&&h.enable(8),w.alphaTest&&h.enable(9),w.vertexColors&&h.enable(10),w.vertexAlphas&&h.enable(11),w.vertexUv1s&&h.enable(12),w.vertexUv2s&&h.enable(13),w.vertexUv3s&&h.enable(14),w.vertexTangents&&h.enable(15),w.anisotropy&&h.enable(16),w.alphaHash&&h.enable(17),w.batching&&h.enable(18),w.dispersion&&h.enable(19),w.batchingColor&&h.enable(20),w.gradientMap&&h.enable(21),w.packedNormalMap&&h.enable(22),w.vertexNormals&&h.enable(23),y.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reversedDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),w.numLightProbeGrids>0&&h.enable(22),y.push(h.mask)}function D(y){const w=E[y.type];let V;if(w){const z=qi[w];V=Ny.clone(z.uniforms)}else V=y.uniforms;return V}function U(y,w){let V=v.get(w);return V!==void 0?++V.usedTimes:(V=new cA(o,w,y,l),d.push(V),v.set(w,V)),V}function F(y){if(--y.usedTimes===0){const w=d.indexOf(y);d[w]=d[d.length-1],d.pop(),v.delete(y.cacheKey),y.destroy()}}function O(y){p.remove(y)}function P(){p.dispose()}return{getParameters:L,getProgramCacheKey:S,getUniforms:D,acquireProgram:U,releaseProgram:F,releaseShaderCache:O,programs:d,dispose:P}}function mA(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let p=o.get(h);return p===void 0&&(p={},o.set(h,p)),p}function s(h){o.delete(h)}function l(h,p,m){o.get(h)[p]=m}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function gA(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function K_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Q_(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(g){let E=0;return g.isInstancedMesh&&(E+=2),g.isSkinnedMesh&&(E+=1),E}function p(g,E,T,L,S,x){let A=o[t];return A===void 0?(A={id:g.id,object:g,geometry:E,material:T,materialVariant:h(g),groupOrder:L,renderOrder:g.renderOrder,z:S,group:x},o[t]=A):(A.id=g.id,A.object=g,A.geometry=E,A.material=T,A.materialVariant=h(g),A.groupOrder=L,A.renderOrder=g.renderOrder,A.z=S,A.group=x),t++,A}function m(g,E,T,L,S,x){const A=p(g,E,T,L,S,x);T.transmission>0?s.push(A):T.transparent===!0?l.push(A):i.push(A)}function d(g,E,T,L,S,x){const A=p(g,E,T,L,S,x);T.transmission>0?s.unshift(A):T.transparent===!0?l.unshift(A):i.unshift(A)}function v(g,E){i.length>1&&i.sort(g||gA),s.length>1&&s.sort(E||K_),l.length>1&&l.sort(E||K_)}function M(){for(let g=t,E=o.length;g<E;g++){const T=o[g];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:m,unshift:d,finish:M,sort:v}}function _A(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new Q_,o.set(s,[h])):l>=c.length?(h=new Q_,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function vA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new K,color:new Te};break;case"SpotLight":i={position:new K,direction:new K,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new K,color:new Te,distance:0,decay:0};break;case"HemisphereLight":i={direction:new K,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":i={color:new Te,position:new K,halfWidth:new K,halfHeight:new K};break}return o[t.id]=i,i}}}function xA(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let SA=0;function MA(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function yA(o){const t=new vA,i=xA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new K);const l=new K,c=new pn,h=new pn;function p(d){let v=0,M=0,g=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let E=0,T=0,L=0,S=0,x=0,A=0,D=0,U=0,F=0,O=0,P=0;d.sort(MA);for(let w=0,V=d.length;w<V;w++){const z=d[w],W=z.color,ot=z.intensity,ct=z.distance;let q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===qs?q=z.shadow.map.texture:q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=W.r*ot,M+=W.g*ot,g+=W.b*ot;else if(z.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(z.sh.coefficients[B],ot);P++}else if(z.isDirectionalLight){const B=t.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const G=z.shadow,rt=i.get(z);rt.shadowIntensity=G.intensity,rt.shadowBias=G.bias,rt.shadowNormalBias=G.normalBias,rt.shadowRadius=G.radius,rt.shadowMapSize=G.mapSize,s.directionalShadow[E]=rt,s.directionalShadowMap[E]=q,s.directionalShadowMatrix[E]=z.shadow.matrix,A++}s.directional[E]=B,E++}else if(z.isSpotLight){const B=t.get(z);B.position.setFromMatrixPosition(z.matrixWorld),B.color.copy(W).multiplyScalar(ot),B.distance=ct,B.coneCos=Math.cos(z.angle),B.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),B.decay=z.decay,s.spot[L]=B;const G=z.shadow;if(z.map&&(s.spotLightMap[F]=z.map,F++,G.updateMatrices(z),z.castShadow&&O++),s.spotLightMatrix[L]=G.matrix,z.castShadow){const rt=i.get(z);rt.shadowIntensity=G.intensity,rt.shadowBias=G.bias,rt.shadowNormalBias=G.normalBias,rt.shadowRadius=G.radius,rt.shadowMapSize=G.mapSize,s.spotShadow[L]=rt,s.spotShadowMap[L]=q,U++}L++}else if(z.isRectAreaLight){const B=t.get(z);B.color.copy(W).multiplyScalar(ot),B.halfWidth.set(z.width*.5,0,0),B.halfHeight.set(0,z.height*.5,0),s.rectArea[S]=B,S++}else if(z.isPointLight){const B=t.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),B.distance=z.distance,B.decay=z.decay,z.castShadow){const G=z.shadow,rt=i.get(z);rt.shadowIntensity=G.intensity,rt.shadowBias=G.bias,rt.shadowNormalBias=G.normalBias,rt.shadowRadius=G.radius,rt.shadowMapSize=G.mapSize,rt.shadowCameraNear=G.camera.near,rt.shadowCameraFar=G.camera.far,s.pointShadow[T]=rt,s.pointShadowMap[T]=q,s.pointShadowMatrix[T]=z.shadow.matrix,D++}s.point[T]=B,T++}else if(z.isHemisphereLight){const B=t.get(z);B.skyColor.copy(z.color).multiplyScalar(ot),B.groundColor.copy(z.groundColor).multiplyScalar(ot),s.hemi[x]=B,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=M,s.ambient[2]=g;const y=s.hash;(y.directionalLength!==E||y.pointLength!==T||y.spotLength!==L||y.rectAreaLength!==S||y.hemiLength!==x||y.numDirectionalShadows!==A||y.numPointShadows!==D||y.numSpotShadows!==U||y.numSpotMaps!==F||y.numLightProbes!==P)&&(s.directional.length=E,s.spot.length=L,s.rectArea.length=S,s.point.length=T,s.hemi.length=x,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=U+F-O,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=P,y.directionalLength=E,y.pointLength=T,y.spotLength=L,y.rectAreaLength=S,y.hemiLength=x,y.numDirectionalShadows=A,y.numPointShadows=D,y.numSpotShadows=U,y.numSpotMaps=F,y.numLightProbes=P,s.version=SA++)}function m(d,v){let M=0,g=0,E=0,T=0,L=0;const S=v.matrixWorldInverse;for(let x=0,A=d.length;x<A;x++){const D=d[x];if(D.isDirectionalLight){const U=s.directional[M];U.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),M++}else if(D.isSpotLight){const U=s.spot[E];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),E++}else if(D.isRectAreaLight){const U=s.rectArea[T];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(S),h.identity(),c.copy(D.matrixWorld),c.premultiply(S),h.extractRotation(c),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),T++}else if(D.isPointLight){const U=s.point[g];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(S),g++}else if(D.isHemisphereLight){const U=s.hemi[L];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(S),L++}}}return{setup:p,setupView:m,state:s}}function J_(o){const t=new yA(o),i=[],s=[],l=[];function c(g){M.camera=g,i.length=0,s.length=0,l.length=0}function h(g){i.push(g)}function p(g){s.push(g)}function m(g){l.push(g)}function d(){t.setup(i)}function v(g){t.setupView(i,g)}const M={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:M,setupLights:d,setupLightsView:v,pushLight:h,pushShadow:p,pushLightProbeGrid:m}}function EA(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let p;return h===void 0?(p=new J_(o),t.set(l,[p])):c>=h.length?(p=new J_(o),h.push(p)):p=h[c],p}function s(){t=new WeakMap}return{get:i,dispose:s}}const bA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,AA=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],RA=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],$_=new pn,Qo=new K,qh=new K;function CA(o,t,i){let s=new $d;const l=new Ae,c=new Ae,h=new ln,p=new Iy,m=new zy,d={},v=i.maxTextureSize,M={[ds]:qn,[qn]:ds,[ya]:ya},g=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:bA,fragmentShader:TA}),E=g.clone();E.defines.HORIZONTAL_PASS=1;const T=new Ti;T.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const L=new Jt(T,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let x=this.type;this.render=function(O,P,y){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===sv&&(ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fc);const w=o.getRenderTarget(),V=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),W=o.state;W.setBlending(Ta),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const ot=x!==this.type;ot&&P.traverse(function(ct){ct.material&&(Array.isArray(ct.material)?ct.material.forEach(q=>q.needsUpdate=!0):ct.material.needsUpdate=!0)});for(let ct=0,q=O.length;ct<q;ct++){const B=O[ct],G=B.shadow;if(G===void 0){ie("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const rt=G.getFrameExtents();l.multiply(rt),c.copy(G.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/rt.x),l.x=c.x*rt.x,G.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/rt.y),l.y=c.y*rt.y,G.mapSize.y=c.y));const pt=o.state.buffers.depth.getReversed();if(G.camera._reversedDepth=pt,G.map===null||ot===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Jo){if(B.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ki(l.x,l.y,{format:qs,type:Ra,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Wr(l.x,l.y,Yi),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Ca,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pn,G.map.depthTexture.magFilter=Pn}else B.isPointLight?(G.map=new Nv(l.x),G.map.depthTexture=new Uy(l.x,Ji)):(G.map=new Ki(l.x,l.y),G.map.depthTexture=new Wr(l.x,l.y,Ji)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Ca,this.type===Fc?(G.map.depthTexture.compareFunction=pt?Zd:jd,G.map.depthTexture.minFilter=Vn,G.map.depthTexture.magFilter=Vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pn,G.map.depthTexture.magFilter=Pn);G.camera.updateProjectionMatrix()}const Mt=G.map.isWebGLCubeRenderTarget?6:1;for(let I=0;I<Mt;I++){if(G.map.isWebGLCubeRenderTarget)o.setRenderTarget(G.map,I),o.clear();else{I===0&&(o.setRenderTarget(G.map),o.clear());const J=G.getViewport(I);h.set(c.x*J.x,c.y*J.y,c.x*J.z,c.y*J.w),W.viewport(h)}if(B.isPointLight){const J=G.camera,vt=G.matrix,At=B.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),Qo.setFromMatrixPosition(B.matrixWorld),J.position.copy(Qo),qh.copy(J.position),qh.add(AA[I]),J.up.copy(RA[I]),J.lookAt(qh),J.updateMatrixWorld(),vt.makeTranslation(-Qo.x,-Qo.y,-Qo.z),$_.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix($_,J.coordinateSystem,J.reversedDepth)}else G.updateMatrices(B);s=G.getFrustum(),U(P,y,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===Jo&&A(G,y),G.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(w,V,z)};function A(O,P){const y=t.update(L);g.defines.VSM_SAMPLES!==O.blurSamples&&(g.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,g.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Ki(l.x,l.y,{format:qs,type:Ra})),g.uniforms.shadow_pass.value=O.map.depthTexture,g.uniforms.resolution.value=O.mapSize,g.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(P,null,y,g,L,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value=O.mapSize,E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(P,null,y,E,L,null)}function D(O,P,y,w){let V=null;const z=y.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(z!==void 0)V=z;else if(V=y.isPointLight===!0?m:p,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const W=V.uuid,ot=P.uuid;let ct=d[W];ct===void 0&&(ct={},d[W]=ct);let q=ct[ot];q===void 0&&(q=V.clone(),ct[ot]=q,P.addEventListener("dispose",F)),V=q}if(V.visible=P.visible,V.wireframe=P.wireframe,w===Jo?V.side=P.shadowSide!==null?P.shadowSide:P.side:V.side=P.shadowSide!==null?P.shadowSide:M[P.side],V.alphaMap=P.alphaMap,V.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,V.map=P.map,V.clipShadows=P.clipShadows,V.clippingPlanes=P.clippingPlanes,V.clipIntersection=P.clipIntersection,V.displacementMap=P.displacementMap,V.displacementScale=P.displacementScale,V.displacementBias=P.displacementBias,V.wireframeLinewidth=P.wireframeLinewidth,V.linewidth=P.linewidth,y.isPointLight===!0&&V.isMeshDistanceMaterial===!0){const W=o.properties.get(V);W.light=y}return V}function U(O,P,y,w,V){if(O.visible===!1)return;if(O.layers.test(P.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&V===Jo)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,O.matrixWorld);const ot=t.update(O),ct=O.material;if(Array.isArray(ct)){const q=ot.groups;for(let B=0,G=q.length;B<G;B++){const rt=q[B],pt=ct[rt.materialIndex];if(pt&&pt.visible){const Mt=D(O,pt,w,V);O.onBeforeShadow(o,O,P,y,ot,Mt,rt),o.renderBufferDirect(y,null,ot,Mt,O,rt),O.onAfterShadow(o,O,P,y,ot,Mt,rt)}}}else if(ct.visible){const q=D(O,ct,w,V);O.onBeforeShadow(o,O,P,y,ot,q,null),o.renderBufferDirect(y,null,ot,q,O,null),O.onAfterShadow(o,O,P,y,ot,q,null)}}const W=O.children;for(let ot=0,ct=W.length;ot<ct;ot++)U(W[ot],P,y,w,V)}function F(O){O.target.removeEventListener("dispose",F);for(const y in d){const w=d[y],V=O.target.uuid;V in w&&(w[V].dispose(),delete w[V])}}}function wA(o,t){function i(){let k=!1;const Tt=new ln;let dt=null;const zt=new ln(0,0,0,0);return{setMask:function(Lt){dt!==Lt&&!k&&(o.colorMask(Lt,Lt,Lt,Lt),dt=Lt)},setLocked:function(Lt){k=Lt},setClear:function(Lt,St,Yt,ne,an){an===!0&&(Lt*=ne,St*=ne,Yt*=ne),Tt.set(Lt,St,Yt,ne),zt.equals(Tt)===!1&&(o.clearColor(Lt,St,Yt,ne),zt.copy(Tt))},reset:function(){k=!1,dt=null,zt.set(-1,0,0,0)}}}function s(){let k=!1,Tt=!1,dt=null,zt=null,Lt=null;return{setReversed:function(St){if(Tt!==St){const Yt=t.get("EXT_clip_control");St?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Tt=St;const ne=Lt;Lt=null,this.setClear(ne)}},getReversed:function(){return Tt},setTest:function(St){St?Et(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(St){dt!==St&&!k&&(o.depthMask(St),dt=St)},setFunc:function(St){if(Tt&&(St=sy[St]),zt!==St){switch(St){case Kh:o.depthFunc(o.NEVER);break;case Qh:o.depthFunc(o.ALWAYS);break;case Jh:o.depthFunc(o.LESS);break;case kr:o.depthFunc(o.LEQUAL);break;case $h:o.depthFunc(o.EQUAL);break;case td:o.depthFunc(o.GEQUAL);break;case ed:o.depthFunc(o.GREATER);break;case nd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=St}},setLocked:function(St){k=St},setClear:function(St){Lt!==St&&(Lt=St,Tt&&(St=1-St),o.clearDepth(St))},reset:function(){k=!1,dt=null,zt=null,Lt=null,Tt=!1}}}function l(){let k=!1,Tt=null,dt=null,zt=null,Lt=null,St=null,Yt=null,ne=null,an=null;return{setTest:function(Ue){k||(Ue?Et(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Ue){Tt!==Ue&&!k&&(o.stencilMask(Ue),Tt=Ue)},setFunc:function(Ue,di,ti){(dt!==Ue||zt!==di||Lt!==ti)&&(o.stencilFunc(Ue,di,ti),dt=Ue,zt=di,Lt=ti)},setOp:function(Ue,di,ti){(St!==Ue||Yt!==di||ne!==ti)&&(o.stencilOp(Ue,di,ti),St=Ue,Yt=di,ne=ti)},setLocked:function(Ue){k=Ue},setClear:function(Ue){an!==Ue&&(o.clearStencil(Ue),an=Ue)},reset:function(){k=!1,Tt=null,dt=null,zt=null,Lt=null,St=null,Yt=null,ne=null,an=null}}}const c=new i,h=new s,p=new l,m=new WeakMap,d=new WeakMap;let v={},M={},g={},E=new WeakMap,T=[],L=null,S=!1,x=null,A=null,D=null,U=null,F=null,O=null,P=null,y=new Te(0,0,0),w=0,V=!1,z=null,W=null,ot=null,ct=null,q=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,rt=0;const pt=o.getParameter(o.VERSION);pt.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(pt)[1]),G=rt>=1):pt.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),G=rt>=2);let Mt=null,I={};const J=o.getParameter(o.SCISSOR_BOX),vt=o.getParameter(o.VIEWPORT),At=new ln().fromArray(J),Dt=new ln().fromArray(vt);function st(k,Tt,dt,zt){const Lt=new Uint8Array(4),St=o.createTexture();o.bindTexture(k,St),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Yt=0;Yt<dt;Yt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Tt,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Lt):o.texImage2D(Tt+Yt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Lt);return St}const xt={};xt[o.TEXTURE_2D]=st(o.TEXTURE_2D,o.TEXTURE_2D,1),xt[o.TEXTURE_CUBE_MAP]=st(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[o.TEXTURE_2D_ARRAY]=st(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),xt[o.TEXTURE_3D]=st(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),p.setClear(0),Et(o.DEPTH_TEST),h.setFunc(kr),cn(!1),je(t_),Et(o.CULL_FACE),Oe(Ta);function Et(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function Ht(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function ee(k,Tt){return g[k]!==Tt?(o.bindFramebuffer(k,Tt),g[k]=Tt,k===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Tt),k===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Tt),!0):!1}function $t(k,Tt){let dt=T,zt=!1;if(k){dt=E.get(Tt),dt===void 0&&(dt=[],E.set(Tt,dt));const Lt=k.textures;if(dt.length!==Lt.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let St=0,Yt=Lt.length;St<Yt;St++)dt[St]=o.COLOR_ATTACHMENT0+St;dt.length=Lt.length,zt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,zt=!0);zt&&o.drawBuffers(dt)}function We(k){return L!==k?(o.useProgram(k),L=k,!0):!1}const de={[Gs]:o.FUNC_ADD,[CM]:o.FUNC_SUBTRACT,[wM]:o.FUNC_REVERSE_SUBTRACT};de[DM]=o.MIN,de[UM]=o.MAX;const xe={[LM]:o.ZERO,[NM]:o.ONE,[OM]:o.SRC_COLOR,[jh]:o.SRC_ALPHA,[GM]:o.SRC_ALPHA_SATURATE,[zM]:o.DST_COLOR,[BM]:o.DST_ALPHA,[PM]:o.ONE_MINUS_SRC_COLOR,[Zh]:o.ONE_MINUS_SRC_ALPHA,[FM]:o.ONE_MINUS_DST_COLOR,[IM]:o.ONE_MINUS_DST_ALPHA,[HM]:o.CONSTANT_COLOR,[VM]:o.ONE_MINUS_CONSTANT_COLOR,[kM]:o.CONSTANT_ALPHA,[XM]:o.ONE_MINUS_CONSTANT_ALPHA};function Oe(k,Tt,dt,zt,Lt,St,Yt,ne,an,Ue){if(k===Ta){S===!0&&(Ht(o.BLEND),S=!1);return}if(S===!1&&(Et(o.BLEND),S=!0),k!==RM){if(k!==x||Ue!==V){if((A!==Gs||F!==Gs)&&(o.blendEquation(o.FUNC_ADD),A=Gs,F=Gs),Ue)switch(k){case Hr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case e_:o.blendFunc(o.ONE,o.ONE);break;case n_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case i_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Re("WebGLState: Invalid blending: ",k);break}else switch(k){case Hr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case e_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case n_:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i_:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",k);break}D=null,U=null,O=null,P=null,y.set(0,0,0),w=0,x=k,V=Ue}return}Lt=Lt||Tt,St=St||dt,Yt=Yt||zt,(Tt!==A||Lt!==F)&&(o.blendEquationSeparate(de[Tt],de[Lt]),A=Tt,F=Lt),(dt!==D||zt!==U||St!==O||Yt!==P)&&(o.blendFuncSeparate(xe[dt],xe[zt],xe[St],xe[Yt]),D=dt,U=zt,O=St,P=Yt),(ne.equals(y)===!1||an!==w)&&(o.blendColor(ne.r,ne.g,ne.b,an),y.copy(ne),w=an),x=k,V=!1}function ue(k,Tt){k.side===ya?Ht(o.CULL_FACE):Et(o.CULL_FACE);let dt=k.side===qn;Tt&&(dt=!dt),cn(dt),k.blending===Hr&&k.transparent===!1?Oe(Ta):Oe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),c.setMask(k.colorWrite);const zt=k.stencilWrite;p.setTest(zt),zt&&(p.setMask(k.stencilWriteMask),p.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),p.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Y(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Et(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function cn(k){z!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),z=k)}function je(k){k!==TM?(Et(o.CULL_FACE),k!==W&&(k===t_?o.cullFace(o.BACK):k===AM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),W=k}function wn(k){k!==ot&&(G&&o.lineWidth(k),ot=k)}function Y(k,Tt,dt){k?(Et(o.POLYGON_OFFSET_FILL),(ct!==Tt||q!==dt)&&(ct=Tt,q=dt,h.getReversed()&&(Tt=-Tt),o.polygonOffset(Tt,dt))):Ht(o.POLYGON_OFFSET_FILL)}function nn(k){k?Et(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function pe(k){k===void 0&&(k=o.TEXTURE0+B-1),Mt!==k&&(o.activeTexture(k),Mt=k)}function He(k,Tt,dt){dt===void 0&&(Mt===null?dt=o.TEXTURE0+B-1:dt=Mt);let zt=I[dt];zt===void 0&&(zt={type:void 0,texture:void 0},I[dt]=zt),(zt.type!==k||zt.texture!==Tt)&&(Mt!==dt&&(o.activeTexture(dt),Mt=dt),o.bindTexture(k,Tt||xt[k]),zt.type=k,zt.texture=Tt)}function Rt(){const k=I[Mt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Je(){try{o.compressedTexImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function N(){try{o.compressedTexImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function b(){try{o.texSubImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function Q(){try{o.texSubImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function gt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function yt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function Ct(){try{o.texStorage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function Nt(){try{o.texStorage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function ut(){try{o.texImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function ft(){try{o.texImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function Ot(k){return M[k]!==void 0?M[k]:o.getParameter(k)}function Pt(k,Tt){M[k]!==Tt&&(o.pixelStorei(k,Tt),M[k]=Tt)}function Ut(k){At.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),At.copy(k))}function wt(k){Dt.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),Dt.copy(k))}function ae(k,Tt){let dt=d.get(Tt);dt===void 0&&(dt=new WeakMap,d.set(Tt,dt));let zt=dt.get(k);zt===void 0&&(zt=o.getUniformBlockIndex(Tt,k.name),dt.set(k,zt))}function se(k,Tt){const zt=d.get(Tt).get(k);m.get(Tt)!==zt&&(o.uniformBlockBinding(Tt,zt,k.__bindingPointIndex),m.set(Tt,zt))}function me(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},M={},Mt=null,I={},g={},E=new WeakMap,T=[],L=null,S=!1,x=null,A=null,D=null,U=null,F=null,O=null,P=null,y=new Te(0,0,0),w=0,V=!1,z=null,W=null,ot=null,ct=null,q=null,At.set(0,0,o.canvas.width,o.canvas.height),Dt.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),p.reset()}return{buffers:{color:c,depth:h,stencil:p},enable:Et,disable:Ht,bindFramebuffer:ee,drawBuffers:$t,useProgram:We,setBlending:Oe,setMaterial:ue,setFlipSided:cn,setCullFace:je,setLineWidth:wn,setPolygonOffset:Y,setScissorTest:nn,activeTexture:pe,bindTexture:He,unbindTexture:Rt,compressedTexImage2D:Je,compressedTexImage3D:N,texImage2D:ut,texImage3D:ft,pixelStorei:Pt,getParameter:Ot,updateUBOMapping:ae,uniformBlockBinding:se,texStorage2D:Ct,texStorage3D:Nt,texSubImage2D:b,texSubImage3D:Q,compressedTexSubImage2D:gt,compressedTexSubImage3D:yt,scissor:Ut,viewport:wt,reset:me}}function DA(o,t,i,s,l,c,h){const p=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ae,v=new WeakMap,M=new Set;let g;const E=new WeakMap;let T=!1;try{T=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(N,b){return T?new OffscreenCanvas(N,b):Qc("canvas")}function S(N,b,Q){let gt=1;const yt=Je(N);if((yt.width>Q||yt.height>Q)&&(gt=Q/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Ct=Math.floor(gt*yt.width),Nt=Math.floor(gt*yt.height);g===void 0&&(g=L(Ct,Nt));const ut=b?L(Ct,Nt):g;return ut.width=Ct,ut.height=Nt,ut.getContext("2d").drawImage(N,0,0,Ct,Nt),ie("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Ct+"x"+Nt+")."),ut}else return"data"in N&&ie("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function x(N){return N.generateMipmaps}function A(N){o.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(N,b,Q,gt,yt,Ct=!1){if(N!==null){if(o[N]!==void 0)return o[N];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Nt;gt&&(Nt=t.get("EXT_texture_norm16"),Nt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=b;if(b===o.RED&&(Q===o.FLOAT&&(ut=o.R32F),Q===o.HALF_FLOAT&&(ut=o.R16F),Q===o.UNSIGNED_BYTE&&(ut=o.R8),Q===o.UNSIGNED_SHORT&&Nt&&(ut=Nt.R16_EXT),Q===o.SHORT&&Nt&&(ut=Nt.R16_SNORM_EXT)),b===o.RED_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.R8UI),Q===o.UNSIGNED_SHORT&&(ut=o.R16UI),Q===o.UNSIGNED_INT&&(ut=o.R32UI),Q===o.BYTE&&(ut=o.R8I),Q===o.SHORT&&(ut=o.R16I),Q===o.INT&&(ut=o.R32I)),b===o.RG&&(Q===o.FLOAT&&(ut=o.RG32F),Q===o.HALF_FLOAT&&(ut=o.RG16F),Q===o.UNSIGNED_BYTE&&(ut=o.RG8),Q===o.UNSIGNED_SHORT&&Nt&&(ut=Nt.RG16_EXT),Q===o.SHORT&&Nt&&(ut=Nt.RG16_SNORM_EXT)),b===o.RG_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.RG8UI),Q===o.UNSIGNED_SHORT&&(ut=o.RG16UI),Q===o.UNSIGNED_INT&&(ut=o.RG32UI),Q===o.BYTE&&(ut=o.RG8I),Q===o.SHORT&&(ut=o.RG16I),Q===o.INT&&(ut=o.RG32I)),b===o.RGB_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.RGB8UI),Q===o.UNSIGNED_SHORT&&(ut=o.RGB16UI),Q===o.UNSIGNED_INT&&(ut=o.RGB32UI),Q===o.BYTE&&(ut=o.RGB8I),Q===o.SHORT&&(ut=o.RGB16I),Q===o.INT&&(ut=o.RGB32I)),b===o.RGBA_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ut=o.RGBA8UI),Q===o.UNSIGNED_SHORT&&(ut=o.RGBA16UI),Q===o.UNSIGNED_INT&&(ut=o.RGBA32UI),Q===o.BYTE&&(ut=o.RGBA8I),Q===o.SHORT&&(ut=o.RGBA16I),Q===o.INT&&(ut=o.RGBA32I)),b===o.RGB&&(Q===o.UNSIGNED_SHORT&&Nt&&(ut=Nt.RGB16_EXT),Q===o.SHORT&&Nt&&(ut=Nt.RGB16_SNORM_EXT),Q===o.UNSIGNED_INT_5_9_9_9_REV&&(ut=o.RGB9_E5),Q===o.UNSIGNED_INT_10F_11F_11F_REV&&(ut=o.R11F_G11F_B10F)),b===o.RGBA){const ft=Ct?Kc:Ee.getTransfer(yt);Q===o.FLOAT&&(ut=o.RGBA32F),Q===o.HALF_FLOAT&&(ut=o.RGBA16F),Q===o.UNSIGNED_BYTE&&(ut=ft===Ge?o.SRGB8_ALPHA8:o.RGBA8),Q===o.UNSIGNED_SHORT&&Nt&&(ut=Nt.RGBA16_EXT),Q===o.SHORT&&Nt&&(ut=Nt.RGBA16_SNORM_EXT),Q===o.UNSIGNED_SHORT_4_4_4_4&&(ut=o.RGBA4),Q===o.UNSIGNED_SHORT_5_5_5_1&&(ut=o.RGB5_A1)}return(ut===o.R16F||ut===o.R32F||ut===o.RG16F||ut===o.RG32F||ut===o.RGBA16F||ut===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function F(N,b){let Q;return N?b===null||b===Ji||b===el?Q=o.DEPTH24_STENCIL8:b===Yi?Q=o.DEPTH32F_STENCIL8:b===tl&&(Q=o.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===el?Q=o.DEPTH_COMPONENT24:b===Yi?Q=o.DEPTH_COMPONENT32F:b===tl&&(Q=o.DEPTH_COMPONENT16),Q}function O(N,b){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Pn&&N.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function P(N){const b=N.target;b.removeEventListener("dispose",P),w(b),b.isVideoTexture&&v.delete(b),b.isHTMLTexture&&M.delete(b)}function y(N){const b=N.target;b.removeEventListener("dispose",y),z(b)}function w(N){const b=s.get(N);if(b.__webglInit===void 0)return;const Q=N.source,gt=E.get(Q);if(gt){const yt=gt[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&V(N),Object.keys(gt).length===0&&E.delete(Q)}s.remove(N)}function V(N){const b=s.get(N);o.deleteTexture(b.__webglTexture);const Q=N.source,gt=E.get(Q);delete gt[b.__cacheKey],h.memory.textures--}function z(N){const b=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(b.__webglFramebuffer[gt]))for(let yt=0;yt<b.__webglFramebuffer[gt].length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[gt][yt]);else o.deleteFramebuffer(b.__webglFramebuffer[gt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[gt])}else{if(Array.isArray(b.__webglFramebuffer))for(let gt=0;gt<b.__webglFramebuffer.length;gt++)o.deleteFramebuffer(b.__webglFramebuffer[gt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let gt=0;gt<b.__webglColorRenderbuffer.length;gt++)b.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[gt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Q=N.textures;for(let gt=0,yt=Q.length;gt<yt;gt++){const Ct=s.get(Q[gt]);Ct.__webglTexture&&(o.deleteTexture(Ct.__webglTexture),h.memory.textures--),s.remove(Q[gt])}s.remove(N)}let W=0;function ot(){W=0}function ct(){return W}function q(N){W=N}function B(){const N=W;return N>=l.maxTextures&&ie("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),W+=1,N}function G(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function rt(N,b){const Q=s.get(N);if(N.isVideoTexture&&He(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){const gt=N.image;if(gt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(Q,N,b);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,Q.__webglTexture,o.TEXTURE0+b)}function pt(N,b){const Q=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){Ht(Q,N,b);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,Q.__webglTexture,o.TEXTURE0+b)}function Mt(N,b){const Q=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){Ht(Q,N,b);return}i.bindTexture(o.TEXTURE_3D,Q.__webglTexture,o.TEXTURE0+b)}function I(N,b){const Q=s.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Q.__version!==N.version){ee(Q,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture,o.TEXTURE0+b)}const J={[Vs]:o.REPEAT,[Ea]:o.CLAMP_TO_EDGE,[id]:o.MIRRORED_REPEAT},vt={[Pn]:o.NEAREST,[YM]:o.NEAREST_MIPMAP_NEAREST,[mc]:o.NEAREST_MIPMAP_LINEAR,[Vn]:o.LINEAR,[mh]:o.LINEAR_MIPMAP_NEAREST,[ks]:o.LINEAR_MIPMAP_LINEAR},At={[KM]:o.NEVER,[ey]:o.ALWAYS,[QM]:o.LESS,[jd]:o.LEQUAL,[JM]:o.EQUAL,[Zd]:o.GEQUAL,[$M]:o.GREATER,[ty]:o.NOTEQUAL};function Dt(N,b){if(b.type===Yi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Vn||b.magFilter===mh||b.magFilter===mc||b.magFilter===ks||b.minFilter===Vn||b.minFilter===mh||b.minFilter===mc||b.minFilter===ks)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,J[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,J[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,J[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,vt[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,vt[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pn||b.minFilter!==mc&&b.minFilter!==ks||b.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");o.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function st(N,b){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",P));const gt=b.source;let yt=E.get(gt);yt===void 0&&(yt={},E.set(gt,yt));const Ct=G(b);if(Ct!==N.__cacheKey){yt[Ct]===void 0&&(yt[Ct]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Q=!0),yt[Ct].usedTimes++;const Nt=yt[N.__cacheKey];Nt!==void 0&&(yt[N.__cacheKey].usedTimes--,Nt.usedTimes===0&&V(b)),N.__cacheKey=Ct,N.__webglTexture=yt[Ct].texture}return Q}function xt(N,b,Q){return Math.floor(Math.floor(N/Q)/b)}function Et(N,b,Q,gt){const Ct=N.updateRanges;if(Ct.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,Q,gt,b.data);else{Ct.sort((Pt,Ut)=>Pt.start-Ut.start);let Nt=0;for(let Pt=1;Pt<Ct.length;Pt++){const Ut=Ct[Nt],wt=Ct[Pt],ae=Ut.start+Ut.count,se=xt(wt.start,b.width,4),me=xt(Ut.start,b.width,4);wt.start<=ae+1&&se===me&&xt(wt.start+wt.count-1,b.width,4)===se?Ut.count=Math.max(Ut.count,wt.start+wt.count-Ut.start):(++Nt,Ct[Nt]=wt)}Ct.length=Nt+1;const ut=i.getParameter(o.UNPACK_ROW_LENGTH),ft=i.getParameter(o.UNPACK_SKIP_PIXELS),Ot=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Pt=0,Ut=Ct.length;Pt<Ut;Pt++){const wt=Ct[Pt],ae=Math.floor(wt.start/4),se=Math.ceil(wt.count/4),me=ae%b.width,k=Math.floor(ae/b.width),Tt=se,dt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,me),i.pixelStorei(o.UNPACK_SKIP_ROWS,k),i.texSubImage2D(o.TEXTURE_2D,0,me,k,Tt,dt,Q,gt,b.data)}N.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ut),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ft),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ot)}}function Ht(N,b,Q){let gt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(gt=o.TEXTURE_3D);const yt=st(N,b),Ct=b.source;i.bindTexture(gt,N.__webglTexture,o.TEXTURE0+Q);const Nt=s.get(Ct);if(Ct.version!==Nt.__version||yt===!0){if(i.activeTexture(o.TEXTURE0+Q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const dt=Ee.getPrimaries(Ee.workingColorSpace),zt=b.colorSpace===fs?null:Ee.getPrimaries(b.colorSpace),Lt=b.colorSpace===fs||dt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let ft=S(b.image,!1,l.maxTextureSize);ft=Rt(b,ft);const Ot=c.convert(b.format,b.colorSpace),Pt=c.convert(b.type);let Ut=U(b.internalFormat,Ot,Pt,b.normalized,b.colorSpace,b.isVideoTexture);Dt(gt,b);let wt;const ae=b.mipmaps,se=b.isVideoTexture!==!0,me=Nt.__version===void 0||yt===!0,k=Ct.dataReady,Tt=O(b,ft);if(b.isDepthTexture)Ut=F(b.format===Xs,b.type),me&&(se?i.texStorage2D(o.TEXTURE_2D,1,Ut,ft.width,ft.height):i.texImage2D(o.TEXTURE_2D,0,Ut,ft.width,ft.height,0,Ot,Pt,null));else if(b.isDataTexture)if(ae.length>0){se&&me&&i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ae[0].width,ae[0].height);for(let dt=0,zt=ae.length;dt<zt;dt++)wt=ae[dt],se?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,wt.width,wt.height,Ot,Pt,wt.data):i.texImage2D(o.TEXTURE_2D,dt,Ut,wt.width,wt.height,0,Ot,Pt,wt.data);b.generateMipmaps=!1}else se?(me&&i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ft.width,ft.height),k&&Et(b,ft,Ot,Pt)):i.texImage2D(o.TEXTURE_2D,0,Ut,ft.width,ft.height,0,Ot,Pt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&me&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Tt,Ut,ae[0].width,ae[0].height,ft.depth);for(let dt=0,zt=ae.length;dt<zt;dt++)if(wt=ae[dt],b.format!==Pi)if(Ot!==null)if(se){if(k)if(b.layerUpdates.size>0){const Lt=D_(wt.width,wt.height,b.format,b.type);for(const St of b.layerUpdates){const Yt=wt.data.subarray(St*Lt/wt.data.BYTES_PER_ELEMENT,(St+1)*Lt/wt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,St,wt.width,wt.height,1,Ot,Yt)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ft.depth,Ot,wt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,Ut,wt.width,wt.height,ft.depth,0,wt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ft.depth,Ot,Pt,wt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,Ut,wt.width,wt.height,ft.depth,0,Ot,Pt,wt.data)}else{se&&me&&i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ae[0].width,ae[0].height);for(let dt=0,zt=ae.length;dt<zt;dt++)wt=ae[dt],b.format!==Pi?Ot!==null?se?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,wt.width,wt.height,Ot,wt.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,Ut,wt.width,wt.height,0,wt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,wt.width,wt.height,Ot,Pt,wt.data):i.texImage2D(o.TEXTURE_2D,dt,Ut,wt.width,wt.height,0,Ot,Pt,wt.data)}else if(b.isDataArrayTexture)if(se){if(me&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Tt,Ut,ft.width,ft.height,ft.depth),k)if(b.layerUpdates.size>0){const dt=D_(ft.width,ft.height,b.format,b.type);for(const zt of b.layerUpdates){const Lt=ft.data.subarray(zt*dt/ft.data.BYTES_PER_ELEMENT,(zt+1)*dt/ft.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,zt,ft.width,ft.height,1,Ot,Pt,Lt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ot,Pt,ft.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Ut,ft.width,ft.height,ft.depth,0,Ot,Pt,ft.data);else if(b.isData3DTexture)se?(me&&i.texStorage3D(o.TEXTURE_3D,Tt,Ut,ft.width,ft.height,ft.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ot,Pt,ft.data)):i.texImage3D(o.TEXTURE_3D,0,Ut,ft.width,ft.height,ft.depth,0,Ot,Pt,ft.data);else if(b.isFramebufferTexture){if(me)if(se)i.texStorage2D(o.TEXTURE_2D,Tt,Ut,ft.width,ft.height);else{let dt=ft.width,zt=ft.height;for(let Lt=0;Lt<Tt;Lt++)i.texImage2D(o.TEXTURE_2D,Lt,Ut,dt,zt,0,Ot,Pt,null),dt>>=1,zt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const dt=o.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ft.parentNode!==dt){dt.appendChild(ft),M.add(b),dt.onpaint=ne=>{const an=ne.changedElements;for(const Ue of M)an.includes(Ue.image)&&(Ue.needsUpdate=!0)},dt.requestPaint();return}const zt=0,Lt=o.RGBA,St=o.RGBA,Yt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,zt,Lt,St,Yt,ft),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(ae.length>0){if(se&&me){const dt=Je(ae[0]);i.texStorage2D(o.TEXTURE_2D,Tt,Ut,dt.width,dt.height)}for(let dt=0,zt=ae.length;dt<zt;dt++)wt=ae[dt],se?k&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Ot,Pt,wt):i.texImage2D(o.TEXTURE_2D,dt,Ut,Ot,Pt,wt);b.generateMipmaps=!1}else if(se){if(me){const dt=Je(ft);i.texStorage2D(o.TEXTURE_2D,Tt,Ut,dt.width,dt.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,Pt,ft)}else i.texImage2D(o.TEXTURE_2D,0,Ut,Ot,Pt,ft);x(b)&&A(gt),Nt.__version=Ct.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ee(N,b,Q){if(b.image.length!==6)return;const gt=st(N,b),yt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+Q);const Ct=s.get(yt);if(yt.version!==Ct.__version||gt===!0){i.activeTexture(o.TEXTURE0+Q);const Nt=Ee.getPrimaries(Ee.workingColorSpace),ut=b.colorSpace===fs?null:Ee.getPrimaries(b.colorSpace),ft=b.colorSpace===fs||Nt===ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Ot=b.isCompressedTexture||b.image[0].isCompressedTexture,Pt=b.image[0]&&b.image[0].isDataTexture,Ut=[];for(let St=0;St<6;St++)!Ot&&!Pt?Ut[St]=S(b.image[St],!0,l.maxCubemapSize):Ut[St]=Pt?b.image[St].image:b.image[St],Ut[St]=Rt(b,Ut[St]);const wt=Ut[0],ae=c.convert(b.format,b.colorSpace),se=c.convert(b.type),me=U(b.internalFormat,ae,se,b.normalized,b.colorSpace),k=b.isVideoTexture!==!0,Tt=Ct.__version===void 0||gt===!0,dt=yt.dataReady;let zt=O(b,wt);Dt(o.TEXTURE_CUBE_MAP,b);let Lt;if(Ot){k&&Tt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,me,wt.width,wt.height);for(let St=0;St<6;St++){Lt=Ut[St].mipmaps;for(let Yt=0;Yt<Lt.length;Yt++){const ne=Lt[Yt];b.format!==Pi?ae!==null?k?dt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,ne.width,ne.height,ae,ne.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,me,ne.width,ne.height,0,ne.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,ne.width,ne.height,ae,se,ne.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,me,ne.width,ne.height,0,ae,se,ne.data)}}}else{if(Lt=b.mipmaps,k&&Tt){Lt.length>0&&zt++;const St=Je(Ut[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,me,St.width,St.height)}for(let St=0;St<6;St++)if(Pt){k?dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Ut[St].width,Ut[St].height,ae,se,Ut[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,me,Ut[St].width,Ut[St].height,0,ae,se,Ut[St].data);for(let Yt=0;Yt<Lt.length;Yt++){const an=Lt[Yt].image[St].image;k?dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,an.width,an.height,ae,se,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,me,an.width,an.height,0,ae,se,an.data)}}else{k?dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ae,se,Ut[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,me,ae,se,Ut[St]);for(let Yt=0;Yt<Lt.length;Yt++){const ne=Lt[Yt];k?dt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,ae,se,ne.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,me,ae,se,ne.image[St])}}}x(b)&&A(o.TEXTURE_CUBE_MAP),Ct.__version=yt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function $t(N,b,Q,gt,yt,Ct){const Nt=c.convert(Q.format,Q.colorSpace),ut=c.convert(Q.type),ft=U(Q.internalFormat,Nt,ut,Q.normalized,Q.colorSpace),Ot=s.get(b),Pt=s.get(Q);if(Pt.__renderTarget=b,!Ot.__hasExternalTextures){const Ut=Math.max(1,b.width>>Ct),wt=Math.max(1,b.height>>Ct);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,Ct,ft,Ut,wt,b.depth,0,Nt,ut,null):i.texImage2D(yt,Ct,ft,Ut,wt,0,Nt,ut,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),pe(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,yt,Pt.__webglTexture,0,nn(b)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,yt,Pt.__webglTexture,Ct),i.bindFramebuffer(o.FRAMEBUFFER,null)}function We(N,b,Q){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const gt=b.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,Ct=F(b.stencilBuffer,yt),Nt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;pe(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,nn(b),Ct,b.width,b.height):Q?o.renderbufferStorageMultisample(o.RENDERBUFFER,nn(b),Ct,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ct,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Nt,o.RENDERBUFFER,N)}else{const gt=b.textures;for(let yt=0;yt<gt.length;yt++){const Ct=gt[yt],Nt=c.convert(Ct.format,Ct.colorSpace),ut=c.convert(Ct.type),ft=U(Ct.internalFormat,Nt,ut,Ct.normalized,Ct.colorSpace);pe(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,nn(b),ft,b.width,b.height):Q?o.renderbufferStorageMultisample(o.RENDERBUFFER,nn(b),ft,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,ft,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function de(N,b,Q){const gt=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const yt=s.get(b.depthTexture);if(yt.__renderTarget=b,(!yt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),gt){if(yt.__webglInit===void 0&&(yt.__webglInit=!0,b.depthTexture.addEventListener("dispose",P)),yt.__webglTexture===void 0){yt.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,yt.__webglTexture),Dt(o.TEXTURE_CUBE_MAP,b.depthTexture);const Ot=c.convert(b.depthTexture.format),Pt=c.convert(b.depthTexture.type);let Ut;b.depthTexture.format===Ca?Ut=o.DEPTH_COMPONENT24:b.depthTexture.format===Xs&&(Ut=o.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ut,b.width,b.height,0,Ot,Pt,null)}}else rt(b.depthTexture,0);const Ct=yt.__webglTexture,Nt=nn(b),ut=gt?o.TEXTURE_CUBE_MAP_POSITIVE_X+Q:o.TEXTURE_2D,ft=b.depthTexture.format===Xs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ca)pe(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ft,ut,Ct,0,Nt):o.framebufferTexture2D(o.FRAMEBUFFER,ft,ut,Ct,0);else if(b.depthTexture.format===Xs)pe(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ft,ut,Ct,0,Nt):o.framebufferTexture2D(o.FRAMEBUFFER,ft,ut,Ct,0);else throw new Error("Unknown depthTexture format")}function xe(N){const b=s.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),gt){const yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=gt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(Q)for(let gt=0;gt<6;gt++)de(b.__webglFramebuffer[gt],N,gt);else{const gt=N.texture.mipmaps;gt&&gt.length>0?de(b.__webglFramebuffer[0],N,0):de(b.__webglFramebuffer,N,0)}else if(Q){b.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[gt]),b.__webglDepthbuffer[gt]===void 0)b.__webglDepthbuffer[gt]=o.createRenderbuffer(),We(b.__webglDepthbuffer[gt],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=b.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,Ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,Ct)}}else{const gt=N.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),We(b.__webglDepthbuffer,N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,Ct)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Oe(N,b,Q){const gt=s.get(N);b!==void 0&&$t(gt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Q!==void 0&&xe(N)}function ue(N){const b=N.texture,Q=s.get(N),gt=s.get(b);N.addEventListener("dispose",y);const yt=N.textures,Ct=N.isWebGLCubeRenderTarget===!0,Nt=yt.length>1;if(Nt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=b.version,h.memory.textures++),Ct){Q.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer[ut]=[];for(let ft=0;ft<b.mipmaps.length;ft++)Q.__webglFramebuffer[ut][ft]=o.createFramebuffer()}else Q.__webglFramebuffer[ut]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)Q.__webglFramebuffer[ut]=o.createFramebuffer()}else Q.__webglFramebuffer=o.createFramebuffer();if(Nt)for(let ut=0,ft=yt.length;ut<ft;ut++){const Ot=s.get(yt[ut]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&pe(N)===!1){Q.__webglMultisampledFramebuffer=o.createFramebuffer(),Q.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ut=0;ut<yt.length;ut++){const ft=yt[ut];Q.__webglColorRenderbuffer[ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Q.__webglColorRenderbuffer[ut]);const Ot=c.convert(ft.format,ft.colorSpace),Pt=c.convert(ft.type),Ut=U(ft.internalFormat,Ot,Pt,ft.normalized,ft.colorSpace,N.isXRRenderTarget===!0),wt=nn(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,Ut,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ut,o.RENDERBUFFER,Q.__webglColorRenderbuffer[ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=o.createRenderbuffer(),We(Q.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ct){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),Dt(o.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)$t(Q.__webglFramebuffer[ut][ft],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ft);else $t(Q.__webglFramebuffer[ut],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(b)&&A(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Nt){for(let ut=0,ft=yt.length;ut<ft;ut++){const Ot=yt[ut],Pt=s.get(Ot);let Ut=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ut,Pt.__webglTexture),Dt(Ut,Ot),$t(Q.__webglFramebuffer,N,Ot,o.COLOR_ATTACHMENT0+ut,Ut,0),x(Ot)&&A(Ut)}i.unbindTexture()}else{let ut=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ut=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ut,gt.__webglTexture),Dt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)$t(Q.__webglFramebuffer[ft],N,b,o.COLOR_ATTACHMENT0,ut,ft);else $t(Q.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,ut,0);x(b)&&A(ut),i.unbindTexture()}N.depthBuffer&&xe(N)}function cn(N){const b=N.textures;for(let Q=0,gt=b.length;Q<gt;Q++){const yt=b[Q];if(x(yt)){const Ct=D(N),Nt=s.get(yt).__webglTexture;i.bindTexture(Ct,Nt),A(Ct),i.unbindTexture()}}}const je=[],wn=[];function Y(N){if(N.samples>0){if(pe(N)===!1){const b=N.textures,Q=N.width,gt=N.height;let yt=o.COLOR_BUFFER_BIT;const Ct=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=s.get(N),ut=b.length>1;if(ut)for(let Ot=0;Ot<b.length;Ot++)i.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);const ft=N.texture.mipmaps;ft&&ft.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ot=0;Ot<b.length;Ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);const Pt=s.get(b[Ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Pt,0)}o.blitFramebuffer(0,0,Q,gt,0,0,Q,gt,yt,o.NEAREST),m===!0&&(je.length=0,wn.length=0,je.push(o.COLOR_ATTACHMENT0+Ot),N.depthBuffer&&N.resolveDepthBuffer===!1&&(je.push(Ct),wn.push(Ct),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,wn)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,je))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ut)for(let Ot=0;Ot<b.length;Ot++){i.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ot]);const Pt=s.get(b[Ot]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Nt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,Pt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&m){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function nn(N){return Math.min(l.maxSamples,N.samples)}function pe(N){const b=s.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function He(N){const b=h.render.frame;v.get(N)!==b&&(v.set(N,b),N.update())}function Rt(N,b){const Q=N.colorSpace,gt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==Zc&&Q!==fs&&(Ee.getTransfer(Q)===Ge?(gt!==Pi||yt!==hi)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",Q)),b}function Je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=B,this.resetTextureUnits=ot,this.getTextureUnits=ct,this.setTextureUnits=q,this.setTexture2D=rt,this.setTexture2DArray=pt,this.setTexture3D=Mt,this.setTextureCube=I,this.rebindTextures=Oe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=cn,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=pe,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function UA(o,t){function i(s,l=fs){let c;const h=Ee.getTransfer(l);if(s===hi)return o.UNSIGNED_BYTE;if(s===kd)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Xd)return o.UNSIGNED_SHORT_5_5_5_1;if(s===gv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===_v)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===pv)return o.BYTE;if(s===mv)return o.SHORT;if(s===tl)return o.UNSIGNED_SHORT;if(s===Vd)return o.INT;if(s===Ji)return o.UNSIGNED_INT;if(s===Yi)return o.FLOAT;if(s===Ra)return o.HALF_FLOAT;if(s===vv)return o.ALPHA;if(s===xv)return o.RGB;if(s===Pi)return o.RGBA;if(s===Ca)return o.DEPTH_COMPONENT;if(s===Xs)return o.DEPTH_STENCIL;if(s===Sv)return o.RED;if(s===Wd)return o.RED_INTEGER;if(s===qs)return o.RG;if(s===qd)return o.RG_INTEGER;if(s===Yd)return o.RGBA_INTEGER;if(s===Gc||s===Hc||s===Vc||s===kc)if(h===Ge)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Gc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Vc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Gc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===kc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ad||s===sd||s===rd||s===od)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===ad)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===rd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===od)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ld||s===cd||s===ud||s===fd||s===hd||s===Yc||s===dd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===ld||s===cd)return h===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===ud)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===fd)return c.COMPRESSED_R11_EAC;if(s===hd)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Yc)return c.COMPRESSED_RG11_EAC;if(s===dd)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===pd||s===md||s===gd||s===_d||s===vd||s===xd||s===Sd||s===Md||s===yd||s===Ed||s===bd||s===Td||s===Ad||s===Rd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===pd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===md)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_d)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Sd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Md)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===yd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ed)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Td)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ad)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cd||s===wd||s===Dd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Cd)return h===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Dd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ud||s===Ld||s===jc||s===Nd)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ud)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Ld)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===jc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Nd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===el?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const LA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class OA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Cv(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Bi({vertexShader:LA,fragmentShader:NA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Jt(new qr(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PA extends js{constructor(t,i){super();const s=this;let l=null,c=1,h=null,p="local-floor",m=1,d=null,v=null,M=null,g=null,E=null,T=null;const L=typeof XRWebGLBinding<"u",S=new OA,x={},A=i.getContextAttributes();let D=null,U=null;const F=[],O=[],P=new Ae;let y=null;const w=new bi;w.viewport=new ln;const V=new bi;V.viewport=new ln;const z=[w,V],W=new Wy;let ot=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let xt=F[st];return xt===void 0&&(xt=new Eh,F[st]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(st){let xt=F[st];return xt===void 0&&(xt=new Eh,F[st]=xt),xt.getGripSpace()},this.getHand=function(st){let xt=F[st];return xt===void 0&&(xt=new Eh,F[st]=xt),xt.getHandSpace()};function q(st){const xt=O.indexOf(st.inputSource);if(xt===-1)return;const Et=F[xt];Et!==void 0&&(Et.update(st.inputSource,st.frame,d||h),Et.dispatchEvent({type:st.type,data:st.inputSource}))}function B(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",B),l.removeEventListener("inputsourceschange",G);for(let st=0;st<F.length;st++){const xt=O[st];xt!==null&&(O[st]=null,F[st].disconnect(xt))}ot=null,ct=null,S.reset();for(const st in x)delete x[st];t.setRenderTarget(D),E=null,g=null,M=null,l=null,U=null,Dt.stop(),s.isPresenting=!1,t.setPixelRatio(y),t.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){c=st,s.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){p=st,s.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||h},this.setReferenceSpace=function(st){d=st},this.getBaseLayer=function(){return g!==null?g:E},this.getBinding=function(){return M===null&&L&&(M=new XRWebGLBinding(l,i)),M},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(st){if(l=st,l!==null){if(D=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",B),l.addEventListener("inputsourceschange",G),A.xrCompatible!==!0&&await i.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(P),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ht=null,ee=null;A.depth&&(ee=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Et=A.stencil?Xs:Ca,Ht=A.stencil?el:Ji);const $t={colorFormat:i.RGBA8,depthFormat:ee,scaleFactor:c};M=this.getBinding(),g=M.createProjectionLayer($t),l.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),U=new Ki(g.textureWidth,g.textureHeight,{format:Pi,type:hi,depthTexture:new Wr(g.textureWidth,g.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Et={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,Et),l.updateRenderState({baseLayer:E}),t.setPixelRatio(1),t.setSize(E.framebufferWidth,E.framebufferHeight,!1),U=new Ki(E.framebufferWidth,E.framebufferHeight,{format:Pi,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),d=null,h=await l.requestReferenceSpace(p),Dt.setContext(l),Dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function G(st){for(let xt=0;xt<st.removed.length;xt++){const Et=st.removed[xt],Ht=O.indexOf(Et);Ht>=0&&(O[Ht]=null,F[Ht].disconnect(Et))}for(let xt=0;xt<st.added.length;xt++){const Et=st.added[xt];let Ht=O.indexOf(Et);if(Ht===-1){for(let $t=0;$t<F.length;$t++)if($t>=O.length){O.push(Et),Ht=$t;break}else if(O[$t]===null){O[$t]=Et,Ht=$t;break}if(Ht===-1)break}const ee=F[Ht];ee&&ee.connect(Et)}}const rt=new K,pt=new K;function Mt(st,xt,Et){rt.setFromMatrixPosition(xt.matrixWorld),pt.setFromMatrixPosition(Et.matrixWorld);const Ht=rt.distanceTo(pt),ee=xt.projectionMatrix.elements,$t=Et.projectionMatrix.elements,We=ee[14]/(ee[10]-1),de=ee[14]/(ee[10]+1),xe=(ee[9]+1)/ee[5],Oe=(ee[9]-1)/ee[5],ue=(ee[8]-1)/ee[0],cn=($t[8]+1)/$t[0],je=We*ue,wn=We*cn,Y=Ht/(-ue+cn),nn=Y*-ue;if(xt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(nn),st.translateZ(Y),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),ee[10]===-1)st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const pe=We+Y,He=de+Y,Rt=je-nn,Je=wn+(Ht-nn),N=xe*de/He*pe,b=Oe*de/He*pe;st.projectionMatrix.makePerspective(Rt,Je,N,b,pe,He),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function I(st,xt){xt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(xt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(l===null)return;let xt=st.near,Et=st.far;S.texture!==null&&(S.depthNear>0&&(xt=S.depthNear),S.depthFar>0&&(Et=S.depthFar)),W.near=V.near=w.near=xt,W.far=V.far=w.far=Et,(ot!==W.near||ct!==W.far)&&(l.updateRenderState({depthNear:W.near,depthFar:W.far}),ot=W.near,ct=W.far),W.layers.mask=st.layers.mask|6,w.layers.mask=W.layers.mask&-5,V.layers.mask=W.layers.mask&-3;const Ht=st.parent,ee=W.cameras;I(W,Ht);for(let $t=0;$t<ee.length;$t++)I(ee[$t],Ht);ee.length===2?Mt(W,w,V):W.projectionMatrix.copy(w.projectionMatrix),J(st,W,Ht)};function J(st,xt,Et){Et===null?st.matrix.copy(xt.matrixWorld):(st.matrix.copy(Et.matrixWorld),st.matrix.invert(),st.matrix.multiply(xt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Bd*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(g===null&&E===null))return m},this.setFoveation=function(st){m=st,g!==null&&(g.fixedFoveation=st),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=st)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(W)},this.getCameraTexture=function(st){return x[st]};let vt=null;function At(st,xt){if(v=xt.getViewerPose(d||h),T=xt,v!==null){const Et=v.views;E!==null&&(t.setRenderTargetFramebuffer(U,E.framebuffer),t.setRenderTarget(U));let Ht=!1;Et.length!==W.cameras.length&&(W.cameras.length=0,Ht=!0);for(let de=0;de<Et.length;de++){const xe=Et[de];let Oe=null;if(E!==null)Oe=E.getViewport(xe);else{const cn=M.getViewSubImage(g,xe);Oe=cn.viewport,de===0&&(t.setRenderTargetTextures(U,cn.colorTexture,cn.depthStencilTexture),t.setRenderTarget(U))}let ue=z[de];ue===void 0&&(ue=new bi,ue.layers.enable(de),ue.viewport=new ln,z[de]=ue),ue.matrix.fromArray(xe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(xe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),de===0&&(W.matrix.copy(ue.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ht===!0&&W.cameras.push(ue)}const ee=l.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){M=s.getBinding();const de=M.getDepthInformation(Et[0]);de&&de.isValid&&de.texture&&S.init(de,l.renderState)}if(ee&&ee.includes("camera-access")&&L){t.state.unbindTexture(),M=s.getBinding();for(let de=0;de<Et.length;de++){const xe=Et[de].camera;if(xe){let Oe=x[xe];Oe||(Oe=new Cv,x[xe]=Oe);const ue=M.getCameraImage(xe);Oe.sourceTexture=ue}}}}for(let Et=0;Et<F.length;Et++){const Ht=O[Et],ee=F[Et];Ht!==null&&ee!==void 0&&ee.update(Ht,xt,d||h)}vt&&vt(st,xt),xt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:xt}),T=null}const Dt=new Uv;Dt.setAnimationLoop(At),this.setAnimationLoop=function(st){vt=st},this.dispose=function(){}}}const BA=new pn,zv=new oe;zv.set(-1,0,0,0,1,0,0,0,1);function IA(o,t){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function s(S,x){x.color.getRGB(S.fogColor.value,wv(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,A,D,U){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?c(S,x):x.isMeshLambertMaterial?(c(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(S,x),M(S,x)):x.isMeshPhongMaterial?(c(S,x),v(S,x),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(S,x),g(S,x),x.isMeshPhysicalMaterial&&E(S,x,U)):x.isMeshMatcapMaterial?(c(S,x),T(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),L(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&p(S,x)):x.isPointsMaterial?m(S,x,A,D):x.isSpriteMaterial?d(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===qn&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===qn&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const A=t.get(x),D=A.envMap,U=A.envMapRotation;D&&(S.envMap.value=D,S.envMapRotation.value.setFromMatrix4(BA.makeRotationFromEuler(U)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(zv),S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function p(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function m(S,x,A,D){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*A,S.scale.value=D*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function M(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function g(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function E(S,x,A){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===qn&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,x){x.matcap&&(S.matcap.value=x.matcap)}function L(S,x){const A=t.get(x).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function zA(o,t,i,s){let l={},c={},h=[];const p=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(A,D){const U=D.program;s.uniformBlockBinding(A,U)}function d(A,D){let U=l[A.id];U===void 0&&(T(A),U=v(A),l[A.id]=U,A.addEventListener("dispose",S));const F=D.program;s.updateUBOMapping(A,F);const O=t.render.frame;c[A.id]!==O&&(g(A),c[A.id]=O)}function v(A){const D=M();A.__bindingPointIndex=D;const U=o.createBuffer(),F=A.__size,O=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,F,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,D,U),U}function M(){for(let A=0;A<p;A++)if(h.indexOf(A)===-1)return h.push(A),A;return Re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const D=l[A.id],U=A.uniforms,F=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,D);for(let O=0,P=U.length;O<P;O++){const y=Array.isArray(U[O])?U[O]:[U[O]];for(let w=0,V=y.length;w<V;w++){const z=y[w];if(E(z,O,w,F)===!0){const W=z.__offset,ot=Array.isArray(z.value)?z.value:[z.value];let ct=0;for(let q=0;q<ot.length;q++){const B=ot[q],G=L(B);typeof B=="number"||typeof B=="boolean"?(z.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,W+ct,z.__data)):B.isMatrix3?(z.__data[0]=B.elements[0],z.__data[1]=B.elements[1],z.__data[2]=B.elements[2],z.__data[3]=0,z.__data[4]=B.elements[3],z.__data[5]=B.elements[4],z.__data[6]=B.elements[5],z.__data[7]=0,z.__data[8]=B.elements[6],z.__data[9]=B.elements[7],z.__data[10]=B.elements[8],z.__data[11]=0):ArrayBuffer.isView(B)?z.__data.set(new B.constructor(B.buffer,B.byteOffset,z.__data.length)):(B.toArray(z.__data,ct),ct+=G.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(A,D,U,F){const O=A.value,P=D+"_"+U;if(F[P]===void 0)return typeof O=="number"||typeof O=="boolean"?F[P]=O:ArrayBuffer.isView(O)?F[P]=O.slice():F[P]=O.clone(),!0;{const y=F[P];if(typeof O=="number"||typeof O=="boolean"){if(y!==O)return F[P]=O,!0}else{if(ArrayBuffer.isView(O))return!0;if(y.equals(O)===!1)return y.copy(O),!0}}return!1}function T(A){const D=A.uniforms;let U=0;const F=16;for(let P=0,y=D.length;P<y;P++){const w=Array.isArray(D[P])?D[P]:[D[P]];for(let V=0,z=w.length;V<z;V++){const W=w[V],ot=Array.isArray(W.value)?W.value:[W.value];for(let ct=0,q=ot.length;ct<q;ct++){const B=ot[ct],G=L(B),rt=U%F,pt=rt%G.boundary,Mt=rt+pt;U+=pt,Mt!==0&&F-Mt<G.storage&&(U+=F-Mt),W.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=U,U+=G.storage}}}const O=U%F;return O>0&&(U+=F-O),A.__size=U,A.__cache={},this}function L(A){const D={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(D.boundary=4,D.storage=4):A.isVector2?(D.boundary=8,D.storage=8):A.isVector3||A.isColor?(D.boundary=16,D.storage=12):A.isVector4?(D.boundary=16,D.storage=16):A.isMatrix3?(D.boundary=48,D.storage=48):A.isMatrix4?(D.boundary=64,D.storage=64):A.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(D.boundary=16,D.storage=A.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",A),D}function S(A){const D=A.target;D.removeEventListener("dispose",S);const U=h.indexOf(D.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[D.id]),delete l[D.id],delete c[D.id]}function x(){for(const A in l)o.deleteBuffer(l[A]);h=[],l={},c={}}return{bind:m,update:d,dispose:x}}const FA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function GA(){return ki===null&&(ki=new Ry(FA,16,16,qs,Ra),ki.name="DFG_LUT",ki.minFilter=Vn,ki.magFilter=Vn,ki.wrapS=Ea,ki.wrapT=Ea,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class HA{constructor(t={}){const{canvas:i=iy(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:d=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:g=!1,outputBufferType:E=hi}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const L=E,S=new Set([Yd,qd,Wd]),x=new Set([hi,Ji,tl,el,kd,Xd]),A=new Uint32Array(4),D=new Int32Array(4),U=new K;let F=null,O=null;const P=[],y=[];let w=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const V=this;let z=!1,W=null;this._outputColorSpace=Ei;let ot=0,ct=0,q=null,B=-1,G=null;const rt=new ln,pt=new ln;let Mt=null;const I=new Te(0);let J=0,vt=i.width,At=i.height,Dt=1,st=null,xt=null;const Et=new ln(0,0,vt,At),Ht=new ln(0,0,vt,At);let ee=!1;const $t=new $d;let We=!1,de=!1;const xe=new pn,Oe=new K,ue=new ln,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function wn(){return q===null?Dt:1}let Y=s;function nn(R,j){return i.getContext(R,j)}try{const R={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:d,powerPreference:v,failIfMajorPerformanceCaveat:M};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Gd}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",Yt,!1),i.addEventListener("webglcontextcreationerror",ne,!1),Y===null){const j="webgl2";if(Y=nn(j,R),Y===null)throw nn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Re("WebGLRenderer: "+R.message),R}let pe,He,Rt,Je,N,b,Q,gt,yt,Ct,Nt,ut,ft,Ot,Pt,Ut,wt,ae,se,me,k,Tt,dt;function zt(){pe=new G1(Y),pe.init(),k=new UA(Y,pe),He=new L1(Y,pe,t,k),Rt=new wA(Y,pe),He.reversedDepthBuffer&&g&&Rt.buffers.depth.setReversed(!0),Je=new k1(Y),N=new mA,b=new DA(Y,pe,Rt,N,He,k,Je),Q=new F1(V),gt=new Yy(Y),Tt=new D1(Y,gt),yt=new H1(Y,gt,Je,Tt),Ct=new W1(Y,yt,gt,Tt,Je),ae=new X1(Y,He,b),Pt=new N1(N),Nt=new pA(V,Q,pe,He,Tt,Pt),ut=new IA(V,N),ft=new _A,Ot=new EA(pe),wt=new w1(V,Q,Rt,Ct,T,m),Ut=new CA(V,Ct,He),dt=new zA(Y,Je,He,Rt),se=new U1(Y,pe,Je),me=new V1(Y,pe,Je),Je.programs=Nt.programs,V.capabilities=He,V.extensions=pe,V.properties=N,V.renderLists=ft,V.shadowMap=Ut,V.state=Rt,V.info=Je}zt(),L!==hi&&(w=new Y1(L,i.width,i.height,l,c));const Lt=new PA(V,Y);this.xr=Lt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const R=pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(R){R!==void 0&&(Dt=R,this.setSize(vt,At,!1))},this.getSize=function(R){return R.set(vt,At)},this.setSize=function(R,j,it=!0){if(Lt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=R,At=j,i.width=Math.floor(R*Dt),i.height=Math.floor(j*Dt),it===!0&&(i.style.width=R+"px",i.style.height=j+"px"),w!==null&&w.setSize(i.width,i.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(vt*Dt,At*Dt).floor()},this.setDrawingBufferSize=function(R,j,it){vt=R,At=j,Dt=it,i.width=Math.floor(R*it),i.height=Math.floor(j*it),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(L===hi){Re("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){ie("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(rt)},this.getViewport=function(R){return R.copy(Et)},this.setViewport=function(R,j,it,et){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,j,it,et),Rt.viewport(rt.copy(Et).multiplyScalar(Dt).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,j,it,et){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,j,it,et),Rt.scissor(pt.copy(Ht).multiplyScalar(Dt).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){Rt.setScissorTest(ee=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){xt=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,it=!0){let et=0;if(R){let nt=!1;if(q!==null){const It=q.texture.format;nt=S.has(It)}if(nt){const It=q.texture.type,kt=x.has(It),Bt=wt.getClearColor(),Wt=wt.getClearAlpha(),Xt=Bt.r,Kt=Bt.g,le=Bt.b;kt?(A[0]=Xt,A[1]=Kt,A[2]=le,A[3]=Wt,Y.clearBufferuiv(Y.COLOR,0,A)):(D[0]=Xt,D[1]=Kt,D[2]=le,D[3]=Wt,Y.clearBufferiv(Y.COLOR,0,D))}else et|=Y.COLOR_BUFFER_BIT}j&&(et|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(et|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Y.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),W=R},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",Yt,!1),i.removeEventListener("webglcontextcreationerror",ne,!1),wt.dispose(),ft.dispose(),Ot.dispose(),N.dispose(),Q.dispose(),Ct.dispose(),Tt.dispose(),dt.dispose(),Nt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Qr),Lt.removeEventListener("sessionend",Jr),In.stop()};function St(R){R.preventDefault(),l_("WebGLRenderer: Context Lost."),z=!0}function Yt(){l_("WebGLRenderer: Context Restored."),z=!1;const R=Je.autoReset,j=Ut.enabled,it=Ut.autoUpdate,et=Ut.needsUpdate,nt=Ut.type;zt(),Je.autoReset=R,Ut.enabled=j,Ut.autoUpdate=it,Ut.needsUpdate=et,Ut.type=nt}function ne(R){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function an(R){const j=R.target;j.removeEventListener("dispose",an),Ue(j)}function Ue(R){di(R),N.remove(R)}function di(R){const j=N.get(R).programs;j!==void 0&&(j.forEach(function(it){Nt.releaseProgram(it)}),R.isShaderMaterial&&Nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,it,et,nt,It){j===null&&(j=cn);const kt=nt.isMesh&&nt.matrixWorld.determinant()<0,Bt=Ua(R,j,it,et,nt);Rt.setMaterial(et,kt);let Wt=it.index,Xt=1;if(et.wireframe===!0){if(Wt=yt.getWireframeAttribute(it),Wt===void 0)return;Xt=2}const Kt=it.drawRange,le=it.attributes.position;let Zt=Kt.start*Xt,Ce=(Kt.start+Kt.count)*Xt;It!==null&&(Zt=Math.max(Zt,It.start*Xt),Ce=Math.min(Ce,(It.start+It.count)*Xt)),Wt!==null?(Zt=Math.max(Zt,0),Ce=Math.min(Ce,Wt.count)):le!=null&&(Zt=Math.max(Zt,0),Ce=Math.min(Ce,le.count));const $e=Ce-Zt;if($e<0||$e===1/0)return;Tt.setup(nt,et,Bt,it,Wt);let qe,Pe=se;if(Wt!==null&&(qe=gt.get(Wt),Pe=me,Pe.setIndex(qe)),nt.isMesh)et.wireframe===!0?(Rt.setLineWidth(et.wireframeLinewidth*wn()),Pe.setMode(Y.LINES)):Pe.setMode(Y.TRIANGLES);else if(nt.isLine){let Be=et.linewidth;Be===void 0&&(Be=1),Rt.setLineWidth(Be*wn()),nt.isLineSegments?Pe.setMode(Y.LINES):nt.isLineLoop?Pe.setMode(Y.LINE_LOOP):Pe.setMode(Y.LINE_STRIP)}else nt.isPoints?Pe.setMode(Y.POINTS):nt.isSprite&&Pe.setMode(Y.TRIANGLES);if(nt.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Pe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Be=nt._multiDrawStarts,Vt=nt._multiDrawCounts,zn=nt._multiDrawCount,ge=Wt?gt.get(Wt).bytesPerElement:1,yn=N.get(et).currentProgram.getUniforms();for(let ei=0;ei<zn;ei++)yn.setValue(Y,"_gl_DrawID",ei),Pe.render(Be[ei]/ge,Vt[ei])}else if(nt.isInstancedMesh)Pe.renderInstances(Zt,$e,nt.count);else if(it.isInstancedBufferGeometry){const Be=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Vt=Math.min(it.instanceCount,Be);Pe.renderInstances(Zt,$e,Vt)}else Pe.render(Zt,$e)};function ti(R,j,it){R.transparent===!0&&R.side===ya&&R.forceSinglePass===!1?(R.side=qn,R.needsUpdate=!0,Zs(R,j,it),R.side=ds,R.needsUpdate=!0,Zs(R,j,it),R.side=ya):Zs(R,j,it)}this.compile=function(R,j,it=null){it===null&&(it=R),O=Ot.get(it),O.init(j),y.push(O),it.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(O.pushLight(nt),nt.castShadow&&O.pushShadow(nt))}),R!==it&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(O.pushLight(nt),nt.castShadow&&O.pushShadow(nt))}),O.setupLights();const et=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const It=nt.material;if(It)if(Array.isArray(It))for(let kt=0;kt<It.length;kt++){const Bt=It[kt];ti(Bt,it,nt),et.add(Bt)}else ti(It,it,nt),et.add(It)}),O=y.pop(),et},this.compileAsync=function(R,j,it=null){const et=this.compile(R,j,it);return new Promise(nt=>{function It(){if(et.forEach(function(kt){N.get(kt).currentProgram.isReady()&&et.delete(kt)}),et.size===0){nt(R);return}setTimeout(It,10)}pe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ms=null;function Kr(R){ms&&ms(R)}function Qr(){In.stop()}function Jr(){In.start()}const In=new Uv;In.setAnimationLoop(Kr),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(R){ms=R,Lt.setAnimationLoop(R),R===null?In.stop():In.start()},Lt.addEventListener("sessionstart",Qr),Lt.addEventListener("sessionend",Jr),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;W!==null&&W.renderStart(R,j);const it=Lt.enabled===!0&&Lt.isPresenting===!0,et=w!==null&&(q===null||it)&&w.begin(V,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(j),j=Lt.getCamera()),R.isScene===!0&&R.onBeforeRender(V,R,j,q),O=Ot.get(R,y.length),O.init(j),O.state.textureUnits=b.getTextureUnits(),y.push(O),xe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$t.setFromProjectionMatrix(xe,ji,j.reversedDepth),de=this.localClippingEnabled,We=Pt.init(this.clippingPlanes,de),F=ft.get(R,P.length),F.init(),P.push(F),Lt.enabled===!0&&Lt.isPresenting===!0){const kt=V.xr.getDepthSensingMesh();kt!==null&&un(kt,j,-1/0,V.sortObjects)}un(R,j,0,V.sortObjects),F.finish(),V.sortObjects===!0&&F.sort(st,xt),je=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,je&&wt.addToRenderList(F,R),this.info.render.frame++,We===!0&&Pt.beginShadows();const nt=O.state.shadowsArray;if(Ut.render(nt,R,j),We===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(et&&w.hasRenderPass())===!1){const kt=F.opaque,Bt=F.transmissive;if(O.setupLights(),j.isArrayCamera){const Wt=j.cameras;if(Bt.length>0)for(let Xt=0,Kt=Wt.length;Xt<Kt;Xt++){const le=Wt[Xt];$i(kt,Bt,R,le)}je&&wt.render(R);for(let Xt=0,Kt=Wt.length;Xt<Kt;Xt++){const le=Wt[Xt];Dn(F,R,le,le.viewport)}}else Bt.length>0&&$i(kt,Bt,R,j),je&&wt.render(R),Dn(F,R,j)}q!==null&&ct===0&&(b.updateMultisampleRenderTarget(q),b.updateRenderTargetMipmap(q)),et&&w.end(V),R.isScene===!0&&R.onAfterRender(V,R,j),Tt.resetDefaultState(),B=-1,G=null,y.pop(),y.length>0?(O=y[y.length-1],b.setTextureUnits(O.state.textureUnits),We===!0&&Pt.setGlobalState(V.clippingPlanes,O.state.camera)):O=null,P.pop(),P.length>0?F=P[P.length-1]:F=null,W!==null&&W.renderEnd()};function un(R,j,it,et){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLightProbeGrid)O.pushLightProbeGrid(R);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$t.intersectsSprite(R)){et&&ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xe);const kt=Ct.update(R),Bt=R.material;Bt.visible&&F.push(R,kt,Bt,it,ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$t.intersectsObject(R))){const kt=Ct.update(R),Bt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ue.copy(R.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ue.copy(kt.boundingSphere.center)),ue.applyMatrix4(R.matrixWorld).applyMatrix4(xe)),Array.isArray(Bt)){const Wt=kt.groups;for(let Xt=0,Kt=Wt.length;Xt<Kt;Xt++){const le=Wt[Xt],Zt=Bt[le.materialIndex];Zt&&Zt.visible&&F.push(R,kt,Zt,it,ue.z,le)}}else Bt.visible&&F.push(R,kt,Bt,it,ue.z,null)}}const It=R.children;for(let kt=0,Bt=It.length;kt<Bt;kt++)un(It[kt],j,it,et)}function Dn(R,j,it,et){const{opaque:nt,transmissive:It,transparent:kt}=R;O.setupLightsView(it),We===!0&&Pt.setGlobalState(V.clippingPlanes,it),et&&Rt.viewport(rt.copy(et)),nt.length>0&&wa(nt,j,it),It.length>0&&wa(It,j,it),kt.length>0&&wa(kt,j,it),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function $i(R,j,it,et){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[et.id]===void 0){const Zt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[et.id]=new Ki(1,1,{generateMipmaps:!0,type:Zt?Ra:hi,minFilter:ks,samples:Math.max(4,He.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}const It=O.state.transmissionRenderTarget[et.id],kt=et.viewport||rt;It.setSize(kt.z*V.transmissionResolutionScale,kt.w*V.transmissionResolutionScale);const Bt=V.getRenderTarget(),Wt=V.getActiveCubeFace(),Xt=V.getActiveMipmapLevel();V.setRenderTarget(It),V.getClearColor(I),J=V.getClearAlpha(),J<1&&V.setClearColor(16777215,.5),V.clear(),je&&wt.render(it);const Kt=V.toneMapping;V.toneMapping=Zi;const le=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),O.setupLightsView(et),We===!0&&Pt.setGlobalState(V.clippingPlanes,et),wa(R,it,et),b.updateMultisampleRenderTarget(It),b.updateRenderTargetMipmap(It),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ce=0,$e=j.length;Ce<$e;Ce++){const qe=j[Ce],{object:Pe,geometry:Be,material:Vt,group:zn}=qe;if(Vt.side===ya&&Pe.layers.test(et.layers)){const ge=Vt.side;Vt.side=qn,Vt.needsUpdate=!0,sl(Pe,it,et,Be,Vt,zn),Vt.side=ge,Vt.needsUpdate=!0,Zt=!0}}Zt===!0&&(b.updateMultisampleRenderTarget(It),b.updateRenderTargetMipmap(It))}V.setRenderTarget(Bt,Wt,Xt),V.setClearColor(I,J),le!==void 0&&(et.viewport=le),V.toneMapping=Kt}function wa(R,j,it){const et=j.isScene===!0?j.overrideMaterial:null;for(let nt=0,It=R.length;nt<It;nt++){const kt=R[nt],{object:Bt,geometry:Wt,group:Xt}=kt;let Kt=kt.material;Kt.allowOverride===!0&&et!==null&&(Kt=et),Bt.layers.test(it.layers)&&sl(Bt,j,it,Wt,Kt,Xt)}}function sl(R,j,it,et,nt,It){R.onBeforeRender(V,j,it,et,nt,It),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(V,j,it,et,R,It),nt.transparent===!0&&nt.side===ya&&nt.forceSinglePass===!1?(nt.side=qn,nt.needsUpdate=!0,V.renderBufferDirect(it,j,et,nt,R,It),nt.side=ds,nt.needsUpdate=!0,V.renderBufferDirect(it,j,et,nt,R,It),nt.side=ya):V.renderBufferDirect(it,j,et,nt,R,It),R.onAfterRender(V,j,it,et,nt,It)}function Zs(R,j,it){j.isScene!==!0&&(j=cn);const et=N.get(R),nt=O.state.lights,It=O.state.shadowsArray,kt=nt.state.version,Bt=Nt.getParameters(R,nt.state,It,j,it,O.state.lightProbeGridArray),Wt=Nt.getProgramCacheKey(Bt);let Xt=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,et.fog=j.fog;const Kt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=Q.get(R.envMap||et.environment,Kt),et.envMapRotation=et.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",an),Xt=new Map,et.programs=Xt);let le=Xt.get(Wt);if(le!==void 0){if(et.currentProgram===le&&et.lightsStateVersion===kt)return Da(R,Bt),le}else Bt.uniforms=Nt.getUniforms(R),W!==null&&R.isNodeMaterial&&W.build(R,it,Bt),R.onBeforeCompile(Bt,V),le=Nt.acquireProgram(Bt,Wt),Xt.set(Wt,le),et.uniforms=Bt.uniforms;const Zt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Pt.uniform),Da(R,Bt),et.needsLights=gs(R),et.lightsStateVersion=kt,et.needsLights&&(Zt.ambientLightColor.value=nt.state.ambient,Zt.lightProbe.value=nt.state.probe,Zt.directionalLights.value=nt.state.directional,Zt.directionalLightShadows.value=nt.state.directionalShadow,Zt.spotLights.value=nt.state.spot,Zt.spotLightShadows.value=nt.state.spotShadow,Zt.rectAreaLights.value=nt.state.rectArea,Zt.ltc_1.value=nt.state.rectAreaLTC1,Zt.ltc_2.value=nt.state.rectAreaLTC2,Zt.pointLights.value=nt.state.point,Zt.pointLightShadows.value=nt.state.pointShadow,Zt.hemisphereLights.value=nt.state.hemi,Zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=nt.state.spotLightMatrix,Zt.spotLightMap.value=nt.state.spotLightMap,Zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.lightProbeGrid=O.state.lightProbeGridArray.length>0,et.currentProgram=le,et.uniformsList=null,le}function $r(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Xc.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Da(R,j){const it=N.get(R);it.outputColorSpace=j.outputColorSpace,it.batching=j.batching,it.batchingColor=j.batchingColor,it.instancing=j.instancing,it.instancingColor=j.instancingColor,it.instancingMorph=j.instancingMorph,it.skinning=j.skinning,it.morphTargets=j.morphTargets,it.morphNormals=j.morphNormals,it.morphColors=j.morphColors,it.morphTargetsCount=j.morphTargetsCount,it.numClippingPlanes=j.numClippingPlanes,it.numIntersection=j.numClipIntersection,it.vertexAlphas=j.vertexAlphas,it.vertexTangents=j.vertexTangents,it.toneMapping=j.toneMapping}function to(R,j){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;U.setFromMatrixPosition(j.matrixWorld);for(let it=0,et=R.length;it<et;it++){const nt=R[it];if(nt.texture!==null&&nt.boundingBox.containsPoint(U))return nt}return null}function Ua(R,j,it,et,nt){j.isScene!==!0&&(j=cn),b.resetTextureUnits();const It=j.fog,kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?j.environment:null,Bt=q===null?V.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ee.workingColorSpace,Wt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Xt=Q.get(et.envMap||kt,Wt),Kt=et.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!it.morphAttributes.position,Ce=!!it.morphAttributes.normal,$e=!!it.morphAttributes.color;let qe=Zi;et.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(qe=V.toneMapping);const Pe=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Be=Pe!==void 0?Pe.length:0,Vt=N.get(et),zn=O.state.lights;if(We===!0&&(de===!0||R!==G)){const Ne=R===G&&et.id===B;Pt.setState(et,R,Ne)}let ge=!1;et.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==zn.state.version||Vt.outputColorSpace!==Bt||nt.isBatchedMesh&&Vt.batching===!1||!nt.isBatchedMesh&&Vt.batching===!0||nt.isBatchedMesh&&Vt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Vt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Vt.instancing===!1||!nt.isInstancedMesh&&Vt.instancing===!0||nt.isSkinnedMesh&&Vt.skinning===!1||!nt.isSkinnedMesh&&Vt.skinning===!0||nt.isInstancedMesh&&Vt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Vt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Vt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Vt.instancingMorph===!1&&nt.morphTexture!==null||Vt.envMap!==Xt||et.fog===!0&&Vt.fog!==It||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Pt.numPlanes||Vt.numIntersection!==Pt.numIntersection)||Vt.vertexAlphas!==Kt||Vt.vertexTangents!==le||Vt.morphTargets!==Zt||Vt.morphNormals!==Ce||Vt.morphColors!==$e||Vt.toneMapping!==qe||Vt.morphTargetsCount!==Be||!!Vt.lightProbeGrid!=O.state.lightProbeGridArray.length>0)&&(ge=!0):(ge=!0,Vt.__version=et.version);let yn=Vt.currentProgram;ge===!0&&(yn=Zs(et,j,nt),W&&et.isNodeMaterial&&W.onUpdateProgram(et,yn,Vt));let ei=!1,Ai=!1,ni=!1;const Ie=yn.getUniforms(),tn=Vt.uniforms;if(Rt.useProgram(yn.program)&&(ei=!0,Ai=!0,ni=!0),et.id!==B&&(B=et.id,Ai=!0),Vt.needsLights){const Ne=to(O.state.lightProbeGridArray,nt);Vt.lightProbeGrid!==Ne&&(Vt.lightProbeGrid=Ne,Ai=!0)}if(ei||G!==R){Rt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ie.setValue(Y,"projectionMatrix",R.projectionMatrix),Ie.setValue(Y,"viewMatrix",R.matrixWorldInverse);const Ii=Ie.map.cameraPosition;Ii!==void 0&&Ii.setValue(Y,Oe.setFromMatrixPosition(R.matrixWorld)),He.logarithmicDepthBuffer&&Ie.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ie.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),G!==R&&(G=R,Ai=!0,ni=!0)}if(Vt.needsLights&&(zn.state.directionalShadowMap.length>0&&Ie.setValue(Y,"directionalShadowMap",zn.state.directionalShadowMap,b),zn.state.spotShadowMap.length>0&&Ie.setValue(Y,"spotShadowMap",zn.state.spotShadowMap,b),zn.state.pointShadowMap.length>0&&Ie.setValue(Y,"pointShadowMap",zn.state.pointShadowMap,b)),nt.isSkinnedMesh){Ie.setOptional(Y,nt,"bindMatrix"),Ie.setOptional(Y,nt,"bindMatrixInverse");const Ne=nt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Ie.setValue(Y,"boneTexture",Ne.boneTexture,b))}nt.isBatchedMesh&&(Ie.setOptional(Y,nt,"batchingTexture"),Ie.setValue(Y,"batchingTexture",nt._matricesTexture,b),Ie.setOptional(Y,nt,"batchingIdTexture"),Ie.setValue(Y,"batchingIdTexture",nt._indirectTexture,b),Ie.setOptional(Y,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ie.setValue(Y,"batchingColorTexture",nt._colorsTexture,b));const Ri=it.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&ae.update(nt,it,yn),(Ai||Vt.receiveShadow!==nt.receiveShadow)&&(Vt.receiveShadow=nt.receiveShadow,Ie.setValue(Y,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&j.environment!==null&&(tn.envMapIntensity.value=j.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=GA()),Ai){if(Ie.setValue(Y,"toneMappingExposure",V.toneMappingExposure),Vt.needsLights&&La(tn,ni),It&&et.fog===!0&&ut.refreshFogUniforms(tn,It),ut.refreshMaterialUniforms(tn,et,Dt,At,O.state.transmissionRenderTarget[R.id]),Vt.needsLights&&Vt.lightProbeGrid){const Ne=Vt.lightProbeGrid;tn.probesSH.value=Ne.texture,tn.probesMin.value.copy(Ne.boundingBox.min),tn.probesMax.value.copy(Ne.boundingBox.max),tn.probesResolution.value.copy(Ne.resolution)}Xc.upload(Y,$r(Vt),tn,b)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Xc.upload(Y,$r(Vt),tn,b),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ie.setValue(Y,"center",nt.center),Ie.setValue(Y,"modelViewMatrix",nt.modelViewMatrix),Ie.setValue(Y,"normalMatrix",nt.normalMatrix),Ie.setValue(Y,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){const Ne=et.uniformsGroups;for(let Ii=0,Oa=Ne.length;Ii<Oa;Ii++){const _s=Ne[Ii];dt.update(_s,yn),dt.bind(_s,yn)}}return yn}function La(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function gs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return ct},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,j,it){const et=N.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),N.get(R.texture).__webglTexture=j,N.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:it,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const it=N.get(R);it.__webglFramebuffer=j,it.__useDefaultFramebuffer=j===void 0};const Na=Y.createFramebuffer();this.setRenderTarget=function(R,j=0,it=0){q=R,ot=j,ct=it;let et=null,nt=!1,It=!1;if(R){const Bt=N.get(R);if(Bt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(Y.FRAMEBUFFER,Bt.__webglFramebuffer),rt.copy(R.viewport),pt.copy(R.scissor),Mt=R.scissorTest,Rt.viewport(rt),Rt.scissor(pt),Rt.setScissorTest(Mt),B=-1;return}else if(Bt.__webglFramebuffer===void 0)b.setupRenderTarget(R);else if(Bt.__hasExternalTextures)b.rebindTextures(R,N.get(R.texture).__webglTexture,N.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Kt=R.depthTexture;if(Bt.__boundDepthTexture!==Kt){if(Kt!==null&&N.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(It=!0);const Xt=N.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[j])?et=Xt[j][it]:et=Xt[j],nt=!0):R.samples>0&&b.useMultisampledRTT(R)===!1?et=N.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?et=Xt[it]:et=Xt,rt.copy(R.viewport),pt.copy(R.scissor),Mt=R.scissorTest}else rt.copy(Et).multiplyScalar(Dt).floor(),pt.copy(Ht).multiplyScalar(Dt).floor(),Mt=ee;if(it!==0&&(et=Na),Rt.bindFramebuffer(Y.FRAMEBUFFER,et)&&Rt.drawBuffers(R,et),Rt.viewport(rt),Rt.scissor(pt),Rt.setScissorTest(Mt),nt){const Bt=N.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+j,Bt.__webglTexture,it)}else if(It){const Bt=j;for(let Wt=0;Wt<R.textures.length;Wt++){const Xt=N.get(R.textures[Wt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,it,Bt)}}else if(R!==null&&it!==0){const Bt=N.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Bt.__webglTexture,it)}B=-1},this.readRenderTargetPixels=function(R,j,it,et,nt,It,kt,Bt=0){if(!(R&&R.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=N.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt){Rt.bindFramebuffer(Y.FRAMEBUFFER,Wt);try{const Xt=R.textures[Bt],Kt=Xt.format,le=Xt.type;if(R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt),!He.textureFormatReadable(Kt)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(le)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-et&&it>=0&&it<=R.height-nt&&Y.readPixels(j,it,et,nt,k.convert(Kt),k.convert(le),It)}finally{const Xt=q!==null?N.get(q).__webglFramebuffer:null;Rt.bindFramebuffer(Y.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,j,it,et,nt,It,kt,Bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=N.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt)if(j>=0&&j<=R.width-et&&it>=0&&it<=R.height-nt){Rt.bindFramebuffer(Y.FRAMEBUFFER,Wt);const Xt=R.textures[Bt],Kt=Xt.format,le=Xt.type;if(R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt),!He.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Zt),Y.bufferData(Y.PIXEL_PACK_BUFFER,It.byteLength,Y.STREAM_READ),Y.readPixels(j,it,et,nt,k.convert(Kt),k.convert(le),0);const Ce=q!==null?N.get(q).__webglFramebuffer:null;Rt.bindFramebuffer(Y.FRAMEBUFFER,Ce);const $e=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await ay(Y,$e,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Zt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,It),Y.deleteBuffer(Zt),Y.deleteSync($e),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,it=0){const et=Math.pow(2,-it),nt=Math.floor(R.image.width*et),It=Math.floor(R.image.height*et),kt=j!==null?j.x:0,Bt=j!==null?j.y:0;b.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,it,0,0,kt,Bt,nt,It),Rt.unbindTexture()};const mn=Y.createFramebuffer(),rl=Y.createFramebuffer();this.copyTextureToTexture=function(R,j,it=null,et=null,nt=0,It=0){let kt,Bt,Wt,Xt,Kt,le,Zt,Ce,$e;const qe=R.isCompressedTexture?R.mipmaps[It]:R.image;if(it!==null)kt=it.max.x-it.min.x,Bt=it.max.y-it.min.y,Wt=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,Kt=it.min.y,le=it.isBox3?it.min.z:0;else{const tn=Math.pow(2,-nt);kt=Math.floor(qe.width*tn),Bt=Math.floor(qe.height*tn),R.isDataArrayTexture?Wt=qe.depth:R.isData3DTexture?Wt=Math.floor(qe.depth*tn):Wt=1,Xt=0,Kt=0,le=0}et!==null?(Zt=et.x,Ce=et.y,$e=et.z):(Zt=0,Ce=0,$e=0);const Pe=k.convert(j.format),Be=k.convert(j.type);let Vt;j.isData3DTexture?(b.setTexture3D(j,0),Vt=Y.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(b.setTexture2DArray(j,0),Vt=Y.TEXTURE_2D_ARRAY):(b.setTexture2D(j,0),Vt=Y.TEXTURE_2D),Rt.activeTexture(Y.TEXTURE0),Rt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,j.flipY),Rt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Rt.pixelStorei(Y.UNPACK_ALIGNMENT,j.unpackAlignment);const zn=Rt.getParameter(Y.UNPACK_ROW_LENGTH),ge=Rt.getParameter(Y.UNPACK_IMAGE_HEIGHT),yn=Rt.getParameter(Y.UNPACK_SKIP_PIXELS),ei=Rt.getParameter(Y.UNPACK_SKIP_ROWS),Ai=Rt.getParameter(Y.UNPACK_SKIP_IMAGES);Rt.pixelStorei(Y.UNPACK_ROW_LENGTH,qe.width),Rt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,qe.height),Rt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Xt),Rt.pixelStorei(Y.UNPACK_SKIP_ROWS,Kt),Rt.pixelStorei(Y.UNPACK_SKIP_IMAGES,le);const ni=R.isDataArrayTexture||R.isData3DTexture,Ie=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const tn=N.get(R),Ri=N.get(j),Ne=N.get(tn.__renderTarget),Ii=N.get(Ri.__renderTarget);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,Ne.__webglFramebuffer),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Oa=0;Oa<Wt;Oa++)ni&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,N.get(R).__webglTexture,nt,le+Oa),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,N.get(j).__webglTexture,It,$e+Oa)),Y.blitFramebuffer(Xt,Kt,kt,Bt,Zt,Ce,kt,Bt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||N.has(R)){const tn=N.get(R),Ri=N.get(j);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,mn),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,rl);for(let Ne=0;Ne<Wt;Ne++)ni?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tn.__webglTexture,nt,le+Ne):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,tn.__webglTexture,nt),Ie?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ri.__webglTexture,It,$e+Ne):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ri.__webglTexture,It),nt!==0?Y.blitFramebuffer(Xt,Kt,kt,Bt,Zt,Ce,kt,Bt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ie?Y.copyTexSubImage3D(Vt,It,Zt,Ce,$e+Ne,Xt,Kt,kt,Bt):Y.copyTexSubImage2D(Vt,It,Zt,Ce,Xt,Kt,kt,Bt);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ie?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Vt,It,Zt,Ce,$e,kt,Bt,Wt,Pe,Be,qe.data):j.isCompressedArrayTexture?Y.compressedTexSubImage3D(Vt,It,Zt,Ce,$e,kt,Bt,Wt,Pe,qe.data):Y.texSubImage3D(Vt,It,Zt,Ce,$e,kt,Bt,Wt,Pe,Be,qe):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,It,Zt,Ce,kt,Bt,Pe,Be,qe.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,It,Zt,Ce,qe.width,qe.height,Pe,qe.data):Y.texSubImage2D(Y.TEXTURE_2D,It,Zt,Ce,kt,Bt,Pe,Be,qe);Rt.pixelStorei(Y.UNPACK_ROW_LENGTH,zn),Rt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ge),Rt.pixelStorei(Y.UNPACK_SKIP_PIXELS,yn),Rt.pixelStorei(Y.UNPACK_SKIP_ROWS,ei),Rt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ai),It===0&&j.generateMipmaps&&Y.generateMipmap(Vt),Rt.unbindTexture()},this.initRenderTarget=function(R){N.get(R).__webglFramebuffer===void 0&&b.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),Rt.unbindTexture()},this.resetState=function(){ot=0,ct=0,q=null,Rt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ee._getUnpackColorSpace()}}class VA{constructor(){Gt(this,"ctx",null);Gt(this,"masterGain",null);Gt(this,"isMuted",!1);Gt(this,"musicOscillators",[]);Gt(this,"musicInterval",null);Gt(this,"isPlayingMusic",!1)}init(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext),this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.3,this.masterGain.connect(this.ctx.destination)),this.ctx.state==="suspended"&&this.ctx.resume()}toggleMute(){return this.isMuted=!this.isMuted,this.masterGain&&(this.masterGain.gain.value=this.isMuted?0:.3),this.isMuted}playCoinSound(){if(!this.ctx||!this.masterGain||this.isMuted)return;const t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(987.77,this.ctx.currentTime),t.frequency.exponentialRampToValueAtTime(1318.51,this.ctx.currentTime+.1),i.gain.setValueAtTime(0,this.ctx.currentTime),i.gain.linearRampToValueAtTime(.5,this.ctx.currentTime+.05),i.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+.3),t.connect(i),i.connect(this.masterGain),t.start(this.ctx.currentTime),t.stop(this.ctx.currentTime+.3)}playCrashSound(){if(!this.ctx||!this.masterGain||this.isMuted)return;const t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(100,this.ctx.currentTime),t.frequency.exponentialRampToValueAtTime(10,this.ctx.currentTime+.5),i.gain.setValueAtTime(.8,this.ctx.currentTime),i.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+.5),t.connect(i),i.connect(this.masterGain),t.start(this.ctx.currentTime),t.stop(this.ctx.currentTime+.5)}startMusic(){if(this.isPlayingMusic||!this.ctx||!this.masterGain)return;this.isPlayingMusic=!0;const t=[261.63,329.63,392,440,523.25,392,329.63,440];let i=0;const l=60/150/2,c=()=>{if(!this.isPlayingMusic||!this.ctx||!this.masterGain)return;const h=this.ctx.currentTime,p=this.ctx.createOscillator(),m=this.ctx.createGain();p.type="square",p.frequency.value=t[i],m.gain.setValueAtTime(0,h),m.gain.linearRampToValueAtTime(.1,h+.02),m.gain.exponentialRampToValueAtTime(.01,h+l*.8),p.connect(m),m.connect(this.masterGain),p.start(h),p.stop(h+l),this.musicOscillators.push(p),this.musicOscillators.length>10&&this.musicOscillators.shift(),i=(i+1)%t.length,this.musicInterval=window.setTimeout(c,l*1e3)};c()}stopMusic(){this.isPlayingMusic=!1,this.musicInterval!==null&&(clearTimeout(this.musicInterval),this.musicInterval=null),this.musicOscillators.forEach(t=>{try{t.stop()}catch{}}),this.musicOscillators=[]}}const Fv="run-rush-characterSkins",Gv="run-rush-boardSkins",Hv="run-rush-equippedCharacter",kA="run-rush-equippedBoard",XA=[{id:"char_default",name:"Default Blue",cost:0,unlocked:!0,type:"CHAR",jacketColor:2911986,skinTone:16765363,hairColor:2232576},{id:"char_red",name:"Red Hoodie",cost:150,unlocked:!1,type:"CHAR",jacketColor:15609390,skinTone:16765363,hairColor:0},{id:"char_cyber",name:"Tech Cyber",cost:300,unlocked:!1,type:"CHAR",jacketColor:65493,skinTone:16769224,hairColor:13124},{id:"char_vintage",name:"Vintage Jacket",cost:220,unlocked:!1,type:"CHAR",jacketColor:9133628,skinTone:16766903,hairColor:4469538}],WA=[{id:"board_default",name:"Classic Wooden",cost:0,unlocked:!0,type:"BOARD",boardColor:9132587},{id:"board_neon",name:"Neon Glow",cost:180,unlocked:!1,type:"BOARD",boardColor:65501},{id:"board_anime",name:"Anime Style",cost:260,unlocked:!1,type:"BOARD",boardColor:16742314},{id:"board_gold",name:"Golden Stripe",cost:400,unlocked:!1,type:"BOARD",boardColor:16766720}];function Vv(o,t){const i=localStorage.getItem(o);if(!i)return t;try{return JSON.parse(i)}catch{return t}}function kv(){return Vv(Fv,XA)}function Xv(){return Vv(Gv,WA)}function qA(o){localStorage.setItem(Fv,JSON.stringify(o))}function YA(o){localStorage.setItem(Gv,JSON.stringify(o))}function Wc(){return localStorage.getItem(Hv)||"char_default"}function qc(){return localStorage.getItem(kA)||"board_default"}function tv(o){localStorage.setItem(Hv,o)}const Xi=2.5,ev=-45,Yh=16,Ic=12,jA=45,zs=150,nv=120,zc=20;class ZA{constructor(t,i){Gt(this,"container");Gt(this,"callbacks");Gt(this,"scene");Gt(this,"camera");Gt(this,"renderer");Gt(this,"player");Gt(this,"playerBox");Gt(this,"leftLeg");Gt(this,"rightLeg");Gt(this,"leftArm");Gt(this,"rightArm");Gt(this,"leftLowerLeg");Gt(this,"rightLowerLeg");Gt(this,"leftLowerArm");Gt(this,"rightLowerArm");Gt(this,"characterBody");Gt(this,"obstacles",[]);Gt(this,"coins",[]);Gt(this,"powerups",[]);Gt(this,"scenery",[]);Gt(this,"particles",[]);Gt(this,"hasShield",!1);Gt(this,"shieldMesh");Gt(this,"magnetTimer",0);Gt(this,"screenShake",0);Gt(this,"hoverboardTimer",0);Gt(this,"hoverboardMesh");Gt(this,"gameState","START");Gt(this,"score",0);Gt(this,"coinCount",0);Gt(this,"currentLane",0);Gt(this,"targetX",0);Gt(this,"speed",Ic);Gt(this,"verticalVelocity",0);Gt(this,"isSliding",!1);Gt(this,"slideTimer",0);Gt(this,"lastTime",0);Gt(this,"animationId",0);Gt(this,"lastSpawnZ",0);Gt(this,"lastSceneryZ",0);Gt(this,"coinMat",new on({color:16766720,emissive:4469504,roughness:.1,metalness:1}));Gt(this,"particleGeo",new Mn(.2,.2,.2));Gt(this,"sparkMat",new Jc({color:16771584}));Gt(this,"crashMat",new Jc({color:16724787}));Gt(this,"skinMat");Gt(this,"jacketMat");Gt(this,"pantsMat");Gt(this,"shoeMat");Gt(this,"hairMat");Gt(this,"boardMat");Gt(this,"roadTex");Gt(this,"grassTex");Gt(this,"sky");Gt(this,"dirLight");Gt(this,"audio");Gt(this,"startX",0);Gt(this,"startY",0);Gt(this,"isSwiping",!1);Gt(this,"lastTapTime",0);Gt(this,"touchStart",t=>{this.gameState!=="GAME_OVER"&&(this.startX=t.touches[0].clientX,this.startY=t.touches[0].clientY,this.isSwiping=!0)});Gt(this,"touchMove",t=>{if(!this.isSwiping)return;const i=t.changedTouches[0].clientX,s=t.changedTouches[0].clientY,l=i-this.startX,c=s-this.startY;(Math.abs(l)>40||Math.abs(c)>40)&&(Math.abs(l)>Math.abs(c)?l>0?this.swipeRight():this.swipeLeft():c>0?this.swipeDown():this.swipeUp(),this.isSwiping=!1)});Gt(this,"touchEnd",()=>{if(this.isSwiping){const t=performance.now();t-this.lastTapTime<300&&this.callbacks.onDoubleTap&&this.callbacks.onDoubleTap(),this.lastTapTime=t}this.isSwiping=!1});Gt(this,"keyDown",t=>{t.key==="ArrowLeft"&&this.swipeLeft(),t.key==="ArrowRight"&&this.swipeRight(),t.key==="ArrowUp"&&this.swipeUp(),t.key==="ArrowDown"&&this.swipeDown(),t.key===" "&&this.callbacks.onDoubleTap&&this.callbacks.onDoubleTap()});Gt(this,"tick",t=>{this.screenShake=Math.max(0,this.screenShake-t*2);const i=(Math.random()-.5)*this.screenShake,s=(Math.random()-.5)*this.screenShake,l=(y,w,V)=>Math.max(w,Math.min(V,y)),c=l(this.player.position.x*.5+i,-Xi,Xi),h=l(this.player.position.y+4+s,1,15),p=this.player.position.z+7;this.camera.position.set(c,h,p),this.camera.lookAt(this.player.position.x,this.player.position.y+1,this.player.position.z-4),this.sky&&this.sky.position.copy(this.camera.position),this.roadTex&&(this.roadTex.offset.y=-this.player.position.z/10),this.grassTex&&(this.grassTex.offset.y=-this.player.position.z/10),this.scene.children.forEach(y=>{y.isGround&&(y.position.z=this.camera.position.z-50)});for(let y=this.particles.length-1;y>=0;y--){const w=this.particles[y];if(w.life+=t,w.life>=w.maxLife){this.scene.remove(w.mesh),this.particles.splice(y,1);continue}w.mesh.position.addScaledVector(w.velocity,t),w.velocity.y+=ev*t,w.mesh.scale.setScalar(1-w.life/w.maxLife)}if(this.gameState!=="PLAYING")return;const m=Math.pow(1.15,this.score/150);this.speed=Math.min(Ic*m,jA),this.score+=this.speed*t,this.player.position.z-=this.speed*t;const d=this.targetX-this.player.position.x;this.player.position.x+=d*10*t,this.verticalVelocity+=ev*t,this.player.position.y+=this.verticalVelocity*t,this.player.position.y<0&&(this.player.position.y=0,this.verticalVelocity=0),this.isSliding&&(this.slideTimer-=t,this.slideTimer<=0&&(this.isSliding=!1));const v=this.speed*1.5,M=performance.now()*.001;let g=0,E=-d*.2,T=-d*.4,L=0,S=0,x=0,A=0,D=0,U=0,F=0,O=0,P=0;if(this.isSliding)g=-(1-this.slideTimer/.8)*Math.PI*4,L=-.4,S=-1.2,x=-1.2,A=1.6,D=1.6,U=-1.2,F=-1.2,O=1.2,P=1.2;else if(this.player.position.y>.01){g=-.3,L=0;const y=Math.max(-1,Math.min(1,this.verticalVelocity/Yh));S=-.6*y,x=.4*y,A=.8*(1-y),D=.6*(1-y),U=-2-.5*y,F=.5*y,O=1,P=1}else if(this.hoverboardTimer>0)g=-.05,E=.5-d*.2,T=-d*.4,L=.15+Math.sin(M*5)*.05,S=-.15,x=.25,A=.5,D=.6,U=-.3,F=.3,O=.9,P=.9;else{g=-.18,E=-d*.2,T=-d*.4,L=.08+Math.abs(Math.sin(M*v))*.12;const y=M*v,w=M*v+Math.PI;S=Math.sin(y)*.8,x=Math.sin(w)*.8,A=Math.max(.05,(Math.sin(y-Math.PI/2)*.5+.5)*1),D=Math.max(.05,(Math.sin(w-Math.PI/2)*.5+.5)*1),U=Math.sin(w)*.8,F=Math.sin(y)*.8,O=1.1+Math.sin(y)*.25,P=1.1+Math.sin(w)*.25}this.isSliding?this.characterBody.rotation.x=g:this.characterBody.rotation.x+=(g-this.characterBody.rotation.x)*15*t,this.characterBody.rotation.y+=(E-this.characterBody.rotation.y)*15*t,this.characterBody.rotation.z+=(T-this.characterBody.rotation.z)*15*t,this.characterBody.position.y+=(L-this.characterBody.position.y)*15*t,this.leftLeg.rotation.x+=(S-this.leftLeg.rotation.x)*15*t,this.rightLeg.rotation.x+=(x-this.rightLeg.rotation.x)*15*t,this.leftArm.rotation.x+=(U-this.leftArm.rotation.x)*15*t,this.rightArm.rotation.x+=(F-this.rightArm.rotation.x)*15*t,this.leftLowerLeg.rotation.x+=(A-this.leftLowerLeg.rotation.x)*15*t,this.rightLowerLeg.rotation.x+=(D-this.rightLowerLeg.rotation.x)*15*t,this.leftLowerArm.rotation.x+=(O-this.leftLowerArm.rotation.x)*15*t,this.rightLowerArm.rotation.x+=(P-this.rightLowerArm.rotation.x)*15*t,this.dirLight.position.x=this.player.position.x+20,this.dirLight.position.z=this.player.position.z-20,this.dirLight.target.position.copy(this.player.position),this.dirLight.target.updateMatrixWorld(),this.spawnObjects(this.player.position.z),this.playerBox.setFromObject(this.characterBody),this.isSliding&&(this.playerBox.max.y=Math.min(this.playerBox.max.y,this.player.position.y+1)),this.playerBox.expandByScalar(-.2);for(let y=this.obstacles.length-1;y>=0;y--){const w=this.obstacles[y];if(w.mesh.position.z>this.player.position.z+zc){this.scene.remove(w.mesh),this.obstacles.splice(y,1);continue}w.box.setFromObject(w.mesh),w.isTrain?w.box.expandByScalar(-.15):w.box.expandByScalar(-.1);const V=w.box.clone().expandByScalar(.8);if(this.playerBox.intersectsBox(V)&&!w.nearMissTriggered&&(w.nearMissTriggered=!0,this.screenShake=Math.max(this.screenShake,.3)),this.playerBox.intersectsBox(w.box))if(this.hoverboardTimer>0)this.hoverboardTimer=0,this.hoverboardMesh.visible=!1,this.scene.remove(w.mesh),w.box.makeEmpty(),w.mesh.position.set(0,-999,0),this.spawnParticles(this.player.position.clone().add(new K(0,1,0)),this.sparkMat,20),this.screenShake=Math.max(this.screenShake,.6);else if(this.hasShield)this.hasShield=!1,this.shieldMesh.visible=!1,this.scene.remove(w.mesh),w.box.makeEmpty(),w.mesh.position.set(0,-999,0),this.spawnParticles(this.player.position.clone().add(new K(0,1,0)),this.sparkMat,20),this.screenShake=Math.max(this.screenShake,.6);else{this.gameOver();break}}this.magnetTimer>0&&(this.magnetTimer-=t),this.hoverboardTimer>0&&(this.hoverboardTimer-=t,this.hoverboardTimer<=0&&(this.hoverboardMesh.visible=!1));for(let y=this.powerups.length-1;y>=0;y--){const w=this.powerups[y];if(w.mesh.rotation.y+=2*t,w.mesh.position.y=Math.sin(performance.now()*.005)*.2,w.mesh.position.z>this.player.position.z+zc){this.scene.remove(w.mesh),this.powerups.splice(y,1);continue}if(w.active&&(w.box.setFromObject(w.mesh),this.playerBox.intersectsBox(w.box))){w.active=!1,this.scene.remove(w.mesh);try{this.audio.playCoinSound()}catch(V){console.warn("Failed to play powerup collect sound:",V)}this.screenShake=Math.max(this.screenShake,.4),w.type==="MAGNET"?this.magnetTimer=8:w.type==="SHIELD"&&(this.hasShield=!0,this.shieldMesh.visible=!0),this.spawnParticles(w.mesh.position,this.sparkMat,15)}}for(let y=this.scenery.length-1;y>=0;y--){const w=this.scenery[y];w.mesh.position.z>this.player.position.z+zc&&(this.scene.remove(w.mesh),this.scenery.splice(y,1))}for(let y=this.coins.length-1;y>=0;y--){const w=this.coins[y];if(w.mesh.rotation.y+=3*t,w.mesh.position.z>this.player.position.z+zc){this.scene.remove(w.mesh),this.coins.splice(y,1);continue}if(this.magnetTimer>0&&w.active&&w.mesh.position.distanceTo(this.player.position)<15){const z=this.player.position.clone().add(new K(0,.5,0)).sub(w.mesh.position).normalize();w.mesh.position.add(z.multiplyScalar(40*t))}if(w.active&&(w.box.setFromObject(w.mesh),w.box.expandByScalar(.5),this.playerBox.intersectsBox(w.box))){w.active=!1,this.scene.remove(w.mesh),this.coinCount++;try{this.audio.playCoinSound()}catch(V){console.warn("Failed to play coin collection sound:",V)}this.spawnParticles(w.mesh.position,this.sparkMat,8)}}});Gt(this,"animate",t=>{this.animationId=requestAnimationFrame(this.animate);const i=Math.min((t-this.lastTime)/1e3,.1);this.lastTime=t,this.tick(i),this.renderer.render(this.scene,this.camera),this.gameState==="PLAYING"&&(this.callbacks.onScoreUpdate(Math.floor(this.score)),this.callbacks.onCoinsUpdate(this.coinCount))});Gt(this,"onWindowResize",()=>{this.camera.aspect=this.container.clientWidth/this.container.clientHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.container.clientWidth,this.container.clientHeight)});this.container=t,this.callbacks=i,this.audio=new VA;try{this.audio.init()}catch(c){console.warn("Failed to initialize AudioEngine on start:",c)}this.scene=new Sy,this.scene.fog=new Qd(14544639,50,zs),this.camera=new bi(60,t.clientWidth/t.clientHeight,.1,zs),this.renderer=new HA({antialias:!0,alpha:!1}),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=sv,this.renderer.toneMapping=Hd,this.renderer.toneMappingExposure=1,t.appendChild(this.renderer.domElement);const s=new ky(16777215,.3);this.scene.add(s);const l=new Fy(16777215,4473924,.4);l.position.set(0,20,0),this.scene.add(l),this.dirLight=new Vy(16774630,1.2),this.dirLight.position.set(20,50,-20),this.dirLight.castShadow=!0,this.dirLight.shadow.camera.left=-20,this.dirLight.shadow.camera.right=20,this.dirLight.shadow.camera.top=20,this.dirLight.shadow.camera.bottom=-20,this.dirLight.shadow.mapSize.width=2048,this.dirLight.shadow.mapSize.height=2048,this.dirLight.shadow.bias=-5e-4,this.scene.add(this.dirLight),this.initWorld(),this.initPlayer(),window.addEventListener("resize",this.onWindowResize),this.setupInput(),this.callbacks.onStateChange(this.gameState),this.lastTime=performance.now(),this.animate(this.lastTime)}initWorld(){const t=document.createElement("canvas");t.width=512,t.height=512;const i=t.getContext("2d");i.fillStyle="#1e1e1e",i.fillRect(0,0,512,512);for(let x=0;x<2e4;x++)i.fillStyle=Math.random()>.5?"#222":"#111",i.fillRect(Math.random()*512,Math.random()*512,2,2);i.fillStyle="#dddddd";const s=512/3,l=x=>{for(let A=0;A<512;A+=64)i.fillRect(x-4,A,8,32)};l(s),l(s*2),this.roadTex=new E_(t),this.roadTex.wrapS=Vs,this.roadTex.wrapT=Vs,this.roadTex.repeat.set(1,zs/10),this.roadTex.anisotropy=this.renderer.capabilities.getMaxAnisotropy();const c=new qr(Xi*3+1,zs*2),h=new on({color:11184810,map:this.roadTex,roughness:.8,metalness:.1}),p=new Jt(c,h);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,this.scene.add(p),p.isGround=!0;const m=document.createElement("canvas");m.width=256,m.height=256;const d=m.getContext("2d");d.fillStyle="#2e5c1d",d.fillRect(0,0,256,256);for(let x=0;x<1e4;x++)d.fillStyle=Math.random()>.5?"#366e22":"#264d18",d.fillRect(Math.random()*256,Math.random()*256,2,2);this.grassTex=new E_(m),this.grassTex.wrapS=Vs,this.grassTex.wrapT=Vs,this.grassTex.repeat.set(10,zs/10),this.grassTex.anisotropy=this.renderer.capabilities.getMaxAnisotropy();const v=new qr(150,zs*2),M=new on({color:11184810,map:this.grassTex,roughness:.9,metalness:0}),g=new Jt(v,M);g.rotation.x=-Math.PI/2,g.position.y=-.05,g.receiveShadow=!0,this.scene.add(g),g.isGround=!0;const E=`
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,T=`
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        gl_FragColor = vec4(mix(bottomColor, topColor, max(h, 0.0)), 1.0);
      }
    `,L=new us(zs*1.5,32,15),S=new Bi({vertexShader:E,fragmentShader:T,uniforms:{topColor:{value:new Te(3373055)},bottomColor:{value:new Te(14544639)}},side:qn});this.sky=new Jt(L,S),this.scene.add(this.sky)}initPlayer(){this.player=new dn,this.characterBody=new dn,this.player.add(this.characterBody),this.skinMat=new on({color:16764064,roughness:.4,metalness:.1});const t=this.skinMat;this.jacketMat=new on({color:2899536,roughness:.9,metalness:0});const i=this.jacketMat;this.pantsMat=new on({color:1118481,roughness:1,metalness:0});const s=this.pantsMat;this.shoeMat=new on({color:16777215,roughness:.8,metalness:.1});const l=this.shoeMat;this.hairMat=new on({color:2232576,roughness:.8,metalness:.2});const c=this.hairMat,h=new dn,p=new us(.2,32,32),m=new Jt(p,t);h.add(m);const d=new us(.22,32,32,0,Math.PI*2,0,Math.PI/2),v=new Jt(d,c);v.position.y=.02,h.add(v),h.position.set(0,1.7,0),this.characterBody.add(h);const M=new Wi(.25,.22,.6,16),g=new Jt(M,i);g.position.y=1.25,this.characterBody.add(g);const E=new Wi(.08,.07,.28,16);E.translate(0,-.14,0);const T=new Wi(.07,.06,.25,16);T.translate(0,-.125,0);const L=new us(.08,16,16);L.translate(0,-.29,0),this.leftArm=new dn;const S=new Jt(E,i);this.leftArm.add(S),this.leftLowerArm=new dn;const x=new Jt(T,i),A=new Jt(L,t);this.leftLowerArm.add(x,A),this.leftLowerArm.position.set(0,-.28,0),this.leftArm.add(this.leftLowerArm),this.leftArm.position.set(.32,1.45,0),this.characterBody.add(this.leftArm),this.rightArm=new dn;const D=new Jt(E,i);this.rightArm.add(D),this.rightLowerArm=new dn;const U=new Jt(T,i),F=new Jt(L,t);this.rightLowerArm.add(U,F),this.rightLowerArm.position.set(0,-.28,0),this.rightArm.add(this.rightLowerArm),this.rightArm.position.set(-.32,1.45,0),this.characterBody.add(this.rightArm);const O=new Wi(.12,.11,.32,16);O.translate(0,-.16,0);const P=new Wi(.11,.1,.32,16);P.translate(0,-.16,0);const y=new Mn(.2,.15,.3);y.translate(0,-.33,.05),this.leftLeg=new dn;const w=new Jt(O,s);this.leftLeg.add(w),this.leftLowerLeg=new dn;const V=new Jt(P,s),z=new Jt(y,l);this.leftLowerLeg.add(V,z),this.leftLowerLeg.position.set(0,-.32,0),this.leftLeg.add(this.leftLowerLeg),this.leftLeg.position.set(.12,.95,0),this.characterBody.add(this.leftLeg),this.rightLeg=new dn;const W=new Jt(O,s);this.rightLeg.add(W),this.rightLowerLeg=new dn;const ot=new Jt(P,s),ct=new Jt(y,l);this.rightLowerLeg.add(ot,ct),this.rightLowerLeg.position.set(0,-.32,0),this.rightLeg.add(this.rightLowerLeg),this.rightLeg.position.set(-.12,.95,0),this.characterBody.add(this.rightLeg),this.characterBody.traverse(pt=>{pt instanceof Jt&&(pt.castShadow=!0,pt.receiveShadow=!0)});const q=new us(.35,16,16),B=new on({color:43775,transparent:!0,opacity:.4,emissive:17663});this.shieldMesh=new Jt(q,B),this.shieldMesh.position.y=1,this.shieldMesh.visible=!1,this.player.add(this.shieldMesh);const G=new Mn(.6,.1,1.4);this.boardMat=new on({color:16711765,roughness:.2,metalness:.8,emissive:6684706});const rt=this.boardMat;this.hoverboardMesh=new Jt(G,rt),this.hoverboardMesh.position.set(0,.05,0),this.hoverboardMesh.visible=!1,this.player.add(this.hoverboardMesh),this.player.position.set(0,0,0),this.scene.add(this.player),this.playerBox=new ba;try{this.applySkins()}catch{}}applySkins(){try{const t=Wc(),i=qc(),s=kv(),l=Xv(),c=s.find(p=>p.id===t)||s[0],h=l.find(p=>p.id===i)||l[0];c&&c.jacketColor!==void 0&&this.jacketMat&&this.jacketMat.color.setHex(c.jacketColor),c&&c.skinTone!==void 0&&this.skinMat&&this.skinMat.color.setHex(c.skinTone),c&&c.hairColor!==void 0&&this.hairMat&&this.hairMat.color.setHex(c.hairColor),h&&h.boardColor!==void 0&&this.boardMat&&(this.boardMat.color.setHex(h.boardColor),this.boardMat.emissive&&this.boardMat.emissive.setHex(h.boardColor))}catch(t){console.warn("Failed to apply skins",t)}}createTrain(){const t=new dn,i=new on({color:2829617,roughness:.2,metalness:.95}),s=new on({color:16766720,roughness:.3,metalness:.1}),l=new on({color:1118481,roughness:.1,metalness:.9}),c=new on({color:16777215,emissive:16777215,emissiveIntensity:3}),h=8+Math.random()*12,p=new Mn(1.9,2.2,h),m=new Jt(p,i);m.position.y=1.1,t.add(m);const d=new Mn(1.5,.8,.1),v=new Jt(d,l);v.position.set(0,1.5,h/2+.01),t.add(v);const M=new Jt(d,l);M.position.set(0,1.5,-h/2-.01),t.add(M);const g=new Mn(1.92,.3,h-1.5),E=new Jt(g,s);E.position.set(0,1.4,0),t.add(E);const T=new Mn(2,.4,.2),L=new Jt(T,i);L.position.set(0,.2,h/2+.1),t.add(L);const S=new us(.2,16,16),x=new Jt(S,c);return x.position.set(0,1.1,h/2+.05),t.add(x),t.traverse(A=>{A instanceof Jt&&(A.castShadow=!0,A.receiveShadow=!0)}),{mesh:t,length:h}}createLowBarrier(){const t=new dn,i=new on({color:16347926,roughness:.7,metalness:.1}),s=new on({color:16777215,roughness:.6,metalness:.1}),l=new Mn(.2,1,.2),c=new Jt(l,i);c.position.set(-.9,.5,0),t.add(c);const h=new Jt(l,i);h.position.set(.9,.5,0),t.add(h);const p=new Mn(2,.3,.2),m=new Jt(p,i);m.position.set(0,.85,0),t.add(m);const d=new Mn(.25,.31,.21);for(let v=-.8;v<=.8;v+=.5)if(Math.abs(v)>.01){const M=new Jt(d,s);M.position.set(v,.85,0),t.add(M)}return t.traverse(v=>{v instanceof Jt&&(v.castShadow=!0,v.receiveShadow=!0)}),t}createHighBarrier(){const t=new dn,i=new on({color:16347926,roughness:.7,metalness:.1}),s=new on({color:16777215,roughness:.5,metalness:.1}),l=new Mn(.2,2.5,.2),c=new Jt(l,i);c.position.set(-.9,1.25,0),t.add(c);const h=new Jt(l,i);h.position.set(.9,1.25,0),t.add(h);for(let p=.5;p<=2.1;p+=.8){const m=new Mn(2,.3,.2),d=new Jt(m,i);d.position.set(0,p,0),t.add(d);const v=new Mn(.25,.31,.21);for(let M=-.8;M<=.8;M+=.5)if(Math.abs(M)>.01){const g=new Jt(v,s);g.position.set(M,p,0),t.add(g)}}return t.traverse(p=>{p instanceof Jt&&(p.castShadow=!0,p.receiveShadow=!0)}),t}createTree(){const t=new dn,i=new Wi(.3,.4,2,8),s=new on({color:6045747,roughness:.9,metalness:0}),l=new Jt(i,s);l.position.y=1,t.add(l);const c=new tp(1.5,3,8),h=new on({color:2972199,roughness:.8,metalness:0}),p=new Jt(c,h);return p.position.y=3.5,t.add(p),t.traverse(m=>{m instanceof Jt&&(m.castShadow=!0,m.receiveShadow=!0)}),t}createBuilding(){const t=new dn,i=3+Math.random()*3,s=3+Math.random()*3,l=10+Math.random()*15,c=new Mn(i,l,s),h=[9741240,6583435,4674921,3359061,1976635],p=h[Math.floor(Math.random()*h.length)],m=new on({color:p,roughness:.4,metalness:.2}),d=new Jt(c,m);return d.position.y=l/2,t.add(d),t.traverse(v=>{v instanceof Jt&&(v.castShadow=!0,v.receiveShadow=!0)}),t}spawnParticles(t,i,s){for(let l=0;l<s;l++){const c=new Jt(this.particleGeo,i);c.position.copy(t),this.scene.add(c);const h=new K((Math.random()-.5)*15,Math.random()*10+5,(Math.random()-.5)*15);this.particles.push({mesh:c,velocity:h,life:0,maxLife:.4+Math.random()*.4})}}setupInput(){document.addEventListener("touchstart",this.touchStart,{passive:!1}),document.addEventListener("touchmove",this.touchMove,{passive:!1}),document.addEventListener("touchend",this.touchEnd,{passive:!1}),document.addEventListener("keydown",this.keyDown)}toggleMute(){try{return this.audio.toggleMute()}catch(t){return console.warn("Failed to toggle mute:",t),!1}}activateHoverboard(){if(this.gameState!=="PLAYING"||this.hoverboardTimer>0)return!1;this.hoverboardTimer=15,this.hoverboardMesh.visible=!0;try{this.audio.playCoinSound()}catch(t){console.warn("Failed to play hoverboard sound:",t)}return!0}startGame(){try{this.audio.init(),this.audio.startMusic()}catch(t){console.warn("Failed to initialize or play start music:",t)}this.gameState="PLAYING",this.score=0,this.coinCount=0,this.speed=Ic,this.lastSpawnZ=0,this.currentLane=0,this.targetX=0,this.verticalVelocity=0,this.isSliding=!1,this.slideTimer=0,this.player.position.set(0,0,0),this.characterBody.scale.y=1,this.characterBody.position.y=0,this.characterBody.rotation.z=0,this.obstacles.forEach(t=>this.scene.remove(t.mesh)),this.coins.forEach(t=>this.scene.remove(t.mesh)),this.powerups.forEach(t=>this.scene.remove(t.mesh)),this.scenery.forEach(t=>this.scene.remove(t.mesh)),this.particles.forEach(t=>this.scene.remove(t.mesh)),this.obstacles=[],this.coins=[],this.powerups=[],this.scenery=[],this.particles=[],this.lastSceneryZ=0,this.hasShield=!1,this.shieldMesh&&(this.shieldMesh.visible=!1),this.magnetTimer=0,this.hoverboardTimer=0,this.hoverboardMesh&&(this.hoverboardMesh.visible=!1),this.callbacks.onScoreUpdate(this.score),this.callbacks.onCoinsUpdate(this.coinCount),this.callbacks.onStateChange(this.gameState)}swipeLeft(){this.currentLane>-1&&(this.currentLane--,this.targetX=this.currentLane*Xi)}swipeRight(){this.currentLane<1&&(this.currentLane++,this.targetX=this.currentLane*Xi)}swipeUp(){this.player.position.y<=.01&&!this.isSliding&&(this.verticalVelocity=Yh)}swipeDown(){this.isSliding||(this.isSliding=!0,this.slideTimer=.8,this.player.position.y>.1&&(this.verticalVelocity=-Yh))}spawnObjects(t){for(;this.lastSceneryZ>t-nv-50;){const s=this.lastSceneryZ-(10+Math.random()*20);this.lastSceneryZ=s;const l=Math.random()<.3?this.createTree():this.createBuilding();l.position.set(-6-Math.random()*8,0,s),this.scene.add(l),this.scenery.push({mesh:l});const c=Math.random()<.3?this.createTree():this.createBuilding();c.position.set(6+Math.random()*8,0,s),this.scene.add(c),this.scenery.push({mesh:c})}const i=Math.max(.4,Ic/this.speed);for(;this.lastSpawnZ>t-nv;){const s=this.lastSpawnZ-(20+Math.random()*15)*i;this.lastSpawnZ=s;const l=Math.random();if(l<.4){const c=Math.floor(Math.random()*3)-1;if(Math.random()<.15){const h=Math.random()<.5?"MAGNET":"SHIELD",p=new dn,m=h==="MAGNET"?new Mn(.5,.5,.5):new np(.4),d=new on({color:h==="MAGNET"?15277667:65535,metalness:.8,roughness:.2}),v=new Jt(m,d);v.position.y=.5,v.castShadow=!0,p.add(v),p.position.set(c*Xi,0,s),this.scene.add(p),this.powerups.push({mesh:p,box:new ba,type:h,active:!0})}else{const h=Math.floor(Math.random()*4)+2;for(let p=0;p<h;p++){const m=new Wi(.3,.3,.1,16);m.rotateX(Math.PI/2);const d=new Jt(m,this.coinMat);d.position.set(c*Xi,.5,s-p*1.5),this.scene.add(d),this.coins.push({mesh:d,box:new ba,active:!0})}}}else if(l<.9){const c=Math.floor(Math.random()*3)-1,h=Math.random();let p,m=!1;if(h<.3)p=this.createLowBarrier(),p.position.set(c*Xi,0,s);else if(h<.6)p=this.createHighBarrier(),p.position.set(c*Xi,0,s);else{const d=this.createTrain();p=d.mesh,p.position.set(c*Xi,0,s-d.length/2),m=!0}this.scene.add(p),this.obstacles.push({mesh:p,box:new ba,isTrain:m})}}}gameOver(){try{this.audio.stopMusic(),this.audio.playCrashSound()}catch(t){console.warn("Failed to play game over audio:",t)}this.spawnParticles(this.player.position.clone().add(new K(0,1,0)),this.crashMat,20),this.gameState="GAME_OVER",this.characterBody.rotation.z=Math.PI/2,this.characterBody.position.y=.5,this.callbacks.onStateChange("GAME_OVER")}destroy(){try{this.audio.stopMusic()}catch(t){console.warn("Failed to stop music on destroy:",t)}cancelAnimationFrame(this.animationId),window.removeEventListener("resize",this.onWindowResize),document.removeEventListener("touchstart",this.touchStart),document.removeEventListener("touchmove",this.touchMove),document.removeEventListener("touchend",this.touchEnd),document.removeEventListener("keydown",this.keyDown),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement),this.renderer.dispose()}}const KA=({visible:o,onClose:t,totalCoins:i,setTotalCoins:s,onSkinsUpdated:l})=>{const[c,h]=Qe.useState("SKINS"),[p,m]=Qe.useState([]),[d,v]=Qe.useState([]),[M,g]=Qe.useState(Wc()),[E,T]=Qe.useState(qc());if(Qe.useEffect(()=>{m(kv()),v(Xv())},[o]),!o)return null;const L=S=>{if(S.unlocked){S.type==="CHAR"?tv(S.id):T(S.id),l&&l(),g(Wc()),T(qc());return}if(i<S.cost)return;const x=i-S.cost;if(s(x),localStorage.setItem("run-rush-totalcoins",x.toString()),S.type==="CHAR"){const A=p.map(D=>D.id===S.id?{...D,unlocked:!0}:D);m(A),qA(A),tv(S.id),g(Wc())}else{const A=d.map(D=>D.id===S.id?{...D,unlocked:!0}:D);v(A),YA(A),T(S.id),T(qc())}l&&l()};return bt.jsx("div",{className:"shop-overlay",children:bt.jsxs("div",{className:"shop-modal",children:[bt.jsxs("div",{className:"shop-header",children:[bt.jsx("h3",{children:"Shop"}),bt.jsx("button",{className:"shop-close",onClick:t,children:"✕"})]}),bt.jsxs("div",{className:"shop-tabs",children:[bt.jsx("button",{className:c==="SKINS"?"active":"",onClick:()=>h("SKINS"),children:"Skins"}),bt.jsx("button",{className:c==="BOARDS"?"active":"",onClick:()=>h("BOARDS"),children:"Boards"})]}),bt.jsxs("div",{className:"shop-grid",children:[c==="SKINS"&&p.map(S=>bt.jsxs("div",{className:"shop-card",children:[bt.jsx("div",{className:"preview",style:{backgroundColor:S.jacketColor?`#${S.jacketColor.toString(16).padStart(6,"0")}`:"#666"}}),bt.jsxs("div",{className:"meta",children:[bt.jsx("div",{className:"name",children:S.name}),bt.jsx("div",{className:"cost",children:S.cost>0?`${S.cost}c`:"Free"})]}),bt.jsx("div",{className:"actions",children:S.unlocked?S.id===M?bt.jsx("button",{className:"equip",disabled:!0,children:"Equipped"}):bt.jsx("button",{className:"equip",onClick:()=>L(S),children:"Equip"}):bt.jsx("button",{className:"buy",onClick:()=>L(S),disabled:i<S.cost,children:"Buy"})})]},S.id)),c==="BOARDS"&&d.map(S=>bt.jsxs("div",{className:"shop-card",children:[bt.jsx("div",{className:"preview",style:{backgroundColor:S.boardColor?`#${S.boardColor.toString(16).padStart(6,"0")}`:"#666"}}),bt.jsxs("div",{className:"meta",children:[bt.jsx("div",{className:"name",children:S.name}),bt.jsx("div",{className:"cost",children:S.cost>0?`${S.cost}c`:"Free"})]}),bt.jsx("div",{className:"actions",children:S.unlocked?S.id===E?bt.jsx("button",{className:"equip",disabled:!0,children:"Equipped"}):bt.jsx("button",{className:"equip",onClick:()=>L(S),children:"Equip"}):bt.jsx("button",{className:"buy",onClick:()=>L(S),disabled:i<S.cost,children:"Buy"})})]},S.id))]})]})})},QA=()=>new Date().toISOString().split("T")[0],JA=()=>{const o=QA(),t=localStorage.getItem("run-rush-mission");if(t)try{const i=JSON.parse(t);if(i.date===o)return i}catch{}return{date:o,target:50,progress:0,completed:!1}};function $A(){var F,O;const o=Qe.useRef(null),t=Qe.useRef(null),[i,s]=Qe.useState("START"),[l,c]=Qe.useState(!1),[h,p]=Qe.useState(()=>{const P=localStorage.getItem("run-rush-highscore");return P?parseInt(P,10):0}),[m,d]=Qe.useState(()=>parseInt(localStorage.getItem("run-rush-totalcoins")||"0",10)),[v,M]=Qe.useState(()=>parseInt(localStorage.getItem("run-rush-hoverboards")||"0",10)),[g,E]=Qe.useState(!1),[T,L]=Qe.useState(JA),S=Qe.useRef(null),x=Qe.useRef(null);Qe.useEffect(()=>{var P,y;if(i==="GAME_OVER"){const w=parseInt(((P=S.current)==null?void 0:P.innerText)||"0",10);w>h&&(p(w),localStorage.setItem("run-rush-highscore",w.toString()));const V=parseInt(((y=x.current)==null?void 0:y.innerText)||"0",10);V>0&&(d(z=>{const W=z+V;return localStorage.setItem("run-rush-totalcoins",W.toString()),W}),L(z=>{if(z.completed)return z;const W=Math.min(z.progress+V,z.target),ot=W>=z.target,ct={...z,progress:W,completed:ot};return localStorage.setItem("run-rush-mission",JSON.stringify(ct)),ot&&d(q=>{const B=q+50;return localStorage.setItem("run-rush-totalcoins",B.toString()),B}),ct}))}},[i,h]),Qe.useEffect(()=>{if(o.current)return o.current.innerHTML="",t.current||(t.current=new ZA(o.current,{onScoreUpdate:P=>{S.current&&(S.current.innerText=P.toString())},onCoinsUpdate:P=>{x.current&&(x.current.innerText=P.toString())},onStateChange:P=>{s(P)},onDoubleTap:()=>{M(P=>{var y;if(P>0&&((y=t.current)==null?void 0:y.activateHoverboard())){const V=P-1;return localStorage.setItem("run-rush-hoverboards",V.toString()),V}return P})}})),()=>{var P;(P=t.current)==null||P.destroy(),t.current=null,o.current&&(o.current.innerHTML="")}},[]);const A=()=>{m>=100&&(d(P=>{const y=P-100;return localStorage.setItem("run-rush-totalcoins",y.toString()),y}),M(P=>{const y=P+1;return localStorage.setItem("run-rush-hoverboards",y.toString()),y}))},D=()=>{var P;(P=t.current)==null||P.startGame()},U=()=>{t.current&&c(t.current.toggleMute())};return bt.jsxs("div",{className:"absolute inset-0 bg-black overflow-hidden font-sans",children:[bt.jsx("div",{ref:o,className:"absolute inset-0 overflow-hidden"}),bt.jsxs("div",{className:"absolute inset-0 pointer-events-none z-10",children:[bt.jsx("button",{onClick:U,className:"pointer-events-auto absolute top-4 left-4 sm:top-6 sm:left-6 z-20 bg-black/40 backdrop-blur-md rounded-full p-3 text-white border border-white/10 shadow-lg hover:bg-black/60 transition-colors",children:l?bt.jsx(bM,{size:20}):bt.jsx(yM,{size:20})}),bt.jsxs("div",{className:`absolute top-4 sm:top-6 inset-x-4 sm:inset-x-6 flex justify-between items-start pointer-events-none transition-opacity duration-300 ${i==="PLAYING"?"opacity-100":"opacity-0"}`,children:[bt.jsxs("div",{className:"ml-14 bg-black/40 backdrop-blur-md rounded-2xl px-5 py-2 text-white border border-white/10 shadow-lg",children:[bt.jsx("span",{className:"text-sm font-bold text-blue-300 tracking-wider uppercase mb-1 block",children:"SCORE"}),bt.jsx("span",{ref:S,className:"text-3xl font-black font-mono",children:"0"})]}),bt.jsxs("div",{className:"bg-black/40 backdrop-blur-md rounded-2xl px-5 py-2 text-white border border-white/10 shadow-lg flex items-center gap-3",children:[bt.jsx("div",{className:"bg-yellow-500 rounded-full p-1.5 shadow-inner",children:bt.jsx($g,{size:20,className:"text-white",strokeWidth:3})}),bt.jsxs("div",{children:[bt.jsx("span",{className:"text-sm font-bold text-yellow-500 tracking-wider uppercase mb-1 block leading-none",children:"COINS"}),bt.jsx("span",{ref:x,className:"text-2xl font-black font-mono leading-none",children:"0"})]})]})]}),i!=="PLAYING"&&bt.jsxs("div",{className:"pointer-events-none absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 z-10",children:[bt.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-3xl p-8 w-full max-w-sm flex flex-col items-center text-center shadow-2xl relative overflow-hidden",children:[bt.jsx("div",{className:"absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"}),bt.jsx("h1",{className:"text-4xl font-black text-white italic tracking-tight mb-2 uppercase drop-shadow-md relative z-10",children:i==="START"?"Run Rush":"Wasted"}),bt.jsx("p",{className:"text-slate-400 font-medium mb-8 relative z-10",children:i==="START"?"Swipe to move, jump, and slide":"You hit an obstacle!"}),i==="GAME_OVER"&&bt.jsxs("div",{className:"flex flex-col gap-4 mb-8 w-full px-4 relative z-10",children:[bt.jsxs("div",{className:"flex gap-4",children:[bt.jsxs("div",{className:"flex-1 bg-slate-800 rounded-2xl p-4 border border-slate-700",children:[bt.jsx("span",{className:"block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1",children:"Score"}),bt.jsx("span",{className:"block text-2xl font-black text-white font-mono",children:((F=S.current)==null?void 0:F.innerText)||"0"})]}),bt.jsxs("div",{className:"flex-1 bg-slate-800 rounded-2xl p-4 border border-slate-700",children:[bt.jsx("span",{className:"block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1",children:"Coins"}),bt.jsx("span",{className:"block text-2xl font-black text-yellow-500 font-mono",children:((O=x.current)==null?void 0:O.innerText)||"0"})]})]}),bt.jsxs("div",{className:"w-full bg-slate-800 rounded-2xl p-4 border border-slate-700 flex justify-between items-center",children:[bt.jsx("span",{className:"text-sm font-bold text-slate-400 uppercase tracking-widest",children:"Best Score"}),bt.jsx("span",{className:"text-xl font-black text-blue-400 font-mono",children:h})]})]}),bt.jsx("button",{onClick:D,className:"pointer-events-auto w-full relative z-10 bg-gradient-to-b from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 outline-none text-white font-black text-xl py-4 rounded-2xl shadow-[0_10px_20px_-10px_rgba(59,130,246,0.5)] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-wider mb-4",children:i==="START"?bt.jsxs(bt.Fragment,{children:[bt.jsx(gM,{size:24,fill:"currentColor"}),"Start Sprint"]}):bt.jsxs(bt.Fragment,{children:[bt.jsx(vM,{size:24,strokeWidth:3}),"Run Again"]})}),bt.jsxs("div",{className:"w-full relative z-10 bg-slate-800 rounded-2xl p-4 border border-slate-700 flex flex-col gap-3",children:[bt.jsxs("div",{className:"flex justify-between items-center w-full",children:[bt.jsxs("span",{className:"text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2",children:[bt.jsx($g,{size:16,className:"text-yellow-500"})," Bank"]}),bt.jsx("span",{className:"text-xl font-black text-yellow-500 font-mono",children:m})]}),bt.jsxs("div",{className:"flex justify-between items-center w-full",children:[bt.jsxs("span",{className:"text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2",children:["🛹 Hoverboards (x",v,")"]}),bt.jsx("button",{onClick:A,disabled:m<100,className:"pointer-events-auto bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 disabled:hover:bg-yellow-500 text-slate-900 font-black text-sm px-4 py-2 rounded-xl transition-colors active:scale-95",children:"Buy (100)"})]}),bt.jsxs("div",{className:"mt-3 flex justify-between",children:[bt.jsx("button",{onClick:()=>E(!0),className:"pointer-events-auto bg-slate-700 hover:bg-slate-600 text-white font-bold px-4 py-2 rounded-xl",children:"Open Shop"}),bt.jsx("div",{className:"text-sm text-slate-400",children:"Tap to customize skins"})]})]})]}),i==="START"&&bt.jsxs("div",{className:"mt-12 text-center w-full max-w-sm flex flex-col gap-4",children:[bt.jsxs("div",{className:"bg-slate-800 rounded-2xl p-4 border border-slate-700 w-full flex items-center gap-4 text-left",children:[bt.jsx("div",{className:`p-3 rounded-full ${T.completed?"bg-green-500/20 text-green-400":"bg-blue-500/20 text-blue-400"}`,children:T.completed?bt.jsx(dM,{size:24}):bt.jsx(SM,{size:24})}),bt.jsxs("div",{className:"flex-1",children:[bt.jsx("h3",{className:"text-sm font-bold text-slate-300 uppercase tracking-widest mb-1",children:T.completed?"Mission Complete!":"Daily Mission"}),bt.jsx("p",{className:"text-xs text-slate-400",children:T.completed?"Bonus 50 coins claimed":`Collect ${T.target} coins`})]}),!T.completed&&bt.jsxs("div",{className:"text-right",children:[bt.jsx("span",{className:"text-lg font-black text-white font-mono",children:T.progress}),bt.jsxs("span",{className:"text-sm text-slate-500 font-mono",children:["/",T.target]})]})]}),bt.jsxs("div",{className:"grid grid-cols-2 gap-4 text-white/50",children:[bt.jsx("div",{className:"bg-white/5 rounded-xl p-3 border border-white/5 font-medium text-sm",children:"⬆️ Swipe Up to Jump"}),bt.jsx("div",{className:"bg-white/5 rounded-xl p-3 border border-white/5 font-medium text-sm",children:"⬇️ Swipe Down to Slide"}),bt.jsx("div",{className:"bg-white/5 rounded-xl p-3 border border-white/5 font-medium text-sm",children:"⬅️ Swipe Left to switch"}),bt.jsx("div",{className:"bg-white/5 rounded-xl p-3 border border-white/5 font-medium text-sm",children:"➡️ Swipe Right to switch"})]}),bt.jsx("div",{className:"mt-4 bg-yellow-500/10 text-yellow-500/80 rounded-xl p-3 border border-yellow-500/20 font-medium text-sm w-full",children:"🛹 Double-tap screen to deploy hoverboard!"})]})]})]}),bt.jsx(KA,{visible:g,onClose:()=>E(!1),totalCoins:m,setTotalCoins:d,onSkinsUpdated:()=>{var P;return(P=t.current)==null?void 0:P.applySkins()}})]})}rM.createRoot(document.getElementById("root")).render(bt.jsx(JS.StrictMode,{children:bt.jsx($A,{})}));
