(()=>{var Kp=Object.create;var Ui=Object.defineProperty;var Jp=Object.getOwnPropertyDescriptor;var Wp=Object.getOwnPropertyNames;var $p=Object.getPrototypeOf,aL=Object.prototype.hasOwnProperty;var le=(a,e)=>()=>(e||a((e={exports:{}}).exports,e),e.exports);var eL=(a,e,t,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of Wp(e))!aL.call(a,u)&&u!==t&&Ui(a,u,{get:()=>e[u],enumerable:!(l=Jp(e,u))||l.enumerable});return a};var rt=(a,e,t)=>(t=a!=null?Kp($p(a)):{},eL(e||!a||!a.__esModule?Ui(t,"default",{value:a,enumerable:!0}):t,a));var Xi=le(W=>{"use strict";function Po(a,e){var t=a.length;a.push(e);a:for(;0<t;){var l=t-1>>>1,u=a[l];if(0<ef(u,e))a[l]=e,a[t]=u,t=l;else break a}}function ue(a){return a.length===0?null:a[0]}function lf(a){if(a.length===0)return null;var e=a[0],t=a.pop();if(t!==e){a[0]=t;a:for(var l=0,u=a.length,f=u>>>1;l<f;){var o=2*(l+1)-1,d=a[o],s=o+1,r=a[s];if(0>ef(d,t))s<u&&0>ef(r,d)?(a[l]=r,a[s]=t,l=s):(a[l]=d,a[o]=t,l=o);else if(s<u&&0>ef(r,t))a[l]=r,a[s]=t,l=s;else break a}}return e}function ef(a,e){var t=a.sortIndex-e.sortIndex;return t!==0?t:a.id-e.id}W.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(qi=performance,W.unstable_now=function(){return qi.now()}):(No=Date,Ei=No.now(),W.unstable_now=function(){return No.now()-Ei});var qi,No,Ei,pe=[],Ee=[],tL=1,_a=null,ga=3,Xo=!1,ql=!1,El=!1,Vo=!1,Fi=typeof setTimeout=="function"?setTimeout:null,Ni=typeof clearTimeout=="function"?clearTimeout:null,zi=typeof setImmediate<"u"?setImmediate:null;function tf(a){for(var e=ue(Ee);e!==null;){if(e.callback===null)lf(Ee);else if(e.startTime<=a)lf(Ee),e.sortIndex=e.expirationTime,Po(pe,e);else break;e=ue(Ee)}}function Zo(a){if(El=!1,tf(a),!ql)if(ue(pe)!==null)ql=!0,Ft||(Ft=!0,Ht());else{var e=ue(Ee);e!==null&&Yo(Zo,e.startTime-a)}}var Ft=!1,zl=-1,Gi=5,_i=-1;function Pi(){return Vo?!0:!(W.unstable_now()-_i<Gi)}function Go(){if(Vo=!1,Ft){var a=W.unstable_now();_i=a;var e=!0;try{a:{ql=!1,El&&(El=!1,Ni(zl),zl=-1),Xo=!0;var t=ga;try{e:{for(tf(a),_a=ue(pe);_a!==null&&!(_a.expirationTime>a&&Pi());){var l=_a.callback;if(typeof l=="function"){_a.callback=null,ga=_a.priorityLevel;var u=l(_a.expirationTime<=a);if(a=W.unstable_now(),typeof u=="function"){_a.callback=u,tf(a),e=!0;break e}_a===ue(pe)&&lf(pe),tf(a)}else lf(pe);_a=ue(pe)}if(_a!==null)e=!0;else{var f=ue(Ee);f!==null&&Yo(Zo,f.startTime-a),e=!1}}break a}finally{_a=null,ga=t,Xo=!1}e=void 0}}finally{e?Ht():Ft=!1}}}var Ht;typeof zi=="function"?Ht=function(){zi(Go)}:typeof MessageChannel<"u"?(_o=new MessageChannel,Hi=_o.port2,_o.port1.onmessage=Go,Ht=function(){Hi.postMessage(null)}):Ht=function(){Fi(Go,0)};var _o,Hi;function Yo(a,e){zl=Fi(function(){a(W.unstable_now())},e)}W.unstable_IdlePriority=5;W.unstable_ImmediatePriority=1;W.unstable_LowPriority=4;W.unstable_NormalPriority=3;W.unstable_Profiling=null;W.unstable_UserBlockingPriority=2;W.unstable_cancelCallback=function(a){a.callback=null};W.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Gi=0<a?Math.floor(1e3/a):5};W.unstable_getCurrentPriorityLevel=function(){return ga};W.unstable_next=function(a){switch(ga){case 1:case 2:case 3:var e=3;break;default:e=ga}var t=ga;ga=e;try{return a()}finally{ga=t}};W.unstable_requestPaint=function(){Vo=!0};W.unstable_runWithPriority=function(a,e){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var t=ga;ga=a;try{return e()}finally{ga=t}};W.unstable_scheduleCallback=function(a,e,t){var l=W.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,a){case 1:var u=-1;break;case 2:u=250;break;case 5:u=1073741823;break;case 4:u=1e4;break;default:u=5e3}return u=t+u,a={id:tL++,callback:e,priorityLevel:a,startTime:t,expirationTime:u,sortIndex:-1},t>l?(a.sortIndex=t,Po(Ee,a),ue(pe)===null&&a===ue(Ee)&&(El?(Ni(zl),zl=-1):El=!0,Yo(Zo,t-l))):(a.sortIndex=u,Po(pe,a),ql||Xo||(ql=!0,Ft||(Ft=!0,Ht()))),a};W.unstable_shouldYield=Pi;W.unstable_wrapCallback=function(a){var e=ga;return function(){var t=ga;ga=e;try{return a.apply(this,arguments)}finally{ga=t}}}});var Zi=le((xS,Vi)=>{"use strict";Vi.exports=Xi()});var ln=le(T=>{"use strict";var Ko=Symbol.for("react.transitional.element"),lL=Symbol.for("react.portal"),uL=Symbol.for("react.fragment"),fL=Symbol.for("react.strict_mode"),oL=Symbol.for("react.profiler"),dL=Symbol.for("react.consumer"),sL=Symbol.for("react.context"),iL=Symbol.for("react.forward_ref"),nL=Symbol.for("react.suspense"),rL=Symbol.for("react.memo"),Ji=Symbol.for("react.lazy"),cL=Symbol.for("react.activity"),Yi=Symbol.iterator;function mL(a){return a===null||typeof a!="object"?null:(a=Yi&&a[Yi]||a["@@iterator"],typeof a=="function"?a:null)}var Wi={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$i=Object.assign,an={};function Gt(a,e,t){this.props=a,this.context=e,this.refs=an,this.updater=t||Wi}Gt.prototype.isReactComponent={};Gt.prototype.setState=function(a,e){if(typeof a!="object"&&typeof a!="function"&&a!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,e,"setState")};Gt.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function en(){}en.prototype=Gt.prototype;function Jo(a,e,t){this.props=a,this.context=e,this.refs=an,this.updater=t||Wi}var Wo=Jo.prototype=new en;Wo.constructor=Jo;$i(Wo,Gt.prototype);Wo.isPureReactComponent=!0;var Qi=Array.isArray;function jo(){}var Q={H:null,A:null,T:null,S:null},tn=Object.prototype.hasOwnProperty;function $o(a,e,t){var l=t.ref;return{$$typeof:Ko,type:a,key:e,ref:l!==void 0?l:null,props:t}}function pL(a,e){return $o(a.type,e,a.props)}function ad(a){return typeof a=="object"&&a!==null&&a.$$typeof===Ko}function LL(a){var e={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(t){return e[t]})}var ji=/\/+/g;function Qo(a,e){return typeof a=="object"&&a!==null&&a.key!=null?LL(""+a.key):e.toString(36)}function hL(a){switch(a.status){case"fulfilled":return a.value;case"rejected":throw a.reason;default:switch(typeof a.status=="string"?a.then(jo,jo):(a.status="pending",a.then(function(e){a.status==="pending"&&(a.status="fulfilled",a.value=e)},function(e){a.status==="pending"&&(a.status="rejected",a.reason=e)})),a.status){case"fulfilled":return a.value;case"rejected":throw a.reason}}throw a}function Nt(a,e,t,l,u){var f=typeof a;(f==="undefined"||f==="boolean")&&(a=null);var o=!1;if(a===null)o=!0;else switch(f){case"bigint":case"string":case"number":o=!0;break;case"object":switch(a.$$typeof){case Ko:case lL:o=!0;break;case Ji:return o=a._init,Nt(o(a._payload),e,t,l,u)}}if(o)return u=u(a),o=l===""?"."+Qo(a,0):l,Qi(u)?(t="",o!=null&&(t=o.replace(ji,"$&/")+"/"),Nt(u,e,t,"",function(r){return r})):u!=null&&(ad(u)&&(u=pL(u,t+(u.key==null||a&&a.key===u.key?"":(""+u.key).replace(ji,"$&/")+"/")+o)),e.push(u)),1;o=0;var d=l===""?".":l+":";if(Qi(a))for(var s=0;s<a.length;s++)l=a[s],f=d+Qo(l,s),o+=Nt(l,e,t,f,u);else if(s=mL(a),typeof s=="function")for(a=s.call(a),s=0;!(l=a.next()).done;)l=l.value,f=d+Qo(l,s++),o+=Nt(l,e,t,f,u);else if(f==="object"){if(typeof a.then=="function")return Nt(hL(a),e,t,l,u);throw e=String(a),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function uf(a,e,t){if(a==null)return a;var l=[],u=0;return Nt(a,l,"","",function(f){return e.call(t,f,u++)}),l}function xL(a){if(a._status===-1){var e=a._result;e=e(),e.then(function(t){(a._status===0||a._status===-1)&&(a._status=1,a._result=t)},function(t){(a._status===0||a._status===-1)&&(a._status=2,a._result=t)}),a._status===-1&&(a._status=0,a._result=e)}if(a._status===1)return a._result.default;throw a._result}var Ki=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},SL={map:uf,forEach:function(a,e,t){uf(a,function(){e.apply(this,arguments)},t)},count:function(a){var e=0;return uf(a,function(){e++}),e},toArray:function(a){return uf(a,function(e){return e})||[]},only:function(a){if(!ad(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};T.Activity=cL;T.Children=SL;T.Component=Gt;T.Fragment=uL;T.Profiler=oL;T.PureComponent=Jo;T.StrictMode=fL;T.Suspense=nL;T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Q;T.__COMPILER_RUNTIME={__proto__:null,c:function(a){return Q.H.useMemoCache(a)}};T.cache=function(a){return function(){return a.apply(null,arguments)}};T.cacheSignal=function(){return null};T.cloneElement=function(a,e,t){if(a==null)throw Error("The argument must be a React element, but you passed "+a+".");var l=$i({},a.props),u=a.key;if(e!=null)for(f in e.key!==void 0&&(u=""+e.key),e)!tn.call(e,f)||f==="key"||f==="__self"||f==="__source"||f==="ref"&&e.ref===void 0||(l[f]=e[f]);var f=arguments.length-2;if(f===1)l.children=t;else if(1<f){for(var o=Array(f),d=0;d<f;d++)o[d]=arguments[d+2];l.children=o}return $o(a.type,u,l)};T.createContext=function(a){return a={$$typeof:sL,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null},a.Provider=a,a.Consumer={$$typeof:dL,_context:a},a};T.createElement=function(a,e,t){var l,u={},f=null;if(e!=null)for(l in e.key!==void 0&&(f=""+e.key),e)tn.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(u[l]=e[l]);var o=arguments.length-2;if(o===1)u.children=t;else if(1<o){for(var d=Array(o),s=0;s<o;s++)d[s]=arguments[s+2];u.children=d}if(a&&a.defaultProps)for(l in o=a.defaultProps,o)u[l]===void 0&&(u[l]=o[l]);return $o(a,f,u)};T.createRef=function(){return{current:null}};T.forwardRef=function(a){return{$$typeof:iL,render:a}};T.isValidElement=ad;T.lazy=function(a){return{$$typeof:Ji,_payload:{_status:-1,_result:a},_init:xL}};T.memo=function(a,e){return{$$typeof:rL,type:a,compare:e===void 0?null:e}};T.startTransition=function(a){var e=Q.T,t={};Q.T=t;try{var l=a(),u=Q.S;u!==null&&u(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(jo,Ki)}catch(f){Ki(f)}finally{e!==null&&t.types!==null&&(e.types=t.types),Q.T=e}};T.unstable_useCacheRefresh=function(){return Q.H.useCacheRefresh()};T.use=function(a){return Q.H.use(a)};T.useActionState=function(a,e,t){return Q.H.useActionState(a,e,t)};T.useCallback=function(a,e){return Q.H.useCallback(a,e)};T.useContext=function(a){return Q.H.useContext(a)};T.useDebugValue=function(){};T.useDeferredValue=function(a,e){return Q.H.useDeferredValue(a,e)};T.useEffect=function(a,e){return Q.H.useEffect(a,e)};T.useEffectEvent=function(a){return Q.H.useEffectEvent(a)};T.useId=function(){return Q.H.useId()};T.useImperativeHandle=function(a,e,t){return Q.H.useImperativeHandle(a,e,t)};T.useInsertionEffect=function(a,e){return Q.H.useInsertionEffect(a,e)};T.useLayoutEffect=function(a,e){return Q.H.useLayoutEffect(a,e)};T.useMemo=function(a,e){return Q.H.useMemo(a,e)};T.useOptimistic=function(a,e){return Q.H.useOptimistic(a,e)};T.useReducer=function(a,e,t){return Q.H.useReducer(a,e,t)};T.useRef=function(a){return Q.H.useRef(a)};T.useState=function(a){return Q.H.useState(a)};T.useSyncExternalStore=function(a,e,t){return Q.H.useSyncExternalStore(a,e,t)};T.useTransition=function(){return Q.H.useTransition()};T.version="19.2.6"});var ct=le((gS,un)=>{"use strict";un.exports=ln()});var on=le(Ia=>{"use strict";var gL=ct();function fn(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ze(){}var Ca={d:{f:ze,r:function(){throw Error(fn(522))},D:ze,C:ze,L:ze,m:ze,X:ze,S:ze,M:ze},p:0,findDOMNode:null},CL=Symbol.for("react.portal");function IL(a,e,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:CL,key:l==null?null:""+l,children:a,containerInfo:e,implementation:t}}var Hl=gL.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ff(a,e){if(a==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ia.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ca;Ia.createPortal=function(a,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(fn(299));return IL(a,e,null,t)};Ia.flushSync=function(a){var e=Hl.T,t=Ca.p;try{if(Hl.T=null,Ca.p=2,a)return a()}finally{Hl.T=e,Ca.p=t,Ca.d.f()}};Ia.preconnect=function(a,e){typeof a=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ca.d.C(a,e))};Ia.prefetchDNS=function(a){typeof a=="string"&&Ca.d.D(a)};Ia.preinit=function(a,e){if(typeof a=="string"&&e&&typeof e.as=="string"){var t=e.as,l=ff(t,e.crossOrigin),u=typeof e.integrity=="string"?e.integrity:void 0,f=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?Ca.d.S(a,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:u,fetchPriority:f}):t==="script"&&Ca.d.X(a,{crossOrigin:l,integrity:u,fetchPriority:f,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ia.preinitModule=function(a,e){if(typeof a=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=ff(e.as,e.crossOrigin);Ca.d.M(a,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Ca.d.M(a)};Ia.preload=function(a,e){if(typeof a=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,l=ff(t,e.crossOrigin);Ca.d.L(a,t,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ia.preloadModule=function(a,e){if(typeof a=="string")if(e){var t=ff(e.as,e.crossOrigin);Ca.d.m(a,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Ca.d.m(a)};Ia.requestFormReset=function(a){Ca.d.r(a)};Ia.unstable_batchedUpdates=function(a,e){return a(e)};Ia.useFormState=function(a,e,t){return Hl.H.useFormState(a,e,t)};Ia.useFormStatus=function(){return Hl.H.useHostTransitionStatus()};Ia.version="19.2.6"});var nn=le((IS,sn)=>{"use strict";function dn(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dn)}catch(a){console.error(a)}}dn(),sn.exports=on()});var yp=le(ko=>{"use strict";var na=Zi(),Er=ct(),yL=nn();function g(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zr(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function Au(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function Hr(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function Fr(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function rn(a){if(Au(a)!==a)throw Error(g(188))}function vL(a){var e=a.alternate;if(!e){if(e=Au(a),e===null)throw Error(g(188));return e!==a?null:a}for(var t=a,l=e;;){var u=t.return;if(u===null)break;var f=u.alternate;if(f===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===t)return rn(u),a;if(f===l)return rn(u),e;f=f.sibling}throw Error(g(188))}if(t.return!==l.return)t=u,l=f;else{for(var o=!1,d=u.child;d;){if(d===t){o=!0,t=u,l=f;break}if(d===l){o=!0,l=u,t=f;break}d=d.sibling}if(!o){for(d=f.child;d;){if(d===t){o=!0,t=f,l=u;break}if(d===l){o=!0,l=f,t=u;break}d=d.sibling}if(!o)throw Error(g(189))}}if(t.alternate!==l)throw Error(g(190))}if(t.tag!==3)throw Error(g(188));return t.stateNode.current===t?a:e}function Nr(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=Nr(a),e!==null)return e;a=a.sibling}return null}var J=Object.assign,AL=Symbol.for("react.element"),of=Symbol.for("react.transitional.element"),Zl=Symbol.for("react.portal"),Yt=Symbol.for("react.fragment"),Gr=Symbol.for("react.strict_mode"),Ud=Symbol.for("react.profiler"),_r=Symbol.for("react.consumer"),ye=Symbol.for("react.context"),Bs=Symbol.for("react.forward_ref"),qd=Symbol.for("react.suspense"),Ed=Symbol.for("react.suspense_list"),ws=Symbol.for("react.memo"),He=Symbol.for("react.lazy"),zd=Symbol.for("react.activity"),bL=Symbol.for("react.memo_cache_sentinel"),cn=Symbol.iterator;function Fl(a){return a===null||typeof a!="object"?null:(a=cn&&a[cn]||a["@@iterator"],typeof a=="function"?a:null)}var ML=Symbol.for("react.client.reference");function Hd(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ML?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case Yt:return"Fragment";case Ud:return"Profiler";case Gr:return"StrictMode";case qd:return"Suspense";case Ed:return"SuspenseList";case zd:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case Zl:return"Portal";case ye:return a.displayName||"Context";case _r:return(a._context.displayName||"Context")+".Consumer";case Bs:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case ws:return e=a.displayName||null,e!==null?e:Hd(a.type)||"Memo";case He:e=a._payload,a=a._init;try{return Hd(a(e))}catch{}}return null}var Yl=Array.isArray,M=Er.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,N=yL.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,St={pending:!1,data:null,method:null,action:null},Fd=[],Qt=-1;function ie(a){return{current:a}}function ma(a){0>Qt||(a.current=Fd[Qt],Fd[Qt]=null,Qt--)}function Y(a,e){Qt++,Fd[Qt]=a.current,a.current=e}var se=ie(null),nu=ie(null),je=ie(null),Nf=ie(null);function Gf(a,e){switch(Y(je,e),Y(nu,a),Y(se,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?gr(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=gr(e),a=sp(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}ma(se),Y(se,a)}function cl(){ma(se),ma(nu),ma(je)}function Nd(a){a.memoizedState!==null&&Y(Nf,a);var e=se.current,t=sp(e,a.type);e!==t&&(Y(nu,a),Y(se,t))}function _f(a){nu.current===a&&(ma(se),ma(nu)),Nf.current===a&&(ma(Nf),Iu._currentValue=St)}var ed,mn;function pt(a){if(ed===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ed=e&&e[1]||"",mn=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ed+a+mn}var td=!1;function ld(a,e){if(!a||td)return"";td=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(h){var c=h}Reflect.construct(a,[],L)}else{try{L.call()}catch(h){c=h}a.call(L.prototype)}}else{try{throw Error()}catch(h){c=h}(L=a())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(h){if(h&&c&&typeof h.stack=="string")return[h.stack,c.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=l.DetermineComponentFrameRoot(),o=f[0],d=f[1];if(o&&d){var s=o.split(`
`),r=d.split(`
`);for(u=l=0;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;for(;u<r.length&&!r[u].includes("DetermineComponentFrameRoot");)u++;if(l===s.length||u===r.length)for(l=s.length-1,u=r.length-1;1<=l&&0<=u&&s[l]!==r[u];)u--;for(;1<=l&&0<=u;l--,u--)if(s[l]!==r[u]){if(l!==1||u!==1)do if(l--,u--,0>u||s[l]!==r[u]){var x=`
`+s[l].replace(" at new "," at ");return a.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",a.displayName)),x}while(1<=l&&0<=u);break}}}finally{td=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?pt(t):""}function DL(a,e){switch(a.tag){case 26:case 27:case 5:return pt(a.type);case 16:return pt("Lazy");case 13:return a.child!==e&&e!==null?pt("Suspense Fallback"):pt("Suspense");case 19:return pt("SuspenseList");case 0:case 15:return ld(a.type,!1);case 11:return ld(a.type.render,!1);case 1:return ld(a.type,!0);case 31:return pt("Activity");default:return""}}function pn(a){try{var e="",t=null;do e+=DL(a,t),t=a,a=a.return;while(a);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Gd=Object.prototype.hasOwnProperty,Rs=na.unstable_scheduleCallback,ud=na.unstable_cancelCallback,TL=na.unstable_shouldYield,BL=na.unstable_requestPaint,Ea=na.unstable_now,wL=na.unstable_getCurrentPriorityLevel,Pr=na.unstable_ImmediatePriority,Xr=na.unstable_UserBlockingPriority,Pf=na.unstable_NormalPriority,RL=na.unstable_LowPriority,Vr=na.unstable_IdlePriority,kL=na.log,OL=na.unstable_setDisableYieldValue,bu=null,za=null;function Xe(a){if(typeof kL=="function"&&OL(a),za&&typeof za.setStrictMode=="function")try{za.setStrictMode(bu,a)}catch{}}var Ha=Math.clz32?Math.clz32:EL,UL=Math.log,qL=Math.LN2;function EL(a){return a>>>=0,a===0?32:31-(UL(a)/qL|0)|0}var df=256,sf=262144,nf=4194304;function Lt(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function ho(a,e,t){var l=a.pendingLanes;if(l===0)return 0;var u=0,f=a.suspendedLanes,o=a.pingedLanes;a=a.warmLanes;var d=l&134217727;return d!==0?(l=d&~f,l!==0?u=Lt(l):(o&=d,o!==0?u=Lt(o):t||(t=d&~a,t!==0&&(u=Lt(t))))):(d=l&~f,d!==0?u=Lt(d):o!==0?u=Lt(o):t||(t=l&~a,t!==0&&(u=Lt(t)))),u===0?0:e!==0&&e!==u&&(e&f)===0&&(f=u&-u,t=e&-e,f>=t||f===32&&(t&4194048)!==0)?e:u}function Mu(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function zL(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zr(){var a=nf;return nf<<=1,(nf&62914560)===0&&(nf=4194304),a}function fd(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Du(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function HL(a,e,t,l,u,f){var o=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var d=a.entanglements,s=a.expirationTimes,r=a.hiddenUpdates;for(t=o&~t;0<t;){var x=31-Ha(t),L=1<<x;d[x]=0,s[x]=-1;var c=r[x];if(c!==null)for(r[x]=null,x=0;x<c.length;x++){var h=c[x];h!==null&&(h.lane&=-536870913)}t&=~L}l!==0&&Yr(a,l,0),f!==0&&u===0&&a.tag!==0&&(a.suspendedLanes|=f&~(o&~e))}function Yr(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var l=31-Ha(e);a.entangledLanes|=e,a.entanglements[l]=a.entanglements[l]|1073741824|t&261930}function Qr(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var l=31-Ha(t),u=1<<l;u&e|a[l]&e&&(a[l]|=e),t&=~u}}function jr(a,e){var t=e&-e;return t=(t&42)!==0?1:ks(t),(t&(a.suspendedLanes|e))!==0?0:t}function ks(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Os(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Kr(){var a=N.p;return a!==0?a:(a=window.event,a===void 0?32:gp(a.type))}function Ln(a,e){var t=N.p;try{return N.p=a,e()}finally{N.p=t}}var st=Math.random().toString(36).slice(2),La="__reactFiber$"+st,Ba="__reactProps$"+st,vl="__reactContainer$"+st,_d="__reactEvents$"+st,FL="__reactListeners$"+st,NL="__reactHandles$"+st,hn="__reactResources$"+st,Tu="__reactMarker$"+st;function Us(a){delete a[La],delete a[Ba],delete a[_d],delete a[FL],delete a[NL]}function jt(a){var e=a[La];if(e)return e;for(var t=a.parentNode;t;){if(e=t[vl]||t[La]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=Ar(a);a!==null;){if(t=a[La])return t;a=Ar(a)}return e}a=t,t=a.parentNode}return null}function Al(a){if(a=a[La]||a[vl]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function Ql(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(g(33))}function fl(a){var e=a[hn];return e||(e=a[hn]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ca(a){a[Tu]=!0}var Jr=new Set,Wr={};function Tt(a,e){ml(a,e),ml(a+"Capture",e)}function ml(a,e){for(Wr[a]=e,a=0;a<e.length;a++)Jr.add(e[a])}var GL=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xn={},Sn={};function _L(a){return Gd.call(Sn,a)?!0:Gd.call(xn,a)?!1:GL.test(a)?Sn[a]=!0:(xn[a]=!0,!1)}function bf(a,e,t){if(_L(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function rf(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function Le(a,e,t,l){if(l===null)a.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+l)}}function Xa(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function $r(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function PL(a,e,t){var l=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,f=l.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return u.call(this)},set:function(o){t=""+o,f.call(this,o)}}),Object.defineProperty(a,e,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Pd(a){if(!a._valueTracker){var e=$r(a)?"checked":"value";a._valueTracker=PL(a,e,""+a[e])}}function ac(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return a&&(l=$r(a)?a.checked?"true":"false":a.value),a=l,a!==t?(e.setValue(a),!0):!1}function Xf(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var XL=/[\n"\\]/g;function Ya(a){return a.replace(XL,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Xd(a,e,t,l,u,f,o,d){a.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?a.type=o:a.removeAttribute("type"),e!=null?o==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Xa(e)):a.value!==""+Xa(e)&&(a.value=""+Xa(e)):o!=="submit"&&o!=="reset"||a.removeAttribute("value"),e!=null?Vd(a,o,Xa(e)):t!=null?Vd(a,o,Xa(t)):l!=null&&a.removeAttribute("value"),u==null&&f!=null&&(a.defaultChecked=!!f),u!=null&&(a.checked=u&&typeof u!="function"&&typeof u!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?a.name=""+Xa(d):a.removeAttribute("name")}function ec(a,e,t,l,u,f,o,d){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(a.type=f),e!=null||t!=null){if(!(f!=="submit"&&f!=="reset"||e!=null)){Pd(a);return}t=t!=null?""+Xa(t):"",e=e!=null?""+Xa(e):t,d||e===a.value||(a.value=e),a.defaultValue=e}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,a.checked=d?a.checked:!!l,a.defaultChecked=!!l,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(a.name=o),Pd(a)}function Vd(a,e,t){e==="number"&&Xf(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function ol(a,e,t,l){if(a=a.options,e){e={};for(var u=0;u<t.length;u++)e["$"+t[u]]=!0;for(t=0;t<a.length;t++)u=e.hasOwnProperty("$"+a[t].value),a[t].selected!==u&&(a[t].selected=u),u&&l&&(a[t].defaultSelected=!0)}else{for(t=""+Xa(t),e=null,u=0;u<a.length;u++){if(a[u].value===t){a[u].selected=!0,l&&(a[u].defaultSelected=!0);return}e!==null||a[u].disabled||(e=a[u])}e!==null&&(e.selected=!0)}}function tc(a,e,t){if(e!=null&&(e=""+Xa(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Xa(t):""}function lc(a,e,t,l){if(e==null){if(l!=null){if(t!=null)throw Error(g(92));if(Yl(l)){if(1<l.length)throw Error(g(93));l=l[0]}t=l}t==null&&(t=""),e=t}t=Xa(e),a.defaultValue=t,l=a.textContent,l===t&&l!==""&&l!==null&&(a.value=l),Pd(a)}function pl(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var VL=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gn(a,e,t){var l=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":l?a.setProperty(e,t):typeof t!="number"||t===0||VL.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function uc(a,e,t){if(e!=null&&typeof e!="object")throw Error(g(62));if(a=a.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?a.setProperty(l,""):l==="float"?a.cssFloat="":a[l]="");for(var u in e)l=e[u],e.hasOwnProperty(u)&&t[u]!==l&&gn(a,u,l)}else for(var f in e)e.hasOwnProperty(f)&&gn(a,f,e[f])}function qs(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ZL=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),YL=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mf(a){return YL.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function ve(){}var Zd=null;function Es(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Kt=null,dl=null;function Cn(a){var e=Al(a);if(e&&(a=e.stateNode)){var t=a[Ba]||null;a:switch(a=e.stateNode,e.type){case"input":if(Xd(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Ya(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var l=t[e];if(l!==a&&l.form===a.form){var u=l[Ba]||null;if(!u)throw Error(g(90));Xd(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(e=0;e<t.length;e++)l=t[e],l.form===a.form&&ac(l)}break a;case"textarea":tc(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&ol(a,!!t.multiple,e,!1)}}}var od=!1;function fc(a,e,t){if(od)return a(e,t);od=!0;try{var l=a(e);return l}finally{if(od=!1,(Kt!==null||dl!==null)&&(To(),Kt&&(e=Kt,a=dl,dl=Kt=null,Cn(e),a)))for(e=0;e<a.length;e++)Cn(a[e])}}function ru(a,e){var t=a.stateNode;if(t===null)return null;var l=t[Ba]||null;if(l===null)return null;t=l[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(a=a.type,l=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!l;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(g(231,e,typeof t));return t}var Te=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yd=!1;if(Te)try{_t={},Object.defineProperty(_t,"passive",{get:function(){Yd=!0}}),window.addEventListener("test",_t,_t),window.removeEventListener("test",_t,_t)}catch{Yd=!1}var _t,Ve=null,zs=null,Df=null;function oc(){if(Df)return Df;var a,e=zs,t=e.length,l,u="value"in Ve?Ve.value:Ve.textContent,f=u.length;for(a=0;a<t&&e[a]===u[a];a++);var o=t-a;for(l=1;l<=o&&e[t-l]===u[f-l];l++);return Df=u.slice(a,1<l?1-l:void 0)}function Tf(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function cf(){return!0}function In(){return!1}function wa(a){function e(t,l,u,f,o){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=f,this.target=o,this.currentTarget=null;for(var d in a)a.hasOwnProperty(d)&&(t=a[d],this[d]=t?t(f):f[d]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?cf:In,this.isPropagationStopped=In,this}return J(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=cf)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=cf)},persist:function(){},isPersistent:cf}),e}var Bt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xo=wa(Bt),Bu=J({},Bt,{view:0,detail:0}),QL=wa(Bu),dd,sd,Nl,So=J({},Bu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hs,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Nl&&(Nl&&a.type==="mousemove"?(dd=a.screenX-Nl.screenX,sd=a.screenY-Nl.screenY):sd=dd=0,Nl=a),dd)},movementY:function(a){return"movementY"in a?a.movementY:sd}}),yn=wa(So),jL=J({},So,{dataTransfer:0}),KL=wa(jL),JL=J({},Bu,{relatedTarget:0}),id=wa(JL),WL=J({},Bt,{animationName:0,elapsedTime:0,pseudoElement:0}),$L=wa(WL),ah=J({},Bt,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),eh=wa(ah),th=J({},Bt,{data:0}),vn=wa(th),lh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},uh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oh(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=fh[a])?!!e[a]:!1}function Hs(){return oh}var dh=J({},Bu,{key:function(a){if(a.key){var e=lh[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=Tf(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?uh[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hs,charCode:function(a){return a.type==="keypress"?Tf(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Tf(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),sh=wa(dh),ih=J({},So,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),An=wa(ih),nh=J({},Bu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hs}),rh=wa(nh),ch=J({},Bt,{propertyName:0,elapsedTime:0,pseudoElement:0}),mh=wa(ch),ph=J({},So,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Lh=wa(ph),hh=J({},Bt,{newState:0,oldState:0}),xh=wa(hh),Sh=[9,13,27,32],Fs=Te&&"CompositionEvent"in window,Jl=null;Te&&"documentMode"in document&&(Jl=document.documentMode);var gh=Te&&"TextEvent"in window&&!Jl,dc=Te&&(!Fs||Jl&&8<Jl&&11>=Jl),bn=" ",Mn=!1;function sc(a,e){switch(a){case"keyup":return Sh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ic(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Jt=!1;function Ch(a,e){switch(a){case"compositionend":return ic(e);case"keypress":return e.which!==32?null:(Mn=!0,bn);case"textInput":return a=e.data,a===bn&&Mn?null:a;default:return null}}function Ih(a,e){if(Jt)return a==="compositionend"||!Fs&&sc(a,e)?(a=oc(),Df=zs=Ve=null,Jt=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return dc&&e.locale!=="ko"?null:e.data;default:return null}}var yh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dn(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!yh[a.type]:e==="textarea"}function nc(a,e,t,l){Kt?dl?dl.push(l):dl=[l]:Kt=l,e=io(e,"onChange"),0<e.length&&(t=new xo("onChange","change",null,t,l),a.push({event:t,listeners:e}))}var Wl=null,cu=null;function vh(a){fp(a,0)}function go(a){var e=Ql(a);if(ac(e))return a}function Tn(a,e){if(a==="change")return e}var rc=!1;Te&&(Te?(pf="oninput"in document,pf||(nd=document.createElement("div"),nd.setAttribute("oninput","return;"),pf=typeof nd.oninput=="function"),mf=pf):mf=!1,rc=mf&&(!document.documentMode||9<document.documentMode));var mf,pf,nd;function Bn(){Wl&&(Wl.detachEvent("onpropertychange",cc),cu=Wl=null)}function cc(a){if(a.propertyName==="value"&&go(cu)){var e=[];nc(e,cu,a,Es(a)),fc(vh,e)}}function Ah(a,e,t){a==="focusin"?(Bn(),Wl=e,cu=t,Wl.attachEvent("onpropertychange",cc)):a==="focusout"&&Bn()}function bh(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return go(cu)}function Mh(a,e){if(a==="click")return go(e)}function Dh(a,e){if(a==="input"||a==="change")return go(e)}function Th(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Na=typeof Object.is=="function"?Object.is:Th;function mu(a,e){if(Na(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!Gd.call(e,u)||!Na(a[u],e[u]))return!1}return!0}function wn(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Rn(a,e){var t=wn(a);a=0;for(var l;t;){if(t.nodeType===3){if(l=a+t.textContent.length,a<=e&&l>=e)return{node:t,offset:e-a};a=l}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=wn(t)}}function mc(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?mc(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function pc(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Xf(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=Xf(a.document)}return e}function Ns(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Bh=Te&&"documentMode"in document&&11>=document.documentMode,Wt=null,Qd=null,$l=null,jd=!1;function kn(a,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;jd||Wt==null||Wt!==Xf(l)||(l=Wt,"selectionStart"in l&&Ns(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),$l&&mu($l,l)||($l=l,l=io(Qd,"onSelect"),0<l.length&&(e=new xo("onSelect","select",null,e,t),a.push({event:e,listeners:l}),e.target=Wt)))}function mt(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var $t={animationend:mt("Animation","AnimationEnd"),animationiteration:mt("Animation","AnimationIteration"),animationstart:mt("Animation","AnimationStart"),transitionrun:mt("Transition","TransitionRun"),transitionstart:mt("Transition","TransitionStart"),transitioncancel:mt("Transition","TransitionCancel"),transitionend:mt("Transition","TransitionEnd")},rd={},Lc={};Te&&(Lc=document.createElement("div").style,"AnimationEvent"in window||(delete $t.animationend.animation,delete $t.animationiteration.animation,delete $t.animationstart.animation),"TransitionEvent"in window||delete $t.transitionend.transition);function wt(a){if(rd[a])return rd[a];if(!$t[a])return a;var e=$t[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Lc)return rd[a]=e[t];return a}var hc=wt("animationend"),xc=wt("animationiteration"),Sc=wt("animationstart"),wh=wt("transitionrun"),Rh=wt("transitionstart"),kh=wt("transitioncancel"),gc=wt("transitionend"),Cc=new Map,Kd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Kd.push("scrollEnd");function ee(a,e){Cc.set(a,e),Tt(e,[a])}var Vf=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},Pa=[],al=0,Gs=0;function Co(){for(var a=al,e=Gs=al=0;e<a;){var t=Pa[e];Pa[e++]=null;var l=Pa[e];Pa[e++]=null;var u=Pa[e];Pa[e++]=null;var f=Pa[e];if(Pa[e++]=null,l!==null&&u!==null){var o=l.pending;o===null?u.next=u:(u.next=o.next,o.next=u),l.pending=u}f!==0&&Ic(t,u,f)}}function Io(a,e,t,l){Pa[al++]=a,Pa[al++]=e,Pa[al++]=t,Pa[al++]=l,Gs|=l,a.lanes|=l,a=a.alternate,a!==null&&(a.lanes|=l)}function _s(a,e,t,l){return Io(a,e,t,l),Zf(a)}function Rt(a,e){return Io(a,null,null,e),Zf(a)}function Ic(a,e,t){a.lanes|=t;var l=a.alternate;l!==null&&(l.lanes|=t);for(var u=!1,f=a.return;f!==null;)f.childLanes|=t,l=f.alternate,l!==null&&(l.childLanes|=t),f.tag===22&&(a=f.stateNode,a===null||a._visibility&1||(u=!0)),a=f,f=f.return;return a.tag===3?(f=a.stateNode,u&&e!==null&&(u=31-Ha(t),a=f.hiddenUpdates,l=a[u],l===null?a[u]=[e]:l.push(e),e.lane=t|536870912),f):null}function Zf(a){if(50<su)throw su=0,xs=null,Error(g(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var el={};function Oh(a,e,t,l){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ua(a,e,t,l){return new Oh(a,e,t,l)}function Ps(a){return a=a.prototype,!(!a||!a.isReactComponent)}function be(a,e){var t=a.alternate;return t===null?(t=Ua(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function yc(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Bf(a,e,t,l,u,f){var o=0;if(l=a,typeof a=="function")Ps(a)&&(o=1);else if(typeof a=="string")o=Ex(a,t,se.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case zd:return a=Ua(31,t,e,u),a.elementType=zd,a.lanes=f,a;case Yt:return gt(t.children,u,f,e);case Gr:o=8,u|=24;break;case Ud:return a=Ua(12,t,e,u|2),a.elementType=Ud,a.lanes=f,a;case qd:return a=Ua(13,t,e,u),a.elementType=qd,a.lanes=f,a;case Ed:return a=Ua(19,t,e,u),a.elementType=Ed,a.lanes=f,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ye:o=10;break a;case _r:o=9;break a;case Bs:o=11;break a;case ws:o=14;break a;case He:o=16,l=null;break a}o=29,t=Error(g(130,a===null?"null":typeof a,"")),l=null}return e=Ua(o,t,e,u),e.elementType=a,e.type=l,e.lanes=f,e}function gt(a,e,t,l){return a=Ua(7,a,l,e),a.lanes=t,a}function cd(a,e,t){return a=Ua(6,a,null,e),a.lanes=t,a}function vc(a){var e=Ua(18,null,null,0);return e.stateNode=a,e}function md(a,e,t){return e=Ua(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var On=new WeakMap;function Qa(a,e){if(typeof a=="object"&&a!==null){var t=On.get(a);return t!==void 0?t:(e={value:a,source:e,stack:pn(e)},On.set(a,e),e)}return{value:a,source:e,stack:pn(e)}}var tl=[],ll=0,Yf=null,pu=0,Va=[],Za=0,ut=null,fe=1,oe="";function Ce(a,e){tl[ll++]=pu,tl[ll++]=Yf,Yf=a,pu=e}function Ac(a,e,t){Va[Za++]=fe,Va[Za++]=oe,Va[Za++]=ut,ut=a;var l=fe;a=oe;var u=32-Ha(l)-1;l&=~(1<<u),t+=1;var f=32-Ha(e)+u;if(30<f){var o=u-u%5;f=(l&(1<<o)-1).toString(32),l>>=o,u-=o,fe=1<<32-Ha(e)+u|t<<u|l,oe=f+a}else fe=1<<f|t<<u|l,oe=a}function Xs(a){a.return!==null&&(Ce(a,1),Ac(a,1,0))}function Vs(a){for(;a===Yf;)Yf=tl[--ll],tl[ll]=null,pu=tl[--ll],tl[ll]=null;for(;a===ut;)ut=Va[--Za],Va[Za]=null,oe=Va[--Za],Va[Za]=null,fe=Va[--Za],Va[Za]=null}function bc(a,e){Va[Za++]=fe,Va[Za++]=oe,Va[Za++]=ut,fe=e.id,oe=e.overflow,ut=a}var ha=null,K=null,z=!1,Ke=null,ja=!1,Jd=Error(g(519));function ft(a){var e=Error(g(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lu(Qa(e,a)),Jd}function Un(a){var e=a.stateNode,t=a.type,l=a.memoizedProps;switch(e[La]=a,e[Ba]=l,t){case"dialog":R("cancel",e),R("close",e);break;case"iframe":case"object":case"embed":R("load",e);break;case"video":case"audio":for(t=0;t<gu.length;t++)R(gu[t],e);break;case"source":R("error",e);break;case"img":case"image":case"link":R("error",e),R("load",e);break;case"details":R("toggle",e);break;case"input":R("invalid",e),ec(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":R("invalid",e);break;case"textarea":R("invalid",e),lc(e,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||l.suppressHydrationWarning===!0||dp(e.textContent,t)?(l.popover!=null&&(R("beforetoggle",e),R("toggle",e)),l.onScroll!=null&&R("scroll",e),l.onScrollEnd!=null&&R("scrollend",e),l.onClick!=null&&(e.onclick=ve),e=!0):e=!1,e||ft(a,!0)}function qn(a){for(ha=a.return;ha;)switch(ha.tag){case 5:case 31:case 13:ja=!1;return;case 27:case 3:ja=!0;return;default:ha=ha.return}}function Pt(a){if(a!==ha)return!1;if(!z)return qn(a),z=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||ys(a.type,a.memoizedProps)),t=!t),t&&K&&ft(a),qn(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(g(317));K=vr(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(g(317));K=vr(a)}else e===27?(e=K,it(a.type)?(a=Ms,Ms=null,K=a):K=e):K=ha?Ja(a.stateNode.nextSibling):null;return!0}function vt(){K=ha=null,z=!1}function pd(){var a=Ke;return a!==null&&(Da===null?Da=a:Da.push.apply(Da,a),Ke=null),a}function Lu(a){Ke===null?Ke=[a]:Ke.push(a)}var Wd=ie(null),kt=null,Ae=null;function Ne(a,e,t){Y(Wd,e._currentValue),e._currentValue=t}function Me(a){a._currentValue=Wd.current,ma(Wd)}function $d(a,e,t){for(;a!==null;){var l=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),a===t)break;a=a.return}}function as(a,e,t,l){var u=a.child;for(u!==null&&(u.return=a);u!==null;){var f=u.dependencies;if(f!==null){var o=u.child;f=f.firstContext;a:for(;f!==null;){var d=f;f=u;for(var s=0;s<e.length;s++)if(d.context===e[s]){f.lanes|=t,d=f.alternate,d!==null&&(d.lanes|=t),$d(f.return,t,a),l||(o=null);break a}f=d.next}}else if(u.tag===18){if(o=u.return,o===null)throw Error(g(341));o.lanes|=t,f=o.alternate,f!==null&&(f.lanes|=t),$d(o,t,a),o=null}else o=u.child;if(o!==null)o.return=u;else for(o=u;o!==null;){if(o===a){o=null;break}if(u=o.sibling,u!==null){u.return=o.return,o=u;break}o=o.return}u=o}}function bl(a,e,t,l){a=null;for(var u=e,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var o=u.alternate;if(o===null)throw Error(g(387));if(o=o.memoizedProps,o!==null){var d=u.type;Na(u.pendingProps.value,o.value)||(a!==null?a.push(d):a=[d])}}else if(u===Nf.current){if(o=u.alternate,o===null)throw Error(g(387));o.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(a!==null?a.push(Iu):a=[Iu])}u=u.return}a!==null&&as(e,a,t,l),e.flags|=262144}function Qf(a){for(a=a.firstContext;a!==null;){if(!Na(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function At(a){kt=a,Ae=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function xa(a){return Mc(kt,a)}function Lf(a,e){return kt===null&&At(a),Mc(a,e)}function Mc(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Ae===null){if(a===null)throw Error(g(308));Ae=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else Ae=Ae.next=e;return t}var Uh=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,l){a.push(l)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},qh=na.unstable_scheduleCallback,Eh=na.unstable_NormalPriority,da={$$typeof:ye,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zs(){return{controller:new Uh,data:new Map,refCount:0}}function wu(a){a.refCount--,a.refCount===0&&qh(Eh,function(){a.controller.abort()})}var au=null,es=0,Ll=0,sl=null;function zh(a,e){if(au===null){var t=au=[];es=0,Ll=xi(),sl={status:"pending",value:void 0,then:function(l){t.push(l)}}}return es++,e.then(En,En),e}function En(){if(--es===0&&au!==null){sl!==null&&(sl.status="fulfilled");var a=au;au=null,Ll=0,sl=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Hh(a,e){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return a.then(function(){l.status="fulfilled",l.value=e;for(var u=0;u<t.length;u++)(0,t[u])(e)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var zn=M.S;M.S=function(a,e){Nm=Ea(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&zh(a,e),zn!==null&&zn(a,e)};var Ct=ie(null);function Ys(){var a=Ct.current;return a!==null?a:V.pooledCache}function wf(a,e){e===null?Y(Ct,Ct.current):Y(Ct,e.pool)}function Dc(){var a=Ys();return a===null?null:{parent:da._currentValue,pool:a}}var Ml=Error(g(460)),Qs=Error(g(474)),yo=Error(g(542)),jf={then:function(){}};function Hn(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Tc(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(ve,ve),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Nn(a),a;default:if(typeof e.status=="string")e.then(ve,ve);else{if(a=V,a!==null&&100<a.shellSuspendCounter)throw Error(g(482));a=e,a.status="pending",a.then(function(l){if(e.status==="pending"){var u=e;u.status="fulfilled",u.value=l}},function(l){if(e.status==="pending"){var u=e;u.status="rejected",u.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Nn(a),a}throw It=e,Ml}}function ht(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(It=t,Ml):t}}var It=null;function Fn(){if(It===null)throw Error(g(459));var a=It;return It=null,a}function Nn(a){if(a===Ml||a===yo)throw Error(g(483))}var il=null,hu=0;function hf(a){var e=hu;return hu+=1,il===null&&(il=[]),Tc(il,a,e)}function Gl(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function xf(a,e){throw e.$$typeof===AL?Error(g(525)):(a=Object.prototype.toString.call(e),Error(g(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function Bc(a){function e(n,i){if(a){var p=n.deletions;p===null?(n.deletions=[i],n.flags|=16):p.push(i)}}function t(n,i){if(!a)return null;for(;i!==null;)e(n,i),i=i.sibling;return null}function l(n){for(var i=new Map;n!==null;)n.key!==null?i.set(n.key,n):i.set(n.index,n),n=n.sibling;return i}function u(n,i){return n=be(n,i),n.index=0,n.sibling=null,n}function f(n,i,p){return n.index=p,a?(p=n.alternate,p!==null?(p=p.index,p<i?(n.flags|=67108866,i):p):(n.flags|=67108866,i)):(n.flags|=1048576,i)}function o(n){return a&&n.alternate===null&&(n.flags|=67108866),n}function d(n,i,p,S){return i===null||i.tag!==6?(i=cd(p,n.mode,S),i.return=n,i):(i=u(i,p),i.return=n,i)}function s(n,i,p,S){var A=p.type;return A===Yt?x(n,i,p.props.children,S,p.key):i!==null&&(i.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===He&&ht(A)===i.type)?(i=u(i,p.props),Gl(i,p),i.return=n,i):(i=Bf(p.type,p.key,p.props,null,n.mode,S),Gl(i,p),i.return=n,i)}function r(n,i,p,S){return i===null||i.tag!==4||i.stateNode.containerInfo!==p.containerInfo||i.stateNode.implementation!==p.implementation?(i=md(p,n.mode,S),i.return=n,i):(i=u(i,p.children||[]),i.return=n,i)}function x(n,i,p,S,A){return i===null||i.tag!==7?(i=gt(p,n.mode,S,A),i.return=n,i):(i=u(i,p),i.return=n,i)}function L(n,i,p){if(typeof i=="string"&&i!==""||typeof i=="number"||typeof i=="bigint")return i=cd(""+i,n.mode,p),i.return=n,i;if(typeof i=="object"&&i!==null){switch(i.$$typeof){case of:return p=Bf(i.type,i.key,i.props,null,n.mode,p),Gl(p,i),p.return=n,p;case Zl:return i=md(i,n.mode,p),i.return=n,i;case He:return i=ht(i),L(n,i,p)}if(Yl(i)||Fl(i))return i=gt(i,n.mode,p,null),i.return=n,i;if(typeof i.then=="function")return L(n,hf(i),p);if(i.$$typeof===ye)return L(n,Lf(n,i),p);xf(n,i)}return null}function c(n,i,p,S){var A=i!==null?i.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return A!==null?null:d(n,i,""+p,S);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case of:return p.key===A?s(n,i,p,S):null;case Zl:return p.key===A?r(n,i,p,S):null;case He:return p=ht(p),c(n,i,p,S)}if(Yl(p)||Fl(p))return A!==null?null:x(n,i,p,S,null);if(typeof p.then=="function")return c(n,i,hf(p),S);if(p.$$typeof===ye)return c(n,i,Lf(n,p),S);xf(n,p)}return null}function h(n,i,p,S,A){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return n=n.get(p)||null,d(i,n,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case of:return n=n.get(S.key===null?p:S.key)||null,s(i,n,S,A);case Zl:return n=n.get(S.key===null?p:S.key)||null,r(i,n,S,A);case He:return S=ht(S),h(n,i,p,S,A)}if(Yl(S)||Fl(S))return n=n.get(p)||null,x(i,n,S,A,null);if(typeof S.then=="function")return h(n,i,p,hf(S),A);if(S.$$typeof===ye)return h(n,i,p,Lf(i,S),A);xf(i,S)}return null}function v(n,i,p,S){for(var A=null,I=null,y=i,D=i=0,w=null;y!==null&&D<p.length;D++){y.index>D?(w=y,y=null):w=y.sibling;var q=c(n,y,p[D],S);if(q===null){y===null&&(y=w);break}a&&y&&q.alternate===null&&e(n,y),i=f(q,i,D),I===null?A=q:I.sibling=q,I=q,y=w}if(D===p.length)return t(n,y),z&&Ce(n,D),A;if(y===null){for(;D<p.length;D++)y=L(n,p[D],S),y!==null&&(i=f(y,i,D),I===null?A=y:I.sibling=y,I=y);return z&&Ce(n,D),A}for(y=l(y);D<p.length;D++)w=h(y,n,D,p[D],S),w!==null&&(a&&w.alternate!==null&&y.delete(w.key===null?D:w.key),i=f(w,i,D),I===null?A=w:I.sibling=w,I=w);return a&&y.forEach(function(Ra){return e(n,Ra)}),z&&Ce(n,D),A}function b(n,i,p,S){if(p==null)throw Error(g(151));for(var A=null,I=null,y=i,D=i=0,w=null,q=p.next();y!==null&&!q.done;D++,q=p.next()){y.index>D?(w=y,y=null):w=y.sibling;var Ra=c(n,y,q.value,S);if(Ra===null){y===null&&(y=w);break}a&&y&&Ra.alternate===null&&e(n,y),i=f(Ra,i,D),I===null?A=Ra:I.sibling=Ra,I=Ra,y=w}if(q.done)return t(n,y),z&&Ce(n,D),A;if(y===null){for(;!q.done;D++,q=p.next())q=L(n,q.value,S),q!==null&&(i=f(q,i,D),I===null?A=q:I.sibling=q,I=q);return z&&Ce(n,D),A}for(y=l(y);!q.done;D++,q=p.next())q=h(y,n,D,q.value,S),q!==null&&(a&&q.alternate!==null&&y.delete(q.key===null?D:q.key),i=f(q,i,D),I===null?A=q:I.sibling=q,I=q);return a&&y.forEach(function(va){return e(n,va)}),z&&Ce(n,D),A}function O(n,i,p,S){if(typeof p=="object"&&p!==null&&p.type===Yt&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case of:a:{for(var A=p.key;i!==null;){if(i.key===A){if(A=p.type,A===Yt){if(i.tag===7){t(n,i.sibling),S=u(i,p.props.children),S.return=n,n=S;break a}}else if(i.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===He&&ht(A)===i.type){t(n,i.sibling),S=u(i,p.props),Gl(S,p),S.return=n,n=S;break a}t(n,i);break}else e(n,i);i=i.sibling}p.type===Yt?(S=gt(p.props.children,n.mode,S,p.key),S.return=n,n=S):(S=Bf(p.type,p.key,p.props,null,n.mode,S),Gl(S,p),S.return=n,n=S)}return o(n);case Zl:a:{for(A=p.key;i!==null;){if(i.key===A)if(i.tag===4&&i.stateNode.containerInfo===p.containerInfo&&i.stateNode.implementation===p.implementation){t(n,i.sibling),S=u(i,p.children||[]),S.return=n,n=S;break a}else{t(n,i);break}else e(n,i);i=i.sibling}S=md(p,n.mode,S),S.return=n,n=S}return o(n);case He:return p=ht(p),O(n,i,p,S)}if(Yl(p))return v(n,i,p,S);if(Fl(p)){if(A=Fl(p),typeof A!="function")throw Error(g(150));return p=A.call(p),b(n,i,p,S)}if(typeof p.then=="function")return O(n,i,hf(p),S);if(p.$$typeof===ye)return O(n,i,Lf(n,p),S);xf(n,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,i!==null&&i.tag===6?(t(n,i.sibling),S=u(i,p),S.return=n,n=S):(t(n,i),S=cd(p,n.mode,S),S.return=n,n=S),o(n)):t(n,i)}return function(n,i,p,S){try{hu=0;var A=O(n,i,p,S);return il=null,A}catch(y){if(y===Ml||y===yo)throw y;var I=Ua(29,y,null,n.mode);return I.lanes=S,I.return=n,I}}}var bt=Bc(!0),wc=Bc(!1),Fe=!1;function js(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ts(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Je(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function We(a,e,t){var l=a.updateQueue;if(l===null)return null;if(l=l.shared,(F&2)!==0){var u=l.pending;return u===null?e.next=e:(e.next=u.next,u.next=e),l.pending=e,e=Zf(a),Ic(a,null,t),e}return Io(a,l,e,t),Zf(a)}function eu(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,Qr(a,t)}}function Ld(a,e){var t=a.updateQueue,l=a.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,f=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};f===null?u=f=o:f=f.next=o,t=t.next}while(t!==null);f===null?u=f=e:f=f.next=e}else u=f=e;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:l.shared,callbacks:l.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var ls=!1;function tu(){if(ls){var a=sl;if(a!==null)throw a}}function lu(a,e,t,l){ls=!1;var u=a.updateQueue;Fe=!1;var f=u.firstBaseUpdate,o=u.lastBaseUpdate,d=u.shared.pending;if(d!==null){u.shared.pending=null;var s=d,r=s.next;s.next=null,o===null?f=r:o.next=r,o=s;var x=a.alternate;x!==null&&(x=x.updateQueue,d=x.lastBaseUpdate,d!==o&&(d===null?x.firstBaseUpdate=r:d.next=r,x.lastBaseUpdate=s))}if(f!==null){var L=u.baseState;o=0,x=r=s=null,d=f;do{var c=d.lane&-536870913,h=c!==d.lane;if(h?(U&c)===c:(l&c)===c){c!==0&&c===Ll&&(ls=!0),x!==null&&(x=x.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});a:{var v=a,b=d;c=e;var O=t;switch(b.tag){case 1:if(v=b.payload,typeof v=="function"){L=v.call(O,L,c);break a}L=v;break a;case 3:v.flags=v.flags&-65537|128;case 0:if(v=b.payload,c=typeof v=="function"?v.call(O,L,c):v,c==null)break a;L=J({},L,c);break a;case 2:Fe=!0}}c=d.callback,c!==null&&(a.flags|=64,h&&(a.flags|=8192),h=u.callbacks,h===null?u.callbacks=[c]:h.push(c))}else h={lane:c,tag:d.tag,payload:d.payload,callback:d.callback,next:null},x===null?(r=x=h,s=L):x=x.next=h,o|=c;if(d=d.next,d===null){if(d=u.shared.pending,d===null)break;h=d,d=h.next,h.next=null,u.lastBaseUpdate=h,u.shared.pending=null}}while(!0);x===null&&(s=L),u.baseState=s,u.firstBaseUpdate=r,u.lastBaseUpdate=x,f===null&&(u.shared.lanes=0),dt|=o,a.lanes=o,a.memoizedState=L}}function Rc(a,e){if(typeof a!="function")throw Error(g(191,a));a.call(e)}function kc(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)Rc(t[a],e)}var hl=ie(null),Kf=ie(0);function Gn(a,e){a=ke,Y(Kf,a),Y(hl,e),ke=a|e.baseLanes}function us(){Y(Kf,ke),Y(hl,hl.current)}function Ks(){ke=Kf.current,ma(hl),ma(Kf)}var Ga=ie(null),Ka=null;function Ge(a){var e=a.alternate;Y(la,la.current&1),Y(Ga,a),Ka===null&&(e===null||hl.current!==null||e.memoizedState!==null)&&(Ka=a)}function fs(a){Y(la,la.current),Y(Ga,a),Ka===null&&(Ka=a)}function Oc(a){a.tag===22?(Y(la,la.current),Y(Ga,a),Ka===null&&(Ka=a)):_e(a)}function _e(){Y(la,la.current),Y(Ga,Ga.current)}function Oa(a){ma(Ga),Ka===a&&(Ka=null),ma(la)}var la=ie(0);function Jf(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||As(t)||bs(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Be=0,B=null,X=null,fa=null,Wf=!1,nl=!1,Mt=!1,$f=0,xu=0,rl=null,Fh=0;function aa(){throw Error(g(321))}function Js(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!Na(a[t],e[t]))return!1;return!0}function Ws(a,e,t,l,u,f){return Be=f,B=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,M.H=a===null||a.memoizedState===null?nm:ii,Mt=!1,f=t(l,u),Mt=!1,nl&&(f=qc(e,t,l,u)),Uc(a),f}function Uc(a){M.H=Su;var e=X!==null&&X.next!==null;if(Be=0,fa=X=B=null,Wf=!1,xu=0,rl=null,e)throw Error(g(300));a===null||sa||(a=a.dependencies,a!==null&&Qf(a)&&(sa=!0))}function qc(a,e,t,l){B=a;var u=0;do{if(nl&&(rl=null),xu=0,nl=!1,25<=u)throw Error(g(301));if(u+=1,fa=X=null,a.updateQueue!=null){var f=a.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}M.H=rm,f=e(t,l)}while(nl);return f}function Nh(){var a=M.H,e=a.useState()[0];return e=typeof e.then=="function"?Ru(e):e,a=a.useState()[0],(X!==null?X.memoizedState:null)!==a&&(B.flags|=1024),e}function $s(){var a=$f!==0;return $f=0,a}function ai(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function ei(a){if(Wf){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}Wf=!1}Be=0,fa=X=B=null,nl=!1,xu=$f=0,rl=null}function ya(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fa===null?B.memoizedState=fa=a:fa=fa.next=a,fa}function ua(){if(X===null){var a=B.alternate;a=a!==null?a.memoizedState:null}else a=X.next;var e=fa===null?B.memoizedState:fa.next;if(e!==null)fa=e,X=a;else{if(a===null)throw B.alternate===null?Error(g(467)):Error(g(310));X=a,a={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},fa===null?B.memoizedState=fa=a:fa=fa.next=a}return fa}function vo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ru(a){var e=xu;return xu+=1,rl===null&&(rl=[]),a=Tc(rl,a,e),e=B,(fa===null?e.memoizedState:fa.next)===null&&(e=e.alternate,M.H=e===null||e.memoizedState===null?nm:ii),a}function Ao(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return Ru(a);if(a.$$typeof===ye)return xa(a)}throw Error(g(438,String(a)))}function ti(a){var e=null,t=B.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var l=B.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(u){return u.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=vo(),B.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),l=0;l<a;l++)t[l]=bL;return e.index++,t}function we(a,e){return typeof e=="function"?e(a):e}function Rf(a){var e=ua();return li(e,X,a)}function li(a,e,t){var l=a.queue;if(l===null)throw Error(g(311));l.lastRenderedReducer=t;var u=a.baseQueue,f=l.pending;if(f!==null){if(u!==null){var o=u.next;u.next=f.next,f.next=o}e.baseQueue=u=f,l.pending=null}if(f=a.baseState,u===null)a.memoizedState=f;else{e=u.next;var d=o=null,s=null,r=e,x=!1;do{var L=r.lane&-536870913;if(L!==r.lane?(U&L)===L:(Be&L)===L){var c=r.revertLane;if(c===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),L===Ll&&(x=!0);else if((Be&c)===c){r=r.next,c===Ll&&(x=!0);continue}else L={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},s===null?(d=s=L,o=f):s=s.next=L,B.lanes|=c,dt|=c;L=r.action,Mt&&t(f,L),f=r.hasEagerState?r.eagerState:t(f,L)}else c={lane:L,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},s===null?(d=s=c,o=f):s=s.next=c,B.lanes|=L,dt|=L;r=r.next}while(r!==null&&r!==e);if(s===null?o=f:s.next=d,!Na(f,a.memoizedState)&&(sa=!0,x&&(t=sl,t!==null)))throw t;a.memoizedState=f,a.baseState=o,a.baseQueue=s,l.lastRenderedState=f}return u===null&&(l.lanes=0),[a.memoizedState,l.dispatch]}function hd(a){var e=ua(),t=e.queue;if(t===null)throw Error(g(311));t.lastRenderedReducer=a;var l=t.dispatch,u=t.pending,f=e.memoizedState;if(u!==null){t.pending=null;var o=u=u.next;do f=a(f,o.action),o=o.next;while(o!==u);Na(f,e.memoizedState)||(sa=!0),e.memoizedState=f,e.baseQueue===null&&(e.baseState=f),t.lastRenderedState=f}return[f,l]}function Ec(a,e,t){var l=B,u=ua(),f=z;if(f){if(t===void 0)throw Error(g(407));t=t()}else t=e();var o=!Na((X||u).memoizedState,t);if(o&&(u.memoizedState=t,sa=!0),u=u.queue,ui(Fc.bind(null,l,u,a),[a]),u.getSnapshot!==e||o||fa!==null&&fa.memoizedState.tag&1){if(l.flags|=2048,xl(9,{destroy:void 0},Hc.bind(null,l,u,t,e),null),V===null)throw Error(g(349));f||(Be&127)!==0||zc(l,e,t)}return t}function zc(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=B.updateQueue,e===null?(e=vo(),B.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function Hc(a,e,t,l){e.value=t,e.getSnapshot=l,Nc(e)&&Gc(a)}function Fc(a,e,t){return t(function(){Nc(e)&&Gc(a)})}function Nc(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!Na(a,t)}catch{return!0}}function Gc(a){var e=Rt(a,2);e!==null&&Ta(e,a,2)}function os(a){var e=ya();if(typeof a=="function"){var t=a;if(a=t(),Mt){Xe(!0);try{t()}finally{Xe(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:we,lastRenderedState:a},e}function _c(a,e,t,l){return a.baseState=t,li(a,X,typeof l=="function"?l:we)}function Gh(a,e,t,l,u){if(Mo(a))throw Error(g(485));if(a=e.action,a!==null){var f={payload:u,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){f.listeners.push(o)}};M.T!==null?t(!0):f.isTransition=!1,l(f),t=e.pending,t===null?(f.next=e.pending=f,Pc(e,f)):(f.next=t.next,e.pending=t.next=f)}}function Pc(a,e){var t=e.action,l=e.payload,u=a.state;if(e.isTransition){var f=M.T,o={};M.T=o;try{var d=t(u,l),s=M.S;s!==null&&s(o,d),_n(a,e,d)}catch(r){ds(a,e,r)}finally{f!==null&&o.types!==null&&(f.types=o.types),M.T=f}}else try{f=t(u,l),_n(a,e,f)}catch(r){ds(a,e,r)}}function _n(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Pn(a,e,l)},function(l){return ds(a,e,l)}):Pn(a,e,t)}function Pn(a,e,t){e.status="fulfilled",e.value=t,Xc(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,Pc(a,t)))}function ds(a,e,t){var l=a.pending;if(a.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=t,Xc(e),e=e.next;while(e!==l)}a.action=null}function Xc(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function Vc(a,e){return e}function Xn(a,e){if(z){var t=V.formState;if(t!==null){a:{var l=B;if(z){if(K){e:{for(var u=K,f=ja;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ja(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){K=Ja(u.nextSibling),l=u.data==="F!";break a}}ft(l)}l=!1}l&&(e=t[0])}}return t=ya(),t.memoizedState=t.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vc,lastRenderedState:e},t.queue=l,t=dm.bind(null,B,l),l.dispatch=t,l=os(!1),f=si.bind(null,B,!1,l.queue),l=ya(),u={state:e,dispatch:null,action:a,pending:null},l.queue=u,t=Gh.bind(null,B,u,f,t),u.dispatch=t,l.memoizedState=a,[e,t,!1]}function Vn(a){var e=ua();return Zc(e,X,a)}function Zc(a,e,t){if(e=li(a,e,Vc)[0],a=Rf(we)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Ru(e)}catch(o){throw o===Ml?yo:o}else l=e;e=ua();var u=e.queue,f=u.dispatch;return t!==e.memoizedState&&(B.flags|=2048,xl(9,{destroy:void 0},_h.bind(null,u,t),null)),[l,f,a]}function _h(a,e){a.action=e}function Zn(a){var e=ua(),t=X;if(t!==null)return Zc(e,t,a);ua(),e=e.memoizedState,t=ua();var l=t.queue.dispatch;return t.memoizedState=a,[e,l,!1]}function xl(a,e,t,l){return a={tag:a,create:t,deps:l,inst:e,next:null},e=B.updateQueue,e===null&&(e=vo(),B.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(l=t.next,t.next=a,a.next=l,e.lastEffect=a),a}function Yc(){return ua().memoizedState}function kf(a,e,t,l){var u=ya();B.flags|=a,u.memoizedState=xl(1|e,{destroy:void 0},t,l===void 0?null:l)}function bo(a,e,t,l){var u=ua();l=l===void 0?null:l;var f=u.memoizedState.inst;X!==null&&l!==null&&Js(l,X.memoizedState.deps)?u.memoizedState=xl(e,f,t,l):(B.flags|=a,u.memoizedState=xl(1|e,f,t,l))}function Yn(a,e){kf(8390656,8,a,e)}function ui(a,e){bo(2048,8,a,e)}function Ph(a){B.flags|=4;var e=B.updateQueue;if(e===null)e=vo(),B.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function Qc(a){var e=ua().memoizedState;return Ph({ref:e,nextImpl:a}),function(){if((F&2)!==0)throw Error(g(440));return e.impl.apply(void 0,arguments)}}function jc(a,e){return bo(4,2,a,e)}function Kc(a,e){return bo(4,4,a,e)}function Jc(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function Wc(a,e,t){t=t!=null?t.concat([a]):null,bo(4,4,Jc.bind(null,e,a),t)}function fi(){}function $c(a,e){var t=ua();e=e===void 0?null:e;var l=t.memoizedState;return e!==null&&Js(e,l[1])?l[0]:(t.memoizedState=[a,e],a)}function am(a,e){var t=ua();e=e===void 0?null:e;var l=t.memoizedState;if(e!==null&&Js(e,l[1]))return l[0];if(l=a(),Mt){Xe(!0);try{a()}finally{Xe(!1)}}return t.memoizedState=[l,e],l}function oi(a,e,t){return t===void 0||(Be&1073741824)!==0&&(U&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=_m(),B.lanes|=a,dt|=a,t)}function em(a,e,t,l){return Na(t,e)?t:hl.current!==null?(a=oi(a,t,l),Na(a,e)||(sa=!0),a):(Be&42)===0||(Be&1073741824)!==0&&(U&261930)===0?(sa=!0,a.memoizedState=t):(a=_m(),B.lanes|=a,dt|=a,e)}function tm(a,e,t,l,u){var f=N.p;N.p=f!==0&&8>f?f:8;var o=M.T,d={};M.T=d,si(a,!1,e,t);try{var s=u(),r=M.S;if(r!==null&&r(d,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var x=Hh(s,l);uu(a,e,x,Fa(a))}else uu(a,e,l,Fa(a))}catch(L){uu(a,e,{then:function(){},status:"rejected",reason:L},Fa())}finally{N.p=f,o!==null&&d.types!==null&&(o.types=d.types),M.T=o}}function Xh(){}function ss(a,e,t,l){if(a.tag!==5)throw Error(g(476));var u=lm(a).queue;tm(a,u,e,St,t===null?Xh:function(){return um(a),t(l)})}function lm(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:St,baseState:St,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:we,lastRenderedState:St},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:we,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function um(a){var e=lm(a);e.next===null&&(e=a.alternate.memoizedState),uu(a,e.next.queue,{},Fa())}function di(){return xa(Iu)}function fm(){return ua().memoizedState}function om(){return ua().memoizedState}function Vh(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=Fa();a=Je(t);var l=We(e,a,t);l!==null&&(Ta(l,e,t),eu(l,e,t)),e={cache:Zs()},a.payload=e;return}e=e.return}}function Zh(a,e,t){var l=Fa();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Mo(a)?sm(e,t):(t=_s(a,e,t,l),t!==null&&(Ta(t,a,l),im(t,e,l)))}function dm(a,e,t){var l=Fa();uu(a,e,t,l)}function uu(a,e,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Mo(a))sm(e,u);else{var f=a.alternate;if(a.lanes===0&&(f===null||f.lanes===0)&&(f=e.lastRenderedReducer,f!==null))try{var o=e.lastRenderedState,d=f(o,t);if(u.hasEagerState=!0,u.eagerState=d,Na(d,o))return Io(a,e,u,0),V===null&&Co(),!1}catch{}if(t=_s(a,e,u,l),t!==null)return Ta(t,a,l),im(t,e,l),!0}return!1}function si(a,e,t,l){if(l={lane:2,revertLane:xi(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Mo(a)){if(e)throw Error(g(479))}else e=_s(a,t,l,2),e!==null&&Ta(e,a,2)}function Mo(a){var e=a.alternate;return a===B||e!==null&&e===B}function sm(a,e){nl=Wf=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function im(a,e,t){if((t&4194048)!==0){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,Qr(a,t)}}var Su={readContext:xa,use:Ao,useCallback:aa,useContext:aa,useEffect:aa,useImperativeHandle:aa,useLayoutEffect:aa,useInsertionEffect:aa,useMemo:aa,useReducer:aa,useRef:aa,useState:aa,useDebugValue:aa,useDeferredValue:aa,useTransition:aa,useSyncExternalStore:aa,useId:aa,useHostTransitionStatus:aa,useFormState:aa,useActionState:aa,useOptimistic:aa,useMemoCache:aa,useCacheRefresh:aa};Su.useEffectEvent=aa;var nm={readContext:xa,use:Ao,useCallback:function(a,e){return ya().memoizedState=[a,e===void 0?null:e],a},useContext:xa,useEffect:Yn,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,kf(4194308,4,Jc.bind(null,e,a),t)},useLayoutEffect:function(a,e){return kf(4194308,4,a,e)},useInsertionEffect:function(a,e){kf(4,2,a,e)},useMemo:function(a,e){var t=ya();e=e===void 0?null:e;var l=a();if(Mt){Xe(!0);try{a()}finally{Xe(!1)}}return t.memoizedState=[l,e],l},useReducer:function(a,e,t){var l=ya();if(t!==void 0){var u=t(e);if(Mt){Xe(!0);try{t(e)}finally{Xe(!1)}}}else u=e;return l.memoizedState=l.baseState=u,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:u},l.queue=a,a=a.dispatch=Zh.bind(null,B,a),[l.memoizedState,a]},useRef:function(a){var e=ya();return a={current:a},e.memoizedState=a},useState:function(a){a=os(a);var e=a.queue,t=dm.bind(null,B,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:fi,useDeferredValue:function(a,e){var t=ya();return oi(t,a,e)},useTransition:function(){var a=os(!1);return a=tm.bind(null,B,a.queue,!0,!1),ya().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var l=B,u=ya();if(z){if(t===void 0)throw Error(g(407));t=t()}else{if(t=e(),V===null)throw Error(g(349));(U&127)!==0||zc(l,e,t)}u.memoizedState=t;var f={value:t,getSnapshot:e};return u.queue=f,Yn(Fc.bind(null,l,f,a),[a]),l.flags|=2048,xl(9,{destroy:void 0},Hc.bind(null,l,f,t,e),null),t},useId:function(){var a=ya(),e=V.identifierPrefix;if(z){var t=oe,l=fe;t=(l&~(1<<32-Ha(l)-1)).toString(32)+t,e="_"+e+"R_"+t,t=$f++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=Fh++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:di,useFormState:Xn,useActionState:Xn,useOptimistic:function(a){var e=ya();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=si.bind(null,B,!0,t),t.dispatch=e,[a,e]},useMemoCache:ti,useCacheRefresh:function(){return ya().memoizedState=Vh.bind(null,B)},useEffectEvent:function(a){var e=ya(),t={impl:a};return e.memoizedState=t,function(){if((F&2)!==0)throw Error(g(440));return t.impl.apply(void 0,arguments)}}},ii={readContext:xa,use:Ao,useCallback:$c,useContext:xa,useEffect:ui,useImperativeHandle:Wc,useInsertionEffect:jc,useLayoutEffect:Kc,useMemo:am,useReducer:Rf,useRef:Yc,useState:function(){return Rf(we)},useDebugValue:fi,useDeferredValue:function(a,e){var t=ua();return em(t,X.memoizedState,a,e)},useTransition:function(){var a=Rf(we)[0],e=ua().memoizedState;return[typeof a=="boolean"?a:Ru(a),e]},useSyncExternalStore:Ec,useId:fm,useHostTransitionStatus:di,useFormState:Vn,useActionState:Vn,useOptimistic:function(a,e){var t=ua();return _c(t,X,a,e)},useMemoCache:ti,useCacheRefresh:om};ii.useEffectEvent=Qc;var rm={readContext:xa,use:Ao,useCallback:$c,useContext:xa,useEffect:ui,useImperativeHandle:Wc,useInsertionEffect:jc,useLayoutEffect:Kc,useMemo:am,useReducer:hd,useRef:Yc,useState:function(){return hd(we)},useDebugValue:fi,useDeferredValue:function(a,e){var t=ua();return X===null?oi(t,a,e):em(t,X.memoizedState,a,e)},useTransition:function(){var a=hd(we)[0],e=ua().memoizedState;return[typeof a=="boolean"?a:Ru(a),e]},useSyncExternalStore:Ec,useId:fm,useHostTransitionStatus:di,useFormState:Zn,useActionState:Zn,useOptimistic:function(a,e){var t=ua();return X!==null?_c(t,X,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:ti,useCacheRefresh:om};rm.useEffectEvent=Qc;function xd(a,e,t,l){e=a.memoizedState,t=t(l,e),t=t==null?e:J({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var is={enqueueSetState:function(a,e,t){a=a._reactInternals;var l=Fa(),u=Je(l);u.payload=e,t!=null&&(u.callback=t),e=We(a,u,l),e!==null&&(Ta(e,a,l),eu(e,a,l))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var l=Fa(),u=Je(l);u.tag=1,u.payload=e,t!=null&&(u.callback=t),e=We(a,u,l),e!==null&&(Ta(e,a,l),eu(e,a,l))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=Fa(),l=Je(t);l.tag=2,e!=null&&(l.callback=e),e=We(a,l,t),e!==null&&(Ta(e,a,t),eu(e,a,t))}};function Qn(a,e,t,l,u,f,o){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(l,f,o):e.prototype&&e.prototype.isPureReactComponent?!mu(t,l)||!mu(u,f):!0}function jn(a,e,t,l){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==a&&is.enqueueReplaceState(e,e.state,null)}function Dt(a,e){var t=e;if("ref"in e){t={};for(var l in e)l!=="ref"&&(t[l]=e[l])}if(a=a.defaultProps){t===e&&(t=J({},t));for(var u in a)t[u]===void 0&&(t[u]=a[u])}return t}function cm(a){Vf(a)}function mm(a){console.error(a)}function pm(a){Vf(a)}function ao(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Kn(a,e,t){try{var l=a.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ns(a,e,t){return t=Je(t),t.tag=3,t.payload={element:null},t.callback=function(){ao(a,e)},t}function Lm(a){return a=Je(a),a.tag=3,a}function hm(a,e,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var f=l.value;a.payload=function(){return u(f)},a.callback=function(){Kn(e,t,l)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(a.callback=function(){Kn(e,t,l),typeof u!="function"&&($e===null?$e=new Set([this]):$e.add(this));var d=l.stack;this.componentDidCatch(l.value,{componentStack:d!==null?d:""})})}function Yh(a,e,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=t.alternate,e!==null&&bl(e,t,u,!0),t=Ga.current,t!==null){switch(t.tag){case 31:case 13:return Ka===null?fo():t.alternate===null&&ea===0&&(ea=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===jf?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([l]):e.add(l),Td(a,l,u)),!1;case 22:return t.flags|=65536,l===jf?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([l]):t.add(l)),Td(a,l,u)),!1}throw Error(g(435,t.tag))}return Td(a,l,u),fo(),!1}if(z)return e=Ga.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=u,l!==Jd&&(a=Error(g(422),{cause:l}),Lu(Qa(a,t)))):(l!==Jd&&(e=Error(g(423),{cause:l}),Lu(Qa(e,t))),a=a.current.alternate,a.flags|=65536,u&=-u,a.lanes|=u,l=Qa(l,t),u=ns(a.stateNode,l,u),Ld(a,u),ea!==4&&(ea=2)),!1;var f=Error(g(520),{cause:l});if(f=Qa(f,t),du===null?du=[f]:du.push(f),ea!==4&&(ea=2),e===null)return!0;l=Qa(l,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=u&-u,t.lanes|=a,a=ns(t.stateNode,l,a),Ld(t,a),!1;case 1:if(e=t.type,f=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&($e===null||!$e.has(f))))return t.flags|=65536,u&=-u,t.lanes|=u,u=Lm(u),hm(u,a,t,l),Ld(t,u),!1}t=t.return}while(t!==null);return!1}var ni=Error(g(461)),sa=!1;function pa(a,e,t,l){e.child=a===null?wc(e,null,t,l):bt(e,a.child,t,l)}function Jn(a,e,t,l,u){t=t.render;var f=e.ref;if("ref"in l){var o={};for(var d in l)d!=="ref"&&(o[d]=l[d])}else o=l;return At(e),l=Ws(a,e,t,o,f,u),d=$s(),a!==null&&!sa?(ai(a,e,u),Re(a,e,u)):(z&&d&&Xs(e),e.flags|=1,pa(a,e,l,u),e.child)}function Wn(a,e,t,l,u){if(a===null){var f=t.type;return typeof f=="function"&&!Ps(f)&&f.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=f,xm(a,e,f,l,u)):(a=Bf(t.type,null,l,e,e.mode,u),a.ref=e.ref,a.return=e,e.child=a)}if(f=a.child,!ri(a,u)){var o=f.memoizedProps;if(t=t.compare,t=t!==null?t:mu,t(o,l)&&a.ref===e.ref)return Re(a,e,u)}return e.flags|=1,a=be(f,l),a.ref=e.ref,a.return=e,e.child=a}function xm(a,e,t,l,u){if(a!==null){var f=a.memoizedProps;if(mu(f,l)&&a.ref===e.ref)if(sa=!1,e.pendingProps=l=f,ri(a,u))(a.flags&131072)!==0&&(sa=!0);else return e.lanes=a.lanes,Re(a,e,u)}return rs(a,e,t,l,u)}function Sm(a,e,t,l){var u=l.children,f=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(f=f!==null?f.baseLanes|t:t,a!==null){for(l=e.child=a.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~f}else l=0,e.child=null;return $n(a,e,f,t,l)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&wf(e,f!==null?f.cachePool:null),f!==null?Gn(e,f):us(),Oc(e);else return l=e.lanes=536870912,$n(a,e,f!==null?f.baseLanes|t:t,t,l)}else f!==null?(wf(e,f.cachePool),Gn(e,f),_e(e),e.memoizedState=null):(a!==null&&wf(e,null),us(),_e(e));return pa(a,e,u,t),e.child}function jl(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function $n(a,e,t,l,u){var f=Ys();return f=f===null?null:{parent:da._currentValue,pool:f},e.memoizedState={baseLanes:t,cachePool:f},a!==null&&wf(e,null),us(),Oc(e),a!==null&&bl(a,e,l,!0),e.childLanes=u,null}function Of(a,e){return e=eo({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function ar(a,e,t){return bt(e,a.child,null,t),a=Of(e,e.pendingProps),a.flags|=2,Oa(e),e.memoizedState=null,a}function Qh(a,e,t){var l=e.pendingProps,u=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(z){if(l.mode==="hidden")return a=Of(e,l),e.lanes=536870912,jl(null,a);if(fs(e),(a=K)?(a=np(a,ja),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:ut!==null?{id:fe,overflow:oe}:null,retryLane:536870912,hydrationErrors:null},t=vc(a),t.return=e,e.child=t,ha=e,K=null)):a=null,a===null)throw ft(e);return e.lanes=536870912,null}return Of(e,l)}var f=a.memoizedState;if(f!==null){var o=f.dehydrated;if(fs(e),u)if(e.flags&256)e.flags&=-257,e=ar(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(g(558));else if(sa||bl(a,e,t,!1),u=(t&a.childLanes)!==0,sa||u){if(l=V,l!==null&&(o=jr(l,t),o!==0&&o!==f.retryLane))throw f.retryLane=o,Rt(a,o),Ta(l,a,o),ni;fo(),e=ar(a,e,t)}else a=f.treeContext,K=Ja(o.nextSibling),ha=e,z=!0,Ke=null,ja=!1,a!==null&&bc(e,a),e=Of(e,l),e.flags|=4096;return e}return a=be(a.child,{mode:l.mode,children:l.children}),a.ref=e.ref,e.child=a,a.return=e,a}function Uf(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(g(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function rs(a,e,t,l,u){return At(e),t=Ws(a,e,t,l,void 0,u),l=$s(),a!==null&&!sa?(ai(a,e,u),Re(a,e,u)):(z&&l&&Xs(e),e.flags|=1,pa(a,e,t,u),e.child)}function er(a,e,t,l,u,f){return At(e),e.updateQueue=null,t=qc(e,l,t,u),Uc(a),l=$s(),a!==null&&!sa?(ai(a,e,f),Re(a,e,f)):(z&&l&&Xs(e),e.flags|=1,pa(a,e,t,f),e.child)}function tr(a,e,t,l,u){if(At(e),e.stateNode===null){var f=el,o=t.contextType;typeof o=="object"&&o!==null&&(f=xa(o)),f=new t(l,f),e.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=is,e.stateNode=f,f._reactInternals=e,f=e.stateNode,f.props=l,f.state=e.memoizedState,f.refs={},js(e),o=t.contextType,f.context=typeof o=="object"&&o!==null?xa(o):el,f.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(xd(e,t,o,l),f.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(o=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),o!==f.state&&is.enqueueReplaceState(f,f.state,null),lu(e,l,f,u),tu(),f.state=e.memoizedState),typeof f.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(a===null){f=e.stateNode;var d=e.memoizedProps,s=Dt(t,d);f.props=s;var r=f.context,x=t.contextType;o=el,typeof x=="object"&&x!==null&&(o=xa(x));var L=t.getDerivedStateFromProps;x=typeof L=="function"||typeof f.getSnapshotBeforeUpdate=="function",d=e.pendingProps!==d,x||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(d||r!==o)&&jn(e,f,l,o),Fe=!1;var c=e.memoizedState;f.state=c,lu(e,l,f,u),tu(),r=e.memoizedState,d||c!==r||Fe?(typeof L=="function"&&(xd(e,t,L,l),r=e.memoizedState),(s=Fe||Qn(e,t,s,l,c,r,o))?(x||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(e.flags|=4194308)):(typeof f.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=r),f.props=l,f.state=r,f.context=o,l=s):(typeof f.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{f=e.stateNode,ts(a,e),o=e.memoizedProps,x=Dt(t,o),f.props=x,L=e.pendingProps,c=f.context,r=t.contextType,s=el,typeof r=="object"&&r!==null&&(s=xa(r)),d=t.getDerivedStateFromProps,(r=typeof d=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(o!==L||c!==s)&&jn(e,f,l,s),Fe=!1,c=e.memoizedState,f.state=c,lu(e,l,f,u),tu();var h=e.memoizedState;o!==L||c!==h||Fe||a!==null&&a.dependencies!==null&&Qf(a.dependencies)?(typeof d=="function"&&(xd(e,t,d,l),h=e.memoizedState),(x=Fe||Qn(e,t,x,l,c,h,s)||a!==null&&a.dependencies!==null&&Qf(a.dependencies))?(r||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(l,h,s),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(l,h,s)),typeof f.componentDidUpdate=="function"&&(e.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof f.componentDidUpdate!="function"||o===a.memoizedProps&&c===a.memoizedState||(e.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||o===a.memoizedProps&&c===a.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=h),f.props=l,f.state=h,f.context=s,l=x):(typeof f.componentDidUpdate!="function"||o===a.memoizedProps&&c===a.memoizedState||(e.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||o===a.memoizedProps&&c===a.memoizedState||(e.flags|=1024),l=!1)}return f=l,Uf(a,e),l=(e.flags&128)!==0,f||l?(f=e.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:f.render(),e.flags|=1,a!==null&&l?(e.child=bt(e,a.child,null,u),e.child=bt(e,null,t,u)):pa(a,e,t,u),e.memoizedState=f.state,a=e.child):a=Re(a,e,u),a}function lr(a,e,t,l){return vt(),e.flags|=256,pa(a,e,t,l),e.child}var Sd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gd(a){return{baseLanes:a,cachePool:Dc()}}function Cd(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=qa),a}function gm(a,e,t){var l=e.pendingProps,u=!1,f=(e.flags&128)!==0,o;if((o=f)||(o=a!==null&&a.memoizedState===null?!1:(la.current&2)!==0),o&&(u=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,a===null){if(z){if(u?Ge(e):_e(e),(a=K)?(a=np(a,ja),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:ut!==null?{id:fe,overflow:oe}:null,retryLane:536870912,hydrationErrors:null},t=vc(a),t.return=e,e.child=t,ha=e,K=null)):a=null,a===null)throw ft(e);return bs(a)?e.lanes=32:e.lanes=536870912,null}var d=l.children;return l=l.fallback,u?(_e(e),u=e.mode,d=eo({mode:"hidden",children:d},u),l=gt(l,u,t,null),d.return=e,l.return=e,d.sibling=l,e.child=d,l=e.child,l.memoizedState=gd(t),l.childLanes=Cd(a,o,t),e.memoizedState=Sd,jl(null,l)):(Ge(e),cs(e,d))}var s=a.memoizedState;if(s!==null&&(d=s.dehydrated,d!==null)){if(f)e.flags&256?(Ge(e),e.flags&=-257,e=Id(a,e,t)):e.memoizedState!==null?(_e(e),e.child=a.child,e.flags|=128,e=null):(_e(e),d=l.fallback,u=e.mode,l=eo({mode:"visible",children:l.children},u),d=gt(d,u,t,null),d.flags|=2,l.return=e,d.return=e,l.sibling=d,e.child=l,bt(e,a.child,null,t),l=e.child,l.memoizedState=gd(t),l.childLanes=Cd(a,o,t),e.memoizedState=Sd,e=jl(null,l));else if(Ge(e),bs(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var r=o.dgst;o=r,l=Error(g(419)),l.stack="",l.digest=o,Lu({value:l,source:null,stack:null}),e=Id(a,e,t)}else if(sa||bl(a,e,t,!1),o=(t&a.childLanes)!==0,sa||o){if(o=V,o!==null&&(l=jr(o,t),l!==0&&l!==s.retryLane))throw s.retryLane=l,Rt(a,l),Ta(o,a,l),ni;As(d)||fo(),e=Id(a,e,t)}else As(d)?(e.flags|=192,e.child=a.child,e=null):(a=s.treeContext,K=Ja(d.nextSibling),ha=e,z=!0,Ke=null,ja=!1,a!==null&&bc(e,a),e=cs(e,l.children),e.flags|=4096);return e}return u?(_e(e),d=l.fallback,u=e.mode,s=a.child,r=s.sibling,l=be(s,{mode:"hidden",children:l.children}),l.subtreeFlags=s.subtreeFlags&65011712,r!==null?d=be(r,d):(d=gt(d,u,t,null),d.flags|=2),d.return=e,l.return=e,l.sibling=d,e.child=l,jl(null,l),l=e.child,d=a.child.memoizedState,d===null?d=gd(t):(u=d.cachePool,u!==null?(s=da._currentValue,u=u.parent!==s?{parent:s,pool:s}:u):u=Dc(),d={baseLanes:d.baseLanes|t,cachePool:u}),l.memoizedState=d,l.childLanes=Cd(a,o,t),e.memoizedState=Sd,jl(a.child,l)):(Ge(e),t=a.child,a=t.sibling,t=be(t,{mode:"visible",children:l.children}),t.return=e,t.sibling=null,a!==null&&(o=e.deletions,o===null?(e.deletions=[a],e.flags|=16):o.push(a)),e.child=t,e.memoizedState=null,t)}function cs(a,e){return e=eo({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function eo(a,e){return a=Ua(22,a,null,e),a.lanes=0,a}function Id(a,e,t){return bt(e,a.child,null,t),a=cs(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function ur(a,e,t){a.lanes|=e;var l=a.alternate;l!==null&&(l.lanes|=e),$d(a.return,e,t)}function yd(a,e,t,l,u,f){var o=a.memoizedState;o===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:f}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=l,o.tail=t,o.tailMode=u,o.treeForkCount=f)}function Cm(a,e,t){var l=e.pendingProps,u=l.revealOrder,f=l.tail;l=l.children;var o=la.current,d=(o&2)!==0;if(d?(o=o&1|2,e.flags|=128):o&=1,Y(la,o),pa(a,e,l,t),l=z?pu:0,!d&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&ur(a,t,e);else if(a.tag===19)ur(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(u){case"forwards":for(t=e.child,u=null;t!==null;)a=t.alternate,a!==null&&Jf(a)===null&&(u=t),t=t.sibling;t=u,t===null?(u=e.child,e.child=null):(u=t.sibling,t.sibling=null),yd(e,!1,u,t,f,l);break;case"backwards":case"unstable_legacy-backwards":for(t=null,u=e.child,e.child=null;u!==null;){if(a=u.alternate,a!==null&&Jf(a)===null){e.child=u;break}a=u.sibling,u.sibling=t,t=u,u=a}yd(e,!0,t,null,f,l);break;case"together":yd(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Re(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),dt|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(bl(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(g(153));if(e.child!==null){for(a=e.child,t=be(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=be(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function ri(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&Qf(a)))}function jh(a,e,t){switch(e.tag){case 3:Gf(e,e.stateNode.containerInfo),Ne(e,da,a.memoizedState.cache),vt();break;case 27:case 5:Nd(e);break;case 4:Gf(e,e.stateNode.containerInfo);break;case 10:Ne(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,fs(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(Ge(e),e.flags|=128,null):(t&e.child.childLanes)!==0?gm(a,e,t):(Ge(e),a=Re(a,e,t),a!==null?a.sibling:null);Ge(e);break;case 19:var u=(a.flags&128)!==0;if(l=(t&e.childLanes)!==0,l||(bl(a,e,t,!1),l=(t&e.childLanes)!==0),u){if(l)return Cm(a,e,t);e.flags|=128}if(u=e.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Y(la,la.current),l)break;return null;case 22:return e.lanes=0,Sm(a,e,t,e.pendingProps);case 24:Ne(e,da,a.memoizedState.cache)}return Re(a,e,t)}function Im(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)sa=!0;else{if(!ri(a,t)&&(e.flags&128)===0)return sa=!1,jh(a,e,t);sa=(a.flags&131072)!==0}else sa=!1,z&&(e.flags&1048576)!==0&&Ac(e,pu,e.index);switch(e.lanes=0,e.tag){case 16:a:{var l=e.pendingProps;if(a=ht(e.elementType),e.type=a,typeof a=="function")Ps(a)?(l=Dt(a,l),e.tag=1,e=tr(null,e,a,l,t)):(e.tag=0,e=rs(null,e,a,l,t));else{if(a!=null){var u=a.$$typeof;if(u===Bs){e.tag=11,e=Jn(null,e,a,l,t);break a}else if(u===ws){e.tag=14,e=Wn(null,e,a,l,t);break a}}throw e=Hd(a)||a,Error(g(306,e,""))}}return e;case 0:return rs(a,e,e.type,e.pendingProps,t);case 1:return l=e.type,u=Dt(l,e.pendingProps),tr(a,e,l,u,t);case 3:a:{if(Gf(e,e.stateNode.containerInfo),a===null)throw Error(g(387));l=e.pendingProps;var f=e.memoizedState;u=f.element,ts(a,e),lu(e,l,null,t);var o=e.memoizedState;if(l=o.cache,Ne(e,da,l),l!==f.cache&&as(e,[da],t,!0),tu(),l=o.element,f.isDehydrated)if(f={element:l,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=f,e.memoizedState=f,e.flags&256){e=lr(a,e,l,t);break a}else if(l!==u){u=Qa(Error(g(424)),e),Lu(u),e=lr(a,e,l,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,K=Ja(a.firstChild),ha=e,z=!0,Ke=null,ja=!0,t=wc(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(vt(),l===u){e=Re(a,e,t);break a}pa(a,e,l,t)}e=e.child}return e;case 26:return Uf(a,e),a===null?(t=Mr(e.type,null,e.pendingProps,null))?e.memoizedState=t:z||(t=e.type,a=e.pendingProps,l=no(je.current).createElement(t),l[La]=e,l[Ba]=a,Sa(l,t,a),ca(l),e.stateNode=l):e.memoizedState=Mr(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return Nd(e),a===null&&z&&(l=e.stateNode=rp(e.type,e.pendingProps,je.current),ha=e,ja=!0,u=K,it(e.type)?(Ms=u,K=Ja(l.firstChild)):K=u),pa(a,e,e.pendingProps.children,t),Uf(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&z&&((u=l=K)&&(l=vx(l,e.type,e.pendingProps,ja),l!==null?(e.stateNode=l,ha=e,K=Ja(l.firstChild),ja=!1,u=!0):u=!1),u||ft(e)),Nd(e),u=e.type,f=e.pendingProps,o=a!==null?a.memoizedProps:null,l=f.children,ys(u,f)?l=null:o!==null&&ys(u,o)&&(e.flags|=32),e.memoizedState!==null&&(u=Ws(a,e,Nh,null,null,t),Iu._currentValue=u),Uf(a,e),pa(a,e,l,t),e.child;case 6:return a===null&&z&&((a=t=K)&&(t=Ax(t,e.pendingProps,ja),t!==null?(e.stateNode=t,ha=e,K=null,a=!0):a=!1),a||ft(e)),null;case 13:return gm(a,e,t);case 4:return Gf(e,e.stateNode.containerInfo),l=e.pendingProps,a===null?e.child=bt(e,null,l,t):pa(a,e,l,t),e.child;case 11:return Jn(a,e,e.type,e.pendingProps,t);case 7:return pa(a,e,e.pendingProps,t),e.child;case 8:return pa(a,e,e.pendingProps.children,t),e.child;case 12:return pa(a,e,e.pendingProps.children,t),e.child;case 10:return l=e.pendingProps,Ne(e,e.type,l.value),pa(a,e,l.children,t),e.child;case 9:return u=e.type._context,l=e.pendingProps.children,At(e),u=xa(u),l=l(u),e.flags|=1,pa(a,e,l,t),e.child;case 14:return Wn(a,e,e.type,e.pendingProps,t);case 15:return xm(a,e,e.type,e.pendingProps,t);case 19:return Cm(a,e,t);case 31:return Qh(a,e,t);case 22:return Sm(a,e,t,e.pendingProps);case 24:return At(e),l=xa(da),a===null?(u=Ys(),u===null&&(u=V,f=Zs(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=t),u=f),e.memoizedState={parent:l,cache:u},js(e),Ne(e,da,u)):((a.lanes&t)!==0&&(ts(a,e),lu(e,null,null,t),tu()),u=a.memoizedState,f=e.memoizedState,u.parent!==l?(u={parent:l,cache:l},e.memoizedState=u,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=u),Ne(e,da,l)):(l=f.cache,Ne(e,da,l),l!==u.cache&&as(e,[da],t,!0))),pa(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(g(156,e.tag))}function he(a){a.flags|=4}function vd(a,e,t,l,u){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(u&335544128)===u)if(a.stateNode.complete)a.flags|=8192;else if(Vm())a.flags|=8192;else throw It=jf,Qs}else a.flags&=-16777217}function fr(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!pp(e))if(Vm())a.flags|=8192;else throw It=jf,Qs}function Sf(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Zr():536870912,a.lanes|=e,Sl|=e)}function _l(a,e){if(!z)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:l.sibling=null}}function j(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,l=0;if(e)for(var u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=a,u=u.sibling;else for(u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=a,u=u.sibling;return a.subtreeFlags|=l,a.childLanes=t,e}function Kh(a,e,t){var l=e.pendingProps;switch(Vs(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return j(e),null;case 1:return j(e),null;case 3:return t=e.stateNode,l=null,a!==null&&(l=a.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Me(da),cl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(Pt(e)?he(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,pd())),j(e),null;case 26:var u=e.type,f=e.memoizedState;return a===null?(he(e),f!==null?(j(e),fr(e,f)):(j(e),vd(e,u,null,l,t))):f?f!==a.memoizedState?(he(e),j(e),fr(e,f)):(j(e),e.flags&=-16777217):(a=a.memoizedProps,a!==l&&he(e),j(e),vd(e,u,a,l,t)),null;case 27:if(_f(e),t=je.current,u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&he(e);else{if(!l){if(e.stateNode===null)throw Error(g(166));return j(e),null}a=se.current,Pt(e)?Un(e,a):(a=rp(u,l,t),e.stateNode=a,he(e))}return j(e),null;case 5:if(_f(e),u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&he(e);else{if(!l){if(e.stateNode===null)throw Error(g(166));return j(e),null}if(f=se.current,Pt(e))Un(e,f);else{var o=no(je.current);switch(f){case 1:f=o.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=o.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=o.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=o.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=o.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof l.is=="string"?o.createElement("select",{is:l.is}):o.createElement("select"),l.multiple?f.multiple=!0:l.size&&(f.size=l.size);break;default:f=typeof l.is=="string"?o.createElement(u,{is:l.is}):o.createElement(u)}}f[La]=e,f[Ba]=l;a:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)f.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break a;for(;o.sibling===null;){if(o.return===null||o.return===e)break a;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=f;a:switch(Sa(f,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break a;case"img":l=!0;break a;default:l=!1}l&&he(e)}}return j(e),vd(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==l&&he(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(g(166));if(a=je.current,Pt(e)){if(a=e.stateNode,t=e.memoizedProps,l=null,u=ha,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}a[La]=e,a=!!(a.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||dp(a.nodeValue,t)),a||ft(e,!0)}else a=no(a).createTextNode(l),a[La]=e,e.stateNode=a}return j(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(l=Pt(e),t!==null){if(a===null){if(!l)throw Error(g(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(g(557));a[La]=e}else vt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;j(e),a=!1}else t=pd(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(Oa(e),e):(Oa(e),null);if((e.flags&128)!==0)throw Error(g(558))}return j(e),null;case 13:if(l=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(u=Pt(e),l!==null&&l.dehydrated!==null){if(a===null){if(!u)throw Error(g(318));if(u=e.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(g(317));u[La]=e}else vt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;j(e),u=!1}else u=pd(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=u),u=!0;if(!u)return e.flags&256?(Oa(e),e):(Oa(e),null)}return Oa(e),(e.flags&128)!==0?(e.lanes=t,e):(t=l!==null,a=a!==null&&a.memoizedState!==null,t&&(l=e.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),f=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(f=l.memoizedState.cachePool.pool),f!==u&&(l.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),Sf(e,e.updateQueue),j(e),null);case 4:return cl(),a===null&&Si(e.stateNode.containerInfo),j(e),null;case 10:return Me(e.type),j(e),null;case 19:if(ma(la),l=e.memoizedState,l===null)return j(e),null;if(u=(e.flags&128)!==0,f=l.rendering,f===null)if(u)_l(l,!1);else{if(ea!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(f=Jf(a),f!==null){for(e.flags|=128,_l(l,!1),a=f.updateQueue,e.updateQueue=a,Sf(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)yc(t,a),t=t.sibling;return Y(la,la.current&1|2),z&&Ce(e,l.treeForkCount),e.child}a=a.sibling}l.tail!==null&&Ea()>lo&&(e.flags|=128,u=!0,_l(l,!1),e.lanes=4194304)}else{if(!u)if(a=Jf(f),a!==null){if(e.flags|=128,u=!0,a=a.updateQueue,e.updateQueue=a,Sf(e,a),_l(l,!0),l.tail===null&&l.tailMode==="hidden"&&!f.alternate&&!z)return j(e),null}else 2*Ea()-l.renderingStartTime>lo&&t!==536870912&&(e.flags|=128,u=!0,_l(l,!1),e.lanes=4194304);l.isBackwards?(f.sibling=e.child,e.child=f):(a=l.last,a!==null?a.sibling=f:e.child=f,l.last=f)}return l.tail!==null?(a=l.tail,l.rendering=a,l.tail=a.sibling,l.renderingStartTime=Ea(),a.sibling=null,t=la.current,Y(la,u?t&1|2:t&1),z&&Ce(e,l.treeForkCount),a):(j(e),null);case 22:case 23:return Oa(e),Ks(),l=e.memoizedState!==null,a!==null?a.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(t&536870912)!==0&&(e.flags&128)===0&&(j(e),e.subtreeFlags&6&&(e.flags|=8192)):j(e),t=e.updateQueue,t!==null&&Sf(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==t&&(e.flags|=2048),a!==null&&ma(Ct),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Me(da),j(e),null;case 25:return null;case 30:return null}throw Error(g(156,e.tag))}function Jh(a,e){switch(Vs(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return Me(da),cl(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return _f(e),null;case 31:if(e.memoizedState!==null){if(Oa(e),e.alternate===null)throw Error(g(340));vt()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(Oa(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(g(340));vt()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return ma(la),null;case 4:return cl(),null;case 10:return Me(e.type),null;case 22:case 23:return Oa(e),Ks(),a!==null&&ma(Ct),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return Me(da),null;case 25:return null;default:return null}}function ym(a,e){switch(Vs(e),e.tag){case 3:Me(da),cl();break;case 26:case 27:case 5:_f(e);break;case 4:cl();break;case 31:e.memoizedState!==null&&Oa(e);break;case 13:Oa(e);break;case 19:ma(la);break;case 10:Me(e.type);break;case 22:case 23:Oa(e),Ks(),a!==null&&ma(Ct);break;case 24:Me(da)}}function ku(a,e){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&a)===a){l=void 0;var f=t.create,o=t.inst;l=f(),o.destroy=l}t=t.next}while(t!==u)}}catch(d){_(e,e.return,d)}}function ot(a,e,t){try{var l=e.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var f=u.next;l=f;do{if((l.tag&a)===a){var o=l.inst,d=o.destroy;if(d!==void 0){o.destroy=void 0,u=e;var s=t,r=d;try{r()}catch(x){_(u,s,x)}}}l=l.next}while(l!==f)}}catch(x){_(e,e.return,x)}}function vm(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{kc(e,t)}catch(l){_(a,a.return,l)}}}function Am(a,e,t){t.props=Dt(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(l){_(a,e,l)}}function fu(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var l=a.stateNode;break;case 30:l=a.stateNode;break;default:l=a.stateNode}typeof t=="function"?a.refCleanup=t(l):t.current=l}}catch(u){_(a,e,u)}}function de(a,e){var t=a.ref,l=a.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){_(a,e,u)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){_(a,e,u)}else t.current=null}function bm(a){var e=a.type,t=a.memoizedProps,l=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break a;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){_(a,a.return,u)}}function Ad(a,e,t){try{var l=a.stateNode;xx(l,a.type,t,e),l[Ba]=e}catch(u){_(a,a.return,u)}}function Mm(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&it(a.type)||a.tag===4}function bd(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||Mm(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&it(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function ms(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ve));else if(l!==4&&(l===27&&it(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(ms(a,e,t),a=a.sibling;a!==null;)ms(a,e,t),a=a.sibling}function to(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(l!==4&&(l===27&&it(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(to(a,e,t),a=a.sibling;a!==null;)to(a,e,t),a=a.sibling}function Dm(a){var e=a.stateNode,t=a.memoizedProps;try{for(var l=a.type,u=e.attributes;u.length;)e.removeAttributeNode(u[0]);Sa(e,l,t),e[La]=a,e[Ba]=t}catch(f){_(a,a.return,f)}}var Ie=!1,oa=!1,Md=!1,or=typeof WeakSet=="function"?WeakSet:Set,ra=null;function Wh(a,e){if(a=a.containerInfo,Cs=po,a=pc(a),Ns(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var l=t.getSelection&&t.getSelection();if(l&&l.rangeCount!==0){t=l.anchorNode;var u=l.anchorOffset,f=l.focusNode;l=l.focusOffset;try{t.nodeType,f.nodeType}catch{t=null;break a}var o=0,d=-1,s=-1,r=0,x=0,L=a,c=null;e:for(;;){for(var h;L!==t||u!==0&&L.nodeType!==3||(d=o+u),L!==f||l!==0&&L.nodeType!==3||(s=o+l),L.nodeType===3&&(o+=L.nodeValue.length),(h=L.firstChild)!==null;)c=L,L=h;for(;;){if(L===a)break e;if(c===t&&++r===u&&(d=o),c===f&&++x===l&&(s=o),(h=L.nextSibling)!==null)break;L=c,c=L.parentNode}L=h}t=d===-1||s===-1?null:{start:d,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(Is={focusedElem:a,selectionRange:t},po=!1,ra=e;ra!==null;)if(e=ra,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ra=a;else for(;ra!==null;){switch(e=ra,f=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)u=a[t],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&f!==null){a=void 0,t=e,u=f.memoizedProps,f=f.memoizedState,l=t.stateNode;try{var v=Dt(t.type,u);a=l.getSnapshotBeforeUpdate(v,f),l.__reactInternalSnapshotBeforeUpdate=a}catch(b){_(t,t.return,b)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)vs(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":vs(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(g(163))}if(a=e.sibling,a!==null){a.return=e.return,ra=a;break}ra=e.return}}function Tm(a,e,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Se(a,t),l&4&&ku(5,t);break;case 1:if(Se(a,t),l&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(o){_(t,t.return,o)}else{var u=Dt(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(u,e,a.__reactInternalSnapshotBeforeUpdate)}catch(o){_(t,t.return,o)}}l&64&&vm(t),l&512&&fu(t,t.return);break;case 3:if(Se(a,t),l&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{kc(a,e)}catch(o){_(t,t.return,o)}}break;case 27:e===null&&l&4&&Dm(t);case 26:case 5:Se(a,t),e===null&&l&4&&bm(t),l&512&&fu(t,t.return);break;case 12:Se(a,t);break;case 31:Se(a,t),l&4&&Rm(a,t);break;case 13:Se(a,t),l&4&&km(a,t),l&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=dx.bind(null,t),bx(a,t))));break;case 22:if(l=t.memoizedState!==null||Ie,!l){e=e!==null&&e.memoizedState!==null||oa,u=Ie;var f=oa;Ie=l,(oa=e)&&!f?ge(a,t,(t.subtreeFlags&8772)!==0):Se(a,t),Ie=u,oa=f}break;case 30:break;default:Se(a,t)}}function Bm(a){var e=a.alternate;e!==null&&(a.alternate=null,Bm(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Us(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var $=null,Ma=!1;function xe(a,e,t){for(t=t.child;t!==null;)wm(a,e,t),t=t.sibling}function wm(a,e,t){if(za&&typeof za.onCommitFiberUnmount=="function")try{za.onCommitFiberUnmount(bu,t)}catch{}switch(t.tag){case 26:oa||de(t,e),xe(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:oa||de(t,e);var l=$,u=Ma;it(t.type)&&($=t.stateNode,Ma=!1),xe(a,e,t),iu(t.stateNode),$=l,Ma=u;break;case 5:oa||de(t,e);case 6:if(l=$,u=Ma,$=null,xe(a,e,t),$=l,Ma=u,$!==null)if(Ma)try{($.nodeType===9?$.body:$.nodeName==="HTML"?$.ownerDocument.body:$).removeChild(t.stateNode)}catch(f){_(t,e,f)}else try{$.removeChild(t.stateNode)}catch(f){_(t,e,f)}break;case 18:$!==null&&(Ma?(a=$,Ir(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),yl(a)):Ir($,t.stateNode));break;case 4:l=$,u=Ma,$=t.stateNode.containerInfo,Ma=!0,xe(a,e,t),$=l,Ma=u;break;case 0:case 11:case 14:case 15:ot(2,t,e),oa||ot(4,t,e),xe(a,e,t);break;case 1:oa||(de(t,e),l=t.stateNode,typeof l.componentWillUnmount=="function"&&Am(t,e,l)),xe(a,e,t);break;case 21:xe(a,e,t);break;case 22:oa=(l=oa)||t.memoizedState!==null,xe(a,e,t),oa=l;break;default:xe(a,e,t)}}function Rm(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{yl(a)}catch(t){_(e,e.return,t)}}}function km(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{yl(a)}catch(t){_(e,e.return,t)}}function $h(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new or),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new or),e;default:throw Error(g(435,a.tag))}}function gf(a,e){var t=$h(a);e.forEach(function(l){if(!t.has(l)){t.add(l);var u=sx.bind(null,a,l);l.then(u,u)}})}function Aa(a,e){var t=e.deletions;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l],f=a,o=e,d=o;a:for(;d!==null;){switch(d.tag){case 27:if(it(d.type)){$=d.stateNode,Ma=!1;break a}break;case 5:$=d.stateNode,Ma=!1;break a;case 3:case 4:$=d.stateNode.containerInfo,Ma=!0;break a}d=d.return}if($===null)throw Error(g(160));wm(f,o,u),$=null,Ma=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Om(e,a),e=e.sibling}var ae=null;function Om(a,e){var t=a.alternate,l=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Aa(e,a),ba(a),l&4&&(ot(3,a,a.return),ku(3,a),ot(5,a,a.return));break;case 1:Aa(e,a),ba(a),l&512&&(oa||t===null||de(t,t.return)),l&64&&Ie&&(a=a.updateQueue,a!==null&&(l=a.callbacks,l!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?l:t.concat(l))));break;case 26:var u=ae;if(Aa(e,a),ba(a),l&512&&(oa||t===null||de(t,t.return)),l&4){var f=t!==null?t.memoizedState:null;if(l=a.memoizedState,t===null)if(l===null)if(a.stateNode===null){a:{l=a.type,t=a.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Tu]||f[La]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(l),u.head.insertBefore(f,u.querySelector("head > title"))),Sa(f,l,t),f[La]=a,ca(f),l=f;break a;case"link":var o=Tr("link","href",u).get(l+(t.href||""));if(o){for(var d=0;d<o.length;d++)if(f=o[d],f.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&f.getAttribute("rel")===(t.rel==null?null:t.rel)&&f.getAttribute("title")===(t.title==null?null:t.title)&&f.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(d,1);break e}}f=u.createElement(l),Sa(f,l,t),u.head.appendChild(f);break;case"meta":if(o=Tr("meta","content",u).get(l+(t.content||""))){for(d=0;d<o.length;d++)if(f=o[d],f.getAttribute("content")===(t.content==null?null:""+t.content)&&f.getAttribute("name")===(t.name==null?null:t.name)&&f.getAttribute("property")===(t.property==null?null:t.property)&&f.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&f.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(d,1);break e}}f=u.createElement(l),Sa(f,l,t),u.head.appendChild(f);break;default:throw Error(g(468,l))}f[La]=a,ca(f),l=f}a.stateNode=l}else Br(u,a.type,a.stateNode);else a.stateNode=Dr(u,l,a.memoizedProps);else f!==l?(f===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):f.count--,l===null?Br(u,a.type,a.stateNode):Dr(u,l,a.memoizedProps)):l===null&&a.stateNode!==null&&Ad(a,a.memoizedProps,t.memoizedProps)}break;case 27:Aa(e,a),ba(a),l&512&&(oa||t===null||de(t,t.return)),t!==null&&l&4&&Ad(a,a.memoizedProps,t.memoizedProps);break;case 5:if(Aa(e,a),ba(a),l&512&&(oa||t===null||de(t,t.return)),a.flags&32){u=a.stateNode;try{pl(u,"")}catch(v){_(a,a.return,v)}}l&4&&a.stateNode!=null&&(u=a.memoizedProps,Ad(a,u,t!==null?t.memoizedProps:u)),l&1024&&(Md=!0);break;case 6:if(Aa(e,a),ba(a),l&4){if(a.stateNode===null)throw Error(g(162));l=a.memoizedProps,t=a.stateNode;try{t.nodeValue=l}catch(v){_(a,a.return,v)}}break;case 3:if(zf=null,u=ae,ae=ro(e.containerInfo),Aa(e,a),ae=u,ba(a),l&4&&t!==null&&t.memoizedState.isDehydrated)try{yl(e.containerInfo)}catch(v){_(a,a.return,v)}Md&&(Md=!1,Um(a));break;case 4:l=ae,ae=ro(a.stateNode.containerInfo),Aa(e,a),ba(a),ae=l;break;case 12:Aa(e,a),ba(a);break;case 31:Aa(e,a),ba(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,gf(a,l)));break;case 13:Aa(e,a),ba(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Do=Ea()),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,gf(a,l)));break;case 22:u=a.memoizedState!==null;var s=t!==null&&t.memoizedState!==null,r=Ie,x=oa;if(Ie=r||u,oa=x||s,Aa(e,a),oa=x,Ie=r,ba(a),l&8192)a:for(e=a.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,u&&(t===null||s||Ie||oa||xt(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){s=t=e;try{if(f=s.stateNode,u)o=f.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{d=s.stateNode;var L=s.memoizedProps.style,c=L!=null&&L.hasOwnProperty("display")?L.display:null;d.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(v){_(s,s.return,v)}}}else if(e.tag===6){if(t===null){s=e;try{s.stateNode.nodeValue=u?"":s.memoizedProps}catch(v){_(s,s.return,v)}}}else if(e.tag===18){if(t===null){s=e;try{var h=s.stateNode;u?yr(h,!0):yr(s.stateNode,!1)}catch(v){_(s,s.return,v)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=a.updateQueue,l!==null&&(t=l.retryQueue,t!==null&&(l.retryQueue=null,gf(a,t))));break;case 19:Aa(e,a),ba(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,gf(a,l)));break;case 30:break;case 21:break;default:Aa(e,a),ba(a)}}function ba(a){var e=a.flags;if(e&2){try{for(var t,l=a.return;l!==null;){if(Mm(l)){t=l;break}l=l.return}if(t==null)throw Error(g(160));switch(t.tag){case 27:var u=t.stateNode,f=bd(a);to(a,f,u);break;case 5:var o=t.stateNode;t.flags&32&&(pl(o,""),t.flags&=-33);var d=bd(a);to(a,d,o);break;case 3:case 4:var s=t.stateNode.containerInfo,r=bd(a);ms(a,r,s);break;default:throw Error(g(161))}}catch(x){_(a,a.return,x)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function Um(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;Um(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Se(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Tm(a,e.alternate,e),e=e.sibling}function xt(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:ot(4,e,e.return),xt(e);break;case 1:de(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&Am(e,e.return,t),xt(e);break;case 27:iu(e.stateNode);case 26:case 5:de(e,e.return),xt(e);break;case 22:e.memoizedState===null&&xt(e);break;case 30:xt(e);break;default:xt(e)}a=a.sibling}}function ge(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,u=a,f=e,o=f.flags;switch(f.tag){case 0:case 11:case 15:ge(u,f,t),ku(4,f);break;case 1:if(ge(u,f,t),l=f,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(r){_(l,l.return,r)}if(l=f,u=l.updateQueue,u!==null){var d=l.stateNode;try{var s=u.shared.hiddenCallbacks;if(s!==null)for(u.shared.hiddenCallbacks=null,u=0;u<s.length;u++)Rc(s[u],d)}catch(r){_(l,l.return,r)}}t&&o&64&&vm(f),fu(f,f.return);break;case 27:Dm(f);case 26:case 5:ge(u,f,t),t&&l===null&&o&4&&bm(f),fu(f,f.return);break;case 12:ge(u,f,t);break;case 31:ge(u,f,t),t&&o&4&&Rm(u,f);break;case 13:ge(u,f,t),t&&o&4&&km(u,f);break;case 22:f.memoizedState===null&&ge(u,f,t),fu(f,f.return);break;case 30:break;default:ge(u,f,t)}e=e.sibling}}function ci(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&wu(t))}function mi(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&wu(a))}function $a(a,e,t,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)qm(a,e,t,l),e=e.sibling}function qm(a,e,t,l){var u=e.flags;switch(e.tag){case 0:case 11:case 15:$a(a,e,t,l),u&2048&&ku(9,e);break;case 1:$a(a,e,t,l);break;case 3:$a(a,e,t,l),u&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&wu(a)));break;case 12:if(u&2048){$a(a,e,t,l),a=e.stateNode;try{var f=e.memoizedProps,o=f.id,d=f.onPostCommit;typeof d=="function"&&d(o,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(s){_(e,e.return,s)}}else $a(a,e,t,l);break;case 31:$a(a,e,t,l);break;case 13:$a(a,e,t,l);break;case 23:break;case 22:f=e.stateNode,o=e.alternate,e.memoizedState!==null?f._visibility&2?$a(a,e,t,l):ou(a,e):f._visibility&2?$a(a,e,t,l):(f._visibility|=2,Vt(a,e,t,l,(e.subtreeFlags&10256)!==0||!1)),u&2048&&ci(o,e);break;case 24:$a(a,e,t,l),u&2048&&mi(e.alternate,e);break;default:$a(a,e,t,l)}}function Vt(a,e,t,l,u){for(u=u&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var f=a,o=e,d=t,s=l,r=o.flags;switch(o.tag){case 0:case 11:case 15:Vt(f,o,d,s,u),ku(8,o);break;case 23:break;case 22:var x=o.stateNode;o.memoizedState!==null?x._visibility&2?Vt(f,o,d,s,u):ou(f,o):(x._visibility|=2,Vt(f,o,d,s,u)),u&&r&2048&&ci(o.alternate,o);break;case 24:Vt(f,o,d,s,u),u&&r&2048&&mi(o.alternate,o);break;default:Vt(f,o,d,s,u)}e=e.sibling}}function ou(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,l=e,u=l.flags;switch(l.tag){case 22:ou(t,l),u&2048&&ci(l.alternate,l);break;case 24:ou(t,l),u&2048&&mi(l.alternate,l);break;default:ou(t,l)}e=e.sibling}}var Kl=8192;function Xt(a,e,t){if(a.subtreeFlags&Kl)for(a=a.child;a!==null;)Em(a,e,t),a=a.sibling}function Em(a,e,t){switch(a.tag){case 26:Xt(a,e,t),a.flags&Kl&&a.memoizedState!==null&&zx(t,ae,a.memoizedState,a.memoizedProps);break;case 5:Xt(a,e,t);break;case 3:case 4:var l=ae;ae=ro(a.stateNode.containerInfo),Xt(a,e,t),ae=l;break;case 22:a.memoizedState===null&&(l=a.alternate,l!==null&&l.memoizedState!==null?(l=Kl,Kl=16777216,Xt(a,e,t),Kl=l):Xt(a,e,t));break;default:Xt(a,e,t)}}function zm(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function Pl(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];ra=l,Fm(l,a)}zm(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Hm(a),a=a.sibling}function Hm(a){switch(a.tag){case 0:case 11:case 15:Pl(a),a.flags&2048&&ot(9,a,a.return);break;case 3:Pl(a);break;case 12:Pl(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,qf(a)):Pl(a);break;default:Pl(a)}}function qf(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];ra=l,Fm(l,a)}zm(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:ot(8,e,e.return),qf(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,qf(e));break;default:qf(e)}a=a.sibling}}function Fm(a,e){for(;ra!==null;){var t=ra;switch(t.tag){case 0:case 11:case 15:ot(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:wu(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,ra=l;else a:for(t=a;ra!==null;){l=ra;var u=l.sibling,f=l.return;if(Bm(l),l===t){ra=null;break a}if(u!==null){u.return=f,ra=u;break a}ra=f}}}var ax={getCacheForType:function(a){var e=xa(da),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return xa(da).controller.signal}},ex=typeof WeakMap=="function"?WeakMap:Map,F=0,V=null,k=null,U=0,G=0,ka=null,Ze=!1,Dl=!1,pi=!1,ke=0,ea=0,dt=0,yt=0,Li=0,qa=0,Sl=0,du=null,Da=null,ps=!1,Do=0,Nm=0,lo=1/0,uo=null,$e=null,ia=0,at=null,gl=null,De=0,Ls=0,hs=null,Gm=null,su=0,xs=null;function Fa(){return(F&2)!==0&&U!==0?U&-U:M.T!==null?xi():Kr()}function _m(){if(qa===0)if((U&536870912)===0||z){var a=sf;sf<<=1,(sf&3932160)===0&&(sf=262144),qa=a}else qa=536870912;return a=Ga.current,a!==null&&(a.flags|=32),qa}function Ta(a,e,t){(a===V&&(G===2||G===9)||a.cancelPendingCommit!==null)&&(Cl(a,0),Ye(a,U,qa,!1)),Du(a,t),((F&2)===0||a!==V)&&(a===V&&((F&2)===0&&(yt|=t),ea===4&&Ye(a,U,qa,!1)),ne(a))}function Pm(a,e,t){if((F&6)!==0)throw Error(g(327));var l=!t&&(e&127)===0&&(e&a.expiredLanes)===0||Mu(a,e),u=l?ux(a,e):Dd(a,e,!0),f=l;do{if(u===0){Dl&&!l&&Ye(a,e,0,!1);break}else{if(t=a.current.alternate,f&&!tx(t)){u=Dd(a,e,!1),f=!1;continue}if(u===2){if(f=e,a.errorRecoveryDisabledLanes&f)var o=0;else o=a.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;a:{var d=a;u=du;var s=d.current.memoizedState.isDehydrated;if(s&&(Cl(d,o).flags|=256),o=Dd(d,o,!1),o!==2){if(pi&&!s){d.errorRecoveryDisabledLanes|=f,yt|=f,u=4;break a}f=Da,Da=u,f!==null&&(Da===null?Da=f:Da.push.apply(Da,f))}u=o}if(f=!1,u!==2)continue}}if(u===1){Cl(a,0),Ye(a,e,0,!0);break}a:{switch(l=a,f=u,f){case 0:case 1:throw Error(g(345));case 4:if((e&4194048)!==e)break;case 6:Ye(l,e,qa,!Ze);break a;case 2:Da=null;break;case 3:case 5:break;default:throw Error(g(329))}if((e&62914560)===e&&(u=Do+300-Ea(),10<u)){if(Ye(l,e,qa,!Ze),ho(l,0,!0)!==0)break a;De=e,l.timeoutHandle=ip(dr.bind(null,l,t,Da,uo,ps,e,qa,yt,Sl,Ze,f,"Throttled",-0,0),u);break a}dr(l,t,Da,uo,ps,e,qa,yt,Sl,Ze,f,null,-0,0)}}break}while(!0);ne(a)}function dr(a,e,t,l,u,f,o,d,s,r,x,L,c,h){if(a.timeoutHandle=-1,L=e.subtreeFlags,L&8192||(L&16785408)===16785408){L={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ve},Em(e,f,L);var v=(f&62914560)===f?Do-Ea():(f&4194048)===f?Nm-Ea():0;if(v=Hx(L,v),v!==null){De=f,a.cancelPendingCommit=v(ir.bind(null,a,e,f,t,l,u,o,d,s,x,L,null,c,h)),Ye(a,f,o,!r);return}}ir(a,e,f,t,l,u,o,d,s)}function tx(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],f=u.getSnapshot;u=u.value;try{if(!Na(f(),u))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ye(a,e,t,l){e&=~Li,e&=~yt,a.suspendedLanes|=e,a.pingedLanes&=~e,l&&(a.warmLanes|=e),l=a.expirationTimes;for(var u=e;0<u;){var f=31-Ha(u),o=1<<f;l[f]=-1,u&=~o}t!==0&&Yr(a,t,e)}function To(){return(F&6)===0?(Ou(0,!1),!1):!0}function hi(){if(k!==null){if(G===0)var a=k.return;else a=k,Ae=kt=null,ei(a),il=null,hu=0,a=k;for(;a!==null;)ym(a.alternate,a),a=a.return;k=null}}function Cl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,Cx(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),De=0,hi(),V=a,k=t=be(a.current,null),U=e,G=0,ka=null,Ze=!1,Dl=Mu(a,e),pi=!1,Sl=qa=Li=yt=dt=ea=0,Da=du=null,ps=!1,(e&8)!==0&&(e|=e&32);var l=a.entangledLanes;if(l!==0)for(a=a.entanglements,l&=e;0<l;){var u=31-Ha(l),f=1<<u;e|=a[u],l&=~f}return ke=e,Co(),t}function Xm(a,e){B=null,M.H=Su,e===Ml||e===yo?(e=Fn(),G=3):e===Qs?(e=Fn(),G=4):G=e===ni?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ka=e,k===null&&(ea=1,ao(a,Qa(e,a.current)))}function Vm(){var a=Ga.current;return a===null?!0:(U&4194048)===U?Ka===null:(U&62914560)===U||(U&536870912)!==0?a===Ka:!1}function Zm(){var a=M.H;return M.H=Su,a===null?Su:a}function Ym(){var a=M.A;return M.A=ax,a}function fo(){ea=4,Ze||(U&4194048)!==U&&Ga.current!==null||(Dl=!0),(dt&134217727)===0&&(yt&134217727)===0||V===null||Ye(V,U,qa,!1)}function Dd(a,e,t){var l=F;F|=2;var u=Zm(),f=Ym();(V!==a||U!==e)&&(uo=null,Cl(a,e)),e=!1;var o=ea;a:do try{if(G!==0&&k!==null){var d=k,s=ka;switch(G){case 8:hi(),o=6;break a;case 3:case 2:case 9:case 6:Ga.current===null&&(e=!0);var r=G;if(G=0,ka=null,ul(a,d,s,r),t&&Dl){o=0;break a}break;default:r=G,G=0,ka=null,ul(a,d,s,r)}}lx(),o=ea;break}catch(x){Xm(a,x)}while(!0);return e&&a.shellSuspendCounter++,Ae=kt=null,F=l,M.H=u,M.A=f,k===null&&(V=null,U=0,Co()),o}function lx(){for(;k!==null;)Qm(k)}function ux(a,e){var t=F;F|=2;var l=Zm(),u=Ym();V!==a||U!==e?(uo=null,lo=Ea()+500,Cl(a,e)):Dl=Mu(a,e);a:do try{if(G!==0&&k!==null){e=k;var f=ka;e:switch(G){case 1:G=0,ka=null,ul(a,e,f,1);break;case 2:case 9:if(Hn(f)){G=0,ka=null,sr(e);break}e=function(){G!==2&&G!==9||V!==a||(G=7),ne(a)},f.then(e,e);break a;case 3:G=7;break a;case 4:G=5;break a;case 7:Hn(f)?(G=0,ka=null,sr(e)):(G=0,ka=null,ul(a,e,f,7));break;case 5:var o=null;switch(k.tag){case 26:o=k.memoizedState;case 5:case 27:var d=k;if(o?pp(o):d.stateNode.complete){G=0,ka=null;var s=d.sibling;if(s!==null)k=s;else{var r=d.return;r!==null?(k=r,Bo(r)):k=null}break e}}G=0,ka=null,ul(a,e,f,5);break;case 6:G=0,ka=null,ul(a,e,f,6);break;case 8:hi(),ea=6;break a;default:throw Error(g(462))}}fx();break}catch(x){Xm(a,x)}while(!0);return Ae=kt=null,M.H=l,M.A=u,F=t,k!==null?0:(V=null,U=0,Co(),ea)}function fx(){for(;k!==null&&!TL();)Qm(k)}function Qm(a){var e=Im(a.alternate,a,ke);a.memoizedProps=a.pendingProps,e===null?Bo(a):k=e}function sr(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=er(t,e,e.pendingProps,e.type,void 0,U);break;case 11:e=er(t,e,e.pendingProps,e.type.render,e.ref,U);break;case 5:ei(e);default:ym(t,e),e=k=yc(e,ke),e=Im(t,e,ke)}a.memoizedProps=a.pendingProps,e===null?Bo(a):k=e}function ul(a,e,t,l){Ae=kt=null,ei(e),il=null,hu=0;var u=e.return;try{if(Yh(a,u,e,t,U)){ea=1,ao(a,Qa(t,a.current)),k=null;return}}catch(f){if(u!==null)throw k=u,f;ea=1,ao(a,Qa(t,a.current)),k=null;return}e.flags&32768?(z||l===1?a=!0:Dl||(U&536870912)!==0?a=!1:(Ze=a=!0,(l===2||l===9||l===3||l===6)&&(l=Ga.current,l!==null&&l.tag===13&&(l.flags|=16384))),jm(e,a)):Bo(e)}function Bo(a){var e=a;do{if((e.flags&32768)!==0){jm(e,Ze);return}a=e.return;var t=Kh(e.alternate,e,ke);if(t!==null){k=t;return}if(e=e.sibling,e!==null){k=e;return}k=e=a}while(e!==null);ea===0&&(ea=5)}function jm(a,e){do{var t=Jh(a.alternate,a);if(t!==null){t.flags&=32767,k=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){k=a;return}k=a=t}while(a!==null);ea=6,k=null}function ir(a,e,t,l,u,f,o,d,s){a.cancelPendingCommit=null;do wo();while(ia!==0);if((F&6)!==0)throw Error(g(327));if(e!==null){if(e===a.current)throw Error(g(177));if(f=e.lanes|e.childLanes,f|=Gs,HL(a,t,f,o,d,s),a===V&&(k=V=null,U=0),gl=e,at=a,De=t,Ls=f,hs=u,Gm=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,ix(Pf,function(){return ap(),null})):(a.callbackNode=null,a.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=M.T,M.T=null,u=N.p,N.p=2,o=F,F|=4;try{Wh(a,e,t)}finally{F=o,N.p=u,M.T=l}}ia=1,Km(),Jm(),Wm()}}function Km(){if(ia===1){ia=0;var a=at,e=gl,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=M.T,M.T=null;var l=N.p;N.p=2;var u=F;F|=4;try{Om(e,a);var f=Is,o=pc(a.containerInfo),d=f.focusedElem,s=f.selectionRange;if(o!==d&&d&&d.ownerDocument&&mc(d.ownerDocument.documentElement,d)){if(s!==null&&Ns(d)){var r=s.start,x=s.end;if(x===void 0&&(x=r),"selectionStart"in d)d.selectionStart=r,d.selectionEnd=Math.min(x,d.value.length);else{var L=d.ownerDocument||document,c=L&&L.defaultView||window;if(c.getSelection){var h=c.getSelection(),v=d.textContent.length,b=Math.min(s.start,v),O=s.end===void 0?b:Math.min(s.end,v);!h.extend&&b>O&&(o=O,O=b,b=o);var n=Rn(d,b),i=Rn(d,O);if(n&&i&&(h.rangeCount!==1||h.anchorNode!==n.node||h.anchorOffset!==n.offset||h.focusNode!==i.node||h.focusOffset!==i.offset)){var p=L.createRange();p.setStart(n.node,n.offset),h.removeAllRanges(),b>O?(h.addRange(p),h.extend(i.node,i.offset)):(p.setEnd(i.node,i.offset),h.addRange(p))}}}}for(L=[],h=d;h=h.parentNode;)h.nodeType===1&&L.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<L.length;d++){var S=L[d];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}po=!!Cs,Is=Cs=null}finally{F=u,N.p=l,M.T=t}}a.current=e,ia=2}}function Jm(){if(ia===2){ia=0;var a=at,e=gl,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=M.T,M.T=null;var l=N.p;N.p=2;var u=F;F|=4;try{Tm(a,e.alternate,e)}finally{F=u,N.p=l,M.T=t}}ia=3}}function Wm(){if(ia===4||ia===3){ia=0,BL();var a=at,e=gl,t=De,l=Gm;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ia=5:(ia=0,gl=at=null,$m(a,a.pendingLanes));var u=a.pendingLanes;if(u===0&&($e=null),Os(t),e=e.stateNode,za&&typeof za.onCommitFiberRoot=="function")try{za.onCommitFiberRoot(bu,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=M.T,u=N.p,N.p=2,M.T=null;try{for(var f=a.onRecoverableError,o=0;o<l.length;o++){var d=l[o];f(d.value,{componentStack:d.stack})}}finally{M.T=e,N.p=u}}(De&3)!==0&&wo(),ne(a),u=a.pendingLanes,(t&261930)!==0&&(u&42)!==0?a===xs?su++:(su=0,xs=a):su=0,Ou(0,!1)}}function $m(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,wu(e)))}function wo(){return Km(),Jm(),Wm(),ap()}function ap(){if(ia!==5)return!1;var a=at,e=Ls;Ls=0;var t=Os(De),l=M.T,u=N.p;try{N.p=32>t?32:t,M.T=null,t=hs,hs=null;var f=at,o=De;if(ia=0,gl=at=null,De=0,(F&6)!==0)throw Error(g(331));var d=F;if(F|=4,Hm(f.current),qm(f,f.current,o,t),F=d,Ou(0,!1),za&&typeof za.onPostCommitFiberRoot=="function")try{za.onPostCommitFiberRoot(bu,f)}catch{}return!0}finally{N.p=u,M.T=l,$m(a,e)}}function nr(a,e,t){e=Qa(t,e),e=ns(a.stateNode,e,2),a=We(a,e,2),a!==null&&(Du(a,2),ne(a))}function _(a,e,t){if(a.tag===3)nr(a,a,t);else for(;e!==null;){if(e.tag===3){nr(e,a,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&($e===null||!$e.has(l))){a=Qa(t,a),t=Lm(2),l=We(e,t,2),l!==null&&(hm(t,l,e,a),Du(l,2),ne(l));break}}e=e.return}}function Td(a,e,t){var l=a.pingCache;if(l===null){l=a.pingCache=new ex;var u=new Set;l.set(e,u)}else u=l.get(e),u===void 0&&(u=new Set,l.set(e,u));u.has(t)||(pi=!0,u.add(t),a=ox.bind(null,a,e,t),e.then(a,a))}function ox(a,e,t){var l=a.pingCache;l!==null&&l.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,V===a&&(U&t)===t&&(ea===4||ea===3&&(U&62914560)===U&&300>Ea()-Do?(F&2)===0&&Cl(a,0):Li|=t,Sl===U&&(Sl=0)),ne(a)}function ep(a,e){e===0&&(e=Zr()),a=Rt(a,e),a!==null&&(Du(a,e),ne(a))}function dx(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),ep(a,t)}function sx(a,e){var t=0;switch(a.tag){case 31:case 13:var l=a.stateNode,u=a.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=a.stateNode;break;case 22:l=a.stateNode._retryCache;break;default:throw Error(g(314))}l!==null&&l.delete(e),ep(a,t)}function ix(a,e){return Rs(a,e)}var oo=null,Zt=null,Ss=!1,so=!1,Bd=!1,Qe=0;function ne(a){a!==Zt&&a.next===null&&(Zt===null?oo=Zt=a:Zt=Zt.next=a),so=!0,Ss||(Ss=!0,rx())}function Ou(a,e){if(!Bd&&so){Bd=!0;do for(var t=!1,l=oo;l!==null;){if(!e)if(a!==0){var u=l.pendingLanes;if(u===0)var f=0;else{var o=l.suspendedLanes,d=l.pingedLanes;f=(1<<31-Ha(42|a)+1)-1,f&=u&~(o&~d),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(t=!0,rr(l,f))}else f=U,f=ho(l,l===V?f:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(f&3)===0||Mu(l,f)||(t=!0,rr(l,f));l=l.next}while(t);Bd=!1}}function nx(){tp()}function tp(){so=Ss=!1;var a=0;Qe!==0&&gx()&&(a=Qe);for(var e=Ea(),t=null,l=oo;l!==null;){var u=l.next,f=lp(l,e);f===0?(l.next=null,t===null?oo=u:t.next=u,u===null&&(Zt=t)):(t=l,(a!==0||(f&3)!==0)&&(so=!0)),l=u}ia!==0&&ia!==5||Ou(a,!1),Qe!==0&&(Qe=0)}function lp(a,e){for(var t=a.suspendedLanes,l=a.pingedLanes,u=a.expirationTimes,f=a.pendingLanes&-62914561;0<f;){var o=31-Ha(f),d=1<<o,s=u[o];s===-1?((d&t)===0||(d&l)!==0)&&(u[o]=zL(d,e)):s<=e&&(a.expiredLanes|=d),f&=~d}if(e=V,t=U,t=ho(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l=a.callbackNode,t===0||a===e&&(G===2||G===9)||a.cancelPendingCommit!==null)return l!==null&&l!==null&&ud(l),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||Mu(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(l!==null&&ud(l),Os(t)){case 2:case 8:t=Xr;break;case 32:t=Pf;break;case 268435456:t=Vr;break;default:t=Pf}return l=up.bind(null,a),t=Rs(t,l),a.callbackPriority=e,a.callbackNode=t,e}return l!==null&&l!==null&&ud(l),a.callbackPriority=2,a.callbackNode=null,2}function up(a,e){if(ia!==0&&ia!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(wo()&&a.callbackNode!==t)return null;var l=U;return l=ho(a,a===V?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l===0?null:(Pm(a,l,e),lp(a,Ea()),a.callbackNode!=null&&a.callbackNode===t?up.bind(null,a):null)}function rr(a,e){if(wo())return null;Pm(a,e,!0)}function rx(){Ix(function(){(F&6)!==0?Rs(Pr,nx):tp()})}function xi(){if(Qe===0){var a=Ll;a===0&&(a=df,df<<=1,(df&261888)===0&&(df=256)),Qe=a}return Qe}function cr(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Mf(""+a)}function mr(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function cx(a,e,t,l,u){if(e==="submit"&&t&&t.stateNode===u){var f=cr((u[Ba]||null).action),o=l.submitter;o&&(e=(e=o[Ba]||null)?cr(e.formAction):o.getAttribute("formAction"),e!==null&&(f=e,o=null));var d=new xo("action","action",null,l,u);a.push({event:d,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Qe!==0){var s=o?mr(u,o):new FormData(u);ss(t,{pending:!0,data:s,method:u.method,action:f},null,s)}}else typeof f=="function"&&(d.preventDefault(),s=o?mr(u,o):new FormData(u),ss(t,{pending:!0,data:s,method:u.method,action:f},f,s))},currentTarget:u}]})}}for(Cf=0;Cf<Kd.length;Cf++)If=Kd[Cf],pr=If.toLowerCase(),Lr=If[0].toUpperCase()+If.slice(1),ee(pr,"on"+Lr);var If,pr,Lr,Cf;ee(hc,"onAnimationEnd");ee(xc,"onAnimationIteration");ee(Sc,"onAnimationStart");ee("dblclick","onDoubleClick");ee("focusin","onFocus");ee("focusout","onBlur");ee(wh,"onTransitionRun");ee(Rh,"onTransitionStart");ee(kh,"onTransitionCancel");ee(gc,"onTransitionEnd");ml("onMouseEnter",["mouseout","mouseover"]);ml("onMouseLeave",["mouseout","mouseover"]);ml("onPointerEnter",["pointerout","pointerover"]);ml("onPointerLeave",["pointerout","pointerover"]);Tt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gu));function fp(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var l=a[t],u=l.event;l=l.listeners;a:{var f=void 0;if(e)for(var o=l.length-1;0<=o;o--){var d=l[o],s=d.instance,r=d.currentTarget;if(d=d.listener,s!==f&&u.isPropagationStopped())break a;f=d,u.currentTarget=r;try{f(u)}catch(x){Vf(x)}u.currentTarget=null,f=s}else for(o=0;o<l.length;o++){if(d=l[o],s=d.instance,r=d.currentTarget,d=d.listener,s!==f&&u.isPropagationStopped())break a;f=d,u.currentTarget=r;try{f(u)}catch(x){Vf(x)}u.currentTarget=null,f=s}}}}function R(a,e){var t=e[_d];t===void 0&&(t=e[_d]=new Set);var l=a+"__bubble";t.has(l)||(op(e,a,2,!1),t.add(l))}function wd(a,e,t){var l=0;e&&(l|=4),op(t,a,l,e)}var yf="_reactListening"+Math.random().toString(36).slice(2);function Si(a){if(!a[yf]){a[yf]=!0,Jr.forEach(function(t){t!=="selectionchange"&&(mx.has(t)||wd(t,!1,a),wd(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[yf]||(e[yf]=!0,wd("selectionchange",!1,e))}}function op(a,e,t,l){switch(gp(e)){case 2:var u=Gx;break;case 8:u=_x;break;default:u=yi}t=u.bind(null,e,t,a),u=void 0,!Yd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(u=!0),l?u!==void 0?a.addEventListener(e,t,{capture:!0,passive:u}):a.addEventListener(e,t,!0):u!==void 0?a.addEventListener(e,t,{passive:u}):a.addEventListener(e,t,!1)}function Rd(a,e,t,l,u){var f=l;if((e&1)===0&&(e&2)===0&&l!==null)a:for(;;){if(l===null)return;var o=l.tag;if(o===3||o===4){var d=l.stateNode.containerInfo;if(d===u)break;if(o===4)for(o=l.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===u)return;o=o.return}for(;d!==null;){if(o=jt(d),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){l=f=o;continue a}d=d.parentNode}}l=l.return}fc(function(){var r=f,x=Es(t),L=[];a:{var c=Cc.get(a);if(c!==void 0){var h=xo,v=a;switch(a){case"keypress":if(Tf(t)===0)break a;case"keydown":case"keyup":h=sh;break;case"focusin":v="focus",h=id;break;case"focusout":v="blur",h=id;break;case"beforeblur":case"afterblur":h=id;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=yn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=KL;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=rh;break;case hc:case xc:case Sc:h=$L;break;case gc:h=mh;break;case"scroll":case"scrollend":h=QL;break;case"wheel":h=Lh;break;case"copy":case"cut":case"paste":h=eh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=An;break;case"toggle":case"beforetoggle":h=xh}var b=(e&4)!==0,O=!b&&(a==="scroll"||a==="scrollend"),n=b?c!==null?c+"Capture":null:c;b=[];for(var i=r,p;i!==null;){var S=i;if(p=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||p===null||n===null||(S=ru(i,n),S!=null&&b.push(Cu(i,S,p))),O)break;i=i.return}0<b.length&&(c=new h(c,v,null,t,x),L.push({event:c,listeners:b}))}}if((e&7)===0){a:{if(c=a==="mouseover"||a==="pointerover",h=a==="mouseout"||a==="pointerout",c&&t!==Zd&&(v=t.relatedTarget||t.fromElement)&&(jt(v)||v[vl]))break a;if((h||c)&&(c=x.window===x?x:(c=x.ownerDocument)?c.defaultView||c.parentWindow:window,h?(v=t.relatedTarget||t.toElement,h=r,v=v?jt(v):null,v!==null&&(O=Au(v),b=v.tag,v!==O||b!==5&&b!==27&&b!==6)&&(v=null)):(h=null,v=r),h!==v)){if(b=yn,S="onMouseLeave",n="onMouseEnter",i="mouse",(a==="pointerout"||a==="pointerover")&&(b=An,S="onPointerLeave",n="onPointerEnter",i="pointer"),O=h==null?c:Ql(h),p=v==null?c:Ql(v),c=new b(S,i+"leave",h,t,x),c.target=O,c.relatedTarget=p,S=null,jt(x)===r&&(b=new b(n,i+"enter",v,t,x),b.target=p,b.relatedTarget=O,S=b),O=S,h&&v)e:{for(b=px,n=h,i=v,p=0,S=n;S;S=b(S))p++;S=0;for(var A=i;A;A=b(A))S++;for(;0<p-S;)n=b(n),p--;for(;0<S-p;)i=b(i),S--;for(;p--;){if(n===i||i!==null&&n===i.alternate){b=n;break e}n=b(n),i=b(i)}b=null}else b=null;h!==null&&hr(L,c,h,b,!1),v!==null&&O!==null&&hr(L,O,v,b,!0)}}a:{if(c=r?Ql(r):window,h=c.nodeName&&c.nodeName.toLowerCase(),h==="select"||h==="input"&&c.type==="file")var I=Tn;else if(Dn(c))if(rc)I=Dh;else{I=bh;var y=Ah}else h=c.nodeName,!h||h.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?r&&qs(r.elementType)&&(I=Tn):I=Mh;if(I&&(I=I(a,r))){nc(L,I,t,x);break a}y&&y(a,c,r),a==="focusout"&&r&&c.type==="number"&&r.memoizedProps.value!=null&&Vd(c,"number",c.value)}switch(y=r?Ql(r):window,a){case"focusin":(Dn(y)||y.contentEditable==="true")&&(Wt=y,Qd=r,$l=null);break;case"focusout":$l=Qd=Wt=null;break;case"mousedown":jd=!0;break;case"contextmenu":case"mouseup":case"dragend":jd=!1,kn(L,t,x);break;case"selectionchange":if(Bh)break;case"keydown":case"keyup":kn(L,t,x)}var D;if(Fs)a:{switch(a){case"compositionstart":var w="onCompositionStart";break a;case"compositionend":w="onCompositionEnd";break a;case"compositionupdate":w="onCompositionUpdate";break a}w=void 0}else Jt?sc(a,t)&&(w="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(dc&&t.locale!=="ko"&&(Jt||w!=="onCompositionStart"?w==="onCompositionEnd"&&Jt&&(D=oc()):(Ve=x,zs="value"in Ve?Ve.value:Ve.textContent,Jt=!0)),y=io(r,w),0<y.length&&(w=new vn(w,a,null,t,x),L.push({event:w,listeners:y}),D?w.data=D:(D=ic(t),D!==null&&(w.data=D)))),(D=gh?Ch(a,t):Ih(a,t))&&(w=io(r,"onBeforeInput"),0<w.length&&(y=new vn("onBeforeInput","beforeinput",null,t,x),L.push({event:y,listeners:w}),y.data=D)),cx(L,a,r,t,x)}fp(L,e)})}function Cu(a,e,t){return{instance:a,listener:e,currentTarget:t}}function io(a,e){for(var t=e+"Capture",l=[];a!==null;){var u=a,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=ru(a,t),u!=null&&l.unshift(Cu(a,u,f)),u=ru(a,e),u!=null&&l.push(Cu(a,u,f))),a.tag===3)return l;a=a.return}return[]}function px(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function hr(a,e,t,l,u){for(var f=e._reactName,o=[];t!==null&&t!==l;){var d=t,s=d.alternate,r=d.stateNode;if(d=d.tag,s!==null&&s===l)break;d!==5&&d!==26&&d!==27||r===null||(s=r,u?(r=ru(t,f),r!=null&&o.unshift(Cu(t,r,s))):u||(r=ru(t,f),r!=null&&o.push(Cu(t,r,s)))),t=t.return}o.length!==0&&a.push({event:e,listeners:o})}var Lx=/\r\n?/g,hx=/\u0000|\uFFFD/g;function xr(a){return(typeof a=="string"?a:""+a).replace(Lx,`
`).replace(hx,"")}function dp(a,e){return e=xr(e),xr(a)===e}function P(a,e,t,l,u,f){switch(t){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||pl(a,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&pl(a,""+l);break;case"className":rf(a,"class",l);break;case"tabIndex":rf(a,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":rf(a,t,l);break;case"style":uc(a,l,f);break;case"data":if(e!=="object"){rf(a,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Mf(""+l),a.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(t==="formAction"?(e!=="input"&&P(a,e,"name",u.name,u,null),P(a,e,"formEncType",u.formEncType,u,null),P(a,e,"formMethod",u.formMethod,u,null),P(a,e,"formTarget",u.formTarget,u,null)):(P(a,e,"encType",u.encType,u,null),P(a,e,"method",u.method,u,null),P(a,e,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Mf(""+l),a.setAttribute(t,l);break;case"onClick":l!=null&&(a.onclick=ve);break;case"onScroll":l!=null&&R("scroll",a);break;case"onScrollEnd":l!=null&&R("scrollend",a);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(g(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(g(60));a.innerHTML=t}}break;case"multiple":a.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":a.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){a.removeAttribute("xlink:href");break}t=Mf(""+l),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""+l):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":l===!0?a.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,l):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?a.setAttribute(t,l):a.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?a.removeAttribute(t):a.setAttribute(t,l);break;case"popover":R("beforetoggle",a),R("toggle",a),bf(a,"popover",l);break;case"xlinkActuate":Le(a,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Le(a,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Le(a,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Le(a,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Le(a,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Le(a,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Le(a,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Le(a,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Le(a,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":bf(a,"is",l);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=ZL.get(t)||t,bf(a,t,l))}}function gs(a,e,t,l,u,f){switch(t){case"style":uc(a,l,f);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(g(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(g(60));a.innerHTML=t}}break;case"children":typeof l=="string"?pl(a,l):(typeof l=="number"||typeof l=="bigint")&&pl(a,""+l);break;case"onScroll":l!=null&&R("scroll",a);break;case"onScrollEnd":l!=null&&R("scrollend",a);break;case"onClick":l!=null&&(a.onclick=ve);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Wr.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),e=t.slice(2,u?t.length-7:void 0),f=a[Ba]||null,f=f!=null?f[t]:null,typeof f=="function"&&a.removeEventListener(e,f,u),typeof l=="function")){typeof f!="function"&&f!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,l,u);break a}t in a?a[t]=l:l===!0?a.setAttribute(t,""):bf(a,t,l)}}}function Sa(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":R("error",a),R("load",a);var l=!1,u=!1,f;for(f in t)if(t.hasOwnProperty(f)){var o=t[f];if(o!=null)switch(f){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(g(137,e));default:P(a,e,f,o,t,null)}}u&&P(a,e,"srcSet",t.srcSet,t,null),l&&P(a,e,"src",t.src,t,null);return;case"input":R("invalid",a);var d=f=o=u=null,s=null,r=null;for(l in t)if(t.hasOwnProperty(l)){var x=t[l];if(x!=null)switch(l){case"name":u=x;break;case"type":o=x;break;case"checked":s=x;break;case"defaultChecked":r=x;break;case"value":f=x;break;case"defaultValue":d=x;break;case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(g(137,e));break;default:P(a,e,l,x,t,null)}}ec(a,f,d,s,r,o,u,!1);return;case"select":R("invalid",a),l=o=f=null;for(u in t)if(t.hasOwnProperty(u)&&(d=t[u],d!=null))switch(u){case"value":f=d;break;case"defaultValue":o=d;break;case"multiple":l=d;default:P(a,e,u,d,t,null)}e=f,t=o,a.multiple=!!l,e!=null?ol(a,!!l,e,!1):t!=null&&ol(a,!!l,t,!0);return;case"textarea":R("invalid",a),f=u=l=null;for(o in t)if(t.hasOwnProperty(o)&&(d=t[o],d!=null))switch(o){case"value":l=d;break;case"defaultValue":u=d;break;case"children":f=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(g(91));break;default:P(a,e,o,d,t,null)}lc(a,l,u,f);return;case"option":for(s in t)t.hasOwnProperty(s)&&(l=t[s],l!=null)&&(s==="selected"?a.selected=l&&typeof l!="function"&&typeof l!="symbol":P(a,e,s,l,t,null));return;case"dialog":R("beforetoggle",a),R("toggle",a),R("cancel",a),R("close",a);break;case"iframe":case"object":R("load",a);break;case"video":case"audio":for(l=0;l<gu.length;l++)R(gu[l],a);break;case"image":R("error",a),R("load",a);break;case"details":R("toggle",a);break;case"embed":case"source":case"link":R("error",a),R("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(g(137,e));default:P(a,e,r,l,t,null)}return;default:if(qs(e)){for(x in t)t.hasOwnProperty(x)&&(l=t[x],l!==void 0&&gs(a,e,x,l,t,void 0));return}}for(d in t)t.hasOwnProperty(d)&&(l=t[d],l!=null&&P(a,e,d,l,t,null))}function xx(a,e,t,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,o=null,d=null,s=null,r=null,x=null;for(h in t){var L=t[h];if(t.hasOwnProperty(h)&&L!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=L;default:l.hasOwnProperty(h)||P(a,e,h,null,l,L)}}for(var c in l){var h=l[c];if(L=t[c],l.hasOwnProperty(c)&&(h!=null||L!=null))switch(c){case"type":f=h;break;case"name":u=h;break;case"checked":r=h;break;case"defaultChecked":x=h;break;case"value":o=h;break;case"defaultValue":d=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(g(137,e));break;default:h!==L&&P(a,e,c,h,l,L)}}Xd(a,o,d,s,r,x,f,u);return;case"select":h=o=d=c=null;for(f in t)if(s=t[f],t.hasOwnProperty(f)&&s!=null)switch(f){case"value":break;case"multiple":h=s;default:l.hasOwnProperty(f)||P(a,e,f,null,l,s)}for(u in l)if(f=l[u],s=t[u],l.hasOwnProperty(u)&&(f!=null||s!=null))switch(u){case"value":c=f;break;case"defaultValue":d=f;break;case"multiple":o=f;default:f!==s&&P(a,e,u,f,l,s)}e=d,t=o,l=h,c!=null?ol(a,!!t,c,!1):!!l!=!!t&&(e!=null?ol(a,!!t,e,!0):ol(a,!!t,t?[]:"",!1));return;case"textarea":h=c=null;for(d in t)if(u=t[d],t.hasOwnProperty(d)&&u!=null&&!l.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:P(a,e,d,null,l,u)}for(o in l)if(u=l[o],f=t[o],l.hasOwnProperty(o)&&(u!=null||f!=null))switch(o){case"value":c=u;break;case"defaultValue":h=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(g(91));break;default:u!==f&&P(a,e,o,u,l,f)}tc(a,c,h);return;case"option":for(var v in t)c=t[v],t.hasOwnProperty(v)&&c!=null&&!l.hasOwnProperty(v)&&(v==="selected"?a.selected=!1:P(a,e,v,null,l,c));for(s in l)c=l[s],h=t[s],l.hasOwnProperty(s)&&c!==h&&(c!=null||h!=null)&&(s==="selected"?a.selected=c&&typeof c!="function"&&typeof c!="symbol":P(a,e,s,c,l,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in t)c=t[b],t.hasOwnProperty(b)&&c!=null&&!l.hasOwnProperty(b)&&P(a,e,b,null,l,c);for(r in l)if(c=l[r],h=t[r],l.hasOwnProperty(r)&&c!==h&&(c!=null||h!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(g(137,e));break;default:P(a,e,r,c,l,h)}return;default:if(qs(e)){for(var O in t)c=t[O],t.hasOwnProperty(O)&&c!==void 0&&!l.hasOwnProperty(O)&&gs(a,e,O,void 0,l,c);for(x in l)c=l[x],h=t[x],!l.hasOwnProperty(x)||c===h||c===void 0&&h===void 0||gs(a,e,x,c,l,h);return}}for(var n in t)c=t[n],t.hasOwnProperty(n)&&c!=null&&!l.hasOwnProperty(n)&&P(a,e,n,null,l,c);for(L in l)c=l[L],h=t[L],!l.hasOwnProperty(L)||c===h||c==null&&h==null||P(a,e,L,c,l,h)}function Sr(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Sx(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],f=u.transferSize,o=u.initiatorType,d=u.duration;if(f&&d&&Sr(o)){for(o=0,d=u.responseEnd,l+=1;l<t.length;l++){var s=t[l],r=s.startTime;if(r>d)break;var x=s.transferSize,L=s.initiatorType;x&&Sr(L)&&(s=s.responseEnd,o+=x*(s<d?1:(d-r)/(s-r)))}if(--l,e+=8*(f+o)/(u.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var Cs=null,Is=null;function no(a){return a.nodeType===9?a:a.ownerDocument}function gr(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sp(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function ys(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var kd=null;function gx(){var a=window.event;return a&&a.type==="popstate"?a===kd?!1:(kd=a,!0):(kd=null,!1)}var ip=typeof setTimeout=="function"?setTimeout:void 0,Cx=typeof clearTimeout=="function"?clearTimeout:void 0,Cr=typeof Promise=="function"?Promise:void 0,Ix=typeof queueMicrotask=="function"?queueMicrotask:typeof Cr<"u"?function(a){return Cr.resolve(null).then(a).catch(yx)}:ip;function yx(a){setTimeout(function(){throw a})}function it(a){return a==="head"}function Ir(a,e){var t=e,l=0;do{var u=t.nextSibling;if(a.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){a.removeChild(u),yl(e);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")iu(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,iu(t);for(var f=t.firstChild;f;){var o=f.nextSibling,d=f.nodeName;f[Tu]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&f.rel.toLowerCase()==="stylesheet"||t.removeChild(f),f=o}}else t==="body"&&iu(a.ownerDocument.body);t=u}while(t);yl(e)}function yr(a,e){var t=a;a=0;do{var l=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=l}while(t)}function vs(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":vs(t),Us(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function vx(a,e,t,l){for(;a.nodeType===1;){var u=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(l){if(!a[Tu])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(f=a.getAttribute("rel"),f==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(f!==u.rel||a.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||a.getAttribute("title")!==(u.title==null?null:u.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(f=a.getAttribute("src"),(f!==(u.src==null?null:u.src)||a.getAttribute("type")!==(u.type==null?null:u.type)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&a.getAttribute("name")===f)return a}else return a;if(a=Ja(a.nextSibling),a===null)break}return null}function Ax(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=Ja(a.nextSibling),a===null))return null;return a}function np(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=Ja(a.nextSibling),a===null))return null;return a}function As(a){return a.data==="$?"||a.data==="$~"}function bs(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function bx(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var l=function(){e(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),a._reactRetry=l}}function Ja(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var Ms=null;function vr(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return Ja(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function Ar(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function rp(a,e,t){switch(e=no(t),a){case"html":if(a=e.documentElement,!a)throw Error(g(452));return a;case"head":if(a=e.head,!a)throw Error(g(453));return a;case"body":if(a=e.body,!a)throw Error(g(454));return a;default:throw Error(g(451))}}function iu(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Us(a)}var Wa=new Map,br=new Set;function ro(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Oe=N.d;N.d={f:Mx,r:Dx,D:Tx,C:Bx,L:wx,m:Rx,X:Ox,S:kx,M:Ux};function Mx(){var a=Oe.f(),e=To();return a||e}function Dx(a){var e=Al(a);e!==null&&e.tag===5&&e.type==="form"?um(e):Oe.r(a)}var Tl=typeof document>"u"?null:document;function cp(a,e,t){var l=Tl;if(l&&typeof e=="string"&&e){var u=Ya(e);u='link[rel="'+a+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),br.has(u)||(br.add(u),a={rel:a,crossOrigin:t,href:e},l.querySelector(u)===null&&(e=l.createElement("link"),Sa(e,"link",a),ca(e),l.head.appendChild(e)))}}function Tx(a){Oe.D(a),cp("dns-prefetch",a,null)}function Bx(a,e){Oe.C(a,e),cp("preconnect",a,e)}function wx(a,e,t){Oe.L(a,e,t);var l=Tl;if(l&&a&&e){var u='link[rel="preload"][as="'+Ya(e)+'"]';e==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+Ya(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+Ya(t.imageSizes)+'"]')):u+='[href="'+Ya(a)+'"]';var f=u;switch(e){case"style":f=Il(a);break;case"script":f=Bl(a)}Wa.has(f)||(a=J({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),Wa.set(f,a),l.querySelector(u)!==null||e==="style"&&l.querySelector(Uu(f))||e==="script"&&l.querySelector(qu(f))||(e=l.createElement("link"),Sa(e,"link",a),ca(e),l.head.appendChild(e)))}}function Rx(a,e){Oe.m(a,e);var t=Tl;if(t&&a){var l=e&&typeof e.as=="string"?e.as:"script",u='link[rel="modulepreload"][as="'+Ya(l)+'"][href="'+Ya(a)+'"]',f=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Bl(a)}if(!Wa.has(f)&&(a=J({rel:"modulepreload",href:a},e),Wa.set(f,a),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(qu(f)))return}l=t.createElement("link"),Sa(l,"link",a),ca(l),t.head.appendChild(l)}}}function kx(a,e,t){Oe.S(a,e,t);var l=Tl;if(l&&a){var u=fl(l).hoistableStyles,f=Il(a);e=e||"default";var o=u.get(f);if(!o){var d={loading:0,preload:null};if(o=l.querySelector(Uu(f)))d.loading=5;else{a=J({rel:"stylesheet",href:a,"data-precedence":e},t),(t=Wa.get(f))&&gi(a,t);var s=o=l.createElement("link");ca(s),Sa(s,"link",a),s._p=new Promise(function(r,x){s.onload=r,s.onerror=x}),s.addEventListener("load",function(){d.loading|=1}),s.addEventListener("error",function(){d.loading|=2}),d.loading|=4,Ef(o,e,l)}o={type:"stylesheet",instance:o,count:1,state:d},u.set(f,o)}}}function Ox(a,e){Oe.X(a,e);var t=Tl;if(t&&a){var l=fl(t).hoistableScripts,u=Bl(a),f=l.get(u);f||(f=t.querySelector(qu(u)),f||(a=J({src:a,async:!0},e),(e=Wa.get(u))&&Ci(a,e),f=t.createElement("script"),ca(f),Sa(f,"link",a),t.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},l.set(u,f))}}function Ux(a,e){Oe.M(a,e);var t=Tl;if(t&&a){var l=fl(t).hoistableScripts,u=Bl(a),f=l.get(u);f||(f=t.querySelector(qu(u)),f||(a=J({src:a,async:!0,type:"module"},e),(e=Wa.get(u))&&Ci(a,e),f=t.createElement("script"),ca(f),Sa(f,"link",a),t.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},l.set(u,f))}}function Mr(a,e,t,l){var u=(u=je.current)?ro(u):null;if(!u)throw Error(g(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=Il(t.href),t=fl(u).hoistableStyles,l=t.get(e),l||(l={type:"style",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=Il(t.href);var f=fl(u).hoistableStyles,o=f.get(a);if(o||(u=u.ownerDocument||u,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(a,o),(f=u.querySelector(Uu(a)))&&!f._p&&(o.instance=f,o.state.loading=5),Wa.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Wa.set(a,t),f||qx(u,a,t,o.state))),e&&l===null)throw Error(g(528,""));return o}if(e&&l!==null)throw Error(g(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Bl(t),t=fl(u).hoistableScripts,l=t.get(e),l||(l={type:"script",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(g(444,a))}}function Il(a){return'href="'+Ya(a)+'"'}function Uu(a){return'link[rel="stylesheet"]['+a+"]"}function mp(a){return J({},a,{"data-precedence":a.precedence,precedence:null})}function qx(a,e,t,l){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=a.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),Sa(e,"link",t),ca(e),a.head.appendChild(e))}function Bl(a){return'[src="'+Ya(a)+'"]'}function qu(a){return"script[async]"+a}function Dr(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var l=a.querySelector('style[data-href~="'+Ya(t.href)+'"]');if(l)return e.instance=l,ca(l),l;var u=J({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(a.ownerDocument||a).createElement("style"),ca(l),Sa(l,"style",u),Ef(l,t.precedence,a),e.instance=l;case"stylesheet":u=Il(t.href);var f=a.querySelector(Uu(u));if(f)return e.state.loading|=4,e.instance=f,ca(f),f;l=mp(t),(u=Wa.get(u))&&gi(l,u),f=(a.ownerDocument||a).createElement("link"),ca(f);var o=f;return o._p=new Promise(function(d,s){o.onload=d,o.onerror=s}),Sa(f,"link",l),e.state.loading|=4,Ef(f,t.precedence,a),e.instance=f;case"script":return f=Bl(t.src),(u=a.querySelector(qu(f)))?(e.instance=u,ca(u),u):(l=t,(u=Wa.get(f))&&(l=J({},t),Ci(l,u)),a=a.ownerDocument||a,u=a.createElement("script"),ca(u),Sa(u,"link",l),a.head.appendChild(u),e.instance=u);case"void":return null;default:throw Error(g(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Ef(l,t.precedence,a));return e.instance}function Ef(a,e,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,f=u,o=0;o<l.length;o++){var d=l[o];if(d.dataset.precedence===e)f=d;else if(f!==u)break}f?f.parentNode.insertBefore(a,f.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function gi(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Ci(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var zf=null;function Tr(a,e,t){if(zf===null){var l=new Map,u=zf=new Map;u.set(t,l)}else u=zf,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(a))return l;for(l.set(a,null),t=t.getElementsByTagName(a),u=0;u<t.length;u++){var f=t[u];if(!(f[Tu]||f[La]||a==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var o=f.getAttribute(e)||"";o=a+o;var d=l.get(o);d?d.push(f):l.set(o,[f])}}return l}function Br(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function Ex(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function pp(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function zx(a,e,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=Il(l.href),f=e.querySelector(Uu(u));if(f){e=f._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=co.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=f,ca(f);return}f=e.ownerDocument||e,l=mp(l),(u=Wa.get(u))&&gi(l,u),f=f.createElement("link"),ca(f);var o=f;o._p=new Promise(function(d,s){o.onload=d,o.onerror=s}),Sa(f,"link",l),t.instance=f}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=co.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var Od=0;function Hx(a,e){return a.stylesheets&&a.count===0&&Hf(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var l=setTimeout(function(){if(a.stylesheets&&Hf(a,a.stylesheets),a.unsuspend){var f=a.unsuspend;a.unsuspend=null,f()}},6e4+e);0<a.imgBytes&&Od===0&&(Od=62500*Sx());var u=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&Hf(a,a.stylesheets),a.unsuspend)){var f=a.unsuspend;a.unsuspend=null,f()}},(a.imgBytes>Od?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function co(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hf(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var mo=null;function Hf(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,mo=new Map,e.forEach(Fx,a),mo=null,co.call(a))}function Fx(a,e){if(!(e.state.loading&4)){var t=mo.get(a);if(t)var l=t.get(null);else{t=new Map,mo.set(a,t);for(var u=a.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var o=u[f];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),l=o)}l&&t.set(null,l)}u=e.instance,o=u.getAttribute("data-precedence"),f=t.get(o)||l,f===l&&t.set(null,u),t.set(o,u),this.count++,l=co.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),f?f.parentNode.insertBefore(u,f.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(u,a.firstChild)),e.state.loading|=4}}var Iu={$$typeof:ye,Provider:null,Consumer:null,_currentValue:St,_currentValue2:St,_threadCount:0};function Nx(a,e,t,l,u,f,o,d,s){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fd(0),this.hiddenUpdates=fd(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Lp(a,e,t,l,u,f,o,d,s,r,x,L){return a=new Nx(a,e,t,o,s,r,x,L,d),e=1,f===!0&&(e|=24),f=Ua(3,null,null,e),a.current=f,f.stateNode=a,e=Zs(),e.refCount++,a.pooledCache=e,e.refCount++,f.memoizedState={element:l,isDehydrated:t,cache:e},js(f),a}function hp(a){return a?(a=el,a):el}function xp(a,e,t,l,u,f){u=hp(u),l.context===null?l.context=u:l.pendingContext=u,l=Je(e),l.payload={element:t},f=f===void 0?null:f,f!==null&&(l.callback=f),t=We(a,l,e),t!==null&&(Ta(t,a,e),eu(t,a,e))}function wr(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function Ii(a,e){wr(a,e),(a=a.alternate)&&wr(a,e)}function Sp(a){if(a.tag===13||a.tag===31){var e=Rt(a,67108864);e!==null&&Ta(e,a,67108864),Ii(a,67108864)}}function Rr(a){if(a.tag===13||a.tag===31){var e=Fa();e=ks(e);var t=Rt(a,e);t!==null&&Ta(t,a,e),Ii(a,e)}}var po=!0;function Gx(a,e,t,l){var u=M.T;M.T=null;var f=N.p;try{N.p=2,yi(a,e,t,l)}finally{N.p=f,M.T=u}}function _x(a,e,t,l){var u=M.T;M.T=null;var f=N.p;try{N.p=8,yi(a,e,t,l)}finally{N.p=f,M.T=u}}function yi(a,e,t,l){if(po){var u=Ds(l);if(u===null)Rd(a,e,l,Lo,t),kr(a,l);else if(Xx(u,a,e,t,l))l.stopPropagation();else if(kr(a,l),e&4&&-1<Px.indexOf(a)){for(;u!==null;){var f=Al(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var o=Lt(f.pendingLanes);if(o!==0){var d=f;for(d.pendingLanes|=2,d.entangledLanes|=2;o;){var s=1<<31-Ha(o);d.entanglements[1]|=s,o&=~s}ne(f),(F&6)===0&&(lo=Ea()+500,Ou(0,!1))}}break;case 31:case 13:d=Rt(f,2),d!==null&&Ta(d,f,2),To(),Ii(f,2)}if(f=Ds(l),f===null&&Rd(a,e,l,Lo,t),f===u)break;u=f}u!==null&&l.stopPropagation()}else Rd(a,e,l,null,t)}}function Ds(a){return a=Es(a),vi(a)}var Lo=null;function vi(a){if(Lo=null,a=jt(a),a!==null){var e=Au(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=Hr(e),a!==null)return a;a=null}else if(t===31){if(a=Fr(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return Lo=a,null}function gp(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wL()){case Pr:return 2;case Xr:return 8;case Pf:case RL:return 32;case Vr:return 268435456;default:return 32}default:return 32}}var Ts=!1,et=null,tt=null,lt=null,yu=new Map,vu=new Map,Pe=[],Px="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kr(a,e){switch(a){case"focusin":case"focusout":et=null;break;case"dragenter":case"dragleave":tt=null;break;case"mouseover":case"mouseout":lt=null;break;case"pointerover":case"pointerout":yu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":vu.delete(e.pointerId)}}function Xl(a,e,t,l,u,f){return a===null||a.nativeEvent!==f?(a={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:f,targetContainers:[u]},e!==null&&(e=Al(e),e!==null&&Sp(e)),a):(a.eventSystemFlags|=l,e=a.targetContainers,u!==null&&e.indexOf(u)===-1&&e.push(u),a)}function Xx(a,e,t,l,u){switch(e){case"focusin":return et=Xl(et,a,e,t,l,u),!0;case"dragenter":return tt=Xl(tt,a,e,t,l,u),!0;case"mouseover":return lt=Xl(lt,a,e,t,l,u),!0;case"pointerover":var f=u.pointerId;return yu.set(f,Xl(yu.get(f)||null,a,e,t,l,u)),!0;case"gotpointercapture":return f=u.pointerId,vu.set(f,Xl(vu.get(f)||null,a,e,t,l,u)),!0}return!1}function Cp(a){var e=jt(a.target);if(e!==null){var t=Au(e);if(t!==null){if(e=t.tag,e===13){if(e=Hr(t),e!==null){a.blockedOn=e,Ln(a.priority,function(){Rr(t)});return}}else if(e===31){if(e=Fr(t),e!==null){a.blockedOn=e,Ln(a.priority,function(){Rr(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Ff(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Ds(a.nativeEvent);if(t===null){t=a.nativeEvent;var l=new t.constructor(t.type,t);Zd=l,t.target.dispatchEvent(l),Zd=null}else return e=Al(t),e!==null&&Sp(e),a.blockedOn=t,!1;e.shift()}return!0}function Or(a,e,t){Ff(a)&&t.delete(e)}function Vx(){Ts=!1,et!==null&&Ff(et)&&(et=null),tt!==null&&Ff(tt)&&(tt=null),lt!==null&&Ff(lt)&&(lt=null),yu.forEach(Or),vu.forEach(Or)}function vf(a,e){a.blockedOn===e&&(a.blockedOn=null,Ts||(Ts=!0,na.unstable_scheduleCallback(na.unstable_NormalPriority,Vx)))}var Af=null;function Ur(a){Af!==a&&(Af=a,na.unstable_scheduleCallback(na.unstable_NormalPriority,function(){Af===a&&(Af=null);for(var e=0;e<a.length;e+=3){var t=a[e],l=a[e+1],u=a[e+2];if(typeof l!="function"){if(vi(l||t)===null)continue;break}var f=Al(t);f!==null&&(a.splice(e,3),e-=3,ss(f,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function yl(a){function e(s){return vf(s,a)}et!==null&&vf(et,a),tt!==null&&vf(tt,a),lt!==null&&vf(lt,a),yu.forEach(e),vu.forEach(e);for(var t=0;t<Pe.length;t++){var l=Pe[t];l.blockedOn===a&&(l.blockedOn=null)}for(;0<Pe.length&&(t=Pe[0],t.blockedOn===null);)Cp(t),t.blockedOn===null&&Pe.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],f=t[l+1],o=u[Ba]||null;if(typeof f=="function")o||Ur(t);else if(o){var d=null;if(f&&f.hasAttribute("formAction")){if(u=f,o=f[Ba]||null)d=o.formAction;else if(vi(u)!==null)continue}else d=o.action;typeof d=="function"?t[l+1]=d:(t.splice(l,3),l-=3),Ur(t)}}}function Ip(){function a(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(o){return u=o})},focusReset:"manual",scroll:"manual"})}function e(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),u!==null&&(u(),u=null)}}}function Ai(a){this._internalRoot=a}Ro.prototype.render=Ai.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(g(409));var t=e.current,l=Fa();xp(t,l,a,e,null,null)};Ro.prototype.unmount=Ai.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;xp(a.current,2,null,a,null,null),To(),e[vl]=null}};function Ro(a){this._internalRoot=a}Ro.prototype.unstable_scheduleHydration=function(a){if(a){var e=Kr();a={blockedOn:null,target:a,priority:e};for(var t=0;t<Pe.length&&e!==0&&e<Pe[t].priority;t++);Pe.splice(t,0,a),t===0&&Cp(a)}};var qr=Er.version;if(qr!=="19.2.6")throw Error(g(527,qr,"19.2.6"));N.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(g(188)):(a=Object.keys(a).join(","),Error(g(268,a)));return a=vL(e),a=a!==null?Nr(a):null,a=a===null?null:a.stateNode,a};var Zx={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Vl.isDisabled&&Vl.supportsFiber))try{bu=Vl.inject(Zx),za=Vl}catch{}var Vl;ko.createRoot=function(a,e){if(!zr(a))throw Error(g(299));var t=!1,l="",u=cm,f=mm,o=pm;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(f=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=Lp(a,1,!1,null,null,t,l,null,u,f,o,Ip),a[vl]=e.current,Si(a),new Ai(e)};ko.hydrateRoot=function(a,e,t){if(!zr(a))throw Error(g(299));var l=!1,u="",f=cm,o=mm,d=pm,s=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(f=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),e=Lp(a,1,!0,e,t??null,l,u,s,f,o,d,Ip),e.context=hp(null),t=e.current,l=Fa(),l=ks(l),u=Je(l),u.callback=null,We(t,u,l),t=l,e.current.lanes=t,Du(e,t),ne(e),a[vl]=e.current,Si(a),new Ro(e)};ko.version="19.2.6"});var bp=le((vS,Ap)=>{"use strict";function vp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vp)}catch(a){console.error(a)}}vp(),Ap.exports=yp()});var Hp=le(Eo=>{"use strict";var rS=Symbol.for("react.transitional.element"),cS=Symbol.for("react.fragment");function zp(a,e,t){var l=null;if(t!==void 0&&(l=""+t),e.key!==void 0&&(l=""+e.key),"key"in e){t={};for(var u in e)u!=="key"&&(t[u]=e[u])}else t=e;return e=t.ref,{$$typeof:rS,type:a,key:l,ref:e!==void 0?e:null,props:t}}Eo.Fragment=cS;Eo.jsx=zp;Eo.jsxs=zp});var Di=le((Fg,Fp)=>{"use strict";Fp.exports=Hp()});var Pp=rt(bp());var ta=rt(ct());var qo=rt(ct(),1);var Oo=(...a)=>a.filter((e,t,l)=>!!e&&e.trim()!==""&&l.indexOf(e)===t).join(" ").trim();var kp=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();var Op=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,l)=>l?l.toUpperCase():t.toLowerCase());var Mi=a=>{let e=Op(a);return e.charAt(0).toUpperCase()+e.slice(1)};var Hu=rt(ct(),1);var Uo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Up=a=>{for(let e in a)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var Rl=rt(ct(),1);var Qx=(0,Rl.createContext)({});var qp=()=>(0,Rl.useContext)(Qx);var Ep=(0,Hu.forwardRef)(({color:a,size:e,strokeWidth:t,absoluteStrokeWidth:l,className:u="",children:f,iconNode:o,...d},s)=>{let{size:r=24,strokeWidth:x=2,absoluteStrokeWidth:L=!1,color:c="currentColor",className:h=""}=qp()??{},v=l??L?Number(t??x)*24/Number(e??r):t??x;return(0,Hu.createElement)("svg",{ref:s,...Uo,width:e??r??Uo.width,height:e??r??Uo.height,stroke:a??c,strokeWidth:v,className:Oo("lucide",h,u),...!f&&!Up(d)&&{"aria-hidden":"true"},...d},[...o.map(([b,O])=>(0,Hu.createElement)(b,O)),...Array.isArray(f)?f:[f]])});var H=(a,e)=>{let t=(0,qo.forwardRef)(({className:l,...u},f)=>(0,qo.createElement)(Ep,{ref:f,iconNode:e,className:Oo(`lucide-${kp(Mi(a))}`,`lucide-${a}`,l),...u}));return t.displayName=Mi(a),t};var jx=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],Fu=H("book-open",jx);var Kx=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Nu=H("camera",Kx);var Jx=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Gu=H("check",Jx);var Wx=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],kl=H("download",Wx);var $x=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],_u=H("flower-2",$x);var aS=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],Ol=H("layout-grid",aS);var eS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],Pu=H("leaf",eS);var tS=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],qt=H("network",tS);var lS=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Xu=H("pencil",lS);var uS=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Vu=H("plus",uS);var fS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M21 9H3",key:"1338ky"}],["path",{d:"M21 15H3",key:"9uk58r"}]],nt=H("rows-3",fS);var oS=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Zu=H("search",oS);var dS=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],Yu=H("sliders-horizontal",dS);var sS=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Qu=H("star",sS);var iS=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],ju=H("trash-2",iS);var nS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ul=H("x",nS);var m=rt(Di());
const modules={"react":ta,"react-dom/client":Pp,"react/jsx-runtime":m,"lucide-react":{BookOpen:Fu,Camera:Nu,Check:Gu,Download:kl,Flower2:_u,LayoutGrid:Ol,Leaf:Pu,Network:qt,Pencil:Xu,Plus:Vu,Rows3:nt,Search:Zu,SlidersHorizontal:Yu,Star:Qu,Trash2:ju,X:Ul}};
function resolve(key){return modules[key]}
modules["./catalog"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.byCode = exports.blank = void 0;
exports.contacts = contacts;
exports.cross = cross;
exports.fold = exports.emptyProfile = exports.dateTypes = exports.date = void 0;
exports.matches = matches;
exports.nextCode = nextCode;
exports.normalize = normalize;
exports.parents = void 0;
exports.planImport = planImport;
exports.readPlant = readPlant;
exports.validJpeg = exports.types = exports.today = exports.title = exports.statuses = void 0;
exports.validate = validate;
const blank = exports.blank = {
  id: '',
  nome: '',
  codigo: '',
  tipo: 'Espécie',
  mae: '',
  pai: '',
  clone: '',
  origem: '',
  tipoData: '',
  data: '',
  notas: '',
  status: 'Em cultivo',
  aVenda: false,
  fotos: []
};
const types = exports.types = ['Espécie', 'Híbrido', 'Indefinido'];
const statuses = exports.statuses = ['Em cultivo', 'Só referência', 'Arquivada'];
const dateTypes = exports.dateTypes = ['Aquisição', 'Germinação', 'Multiplicação'];
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
exports.fold = fold;
const byCode = (a, b) => a.codigo.localeCompare(b.codigo, 'pt-BR', {
  numeric: true,
  sensitivity: 'base'
});
exports.byCode = byCode;
const parents = p => [p.mae, p.pai, p.clone].filter(Boolean);
exports.parents = parents;
function nextCode(rows) {
  const codes = new Set(rows.map(p => fold(p.codigo)));
  let n = rows.length + 1;
  while (codes.has('sar-' + String(n).padStart(3, '0'))) n++;
  return 'SAR-' + String(n).padStart(3, '0');
}
function matches(p, query, map) {
  if (!query.trim()) return true;
  const relatives = parents(p).map(id => map.get(id)).map(r => r ? r.codigo + ' ' + r.nome : '');
  return fold([p.nome, p.codigo, p.origem, p.notas, ...relatives].join(' ')).includes(fold(query));
}
function cross(p, map) {
  const name = id => {
    var _map$get;
    return ((_map$get = map.get(id)) === null || _map$get === void 0 ? void 0 : _map$get.nome) || (id ? 'Ficha ausente' : '?');
  };
  return p.clone ? 'Divisão de ' + name(p.clone) : p.mae || p.pai ? name(p.mae) + ' × ' + name(p.pai) : '';
}
const validId = s => typeof s === 'string' && /^[a-z0-9_-]{1,160}$/i.test(s);
const validJpeg = s => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,/9j/') && !/[^A-Za-z0-9+/=]/.test(s.slice(23));
exports.validJpeg = validJpeg;
function readPlant(input, backup = false) {
  if (!input || !validId(input.id) || !Array.isArray(input.fotos)) throw Error('Ficha inválida.');
  const p = {
    ...blank
  };
  for (const key of Object.keys(blank)) {
    var _input$key;
    if (key === 'fotos' || key === 'aVenda') continue;
    const v = (_input$key = input[key]) !== null && _input$key !== void 0 ? _input$key : blank[key];
    if (typeof v !== 'string' || v.length > (key === 'notas' ? 3000 : 160)) throw Error('Campo inválido na ficha.');
    p[key] = v;
  }
  p.aVenda = input.aVenda === true;
  p.nome = p.nome.trim();
  p.codigo = p.codigo.trim();
  if (!dateTypes.includes(p.tipoData)) p.tipoData = '';
  if (!p.nome || !p.codigo || parents(p).some(id => !validId(id)) || p.clone && (p.mae || p.pai)) throw Error('Identificação ou vínculos inválidos.');
  if (backup && (!types.includes(p.tipo) || !statuses.includes(p.status))) throw Error('Tipo ou situação desconhecida no backup.');
  p.fotos = input.fotos.map(f => {
    const date = typeof (f === null || f === void 0 ? void 0 : f.date) === 'string' ? f.date.slice(0, 10) : '';
    if (backup) {
      if (!validJpeg(f === null || f === void 0 ? void 0 : f.url)) throw Error('Foto inválida no backup de ' + p.codigo + '. Use o JSON completo gerado pelo CarniDex.');
      return {
        date,
        url: f.url
      };
    }
    return {
      date,
      fileId: validId(f === null || f === void 0 ? void 0 : f.fileId) ? f.fileId : ''
    };
  });
  return p;
}
function validate(p, rows, remove = false) {
  if (!p.codigo.trim() || !p.nome.trim()) throw Error('Preencha nome e código.');
  const others = rows.filter(x => x.id !== p.id);
  if (remove) {
    if (others.some(x => parents(x).includes(p.id))) throw Error('Desvincule os descendentes antes de excluir.');
    return;
  }
  if (others.some(x => fold(x.codigo) === fold(p.codigo))) throw Error('Código já cadastrado. Escolha outro código.');
  if (p.clone && (p.mae || p.pai)) throw Error('Escolha uma divisão ou um cruzamento.');
  const map = new Map(rows.map(x => [x.id, x])),
    done = new Set(),
    seen = new Set([p.id]);
  function visit(id) {
    if (done.has(id)) return;
    const parent = map.get(id);
    if (!parent || seen.has(id)) throw Error('Revise os vínculos. Uma planta não pode ser sua própria ancestral e todos os parentes precisam de ficha.');
    seen.add(id);
    parents(parent).forEach(visit);
    seen.delete(id);
    done.add(id);
  }
  parents(p).forEach(visit);
}
function planImport(input, rows) {
  if (!Array.isArray(input) || !input.length) throw Error('Escolha um backup JSON do CarniDex com pelo menos uma planta.');
  const existing = new Map(rows.map(x => [x.id, x])),
    codes = new Map(rows.map(x => [fold(x.codigo), x.id]));
  const savedIds = new Set(),
    savedCodes = new Set(),
    pending = new Map();
  let skipped = 0;
  for (const raw of input) {
    const p = readPlant(raw, true),
      code = fold(p.codigo);
    if (savedIds.has(p.id) || savedCodes.has(code)) throw Error('Há fichas duplicadas no backup. Confira o código ' + p.codigo + '.');
    savedIds.add(p.id);
    savedCodes.add(code);
    if (existing.has(p.id)) {
      skipped++;
      continue;
    }
    if (codes.has(code)) throw Error('O código ' + p.codigo + ' já pertence a outra planta. Resolva o conflito antes de importar.');
    pending.set(p.id, p);
  }
  const added = [],
    visiting = new Set();
  function add(id) {
    if (existing.has(id)) return;
    const p = pending.get(id);
    if (!p || visiting.has(id)) throw Error('O backup tem vínculos ausentes ou circulares. Confira a genealogia antes de importar.');
    visiting.add(id);
    parents(p).forEach(add);
    visiting.delete(id);
    validate(p, Array.from(existing.values()));
    added.push(p);
    existing.set(id, p);
  }
  pending.forEach(p => add(p.id));
  return {
    added,
    skipped,
    photos: added.reduce((n, p) => n + p.fotos.length, 0)
  };
}
const emptyProfile = exports.emptyProfile = {
  nome: '',
  instagram: '',
  tiktok: '',
  whatsapp: ''
};
const title = p => p.nome || 'Minha coleção';
exports.title = title;
const date = s => (s || '').split('-').reverse().join('/');
exports.date = date;
const today = () => new Date().toLocaleDateString('sv-SE');
exports.today = today;
function account(value, site) {
  let s = value.trim();
  if (!s) return '';
  const label = {
    instagram: 'Instagram',
    tiktok: 'TikTok',
    whatsapp: 'WhatsApp'
  }[site];
  const invalid = () => {
    throw Error('Confira o ' + label + (site === 'whatsapp' ? '. Use o número com DDD ou o link wa.me.' : '. Informe o @usuário ou o link do perfil.'));
  };
  if (s.includes('/')) {
    let u;
    try {
      u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s);
    } catch {
      return invalid();
    }
    if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password || u.port) return invalid();
    const host = u.hostname.replace(/^www\./, '');
    s = u.pathname.replace(/^\//, '').replace(/\/$/, '');
    if (site === 'whatsapp') {
      if (['api.whatsapp.com', 'whatsapp.com'].includes(host) && s === 'send') s = u.searchParams.get('phone') || '';else if (host !== 'wa.me') return invalid();
      s = '+' + s.replace(/^\+/, '');
    } else if (host !== site + '.com' || site === 'tiktok' && !s.startsWith('@')) return invalid();
  }
  if (site === 'whatsapp') {
    if (!/^\+?[\d ().-]+$/.test(s)) return invalid();
    let digits = s.replace(/\D/g, '');
    if (!s.startsWith('+')) {
      if ([10, 11].includes(digits.length)) digits = '55' + digits;else if (!digits.startsWith('55')) return invalid();
    }
    if (!/^[1-9]\d{7,14}$/.test(digits) || digits.startsWith('55') && !/^55[1-9]\d{9,10}$/.test(digits)) return invalid();
    return '+' + digits;
  }
  s = s.replace(/^@/, '');
  if (!/^[a-zA-Z0-9_.]+$/.test(s) || s.endsWith('.') || s.includes('..') || s.length > (site === 'instagram' ? 30 : 24)) return invalid();
  return s;
}
function normalize(p) {
  const nome = p.nome.trim();
  if (nome.length > 80) throw Error('O nome deve ter até 80 caracteres.');
  return {
    nome,
    instagram: account(p.instagram, 'instagram'),
    tiktok: account(p.tiktok, 'tiktok'),
    whatsapp: account(p.whatsapp, 'whatsapp')
  };
}

// Never take arbitrary hrefs, external images or HTML from a shared file.
function contacts(p) {
  return [{
    name: 'WhatsApp',
    href: p.whatsapp && 'https://wa.me/' + p.whatsapp.slice(1)
  }, {
    name: 'Instagram',
    href: p.instagram && 'https://www.instagram.com/' + p.instagram + '/'
  }, {
    name: 'TikTok',
    href: p.tiktok && 'https://www.tiktok.com/@' + p.tiktok
  }].filter(link => link.href);
}

})(modules["./catalog"],resolve);
modules["./demo"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.samples = void 0;
var _catalog = require("./catalog");
// Local examples never reach the owner's Drive or a published snapshot.
const samples = exports.samples = ['× moorei', 'leucophylla', 'flava', 'purpurea'].map((name, i) => ({
  ..._catalog.blank,
  id: String(i),
  nome: 'Sarracenia ' + name,
  codigo: 'SAR-00' + (i + 1),
  tipo: i ? 'Espécie' : 'Híbrido',
  mae: i ? '' : '1',
  pai: i ? '' : '2',
  aVenda: i === 0 || i === 2,
  fotos: [{
    url: './plant' + [2, 0, 1, 3][i] + '.jpg',
    date: ''
  }]
}));

})(modules["./demo"],resolve);
modules["./publicData"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.pageSize = exports.maxChunks = exports.chunkSize = void 0;
exports.readCatalog = readCatalog;
exports.readPage = readPage;
var _catalog = require("./catalog");
const pageSize = exports.pageSize = 48;
const chunkSize = exports.chunkSize = 32000;
const maxChunks = exports.maxChunks = 2400;
const safeId = /^[A-Za-z0-9_-]{10,160}$/;
const broken = 'Não foi possível ler esta versão. Atualize a página ou peça o link ao responsável.';
// Fetch data as text, never as a script or JSONP. No OAuth token or cookies.
async function readPage(id, start = 0, length = pageSize) {
  if (!safeId.test(id)) throw Error('Link de catálogo inválido.');
  const query = new URLSearchParams({
    headers: '0',
    tqx: 'out:json',
    range: 'A' + (start + 1) + ':B' + (start + length),
    t: String(Date.now())
  });
  const timer = new AbortController();
  const timeout = setTimeout(() => timer.abort(), 25000);
  try {
    var _response$table;
    const r = await fetch('https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?' + query, {
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: timer.signal
    });
    if (!r.ok) throw Error(broken);
    const text = await r.text();
    if (text.length > length * (chunkSize + 1000) + 10000) throw Error(broken);
    const response = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    const rows = (_response$table = response.table) === null || _response$table === void 0 ? void 0 : _response$table.rows;
    if (response.status !== 'ok' || !Array.isArray(rows) || !rows.length || rows.length > length) throw Error(broken);
    const match = /^cd1_([a-f0-9-]{36})_(\d+)_(\d+)_\d+$/.exec(rows[0].c[0].v);
    if (!match) throw Error(broken);
    const revision = match[1],
      total = Number(match[2]),
      metadata = Number(match[3]);
    if (metadata < 1 || total < metadata || total > maxChunks || rows.length !== Math.min(length, total - start)) throw Error(broken);
    const cells = rows.map((row, i) => {
      const [tag, data] = row.c;
      if (tag.v !== 'cd1_' + revision + '_' + total + '_' + metadata + '_' + (start + i) || typeof data.v !== 'string' || !/^d[A-Za-z0-9+/=]+$/.test(data.v) || data.v.length > chunkSize + 1) throw Error(broken);
      return data.v.slice(1);
    });
    return {
      revision,
      total,
      metadata,
      cells
    };
  } finally {
    clearTimeout(timeout);
  }
}
async function readCatalog(id, show) {
  const first = await readPage(id);
  const {
    revision,
    total,
    metadata,
    cells
  } = first;
  async function more() {
    const next = await readPage(id, cells.length);
    if (next.revision !== revision || total !== next.total || next.metadata !== metadata) throw Error(broken);
    cells.push(...next.cells);
  }
  while (cells.length < metadata) await more();
  const raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(cells.slice(0, metadata).join('')), ch => ch.charCodeAt(0))));
  if (!Array.isArray(raw.rows) || raw.format !== 'CarniDex/1' || !Number.isFinite(Date.parse(raw.updated))) throw Error(broken);
  const profile = (0, _catalog.normalize)(raw.profile);
  let count = metadata;
  const rows = raw.rows.map((p, i) => {
    if (p.id !== String(i + 1) || !Array.isArray(p.fotos) || ![p.nome, p.codigo, p.tipo, p.status, p.mae, p.pai, p.clone].every(s => typeof s === 'string')) throw Error(broken);
    const fotos = p.fotos.map(f => {
      if (!Number.isSafeInteger(f.parts) || f.parts < 1 || f.parts > 64) throw Error(broken);
      count += f.parts;
      return {
        url: '',
        date: typeof f.date === 'string' ? f.date : ''
      };
    });
    return {
      ..._catalog.blank,
      id: p.id,
      nome: p.nome,
      codigo: p.codigo,
      tipo: p.tipo,
      status: p.status,
      mae: p.mae,
      pai: p.pai,
      clone: p.clone,
      aVenda: p.aVenda === true,
      fotos
    };
  });
  if (count !== total) throw Error(broken);
  // Covers are stored first so the grid becomes usable before the gallery finishes.
  const photos = rows.flatMap((p, i) => p.fotos.map((f, j) => ({
    i,
    j,
    parts: raw.rows[i].fotos[j].parts
  }))).sort((a, b) => a.j - b.j);
  let cursor = metadata,
    completed = 0;
  while (true) {
    while (completed < photos.length && cursor + photos[completed].parts <= cells.length) {
      const {
        i,
        j,
        parts
      } = photos[completed++];
      const data = cells.slice(cursor, cursor + parts).join('');
      if (!data.startsWith('/9j/')) throw Error(broken);
      const plant = rows[i],
        fotos = plant.fotos.slice();
      fotos[j] = {
        ...fotos[j],
        url: 'data:image/jpeg;base64,' + data
      };
      rows[i] = {
        ...plant,
        fotos
      };
      cursor += parts;
    }
    show({
      rows: rows.slice(),
      profile,
      updated: raw.updated
    });
    if (cells.length === total) break;
    await more();
  }
}

})(modules["./publicData"],resolve);
modules["./Contacts"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ContactLinks = ContactLinks;
exports.SocialIcon = SocialIcon;
var _react = require("react");
var _catalog = require("./catalog");
var _jsxRuntime = require("react/jsx-runtime");
const note = 'M13.4 4h3.4c.15 2.5 1.5 4.1 4.2 4.6V12a9.3 9.3 0 0 1-4.2-1.5v5.6a5.85 5.85 0 1 1-5.05-5.8v3.5a2.48 2.48 0 1 0 1.65 2.34Z';
function SocialIcon({
  name
}) {
  const id = (0, _react.useId)();
  return (0, _jsxRuntime.jsx)("svg", {
    className: "socialIcon",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    focusable: "false",
    children: name === 'Instagram' ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [(0, _jsxRuntime.jsx)("defs", {
        children: (0, _jsxRuntime.jsxs)("radialGradient", {
          id: id,
          cx: "23%",
          cy: "104%",
          r: "117%",
          children: [(0, _jsxRuntime.jsx)("stop", {
            stopColor: "#ffda57"
          }), (0, _jsxRuntime.jsx)("stop", {
            offset: ".29",
            stopColor: "#ff7130"
          }), (0, _jsxRuntime.jsx)("stop", {
            offset: ".56",
            stopColor: "#ed2066"
          }), (0, _jsxRuntime.jsx)("stop", {
            offset: ".8",
            stopColor: "#b31daf"
          }), (0, _jsxRuntime.jsx)("stop", {
            offset: "1",
            stopColor: "#5d48d4"
          })]
        })
      }), (0, _jsxRuntime.jsx)("rect", {
        width: "24",
        height: "24",
        rx: "6.4",
        fill: 'url(#' + id + ')'
      }), (0, _jsxRuntime.jsxs)("g", {
        fill: "none",
        stroke: "#fff",
        children: [(0, _jsxRuntime.jsx)("rect", {
          x: "4.3",
          y: "4.3",
          width: "15.4",
          height: "15.4",
          rx: "4.8"
        }), (0, _jsxRuntime.jsx)("circle", {
          cx: "12",
          cy: "12",
          r: "3.8"
        })]
      }), (0, _jsxRuntime.jsx)("circle", {
        cx: "17",
        cy: "7",
        r: "1.1",
        fill: "#fff"
      })]
    }) : name === 'TikTok' ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [(0, _jsxRuntime.jsx)("rect", {
        width: "24",
        height: "24",
        rx: "6.4",
        fill: "#101012"
      }), (0, _jsxRuntime.jsxs)("g", {
        transform: "translate(.6 .4) scale(.92)",
        children: [(0, _jsxRuntime.jsx)("path", {
          fill: "#25f4ee",
          transform: "translate(-.95 -.8)",
          d: note
        }), (0, _jsxRuntime.jsx)("path", {
          fill: "#fe2c55",
          transform: "translate(.95 .8)",
          d: note
        }), (0, _jsxRuntime.jsx)("path", {
          fill: "#fff",
          d: note
        })]
      })]
    }) : name === 'WhatsApp' ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [(0, _jsxRuntime.jsx)("rect", {
        width: "24",
        height: "24",
        rx: "6.4",
        fill: "#16b95a"
      }), (0, _jsxRuntime.jsx)("path", {
        fill: "none",
        stroke: "#fff",
        strokeWidth: "1.65",
        d: "M4 20.2l1.2-4.1A8 8 0 1 1 8 19.1Z"
      }), (0, _jsxRuntime.jsx)("path", {
        fill: "#fff",
        d: "M9 7.6c.3 0 .5.1.62.4l.92 2.07c.1.25.06.4-.1.62l-.72.91c-.11.15-.12.25-.02.43.78 1.35 1.77 2.12 3.07 2.7.2.09.34.07.49-.12l.96-1.2c.14-.18.31-.21.53-.12l2.11 1c.24.12.3.24.26.51-.22 1.49-1.29 2.12-2.49 2.12-1.66 0-4.52-1.63-6.26-4.04-.81-1.11-1.32-2.13-1.24-3.2.06-.95.68-1.78 1.13-2 .2-.09.5-.08.74-.08Z"
      })]
    }) : null
  });
}
function ContactLinks({
  profile
}) {
  const links = (0, _catalog.contacts)(profile);
  if (!links.length) return null;
  return (0, _jsxRuntime.jsx)("div", {
    className: "contacts",
    children: links.map(({
      name,
      href
    }) => (0, _jsxRuntime.jsxs)("a", {
      href: href,
      target: "_blank",
      rel: "noopener noreferrer",
      children: [(0, _jsxRuntime.jsx)(SocialIcon, {
        name: name
      }), name, (0, _jsxRuntime.jsx)("span", {
        "aria-hidden": "true",
        children: "\u2197"
      })]
    }, name))
  });
}

})(modules["./Contacts"],resolve);
modules["./useBackdrop"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useBackdrop = useBackdrop;
var _react = require("react");
// A native dialog sends backdrop events to the dialog itself, just like its
// white padding. Close only when the entire click/tap started and ended outside.
function outside(e) {
  if (e.target !== e.currentTarget || e.button !== 0) return false;
  const box = e.currentTarget.getBoundingClientRect();
  return e.clientX < box.left || e.clientX >= box.right || e.clientY < box.top || e.clientY >= box.bottom;
}
function useBackdrop(enabled, close) {
  const started = (0, _react.useRef)(false);
  return {
    onPointerDownCapture(e) {
      started.current = enabled && outside(e);
    },
    onPointerCancel() {
      started.current = false;
    },
    onClick(e) {
      const dismiss = enabled && started.current && outside(e);
      started.current = false;
      if (dismiss) close();
    }
  };
}

})(modules["./useBackdrop"],resolve);
modules["./session"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.forgetSession = forgetSession;
exports.hasSession = hasSession;
exports.readSession = readSession;
exports.rememberSession = rememberSession;
// Only the owner bundle uses this module. The tab keeps an expiring, sealed
// credential. IndexedDB stores only the browser's non-exportable key.
const slot = 'carnidex.drive.session.v1';
const scope = new TextEncoder().encode(slot);
let expiry;
function hasSession() {
  try {
    return !!sessionStorage.getItem(slot);
  } catch {
    return false;
  }
}
function forgetSession() {
  clearTimeout(expiry);
  try {
    sessionStorage.removeItem(slot);
  } catch {/* Storage can be disabled. */}
}
function schedule(expires) {
  clearTimeout(expiry);
  expiry = setTimeout(forgetSession, Math.max(0, expires - Date.now()));
}
function sessionKey(candidate) {
  return new Promise((resolve, reject) => {
    const dbRequest = indexedDB.open('carnidex-device', 1);
    dbRequest.onupgradeneeded = () => dbRequest.result.createObjectStore('keys');
    dbRequest.onerror = dbRequest.onblocked = () => reject(Error('Armazenamento indisponível.'));
    dbRequest.onsuccess = () => {
      const db = dbRequest.result;
      try {
        // Serialize creation across tabs so a concurrent login cannot replace a key.
        const tx = db.transaction('keys', candidate ? 'readwrite' : 'readonly');
        const store = tx.objectStore('keys'),
          read = store.get(slot);
        read.onsuccess = () => {
          if (!read.result && candidate) store.add(candidate, slot);
        };
        tx.oncomplete = () => read.result || candidate ? resolve(read.result || candidate) : reject(Error('Chave indisponível.'));
        tx.onabort = () => reject(Error('Falha ao acessar a chave.'));
      } catch (e) {
        reject(e);
      } finally {
        db.close();
      }
    };
  });
}
const encode = bytes => btoa(String.fromCharCode(...bytes));
const decode = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
async function rememberSession(data) {
  forgetSession();
  if (!Number.isFinite(data.expires) || data.expires <= Date.now()) return false;
  try {
    const key = await sessionKey(await crypto.subtle.generateKey({
      name: 'AES-GCM',
      length: 256
    }, false, ['encrypt', 'decrypt']));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const sealed = await crypto.subtle.encrypt({
      name: 'AES-GCM',
      iv,
      additionalData: scope
    }, key, new TextEncoder().encode(JSON.stringify(data)));
    sessionStorage.setItem(slot, encode(iv) + '.' + encode(new Uint8Array(sealed)));
    schedule(data.expires);
    return true;
  } catch {
    return false;
  } // Keep the live login usable even with browser storage blocked.
}
async function readSession() {
  try {
    var _sessionStorage$getIt;
    const parts = (_sessionStorage$getIt = sessionStorage.getItem(slot)) === null || _sessionStorage$getIt === void 0 ? void 0 : _sessionStorage$getIt.split('.');
    if (!parts || parts.length !== 2) throw Error();
    const bytes = await crypto.subtle.decrypt({
      name: 'AES-GCM',
      iv: decode(parts[0]),
      additionalData: scope
    }, await sessionKey(), decode(parts[1]));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof (data === null || data === void 0 ? void 0 : data.access) !== 'string' || !data.access || typeof data.email !== 'string' || !data.email || !Number.isFinite(data.expires) || data.expires <= Date.now()) throw Error();
    schedule(data.expires);
    return data;
  } catch {
    forgetSession();
    return null;
  }
}

})(modules["./session"],resolve);
modules["./drive"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DriveError = void 0;
exports.api = api;
exports.base = void 0;
exports.checkCurrent = checkCurrent;
exports.exportCopy = exportCopy;
exports.folderId = folderId;
exports.list = list;
exports.load = load;
exports.login = login;
exports.logout = logout;
exports.photoUrl = photoUrl;
exports.pool = pool;
exports.resumeLogin = resumeLogin;
exports.revision = revision;
exports.saveDrive = saveDrive;
exports.saveProfile = saveProfile;
exports.upload = upload;
var _session = require("./session");
var _catalog = require("./catalog");
const base = exports.base = 'https://www.googleapis.com/drive/v3/files';
// A Drive metadata-only revision need not invalidate unchanged JSON content.
function sameFile(a, b) {
  return !!b && a.id === b.id && (a.version === b.version || !!a.md5Checksum && a.md5Checksum === b.md5Checksum);
}
const profileName = 'perfil.carnidex.json';
let profileFile, savedProfile;
const uploadBase = 'https://www.googleapis.com/upload/drive/v3/files';
let token = '',
  folder = '';
let meta = new Map(),
  cache = new Map(),
  index = [];
// Keep legacy fields attached to the exact version we read, never to a draft.
const rawByPlant = new WeakMap();
let sent = new WeakMap();
const previews = new Map(),
  pending = new Map();
class DriveError extends Error {
  constructor(message, kind = 'other') {
    super(message);
    this.kind = kind;
  }
}
exports.DriveError = DriveError;
function errorFor(status) {
  if (status === 401) return new DriveError('Sua sessão expirou. Reconecte a mesma conta para continuar.', 'auth');
  if (status === 412) return new DriveError('A ficha mudou durante o salvamento.', 'retry');
  if (status === 404) return new DriveError('Arquivo não encontrado no Drive.', 'missing');
  if (status === 403) return new DriveError('O Drive recusou a operação. Verifique as permissões e o espaço disponível.');
  return new DriveError('O Drive não respondeu como esperado (' + status + '). Tente novamente.');
}
async function request(url, init = {}, auth = token) {
  if (!auth || new URL(url).origin !== 'https://www.googleapis.com') throw new DriveError('Reconecte o Drive.', 'auth');
  let r;
  try {
    r = await fetch(url, {
      ...init,
      headers: {
        ...init.headers,
        Authorization: 'Bearer ' + auth
      },
      cache: 'no-store'
    });
  } catch {
    throw new DriveError('Sem conexão com o Drive. Confira sua internet e tente novamente.');
  }
  if (r.status === 401 && auth === token) logout();
  if (!r.ok) throw errorFor(r.status);
  return r;
}
async function api(url, init) {
  const r = await request(url, init);
  return r.status === 204 ? null : r.json();
}
async function list(q, fields = 'id,version,name,md5Checksum') {
  const params = new URLSearchParams({
    q: q + " and trashed=false and 'me' in owners",
    fields: 'nextPageToken,incompleteSearch,files(' + fields + ')',
    pageSize: '1000'
  });
  const items = [];
  for (;;) {
    const page = await api(base + '?' + params);
    if (page.incompleteSearch) throw Error('O Drive retornou uma lista parcial. Atualize novamente.');
    items.push(...page.files);
    if (!page.nextPageToken) return items;
    params.set('pageToken', page.nextPageToken);
  }
}
function logout() {
  token = '';
  (0, _session.forgetSession)();
}
async function accountOf(access) {
  var _info$user;
  const info = await (await request('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)', {}, access)).json();
  const email = (_info$user = info.user) === null || _info$user === void 0 ? void 0 : _info$user.emailAddress;
  if (typeof email !== 'string' || !email) throw new DriveError('Não foi possível confirmar a conta do Drive.', 'auth');
  return email;
}
async function resumeLogin() {
  const saved = await (0, _session.readSession)();
  if (!saved) throw errorFor(401);
  try {
    // No collection requests until Google confirms the original account.
    const email = await accountOf(saved.access);
    if (email !== saved.email || saved.expires <= Date.now()) throw errorFor(401);
    token = saved.access;
    return email;
  } catch (e) {
    if (e instanceof DriveError && e.kind === 'auth') logout();
    throw e;
  }
}
function login(expected = '') {
  return new Promise((resolve, reject) => {
    var _w$google;
    const w = window;
    if (!w.CARNIDEX_CLIENT_ID || !((_w$google = w.google) !== null && _w$google !== void 0 && (_w$google = _w$google.accounts) !== null && _w$google !== void 0 && _w$google.oauth2)) return reject(Error('Aguarde o Google carregar e tente novamente.'));
    w.google.accounts.oauth2.initTokenClient({
      client_id: w.CARNIDEX_CLIENT_ID,
      scope: 'https://www.googleapis.com/auth/drive.file',
      error_callback: () => reject(Error('Login interrompido.')),
      callback: async r => {
        if (!r.access_token) return reject(Error('Acesso não autorizado.'));
        try {
          const expires = Date.now() + Number(r.expires_in) * 1000;
          const email = await accountOf(r.access_token);
          if (expected && email !== expected) throw Error('Use a mesma conta da coleção para continuar.');
          token = r.access_token;
          if (!expected) {
            folder = '';
            profileFile = undefined;
            savedProfile = undefined;
            meta.clear();
            cache.clear();
            index = [];
            sent = new WeakMap();
            clearPhotos();
          }
          const remembered = await (0, _session.rememberSession)({
            access: token,
            email,
            expires
          });
          resolve({
            email,
            remembered
          });
        } catch (e) {
          reject(e);
        }
      }
    }).requestAccessToken({
      prompt: 'select_account'
    });
  });
}
async function pool(items, task, limit = 5) {
  const out = new Array(items.length);
  let at = 0,
    failed = false;
  await Promise.all(Array.from({
    length: Math.min(items.length, limit)
  }, async () => {
    while (!failed && at < items.length) {
      const i = at++;
      try {
        out[i] = await task(items[i]);
      } catch (e) {
        failed = true;
        throw e;
      }
    }
  }));
  return out;
}
async function records(check = false, includeProfile = false) {
  const children = id => list("'" + id + "' in parents and mimeType='application/json'");
  let entries;
  if (check || !folder) {
    var _folders$;
    const [folders, found] = await Promise.all([list("appProperties has { key='carnidex' and value='v1' } and mimeType='application/vnd.google-apps.folder'"), folder ? children(folder) : null]);
    if (folders.length > 1) throw Error('Há duas pastas CarniDex. Confira o Drive antes de continuar.');
    if (folder && folder !== ((_folders$ = folders[0]) === null || _folders$ === void 0 ? void 0 : _folders$.id)) throw Error('A pasta CarniDex mudou. Confira a lixeira do Drive antes de entrar novamente.');
    if (!folders.length) return [];
    folder = folders[0].id;
    entries = found !== null && found !== void 0 ? found : await children(folder);
  } else entries = await children(folder);
  return entries.filter(x => x.name.endsWith('.planta.json') || includeProfile && x.name === profileName);
}
async function load() {
  const all = await records(true, true);
  const files = all.filter(f => f.name.endsWith('.planta.json'));
  const fresh = new Map(),
    next = new Map();
  const data = await pool(files, async file => {
    const key = file.id + ':' + file.version;
    if (cache.has(key)) return cache.get(key);
    let raw;
    try {
      raw = await api(base + '/' + file.id + '?alt=media');
    } catch (e) {
      if (e instanceof SyntaxError || e instanceof DriveError && e.kind === 'missing') return null;
      throw e;
    }
    try {
      const plant = (0, _catalog.readPlant)(raw);
      rawByPlant.set(plant, raw);
      return plant;
    } catch {
      return null;
    }
  });
  const rows = [],
    problems = [];
  data.forEach((p, i) => {
    const file = files[i];
    if (!p || next.has(p.id)) {
      problems.push(file.name);
      return;
    }
    next.set(p.id, file);
    fresh.set(file.id + ':' + file.version, p);
    rows.push(p);
  });
  cache = fresh;
  meta = next;
  index = files;
  const profiles = all.filter(f => f.name === profileName);
  let profile = _catalog.emptyProfile,
    profileError = '';
  const cachedProfile = profileFile && sameFile(profileFile, profiles[0]) ? savedProfile : undefined;
  profileFile = profiles[0];
  savedProfile = undefined;
  try {
    if (profiles.length > 1) throw Error('Perfil duplicado.');
    const raw = profileFile ? cachedProfile !== null && cachedProfile !== void 0 ? cachedProfile : await api(base + '/' + profileFile.id + '?alt=media') : {};
    if (profileFile && raw.format !== 'CarniDex/profile/1') throw Error('Perfil incompatível.');
    profile = (0, _catalog.normalize)({
      ..._catalog.emptyProfile,
      ...raw
    });
    savedProfile = raw;
  } catch {
    profileError = 'Não foi possível ler o perfil. Confira o arquivo de perfil e atualize do Drive. As fichas continuam acessíveis.';
  }
  return {
    rows,
    problems,
    profile,
    profileError
  };
}
let running = 0;
const queue = [];
async function limited(fn) {
  if (running >= 4) await new Promise(resolve => queue.push(resolve));else running++;
  try {
    return await fn();
  } finally {
    const wake = queue.shift();
    if (wake) wake();else running--;
  }
}
function clearPhotos() {
  for (const url of previews.values()) URL.revokeObjectURL(url);
  previews.clear();
  pending.clear();
}
function photoUrl(f) {
  if (f.url) return Promise.resolve(f.url);
  const id = f.fileId || '';
  if (!/^[\w-]+$/.test(id)) return Promise.reject(new DriveError('Foto sem referência.', 'missing'));
  if (previews.has(id)) return Promise.resolve(previews.get(id));
  if (!pending.has(id)) pending.set(id, limited(async () => {
    const blob = await (await request(base + '/' + id + '?alt=media')).blob();
    if (!blob.type.startsWith('image/')) throw Error('Foto inválida.');
    const url = URL.createObjectURL(blob);
    previews.set(id, url);
    return url;
  }).finally(() => pending.delete(id)));
  return pending.get(id);
}
async function write(name, blob, id = '', headers = {}) {
  const boundary = 'carni' + crypto.randomUUID();
  const body = new Blob(['--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n', JSON.stringify(id ? {
    name
  } : {
    name,
    parents: [folder]
  }), '\r\n--' + boundary + '\r\nContent-Type: ' + blob.type + '\r\n\r\n', blob, '\r\n--' + boundary + '--'], {
    type: 'multipart/related; boundary=' + boundary
  });
  const result = await api('https://www.googleapis.com/upload/drive/v3/files' + (id ? '/' + id : '') + '?uploadType=multipart&fields=id,version,md5Checksum', {
    method: id ? 'PATCH' : 'POST',
    body,
    headers
  });
  return {
    ...result,
    name
  };
}
async function unchanged(profile = false) {
  const entries = await records(true, profile);
  if (profile) {
    const profiles = entries.filter(f => f.name === profileName);
    if (!savedProfile || (profileFile ? profiles.length !== 1 || !sameFile(profileFile, profiles[0]) : profiles.length > 0)) throw new DriveError('O perfil mudou em outro dispositivo. Atualize do Drive antes de salvar.', 'conflict');
  }
  const files = entries.filter(f => f.name.endsWith('.planta.json'));
  const versions = new Map(files.map(x => [x.id, x]));
  if (files.length !== index.length || index.some(x => !sameFile(x, versions.get(x.id)))) throw new DriveError('A coleção mudou em outro dispositivo. Atualize para continuar.', 'conflict');
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fields = {
  codigo: 'código',
  nome: 'nome',
  tipo: 'tipo',
  status: 'situação',
  notas: 'observações',
  origem: 'origem',
  tipoData: 'tipo de data',
  data: 'data',
  aVenda: 'venda',
  fotos: 'fotos',
  mae: 'planta mãe',
  pai: 'doadora de pólen',
  clone: 'divisão',
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
  tiktok: 'TikTok'
};

// Three-way merge. A list of photos is one ordered value, never silently
// concatenate two different reorderings or bring back a deleted photo.
function merge(base, draft, latest, profile = false) {
  const out = {
    ...latest
  };
  const collisions = [];
  for (const k of Object.keys(draft)) {
    if (same(draft[k], base[k])) continue;
    if (!same(latest[k], base[k]) && !same(latest[k], draft[k])) collisions.push(fields[String(k)] || String(k));else out[k] = draft[k];
  }
  if (collisions.length) throw new DriveError('Edições diferentes em ' + collisions.join(', ') + '. Seu rascunho foi mantido.', profile ? 'profileConflict' : 'plantConflict');
  return out;
}
async function guard(file) {
  var _live$parents;
  const res = await request(base + '/' + file.id + '?fields=id,version,md5Checksum,ownedByMe,trashed,parents');
  const live = await res.json();
  if (!sameFile(file, live) || !live.ownedByMe || live.trashed || !((_live$parents = live.parents) !== null && _live$parents !== void 0 && _live$parents.includes(folder))) throw new DriveError('O Drive ainda está sincronizando essa ficha. Tente salvar de novo.', 'retry');
  const tag = res.headers.get('ETag');
  return tag && tag.startsWith('"') ? {
    'If-Match': tag
  } : {};
}
async function ensureFolder() {
  if (!folder) folder = (await api(base, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: 'CarniDex',
      mimeType: 'application/vnd.google-apps.folder',
      appProperties: {
        carnidex: 'v1'
      }
    })
  })).id;
}

// Retry only precondition failures, never replay a write after an ambiguous
// network error. Both attempts keep the initial editor's base, not the refresh.
async function withLatest(accept, operation) {
  for (let attempt = 0;; attempt++) {
    const data = await load();
    accept(data);
    if (data.problems.length) throw Error('Há fichas ilegíveis no Drive. Seu rascunho foi mantido.');
    try {
      return await operation(data);
    } catch (e) {
      if (attempt || !(e instanceof DriveError) || !['retry', 'missing'].includes(e.kind)) throw e;
      await new Promise(resolve => setTimeout(resolve, 160));
    }
  }
}
async function saveDrive(p, basePlant, remove, accept) {
  var _meta$get;
  if (!token) throw new DriveError('Reconecte o Drive.', 'auth');
  if (index.length !== meta.size) throw Error('Confira as fichas com erro no Drive antes de salvar.');
  const originalId = basePlant ? (_meta$get = meta.get(basePlant.id)) === null || _meta$get === void 0 ? void 0 : _meta$get.id : undefined;
  if (!remove && (!p.nome.trim() || !p.codigo.trim())) throw Error('Preencha nome e código.');
  // Only new attachments require an upload. Finish these before the final
  // validation so a slow upload cannot hide intervening edits.
  if (!remove && p.fotos.some(f => !f.fileId && f.url)) {
    if (!folder) {
      await records(true);
      await ensureFolder();
    }
    for (const f of p.fotos) {
      if (f.fileId || !f.url || sent.has(f)) continue;
      if (!(0, _catalog.validJpeg)(f.url)) throw Error('Foto inválida. Adicione uma imagem em JPG.');
      const blob = await (await fetch(f.url)).blob();
      const fileId = (await write(p.codigo + '-' + crypto.randomUUID() + '.jpg', blob)).id;
      sent.set(f, fileId);
      previews.set(fileId, URL.createObjectURL(blob));
    }
  }
  const normalized = {
    ...p,
    fotos: p.fotos.map(f => ({
      fileId: f.fileId || sent.get(f) || '',
      date: f.date
    }))
  };
  return withLatest(accept, async ({
    rows
  }) => {
    const latest = rows.find(x => x.id === p.id),
      old = meta.get(p.id);
    if (basePlant && (!latest || !old || originalId !== old.id)) throw new DriveError('A ficha foi removida ou substituída no Drive. Seu rascunho foi mantido.', 'plantConflict');
    if (!basePlant && latest) {
      if (!remove && same(latest, normalized)) return rows;
      throw new DriveError('Já existe uma ficha com essa identificação.', 'plantConflict');
    }
    if (remove && (!old || !latest || !same(basePlant, latest))) throw new DriveError('A ficha foi alterada no Drive. Confira a versão mais recente antes de excluir.', 'plantConflict');
    const plant = basePlant && latest ? merge(basePlant, normalized, latest) : normalized;
    (0, _catalog.validate)(plant, rows, remove);
    const others = rows.filter(x => x.id !== plant.id);
    if (remove && old) {
      const headers = await guard(old);
      await api(base + '/' + old.id, {
        method: 'PATCH',
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        },
        body: '{"trashed":true}'
      });
      meta.delete(plant.id);
      index = index.filter(f => f.id !== old.id);
      cache.delete(old.id + ':' + old.version);
      return others;
    }
    if (latest && same(latest, plant)) return rows;
    const raw = latest ? rawByPlant.get(latest) : undefined;
    if (old && (!raw || raw.id !== plant.id || !Array.isArray(raw.fotos))) throw Error('Não foi possível conferir a ficha original.');
    const byId = new Map(((raw === null || raw === void 0 ? void 0 : raw.fotos) || []).map(f => [f.fileId || '', f]));
    const stored = {
      ...raw,
      ...plant,
      fotos: plant.fotos.map(f => {
        const {
          url,
          ...data
        } = {
          ...byId.get(f.fileId || ''),
          ...f
        };
        return data;
      })
    };
    await ensureFolder();
    const headers = old ? await guard(old) : {};
    const file = await write(plant.codigo + '-' + plant.id + '.planta.json', new Blob([JSON.stringify(stored)], {
      type: 'application/json'
    }), old === null || old === void 0 ? void 0 : old.id, headers);
    if (old) cache.delete(old.id + ':' + old.version);
    rawByPlant.set(plant, stored);
    cache.set(file.id + ':' + file.version, plant);
    index = [file, ...index.filter(x => x.id !== file.id)];
    meta.set(plant.id, file);
    return [plant, ...others];
  });
}
async function exportCopy(rows, progress) {
  await unchanged();
  let completed = 0;
  const missing = [];
  const parts = await pool(rows, async p => {
    const fotos = [];
    for (const f of p.fotos) {
      try {
        const blob = await (await fetch(await photoUrl(f))).blob();
        const url = await new Promise((ok, fail) => {
          const reader = new FileReader();
          reader.onload = () => ok(String(reader.result));
          reader.onerror = fail;
          reader.readAsDataURL(blob);
        });
        if (!(0, _catalog.validJpeg)(url)) throw Error('Imagem inválida.');
        fotos.push({
          date: f.date,
          url,
          fileId: f.fileId
        });
      } catch (e) {
        if (e instanceof DriveError && e.kind === 'missing') missing.push(p.codigo);else throw e;
      }
    }
    progress(++completed);
    return new Blob([JSON.stringify({
      ...p,
      fotos
    })]);
  }, 3);
  return {
    blob: new Blob(['[', ...parts.flatMap((part, i) => i ? [',', part] : [part]), ']'], {
      type: 'application/json'
    }),
    missing
  };
}
async function upload(metadata, blob, id = '', fields = 'id,version,name') {
  const url = uploadBase + (id ? '/' + id : '');
  const method = id ? 'PATCH' : 'POST';
  if (blob.size > 4800000) {
    const r = await request(url + '?uploadType=resumable&fields=' + fields, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Upload-Content-Type': blob.type,
        'X-Upload-Content-Length': String(blob.size)
      },
      body: JSON.stringify(metadata)
    });
    const target = r.headers.get('Location');
    if (!target || !target.startsWith(uploadBase + '?') && !target.startsWith(uploadBase + '/')) throw Error('Falha ao iniciar o envio ao Drive.');
    return api(target, {
      method: 'PUT',
      body: blob
    });
  }
  const boundary = 'carni' + crypto.randomUUID();
  const body = new Blob(['--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n', JSON.stringify(metadata), '\r\n--' + boundary + '\r\nContent-Type: ' + blob.type + '\r\n\r\n', blob, '\r\n--' + boundary + '--\r\n'], {
    type: 'multipart/related; boundary=' + boundary
  });
  return api(url + '?uploadType=multipart&fields=' + fields, {
    method,
    body
  });
}
function folderId() {
  return folder;
}
async function checkCurrent() {
  if (!token || !folder || index.length !== meta.size) throw Error('Atualize a coleção do Drive antes de publicar.');
  await unchanged(true);
}
async function revision() {
  const files = [...meta.values()];
  if (profileFile) files.push(profileFile);
  const text = JSON.stringify(files.map(f => [f.id, f.version]).sort());
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
}
async function saveProfile(input, original, accept) {
  const draft = (0, _catalog.normalize)(input);
  return withLatest(accept, async data => {
    var _profileFile;
    if (!token || !savedProfile || data.profileError) throw Error('Não foi possível conferir o perfil do Drive.');
    const p = merge(original, draft, data.profile, true);
    if (same(p, data.profile)) return p;
    await ensureFolder();
    const stored = {
      ...savedProfile,
      format: 'CarniDex/profile/1',
      ...p
    };
    const headers = profileFile ? await guard(profileFile) : {};
    profileFile = await write(profileName, new Blob([JSON.stringify(stored)], {
      type: 'application/json'
    }), (_profileFile = profileFile) === null || _profileFile === void 0 ? void 0 : _profileFile.id, headers);
    savedProfile = stored;
    return p;
  });
}

})(modules["./drive"],resolve);
modules["./sharing"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PublicQueue = void 0;
exports.currentListing = currentListing;
exports.publicLink = publicLink;
exports.publish = publish;
exports.revoke = revoke;
var _catalog = require("./catalog");
var _drive = require("./drive");
var _publicData = require("./publicData");
const mimeType = 'application/vnd.google-apps.spreadsheet';
const fields = 'id,version,trashed,ownedByMe,mimeType,appProperties,permissions(id,type,role,allowFileDiscovery)';
const conflict = 'O compartilhamento mudou. Confira a sincronização no topo da coleção.';
const unsafe = 'Confira no Drive as permissões de “CarniDex • Catálogo público”. Mantenha apenas o proprietário e o acesso de leitor pelo link.';
function validate(file) {
  var _file$appProperties, _file$permissions;
  if (!(0, _drive.folderId)() || file.trashed || !file.ownedByMe || file.mimeType !== mimeType || ((_file$appProperties = file.appProperties) === null || _file$appProperties === void 0 ? void 0 : _file$appProperties.carnidexPublic) !== (0, _drive.folderId)() || !((_file$permissions = file.permissions) !== null && _file$permissions !== void 0 && _file$permissions.some(p => p.role === 'owner'))) throw Error(unsafe);
  const other = file.permissions.filter(p => p.role !== 'owner');
  if (other.length > 1 || other.some(p => p.type !== 'anyone' || p.role !== 'reader' || p.allowFileDiscovery !== false && !(p.allowFileDiscovery == null && p.id === 'anyoneWithLink'))) throw Error(unsafe);
  return other[0];
}
async function inspect(id) {
  const file = await (0, _drive.api)(_drive.base + '/' + id + '?fields=' + fields);
  if (file.id !== id) throw Error(conflict);
  validate(file);
  return file;
}
// Hash only the fields that affect a public page. Private notes or Drive
// metadata changes shouldn't require a spreadsheet upload. Store just the hash.
async function publicRevision(profile, rows) {
  const selected = rows.map(p => [p.id, p.nome, p.codigo, p.tipo, p.status, p.aVenda, p.mae, p.pai, p.clone, p.fotos.map(f => [f.fileId, f.date])]).sort((a, b) => String(a[0]).localeCompare(String(b[0]), 'en'));
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([(0, _catalog.normalize)(profile), selected])));
  return 'v2-' + Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
}
async function currentListing(profile, rows) {
  if (!(0, _drive.folderId)()) return null;
  const files = await (0, _drive.list)("appProperties has { key='carnidexPublic' and value='" + (0, _drive.folderId)() + "' } and mimeType='" + mimeType + "'", fields);
  const active = files.filter(validate);
  if (active.length > 1) throw Error('Há mais de um catálogo público. Restrinja as cópias extras no Drive e atualize.');
  const file = active[0];
  if (!file) return null;
  const source = file.appProperties.source;
  const expected = source !== null && source !== void 0 && source.startsWith('v2-') ? await publicRevision(profile, rows) : await (0, _drive.revision)();
  return {
    id: file.id,
    version: file.version,
    stale: source !== expected
  };
}
function publicLink(listing) {
  return new URL('./catalogo.html#' + listing.id, location.href).href;
}

// Only images returned by the authenticated loader may be copied. Re-encoding
// also removes metadata and prevents disclosure of Drive URLs and photo IDs.
const previews = new Map();
async function jpeg(url) {
  if (!url.startsWith('blob:')) throw Error('Atualize as fotos do Drive antes de publicar.');
  if (previews.has(url)) return previews.get(url);
  const image = new Image();
  image.src = url;
  await image.decode();
  const canvas = document.createElement('canvas'),
    scale = Math.min(1, 640 / Math.max(image.width, image.height));
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  const data = canvas.toDataURL('image/jpeg', .76).split(',')[1];
  canvas.width = canvas.height = 0;
  if (!(data !== null && data !== void 0 && data.startsWith('/9j/'))) throw Error('Não foi possível preparar uma foto para publicação.');
  const parts = chunks(data);
  previews.set(url, parts);
  return parts;
}
function encode(value) {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let binary = '';
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary);
}
function chunks(s) {
  const pieces = [];
  for (let i = 0; i < s.length; i += _publicData.chunkSize) pieces.push(s.slice(i, i + _publicData.chunkSize));
  return pieces;
}
async function snapshot(profile, rows, check) {
  const ids = new Map(rows.map((p, i) => [p.id, String(i + 1)]));
  const data = rows.map(p => ({
    id: ids.get(p.id),
    nome: p.nome,
    codigo: p.codigo,
    tipo: p.tipo,
    status: p.status,
    aVenda: p.aVenda === true,
    mae: ids.get(p.mae) || '',
    pai: ids.get(p.pai) || '',
    clone: ids.get(p.clone) || '',
    fotos: p.fotos.map(f => ({
      date: /^\d{4}-\d{2}-\d{2}$/.test(f.date) ? f.date : '',
      parts: 0
    }))
  }));
  const photos = rows.flatMap((p, i) => p.fotos.map((f, j) => ({
    i,
    j,
    f
  }))).sort((a, b) => a.j - b.j);
  const used = new Set();
  const images = [];
  for (let at = 0; at < photos.length; at += 3) {
    check();
    const batch = photos.slice(at, at + 3);
    const urls = await Promise.all(batch.map(({
      f
    }) => (0, _drive.photoUrl)(f)));
    for (const [n, {
      i,
      j
    }] of batch.entries()) {
      const url = urls[n];
      used.add(url);
      const parts = await jpeg(url);
      data[i].fotos[j].parts = parts.length;
      images.push(...parts);
    }
    if (images.length > _publicData.maxChunks) break;
    if (at % 24 === 21) await new Promise(done => setTimeout(done, 0));
  }
  for (const k of previews.keys()) if (!used.has(k)) previews.delete(k);
  const head = chunks(encode({
    format: 'CarniDex/1',
    profile: (0, _catalog.normalize)(profile),
    rows: data,
    updated: new Date().toISOString()
  }));
  const cells = head.concat(images),
    nonce = crypto.randomUUID();
  if (cells.length > _publicData.maxChunks) throw Error('A cópia pública ultrapassou o limite de 76 MB. Os originais continuam no Drive.');
  // ASCII and a fixed leading letter in both columns: no user formulas, date
  // conversion or locale-dependent CSV escaping. Every chunk is versioned.
  const csv = cells.map((cell, index) => 'cd1_' + nonce + '_' + cells.length + '_' + head.length + '_' + index + ',d' + cell + '\r\n');
  return {
    blob: new Blob(csv, {
      type: 'text/csv'
    }),
    nonce
  };
}
async function verifyAnonymous(id, nonce) {
  for (const delay of [0, 600, 1500, 3000]) {
    if (delay) await new Promise(ok => setTimeout(ok, delay));
    try {
      if ((await (0, _publicData.readPage)(id, 0, 1)).revision === nonce) return;
    } catch {/* Drive permission propagation */}
  }
  throw Error('Ainda não foi possível confirmar a leitura sem login.');
}
async function removeReader(id) {
  const reader = validate(await inspect(id));
  if (reader) await (0, _drive.api)(_drive.base + '/' + id + '/permissions/' + encodeURIComponent(reader.id), {
    method: 'DELETE'
  });
  if (validate(await inspect(id))) throw Error('Confira o acesso à cópia pública no Drive.');
}
async function revoke(listing) {
  // Only a separately tagged, owned spreadsheet can ever reach the ACL endpoint.
  await removeReader(listing.id);
}
async function publish(profile, rows, previous, check = () => {}, force = false, expected) {
  check();
  const initial = expected !== null && expected !== void 0 ? expected : await (0, _drive.revision)();
  const current = await currentListing(profile, rows);
  check();
  if ((current === null || current === void 0 ? void 0 : current.id) !== (previous === null || previous === void 0 ? void 0 : previous.id)) throw Error(conflict);
  if (current && !current.stale && !force) return current;
  const source = await publicRevision(profile, rows);
  const {
    blob,
    nonce
  } = await snapshot(profile, rows, check);
  check();
  await (0, _drive.checkCurrent)();
  check();
  const metadata = {
    name: 'CarniDex • Catálogo público',
    mimeType,
    appProperties: {
      carnidexPublic: (0, _drive.folderId)(),
      source
    }
  };
  // New sheets start private in My Drive. No permission is applied to a parent,
  // a profile, a *.planta.json, a JPEG or an ID taken from a user's data.
  if (current) {
    const original = await inspect(current.id);
    if (!validate(original) || original.version !== current.version) throw Error(conflict);
  }
  if (initial !== (await (0, _drive.revision)())) throw Error(conflict);
  check();
  const uploaded = await (0, _drive.upload)(metadata, blob, current === null || current === void 0 ? void 0 : current.id);
  const id = uploaded.id;
  if (current && current.id !== id) throw Error(conflict);
  if (!current) {
    const fresh = await inspect(id);
    if (validate(fresh)) throw Error(conflict);
    try {
      await (0, _drive.api)(_drive.base + '/' + id + '/permissions?fields=id,type,role,allowFileDiscovery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          type: 'anyone',
          role: 'reader',
          allowFileDiscovery: false
        })
      });
      if (!validate(await inspect(id))) throw Error(unsafe);
      await verifyAnonymous(id, nonce);
    } catch (error) {
      try {
        await removeReader(id);
      } catch {
        throw Error('Não foi possível confirmar a desativação. Confira o acesso à cópia “CarniDex • Catálogo público” no Drive.');
      }
      throw error;
    }
  } else {
    check();
    await verifyAnonymous(id, nonce);
  }
  const file = await inspect(id);
  if (!validate(file) || file.appProperties.source !== source) throw Error(conflict);
  return {
    id,
    version: file.version,
    stale: false
  };
}

// One public writer per tab, newest saved snapshot wins. Superseding a job
// cannot re-enable a revoked link or retry a private write.

class PublicQueue {
  constructor() {
    this.next = void 0;
    this.running = false;
    this.ticket = 0;
    this.timer = void 0;
    this.ready = false;
  }
  schedule(job) {
    this.cancel();
    this.next = {
      ...job,
      revision: (0, _drive.revision)()
    };
    this.timer = setTimeout(() => {
      this.ready = true;
      void this.drain();
    }, 350);
  }
  cancel() {
    this.ticket++;
    clearTimeout(this.timer);
    this.next = undefined;
    this.ready = false;
  }
  async drain() {
    if (this.running || !this.next || !this.ready) return;
    const job = this.next,
      ticket = this.ticket;
    this.next = undefined;
    this.running = true;
    const check = () => {
      if (ticket !== this.ticket) throw Error(conflict);
    };
    try {
      const expected = await job.revision;
      if (expected !== (await (0, _drive.revision)())) throw Error(conflict);
      check();
      const result = await publish(job.profile, job.rows, job.listing, check, job.force, expected);
      if (ticket === this.ticket) job.done(result);
    } catch (e) {
      if (ticket === this.ticket) job.fail(e);
    } finally {
      this.running = false;
      void this.drain();
    }
  }
}
exports.PublicQueue = PublicQueue;

})(modules["./sharing"],resolve);
modules["./main"]={};
((exports,require)=>{
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = Home;
var _useBackdrop = require("./useBackdrop");
var _Contacts = require("./Contacts");
var _session = require("./session");
var _client = require("react-dom/client");
var _react = require("react");
var _lucideReact = require("lucide-react");
var _drive = require("./drive");
var _sharing = require("./sharing");
var _demo = require("./demo");
var _catalog = require("./catalog");
var _jsxRuntime = require("react/jsx-runtime");
const today = () => new Date().toLocaleDateString('sv-SE');
const time = () => new Date().toLocaleTimeString('pt-BR', {
  hour: '2-digit',
  minute: '2-digit'
});
const date = s => s.split('-').reverse().join('/');
const labelOf = p => p.codigo + ' · ' + p.nome;
const count = (n, item) => n + ' ' + item + (n === 1 ? '' : 's');
const orders = ['Nome A–Z', 'Código', 'Data mais recente', 'Data mais antiga'];
const sortBy = order => (a, b) => {
  if (order === orders[1]) return (0, _catalog.byCode)(a, b);
  if (order === orders[0]) return a.nome.localeCompare(b.nome, 'pt-BR', {
    sensitivity: 'base'
  }) || (0, _catalog.byCode)(a, b);
  if (!a.data || !b.data) return Number(!a.data) - Number(!b.data) || (0, _catalog.byCode)(a, b);
  return (order === orders[2] ? -1 : 1) * a.data.localeCompare(b.data) || (0, _catalog.byCode)(a, b);
};
async function resize(file) {
  const img = await createImageBitmap(file);
  try {
    const c = document.createElement('canvas'),
      scale = Math.min(1, 1600 / Math.max(img.width, img.height));
    c.width = Math.max(1, Math.round(img.width * scale));
    c.height = Math.max(1, Math.round(img.height * scale));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', .87);
  } finally {
    img.close();
  }
}
function Picture({
  photo,
  name,
  kind = '',
  revision
}) {
  const frame = (0, _react.useRef)(null);
  const [url, setUrl] = (0, _react.useState)((photo === null || photo === void 0 ? void 0 : photo.url) || ''),
    [failure, fail] = (0, _react.useState)('');
  (0, _react.useEffect)(() => {
    setUrl((photo === null || photo === void 0 ? void 0 : photo.url) || '');
    fail('');
    if (!photo || photo.url) return;
    let active = true,
      observer;
    function start() {
      var _observer;
      (_observer = observer) === null || _observer === void 0 || _observer.disconnect();
      (0, _drive.photoUrl)(photo).then(u => {
        if (active) setUrl(u);
      }).catch(e => {
        if (active) fail(e.kind === 'auth' ? 'Reconecte o Drive' : 'Foto indisponível');
      });
    }
    if (!frame.current || !('IntersectionObserver' in window) || kind === 'hero') start();else {
      observer = new IntersectionObserver(entries => {
        var _entries$;
        if ((_entries$ = entries[0]) !== null && _entries$ !== void 0 && _entries$.isIntersecting) start();
      }, {
        rootMargin: '120px'
      });
      observer.observe(frame.current);
    }
    return () => {
      var _observer2;
      active = false;
      (_observer2 = observer) === null || _observer2 === void 0 || _observer2.disconnect();
    };
  }, [photo === null || photo === void 0 ? void 0 : photo.url, photo === null || photo === void 0 ? void 0 : photo.fileId, revision]);
  return (0, _jsxRuntime.jsx)("span", {
    ref: frame,
    className: 'picture ' + kind,
    children: url && !failure ? (0, _jsxRuntime.jsx)("img", {
      src: url,
      alt: name,
      onError: () => fail('Foto indisponível')
    }) : (0, _jsxRuntime.jsxs)("span", {
      className: "placeholder",
      role: "img",
      "aria-label": name + ' · ' + (failure || (!photo ? 'Sem foto' : 'Carregando foto')),
      children: [(0, _jsxRuntime.jsx)(_lucideReact.Flower2, {}), failure && (0, _jsxRuntime.jsx)("small", {
        children: kind === 'thumb' ? 'Erro' : failure
      })]
    })
  });
}
function ParentPicker({
  label,
  items,
  value,
  onChange
}) {
  const [query, setQuery] = (0, _react.useState)(''),
    [expanded, toggle] = (0, _react.useState)(false);
  const selected = items.find(p => p.id === value);
  const choices = items.filter(p => (0, _catalog.fold)(labelOf(p)).includes((0, _catalog.fold)(query)));
  function choose(id) {
    onChange(id);
    toggle(false);
    setQuery('');
  }
  return (0, _jsxRuntime.jsxs)("div", {
    className: "picker",
    children: [(0, _jsxRuntime.jsxs)("button", {
      type: "button",
      className: "pickbtn",
      "aria-expanded": expanded,
      onClick: () => toggle(!expanded),
      children: [(0, _jsxRuntime.jsx)("span", {
        children: label
      }), (0, _jsxRuntime.jsx)("span", {
        children: selected ? labelOf(selected) : value ? 'Ficha ausente' : 'Sem vínculo'
      })]
    }), expanded && (0, _jsxRuntime.jsxs)("div", {
      className: "choices",
      children: [(0, _jsxRuntime.jsx)("input", {
        type: "search",
        autoFocus: true,
        "aria-label": 'Buscar ' + label,
        placeholder: "Buscar por nome ou c\xF3digo",
        value: query,
        onChange: e => setQuery(e.target.value),
        onKeyDown: e => {
          if (e.key === 'Enter') {
            e.preventDefault();
            if (choices.length === 1) choose(choices[0].id);
          }
          if (e.key === 'Escape') {
            e.preventDefault();
            toggle(false);
          }
        }
      }), (0, _jsxRuntime.jsxs)("div", {
        children: [(0, _jsxRuntime.jsx)("button", {
          type: "button",
          onClick: () => choose(''),
          children: "Sem v\xEDnculo"
        }), !choices.length && (0, _jsxRuntime.jsx)("p", {
          children: "Nenhuma planta encontrada."
        }), choices.map(p => (0, _jsxRuntime.jsx)("button", {
          type: "button",
          className: value === p.id ? 'selected' : '',
          onClick: () => choose(p.id),
          children: labelOf(p)
        }, p.id))]
      })]
    })]
  });
}
function Home() {
  const [rows, setRows] = (0, _react.useState)([]),
    [account, setAccount] = (0, _react.useState)(''),
    [demo, setDemo] = (0, _react.useState)(false);
  const [tree, setTree] = (0, _react.useState)(false),
    [focus, setFocus] = (0, _react.useState)(''),
    [trail, setTrail] = (0, _react.useState)([]);
  const [list, setList] = (0, _react.useState)(false),
    [q, setQ] = (0, _react.useState)(''),
    [order, setOrder] = (0, _react.useState)(orders[1]),
    [filter, setFilter] = (0, _react.useState)('Todos'),
    [filters, showFilters] = (0, _react.useState)(false);
  const [modal, modalSet] = (0, _react.useState)(''),
    [draft, set] = (0, _react.useState)(_catalog.blank),
    [idx, index] = (0, _react.useState)(0),
    [dirty, mark] = (0, _react.useState)(false);
  const [failure, fail] = (0, _react.useState)({
      message: '',
      kind: ''
    }),
    [busy, wait] = (0, _react.useState)(''),
    [last, synced] = (0, _react.useState)(''),
    [notice, notify] = (0, _react.useState)('');
  const [problems, warn] = (0, _react.useState)([]),
    [revision, tick] = (0, _react.useState)(0),
    [conflict, block] = (0, _react.useState)(false);
  const [preview, plan] = (0, _react.useState)(null);
  const dlg = (0, _react.useRef)(null),
    basePlant = (0, _react.useRef)(undefined);
  const baseProfile = (0, _react.useRef)(_catalog.emptyProfile);
  const [publicQueue] = (0, _react.useState)(() => new _sharing.PublicQueue());
  const [publishing, setPublishing] = (0, _react.useState)(false),
    [linkFailure, setLinkFailure] = (0, _react.useState)('');
  const lastRead = (0, _react.useRef)(0);
  const writing = (0, _react.useRef)(false);
  (0, _react.useEffect)(() => () => publicQueue.cancel(), [publicQueue]);
  const [profile, setProfile] = (0, _react.useState)(_catalog.emptyProfile),
    [input, setInput] = (0, _react.useState)(_catalog.emptyProfile);
  const [listing, setListing] = (0, _react.useState)(null),
    [shareError, setShareError] = (0, _react.useState)('');
  const [profileError, setProfileError] = (0, _react.useState)(''),
    [copied, setCopied] = (0, _react.useState)(false);
  const [selling, setSelling] = (0, _react.useState)(false);
  const owner = !!account && !demo;
  const [restoring, setRestoring] = (0, _react.useState)(_session.hasSession);
  const [temporary, setTemporary] = (0, _react.useState)(false);
  const started = (0, _react.useRef)(false);
  (0, _react.useEffect)(() => {
    if (restoring && !started.current) {
      started.current = true;
      void sync(true, false, true);
    }
  }, []);
  const data = demo ? _demo.samples : rows;
  const map = (0, _react.useMemo)(() => new Map(data.map(x => [x.id, x])), [data]);
  const active = map.get(focus) || data[0];
  const relatives = (0, _react.useMemo)(() => rows.filter(p => p.id !== draft.id).sort(_catalog.byCode), [rows, draft.id]);
  const visible = data.filter(p => (!selling || p.aVenda) && (filter === 'Todos' || [p.tipo, p.status].includes(filter)) && (0, _catalog.matches)(p, q, map)).sort(sortBy(order));
  const kids = active ? data.filter(r => (0, _catalog.parents)(r).includes(active.id)).sort(_catalog.byCode) : [];
  const isNew = !basePlant.current;
  const locked = !!busy || !!problems.length;
  const syncError = !!linkFailure || !!shareError || !!failure.message && failure.kind !== 'ok' && !modal;
  const clear = () => fail({
    message: '',
    kind: ''
  });
  function error(e) {
    if (e.kind === 'plantConflict') block(true);
    fail({
      message: e.message || 'Não foi possível concluir. Tente novamente.',
      kind: e.kind || ''
    });
  }
  function modalTo(m) {
    clear();
    setCopied(false);
    modalSet(m);
    block(false);
    mark(false);
    plan(null);
    if (!m) set(_catalog.blank);
  }
  const backdrop = (0, _useBackdrop.useBackdrop)(modal === 'view' && !busy, close);
  function close() {
    if (busy) return;
    if (dirty && !confirm('Descartar as alterações que ainda não foram salvas?')) return;
    modalTo('');
  }
  (0, _react.useEffect)(() => {
    var _dlg$current4;
    if (modal) {
      var _dlg$current, _dlg$current2, _dlg$current3;
      if (!((_dlg$current = dlg.current) !== null && _dlg$current !== void 0 && _dlg$current.open)) (_dlg$current2 = dlg.current) === null || _dlg$current2 === void 0 || _dlg$current2.showModal();
      (_dlg$current3 = dlg.current) === null || _dlg$current3 === void 0 || _dlg$current3.scrollTo(0, 0);
    } else (_dlg$current4 = dlg.current) === null || _dlg$current4 === void 0 || _dlg$current4.close();
  }, [modal, draft.id]);
  (0, _react.useEffect)(() => {
    if (restoring || !dirty && !busy) return;
    const leave = e => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener('beforeunload', leave);
    return () => window.removeEventListener('beforeunload', leave);
  }, [dirty, busy, restoring]);
  function reset() {
    setSelling(false);
    setFilter('Todos');
    setQ('');
    showFilters(false);
  }
  function open(p) {
    set(p);
    index(0);
    modalTo('view');
  }
  function edit(p) {
    const record = p || {
      ..._catalog.blank,
      id: crypto.randomUUID(),
      codigo: (0, _catalog.nextCode)(rows)
    };
    basePlant.current = p;
    set(record);
    index(0);
    modalTo('edit');
  }
  function change(values) {
    mark(true);
    set(prev => ({
      ...prev,
      ...values
    }));
  }
  function go(id, remember = true) {
    if (tree && remember && active && id !== active.id) setTrail(t => [...t.slice(-29), active.id]);
    if (!tree) setTrail([]);
    setFocus(id);
    setTree(true);
    modalTo('');
    window.scrollTo(0, 0);
  }
  function back() {
    const t = trail.filter(id => map.has(id));
    if (t.length) go(t.pop(), false);
    setTrail(t);
  }
  function signOut() {
    publicQueue.cancel();
    (0, _drive.logout)();
    location.reload();
  }
  function acceptFresh(result) {
    lastRead.current = Date.now();
    setRows(result.rows);
    warn(result.problems);
    setProfile(result.profile);
    setProfileError(result.profileError);
  }
  // Coming back to the tab can pick up changes from another device. Leave
  // forms and pending writes alone, they reconcile on save.
  (0, _react.useEffect)(() => {
    if (!owner || busy || modal || publishing || failure.kind === 'auth') return;
    const resume = () => {
      if (document.visibilityState !== 'hidden' && Date.now() - lastRead.current > 15000) void sync();
    };
    const online = () => {
      if (linkFailure) void sync();else resume();
    };
    window.addEventListener('focus', resume);
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('online', online);
    return () => {
      window.removeEventListener('focus', resume);
      document.removeEventListener('visibilitychange', resume);
      window.removeEventListener('online', online);
    };
  });
  async function sync(first = false, reconnect = false, restore = false) {
    if (busy || writing.current || publishing) return;
    writing.current = true;
    wait(first ? 'Conectando…' : 'Atualizando…');
    clear();
    notify('');
    try {
      var _result$rows$;
      let email = account;
      if (restore) {
        setRestoring(true);
        email = await (0, _drive.resumeLogin)();
        setTemporary(false);
      } else if (first || reconnect) {
        const connected = await (0, _drive.login)(first ? '' : account);
        email = connected.email;
        setTemporary(!connected.remembered);
      }
      const result = await (0, _drive.load)();
      acceptFresh(result);
      setListing(null);
      setShareError('');
      setLinkFailure('');
      try {
        const found = await (0, _sharing.currentListing)(result.profile, result.rows);
        setListing(found);
        if (found && (found.stale || linkFailure) && !result.profileError && !result.problems.length) updatePublic(result.profile, result.rows, found, !!linkFailure);
      } catch (e) {
        setShareError(e.message);
      }
      setAccount(email);
      setDemo(false);
      synced(time());
      tick(v => v + 1);
      if (first) {
        setTree(false);
        setTrail([]);
        reset();
      }
      if (!result.rows.some(p => p.id === focus)) setFocus(((_result$rows$ = result.rows[0]) === null || _result$rows$ === void 0 ? void 0 : _result$rows$.id) || '');
      if (modal === 'edit') {
        if (result.problems.length) fail({
          message: 'Há fichas com erro no Drive. Seu rascunho continua aberto.',
          kind: 'conflict'
        });else fail({
          message: 'Conexão restabelecida. Seu rascunho continua aberto.',
          kind: 'ok'
        });
      } else if (modal === 'profile') {
        fail({
          message: 'Conexão restabelecida. Seu rascunho continua aberto.',
          kind: 'ok'
        });
      } else if (modal === 'backup') {
        plan(null);
        fail({
          message: 'Coleção atualizada. Você já pode retomar o backup.',
          kind: 'ok'
        });
      } else if (!first) notify('Coleção atualizada');
    } catch (e) {
      error(e);
      if (reconnect) fail({
        message: e.message,
        kind: 'auth'
      });
    } finally {
      writing.current = false;
      wait('');
      setRestoring(false);
    }
  }
  async function save(remove = false) {
    if (!owner || locked || conflict || writing.current) return;
    if (remove && !confirm('Mover a ficha para a lixeira? As fotos serão mantidas no Drive.')) return;
    writing.current = true;
    wait(remove ? 'Excluindo…' : 'Salvando…');
    clear();
    notify('');
    try {
      var _next$;
      let freshProfile = profile,
        invalid = profileError;
      const next = await (0, _drive.saveDrive)({
        ...draft,
        codigo: draft.codigo.trim(),
        nome: draft.nome.trim()
      }, basePlant.current, remove, result => {
        acceptFresh(result);
        freshProfile = result.profile;
        invalid = result.profileError;
      });
      setRows(next);
      modalTo('');
      setFocus(remove ? ((_next$ = next[0]) === null || _next$ === void 0 ? void 0 : _next$.id) || '' : draft.id);
      setDemo(false);
      reset();
      setTrail([]);
      synced(time());
      notify(remove ? 'Ficha movida para a lixeira' : 'Salvo no Drive');
      if (!next.length) setTree(false);
      if (!invalid && !shareError) updatePublic(freshProfile, next, listing, !!linkFailure);else notify('Salvo no Drive. Confira o compartilhamento.');
    } catch (e) {
      error(e);
    } finally {
      writing.current = false;
      wait('');
    }
  }
  async function attach(files) {
    if (!files.length || busy) return;
    clear();
    wait('Preparando fotos…');
    try {
      const added = [];
      for (const file of files) added.push({
        url: await resize(file),
        date: today()
      });
      set(prev => ({
        ...prev,
        fotos: [...prev.fotos, ...added]
      }));
      mark(true);
    } catch {
      fail({
        message: 'Não consegui ler as fotos. Selecione novamente em JPG ou PNG.',
        kind: ''
      });
    } finally {
      wait('');
    }
  }
  // The Drive write is already finished. Never hold the editor or send a
  // second private write while the existing public copy catches up.
  function updatePublic(p, a, active = listing, force = false) {
    if (!active) return;
    setPublishing(true);
    setLinkFailure('');
    publicQueue.schedule({
      profile: p,
      rows: a,
      listing: active,
      force,
      done: latest => {
        setListing(latest);
        setPublishing(false);
        synced(time());
        notify('Catálogo público atualizado');
      },
      fail: e => {
        setListing({
          ...active,
          stale: true
        });
        setPublishing(false);
        setLinkFailure(e.message || 'Não foi possível atualizar o catálogo público.');
        if (e.kind === 'auth') error(e);
      }
    });
  }
  async function personalize() {
    if (!owner || busy || profileError || writing.current) return;
    writing.current = true;
    wait('Salvando…');
    clear();
    try {
      let latest = rows;
      const p = await (0, _drive.saveProfile)(input, baseProfile.current, result => {
        acceptFresh(result);
        latest = result.rows;
      });
      setProfile(p);
      modalTo('');
      synced(time());
      notify('Perfil salvo no Drive');
      if (!shareError) updatePublic(p, latest, listing, !!linkFailure);
    } catch (e) {
      error(e);
    } finally {
      writing.current = false;
      wait('');
    }
  }
  async function share(stop = false) {
    if (!owner || busy || shareError || writing.current) return;
    writing.current = true;
    wait('Salvando…');
    clear();
    setCopied(false);
    try {
      if (stop && listing) {
        publicQueue.cancel();
        setPublishing(false);
        setLinkFailure('');
        await (0, _sharing.revoke)(listing);
        setListing(null);
        notify('Link desativado.');
        modalTo('');
        return;
      }
      if (!listing && !profileError && !problems.length) {
        const data = await (0, _drive.load)();
        acceptFresh(data);
        if (data.profileError || data.problems.length) throw Error('Confira os dados da coleção antes de publicar.');
        setListing(await (0, _sharing.publish)(data.profile, data.rows, null));
        notify('Catálogo público atualizado');
        synced(time());
      }
    } catch (e) {
      error(e);
      try {
        const latest = await (0, _sharing.currentListing)(profile, rows);
        setListing(latest ? {
          ...latest,
          stale: true
        } : null);
      } catch (e) {
        setShareError(e.message);
      }
    } finally {
      writing.current = false;
      wait('');
    }
  }
  async function copyLink(active) {
    clear();
    try {
      await navigator.clipboard.writeText((0, _sharing.publicLink)(active));
      setCopied(true);
    } catch {
      var _document$querySelect;
      (_document$querySelect = document.querySelector('#share-link')) === null || _document$querySelect === void 0 || _document$querySelect.select();
      error(Error('Selecione o endereço e use a opção Copiar do aparelho.'));
    }
  }
  function profileField(k, name, hint) {
    return (0, _jsxRuntime.jsxs)("label", {
      children: [k === 'nome' ? name : (0, _jsxRuntime.jsxs)("span", {
        className: "socialLabel",
        children: [(0, _jsxRuntime.jsx)(_Contacts.SocialIcon, {
          name: name
        }), name]
      }), (0, _jsxRuntime.jsx)("input", {
        type: "text",
        value: input[k],
        placeholder: hint,
        maxLength: k === 'nome' ? 80 : 250,
        autoCapitalize: "none",
        autoComplete: "off",
        disabled: !!busy,
        onChange: e => {
          mark(true);
          setInput({
            ...input,
            [k]: e.target.value
          });
        }
      })]
    });
  }
  async function backup() {
    if (busy) return;
    clear();
    wait('Preparando cópia…');
    try {
      const {
        blob,
        missing
      } = await (0, _drive.exportCopy)(rows, n => wait('Preparando ' + n + ' de ' + rows.length + '…'));
      const partial = !!(missing.length || problems.length);
      if (partial && !confirm('Cópia parcial. Fichas não lidas (' + problems.length + ') e fotos ausentes (' + missing.length + ') ' + [...new Set(missing)].slice(0, 5).join(', ') + '. Baixar somente os dados disponíveis?')) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'CarniDex-' + (partial ? 'parcial-' : '') + today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } catch (e) {
      error(e);
    } finally {
      wait('');
    }
  }
  async function inspect(file) {
    if (!file || busy) return;
    plan(null);
    clear();
    wait('Conferindo arquivo…');
    try {
      const raw = JSON.parse(await file.text());
      plan((0, _catalog.planImport)(raw, rows));
    } catch (e) {
      error(e instanceof SyntaxError ? Error('Arquivo inválido. Escolha o JSON baixado no CarniDex.') : e);
    } finally {
      wait('');
    }
  }
  async function restore() {
    if (locked || !(preview !== null && preview !== void 0 && preview.added.length)) return;
    clear();
    let current = rows,
      n = 0,
      latest = profile,
      invalid = profileError;
    try {
      for (const p of preview.added) {
        wait('Restaurando ' + (n + 1) + ' de ' + preview.added.length + '…');
        current = await (0, _drive.saveDrive)(p, undefined, false, data => {
          current = data.rows;
          latest = data.profile;
          invalid = data.profileError;
          acceptFresh(data);
        });
        n++;
      }
      modalTo('');
      reset();
      setTree(false);
      setFocus(preview.added[0].id);
      notify('Restauração concluída · ' + count(n, 'planta'));
    } catch (e) {
      const rest = preview.added.slice(n);
      plan({
        added: rest,
        skipped: preview.skipped + n,
        photos: rest.reduce((sum, p) => sum + p.fotos.length, 0)
      });
      fail({
        message: 'Restauração interrompida após ' + count(n, 'planta') + '. ' + e.message,
        kind: e.kind || ''
      });
    } finally {
      setRows(current);
      if (n) {
        setDemo(false);
        synced(time());
        if (n === preview.added.length && !invalid && !shareError) updatePublic(latest, current);else if (listing) setListing({
          ...listing,
          stale: true
        });
      }
      wait('');
    }
  }
  function field(k, label, options) {
    const props = {
      value: draft[k],
      onChange: e => change({
        [k]: e.target.value
      })
    };
    return (0, _jsxRuntime.jsxs)("label", {
      children: [label, options ? (0, _jsxRuntime.jsx)("select", {
        ...props,
        children: options.map(o => (0, _jsxRuntime.jsx)("option", {
          children: o
        }, o))
      }) : (0, _jsxRuntime.jsx)("input", {
        ...props,
        maxLength: 120,
        required: k === 'nome' || k === 'codigo',
        type: k === 'data' ? 'date' : 'text'
      })]
    });
  }
  function parent(k, label) {
    return (0, _jsxRuntime.jsx)(ParentPicker, {
      label: label,
      items: relatives,
      value: draft[k],
      onChange: value => {
        if (k === 'clone' && value && (draft.mae || draft.pai)) {
          if (!confirm('Registrar uma divisão vai remover os dois vínculos do cruzamento. Continuar?')) return;
          change({
            clone: value,
            mae: '',
            pai: ''
          });
        } else change({
          [k]: value
        });
      }
    }, k);
  }
  function picture(p, kind = '') {
    return (0, _jsxRuntime.jsx)(Picture, {
      revision: revision,
      photo: p.fotos[0],
      name: p.nome,
      kind: kind
    });
  }
  function node(p, title) {
    return (0, _jsxRuntime.jsxs)("button", {
      type: "button",
      className: "node",
      disabled: !p || !!busy,
      onClick: () => p && open(p),
      children: [(0, _jsxRuntime.jsx)("small", {
        children: title
      }), p ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [picture(p), (0, _jsxRuntime.jsx)("b", {
          children: p.nome
        }), (0, _jsxRuntime.jsx)("small", {
          children: p.codigo
        }), p.aVenda && (0, _jsxRuntime.jsx)("span", {
          className: "sale",
          children: "\xC0 venda"
        })]
      }) : (0, _jsxRuntime.jsx)("span", {
        children: "Desconhecida"
      })]
    });
  }
  function ancestors(p) {
    const branches = (0, _catalog.parents)(p).map(id => map.get(id)).filter(x => !!x);
    if (!branches.some(x => (0, _catalog.parents)(x).length)) return null;
    const group = (a, depth) => {
      const links = a.clone ? [[a.clone, 'Origem']] : [[a.mae, 'Mãe'], [a.pai, 'Pólen']];
      return (0, _jsxRuntime.jsx)("ul", {
        children: links.filter(([id]) => id).map(([id, role]) => {
          const r = map.get(id);
          return (0, _jsxRuntime.jsxs)("li", {
            children: [(0, _jsxRuntime.jsxs)("button", {
              type: "button",
              onClick: () => r && open(r),
              disabled: !r || !!busy,
              children: [r && picture(r, 'thumb'), (0, _jsxRuntime.jsxs)("span", {
                children: [(0, _jsxRuntime.jsxs)("small", {
                  children: [role, " \xB7 ", (r === null || r === void 0 ? void 0 : r.codigo) || 'Sem ficha']
                }), (r === null || r === void 0 ? void 0 : r.nome) || 'Desconhecida']
              })]
            }), r && depth > 1 && (0, _catalog.parents)(r).length > 0 && group(r, depth - 1)]
          }, role);
        })
      });
    };
    return (0, _jsxRuntime.jsxs)("details", {
      className: "ancestors",
      children: [(0, _jsxRuntime.jsx)("summary", {
        children: "Av\xF3s e bisav\xF3s"
      }), (0, _jsxRuntime.jsx)("div", {
        children: branches.map((a, i) => (0, _jsxRuntime.jsxs)("section", {
          children: [(0, _jsxRuntime.jsxs)("h3", {
            children: [p.clone ? 'Planta de origem' : i === 0 && p.mae ? 'Planta mãe' : 'Doadora de pólen', " \xB7 ", a.codigo]
          }), (0, _jsxRuntime.jsx)("p", {
            children: a.nome
          }), (0, _catalog.parents)(a).length ? group(a, 2) : (0, _jsxRuntime.jsx)("small", {
            children: "Sem outros v\xEDnculos."
          })]
        }, i))
      })]
    }, p.id);
  }
  const feedback = failure.message && (0, _jsxRuntime.jsxs)("div", {
    className: 'feedback ' + failure.kind,
    role: failure.kind === 'ok' ? 'status' : 'alert',
    children: [(0, _jsxRuntime.jsx)("span", {
      children: failure.message
    }), account && modal && failure.kind === 'auth' && (0, _jsxRuntime.jsx)("button", {
      type: "button",
      className: "outline",
      disabled: !!busy || publishing,
      onClick: () => sync(false, true),
      children: "Reconectar ao Google"
    }), modal === 'profile' && failure.kind === 'profileConflict' && (0, _jsxRuntime.jsx)("button", {
      type: "button",
      className: "outline",
      onClick: () => {
        if (confirm('Descartar o rascunho de perfil e usar os dados do Drive?')) {
          baseProfile.current = profile;
          setInput(profile);
          mark(false);
          clear();
        }
      },
      children: "Usar perfil do Drive"
    })]
  });
  if (!account && !demo && (restoring || failure.message && (0, _session.hasSession)())) return (0, _jsxRuntime.jsxs)("main", {
    className: "login",
    children: [(0, _jsxRuntime.jsx)("img", {
      src: "./plant2.jpg",
      alt: "Sarracenia"
    }), (0, _jsxRuntime.jsx)("h1", {
      children: "CarniDex"
    }), restoring ? (0, _jsxRuntime.jsx)("p", {
      role: "status",
      children: "Atualizando sua cole\xE7\xE3o do Drive\u2026"
    }) : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
      children: [feedback, (0, _jsxRuntime.jsx)("button", {
        className: "primary",
        onClick: () => sync(true, false, true),
        children: "Tentar novamente"
      }), (0, _jsxRuntime.jsx)("button", {
        className: "outline",
        onClick: signOut,
        children: "Sair"
      })]
    })]
  });
  if (!account && !demo) return (0, _jsxRuntime.jsxs)("main", {
    className: "login",
    children: [(0, _jsxRuntime.jsx)("img", {
      src: "./plant2.jpg",
      alt: "Sarracenia"
    }), (0, _jsxRuntime.jsx)("h1", {
      children: "CarniDex"
    }), (0, _jsxRuntime.jsx)("p", {
      children: "Organize suas carn\xEDvoras no Google Drive e compartilhe um cat\xE1logo com fotos, genealogia e plantas \xE0 venda."
    }), (0, _jsxRuntime.jsx)("button", {
      className: "primary",
      disabled: !!busy,
      onClick: () => sync(true),
      children: busy || 'Entrar com Google'
    }), (0, _jsxRuntime.jsx)("small", {
      children: "Use a mesma conta no celular e no computador."
    }), (0, _jsxRuntime.jsx)("button", {
      className: "outline",
      disabled: !!busy,
      onClick: () => {
        setDemo(true);
        clear();
        setFocus('0');
      },
      children: "Explorar exemplos"
    }), feedback]
  });
  return (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
    children: [(0, _jsxRuntime.jsx)("header", {
      children: (0, _jsxRuntime.jsxs)("div", {
        className: "wrap top",
        children: [(0, _jsxRuntime.jsx)("strong", {
          children: "CarniDex"
        }), (0, _jsxRuntime.jsxs)("nav", {
          children: [(0, _jsxRuntime.jsxs)("button", {
            className: !tree ? 'on' : '',
            "aria-pressed": !tree,
            onClick: () => setTree(false),
            children: [(0, _jsxRuntime.jsx)(_lucideReact.LayoutGrid, {}), "Cole\xE7\xE3o"]
          }), (0, _jsxRuntime.jsxs)("button", {
            className: tree ? 'on' : '',
            "aria-pressed": tree,
            onClick: () => setTree(true),
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Network, {}), "Genealogia"]
          })]
        }), account && !demo ? (0, _jsxRuntime.jsxs)("button", {
          className: "export",
          disabled: !!busy,
          onClick: () => modalTo('backup'),
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Download, {}), "Backup"]
        }) : (0, _jsxRuntime.jsx)("button", {
          className: "export",
          onClick: () => {
            setDemo(false);
            setTree(false);
            reset();
            setTrail([]);
          },
          children: account ? 'Minha coleção' : 'Voltar ao início'
        })]
      })
    }), (0, _jsxRuntime.jsxs)("main", {
      className: "wrap",
      children: [demo ? (0, _jsxRuntime.jsxs)("div", {
        className: "account",
        children: [(0, _jsxRuntime.jsx)("span", {
          children: "Exemplos ilustrativos \xB7 Somente leitura"
        }), !account && (0, _jsxRuntime.jsx)("button", {
          disabled: !!busy,
          onClick: () => sync(true),
          children: busy || 'Entrar com Google'
        })]
      }) : (0, _jsxRuntime.jsxs)("div", {
        className: "account",
        children: [(0, _jsxRuntime.jsx)("span", {
          children: account
        }), (0, _jsxRuntime.jsx)("span", {
          role: "status",
          "aria-live": "polite",
          className: 'syncinfo ' + (busy ? 'working' : syncError ? 'failed' : publishing ? 'working' : ''),
          children: busy || (failure.message && !modal ? 'Falha na sincronização' : shareError ? 'Confira o compartilhamento' : linkFailure ? 'Drive sincronizado · Falha no catálogo público' : publishing ? 'Salvo no Drive · Atualizando catálogo público…' : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Check, {}), notice || 'Atualizado do Drive', " \xB7 ", last]
          }))
        }), (0, _jsxRuntime.jsx)("button", {
          disabled: !!busy || publishing,
          onClick: () => sync(false, failure.kind === 'auth'),
          children: failure.kind === 'auth' ? 'Reconectar' : syncError ? 'Tentar novamente' : 'Atualizar do Drive'
        }), (0, _jsxRuntime.jsx)("button", {
          disabled: !!busy,
          onClick: signOut,
          children: "Sair"
        })]
      }), !modal && feedback, owner && temporary && (0, _jsxRuntime.jsx)("p", {
        className: "warning",
        children: "Este navegador n\xE3o conseguiu guardar a sess\xE3o da aba. Ao recarregar, entre novamente com o Google."
      }), !!problems.length && (0, _jsxRuntime.jsxs)("p", {
        role: "alert",
        children: ["Leitura parcial. Confira ", problems.slice(0, 3).join(', '), " no Drive e atualize para voltar a editar."]
      }), owner && profileError && (0, _jsxRuntime.jsx)("p", {
        role: "alert",
        children: profileError
      }), owner && shareError && (0, _jsxRuntime.jsxs)("p", {
        role: "alert",
        children: ["N\xE3o foi poss\xEDvel verificar o link p\xFAblico. ", shareError, " Atualize do Drive."]
      }), owner && !publishing && (listing === null || listing === void 0 ? void 0 : listing.stale) && (0, _jsxRuntime.jsxs)("p", {
        className: "warning",
        children: ["O link pode mostrar a vers\xE3o anterior. ", linkFailure]
      }), (0, _jsxRuntime.jsxs)("div", {
        className: "heading",
        children: [(0, _jsxRuntime.jsxs)("div", {
          className: "identity",
          children: [(0, _jsxRuntime.jsx)("h1", {
            children: tree ? 'Árvore genealógica' : demo ? 'Coleção de exemplo' : (0, _catalog.title)(profile)
          }), owner && (0, _jsxRuntime.jsx)(_Contacts.ContactLinks, {
            profile: profile
          })]
        }), owner && (0, _jsxRuntime.jsxs)("div", {
          className: "collectionActions",
          children: [(0, _jsxRuntime.jsxs)("button", {
            className: "outline",
            disabled: !!busy || !!profileError,
            onClick: () => {
              baseProfile.current = profile;
              setInput(profile);
              modalTo('profile');
            },
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Pencil, {}), "Personalizar"]
          }), (0, _jsxRuntime.jsxs)("button", {
            className: "outline",
            disabled: !!busy || !!shareError,
            onClick: () => modalTo('share'),
            children: [listing && (0, _jsxRuntime.jsx)("span", {
              className: "dot"
            }), "Compartilhar"]
          }), (0, _jsxRuntime.jsxs)("button", {
            className: "primary",
            disabled: locked,
            onClick: () => edit(),
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Plus, {}), "Nova planta"]
          })]
        })]
      }), !tree ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [(0, _jsxRuntime.jsxs)("div", {
          className: "tools",
          children: [(0, _jsxRuntime.jsxs)("label", {
            className: "search",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Search, {}), (0, _jsxRuntime.jsx)("input", {
              type: "search",
              "aria-label": "Buscar plantas",
              placeholder: "Buscar por nome ou c\xF3digo",
              value: q,
              onChange: e => setQ(e.target.value)
            })]
          }), (0, _jsxRuntime.jsxs)("button", {
            className: 'forSale ' + (selling ? 'primary' : 'outline'),
            "aria-pressed": selling,
            onClick: () => setSelling(!selling),
            children: [selling && (0, _jsxRuntime.jsx)(_lucideReact.Check, {}), "\xC0 venda ", (0, _jsxRuntime.jsx)("span", {
              children: data.filter(p => p.aVenda).length
            })]
          }), (0, _jsxRuntime.jsxs)("button", {
            className: "outline",
            "aria-expanded": filters,
            onClick: () => showFilters(!filters),
            children: [(0, _jsxRuntime.jsx)(_lucideReact.SlidersHorizontal, {}), filter === 'Todos' ? 'Filtros' : filter]
          }), (0, _jsxRuntime.jsx)("select", {
            className: "order",
            "aria-label": "Ordenar plantas",
            value: order,
            onChange: e => setOrder(e.target.value),
            children: orders.map(o => (0, _jsxRuntime.jsx)("option", {
              children: o
            }, o))
          }), (0, _jsxRuntime.jsxs)("div", {
            className: "switch",
            children: [(0, _jsxRuntime.jsx)("button", {
              "aria-label": "Grade",
              "aria-pressed": !list,
              className: !list ? 'selected' : '',
              onClick: () => setList(false),
              children: (0, _jsxRuntime.jsx)(_lucideReact.LayoutGrid, {})
            }), (0, _jsxRuntime.jsx)("button", {
              "aria-label": "Lista",
              "aria-pressed": list,
              className: list ? 'selected' : '',
              onClick: () => setList(true),
              children: (0, _jsxRuntime.jsx)(_lucideReact.Rows3, {})
            })]
          })]
        }), filters && (0, _jsxRuntime.jsxs)("div", {
          className: "chips",
          children: [['Todos', ..._catalog.types, ..._catalog.statuses].map(v => (0, _jsxRuntime.jsx)("button", {
            className: filter === v ? 'primary' : 'outline',
            onClick: () => {
              setFilter(v);
              if (v === 'Todos') setSelling(false);
              showFilters(false);
            },
            children: v
          }, v)), (0, _jsxRuntime.jsxs)("button", {
            className: selling ? 'primary' : 'outline',
            "aria-pressed": selling,
            onClick: () => {
              setSelling(!selling);
              showFilters(false);
            },
            children: [selling && (0, _jsxRuntime.jsx)(_lucideReact.Check, {}), "\xC0 venda"]
          })]
        }), (0, _jsxRuntime.jsxs)("div", {
          className: "meta",
          children: [(0, _jsxRuntime.jsx)("span", {
            role: "status",
            children: count(visible.length, 'planta')
          }), (q || selling || filter !== 'Todos') && (0, _jsxRuntime.jsx)("button", {
            onClick: reset,
            children: "Limpar busca e filtros"
          })]
        }), (0, _jsxRuntime.jsx)("div", {
          className: list ? 'list' : 'grid',
          children: visible.map(p => (0, _jsxRuntime.jsxs)("article", {
            children: [(0, _jsxRuntime.jsxs)("button", {
              className: "cover",
              onClick: () => open(p),
              disabled: !!busy,
              "aria-label": 'Abrir ' + p.nome,
              children: [picture(p), (0, _jsxRuntime.jsx)("span", {
                className: p.tipo === 'Espécie' ? 'tag' : p.tipo === 'Híbrido' ? 'tag hybrid' : 'tag unknown',
                children: p.tipo
              }), p.aVenda && (0, _jsxRuntime.jsx)("span", {
                className: "sale",
                children: "\xC0 venda"
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              className: "info",
              children: [(0, _jsxRuntime.jsxs)("button", {
                className: "name",
                onClick: () => open(p),
                disabled: !!busy,
                children: [(0, _jsxRuntime.jsxs)("small", {
                  children: [p.codigo, p.status !== 'Em cultivo' ? ' · ' + p.status : '']
                }), (0, _jsxRuntime.jsx)("b", {
                  children: p.nome
                }), p.aVenda && (0, _jsxRuntime.jsx)("span", {
                  className: "sale",
                  children: "\xC0 venda"
                })]
              }), (0, _jsxRuntime.jsx)("button", {
                className: "branch",
                disabled: !!busy,
                "aria-label": 'Genealogia de ' + p.nome,
                title: "Ver genealogia",
                onClick: () => go(p.id),
                children: (0, _jsxRuntime.jsx)(_lucideReact.Network, {})
              })]
            })]
          }, p.id))
        }), !visible.length && (0, _jsxRuntime.jsx)("div", {
          className: "empty",
          children: data.length ? (0, _jsxRuntime.jsx)("p", {
            children: "Nenhuma planta encontrada."
          }) : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsx)("h2", {
              children: "Cadastre sua primeira planta"
            }), (0, _jsxRuntime.jsx)("p", {
              children: "Comece pelas plantas que deram origem ao cruzamento."
            }), (0, _jsxRuntime.jsxs)("button", {
              disabled: !!busy,
              onClick: () => {
                setDemo(true);
                setFocus('0');
                reset();
              },
              children: [(0, _jsxRuntime.jsx)(_lucideReact.BookOpen, {}), "Ver exemplos"]
            })]
          })
        })]
      }) : active ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [(0, _jsxRuntime.jsx)("select", {
          "aria-label": "Planta da \xE1rvore",
          value: active.id,
          disabled: !!busy,
          onChange: e => go(e.target.value),
          children: [...data].sort(_catalog.byCode).map(p => (0, _jsxRuntime.jsx)("option", {
            value: p.id,
            children: labelOf(p)
          }, p.id))
        }), trail.some(id => map.has(id)) && (0, _jsxRuntime.jsx)("button", {
          className: "back",
          onClick: back,
          children: "\u2190 Voltar \xE0 planta anterior"
        }), (0, _jsxRuntime.jsxs)("div", {
          className: "family",
          children: [ancestors(active), (0, _jsxRuntime.jsx)("div", {
            className: "parents",
            children: active.clone ? node(map.get(active.clone), 'Planta de origem') : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
              children: [node(map.get(active.mae), 'Planta mãe'), node(map.get(active.pai), 'Doadora de pólen')]
            })
          }), (0, _jsxRuntime.jsx)("div", {
            className: "stem"
          }), node(active, 'Planta selecionada'), (0, _catalog.cross)(active, map) && (0, _jsxRuntime.jsx)("p", {
            className: "formula",
            children: (0, _catalog.cross)(active, map)
          }), !!kids.length && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsx)("h2", {
              children: "Descendentes e divis\xF5es"
            }), (0, _jsxRuntime.jsx)("div", {
              className: "chips",
              children: kids.map(r => (0, _jsxRuntime.jsx)("div", {
                children: node(r, r.clone ? 'Divisão' : 'Descendente')
              }, r.id))
            })]
          })]
        })]
      }) : (0, _jsxRuntime.jsx)("p", {
        children: "Cadastre uma planta para visualizar sua genealogia."
      })]
    }), (0, _jsxRuntime.jsxs)("dialog", {
      ...backdrop,
      ref: dlg,
      "aria-labelledby": "dialog-title",
      onCancel: e => {
        e.preventDefault();
        close();
      },
      children: [(0, _jsxRuntime.jsx)("button", {
        className: "close",
        "aria-label": "Fechar",
        disabled: !!busy,
        onClick: close,
        children: (0, _jsxRuntime.jsx)(_lucideReact.X, {})
      }), owner && modal === 'profile' && (0, _jsxRuntime.jsxs)("form", {
        onSubmit: e => {
          e.preventDefault();
          personalize();
        },
        children: [(0, _jsxRuntime.jsx)("h2", {
          id: "dialog-title",
          children: "Personalizar cole\xE7\xE3o"
        }), profileField('nome', 'Nome da coleção', 'Minha coleção'), (0, _jsxRuntime.jsxs)("div", {
          children: [(0, _jsxRuntime.jsx)("h3", {
            children: "Contatos opcionais"
          }), (0, _jsxRuntime.jsx)("small", {
            children: "Deixe em branco para ocultar. Ao compartilhar, esses contatos ficam vis\xEDveis para quem tiver o link."
          })]
        }), profileField('instagram', 'Instagram', '@usuario ou link do perfil'), profileField('tiktok', 'TikTok', '@usuario ou link do perfil'), profileField('whatsapp', 'WhatsApp', '(67) 99999-1234 ou link wa.me'), (0, _jsxRuntime.jsx)("small", {
          children: "Para outro pa\xEDs, inclua + e o c\xF3digo do pa\xEDs."
        }), (0, _jsxRuntime.jsxs)("button", {
          className: "primary",
          disabled: !!busy,
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Check, {}), busy || 'Salvar perfil']
        }), feedback]
      }), owner && modal === 'share' && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [(0, _jsxRuntime.jsx)("h2", {
          id: "dialog-title",
          children: listing ? 'Link público' : 'Compartilhar coleção'
        }), (0, _jsxRuntime.jsxs)("div", {
          className: "share-info",
          children: [(0, _jsxRuntime.jsx)("b", {
            children: (0, _catalog.title)(profile)
          }), (0, _jsxRuntime.jsx)("p", {
            children: "Quem tiver o link poder\xE1 ver a cole\xE7\xE3o sem login, em modo somente leitura."
          }), (0, _jsxRuntime.jsx)("p", {
            children: "Inclui todas as plantas, at\xE9 as arquivadas, fotos reduzidas com datas, genealogia, situa\xE7\xE3o, disponibilidade e contatos preenchidos."
          }), (0, _jsxRuntime.jsx)("p", {
            children: "A p\xE1gina n\xE3o exibe seu e-mail de login, a origem, a data de aquisi\xE7\xE3o nem as observa\xE7\xF5es. O Google pode identificar o propriet\xE1rio na planilha compartilhada."
          })]
        }), listing ? (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [!listing.stale && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsxs)("label", {
              children: ["Link do cat\xE1logo", (0, _jsxRuntime.jsx)("input", {
                id: "share-link",
                readOnly: true,
                value: (0, _sharing.publicLink)(listing),
                onFocus: e => e.target.select()
              })]
            }), (0, _jsxRuntime.jsxs)("div", {
              className: "chips",
              children: [(0, _jsxRuntime.jsx)("button", {
                className: "primary",
                disabled: !!busy,
                onClick: () => copyLink(listing),
                children: copied ? 'Link copiado!' : 'Copiar link'
              }), (0, _jsxRuntime.jsx)("a", {
                className: "outline",
                href: (0, _sharing.publicLink)(listing),
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Ver cat\xE1logo \u2197"
              })]
            })]
          }), (0, _jsxRuntime.jsx)("p", {
            role: "status",
            children: publishing ? 'Atualizando o catálogo público…' : listing.stale ? 'O link pode estar desatualizado. Confira a sincronização no topo da coleção.' : 'As alterações salvas atualizam este mesmo link.'
          }), (0, _jsxRuntime.jsx)("div", {
            className: "chips",
            children: (0, _jsxRuntime.jsx)("button", {
              className: "danger",
              disabled: !!busy || !!shareError,
              onClick: () => {
                if (confirm('Desativar o acesso de todos pelo link? Uma nova publicação terá outro endereço.')) share(true);
              },
              children: "Desativar link"
            })
          })]
        }) : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [(0, _jsxRuntime.jsx)("p", {
            children: "Ao publicar, o CarniDex cria uma c\xF3pia separada no seu Drive e a atualiza quando voc\xEA salva altera\xE7\xF5es. Voc\xEA pode desativar o link quando quiser. Visitantes podem guardar c\xF3pias do que veem."
          }), rows.length ? (0, _jsxRuntime.jsx)("button", {
            className: "primary",
            disabled: locked || !!profileError || !!shareError,
            onClick: () => share(),
            children: "Publicar e gerar link"
          }) : (0, _jsxRuntime.jsx)("p", {
            children: "Cadastre a primeira planta para gerar um link."
          })]
        }), busy && (0, _jsxRuntime.jsx)("p", {
          role: "status",
          children: "Verificando o acesso do cat\xE1logo\u2026"
        }), feedback]
      }), modal === 'backup' && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [(0, _jsxRuntime.jsx)("h2", {
          id: "dialog-title",
          children: "Backup da cole\xE7\xE3o"
        }), (0, _jsxRuntime.jsx)("p", {
          children: "Baixe as fichas, os v\xEDnculos e as fotos da sua cole\xE7\xE3o em um arquivo JSON. Guarde-o em um lugar seguro."
        }), rows.length ? (0, _jsxRuntime.jsxs)("button", {
          className: "primary",
          disabled: !!busy,
          onClick: backup,
          children: [(0, _jsxRuntime.jsx)(_lucideReact.Download, {}), "Baixar backup"]
        }) : (0, _jsxRuntime.jsx)("small", {
          children: "Voc\xEA ainda n\xE3o cadastrou nenhuma planta."
        }), (0, _jsxRuntime.jsx)("h3", {
          children: "Restaurar backup"
        }), (0, _jsxRuntime.jsx)("p", {
          children: "Escolha um arquivo do CarniDex para conferir o conte\xFAdo. S\xF3 ser\xE3o adicionadas as plantas que faltam. Fichas existentes ser\xE3o mantidas."
        }), (0, _jsxRuntime.jsxs)("label", {
          className: "upload",
          children: [(0, _jsxRuntime.jsx)(_lucideReact.BookOpen, {}), "Escolher arquivo JSON", (0, _jsxRuntime.jsx)("input", {
            type: "file",
            accept: ".json,application/json",
            disabled: locked,
            onChange: e => {
              var _e$target$files;
              const file = (_e$target$files = e.target.files) === null || _e$target$files === void 0 ? void 0 : _e$target$files[0];
              e.target.value = '';
              inspect(file);
            }
          })]
        }), preview && (0, _jsxRuntime.jsxs)("div", {
          className: "preview",
          children: [(0, _jsxRuntime.jsxs)("p", {
            children: [count(preview.added.length, 'planta'), " para adicionar \xB7 ", count(preview.photos, 'foto'), " \xB7 ", preview.skipped, " j\xE1 na cole\xE7\xE3o"]
          }), (0, _jsxRuntime.jsxs)("small", {
            children: ["Destino no Drive de ", account]
          }), !!preview.added.length && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [(0, _jsxRuntime.jsx)("ul", {
              children: preview.added.map(p => (0, _jsxRuntime.jsx)("li", {
                children: labelOf(p)
              }, p.id))
            }), (0, _jsxRuntime.jsxs)("button", {
              className: "primary",
              disabled: locked,
              onClick: restore,
              children: ["Restaurar ", count(preview.added.length, 'planta')]
            })]
          })]
        }), busy && (0, _jsxRuntime.jsx)("p", {
          role: "status",
          children: busy
        }), feedback]
      }), modal === 'view' && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
        children: [(0, _jsxRuntime.jsxs)("small", {
          className: "eyebrow",
          children: [draft.codigo, " \xB7 ", draft.tipo, " \xB7 ", demo ? 'Exemplo ilustrativo' : draft.status]
        }), (0, _jsxRuntime.jsx)("h2", {
          id: "dialog-title",
          children: draft.nome
        }), draft.aVenda && (0, _jsxRuntime.jsxs)("div", {
          className: "offer",
          children: [(0, _jsxRuntime.jsx)("span", {
            className: "sale",
            children: "\xC0 venda"
          }), owner && profile.whatsapp && (0, _jsxRuntime.jsxs)("a", {
            target: "_blank",
            rel: "noopener noreferrer",
            href: 'https://wa.me/' + profile.whatsapp.slice(1) + '?text=' + encodeURIComponent('Olá! Tenho interesse em ' + draft.nome + ' (' + draft.codigo + '). Ainda está à venda?'),
            children: [(0, _jsxRuntime.jsx)(_Contacts.SocialIcon, {
              name: "WhatsApp"
            }), "Consultar pelo WhatsApp \u2197"]
          })]
        }), draft.fotos[idx] && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [(0, _jsxRuntime.jsx)(Picture, {
            revision: revision,
            photo: draft.fotos[idx],
            name: draft.nome,
            kind: "hero"
          }), (0, _jsxRuntime.jsxs)("div", {
            className: "photometa",
            children: [(0, _jsxRuntime.jsx)("small", {
              children: date(draft.fotos[idx].date)
            }), (0, _jsxRuntime.jsxs)("small", {
              children: [idx + 1, " de ", draft.fotos.length]
            })]
          }), draft.fotos.length > 1 && (0, _jsxRuntime.jsx)("div", {
            className: "chips thumbs",
            children: draft.fotos.map((f, i) => (0, _jsxRuntime.jsx)("button", {
              "aria-label": 'Mostrar foto ' + (i + 1),
              "aria-pressed": idx === i,
              onClick: () => index(i),
              children: (0, _jsxRuntime.jsx)(Picture, {
                revision: revision,
                photo: f,
                name: 'Foto ' + (i + 1),
                kind: "thumb"
              })
            }, i))
          })]
        }), (draft.origem || draft.data || draft.tipoData) && (0, _jsxRuntime.jsx)("p", {
          children: [draft.origem, [draft.tipoData, date(draft.data)].filter(Boolean).join(' em ')].filter(Boolean).join(' · ')
        }), draft.notas && (0, _jsxRuntime.jsx)("p", {
          className: "notes",
          children: draft.notas
        }), (0, _jsxRuntime.jsxs)("div", {
          className: "chips",
          children: [(0, _jsxRuntime.jsxs)("button", {
            className: "primary",
            onClick: () => go(draft.id),
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Network, {}), "Ver genealogia"]
          }), !demo && (0, _jsxRuntime.jsxs)("button", {
            className: "outline",
            disabled: locked,
            onClick: () => edit(draft),
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Pencil, {}), "Editar"]
          })]
        }), (0, _catalog.cross)(draft, map) && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
          children: [(0, _jsxRuntime.jsx)("p", {
            className: "formula",
            children: (0, _catalog.cross)(draft, map)
          }), (0, _jsxRuntime.jsx)("div", {
            className: "parents",
            children: draft.clone ? node(map.get(draft.clone), 'Origem') : (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
              children: [node(map.get(draft.mae), 'Planta mãe'), node(map.get(draft.pai), 'Doadora de pólen')]
            })
          })]
        })]
      }), modal === 'edit' && (0, _jsxRuntime.jsxs)("form", {
        onSubmit: e => {
          e.preventDefault();
          save();
        },
        children: [(0, _jsxRuntime.jsx)("h2", {
          id: "dialog-title",
          children: isNew ? 'Nova planta' : 'Editar planta'
        }), (0, _jsxRuntime.jsxs)("fieldset", {
          disabled: !!busy,
          children: [field('nome', 'Nome científico ou identificação'), (0, _jsxRuntime.jsxs)("div", {
            className: "pair",
            children: [field('codigo', 'Código'), field('tipo', 'Tipo', _catalog.types)]
          }), (0, _jsxRuntime.jsxs)("label", {
            className: "upload",
            children: [(0, _jsxRuntime.jsx)(_lucideReact.Camera, {}), "Adicionar fotos", (0, _jsxRuntime.jsx)("input", {
              type: "file",
              accept: "image/*",
              multiple: true,
              onChange: e => {
                const files = Array.from(e.target.files || []);
                e.target.value = '';
                attach(files);
              }
            })]
          }), draft.fotos.map((f, i) => (0, _jsxRuntime.jsxs)("div", {
            className: "photoedit",
            children: [(0, _jsxRuntime.jsx)(Picture, {
              revision: revision,
              photo: f,
              name: 'Foto ' + (i + 1),
              kind: "thumb"
            }), (0, _jsxRuntime.jsx)("input", {
              "aria-label": 'Data da foto ' + (i + 1),
              type: "date",
              value: f.date,
              onChange: e => change({
                fotos: draft.fotos.map((x, j) => i === j ? {
                  ...x,
                  date: e.target.value
                } : x)
              })
            }), (0, _jsxRuntime.jsx)("button", {
              type: "button",
              title: "Usar como capa",
              "aria-label": 'Usar foto ' + (i + 1) + ' como capa',
              "aria-pressed": !i,
              onClick: () => change({
                fotos: [f, ...draft.fotos.filter(x => x !== f)]
              }),
              children: (0, _jsxRuntime.jsx)(_lucideReact.Star, {
                fill: !i ? 'currentColor' : 'none'
              })
            }), (0, _jsxRuntime.jsx)("button", {
              type: "button",
              "aria-label": 'Remover foto ' + (i + 1),
              onClick: () => change({
                fotos: draft.fotos.filter(x => x !== f)
              }),
              children: (0, _jsxRuntime.jsx)(_lucideReact.X, {})
            })]
          }, i)), !!draft.fotos.length && (0, _jsxRuntime.jsx)("small", {
            children: "A estrela indica a capa. Remover uma foto da ficha mant\xE9m o arquivo no Drive."
          }), (0, _jsxRuntime.jsxs)("label", {
            className: "availability",
            children: [(0, _jsxRuntime.jsx)("input", {
              type: "checkbox",
              checked: draft.aVenda,
              onChange: e => change({
                aVenda: e.target.checked
              })
            }), (0, _jsxRuntime.jsxs)("span", {
              children: ["\xC0 venda", (0, _jsxRuntime.jsx)("small", {
                children: "Destaca esta planta no cat\xE1logo e no filtro de vendas."
              })]
            })]
          }), field('status', 'Situação', _catalog.statuses), (0, _jsxRuntime.jsx)("h3", {
            children: "Genealogia"
          }), (0, _jsxRuntime.jsx)("small", {
            children: "Cadastre os pais primeiro. Use \u201CS\xF3 refer\xEAncia\u201D para plantas de outros cultivadores."
          }), parent('clone', 'Divisão de rizoma de'), !draft.clone && (0, _jsxRuntime.jsxs)(_jsxRuntime.Fragment, {
            children: [parent('mae', 'Planta mãe (sementes)'), parent('pai', 'Doadora de pólen')]
          }), (0, _catalog.cross)(draft, map) && (0, _jsxRuntime.jsx)("p", {
            className: "formula",
            children: (0, _catalog.cross)(draft, map)
          }), field('origem', 'Origem ou cultivador'), (0, _jsxRuntime.jsxs)("div", {
            className: "pair plant-date",
            children: [(0, _jsxRuntime.jsxs)("label", {
              children: ["Tipo de data", (0, _jsxRuntime.jsxs)("select", {
                value: draft.tipoData,
                onChange: e => change({
                  tipoData: e.target.value
                }),
                children: [(0, _jsxRuntime.jsx)("option", {
                  value: "",
                  children: "N\xE3o informado"
                }), _catalog.dateTypes.map(t => (0, _jsxRuntime.jsx)("option", {
                  value: t,
                  children: t
                }, t))]
              })]
            }), field('data', 'Data')]
          }), (0, _jsxRuntime.jsxs)("label", {
            children: ["Observa\xE7\xF5es", (0, _jsxRuntime.jsx)("textarea", {
              maxLength: 3000,
              rows: 3,
              value: draft.notas,
              onChange: e => change({
                notas: e.target.value
              })
            })]
          })]
        }), (0, _jsxRuntime.jsxs)("div", {
          className: "formfoot",
          children: [feedback, conflict ? (0, _jsxRuntime.jsxs)("div", {
            className: "feedback",
            role: "alert",
            children: [(0, _jsxRuntime.jsx)("span", {
              children: "Voc\xEA pode guardar o rascunho com outro c\xF3digo ou usar a ficha do Drive."
            }), (0, _jsxRuntime.jsx)("button", {
              type: "button",
              className: "primary",
              onClick: () => {
                change({
                  id: crypto.randomUUID(),
                  codigo: (0, _catalog.nextCode)(rows)
                });
                basePlant.current = undefined;
                block(false);
                clear();
              },
              children: "Manter como nova planta"
            }), (0, _jsxRuntime.jsx)("button", {
              type: "button",
              className: "outline",
              onClick: () => {
                if (!confirm('Descartar o rascunho local?')) return;
                const current = rows.find(x => x.id === draft.id);
                if (current) edit(current);else modalTo('');
              },
              children: "Usar vers\xE3o do Drive"
            })]
          }) : (0, _jsxRuntime.jsxs)("div", {
            className: "actions",
            children: [(0, _jsxRuntime.jsxs)("button", {
              disabled: locked,
              className: "primary",
              type: "submit",
              children: [(0, _jsxRuntime.jsx)(_lucideReact.Check, {}), busy || 'Salvar planta']
            }), !isNew && (0, _jsxRuntime.jsxs)("button", {
              type: "button",
              disabled: locked,
              onClick: () => save(true),
              children: [(0, _jsxRuntime.jsx)(_lucideReact.Trash2, {}), "Excluir"]
            })]
          })]
        })]
      })]
    })]
  });
}
(0, _client.createRoot)(document.getElementById('root')).render((0, _jsxRuntime.jsx)(Home, {}));

})(modules["./main"],resolve);
})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/book-open.mjs:
lucide-react/dist/esm/icons/camera.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/download.mjs:
lucide-react/dist/esm/icons/flower-2.mjs:
lucide-react/dist/esm/icons/layout-grid.mjs:
lucide-react/dist/esm/icons/leaf.mjs:
lucide-react/dist/esm/icons/network.mjs:
lucide-react/dist/esm/icons/pencil.mjs:
lucide-react/dist/esm/icons/plus.mjs:
lucide-react/dist/esm/icons/rows-3.mjs:
lucide-react/dist/esm/icons/search.mjs:
lucide-react/dist/esm/icons/sliders-horizontal.mjs:
lucide-react/dist/esm/icons/star.mjs:
lucide-react/dist/esm/icons/trash-2.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.31.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
