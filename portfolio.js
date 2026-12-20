(()=>{var MT=Object.create;var my=Object.defineProperty;var bT=Object.getOwnPropertyDescriptor;var ET=Object.getOwnPropertyNames;var TT=Object.getPrototypeOf,AT=Object.prototype.hasOwnProperty;var ts=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var wT=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ET(t))!AT.call(e,r)&&r!==n&&my(e,r,{get:()=>t[r],enumerable:!(i=bT(t,r))||i.enumerable});return e};var xu=(e,t,n)=>(n=e!=null?MT(TT(e)):{},wT(t||!e||!e.__esModule?my(n,"default",{value:e,enumerable:!0}):n,e));var Cy=ts(Bt=>{"use strict";var Sp=Symbol.for("react.transitional.element"),CT=Symbol.for("react.portal"),RT=Symbol.for("react.fragment"),NT=Symbol.for("react.strict_mode"),DT=Symbol.for("react.profiler"),OT=Symbol.for("react.consumer"),LT=Symbol.for("react.context"),IT=Symbol.for("react.forward_ref"),UT=Symbol.for("react.suspense"),PT=Symbol.for("react.memo"),xy=Symbol.for("react.lazy"),BT=Symbol.for("react.activity"),zT=Symbol.for("react.view_transition"),gy=Symbol.iterator;function FT(e){return e===null||typeof e!="object"?null:(e=gy&&e[gy]||e["@@iterator"],typeof e=="function"?e:null)}var Sy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},My=Object.assign,by={};function ka(e,t,n){this.props=e,this.context=t,this.refs=by,this.updater=n||Sy}ka.prototype.isReactComponent={};ka.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ka.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ey(){}Ey.prototype=ka.prototype;function Mp(e,t,n){this.props=e,this.context=t,this.refs=by,this.updater=n||Sy}var bp=Mp.prototype=new Ey;bp.constructor=Mp;My(bp,ka.prototype);bp.isPureReactComponent=!0;var _y=Array.isArray;function xp(){}var be={H:null,A:null,T:null,S:null},Ty=Object.prototype.hasOwnProperty;function Ep(e,t,n){var i=n.ref;return{$$typeof:Sp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function VT(e,t){return Ep(e.type,t,e.props)}function Tp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Sp}function HT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var yy=/\/+/g;function vp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?HT(""+e.key):t.toString(36)}function GT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(xp,xp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ga(e,t,n,i,r){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(s){case"bigint":case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case Sp:case CT:a=!0;break;case xy:return a=e._init,Ga(a(e._payload),t,n,i,r)}}if(a)return r=r(e),a=i===""?"."+vp(e,0):i,_y(r)?(n="",a!=null&&(n=a.replace(yy,"$&/")+"/"),Ga(r,t,n,"",function(c){return c})):r!=null&&(Tp(r)&&(r=VT(r,n+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(yy,"$&/")+"/")+a)),t.push(r)),1;a=0;var o=i===""?".":i+":";if(_y(e))for(var l=0;l<e.length;l++)i=e[l],s=o+vp(i,l),a+=Ga(i,t,n,s,r);else if(l=FT(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,s=o+vp(i,l++),a+=Ga(i,t,n,s,r);else if(s==="object"){if(typeof e.then=="function")return Ga(GT(e),t,n,i,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return a}function Su(e,t,n){if(e==null)return e;var i=[],r=0;return Ga(e,i,"","",function(s){return t.call(n,s,r++)}),i}function kT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var vy=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ay(e){var t=be.T,n={};n.types=t!==null?t.types:null,be.T=n;try{var i=e(),r=be.S;r!==null&&r(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(xp,vy)}catch(s){vy(s)}finally{t!==null&&n.types!==null&&(t.types=n.types),be.T=t}}function wy(e){var t=be.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Ay(wy.bind(null,e))}var XT={map:Su,forEach:function(e,t,n){Su(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Su(e,function(){t++}),t},toArray:function(e){return Su(e,function(t){return t})||[]},only:function(e){if(!Tp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Bt.Activity=BT;Bt.Children=XT;Bt.Component=ka;Bt.Fragment=RT;Bt.Profiler=DT;Bt.PureComponent=Mp;Bt.StrictMode=NT;Bt.Suspense=UT;Bt.ViewTransition=zT;Bt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=be;Bt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return be.H.useMemoCache(e)}};Bt.addTransitionType=wy;Bt.cache=function(e){return function(){return e.apply(null,arguments)}};Bt.cacheSignal=function(){return null};Bt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=My({},e.props),r=e.key;if(t!=null)for(s in t.key!==void 0&&(r=""+t.key),t)!Ty.call(t,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&t.ref===void 0||(i[s]=t[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var a=Array(s),o=0;o<s;o++)a[o]=arguments[o+2];i.children=a}return Ep(e.type,r,i)};Bt.createContext=function(e){return e={$$typeof:LT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:OT,_context:e},e};Bt.createElement=function(e,t,n){var i,r={},s=null;if(t!=null)for(i in t.key!==void 0&&(s=""+t.key),t)Ty.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=t[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),l=0;l<a;l++)o[l]=arguments[l+2];r.children=o}if(e&&e.defaultProps)for(i in a=e.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return Ep(e,s,r)};Bt.createRef=function(){return{current:null}};Bt.forwardRef=function(e){return{$$typeof:IT,render:e}};Bt.isValidElement=Tp;Bt.lazy=function(e){return{$$typeof:xy,_payload:{_status:-1,_result:e},_init:kT}};Bt.memo=function(e,t){return{$$typeof:PT,type:e,compare:t===void 0?null:t}};Bt.startTransition=Ay;Bt.unstable_useCacheRefresh=function(){return be.H.useCacheRefresh()};Bt.use=function(e){return be.H.use(e)};Bt.useActionState=function(e,t,n){return be.H.useActionState(e,t,n)};Bt.useCallback=function(e,t){return be.H.useCallback(e,t)};Bt.useContext=function(e){return be.H.useContext(e)};Bt.useDebugValue=function(){};Bt.useDeferredValue=function(e,t){return be.H.useDeferredValue(e,t)};Bt.useEffect=function(e,t){return be.H.useEffect(e,t)};Bt.useEffectEvent=function(e){return be.H.useEffectEvent(e)};Bt.useId=function(){return be.H.useId()};Bt.useImperativeHandle=function(e,t,n){return be.H.useImperativeHandle(e,t,n)};Bt.useInsertionEffect=function(e,t){return be.H.useInsertionEffect(e,t)};Bt.useLayoutEffect=function(e,t){return be.H.useLayoutEffect(e,t)};Bt.useMemo=function(e,t){return be.H.useMemo(e,t)};Bt.useOptimistic=function(e,t){return be.H.useOptimistic(e,t)};Bt.useReducer=function(e,t,n){return be.H.useReducer(e,t,n)};Bt.useRef=function(e){return be.H.useRef(e)};Bt.useState=function(e){return be.H.useState(e)};Bt.useSyncExternalStore=function(e,t,n){return be.H.useSyncExternalStore(e,t,n)};Bt.useTransition=function(){return be.H.useTransition()};Bt.version="19.3.1"});var Xa=ts((qL,Ry)=>{"use strict";Ry.exports=Cy()});var Fy=ts(Oe=>{"use strict";function Np(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,r=e[i];if(0<bu(r,t))e[i]=t,e[n]=r,n=i;else break t}}function ji(e){return e.length===0?null:e[0]}function Tu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,r=e.length,s=r>>>1;i<s;){var a=2*(i+1)-1,o=e[a],l=a+1,c=e[l];if(0>bu(o,n))l<r&&0>bu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[a]=n,i=a);else if(l<r&&0>bu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function bu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Oe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ny=performance,Oe.unstable_now=function(){return Ny.now()}):(wp=Date,Dy=wp.now(),Oe.unstable_now=function(){return wp.now()-Dy});var Ny,wp,Dy,Er=[],es=[],WT=1,yi=null,Mn=3,Dp=!1,El=!1,Tl=!1,Op=!1,Iy=typeof setTimeout=="function"?setTimeout:null,Uy=typeof clearTimeout=="function"?clearTimeout:null,Oy=typeof setImmediate<"u"?setImmediate:null;function Eu(e){for(var t=ji(es);t!==null;){if(t.callback===null)Tu(es);else if(t.startTime<=e)Tu(es),t.sortIndex=t.expirationTime,Np(Er,t);else break;t=ji(es)}}function Lp(e){if(Tl=!1,Eu(e),!El)if(ji(Er)!==null)El=!0,qa||(qa=!0,Wa());else{var t=ji(es);t!==null&&Ip(Lp,t.startTime-e)}}var qa=!1,Al=-1,Py=5,By=-1;function zy(){return Op?!0:!(Oe.unstable_now()-By<Py)}function Cp(){if(Op=!1,qa){var e=Oe.unstable_now();By=e;var t=!0;try{t:{El=!1,Tl&&(Tl=!1,Uy(Al),Al=-1),Dp=!0;var n=Mn;try{e:{for(Eu(e),yi=ji(Er);yi!==null&&!(yi.expirationTime>e&&zy());){var i=yi.callback;if(typeof i=="function"){yi.callback=null,Mn=yi.priorityLevel;var r=i(yi.expirationTime<=e);if(e=Oe.unstable_now(),typeof r=="function"){yi.callback=r,Eu(e),t=!0;break e}yi===ji(Er)&&Tu(Er),Eu(e)}else Tu(Er);yi=ji(Er)}if(yi!==null)t=!0;else{var s=ji(es);s!==null&&Ip(Lp,s.startTime-e),t=!1}}break t}finally{yi=null,Mn=n,Dp=!1}t=void 0}}finally{t?Wa():qa=!1}}}var Wa;typeof Oy=="function"?Wa=function(){Oy(Cp)}:typeof MessageChannel<"u"?(Rp=new MessageChannel,Ly=Rp.port2,Rp.port1.onmessage=Cp,Wa=function(){Ly.postMessage(null)}):Wa=function(){Iy(Cp,0)};var Rp,Ly;function Ip(e,t){Al=Iy(function(){e(Oe.unstable_now())},t)}Oe.unstable_IdlePriority=5;Oe.unstable_ImmediatePriority=1;Oe.unstable_LowPriority=4;Oe.unstable_NormalPriority=3;Oe.unstable_Profiling=null;Oe.unstable_UserBlockingPriority=2;Oe.unstable_cancelCallback=function(e){e.callback=null};Oe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Py=0<e?Math.floor(1e3/e):5};Oe.unstable_getCurrentPriorityLevel=function(){return Mn};Oe.unstable_next=function(e){switch(Mn){case 1:case 2:case 3:var t=3;break;default:t=Mn}var n=Mn;Mn=t;try{return e()}finally{Mn=n}};Oe.unstable_requestPaint=function(){Op=!0};Oe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Mn;Mn=e;try{return t()}finally{Mn=n}};Oe.unstable_scheduleCallback=function(e,t,n){var i=Oe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,e={id:WT++,callback:t,priorityLevel:e,startTime:n,expirationTime:r,sortIndex:-1},n>i?(e.sortIndex=n,Np(es,e),ji(Er)===null&&e===ji(es)&&(Tl?(Uy(Al),Al=-1):Tl=!0,Ip(Lp,n-i))):(e.sortIndex=r,Np(Er,e),El||Dp||(El=!0,qa||(qa=!0,Wa()))),e};Oe.unstable_shouldYield=zy;Oe.unstable_wrapCallback=function(e){var t=Mn;return function(){var n=Mn;Mn=t;try{return e.apply(this,arguments)}finally{Mn=n}}}});var Hy=ts((KL,Vy)=>{"use strict";Vy.exports=Fy()});var Xy=ts(bn=>{"use strict";var qT=Xa();function ky(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ns(){}var Dn={d:{f:ns,r:function(){throw Error(ky(522))},D:ns,C:ns,L:ns,m:ns,X:ns,S:ns,M:ns},p:0,findDOMNode:null},YT=Symbol.for("react.portal"),ZT=Symbol.for("react.recoverable"),Gy=Symbol.for("react.optimistic_key");function KT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:YT,key:i==null?null:i===Gy?Gy:""+i,children:e,containerInfo:t,implementation:n}}var wl=qT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Au(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Dn;bn.browser=function(e){return{$$typeof:ZT,_reason:e}};bn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(ky(299));return KT(e,t,null,n)};bn.flushSync=function(e){var t=wl.T,n=Dn.p;try{if(wl.T=null,Dn.p=2,e)return e()}finally{wl.T=t,Dn.p=n,Dn.d.f()}};bn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Dn.d.C(e,t))};bn.prefetchDNS=function(e){typeof e=="string"&&Dn.d.D(e)};bn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Au(n,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,s=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Dn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:s}):n==="script"&&Dn.d.X(e,{crossOrigin:i,integrity:r,fetchPriority:s,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};bn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Au(t.as,t.crossOrigin);Dn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Dn.d.M(e)};bn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Au(n,t.crossOrigin);Dn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};bn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Au(t.as,t.crossOrigin);Dn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Dn.d.m(e)};bn.requestFormReset=function(e){Dn.d.r(e)};bn.unstable_batchedUpdates=function(e,t){return e(t)};bn.useFormState=function(e,t,n){return wl.H.useFormState(e,t,n)};bn.useFormStatus=function(){return wl.H.useHostTransitionStatus()};bn.version="19.3.1"});var Yy=ts((jL,qy)=>{"use strict";function Wy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wy)}catch(e){console.error(e)}}Wy(),qy.exports=Xy()});var Lb=ts(lh=>{"use strict";var Qe=Hy(),Ox=Xa(),JT=Yy();function tt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function pc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Ix(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ux(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zy(e){if(pc(e)!==e)throw Error(tt(188))}function jT(e){var t=e.alternate;if(!t){if(t=pc(e),t===null)throw Error(tt(188));return t!==e?null:e}for(var n=e,i=t;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Zy(r),e;if(s===i)return Zy(r),t;s=s.sibling}throw Error(tt(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(tt(189))}}if(n.alternate!==i)throw Error(tt(190))}if(n.tag!==3)throw Error(tt(188));return n.stateNode.current===n?e:t}function Px(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Px(e),t!==null)return t;e=e.sibling}return null}function Yn(e,t,n,i,r,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,r,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Yn(e.child,t,n,i,r,s))return!0;e=e.sibling}return!1}function va(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ky(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Bx(e){var t=[null,null],n=va(e);return n===null||zx(t,e,n.child,{foundSelf:!1}),t}function zx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&zx(e,t,n.child,i))return!0;n=n.sibling}return!1}function je(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(tt(559))}}var $a=null,hm=null;function QT(e,t,n){return e===n?!0:e===t?($a=e,!0):!1}function $T(e,t,n){return e===n?(hm=e,!1):e===t?(hm!==null&&($a=e),!0):!1}function Jy(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function dm(e,t,n){for(var i=0,r=e;r;r=n(r))i++;r=0;for(var s=t;s;s=n(s))r++;for(;0<i-r;)e=n(e),i--;for(;0<r-i;)t=n(t),r--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Se=Object.assign,tA=Symbol.for("react.element"),wu=Symbol.for("react.transitional.element"),Il=Symbol.for("react.portal"),to=Symbol.for("react.fragment"),Fx=Symbol.for("react.strict_mode"),pm=Symbol.for("react.profiler"),Vx=Symbol.for("react.consumer"),ir=Symbol.for("react.context"),bg=Symbol.for("react.forward_ref"),mm=Symbol.for("react.suspense"),gm=Symbol.for("react.suspense_list"),Eg=Symbol.for("react.memo"),as=Symbol.for("react.lazy"),_m=Symbol.for("react.activity"),eA=Symbol.for("react.legacy_hidden"),nA=Symbol.for("react.memo_cache_sentinel"),ym=Symbol.for("react.view_transition"),iA=Symbol.for("react.recoverable"),jy=Symbol.iterator;function Cl(e){return e===null||typeof e!="object"?null:(e=jy&&e[jy]||e["@@iterator"],typeof e=="function"?e:null)}var rA=Symbol.for("react.client.reference");function vm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===rA?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case to:return"Fragment";case pm:return"Profiler";case Fx:return"StrictMode";case mm:return"Suspense";case gm:return"SuspenseList";case _m:return"Activity";case ym:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Il:return"Portal";case ir:return e.displayName||"Context";case Vx:return(e._context.displayName||"Context")+".Consumer";case bg:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Eg:return t=e.displayName||null,t!==null?t:vm(e.type)||"Memo";case as:t=e._payload,e=e._init;try{return vm(e(t))}catch{}}return null}var Ul=Array.isArray,Lt=Ox.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue=JT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,aa={pending:!1,data:null,method:null,action:null},xm=[],eo=-1;function ur(e){return{current:e}}function pn(e){0>eo||(e.current=xm[eo],xm[eo]=null,eo--)}function Ae(e,t){eo++,xm[eo]=e.current,e.current=t}var or=ur(null),Ql=ur(null),ms=ur(null),pf=ur(null);function mf(e,t){switch(Ae(ms,t),Ae(Ql,e),Ae(or,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?fx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=fx(t),e=lb(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}pn(or),Ae(or,e)}function Mo(){pn(or),pn(Ql),pn(ms)}function Sm(e){var t=e.memoizedState;t!==null&&(Oo._currentValue=t.memoizedState,Ae(pf,e)),t=or.current;var n=lb(t,e.type);t!==n&&(Ae(Ql,e),Ae(or,n))}function gf(e){Ql.current===e&&(pn(or),pn(Ql)),pf.current===e&&(pn(pf),Oo._currentValue=aa)}var Up,Qy;function rs(e){if(Up===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Up=t&&t[1]||"",Qy=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Up+e+Qy}var Pp=!1;function Bp(e,t){if(!e||Pp)return"";Pp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(_){var u=_}Reflect.construct(e,[],p)}else{try{p.call()}catch(_){u=_}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(_){u=_}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(_){if(_&&u&&typeof _.stack=="string")return[_.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),a=s[0],o=s[1];if(a&&o){var l=a.split(`
`),c=o.split(`
`);for(r=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(i===l.length||r===c.length)for(i=l.length-1,r=c.length-1;1<=i&&0<=r&&l[i]!==c[r];)r--;for(;1<=i&&0<=r;i--,r--)if(l[i]!==c[r]){if(i!==1||r!==1)do if(i--,r--,0>r||l[i]!==c[r]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=r);break}}}finally{Pp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?rs(n):""}function sA(e,t){switch(e.tag){case 26:case 27:case 5:return rs(e.type);case 16:return rs("Lazy");case 13:return e.child!==t&&t!==null?rs("Suspense Fallback"):rs("Suspense");case 19:return rs("SuspenseList");case 0:case 15:return Bp(e.type,!1);case 11:return Bp(e.type.render,!1);case 1:return Bp(e.type,!0);case 31:return rs("Activity");case 30:return rs("ViewTransition");default:return""}}function $y(e){try{var t="",n=null;do t+=sA(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Mm=Object.prototype.hasOwnProperty,Tg=Qe.unstable_scheduleCallback,zp=Qe.unstable_cancelCallback,aA=Qe.unstable_shouldYield,oA=Qe.unstable_requestPaint,ri=Qe.unstable_now,lA=Qe.unstable_getCurrentPriorityLevel,Hx=Qe.unstable_ImmediatePriority,Gx=Qe.unstable_UserBlockingPriority,_f=Qe.unstable_NormalPriority,cA=Qe.unstable_LowPriority,kx=Qe.unstable_IdlePriority,uA=Qe.log,fA=Qe.unstable_setDisableYieldValue,mc=null,si=null;function cs(e){if(typeof uA=="function"&&fA(e),si&&typeof si.setStrictMode=="function")try{si.setStrictMode(mc,e)}catch{}}var ai=Math.clz32?Math.clz32:pA,hA=Math.log,dA=Math.LN2;function pA(e){return e>>>=0,e===0?32:31-(hA(e)/dA|0)|0}var Cu=256,Ru=262144,Nu=4194304;function ea(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function kf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var r=0,s=e.suspendedLanes,a=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?r=ea(i):(a&=o,a!==0?r=ea(a):n||(n=o&~e,n!==0&&(r=ea(n))))):(o=i&~s,o!==0?r=ea(o):a!==0?r=ea(a):n||(n=i&~e,n!==0&&(r=ea(n)))),r===0?0:t!==0&&t!==r&&(t&s)===0&&(s=r&-r,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:r}function gc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Xx(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ai(n),r=1<<i;t|=e[i],n&=~r}return t}function mA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wx(){var e=Nu;return Nu<<=1,(Nu&62914560)===0&&(Nu=4194304),e}function Fp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _c(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function gA(e,t,n,i,r,s){var a=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=a&~n;0<n;){var f=31-ai(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&qx(e,i,0),s!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=s&~(a&~t))}function qx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ai(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Yx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ai(n),r=1<<i;r&t|e[i]&t&&(e[i]|=t),n&=~r}}function Zx(e,t){var n=t&-t;return n=(n&42)!==0?1:Ag(n),(n&(e.suspendedLanes|t))!==0?0:n}function Ag(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function wg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Kx(){var e=ue.p;return e!==0?e:(e=window.event,e===void 0?32:Nb(e.type))}function tv(e,t){var n=ue.p;try{return ue.p=e,t()}finally{ue.p=n}}var Br=Math.random().toString(36).slice(2),hn="__reactFiber$"+Br,Zn="__reactProps$"+Br,Uo="__reactContainer$"+Br,ev="__reactEvents$"+Br,_A="__reactListeners$"+Br,yA="__reactHandles$"+Br,nv="__reactResources$"+Br,yc="__reactMarker$"+Br,yf="__reactLoad$"+Br;function Xf(e){delete e[hn],delete e[Zn],delete e[_A],delete e[yA]}function ra(e){var t;if(t=e[hn])return t;for(var n=e.parentNode;n;){if(t=n[Uo]||n[hn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=vx(e);e!==null;){if(n=e[hn])return n;e=vx(e)}return t}e=n,n=e.parentNode}return null}function Po(e){if(e=e[hn]||e[Uo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Pl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(tt(33))}function fo(e){var t=e[nv];return t||(t=e[nv]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function sn(e){e[yc]=!0}function Jx(e){e[yf]=void 0}var jx=new Set,Qx={};function xa(e,t){bo(e,t),bo(e+"Capture",t)}function bo(e,t){for(Qx[e]=t,e=0;e<t.length;e++)jx.add(t[e])}var vA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),iv={},rv={};function xA(e){return Mm.call(rv,e)?!0:Mm.call(iv,e)?!1:vA.test(e)?rv[e]=!0:(iv[e]=!0,!1)}var re=!1;function sv(){var e=re;return re=!1,e}function Zu(e,t,n){if(xA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Du(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Tr(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ti(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $x(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function SA(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(a){n=""+a,s.call(this,a)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(a){n=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function bm(e){if(!e._valueTracker){var t=$x(e)?"checked":"value";e._valueTracker=SA(e,t,""+e[t])}}function tS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=$x(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var MA=/[\n"\\]/g;function bi(e){return e.replace(MA,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Em(e,t,n,i,r,s,a,o){e.name="",a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"?e.type=a:e.removeAttribute("type"),t!=null?a==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ti(t)):e.value!==""+ti(t)&&(e.value=""+ti(t)):a!=="submit"&&a!=="reset"||e.removeAttribute("value"),t!=null?a==="number"&&e.value==t?Vp(e,ti(e.value)):Vp(e,ti(t)):n!=null?Vp(e,ti(n)):i!=null&&e.removeAttribute("value"),r==null&&s!=null&&(e.defaultChecked=!!s),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ti(o):e.removeAttribute("name")}function eS(e,t,n,i,r,s,a,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){bm(e);return}n=n!=null?""+ti(n):"",t=t!=null?""+ti(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.name=a),bm(e)}function Vp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ho(e,t,n,i){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ti(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function nS(e,t,n){if(t!=null&&(t=""+ti(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ti(n):""}function iS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(tt(92));if(Ul(i)){if(1<i.length)throw Error(tt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ti(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),bm(e)}function Eo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function av(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||bA.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function rS(e,t,n){if(t!=null&&typeof t!="object")throw Error(tt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",re=!0);for(var r in t)i=t[r],t.hasOwnProperty(r)&&n[r]!==i&&(av(e,r,i),re=!0)}else for(var s in t)t.hasOwnProperty(s)&&av(e,s,t[s])}function Cg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var EA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),TA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ku(e){return TA.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rr(){}var Tm=null;function Rg(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var no=null,po=null;function ov(e){var t=Po(e);if(t&&(e=t.stateNode)){var n=e[Zn]||null;t:switch(e=t.stateNode,t.type){case"input":if(Em(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+bi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var r=i[Zn]||null;if(!r)throw Error(tt(90));Em(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&tS(i)}break t;case"textarea":nS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&ho(e,!!n.multiple,t,!1)}}}var Hp=!1;function sS(e,t,n){if(Hp)return e(t,n);Hp=!0;try{var i=e(t);return i}finally{if(Hp=!1,(no!==null||po!==null)&&(rh(),no&&(t=no,e=po,po=no=null,ov(t),e)))for(t=0;t<e.length;t++)ov(e[t])}}function $l(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Zn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(tt(231,t,typeof n));return n}var Dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Am=!1;if(Dr)try{Ya={},Object.defineProperty(Ya,"passive",{get:function(){Am=!0}}),window.addEventListener("test",Ya,Ya),window.removeEventListener("test",Ya,Ya)}catch{Am=!1}var Ya,us=null,Ng=null,Ju=null;function aS(){if(Ju)return Ju;var e,t=Ng,n=t.length,i,r="value"in us?us.value:us.textContent,s=r.length;for(e=0;e<n&&t[e]===r[e];e++);var a=n-e;for(i=1;i<=a&&t[n-i]===r[s-i];i++);return Ju=r.slice(e,1<i?1-i:void 0)}function ju(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ou(){return!0}function lv(){return!1}function Un(e){function t(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ou:lv,this.isPropagationStopped=lv,this}return Se(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ou)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ou)},persist:function(){},isPersistent:Ou}),t}var Ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wf=Un(Ns),vc=Se({},Ns,{view:0,detail:0}),AA=Un(vc),Gp,kp,Rl,qf=Se({},vc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Dg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Rl&&(Rl&&e.type==="mousemove"?(Gp=e.screenX-Rl.screenX,kp=e.screenY-Rl.screenY):kp=Gp=0,Rl=e),Gp)},movementY:function(e){return"movementY"in e?e.movementY:kp}}),cv=Un(qf),wA=Se({},qf,{dataTransfer:0}),CA=Un(wA),RA=Se({},vc,{relatedTarget:0}),Xp=Un(RA),NA=Se({},Ns,{animationName:0,elapsedTime:0,pseudoElement:0}),DA=Un(NA),OA=Se({},Ns,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),LA=Un(OA),IA=Se({},Ns,{data:0}),uv=Un(IA),UA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},PA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zA(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=BA[e])?!!t[e]:!1}function Dg(){return zA}var FA=Se({},vc,{key:function(e){if(e.key){var t=UA[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ju(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?PA[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Dg,charCode:function(e){return e.type==="keypress"?ju(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ju(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),VA=Un(FA),HA=Se({},qf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fv=Un(HA),GA=Se({},Ns,{submitter:0}),kA=Un(GA),XA=Se({},vc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Dg}),WA=Un(XA),qA=Se({},Ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),YA=Un(qA),ZA=Se({},qf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),KA=Un(ZA),JA=Se({},Ns,{newState:0,oldState:0,source:0}),jA=Un(JA),QA=[9,13,27,32],Og=Dr&&"CompositionEvent"in window,Fl=null;Dr&&"documentMode"in document&&(Fl=document.documentMode);var $A=Dr&&"TextEvent"in window&&!Fl,oS=Dr&&(!Og||Fl&&8<Fl&&11>=Fl),hv=" ",dv=!1;function lS(e,t){switch(e){case"keyup":return QA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var io=!1;function tw(e,t){switch(e){case"compositionend":return cS(t);case"keypress":return t.which!==32?null:(dv=!0,hv);case"textInput":return e=t.data,e===hv&&dv?null:e;default:return null}}function ew(e,t){if(io)return e==="compositionend"||!Og&&lS(e,t)?(e=aS(),Ju=Ng=us=null,io=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return oS&&t.locale!=="ko"?null:t.data;default:return null}}var nw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!nw[e.type]:t==="textarea"}function uS(e,t,n,i){no?po?po.push(i):po=[i]:no=i,t=Vf(t,"onChange"),0<t.length&&(n=new Wf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Vl=null,tc=null;function iw(e){sb(e,0)}function Yf(e){var t=Pl(e);if(tS(t))return e}function mv(e,t){if(e==="change")return t}var fS=!1;Dr&&(Dr?(Iu="oninput"in document,Iu||(Wp=document.createElement("div"),Wp.setAttribute("oninput","return;"),Iu=typeof Wp.oninput=="function"),Lu=Iu):Lu=!1,fS=Lu&&(!document.documentMode||9<document.documentMode));var Lu,Iu,Wp;function gv(){Vl&&(Vl.detachEvent("onpropertychange",hS),tc=Vl=null)}function hS(e){if(e.propertyName==="value"&&Yf(tc)){var t=[];uS(t,tc,e,Rg(e)),sS(iw,t)}}function rw(e,t,n){e==="focusin"?(gv(),Vl=t,tc=n,Vl.attachEvent("onpropertychange",hS)):e==="focusout"&&gv()}function sw(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yf(tc)}function aw(e,t){if(e==="click")return Yf(t)}function ow(e,t){if(e==="input"||e==="change")return Yf(t)}function lw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var li=typeof Object.is=="function"?Object.is:lw;function ec(e,t){if(li(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Mm.call(t,r)||!li(e[r],t[r]))return!1}return!0}function wm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _v(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yv(e,t){var n=_v(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=_v(n)}}function dS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?dS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function pS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=wm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=wm(e.document)}return t}function Lg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var cw=Dr&&"documentMode"in document&&11>=document.documentMode,ro=null,Cm=null,Hl=null,Rm=!1;function vv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rm||ro==null||ro!==wm(i)||(i=ro,"selectionStart"in i&&Lg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Hl&&ec(Hl,i)||(Hl=i,i=Vf(Cm,"onSelect"),0<i.length&&(t=new Wf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=ro)))}function $s(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var so={animationend:$s("Animation","AnimationEnd"),animationiteration:$s("Animation","AnimationIteration"),animationstart:$s("Animation","AnimationStart"),transitionrun:$s("Transition","TransitionRun"),transitionstart:$s("Transition","TransitionStart"),transitioncancel:$s("Transition","TransitionCancel"),transitionend:$s("Transition","TransitionEnd")},qp={},mS={};Dr&&(mS=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function Sa(e){if(qp[e])return qp[e];if(!so[e])return e;var t=so[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mS)return qp[e]=t[n];return e}var gS=Sa("animationend"),_S=Sa("animationiteration"),yS=Sa("animationstart"),uw=Sa("transitionrun"),fw=Sa("transitionstart"),hw=Sa("transitioncancel"),vS=Sa("transitionend"),xS=new Map,Nm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nm.push("scrollEnd");function Vi(e,t){xS.set(e,t),xa(t,[e])}var dw=0;function Or(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Fi.identifierPrefix;var n=dw++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function xv(e){if(e==null||typeof e=="string")return e;var t=null,n=So;if(n!==null)for(var i=0;i<n.length;i++){var r=e[n[i]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function zr(e,t){return e=xv(e),t=xv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var vf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xi=[],ao=0,Ig=0;function Zf(){for(var e=ao,t=Ig=ao=0;t<e;){var n=xi[t];xi[t++]=null;var i=xi[t];xi[t++]=null;var r=xi[t];xi[t++]=null;var s=xi[t];if(xi[t++]=null,i!==null&&r!==null){var a=i.pending;a===null?r.next=r:(r.next=a.next,a.next=r),i.pending=r}s!==0&&SS(n,r,s)}}function Kf(e,t,n,i){xi[ao++]=e,xi[ao++]=t,xi[ao++]=n,xi[ao++]=i,Ig|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Ug(e,t,n,i){return Kf(e,t,n,i),xf(e)}function Ma(e,t){return Kf(e,null,null,t),xf(e)}function SS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var r=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(r=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,r&&t!==null&&(r=31-ai(n),e=s.hiddenUpdates,i=e[r],i===null?e[r]=[t]:i.push(t),t.lane=n|536870912),s):null}function xf(e){if(50<jl)throw jl=0,lf=null,Error(tt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var oo={};function pw(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,t,n,i){return new pw(e,t,n,i)}function Pg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Rr(e,t){var n=e.alternate;return n===null?(n=Wn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function MS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Qu(e,t,n,i,r,s){var a=0;if(i=e,typeof i=="function")Pg(i)&&(a=1);else if(typeof i=="string")a=VC(e,n,or.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case _m:return e=Wn(31,n,t,r),e.elementType=_m,e.lanes=s,e;case to:return oa(n.children,r,s,t);case Fx:a=8,r|=24;break;case pm:return e=Wn(12,n,t,r|2),e.elementType=pm,e.lanes=s,e;case mm:return e=Wn(13,n,t,r),e.elementType=mm,e.lanes=s,e;case gm:return e=Wn(19,n,t,r),e.elementType=gm,e.lanes=s,e;case eA:case ym:return e=r|32,e=Wn(30,n,t,e),e.elementType=ym,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case ir:a=10;break t;case Vx:a=9;break t;case bg:a=11;break t;case Eg:a=14;break t;case as:a=16,i=null;break t}a=29,n=Error(tt(130,e===null?"null":typeof e,"")),i=null}return t=Wn(a,n,t,r),t.elementType=e,t.type=i,t.lanes=s,t}function oa(e,t,n,i){return e=Wn(7,e,i,t),e.lanes=n,e}function Yp(e,t,n){return e=Wn(6,e,null,t),e.lanes=n,e}function bS(e){var t=Wn(18,null,null,0);return t.stateNode=e,t}function Zp(e,t,n){return t=Wn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Sv=new WeakMap;function Ei(e,t){if(typeof e=="object"&&e!==null){var n=Sv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:$y(t)},Sv.set(e,t),t)}return{value:e,source:t,stack:$y(t)}}var lo=[],co=0,Sf=null,nc=0,Si=[],Mi=0,Ts=null,sr=1,ar="";function wr(e,t){lo[co++]=nc,lo[co++]=Sf,Sf=e,nc=t}function ES(e,t,n){Si[Mi++]=sr,Si[Mi++]=ar,Si[Mi++]=Ts,Ts=e;var i=sr;e=ar;var r=32-ai(i)-1;i&=~(1<<r),n+=1;var s=32-ai(t)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,sr=1<<32-ai(t)+r|n<<r|i,ar=s+e}else sr=1<<s|n<<r|i,ar=e}function Jf(e){e.return!==null&&(wr(e,1),ES(e,1,0))}function Bg(e){for(;e===Sf;)Sf=lo[--co],lo[co]=null,nc=lo[--co],lo[co]=null;for(;e===Ts;)Ts=Si[--Mi],Si[Mi]=null,ar=Si[--Mi],Si[Mi]=null,sr=Si[--Mi],Si[Mi]=null}function TS(e,t){Si[Mi++]=sr,Si[Mi++]=ar,Si[Mi++]=Ts,sr=t.id,ar=t.overflow,Ts=e}var an=null,Te=null,Wt=!1,gs=null,Ti=!1,Dm=Error(tt(519));function As(e){var t=Error(tt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ic(Ei(t,e)),Dm}function Mv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[hn]=e,t[Zn]=i,n){case"dialog":qt("cancel",t),qt("close",t);break;case"iframe":case"object":case"embed":qt("load",t);break;case"video":case"audio":for(n=0;n<oc.length;n++)qt(oc[n],t);break;case"source":qt("error",t);break;case"img":case"image":case"link":qt("error",t),qt("load",t);break;case"details":qt("toggle",t);break;case"input":qt("invalid",t),eS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":qt("invalid",t);break;case"textarea":qt("invalid",t),iS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||ob(t.textContent,n)?(i.popover!=null&&(qt("beforetoggle",t),qt("toggle",t)),i.onScroll!=null&&qt("scroll",t),i.onScrollEnd!=null&&qt("scrollend",t),i.onClick!=null&&(t.onclick=rr),t=!0):t=!1,t||As(e,!0)}function Mf(e){for(an=e.return;an;)switch(an.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:an=an.return}}function Za(e){if(e!==an)return!1;if(!Wt)return Mf(e),Wt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||mg(e.type,e.memoizedProps)),n=!n),n&&Te&&As(e),Mf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(317));Te=yx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(317));Te=yx(e)}else t===27?(t=Te,Ds(e.type)?(e=vg,vg=null,Te=e):Te=t):Te=an?Ai(e.stateNode.nextSibling):null;return!0}function fa(){Te=an=null,Wt=!1}function Kp(){var e=gs;return e!==null&&(kn===null?kn=e:kn.push.apply(kn,e),gs=null),e}function ic(e){gs===null?gs=[e]:gs.push(e)}var Om=ur(null),ba=null,Cr=null;function fs(e,t,n){Ae(Om,t._currentValue),t._currentValue=n}function Nr(e){e._currentValue=Om.current,pn(Om)}function $u(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Lm(e,t,n,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var s=r.dependencies;if(s!==null){var a=r.child;s=s.firstContext;t:for(;s!==null;){var o=s;s=r;for(var l=0;l<t.length;l++)if(o.context===t[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),$u(s.return,n,e),i||(a=null);break t}s=o.next}}else if(r.tag===18){if(a=r.return,a===null)throw Error(tt(341));a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),$u(a,n,e),a=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),$u(r.return,n,e),a=r.child,a=a!==null?a.sibling:null):a=r.child;if(a!==null)a.return=r;else for(a=r;a!==null;){if(a===e){a=null;break}if(r=a.sibling,r!==null){r.return=a.return,a=r;break}a=a.return}r=a}}function ha(e,t,n,i){e=null;for(var r=t,s=!1;r!==null;){if(!s){if((r.flags&524288)!==0)s=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var a=r.alternate;if(a===null)throw Error(tt(387));if(a=a.memoizedProps,a!==null){var o=r.type;li(r.pendingProps.value,a.value)||(e!==null?e.push(o):e=[o])}}else if(r===pf.current){if(a=r.alternate,a===null)throw Error(tt(387));a.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Oo):e=[Oo])}r=r.return}return e!==null&&Lm(t,e,n,i),t.flags|=262144,e!==null}function bf(e){for(e=e.firstContext;e!==null;){if(!li(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function da(e){ba=e,Cr=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function dn(e){return AS(ba,e)}function Uu(e,t){return ba===null&&da(e),AS(e,t)}function AS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Cr===null){if(e===null)throw Error(tt(308));Cr=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Cr=Cr.next=t;return n}var mw=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},gw=Qe.unstable_scheduleCallback,_w=Qe.unstable_NormalPriority,qe={$$typeof:ir,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function zg(){return{controller:new mw,data:new Map,refCount:0}}function xc(e){e.refCount--,e.refCount===0&&gw(_w,function(){e.controller.abort()})}function bv(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Bl=null;function yw(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Gl=null,Im=0,pa=0,mo=null;function vw(e,t){if(Gl===null){var n=Gl=[];Im=0,pa=h0(),mo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Im++,t.then(Ev,Ev),t}function Ev(){if(--Im===0&&(Bl=null,Gl!==null)){mo!==null&&(mo.status="fulfilled");var e=Gl;Gl=null,pa=0,mo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xw(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(i.status="rejected",i.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),i}var Tv=Lt.S;Lt.S=function(e,t){if(XM=ri(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&vw(e,t),Bl!==null)for(var n=Ro;n!==null;)bv(n,Bl),n=n.next;if(n=e.types,n!==null){for(var i=Ro;i!==null;)bv(i,n),i=i.next;if(pa!==0){i=Bl,i===null&&(i=Bl=[]);for(var r=0;r<n.length;r++){var s=n[r];i.indexOf(s)===-1&&i.push(s)}}}Tv!==null&&Tv(e,t)};var la=ur(null);function Fg(){var e=la.current;return e!==null?e:xe.pooledCache}function tf(e,t){t===null?Ae(la,la.current):Ae(la,t.pool)}function wS(){var e=Fg();return e===null?null:{parent:qe._currentValue,pool:e}}var Bo=Error(tt(460)),Vg=Error(tt(474)),jf=Error(tt(542)),Ef={then:function(){}};function Av(e){return e=e.status,e==="fulfilled"||e==="rejected"}function CS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rr,rr),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Cv(e),e===void 0&&!("reason"in t)?Error(tt(600)):e;default:if(typeof t.status=="string")t.then(rr,rr);else{if(e=xe,e!==null&&100<e.shellSuspendCounter)throw Error(tt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=i}},function(i){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Cv(e),e}throw ca=t,Bo}}function na(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ca=n,Bo):n}}var ca=null;function wv(){if(ca===null)throw Error(tt(459));var e=ca;return ca=null,e}function Cv(e){if(e===Bo||e===jf)throw Error(tt(483))}var go=null,rc=0;function Pu(e){var t=rc;return rc+=1,go===null&&(go=[]),CS(go,e,t)}function is(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Bu(e,t){throw t.$$typeof===tA?Error(tt(525)):(e=Object.prototype.toString.call(t),Error(tt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function RS(e){function t(h,m){if(e){var x=h.deletions;x===null?(h.deletions=[m],h.flags|=16):x.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function r(h,m){return h=Rr(h,m),h.index=0,h.sibling=null,h}function s(h,m,x){return h.index=x,e?(x=h.alternate,x!==null?(x=x.index,x<m?(h.flags|=2,m):x):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function a(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,x,v){return m===null||m.tag!==6?(m=Yp(x,h.mode,v),m.return=h,m):(m=r(m,x),m.return=h,m)}function l(h,m,x,v){var T=x.type;return T===to?(h=f(h,m,x.props.children,v,x.key),is(h,x),h):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===as&&na(T)===m.type)?(m=r(m,x.props),is(m,x),m.return=h,m):(m=Qu(x.type,x.key,x.props,null,h.mode,v),is(m,x),m.return=h,m)}function c(h,m,x,v){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Zp(x,h.mode,v),m.return=h,m):(m=r(m,x.children||[]),m.return=h,m)}function f(h,m,x,v,T){return m===null||m.tag!==7?(m=oa(x,h.mode,v,T),m.return=h,m):(m=r(m,x),m.return=h,m)}function p(h,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Yp(""+m,h.mode,x),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case wu:return x=Qu(m.type,m.key,m.props,null,h.mode,x),is(x,m),x.return=h,x;case Il:return m=Zp(m,h.mode,x),m.return=h,m;case as:return m=na(m),p(h,m,x)}if(Ul(m)||Cl(m))return m=oa(m,h.mode,x,null),m.return=h,m;if(typeof m.then=="function")return p(h,Pu(m),x);if(m.$$typeof===ir)return p(h,Uu(h,m),x);Bu(h,m)}return null}function u(h,m,x,v){var T=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return T!==null?null:o(h,m,""+x,v);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case wu:return x.key===T?l(h,m,x,v):null;case Il:return x.key===T?c(h,m,x,v):null;case as:return x=na(x),u(h,m,x,v)}if(Ul(x)||Cl(x))return T!==null?null:f(h,m,x,v,null);if(typeof x.then=="function")return u(h,m,Pu(x),v);if(x.$$typeof===ir)return u(h,m,Uu(h,x),v);Bu(h,x)}return null}function d(h,m,x,v,T){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return h=h.get(x)||null,o(m,h,""+v,T);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case wu:return h=h.get(v.key===null?x:v.key)||null,l(m,h,v,T);case Il:return h=h.get(v.key===null?x:v.key)||null,c(m,h,v,T);case as:return v=na(v),d(h,m,x,v,T)}if(Ul(v)||Cl(v))return h=h.get(x)||null,f(m,h,v,T,null);if(typeof v.then=="function")return d(h,m,x,Pu(v),T);if(v.$$typeof===ir)return d(h,m,x,Uu(m,v),T);Bu(m,v)}return null}function _(h,m,x,v){for(var T=null,A=null,y=m,E=m=0,I=null;y!==null&&E<x.length;E++){y.index>E?(I=y,y=null):I=y.sibling;var R=u(h,y,x[E],v);if(R===null){y===null&&(y=I);break}e&&y&&R.alternate===null&&t(h,y),m=s(R,m,E),A===null?T=R:A.sibling=R,A=R,y=I}if(E===x.length)return n(h,y),Wt&&wr(h,E),T;if(y===null){for(;E<x.length;E++)y=p(h,x[E],v),y!==null&&(m=s(y,m,E),A===null?T=y:A.sibling=y,A=y);return Wt&&wr(h,E),T}for(y=i(y);E<x.length;E++)I=d(y,h,E,x[E],v),I!==null&&(e&&(R=I.alternate,R!==null&&y.delete(R.key===null?E:R.key)),m=s(I,m,E),A===null?T=I:A.sibling=I,A=I);return e&&y.forEach(function(L){return t(h,L)}),Wt&&wr(h,E),T}function M(h,m,x,v){if(x==null)throw Error(tt(151));for(var T=null,A=null,y=m,E=m=0,I=null,R=x.next();y!==null&&!R.done;E++,R=x.next()){y.index>E?(I=y,y=null):I=y.sibling;var L=u(h,y,R.value,v);if(L===null){y===null&&(y=I);break}e&&y&&L.alternate===null&&t(h,y),m=s(L,m,E),A===null?T=L:A.sibling=L,A=L,y=I}if(R.done)return n(h,y),Wt&&wr(h,E),T;if(y===null){for(;!R.done;E++,R=x.next())R=p(h,R.value,v),R!==null&&(m=s(R,m,E),A===null?T=R:A.sibling=R,A=R);return Wt&&wr(h,E),T}for(y=i(y);!R.done;E++,R=x.next())R=d(y,h,E,R.value,v),R!==null&&(e&&(I=R.alternate,I!==null&&y.delete(I.key===null?E:I.key)),m=s(R,m,E),A===null?T=R:A.sibling=R,A=R);return e&&y.forEach(function(z){return t(h,z)}),Wt&&wr(h,E),T}function g(h,m,x,v){if(typeof x=="object"&&x!==null&&x.type===to&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case wu:t:{for(var T=x.key;m!==null;){if(m.key===T){if(T=x.type,T===to){if(m.tag===7){n(h,m.sibling),v=r(m,x.props.children),is(v,x),v.return=h,h=v;break t}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===as&&na(T)===m.type){n(h,m.sibling),v=r(m,x.props),is(v,x),v.return=h,h=v;break t}n(h,m);break}else t(h,m);m=m.sibling}x.type===to?(v=oa(x.props.children,h.mode,v,x.key),is(v,x),v.return=h,h=v):(v=Qu(x.type,x.key,x.props,null,h.mode,v),is(v,x),v.return=h,h=v)}return a(h);case Il:t:{for(T=x.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(h,m.sibling),v=r(m,x.children||[]),v.return=h,h=v;break t}else{n(h,m);break}else t(h,m);m=m.sibling}v=Zp(x,h.mode,v),v.return=h,h=v}return a(h);case as:return x=na(x),g(h,m,x,v)}if(Ul(x))return _(h,m,x,v);if(Cl(x)){if(T=Cl(x),typeof T!="function")throw Error(tt(150));return x=T.call(x),M(h,m,x,v)}if(typeof x.then=="function")return g(h,m,Pu(x),v);if(x.$$typeof===ir)return g(h,m,Uu(h,x),v);Bu(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(h,m.sibling),v=r(m,x),v.return=h,h=v):(n(h,m),v=Yp(x,h.mode,v),v.return=h,h=v),a(h)):n(h,m)}return function(h,m,x,v){try{rc=0;var T=g(h,m,x,v);return go=null,T}catch(y){if(y===Bo||y===jf)throw y;var A=Wn(29,y,null,h.mode);return A.lanes=v,A.return=h,A}}}var ma=RS(!0),NS=RS(!1),os=!1;function Hg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Um(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _s(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ys(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ce&2)!==0){var r=i.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),i.pending=t,t=xf(e),SS(e,null,n),t}return Kf(e,i,t,n),xf(e)}function kl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Yx(e,n)}}function Jp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=t:s=s.next=t}else r=s=t;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Pm=!1;function Xl(){if(Pm){var e=mo;if(e!==null)throw e}}function Wl(e,t,n,i){Pm=!1;var r=e.updateQueue;os=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,f=c=l=null,o=s;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(jt&u)===u:(i&u)===u){u!==0&&u===pa&&(Pm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,M=o;u=t;var g=n;switch(M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(g,p,u);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,u=typeof _=="function"?_.call(g,p,u):_,u==null)break t;p=Se({},p,u);break t;case 2:os=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=r.callbacks,d===null?r.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,a|=u;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);f===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,s===null&&(r.shared.lanes=0),Rs|=a,e.lanes=a,e.memoizedState=p}}function DS(e,t){if(typeof e!="function")throw Error(tt(191,e));e.call(t)}function OS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)DS(n[e],t)}var ws=ur(null),Tf=ur(0);function Rv(e,t){e=Pr,Ae(Tf,e),Ae(ws,t),Pr=e|t.baseLanes}function Bm(){Ae(Tf,Pr),Ae(ws,ws.current)}function Gg(){Pr=Tf.current,pn(ws),pn(Tf)}var _n=ur(null),En=null;function vs(e){var t=e.alternate;Ae(mn,mn.current&1),Ae(_n,e),En===null&&(t===null||ws.current!==null||t.memoizedState!==null)&&(En=e)}function zm(e){Ae(mn,mn.current),Ae(_n,e),En===null&&(En=e)}function LS(e){e.tag===22?(Ae(mn,mn.current),Ae(_n,e),En===null&&(En=e)):xs()}function xs(){Ae(mn,mn.current),Ae(_n,_n.current)}function ei(e){pn(_n),En===e&&(En=null),pn(mn)}var mn=ur(0);function sc(e,t){Ae(_n,_n.current),Ae(mn,t)}function kg(e){pn(mn),pn(_n),En===e&&(En=null)}function Af(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||yg(n)||g0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Lr=0,kt=null,_e=null,We=null,wf=!1,_o=!1,ga=!1,Cf=0,ac=0,yo=null,Sw=0;function Fe(){throw Error(tt(321))}function Xg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!li(e[n],t[n]))return!1;return!0}function Wg(e,t,n,i,r,s){return Lr=s,kt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Lt.H=e===null||e.memoizedState===null?uM:fM,ga=!1,s=n(i,r),ga=!1,_o&&(s=US(t,n,i,r)),IS(e),s}function IS(e){Lt.H=Rf;var t=_e!==null&&_e.next!==null;if(Lr=0,We=_e=kt=null,wf=!1,ac=0,yo=null,t)throw Error(tt(300));e===null||Ye||(e=e.dependencies,e!==null&&bf(e)&&(Ye=!0))}function US(e,t,n,i){kt=e;var r=0;do{if(_o&&(yo=null),ac=0,_o=!1,25<=r)throw Error(tt(301));if(r+=1,We=_e=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Lt.H=Rw,s=t(n,i)}while(_o);return s}function Mw(){var e=Lt.H,t=e.useState()[0];return t=typeof t.then=="function"?Sc(t):t,e=e.useState()[0],(_e!==null?_e.memoizedState:null)!==e&&(kt.flags|=1024),t}function qg(){var e=Cf!==0;return Cf=0,e}function Yg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Zg(e){if(wf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}wf=!1}Lr=0,We=_e=kt=null,_o=!1,ac=Cf=0,yo=null}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?kt.memoizedState=We=e:We=We.next=e,We}function Ge(){if(_e===null){var e=kt.alternate;e=e!==null?e.memoizedState:null}else e=_e.next;var t=We===null?kt.memoizedState:We.next;if(t!==null)We=t,_e=e;else{if(e===null)throw kt.alternate===null?Error(tt(467)):Error(tt(310));_e=e,e={memoizedState:_e.memoizedState,baseState:_e.baseState,baseQueue:_e.baseQueue,queue:_e.queue,next:null},We===null?kt.memoizedState=We=e:We=We.next=e}return We}function Qf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sc(e){var t=ac;return ac+=1,yo===null&&(yo=[]),e=CS(yo,e,t),t=kt,(We===null?t.memoizedState:We.next)===null&&(t=t.alternate,Lt.H=t===null||t.memoizedState===null?uM:fM),e}function $f(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sc(e);if(e.$$typeof===iA)return;if(e.$$typeof===ir)return dn(e)}throw Error(tt(438,String(e)))}function Kg(e){var t=null,n=kt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=kt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Qf(),kt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=nA;return t.index++,n}function Ir(e,t){return typeof t=="function"?t(e):t}function ef(e){var t=Ge();return Jg(t,_e,e)}function Jg(e,t,n){var i=e.queue;if(i===null)throw Error(tt(311));i.lastRenderedReducer=n;var r=e.baseQueue,s=i.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}t.baseQueue=r=s,i.pending=null}if(s=e.baseState,r===null)e.memoizedState=s;else{t=r.next;var o=a=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(jt&p)===p:(Lr&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===pa&&(f=!0);else if((Lr&u)===u){c=c.next,u===pa&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,a=s):l=l.next=p,kt.lanes|=u,Rs|=u;p=c.action,ga&&n(s,p),s=c.hasEagerState?c.eagerState:n(s,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,a=s):l=l.next=u,kt.lanes|=p,Rs|=p;c=c.next}while(c!==null&&c!==t);if(l===null?a=s:l.next=o,!li(s,e.memoizedState)&&(Ye=!0,f&&(n=mo,n!==null)))throw n;e.memoizedState=s,e.baseState=a,e.baseQueue=l,i.lastRenderedState=s}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function jp(e){var t=Ge(),n=t.queue;if(n===null)throw Error(tt(311));n.lastRenderedReducer=e;var i=n.dispatch,r=n.pending,s=t.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=e(s,a.action),a=a.next;while(a!==r);li(s,t.memoizedState)||(Ye=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function PS(e,t,n){var i=kt,r=Ge(),s=Wt;if(s){if(n===void 0)throw Error(tt(407));n=n()}else n=t();var a=!li((_e||r).memoizedState,n);if(a&&(r.memoizedState=n,Ye=!0),r=r.queue,jg(FS.bind(null,i,r,e),[e]),e=r.getSnapshot!==t||a||We!==null&&(We.memoizedState.tag&1)!==0,To(e?9:8,{destroy:void 0},zS.bind(null,i,r,n,t),null),e){if(i.flags|=2048,xe===null)throw Error(tt(349));s||(Lr&127)!==0||BS(i,t,n)}return n}function BS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=kt.updateQueue,t===null?(t=Qf(),kt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function zS(e,t,n,i){t.value=n,t.getSnapshot=i,VS(t)&&HS(e)}function FS(e,t,n){return n(function(){VS(t)&&HS(e)})}function VS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!li(e,n)}catch{return!0}}function HS(e){var t=Ma(e,2);t!==null&&qn(t,e,2)}function Fm(e){var t=In();if(typeof e=="function"){var n=e;if(e=n(),ga){cs(!0);try{n()}finally{cs(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ir,lastRenderedState:e},t}function GS(e,t,n,i){return e.baseState=n,Jg(e,_e,typeof i=="function"?i:Ir)}function bw(e,t,n,i,r){if(eh(e))throw Error(tt(485));if(e=t.action,e!==null){var s={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(a){s.listeners.push(a)}};Lt.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,kS(t,s)):(s.next=n.next,t.pending=n.next=s)}}function kS(e,t){var n=t.action,i=t.payload,r=e.state;if(t.isTransition){var s=Lt.T,a={};a.types=s!==null?s.types:null,Lt.T=a;try{var o=n(r,i),l=Lt.S;l!==null&&l(a,o),Nv(e,t,o)}catch(c){Vm(e,t,c)}finally{s!==null&&a.types!==null&&(s.types=a.types),Lt.T=s}}else try{s=n(r,i),Nv(e,t,s)}catch(c){Vm(e,t,c)}}function Nv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Dv(e,t,i)},function(i){return Vm(e,t,i)}):Dv(e,t,n)}function Dv(e,t,n){t.status="fulfilled",t.value=n,XS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,kS(e,n)))}function Vm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,XS(t),t=t.next;while(t!==i)}e.action=null}function XS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function WS(e,t){return t}function Ov(e,t){if(Wt){var n=xe.formState;if(n!==null){t:{var i=kt;if(Wt){if(Te){e:{for(var r=Te,s=Ti;r.nodeType!==8;){if(!s){r=null;break e}if(r=Ai(r.nextSibling),r===null){r=null;break e}}s=r.data,r=s==="F!"||s==="F"?r:null}if(r){Te=Ai(r.nextSibling),i=r.data==="F!";break t}}As(i)}i=!1}i&&(t=n[0])}}return n=In(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:WS,lastRenderedState:t},n.queue=i,n=oM.bind(null,kt,i),i.dispatch=n,i=Fm(!1),s=e0.bind(null,kt,!1,i.queue),i=In(),r={state:t,dispatch:null,action:e,pending:null},i.queue=r,n=bw.bind(null,kt,r,s,n),r.dispatch=n,i.memoizedState=e,[t,n,!1]}function Lv(e){var t=Ge();return qS(t,_e,e)}function qS(e,t,n){if(t=Jg(e,t,WS)[0],e=ef(Ir)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Sc(t)}catch(a){throw a===Bo?jf:a}else i=t;t=Ge();var r=t.queue,s=r.dispatch;return n!==t.memoizedState&&(kt.flags|=2048,To(9,{destroy:void 0},Ew.bind(null,r,n),null)),[i,s,e]}function Ew(e,t){e.action=t}function Iv(e){var t=Ge(),n=_e;if(n!==null)return qS(t,n,e);Ge(),t=t.memoizedState,n=Ge();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function To(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=kt.updateQueue,t===null&&(t=Qf(),kt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function YS(){return Ge().memoizedState}function nf(e,t,n,i){var r=In();kt.flags|=e,r.memoizedState=To(1|t,{destroy:void 0},n,i===void 0?null:i)}function th(e,t,n,i){var r=Ge();i=i===void 0?null:i;var s=r.memoizedState.inst;_e!==null&&i!==null&&Xg(i,_e.memoizedState.deps)?r.memoizedState=To(t,s,n,i):(kt.flags|=e,r.memoizedState=To(1|t,s,n,i))}function Uv(e,t){nf(8390656,8,e,t)}function jg(e,t){th(2048,8,e,t)}function Tw(e){kt.flags|=4;var t=kt.updateQueue;if(t===null)t=Qf(),kt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ZS(e){var t=Ge().memoizedState;return Tw({ref:t,nextImpl:e}),function(){if((ce&2)!==0)throw Error(tt(440));return t.impl.apply(void 0,arguments)}}function KS(e,t){return th(4,2,e,t)}function JS(e,t){return th(4,4,e,t)}function jS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function QS(e,t,n){n=n!=null?n.concat([e]):null,th(4,4,jS.bind(null,t,e),n)}function Qg(){}function $S(e,t){var n=Ge();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Xg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function tM(e,t){var n=Ge();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Xg(t,i[1]))return i[0];if(i=e(),ga){cs(!0);try{e()}finally{cs(!1)}}return n.memoizedState=[i,t],i}function $g(e,t,n){return n===void 0||(Lr&1073741824)!==0&&(jt&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=qM(),kt.lanes|=e,Rs|=e,n)}function eM(e,t,n,i){return li(n,t)?n:ws.current!==null?(e=$g(e,n,i),li(e,t)||(Ye=!0),e):(Lr&106)===0||(Lr&1073741824)!==0&&(jt&261930)===0?(Ye=!0,e.memoizedState=n):(e=qM(),kt.lanes|=e,Rs|=e,t)}function nM(e,t,n,i,r){var s=ue.p;ue.p=s!==0&&8>s?s:8;var a=Lt.T,o={};o.types=a!==null?a.types:null,Lt.T=o,e0(e,!1,t,n);try{var l=r(),c=Lt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=xw(l,i);ql(e,t,f,oi(e))}else ql(e,t,i,oi(e))}catch(p){ql(e,t,{then:function(){},status:"rejected",reason:p},oi())}finally{ue.p=s,a!==null&&o.types!==null&&(a.types=o.types),Lt.T=a}}function Aw(){}function Hm(e,t,n,i){if(e.tag!==5)throw Error(tt(476));var r=iM(e).queue;nM(e,r,t,aa,n===null?Aw:function(){return rM(e),n(i)})}function iM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:aa,baseState:aa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ir,lastRenderedState:aa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ir,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function rM(e){var t=iM(e);t.next===null&&(t=e.alternate.memoizedState),ql(e,t.next.queue,{},oi())}function t0(){return dn(Oo)}function sM(){return Ge().memoizedState}function aM(){return Ge().memoizedState}function ww(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=oi();e=_s(n);var i=ys(t,e,n);i!==null&&(qn(i,t,n),kl(i,t,n)),t={cache:zg()},e.payload=t;return}t=t.return}}function Cw(e,t,n){var i=oi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},eh(e)?lM(t,n):(n=Ug(e,t,n,i),n!==null&&(qn(n,e,i),cM(n,t,i)))}function oM(e,t,n){var i=oi();ql(e,t,n,i)}function ql(e,t,n,i){var r={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(eh(e))lM(t,r);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var a=t.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,li(o,a))return Kf(e,t,r,0),xe===null&&Zf(),!1}catch{}if(n=Ug(e,t,r,i),n!==null)return qn(n,e,i),cM(n,t,i),!0}return!1}function e0(e,t,n,i){if(i={lane:2,revertLane:h0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},eh(e)){if(t)throw Error(tt(479))}else t=Ug(e,n,i,2),t!==null&&qn(t,e,2)}function eh(e){var t=e.alternate;return e===kt||t!==null&&t===kt}function lM(e,t){_o=wf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function cM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Yx(e,n)}}var Rf={readContext:dn,use:$f,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useLayoutEffect:Fe,useInsertionEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useSyncExternalStore:Fe,useId:Fe,useHostTransitionStatus:Fe,useFormState:Fe,useActionState:Fe,useOptimistic:Fe,useMemoCache:Fe,useCacheRefresh:Fe,useEffectEvent:Fe},uM={readContext:dn,use:$f,useCallback:function(e,t){return In().memoizedState=[e,t===void 0?null:t],e},useContext:dn,useEffect:Uv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,nf(4194308,4,jS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return nf(4194308,4,e,t)},useInsertionEffect:function(e,t){nf(4,2,e,t)},useMemo:function(e,t){var n=In();t=t===void 0?null:t;var i=e();if(ga){cs(!0);try{e()}finally{cs(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=In();if(n!==void 0){var r=n(t);if(ga){cs(!0);try{n(t)}finally{cs(!1)}}}else r=t;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=Cw.bind(null,kt,e),[i.memoizedState,e]},useRef:function(e){var t=In();return e={current:e},t.memoizedState=e},useState:function(e){e=Fm(e);var t=e.queue,n=oM.bind(null,kt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Qg,useDeferredValue:function(e,t){var n=In();return $g(n,e,t)},useTransition:function(){var e=Fm(!1);return e=nM.bind(null,kt,e.queue,!0,!1),In().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=kt,r=In();if(Wt){if(n===void 0)throw Error(tt(407));n=n()}else{if(n=t(),xe===null)throw Error(tt(349));(jt&127)!==0||BS(i,t,n)}r.memoizedState=n;var s={value:n,getSnapshot:t};return r.queue=s,Uv(FS.bind(null,i,s,e),[e]),i.flags|=2048,To(9,{destroy:void 0},zS.bind(null,i,s,n,t),null),n},useId:function(){var e=In(),t=xe.identifierPrefix;if(Wt){var n=ar,i=sr;n=(i&~(1<<32-ai(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Cf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Sw++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:t0,useFormState:Ov,useActionState:Ov,useOptimistic:function(e){var t=In();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=e0.bind(null,kt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Kg,useCacheRefresh:function(){return In().memoizedState=ww.bind(null,kt)},useEffectEvent:function(e){var t=In(),n={impl:e};return t.memoizedState=n,function(){if((ce&2)!==0)throw Error(tt(440));return n.impl.apply(void 0,arguments)}}},fM={readContext:dn,use:$f,useCallback:$S,useContext:dn,useEffect:jg,useImperativeHandle:QS,useInsertionEffect:KS,useLayoutEffect:JS,useMemo:tM,useReducer:ef,useRef:YS,useState:function(){return ef(Ir)},useDebugValue:Qg,useDeferredValue:function(e,t){var n=Ge();return eM(n,_e.memoizedState,e,t)},useTransition:function(){var e=ef(Ir)[0],t=Ge().memoizedState;return[typeof e=="boolean"?e:Sc(e),t]},useSyncExternalStore:PS,useId:sM,useHostTransitionStatus:t0,useFormState:Lv,useActionState:Lv,useOptimistic:function(e,t){var n=Ge();return GS(n,_e,e,t)},useMemoCache:Kg,useCacheRefresh:aM,useEffectEvent:ZS},Rw={readContext:dn,use:$f,useCallback:$S,useContext:dn,useEffect:jg,useImperativeHandle:QS,useInsertionEffect:KS,useLayoutEffect:JS,useMemo:tM,useReducer:jp,useRef:YS,useState:function(){return jp(Ir)},useDebugValue:Qg,useDeferredValue:function(e,t){var n=Ge();return _e===null?$g(n,e,t):eM(n,_e.memoizedState,e,t)},useTransition:function(){var e=jp(Ir)[0],t=Ge().memoizedState;return[typeof e=="boolean"?e:Sc(e),t]},useSyncExternalStore:PS,useId:sM,useHostTransitionStatus:t0,useFormState:Iv,useActionState:Iv,useOptimistic:function(e,t){var n=Ge();return _e!==null?GS(n,_e,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Kg,useCacheRefresh:aM,useEffectEvent:ZS};function Qp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Se({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Gm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=oi(),r=_s(i);r.payload=t,n!=null&&(r.callback=n),t=ys(e,r,i),t!==null&&(qn(t,e,i),kl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=oi(),r=_s(i);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=ys(e,r,i),t!==null&&(qn(t,e,i),kl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=oi(),i=_s(n);i.tag=2,t!=null&&(i.callback=t),t=ys(e,i,n),t!==null&&(qn(t,e,n),kl(t,e,n))}};function Pv(e,t,n,i,r,s,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,a):t.prototype&&t.prototype.isPureReactComponent?!ec(n,i)||!ec(r,s):!0}function Bv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Gm.enqueueReplaceState(t,t.state,null)}function _a(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Se({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function hM(e){vf(e)}function dM(e){console.error(e)}function pM(e){vf(e)}function Nf(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function zv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function km(e,t,n){return n=_s(n),n.tag=3,n.payload={element:null},n.callback=function(){Nf(e,t)},n}function mM(e){return e=_s(e),e.tag=3,e}function gM(e,t,n,i){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var s=i.value;e.payload=function(){return r(s)},e.callback=function(){zv(t,n,i)}}var a=n.stateNode;a!==null&&typeof a.componentDidCatch=="function"&&(e.callback=function(){zv(t,n,i),typeof r!="function"&&(Ss===null?Ss=new Set([this]):Ss.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Nw(e,t,n,i,r){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ha(t,n,r,!0),n=_n.current,n!==null){switch(n.tag){case 31:case 13:case 19:return En===null?zf():n.alternate===null&&Ve===0&&(Ve=3),n.flags&=-257,n.flags|=65536,n.lanes=r,i===Ef?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),sm(e,i,r)),!1;case 22:return n.flags|=65536,i===Ef?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),sm(e,i,r)),!1}throw Error(tt(435,n.tag))}return sm(e,i,r),zf(),!1}if(Wt)return t=_n.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,i!==Dm&&(e=Error(tt(422),{cause:i}),ic(Ei(e,n)))):(i!==Dm&&(t=Error(tt(423),{cause:i}),ic(Ei(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=Ei(i,n),r=km(e.stateNode,i,r),Jp(e,r),Ve!==4&&(Ve=2)),!1;var s=Error(tt(520),{cause:i});if(s=Ei(s,n),Jl===null?Jl=[s]:Jl.push(s),Ve!==4&&(Ve=2),t===null)return!0;i=Ei(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=km(n.stateNode,i,e),Jp(n,e),!1;case 1:if(t=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ss===null||!Ss.has(s))))return n.flags|=65536,r&=-r,n.lanes|=r,r=mM(r),gM(r,e,n,i),Jp(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var n0=Error(tt(461)),Ye=!1;function Je(e,t,n,i){t.child=e===null?NS(t,null,n,i):ma(t,e.child,n,i)}function Fv(e,t,n,i,r){n=n.render;var s=t.ref;if("ref"in i){var a={};for(var o in i)o!=="ref"&&(a[o]=i[o])}else a=i;return da(t),i=Wg(e,t,n,a,s,r),o=qg(),e!==null&&!Ye?(Yg(e,t,r),Ur(e,t,r)):(Wt&&o&&Jf(t),t.flags|=1,Je(e,t,i,r),t.child)}function Vv(e,t,n,i,r){if(e===null){var s=n.type;return typeof s=="function"&&!Pg(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,_M(e,t,s,i,r)):(e=Qu(n.type,null,i,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!r0(e,r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:ec,n(a,i)&&e.ref===t.ref)return Ur(e,t,r)}return t.flags|=1,e=Rr(s,i),e.ref=t.ref,e.return=t,t.child=e}function _M(e,t,n,i,r){if(e!==null){var s=e.memoizedProps;if(ec(s,i)&&e.ref===t.ref)if(Ye=!1,t.pendingProps=i=s,r0(e,r))(e.flags&131072)!==0&&(Ye=!0);else return t.lanes=e.lanes,Ur(e,t,r)}return Xm(e,t,n,i,r)}function yM(e,t,n,i){var r=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~s}else i=0,t.child=null;return Hv(e,t,s,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&tf(t,s!==null?s.cachePool:null),s!==null?Rv(t,s):Bm(),LS(t);else return i=t.lanes=536870912,Hv(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(tf(t,s.cachePool),Rv(t,s),xs(),t.memoizedState=null):(e!==null&&tf(t,null),Bm(),xs());return Je(e,t,r,n),t.child}function Yl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hv(e,t,n,i,r){var s=Fg();return s=s===null?null:{parent:qe._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&tf(t,null),Bm(),LS(t),e!==null&&ha(e,t,i,!0),t.childLanes=r,null}function rf(e,t){return t=nh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gv(e,t,n){return ma(t,e.child,null,n),e=rf(t,t.pendingProps),e.flags|=2,ei(t),t.memoizedState=null,e}function Dw(e,t,n){var i=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Wt){if(i.mode==="hidden")return e=rf(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Yl(null,e);if(zm(t),(e=Te)?(e=yb(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ts!==null?{id:sr,overflow:ar}:null,retryLane:536870912,hydrationErrors:null},n=bS(e),n.return=t,t.child=n,an=t,Te=null)):e=null,e===null)throw As(t);return t.lanes=536870912,null}return rf(t,i)}var s=e.memoizedState;if(s!==null){var a=s.dehydrated;if(zm(t),r)if(t.flags&256)t.flags&=-257,t=Gv(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(tt(558));else if(Ye||ha(e,t,n,!1),r=(n&e.childLanes)!==0,Ye||r){if(ws.current===null){if(i=xe,i!==null&&(a=Zx(i,n),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ma(e,a),qn(i,e,a),n0;zf()}t=Gv(e,t,n)}else e=s.treeContext,Te=Ai(a.nextSibling),an=t,Wt=!0,gs=null,Ti=!1,e!==null&&TS(t,e),t=rf(t,i),t.flags|=134221824;return t}return e=Rr(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ja(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(tt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Xm(e,t,n,i,r){return da(t),n=Wg(e,t,n,i,void 0,r),i=qg(),e!==null&&!Ye?(Yg(e,t,r),Ur(e,t,r)):(Wt&&i&&Jf(t),t.flags|=1,Je(e,t,n,r),t.child)}function kv(e,t,n,i,r,s){return da(t),t.updateQueue=null,n=US(t,i,n,r),IS(e),i=qg(),e!==null&&!Ye?(Yg(e,t,s),Ur(e,t,s)):(Wt&&i&&Jf(t),t.flags|=1,Je(e,t,n,s),t.child)}function Xv(e,t,n,i,r){if(da(t),t.stateNode===null){var s=oo,a=n.contextType;typeof a=="object"&&a!==null&&(s=dn(a)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Gm,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},Hg(t),a=n.contextType,s.context=typeof a=="object"&&a!==null?dn(a):oo,s.state=t.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(Qp(t,n,a,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(a=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),a!==s.state&&Gm.enqueueReplaceState(s,s.state,null),Wl(t,i,s,r),Xl(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,l=_a(n,o);s.props=l;var c=s.context,f=n.contextType;a=oo,typeof f=="object"&&f!==null&&(a=dn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==a)&&Bv(t,s,i,a),os=!1;var u=t.memoizedState;s.state=u,Wl(t,i,s,r),Xl(),c=t.memoizedState,o||u!==c||os?(typeof p=="function"&&(Qp(t,n,p,i),c=t.memoizedState),(l=os||Pv(t,n,l,i,u,c,a))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),s.props=i,s.state=c,s.context=a,i=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,Um(e,t),a=t.memoizedProps,f=_a(n,a),s.props=f,p=t.pendingProps,u=s.context,c=n.contextType,l=oo,typeof c=="object"&&c!==null&&(l=dn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==p||u!==l)&&Bv(t,s,i,l),os=!1,u=t.memoizedState,s.state=u,Wl(t,i,s,r),Xl();var d=t.memoizedState;a!==p||u!==d||os||e!==null&&e.dependencies!==null&&bf(e.dependencies)?(typeof o=="function"&&(Qp(t,n,o,i),d=t.memoizedState),(f=os||Pv(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&bf(e.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,d,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,d,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),s.props=i,s.state=d,s.context=l,i=f):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,Ja(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=ma(t,e.child,null,r),t.child=ma(t,null,n,r)):Je(e,t,n,r),t.memoizedState=s.state,e=t.child):e=Ur(e,t,r),e}function Wv(e,t,n,i){return fa(),t.flags|=256,Je(e,t,n,i),t.child}var Wm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qm(e){return{baseLanes:e,cachePool:wS()}}function Ym(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ii),e}function vM(e,t,n){var i=t.pendingProps,r=!1,s=(t.flags&128)!==0,a;if((a=s)||(a=e!==null&&e.memoizedState===null?!1:(mn.current&2)!==0),a&&(r=!0,t.flags&=-129),a=(t.flags&32)!==0,t.flags&=-33,e===null){if(Wt){if(r?vs(t):xs(),(e=Te)?(e=yb(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ts!==null?{id:sr,overflow:ar}:null,retryLane:536870912,hydrationErrors:null},n=bS(e),n.return=t,t.child=n,an=t,Te=null)):e=null,e===null)throw As(t);return g0(e)?t.lanes=32:t.lanes=536870912,null}return s=i.children,i=i.fallback,r?(xs(),r=t.mode,s=nh({mode:"hidden",children:s},r),i=oa(i,r,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=qm(n),i.childLanes=Ym(e,a,n),t.memoizedState=Wm,Yl(null,i)):(vs(t),i0(t,s))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return Ow(e,t,s,a,i,l,o,n)}return r?(xs(),r=i.fallback,s=t.mode,o=e.child,l=o.sibling,i=Rr(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?r=Rr(l,r):(r=oa(r,s,n,null),r.flags|=2),r.return=t,i.return=t,i.sibling=r,t.child=i,Yl(null,i),i=t.child,r=e.child.memoizedState,r===null?r=qm(n):(s=r.cachePool,s!==null?(o=qe._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=wS(),r={baseLanes:r.baseLanes|n,cachePool:s}),i.memoizedState=r,i.childLanes=Ym(e,a,n),t.memoizedState=Wm,Yl(e.child,i)):(vs(t),n=e.child,e=n.sibling,n=Rr(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n)}function i0(e,t){return t=nh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function nh(e,t){return e=Wn(22,e,null,t),e.lanes=0,e}function zu(e,t,n){return ma(t,e.child,null,n),e=i0(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ow(e,t,n,i,r,s,a,o){if(n)return t.flags&256?(vs(t),t.flags&=-257,zu(e,t,o)):t.memoizedState!==null?(xs(),t.child=e.child,t.flags|=128,null):(xs(),s=r.fallback,a=t.mode,r=nh({mode:"visible",children:r.children},a),s=oa(s,a,o,null),s.flags|=2,r.return=t,s.return=t,r.sibling=s,t.child=r,ma(t,e.child,null,o),r=t.child,r.memoizedState=qm(o),r.childLanes=Ym(e,i,o),t.memoizedState=Wm,Yl(null,r));if(vs(t),g0(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(r=Error(tt(419)),r.stack="",r.digest=i,ic({value:r,source:null,stack:null})),zu(e,t,o)}if(Ye||ha(e,t,o,!1),i=(o&e.childLanes)!==0,Ye||i){if(ws.current!==null)return zu(e,t,o);if(i=xe,i!==null&&(r=Zx(i,o),r!==0&&r!==a.retryLane))throw a.retryLane=r,Ma(e,r),qn(i,e,r),n0;return yg(s)||zf(),zu(e,t,o)}return yg(s)?(t.flags|=192,t.child=e.child,null):(e=a.treeContext,Te=Ai(s.nextSibling),an=t,Wt=!0,gs=null,Ti=!1,e!==null&&TS(t,e),t=i0(t,r.children),t.flags|=134221824,t)}function qv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),$u(e.return,t,n)}function Yv(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Af(n)===null&&(t=e),e=e.sibling}return t}function Fu(e,t,n,i,r,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r,treeForkCount:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=r,a.treeForkCount=s)}function $p(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Zm(e,t,n){var i=t.pendingProps,r=i.revealOrder,s=i.tail;i=i.children;var a=mn.current;if(t.flags&128)return sc(t,a),null;var o=(a&2)!==0;if(o?(a=a&1|2,t.flags|=128):a&=1,sc(t,a),r==="backwards"&&e!==null?($p(e),Je(e,t,i,n),$p(e)):Je(e,t,i,n),i=Wt?nc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qv(e,n,t);else if(e.tag===19)qv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":n=Yv(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null,$p(t)),Fu(t,!0,r,null,s,i);break;case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Af(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Fu(t,!0,n,null,s,i);break;case"together":Fu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Yv(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Fu(t,!1,r,n,s,i)}return t.child}function Zv(e,t,n){var i=t.pendingProps;return fs(t,t.type,i.value),Je(e,t,i.children,n),t.child}function Ur(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Rs|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ha(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(tt(153));if(t.child!==null){for(e=t.child,n=Rr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Rr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function r0(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&bf(e)))}function Lw(e,t,n){switch(t.tag){case 3:mf(t,t.stateNode.containerInfo),fs(t,qe,e.memoizedState.cache),fa();break;case 27:case 5:Sm(t);break;case 4:mf(t,t.stateNode.containerInfo);break;case 10:fs(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,zm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return vs(t),t.flags|=128,null;i=ha(e,t,n,!1);var r=t.child.childLanes;return i||(n&r)!==0?vM(e,t,n):(vs(t),e=Ur(e,t,n),e!==null?e.sibling:null)}vs(t);break;case 19:if(t.flags&128)return Zm(e,t,n);if(r=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ha(e,t,n,!1),i=(n&t.childLanes)!==0),r){if(i)return Zm(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),sc(t,mn.current),i)break;return null;case 22:return t.lanes=0,yM(e,t,n,t.pendingProps);case 24:fs(t,qe,e.memoizedState.cache)}return Ur(e,t,n)}function xM(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ye=!0;else{if(!r0(e,n)&&(t.flags&128)===0)return Ye=!1,Lw(e,t,n);Ye=(e.flags&131072)!==0}else Ye=!1,Wt&&(t.flags&1048576)!==0&&ES(t,nc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=na(t.elementType),t.type=e,typeof e=="function")Pg(e)?(i=_a(e,i),t.tag=1,t=Xv(null,t,e,i,n)):(t.tag=0,t=Xm(null,t,e,i,n));else{if(e!=null){var r=e.$$typeof;if(r===bg){t.tag=11,t=Fv(null,t,e,i,n);break t}else if(r===Eg){t.tag=14,t=Vv(null,t,e,i,n);break t}else if(r===ir){t.tag=10,t.type=e,t=Zv(null,t,n);break t}}throw t=vm(e)||e,Error(tt(306,t,""))}}return t;case 0:return Xm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,r=_a(i,t.pendingProps),Xv(e,t,i,r,n);case 3:t:{if(mf(t,t.stateNode.containerInfo),e===null)throw Error(tt(387));i=t.pendingProps;var s=t.memoizedState;r=s.element,Um(e,t),Wl(t,i,null,n);var a=t.memoizedState;if(i=a.cache,fs(t,qe,i),i!==s.cache&&Lm(t,[qe],n,!0),Xl(),i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=Wv(e,t,i,n);break t}else if(i!==r){r=Ei(Error(tt(424)),t),ic(r),t=Wv(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Te=Ai(e.firstChild),an=t,Wt=!0,gs=null,Ti=!0,n=NS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(fa(),i===r){t=Ur(e,t,n);break t}Je(e,t,i,n)}t=t.child}return t;case 26:return Ja(e,t),e===null?(n=Sx(t.type,null,t.pendingProps,null))?t.memoizedState=n:Wt||(t.stateNode=cb(t.type,t.pendingProps,ms.current,t)):t.memoizedState=Sx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Sm(t),e===null&&Wt&&(i=t.stateNode=vb(t.type,t.pendingProps,ms.current),an=t,Ti=!0,r=Te,Ds(t.type)?(vg=r,Te=Ai(i.firstChild)):Te=r),Je(e,t,t.pendingProps.children,n),Ja(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Wt&&((r=i=Te)&&(i=TC(i,t.type,t.pendingProps,Ti),i!==null?(t.stateNode=i,an=t,Te=Ai(i.firstChild),Ti=!1,r=!0):r=!1),r||As(t)),Sm(t),r=t.type,s=t.pendingProps,a=e!==null?e.memoizedProps:null,i=s.children,mg(r,s)?i=null:a!==null&&mg(r,a)&&(t.flags|=32),t.memoizedState!==null&&(r=Wg(e,t,Mw,null,null,n),Oo._currentValue=r),Ja(e,t),Je(e,t,i,n),t.child;case 6:return e===null&&Wt&&((e=n=Te)&&(n=AC(n,t.pendingProps,Ti),n!==null?(t.stateNode=n,an=t,Te=null,e=!0):e=!1),e||As(t)),null;case 13:return vM(e,t,n);case 4:return mf(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ma(t,null,i,n):Je(e,t,i,n),t.child;case 11:return Fv(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Ja(e,t),Je(e,t,i,n),t.child;case 8:return Je(e,t,t.pendingProps.children,n),t.child;case 12:return Je(e,t,t.pendingProps.children,n),t.child;case 10:return Zv(e,t,n);case 9:return r=t.type._context,i=t.pendingProps.children,da(t),r=dn(r),i=i(r),t.flags|=1,Je(e,t,i,n),t.child;case 14:return Vv(e,t,t.type,t.pendingProps,n);case 15:return _M(e,t,t.type,t.pendingProps,n);case 19:return Zm(e,t,n);case 31:return Dw(e,t,n);case 22:return yM(e,t,n,t.pendingProps);case 24:return da(t),i=dn(qe),e===null?(r=Fg(),r===null&&(r=xe,s=zg(),r.pooledCache=s,s.refCount++,s!==null&&(r.pooledCacheLanes|=n),r=s),t.memoizedState={parent:i,cache:r},Hg(t),fs(t,qe,r)):((e.lanes&n)!==0&&(Um(e,t),Wl(t,null,null,n),Xl()),r=e.memoizedState,s=t.memoizedState,r.parent!==i?(r={parent:i,cache:i},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),fs(t,qe,i)):(i=s.cache,fs(t,qe,i),i!==r.cache&&Lm(t,[qe],n,!0))),Je(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Wt&&Jf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Ja(e,t),Je(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(tt(156,t.tag))}function Ar(e){e.flags|=4}function tm(e,t,n,i,r){var s;if((s=(e.mode&32)!==0)&&(s=n===null?Ex(t,i):Ex(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(KM())e.flags|=8192;else throw ca=Ef,Vg}else e.flags&=-16777217}function Kv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!bb(t))if(KM())e.flags|=8192;else throw ca=Ef,Vg}function Vu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Wx():536870912,e.lanes|=t,Ao|=t)}function Nl(e,t){if(!Wt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ee(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&1206910976,i|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Iw(e,t,n){var i=t.pendingProps;switch(Bg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(t),null;case 1:return Ee(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Nr(qe),Mo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Za(t)?Ar(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Kp())),Ee(t),null;case 26:var r=t.type,s=t.memoizedState;return e===null?(Ar(t),s!==null?(Ee(t),Kv(t,s)):(Ee(t),tm(t,r,null,i,n))):s?s!==e.memoizedState?(Ar(t),Ee(t),Kv(t,s)):(Ee(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ar(t),Ee(t),tm(t,r,e,i,n)),null;case 27:if(gf(t),n=ms.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ar(t);else{if(!i){if(t.stateNode===null)throw Error(tt(166));return Ee(t),t.subtreeFlags&=-33554433,null}e=or.current,Za(t)?Mv(t,e):(e=vb(r,i,n),t.stateNode=e,Ar(t))}return Ee(t),t.subtreeFlags&=-33554433,null;case 5:if(gf(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ar(t);else{if(!i){if(t.stateNode===null)throw Error(tt(166));return Ee(t),t.subtreeFlags&=-33554433,null}if(s=or.current,Za(t))Mv(t,s);else{var a=cc(ms.current);switch(s){case 1:s=a.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:s=a.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":s=a.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":s=a.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":s=a.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?a.createElement("select",{is:i.is}):a.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?a.createElement(r,{is:i.is}):a.createElement(r)}}s[hn]=t,s[Zn]=i;t:for(a=t.child;a!==null;){if(a.tag===5||a.tag===6)s.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break t;for(;a.sibling===null;){if(a.return===null||a.return===t)break t;a=a.return}a.sibling.return=a.return,a=a.sibling}t.stateNode=s;t:switch(gn(s,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ar(t)}}return Ee(t),t.subtreeFlags&=-33554433,tm(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ar(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(tt(166));if(e=ms.current,Za(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,r=an,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[hn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||ob(e.nodeValue,n)),e||As(t,!0)}else e=cc(e).createTextNode(i),e[hn]=t,t.stateNode=e}return Ee(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Za(t),n!==null){if(e===null){if(!i)throw Error(tt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(557));e[hn]=t}else fa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ee(t),e=!1}else n=Kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ei(t),t):(ei(t),null);if((t.flags&128)!==0)throw Error(tt(558))}return Ee(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Za(t),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(tt(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(tt(317));r[hn]=t}else fa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ee(t),r=!1}else r=Kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(ei(t),t):(ei(t),null)}return ei(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==r&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Vu(t,t.updateQueue),Ee(t),null);case 4:return Mo(),e===null&&d0(t.stateNode.containerInfo),t.flags|=67108864,Ee(t),null;case 10:return Nr(t.type),Ee(t),null;case 19:if(kg(t),i=t.memoizedState,i===null)return Ee(t),null;if(r=(t.flags&128)!==0,s=i.rendering,s===null)if(r)Nl(i,!1);else{if(Ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Af(e),s!==null){for(t.flags|=128,Nl(i,!1),e=s.updateQueue,t.updateQueue=e,Vu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)MS(n,e),n=n.sibling;return sc(t,mn.current&1|2),Wt&&wr(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&ri()>Pf&&(t.flags|=128,r=!0,Nl(i,!1),t.lanes=4194304)}else{if(!r)if(e=Af(s),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Vu(t,e),Nl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!Wt)return Ee(t),null}else 2*ri()-i.renderingStartTime>Pf&&n!==536870912&&(t.flags|=128,r=!0,Nl(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ri(),e.sibling=null,s=mn.current,s=r?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Wt?sc(t,s):(n=s,Ae(_n,t),Ae(mn,n),En===null&&(En=t)),Wt&&wr(t,i.treeForkCount),e}return Ee(t),null;case 22:case 23:return ei(t),Gg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ee(t),t.subtreeFlags&6&&(t.flags|=8192)):Ee(t),n=t.updateQueue,n!==null&&Vu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&pn(la),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Nr(qe),Ee(t),null;case 25:return null;case 30:return t.flags|=33554432,Ee(t),null}throw Error(tt(156,t.tag))}function Uw(e,t){switch(Bg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Nr(qe),Mo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return gf(t),null;case 31:if(t.memoizedState!==null){if(ei(t),t.alternate===null)throw Error(tt(340));fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ei(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(tt(340));fa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return kg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Mo(),null;case 10:return Nr(t.type),null;case 22:case 23:return ei(t),Gg(),e!==null&&pn(la),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Nr(qe),null;case 25:return null;default:return null}}function SM(e,t){switch(Bg(t),t.tag){case 3:Nr(qe),Mo();break;case 26:case 27:case 5:gf(t);break;case 4:Mo();break;case 31:t.memoizedState!==null&&ei(t);break;case 13:ei(t);break;case 19:kg(t);break;case 10:Nr(t.type);break;case 22:case 23:ei(t),Gg(),e!==null&&pn(la);break;case 24:Nr(qe)}}function Mc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){i=void 0;var s=n.create,a=n.inst;i=s(),a.destroy=i}n=n.next}while(n!==r)}}catch(o){ge(t,t.return,o)}}function Cs(e,t,n){try{var i=t.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var s=r.next;i=s;do{if((i.tag&e)===e){var a=i.inst,o=a.destroy;if(o!==void 0){a.destroy=void 0,r=t;var l=n,c=o;try{c()}catch(f){ge(r,l,f)}}}i=i.next}while(i!==s)}}catch(f){ge(t,t.return,f)}}function MM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{OS(t,n)}catch(i){ge(e,e.return,i)}}}function bM(e,t,n){n.props=_a(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ge(e,t,i)}}function er(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var r=e.stateNode,s=Or(e.memoizedProps,r);(r.ref===null||r.ref.name!==s)&&(r.ref=db(s)),i=r.ref;break;case 7:if(e.stateNode===null){var a=new ci(e);Yn(e.child,!1,bC,a,void 0,void 0),e.stateNode=a}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ge(e,t,o)}}function fn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(r){ge(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){ge(e,t,r)}else n.current=null}function Df(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)_b(e.stateNode,t[n])}function Jv(e){for(var t=e.return;t!==null&&(a0(t)&&_b(e.stateNode,t.stateNode),!s0(t));)t=t.return}function Zl(e){for(var t=e.return;t!==null&&(a0(t)&&EC(e.stateNode,t.stateNode),!s0(t));)t=t.return}function s0(e){return e.tag===5||e.tag===3||e.tag===27}function a0(e){return e&&e.tag===7&&e.stateNode!==null}function Km(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(r){ge(e,e.return,r)}}function em(e,t,n){try{var i=e.stateNode;sC(i,e.type,n,t),i[Zn]=t}catch(r){ge(e,e.return,r)}}function EM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ds(e.type)||e.tag===4}function nm(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||EM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ds(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Jm(e,t,n,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(r),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rr)),Df(e,i),re=!0;else if(r!==4&&(r===27&&(Df(e,i),i=null,Ds(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Jm(e,t,n,i),e=e.sibling;e!==null;)Jm(e,t,n,i),e=e.sibling}function Of(e,t,n,i){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?n.insertBefore(r,t):n.appendChild(r),Df(e,i),re=!0;else if(r!==4&&(r===27&&(Df(e,i),i=null,Ds(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Of(e,t,n,i),e=e.sibling;e!==null;)Of(e,t,n,i),e=e.sibling}function TM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);gn(t,i,n),t[hn]=e,t[Zn]=n}catch(s){ge(e,e.return,s)}}var Lf=!1,ni=null;function jv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Lf=!0)}var nr=null;function Qv(){var e=nr;return nr=null,e}var Xn=0;function zo(e,t,n,i,r){return Xn=0,AM(e.child,t,n,i,r)}function AM(e,t,n,i,r){for(var s=!1;e!==null;){if(e.tag===5){var a=e.stateNode;if(i!==null){var o=gg(a);i.push(o),o.view&&(s=!0)}else s||gg(a).view&&(s=!0);Lf=!0,ub(a,Xn===0?t:t+"_"+Xn,n),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||AM(e.child,t,n,i,r)&&(s=!0));e=e.sibling}return s}function cr(e,t){for(;e!==null;)e.tag===5?fb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||cr(e.child,t)),e=e.sibling}function sf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(sf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(tt(544));var n=t.name;t=zr(t.default,t.share),t!=="none"&&(zo(e,n,t,null,!1)||cr(e.child,!1))}e=e.sibling}}function jm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,r=Or(i,n),s=zr(i.default,n.paired?i.share:i.enter);s!=="none"?zo(e,r,s,null,!1)?(sf(e),n.paired||t||wo(e,i.onEnter)):cr(e.child,!1):sf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jm(e,t),e=e.sibling;else sf(e)}function Qm(e){if(ni!==null&&ni.size!==0){var t=ni;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var r=t.get(i);if(r!==void 0){var s=zr(n.default,n.share);if(s!=="none"&&(zo(e,i,s,null,!1)?(s=e.stateNode,r.paired=s,s.paired=r,wo(e,n.onShare)):cr(e.child,!1)),t.delete(i),t.size===0)break}}}Qm(e)}e=e.sibling}}}function $m(e){if(e.tag===30){var t=e.memoizedProps,n=Or(t,e.stateNode),i=ni!==null?ni.get(n):void 0,r=zr(t.default,i!==void 0?t.share:t.exit);r!=="none"&&(zo(e,n,r,null,!1)?i!==void 0?(r=e.stateNode,i.paired=r,r.paired=i,ni.delete(n),wo(e,t.onShare)):wo(e,t.onExit):cr(e.child,!1)),ni!==null&&Qm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$m(e),e=e.sibling;else ni!==null&&Qm(e)}function wM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Or(t,e.stateNode);t=zr(t.default,t.update),e.flags&=-5,t!=="none"&&zo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&wM(e);e=e.sibling}}function tg(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,cr(e.child,!1))}tg(e)}e=e.sibling}}function af(e){if(e.tag===30)e.stateNode.paired=null,cr(e.child,!1),tg(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)af(e),e=e.sibling;else tg(e)}function CM(e){for(e=e.child;e!==null;)e.tag===30?cr(e.child,!1):(e.subtreeFlags&33554432)!==0&&CM(e),e=e.sibling}function o0(e,t,n,i,r,s,a){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(s!==null&&Xn<s.length){var c=s[Xn],f=gg(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&ub(l,Xn===0?n:n+"_"+Xn,r),o&&(e.flags&4)!==0||(nr===null&&(nr=[]),nr.push(l,Xn===0?i:i+"_"+Xn,t.memoizedProps)),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&a?e.flags|=t.flags&32:o0(e,t.child,n,i,r,s,a)&&(o=!0));t=t.sibling}return o}function RM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,r=Or(n,i),s=zr(n.default,n.update);if(t){i=i.clones;var a=i===null?null:i.map(fC)}else a=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Xn=0,r=o0(i,o,r,r,s,a,!1),(e.flags&4)!==0&&r&&(t||wo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&RM(e,t);e=e.sibling}}var nn=!1,he=!1,Qi=!1,im=!1,$v=typeof WeakSet=="function"?WeakSet:Set,rn=null,$i=!1,zl=!1,If=!1,eg=!1;function Pw(e,t,n){if(e=e.containerInfo,dg=Lo,e=pS(e),Lg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var s=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{i.nodeType,a.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var _;u!==i||s!==0&&u.nodeType!==3||(l=o+s),u!==a||r!==0&&u.nodeType!==3||(c=o+r),u.nodeType===3&&(o+=u.nodeValue.length),(_=u.firstChild)!==null;)d=u,u=_;for(;;){if(u===e)break e;if(d===i&&++f===s&&(l=o),d===a&&++p===r&&(c=o),(_=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(pg={focusedElem:e,selectionRange:i},Lo=!1,n=(n&335544064)===n,rn=t,t=n?9270:1024;rn!==null;){if(e=rn,n&&(i=e.deletions,i!==null))for(s=0;s<i.length;s++)n&&$m(i[s]);if(e.alternate===null&&(e.flags&2)!==0)n&&jv(e),Hu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&$m(i),Hu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&jv(e),Hu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,rn=i):(n&&wM(e),Hu(n))}}ni=null}function Hu(e){for(;rn!==null;){var t=rn,n=e,i=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&i!==null){n=void 0,r=i.memoizedProps,i=i.memoizedState;var s=t.stateNode;try{var a=_a(t.type,r);n=s.getSnapshotBeforeUpdate(a,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){ge(t,t.return,o)}}break;case 3:if((r&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)_g(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":_g(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Or(i.memoizedProps,i.stateNode),r=t.memoizedProps,r=zr(r.default,r.update),r!=="none"&&zo(i,n,r,i.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(tt(163))}if(i=t.sibling,i!==null){i.return=t.return,rn=i;break}rn=t.return}}function NM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:tr(e,n),i&4&&Mc(5,n);break;case 1:if(tr(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(a){ge(n,n.return,a)}else{var r=_a(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(a){ge(n,n.return,a)}}i&64&&MM(n),i&512&&er(n,n.return);break;case 3:if(tr(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{OS(e,t)}catch(a){ge(n,n.return,a)}}break;case 27:t===null&&i&4&&TM(n);case 26:case 5:tr(e,n),t===null&&i&4&&Km(n),i&512&&er(n,n.return);break;case 12:tr(e,n);break;case 31:tr(e,n),i&4&&IM(e,n);break;case 13:tr(e,n),i&4&&UM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Zw.bind(null,n),wC(e,n))));break;case 22:if(i=n.memoizedState!==null||nn,!i){var s=t!==null&&t.memoizedState!==null||he;t=nn,r=he,nn=i,(he=s)&&!r?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Pi(e,n,i)):tr(e,n),nn=t,he=r}break;case 30:tr(e,n),i&512&&er(n,n.return);break;case 7:i&512&&er(n,n.return);default:tr(e,n)}}function ng(e,t){for(e=e.child;e!==null;)DM(e,t),e=e.sibling}function DM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var r=e.stateNode,s=e.memoizedProps.style,a=s!=null&&s.hasOwnProperty("display")?s.display:null;r.style.display=a==null||typeof a=="boolean"?"":(""+a).trim()}}catch(l){ge(e,e.return,l)}ig(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,re=!0}catch(l){ge(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?mx(o,!0):mx(e.stateNode,!1)}catch(l){ge(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&ng(e,t);break;default:ng(e,t)}}function ig(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:DM(n,i);break t;case 22:n.memoizedState===null&&ig(n,i);break t;default:ig(n,i)}}e=e.sibling}}function OM(e){var t=e.alternate;t!==null&&(e.alternate=null,OM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Xf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Le=null,Gn=!1;function Ui(e,t,n){for(n=n.child;n!==null;)LM(e,t,n),n=n.sibling}function LM(e,t,n){if(si&&typeof si.onCommitFiberUnmount=="function")try{si.onCommitFiberUnmount(mc,n)}catch{}switch(n.tag){case 26:he||fn(n,t),Ui(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!he&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:he||fn(n,t),Zl(n);var i=Le,r=Gn;Ds(n.type)&&(Le=n.stateNode,Gn=!1),Ui(e,t,n),xb(n.stateNode,n.type,n.memoizedProps),Le=i,Gn=r;break;case 5:he||fn(n,t),Zl(n);case 6:if(n.tag===6&&Zl(n),i=Le,r=Gn,Le=null,Ui(e,t,n),Le=i,Gn=r,Le!==null)if(Gn)try{(Le.nodeType===9?Le.body:Le.nodeName==="HTML"?Le.ownerDocument.body:Le).removeChild(n.stateNode),re=!0}catch(s){ge(n,t,s)}else try{Le.removeChild(n.stateNode),re=!0}catch(s){ge(n,t,s)}break;case 18:Le!==null&&(Gn?(e=Le,px(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Io(e)):px(Le,n.stateNode));break;case 4:i=Le,r=Gn,Le=n.stateNode.containerInfo,Gn=!0,Ui(e,t,n),Le=i,Gn=r;break;case 0:case 11:case 14:case 15:Cs(2,n,t),he||Cs(4,n,t),Ui(e,t,n);break;case 1:he||(fn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&bM(n,t,i)),Ui(e,t,n);break;case 21:Ui(e,t,n);break;case 22:he=(i=he)||n.memoizedState!==null,Ui(e,t,n),he=i;break;case 30:fn(n,t),Ui(e,t,n);break;case 7:he||fn(n,t),Ui(e,t,n);break;default:Ui(e,t,n)}}function IM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Io(e)}catch(n){ge(t,t.return,n)}}}function UM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Io(e)}catch(n){ge(t,t.return,n)}}function Bw(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new $v),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new $v),t;default:throw Error(tt(435,e.tag))}}function Gu(e,t){var n=Bw(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var r=Kw.bind(null,e,i);i.then(r,r)}})}function On(e,t,n){var i=t.deletions;if(i!==null)for(var r=0;r<i.length;r++){var s=i[r],a=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ds(l.type)){Le=l.stateNode,Gn=!1;break t}break;case 5:Le=l.stateNode,Gn=!1;break t;case 3:case 4:Le=l.stateNode.containerInfo,Gn=!0;break t}l=l.return}if(Le===null)throw Error(tt(160));LM(a,o,s),Le=null,Gn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)PM(t,e,n),t=t.sibling}var Bi=null;function PM(e,t,n){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var a=i[s];a.ref.impl=a.nextImpl}On(t,e,n),Ln(e),r&4&&(Cs(3,e,e.return),Mc(3,e),Cs(5,e,e.return));break;case 1:On(t,e,n),Ln(e),r&512&&(he||i===null||fn(i,i.return)),r&64&&nn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=Bi,On(t,e,n),Ln(e),r&512&&(he||i===null||fn(i,i.return)),r&4)if(r=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(nn)e.stateNode=cb(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,r=s.ownerDocument||s;e:switch(t){case"title":i=r.getElementsByTagName("title")[0],(!i||i[yc]||i[hn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(t),r.head.insertBefore(i,r.querySelector("head > title"))),gn(i,t,n),i[hn]=e,sn(i),t=i;break t;case"link":if(s=bx("link","href",r).get(t+(n.href||""))){for(a=0;a<s.length;a++)if(i=s[a],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(a,1);break e}}i=r.createElement(t),gn(i,t,n),r.head.appendChild(i);break;case"meta":if(s=bx("meta","content",r).get(t+(n.content||""))){for(a=0;a<s.length;a++)if(i=s[a],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(a,1);break e}}i=r.createElement(t),gn(i,t,n),r.head.appendChild(i);break;default:throw Error(tt(468,t))}i[hn]=e,sn(i),t=i}e.stateNode=t}else nn||xg(s,e.type,e.stateNode);else e.stateNode=Mx(s,n,e.memoizedProps);else r!==n?(r===null?(t=i.stateNode,t===null||he||t.parentNode.removeChild(t)):r.count--,n===null?nn||xg(s,e.type,e.stateNode):Mx(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&em(e,e.memoizedProps,i.memoizedProps);break;case 27:On(t,e,n),Ln(e),r&512&&(he||i===null||fn(i,i.return)),i!==null&&r&4&&em(e,e.memoizedProps,i.memoizedProps);break;case 5:if(s=Qi,Qi=!1,On(t,e,n),Qi=s,Ln(e),r&512&&(he||i===null||fn(i,i.return)),e.flags&32){t=e.stateNode;try{Eo(t,""),re=!0}catch(f){ge(e,e.return,f)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,em(e,t,i!==null?i.memoizedProps:t)),r&1024&&(im=!0);break;case 6:if(On(t,e,n),Ln(e),r&4){if(e.stateNode===null)throw Error(tt(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,re=!0}catch(f){ge(e,e.return,f)}}break;case 3:if(re=!1,uf=null,s=Bi,Bi=uc(t.containerInfo),On(t,e,n),Bi=s,Ln(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{Io(t.containerInfo)}catch(f){ge(e,e.return,f)}im&&(im=!1,BM(e)),re=!1;break;case 4:r=Qi,Qi=nn,i=sv(),s=Bi,Bi=uc(e.stateNode.containerInfo),On(t,e,n),Ln(e),Bi=s,re&&zl&&(If=!0),re=i,Qi=r;break;case 12:On(t,e,n),Ln(e);break;case 31:On(t,e,n),Ln(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Gu(e,t)));break;case 13:On(t,e,n),Ln(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(ih=ri()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Gu(e,t)));break;case 22:s=e.memoizedState!==null,a=i!==null&&i.memoizedState!==null;var o=nn,l=he,c=Qi;nn=o||s,Qi=c||s,he=l||a,On(t,e,n),he=l,Qi=c,nn=o,Ln(e),r&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||i===null||a||nn||he||(t=a||he,n=nn,i=he,nn=s||nn,he=t,ss(e,2),nn=n,he=i),!s&&Qi||ng(e,s)),r&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Gu(e,n))));break;case 19:On(t,e,n),Ln(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Gu(e,t)));break;case 30:r&512&&(he||i===null||fn(i,i.return)),r=sv(),s=zl,a=(n&335544064)===n,o=e.memoizedProps,zl=a&&zr(o.default,o.update)!=="none",On(t,e,n),Ln(e),a&&i!==null&&re&&(e.flags|=4),zl=s,re=r;break;case 21:break;case 7:r&512&&(he||i===null||fn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:On(t,e,n),Ln(e)}}function Ln(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(EM(i)){n=i;break}i=i.return}i=null;for(var r=e.return;r!==null;){if(a0(r)){var s=r.stateNode;i===null?i=[s]:i.push(s)}if(s0(r))break;r=r.return}var a=i;if(n==null)throw Error(tt(160));switch(n.tag){case 27:var o=n.stateNode,l=nm(e);Of(e,l,o,a);break;case 5:var c=n.stateNode;n.flags&32&&(Eo(c,""),n.flags&=-33);var f=nm(e);Of(e,f,c,a);break;case 3:case 4:var p=n.stateNode.containerInfo,u=nm(e);Jm(e,u,p,a);break;default:throw Error(tt(161))}}catch(d){ge(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function BM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;BM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Lo=!0,t.reset(),Lo=!1),e=e.sibling}}function Ka(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)zM(t,e),t=t.sibling;else RM(t,!1)}function zM(e,t){var n=e.alternate;if(n===null)jm(e,!1);else switch(e.tag){case 3:if(eg=$i=!1,Qv(),Ka(t,e),!$i&&!If){if(e=nr,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var r=e[i+1];fb(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),eg=!0}nr=null;break;case 5:Ka(t,e);break;case 4:i=$i,$i=!1,Ka(t,e),$i&&(If=!0),$i=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?jm(e,!1):Ka(t,e));break;case 30:i=$i,r=Qv(),$i=!1,Ka(t,e),$i&&(e.flags|=4);var s=e.memoizedProps,a=e.stateNode;t=Or(s,a),a=Or(n.memoizedProps,a);var o=zr(s.default,s.update);o==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Xn=0,t=o0(e,n,t,a,o,s,!0),Xn!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(wo(e,e.memoizedProps.onUpdate),nr=r):r!==null&&(r.push.apply(r,nr),nr=r),$i=(e.flags&32)!==0?!0:i;break;default:Ka(t,e)}}function tr(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)NM(e,t.alternate,t),t=t.sibling}function ss(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Cs(4,n,n.return),ss(n,i);break;case 1:fn(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&bM(n,n.return,r),ss(n,i);break;case 27:(i&2)!==0&&xb(n.stateNode,n.type,n.memoizedProps);case 5:fn(n,n.return),n.tag!==5&&n.tag!==27||Zl(n),ss(n,i);break;case 6:Zl(n);break;case 26:fn(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||he||r.parentNode.removeChild(r),ss(n,i);break;case 22:n.memoizedState===null&&ss(n,i);break;case 30:fn(n,n.return),ss(n,i);break;case 7:fn(n,n.return);default:ss(n,i)}e=e.sibling}}function Pi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,r=e,s=t,a=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:Pi(r,s,n),Mc(4,s);break;case 1:if(Pi(r,s,n),i=s,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(f){ge(i,i.return,f)}if(i=s,r=i.updateQueue,r!==null){var l=i.stateNode;try{var c=r.shared.hiddenCallbacks;if(c!==null)for(r.shared.hiddenCallbacks=null,r=0;r<c.length;r++)DS(c[r],l)}catch(f){ge(i,i.return,f)}}o&&a&64&&MM(s),er(s,s.return);break;case 27:(n&2)!==0&&TM(s);case 5:s.tag!==5&&s.tag!==27||Jv(s),Pi(r,s,n),o&&i===null&&a&4&&Km(s),er(s,s.return);break;case 6:Jv(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||nn||xg(uc(l.ownerDocument),s.type,l),Pi(r,s,n),o&&i===null&&a&4&&Km(s),er(s,s.return);break;case 12:Pi(r,s,n);break;case 31:Pi(r,s,n),o&&a&4&&IM(r,s);break;case 13:Pi(r,s,n),o&&a&4&&UM(r,s);break;case 22:s.memoizedState===null&&Pi(r,s,n),er(s,s.return);break;case 30:Pi(r,s,n),er(s,s.return);break;case 7:er(s,s.return);default:Pi(r,s,n)}t=t.sibling}}function l0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&xc(n))}function c0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&xc(e))}function vi(e,t,n,i){var r=(n&335544064)===n;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)FM(e,t,n,i),t=t.sibling;else r&&CM(t)}function FM(e,t,n,i){var r=(n&335544064)===n;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&af(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:vi(e,t,n,i),s&2048&&Mc(9,t);break;case 1:vi(e,t,n,i);break;case 3:vi(e,t,n,i),r&&eg&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&xc(s)));break;case 12:if(s&2048){vi(e,t,n,i),s=t.stateNode;try{var a=t.memoizedProps,o=a.id,l=a.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(c){ge(t,t.return,c)}}else vi(e,t,n,i);break;case 31:vi(e,t,n,i);break;case 13:vi(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState!==null?(r&&o!==null&&o.memoizedState===null&&af(o),a._visibility&2?vi(e,t,n,i):Kl(e,t)):(r&&o!==null&&o.memoizedState!==null&&af(t),a._visibility&2?vi(e,t,n,i):(a._visibility|=2,ja(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),s&2048&&l0(o,t);break;case 24:vi(e,t,n,i),s&2048&&c0(t.alternate,t);break;case 30:r&&(s=t.alternate,s!==null&&(cr(s.child,!0),cr(t.child,!0))),vi(e,t,n,i);break;default:vi(e,t,n,i)}}function ja(e,t,n,i,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,a=t,o=n,l=i,c=a.flags;switch(a.tag){case 0:case 11:case 15:ja(s,a,o,l,r),Mc(8,a);break;case 23:break;case 22:var f=a.stateNode;a.memoizedState!==null?f._visibility&2?ja(s,a,o,l,r):Kl(s,a):(f._visibility|=2,ja(s,a,o,l,r)),r&&c&2048&&l0(a.alternate,a);break;case 24:ja(s,a,o,l,r),r&&c&2048&&c0(a.alternate,a);break;default:ja(s,a,o,l,r)}t=t.sibling}}function Kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,r=i.flags;switch(i.tag){case 22:Kl(n,i),r&2048&&l0(i.alternate,i);break;case 24:Kl(n,i),r&2048&&c0(i.alternate,i);break;default:Kl(n,i)}t=t.sibling}}var ia=8192;function ta(e,t,n){if(e.subtreeFlags&ia)for(e=e.child;e!==null;)VM(e,t,n),e=e.sibling}function VM(e,t,n){switch(e.tag){case 26:ta(e,t,n),e.flags&ia&&(e.memoizedState!==null?HC(n,Bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Tx(n,e)));break;case 5:ta(e,t,n),e.flags&ia&&(e=e.stateNode,(t&335544128)===t&&Tx(n,e));break;case 3:case 4:var i=Bi;Bi=uc(e.stateNode.containerInfo),ta(e,t,n),Bi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ia,ia=16777216,ta(e,t,n),ia=i):ta(e,t,n));break;case 30:if((e.flags&ia)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var r=e.stateNode;r.paired=null,ni===null&&(ni=new Map),ni.set(i,r)}ta(e,t,n);break;default:ta(e,t,n)}}function HM(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Dl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,kM(i,e)}HM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)GM(e),e=e.sibling}function GM(e){switch(e.tag){case 0:case 11:case 15:Dl(e),e.flags&2048&&Cs(9,e,e.return);break;case 3:Dl(e);break;case 12:Dl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,of(e)):Dl(e);break;default:Dl(e)}}function of(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,kM(i,e)}HM(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Cs(8,t,t.return),of(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,of(t));break;default:of(t)}e=e.sibling}}function kM(e,t){for(;rn!==null;){var n=rn;switch(n.tag){case 0:case 11:case 15:Cs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:xc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,rn=i;else t:for(n=e;rn!==null;){i=rn;var r=i.sibling,s=i.return;if(OM(i),i===n){rn=null;break t}if(r!==null){r.return=s,rn=r;break t}rn=s}}}var zw={getCacheForType:function(e){var t=dn(qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return dn(qe).controller.signal}},Fw=typeof WeakMap=="function"?WeakMap:Map,ce=0,xe=null,Yt=null,jt=0,pe=0,$n=null,hs=!1,Fo=!1,u0=!1,Pr=0,Ve=0,Rs=0,ua=0,Uf=0,ii=0,Ao=0,Jl=null,kn=null,rg=!1,ih=0,XM=0,Pf=1/0,Bf=null,Ss=null,Be=0,Fi=null,ya=null,lr=0,sg=0,ag=null,WM=null,vo=null,xo=null,So=null,jl=0,lf=null;function oi(){return(ce&2)!==0&&jt!==0?jt&-jt:Lt.T!==null?h0():Kx()}function qM(){if(ii===0)if((jt&536870912)===0||Wt){var e=Ru;Ru<<=1,(Ru&3932160)===0&&(Ru=262144),ii=e}else ii=536870912;return e=_n.current,e!==null&&(e.flags|=32),ii}function wo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=db(Or(e.memoizedProps,n))),xo===null&&(xo=[]),xo.push(t.bind(null,i))}}function qn(e,t,n){(e===xe&&(pe===2||pe===9)||e.cancelPendingCommit!==null)&&(Co(e,0),ds(e,jt,ii,!1)),_c(e,n),((ce&2)===0||e!==xe)&&(e===xe&&((ce&2)===0&&(ua|=n),Ve===4&&ds(e,jt,ii,!1)),fr(e))}function YM(e,t,n){if((ce&6)!==0)throw Error(tt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||gc(e,t),r=i?Gw(e,t):rm(e,t,!0),s=i;do{if(r===0){Fo&&!i&&ds(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!Vw(n)){r=rm(e,t,!1),s=!1;continue}if(r===2){if(s=t,e.errorRecoveryDisabledLanes&s)var a=0;else a=e.pendingLanes&-536870913,a=a!==0?a:a&536870912?536870912:0;if(a!==0){t=a;t:{var o=e;r=Jl;var l=o.current.memoizedState.isDehydrated;if(l&&(Co(o,a).flags|=256),a=rm(o,a,!1),a!==2&&a!==6){if(u0&&!l){o.errorRecoveryDisabledLanes|=s,ua|=s,r=4;break t}s=kn,kn=r,s!==null&&(kn===null?kn=s:kn.push.apply(kn,s))}r=a}if(s=!1,r!==2)continue}}if(r===1){Co(e,0),ds(e,t,0,!0);break}t:{switch(i=e,s=r,s){case 0:case 1:throw Error(tt(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ds(i,t,ii,!hs);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(tt(329))}if((t&62914560)===t&&(r=ih+300-ri(),10<r)){if(ds(i,t,ii,!hs),kf(i,0,!0)!==0)break t;lr=t,i.timeoutHandle=p0(tx.bind(null,i,n,kn,Bf,rg,t,ii,ua,Ao,hs,s,"Throttled",-0,0),r);break t}tx(i,n,kn,Bf,rg,t,ii,ua,Ao,hs,s,null,-0,0)}}break}while(!0);fr(e)}function tx(e,t,n,i,r,s,a,o,l,c,f,p,u,d){e.timeoutHandle=-1;var _=t.subtreeFlags,M=(s&335544064)===s;if(p=null,(M||_&8192||(_&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rr},ni=null,VM(t,s,p),M&&(_=p,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(_.count++,_.waitingForViewTransition=!0,_=fc.bind(_),M.finished.then(_,_))),_=(s&62914560)===s?ih-ri():(s&4194048)===s?XM-ri():0,_=GC(p,_),_!==null)){lr=s,e.cancelPendingCommit=_(nx.bind(null,e,t,s,n,i,r,a,o,l,c,f,p,null,u,d)),ds(e,s,a,!c);return}nx(e,t,s,n,i,r,a,o,l,c,f,p)}function Vw(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!li(s(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ds(e,t,n,i){t=Xx(e,t),t&=~Uf,t&=~ua,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var r=t;0<r;){var s=31-ai(r),a=1<<s;i[s]=-1,r&=~a}n!==0&&qx(e,n,t)}function rh(){return(ce&6)===0?(bc(0,!1),!1):!0}function f0(){if(Yt!==null){if(pe===0)var e=Yt.return;else e=Yt,Cr=ba=null,Zg(e),go=null,rc=0,e=Yt;for(;e!==null;)SM(e.alternate,e),e=e.return;Yt=null}}function Co(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,lC(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),lr=0,f0(),xe=e,Yt=n=Rr(e.current,null),jt=t,pe=0,$n=null,hs=!1,Fo=gc(e,t),u0=!1,Ao=ii=Uf=ua=Rs=Ve=0,kn=Jl=null,rg=!1,Pr=Xx(e,t),Zf(),n}function ZM(e,t){kt=null,Lt.H=Rf,t===Bo||t===jf?(t=wv(),pe=3):t===Vg?(t=wv(),pe=4):pe=t===n0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$n=t,Yt===null&&(Ve=1,Nf(e,Ei(t,e.current)))}function KM(){var e=_n.current;return e===null?!0:(jt&4194048)===jt?En===null:(jt&62914560)===jt||(jt&536870912)!==0?e===En:!1}function JM(){var e=Lt.H;return Lt.H=Rf,e===null?Rf:e}function jM(){var e=Lt.A;return Lt.A=zw,e}function zf(){Ve=4,hs||(jt&4194048)!==jt&&_n.current!==null||(Fo=!0),(Rs&134217727)===0&&(ua&134217727)===0||xe===null||ds(xe,jt,ii,!1)}function rm(e,t,n){var i=ce;ce|=2;var r=JM(),s=jM();(xe!==e||jt!==t)&&(Bf=null,Co(e,t)),t=!1;var a=Ve;t:do try{if(pe!==0&&Yt!==null){var o=Yt,l=$n;switch(pe){case 8:f0(),a=6;break t;case 3:case 2:case 9:case 6:_n.current===null&&(t=!0);var c=pe;if(pe=0,$n=null,uo(e,o,l,c),n&&Fo){a=0;break t}break;default:c=pe,pe=0,$n=null,uo(e,o,l,c)}}Hw(),a=Ve;break}catch(f){ZM(e,f)}while(!0);return t&&e.shellSuspendCounter++,Cr=ba=null,ce=i,Lt.H=r,Lt.A=s,Yt===null&&(xe=null,jt=0,Zf()),a}function Hw(){for(;Yt!==null;)QM(Yt)}function Gw(e,t){var n=ce;ce|=2;var i=JM(),r=jM();xe!==e||jt!==t?(Bf=null,Pf=ri()+500,Co(e,t)):Fo=gc(e,t);t:do try{if(pe!==0&&Yt!==null){t=Yt;var s=$n;e:switch(pe){case 1:pe=0,$n=null,uo(e,t,s,1);break;case 2:case 9:if(Av(s)){pe=0,$n=null,ex(t);break}t=function(){pe!==2&&pe!==9||xe!==e||(pe=7),fr(e)},s.then(t,t);break t;case 3:pe=7;break t;case 4:pe=5;break t;case 7:Av(s)?(pe=0,$n=null,ex(t)):(pe=0,$n=null,uo(e,t,s,7));break;case 5:var a=null;switch(Yt.tag){case 26:a=Yt.memoizedState;case 5:case 27:var o=Yt;if(a?bb(a):o.stateNode.complete){pe=0,$n=null;var l=o.sibling;if(l!==null)Yt=l;else{var c=o.return;c!==null?(Yt=c,sh(c)):Yt=null}break e}}pe=0,$n=null,uo(e,t,s,5);break;case 6:pe=0,$n=null,uo(e,t,s,6);break;case 8:f0(),Ve=6;break t;default:throw Error(tt(462))}}kw();break}catch(f){ZM(e,f)}while(!0);return Cr=ba=null,Lt.H=i,Lt.A=r,ce=n,Yt!==null?0:(xe=null,jt=0,Zf(),Ve)}function kw(){for(;Yt!==null&&!aA();)QM(Yt)}function QM(e){var t=xM(e.alternate,e,Pr);e.memoizedProps=e.pendingProps,t===null?sh(e):Yt=t}function ex(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=kv(n,t,t.pendingProps,t.type,void 0,jt);break;case 11:t=kv(n,t,t.pendingProps,t.type.render,t.ref,jt);break;case 5:Zg(t);var i=t;i===an&&(Wt?(Mf(i),i.tag===5&&i.stateNode!=null&&(Te=i.stateNode)):(Mf(i),Wt=!0));default:SM(n,t),t=Yt=MS(t,Pr),t=xM(n,t,Pr)}e.memoizedProps=e.pendingProps,t===null?sh(e):Yt=t}function uo(e,t,n,i){Cr=ba=null,Zg(t),go=null,rc=0;var r=t.return;try{if(Nw(e,r,t,n,jt)){Ve=1,Nf(e,Ei(n,e.current)),Yt=null;return}}catch(s){if(r!==null)throw Yt=r,s;Ve=1,Nf(e,Ei(n,e.current)),Yt=null;return}t.flags&32768?(Wt||i===1?e=!0:Fo||(jt&536870912)!==0?e=!1:(hs=e=!0,(i===2||i===9||i===3||i===6)&&(i=_n.current,i!==null&&i.tag===13&&(i.flags|=16384))),$M(t,e)):sh(t)}function sh(e){var t=e;do{if((t.flags&32768)!==0){$M(t,hs);return}e=t.return;var n=Iw(t.alternate,t,Pr);if(n!==null){Yt=n;return}if(t=t.sibling,t!==null){Yt=t;return}Yt=t=e}while(t!==null);Ve===0&&(Ve=5)}function $M(e,t){do{var n=Uw(e.alternate,e);if(n!==null){n.flags&=32767,Yt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Yt=e;return}Yt=e=n}while(e!==null);Ve=6,Yt=null}function nx(e,t,n,i,r,s,a,o,l,c,f,p){e.cancelPendingCommit=null;do ah();while(Be!==0);if((ce&6)!==0)throw Error(tt(327));if(t!==null){if(t===e.current)throw Error(tt(177));e===xe&&(Yt=xe=null,jt=0),ya=t,Fi=e,lr=n,ag=r,WM=i,Xw(e,t,n,a,o,l,p)}}function Xw(e,t,n,i,r,s,a){var o=t.lanes|t.childLanes;if(sg=o,o|=Ig,gA(e,n,o,i,r,s),xo=null,(n&335544064)===n?(So=yw(e),i=10262):(So=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Jw(_f,function(){return ug(),null})):(e.callbackNode=null,e.callbackPriority=0),Lf=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Lt.T,Lt.T=null,r=ue.p,ue.p=2,s=ce,ce|=4;try{Pw(e,t,n)}finally{ce=s,ue.p=r,Lt.T=i}}Be=1,Lf?vo=pC(a,e.containerInfo,So,og,lg,qw,cg,ug,Ww,null,null):(og(),lg(),cg())}function Ww(e){if(Be!==0){var t=Fi.onRecoverableError;t(e,{componentStack:null})}}function qw(){Be===3&&(Be=0,zM(ya,Fi),Be=4)}function og(){if(Be===1){Be=0;var e=Fi,t=ya,n=lr,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Lt.T,Lt.T=null;var r=ue.p;ue.p=2;var s=ce;ce|=4;try{zl=If=!1,PM(t,e,n),n=pg;var a=pS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(a!==o&&o&&o.ownerDocument&&dS(o.ownerDocument.documentElement,o)){if(l!==null&&Lg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),_=o.textContent.length,M=Math.min(l.start,_),g=l.end===void 0?M:Math.min(l.end,_);!d.extend&&M>g&&(a=g,g=M,M=a);var h=yv(o,M),m=yv(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var x=p.createRange();x.setStart(h.node,h.offset),d.removeAllRanges(),M>g?(d.addRange(x),d.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),d.addRange(x))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var v=p[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Lo=!!dg,pg=dg=null}finally{ce=s,ue.p=r,Lt.T=i}}e.current=t,Be=2}}function lg(){if(Be===2){Be=0;var e=Fi,t=ya,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Lt.T,Lt.T=null;var i=ue.p;ue.p=2;var r=ce;ce|=4;try{NM(e,t.alternate,t)}finally{ce=r,ue.p=i,Lt.T=n}}Be=3}}function cg(){if(Be===4||Be===3){Be=0;var e=vo;vo=null,oA();var t=Fi,n=ya,i=lr,r=WM,s=(i&335544064)===i?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?Be=5:(Be=0,ya=Fi=null,tb(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(Ss=null),wg(i),n=n.stateNode,si&&typeof si.onCommitFiberRoot=="function")try{si.onCommitFiberRoot(mc,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=Lt.T,s=ue.p,ue.p=2,Lt.T=null;try{for(var a=t.onRecoverableError,o=0;o<r.length;o++){var l=r[o];a(l.value,{componentStack:l.stack})}}finally{Lt.T=n,ue.p=s}}if(r=xo,a=So,So=null,r!==null&&(xo=null,a===null&&(a=[]),e!==null))for(l=0;l<r.length;l++)n=(0,r[l])(a),n!==void 0&&e.finished.finally(n);(lr&3)!==0&&ah(),fr(t),s=t.pendingLanes,(i&261930)!==0&&(s&42)!==0?t===lf?jl++:(jl=0,lf=t):(jl=0,lf=null),bc(0,!1)}}function tb(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,xc(t)))}function ah(){return vo!==null&&(vo.skipTransition(),vo=null),og(),lg(),cg(),ug()}function ug(){if(Be!==5)return!1;var e=Fi,t=sg;sg=0;var n=wg(lr),i=Lt.T,r=ue.p;try{ue.p=32>n?32:n,Lt.T=null,n=ag,ag=null;var s=Fi,a=lr;if(Be=0,ya=Fi=null,lr=0,(ce&6)!==0)throw Error(tt(331));var o=ce;if(ce|=4,GM(s.current),FM(s,s.current,a,n),ce=o,bc(0,!1),si&&typeof si.onPostCommitFiberRoot=="function")try{si.onPostCommitFiberRoot(mc,s)}catch{}return!0}finally{ue.p=r,Lt.T=i,tb(e,t)}}function ix(e,t,n){t=Ei(n,t),t=km(e.stateNode,t,2),e=ys(e,t,2),e!==null&&(_c(e,2),fr(e))}function ge(e,t,n){if(e.tag===3)ix(e,e,n);else for(;t!==null;){if(t.tag===3){ix(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ss===null||!Ss.has(i))){e=Ei(n,e),n=mM(2),i=ys(t,n,2),i!==null&&(gM(n,i,t,e),_c(i,2),fr(i));break}}t=t.return}}function sm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Fw;var r=new Set;i.set(t,r)}else r=i.get(t),r===void 0&&(r=new Set,i.set(t,r));r.has(n)||(u0=!0,r.add(n),e=Yw.bind(null,e,t,n),t.then(e,e))}function Yw(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,xe===e&&(jt&n)===n&&((Ve===4||Ve===3&&(jt&62914560)===jt&&300>ri()-ih)&&(ce&2)===0?Co(e,0):Uf|=n,Ao===jt&&(Ao=0)),fr(e)}function eb(e,t){t===0&&(t=Wx()),e=Ma(e,t),e!==null&&(_c(e,t),fr(e))}function Zw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),eb(e,n)}function Kw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(tt(314))}i!==null&&i.delete(t),eb(e,n)}function Jw(e,t){return Tg(e,t)}var Ro=null,Qa=null,fg=!1,Ff=!1,am=!1,ps=0;function fr(e){e!==Qa&&e.next===null&&(Qa===null?Ro=Qa=e:Qa=Qa.next=e),Ff=!0,fg||(fg=!0,Qw())}function bc(e,t){if(!am&&Ff){am=!0;do for(var n=!1,i=Ro;i!==null;){if(!t)if(e!==0){var r=i.pendingLanes;if(r===0)var s=0;else{var a=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-ai(42|e)+1)-1,s&=r&~(a&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,rx(i,s))}else s=jt,s=kf(i,i===xe?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(s&3)===0||gc(i,s)||(n=!0,rx(i,s));i=i.next}while(n);am=!1}}function jw(){nb()}function nb(){Ff=fg=!1;var e=0;ps!==0&&oC()&&(e=ps);for(var t=ri(),n=null,i=Ro;i!==null;){var r=i.next,s=ib(i,t);s===0?(i.next=null,n===null?Ro=r:n.next=r,r===null&&(Qa=n)):(n=i,(e!==0||(s&3)!==0)&&(Ff=!0)),i=r}Be!==0&&Be!==5||bc(e,!1),ps!==0&&(ps=0)}function ib(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var a=31-ai(s),o=1<<a,l=r[a];l===-1?((o&n)===0||(o&i)!==0)&&(r[a]=mA(o,t)):l<=t&&(e.expiredLanes|=o),s&=~o}if(t=xe,n=jt,n=kf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(pe===2||pe===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&zp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||gc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&zp(i),wg(n)){case 2:case 8:n=Gx;break;case 32:n=_f;break;case 268435456:n=kx;break;default:n=_f}return i=rb.bind(null,e),n=Tg(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&zp(i),e.callbackPriority=2,e.callbackNode=null,2}function rb(e,t){if(Be!==0&&Be!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ah()&&e.callbackNode!==n)return null;var i=jt;return i=kf(e,e===xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(YM(e,i,t),ib(e,ri()),e.callbackNode!=null&&e.callbackNode===n?rb.bind(null,e):null)}function rx(e,t){if(ah())return null;YM(e,t,!0)}function Qw(){cC(function(){(ce&6)!==0?Tg(Hx,jw):nb()})}function h0(){if(ps===0){var e=pa;e===0&&(e=Cu,Cu<<=1,(Cu&261888)===0&&(Cu=256)),ps=e}return ps}function sx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ku(e)}function $w(e,t,n,i,r){if(t==="submit"&&n&&n.stateNode===r){var s=sx((r[Zn]||null).action),a=i.submitter;a&&(t=(t=a[Zn]||null)?sx(t.formAction):a.getAttribute("formAction"),t!==null&&(s=t,a=null));var o=new Wf("action","action",null,i,r);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ps!==0){var l=new FormData(r,a);Hm(n,{pending:!0,data:l,method:r.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(r,a),Hm(n,{pending:!0,data:l,method:r.method,action:s},s,l))},currentTarget:r}]})}}for(ku=0;ku<Nm.length;ku++)Xu=Nm[ku],ax=Xu.toLowerCase(),ox=Xu[0].toUpperCase()+Xu.slice(1),Vi(ax,"on"+ox);var Xu,ax,ox,ku;Vi(gS,"onAnimationEnd");Vi(_S,"onAnimationIteration");Vi(yS,"onAnimationStart");Vi("dblclick","onDoubleClick");Vi("focusin","onFocus");Vi("focusout","onBlur");Vi(uw,"onTransitionRun");Vi(fw,"onTransitionStart");Vi(hw,"onTransitionCancel");Vi(vS,"onTransitionEnd");bo("onMouseEnter",["mouseout","mouseover"]);bo("onMouseLeave",["mouseout","mouseover"]);bo("onPointerEnter",["pointerout","pointerover"]);bo("onPointerLeave",["pointerout","pointerover"]);xa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));xa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));xa("onBeforeInput",["compositionend","keypress","textInput","paste"]);xa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));xa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));xa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oc));function sb(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],r=i.event;i=i.listeners;t:{var s=void 0;if(t)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break t;s=o,r.currentTarget=c;try{s(r)}catch(f){vf(f)}r.currentTarget=null,s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break t;s=o,r.currentTarget=c;try{s(r)}catch(f){vf(f)}r.currentTarget=null,s=l}}}}function qt(e,t){var n=t[ev];n===void 0&&(n=t[ev]=new Set);var i=e+"__bubble";n.has(i)||(ab(t,e,2,!1),n.add(i))}function om(e,t,n){var i=0;t&&(i|=4),ab(n,e,i,t)}var Wu="_reactListening"+Math.random().toString(36).slice(2);function d0(e){if(!e[Wu]){e[Wu]=!0,jx.forEach(function(n){n!=="selectionchange"&&(tC.has(n)||om(n,!1,e),om(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Wu]||(t[Wu]=!0,om("selectionchange",!1,t))}}function ab(e,t,n,i){switch(Nb(t)){case 2:var r=qC;break;case 8:r=YC;break;default:r=x0}n=r.bind(null,t,n,e),r=void 0,!Am||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function lm(e,t,n,i,r){var s=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&a.stateNode.containerInfo===r)return;a=a.return}for(;o!==null;){if(a=ra(o),a===null)return;if(l=a.tag,l===5||l===6||l===26||l===27){i=s=a;continue t}o=o.parentNode}}i=i.return}sS(function(){var c=s,f=Rg(n),p=[];t:{var u=xS.get(e);if(u!==void 0){var d=Wf,_=e;switch(e){case"keypress":if(ju(n)===0)break t;case"keydown":case"keyup":d=VA;break;case"focusin":_="focus",d=Xp;break;case"focusout":_="blur",d=Xp;break;case"beforeblur":case"afterblur":d=Xp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=cv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=CA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=WA;break;case gS:case _S:case yS:d=DA;break;case vS:d=YA;break;case"scroll":case"scrollend":d=AA;break;case"wheel":d=KA;break;case"copy":case"cut":case"paste":d=LA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=fv;break;case"submit":d=kA;break;case"toggle":case"beforetoggle":d=jA}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),h=M?u!==null?u+"Capture":null:u;M=[];for(var m=c,x;m!==null;){var v=m;if(x=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||x===null||h===null||(v=$l(m,h),v!=null&&M.push(lc(m,v,x))),g)break;m=m.return}0<M.length&&(u=new d(u,_,null,n,f),p.push({event:u,listeners:M}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==Tm&&(_=n.relatedTarget||n.fromElement)&&(ra(_)||_[Uo]))break t;(u||d)&&(_=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?ra(d):null,d!==null&&(g=pc(d),M=d.tag,d!==g||M!==5&&M!==27&&M!==6)&&(d=null)):(u=null,d=c),u!==d&&(M=cv,v="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=fv,v="onPointerLeave",h="onPointerEnter",m="pointer"),g=u==null?_:Pl(u),x=d==null?_:Pl(d),_=new M(v,m+"leave",u,n,f),_.target=g,_.relatedTarget=x,v=null,ra(f)===c&&(M=new M(h,m+"enter",d,n,f),M.target=x,M.relatedTarget=g,v=M),g=v,M=u&&d?dm(u,d,eC):null,u!==null&&lx(p,_,u,M,!1),d!==null&&g!==null&&lx(p,g,d,M,!0)))}t:{if(u=c?Pl(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var T=mv;else if(pv(u))if(fS)T=ow;else{T=sw;var A=rw}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Cg(c.elementType)&&(T=mv):T=aw;if(T&&(T=T(e,c))){uS(p,T,n,f);break t}A&&A(e,u,c)}switch(A=c?Pl(c):window,e){case"focusin":(pv(A)||A.contentEditable==="true")&&(ro=A,Cm=c,Hl=null);break;case"focusout":Hl=Cm=ro=null;break;case"mousedown":Rm=!0;break;case"contextmenu":case"mouseup":case"dragend":Rm=!1,vv(p,n,f);break;case"selectionchange":if(cw)break;case"keydown":case"keyup":vv(p,n,f)}var y;if(Og)t:{switch(e){case"compositionstart":var E="onCompositionStart";break t;case"compositionend":E="onCompositionEnd";break t;case"compositionupdate":E="onCompositionUpdate";break t}E=void 0}else io?lS(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(oS&&n.locale!=="ko"&&(io||E!=="onCompositionStart"?E==="onCompositionEnd"&&io&&(y=aS()):(us=f,Ng="value"in us?us.value:us.textContent,io=!0)),A=Vf(c,E),0<A.length&&(E=new uv(E,e,null,n,f),p.push({event:E,listeners:A}),y?E.data=y:(y=cS(n),y!==null&&(E.data=y)))),(y=$A?tw(e,n):ew(e,n))&&(E=Vf(c,"onBeforeInput"),0<E.length&&(A=new uv("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:E}),A.data=y)),$w(p,e,c,n,f)}sb(p,t)})}function lc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Vf(e,t){for(var n=t+"Capture",i=[];e!==null;){var r=e,s=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||s===null||(r=$l(e,n),r!=null&&i.unshift(lc(e,r,s)),r=$l(e,t),r!=null&&i.push(lc(e,r,s))),e.tag===3)return i;e=e.return}return[]}function eC(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lx(e,t,n,i,r){for(var s=t._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,r?(c=$l(n,s),c!=null&&a.unshift(lc(n,c,l))):r||(c=$l(n,s),c!=null&&a.push(lc(n,c,l)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var nC=/\r\n?/g,iC=/\u0000|\uFFFD/g;function cx(e){return(typeof e=="string"?e:""+e).replace(nC,`
`).replace(iC,"")}function ob(e,t){return t=cx(t),cx(e)===t}function me(e,t,n,i,r,s){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Eo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Eo(e,""+i);else return;break;case"className":Du(e,"class",i);break;case"tabIndex":Du(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Du(e,n,i);break;case"style":rS(e,i,s);return;case"data":if(t!=="object"){Du(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ku(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&me(e,t,"name",r.name,r,null),me(e,t,"formEncType",r.formEncType,r,null),me(e,t,"formMethod",r.formMethod,r,null),me(e,t,"formTarget",r.formTarget,r,null)):(me(e,t,"encType",r.encType,r,null),me(e,t,"method",r.method,r,null),me(e,t,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ku(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=rr);return;case"onScroll":i!=null&&qt("scroll",e);return;case"onScrollEnd":i!=null&&qt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(tt(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Ku(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":qt("beforetoggle",e),qt("toggle",e),Zu(e,"popover",i);break;case"xlinkActuate":Tr(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Tr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Tr(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Tr(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Tr(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Tr(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Tr(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Tr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Tr(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Zu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=EA.get(n)||n,Zu(e,n,i);else return}re=!0}function hg(e,t,n,i,r,s){switch(n){case"style":rS(e,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(tt(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Eo(e,i);else if(typeof i=="number"||typeof i=="bigint")Eo(e,""+i);else return;break;case"onScroll":i!=null&&qt("scroll",e);return;case"onScrollEnd":i!=null&&qt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=rr);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),s=n.slice(2,r?n.length-7:void 0),t=e[Zn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,r),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,i,r);break t}re=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Zu(e,n,i)}return}re=!0}function gn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":qt("error",e),qt("load",e);var i=!1,r=!1,s;for(s in n)if(n.hasOwnProperty(s)){var a=n[s];if(a!=null)switch(s){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,t));default:me(e,t,s,a,n,null)}}r&&me(e,t,"srcSet",n.srcSet,n,null),i&&me(e,t,"src",n.src,n,null);return;case"input":qt("invalid",e);var o=s=a=r=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":r=f;break;case"type":a=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(tt(137,t));break;default:me(e,t,i,f,n,null)}}eS(e,s,o,l,c,a,r,!1);return;case"select":qt("invalid",e),i=a=s=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":s=o;break;case"defaultValue":a=o;break;case"multiple":i=o;default:me(e,t,r,o,n,null)}t=s,n=a,e.multiple=!!i,t!=null?ho(e,!!i,t,!1):n!=null&&ho(e,!!i,n,!0);return;case"textarea":qt("invalid",e),s=r=i=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":i=o;break;case"defaultValue":r=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(tt(91));break;default:me(e,t,a,o,n,null)}iS(e,i,r,s);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":me(e,t,l,i,n,null));return;case"dialog":qt("beforetoggle",e),qt("toggle",e),qt("cancel",e),qt("close",e);break;case"iframe":case"object":qt("load",e);break;case"video":case"audio":for(i=0;i<oc.length;i++)qt(oc[i],e);break;case"image":qt("error",e),qt("load",e);break;case"details":qt("toggle",e);break;case"embed":case"source":case"link":qt("error",e),qt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,t));default:me(e,t,c,i,n,null)}return;default:if(Cg(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&hg(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&me(e,t,o,i,n,null))}var rC={};function sC(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,s=null,a=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||me(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(re=!0),s=d;break;case"name":d!==p&&(re=!0),r=d;break;case"checked":d!==p&&(re=!0),c=d;break;case"defaultChecked":d!==p&&(re=!0),f=d;break;case"value":d!==p&&(re=!0),a=d;break;case"defaultValue":d!==p&&(re=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(tt(137,t));break;default:d!==p&&me(e,t,u,d,i,p)}}Em(e,a,o,l,c,f,s,r);return;case"select":d=a=o=u=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(s)||me(e,t,s,null,i,l)}for(r in i)if(s=i[r],l=n[r],i.hasOwnProperty(r)&&(s!=null||l!=null))switch(r){case"value":s!==l&&(re=!0),u=s;break;case"defaultValue":s!==l&&(re=!0),o=s;break;case"multiple":s!==l&&(re=!0),a=s;default:s!==l&&me(e,t,r,s,i,l)}t=o,n=a,i=d,u!=null?ho(e,!!n,u,!1):!!i!=!!n&&(t!=null?ho(e,!!n,t,!0):ho(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(r=n[o],n.hasOwnProperty(o)&&r!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:me(e,t,o,null,i,r)}for(a in i)if(r=i[a],s=n[a],i.hasOwnProperty(a)&&(r!=null||s!=null))switch(a){case"value":r!==s&&(re=!0),u=r;break;case"defaultValue":r!==s&&(re=!0),d=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(tt(91));break;default:r!==s&&me(e,t,a,r,i,s)}nS(e,u,d);return;case"option":for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:me(e,t,_,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(re=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):me(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)u=n[M],n.hasOwnProperty(M)&&u!=null&&!i.hasOwnProperty(M)&&me(e,t,M,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(tt(137,t));break;default:me(e,t,c,u,i,d)}return;default:if(Cg(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&hg(e,t,g,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||hg(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&me(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||me(e,t,p,u,i,d)}function ux(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aC(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var r=n[i],s=r.transferSize,a=r.initiatorType,o=r.duration;if(s&&o&&ux(a)){for(a=0,o=r.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&ux(p)&&(l=l.responseEnd,a+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(s+a)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var dg=null,pg=null;function cc(e){return e.nodeType===9?e:e.ownerDocument}function fx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lb(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function cb(e,t,n,i){return n=cc(n).createElement(e),n[hn]=i,n[Zn]=t,gn(n,e,t),sn(n),n}function mg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cm=null;function oC(){var e=window.event;return e&&e.type==="popstate"?e===cm?!1:(cm=e,!0):(cm=null,!1)}var p0=typeof setTimeout=="function"?setTimeout:void 0,lC=typeof clearTimeout=="function"?clearTimeout:void 0,hx=typeof Promise=="function"?Promise:void 0,dx=typeof requestAnimationFrame=="function"?requestAnimationFrame:p0,cC=typeof queueMicrotask=="function"?queueMicrotask:typeof hx<"u"?function(e){return hx.resolve(null).then(e).catch(uC)}:p0;function uC(e){setTimeout(function(){throw e})}function Ds(e){return e==="head"}function px(e,t){var n=t,i=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(r),Io(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")fm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,fm(n);for(var s=n.firstChild;s;){var a=s.nextSibling,o=s.nodeName;s[yc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=a}}else n==="body"&&fm(e.ownerDocument.body);n=r}while(n);Io(t)}function mx(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function ub(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var r=i=0;r<t.length;r++){var s=t[r];0<s.width&&0<s.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function fb(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function hb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function gg(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return hb(t,n,e)}function fC(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return hb(t,n,e)}function hC(e){return e.documentElement.clientHeight}function dC(e){this.addEventListener("load",e),this.addEventListener("error",e)}function pC(e,t,n,i,r,s,a,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,_=c.fonts.status;i();var M=[];if(_==="loaded"&&(hC(c),c.fonts.status==="loading"&&M.push(c.fonts.ready)),_=M.length,e!==null)for(var g=e.suspenseyImages,h=0,m=0;m<g.length;m++){var x=g[m];if(!x.complete){var v=x.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<u.innerHeight&&v.left<u.innerWidth){if(h+=Eb(x),h>ff){M.length=_;break}x=new Promise(dC.bind(x)),M.push(x)}}}if(0<M.length)return u=Promise.race([Promise.all(M),new Promise(function(T){return setTimeout(T,500)})]).then(r,r),(d?Promise.allSettled([d.finished,u]):u).then(s,s);if(r(),d)return d.finished.then(s,s);s()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var _=u[d],M=_.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(_),_=M.getKeyframes();for(var h=g=void 0,m=!0,x=0;x<_.length;x++){var v=_[x],T=v.width;if(g===void 0)g=T;else if(g!==T){m=!1;break}if(T=v.height,h===void 0)h=T;else if(h!==T){m=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}m&&g!==void 0&&h!==void 0&&(M.setKeyframes(_),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==h)&&(m=_[0],m.width=g,m.height=h,m=_[_.length-1],m.width=g,m.height=h,M.setKeyframes(_))}}a()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),r(),a()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),r(),a(),null}}function sa(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}sa.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Se({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};sa.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],r=0;r<n.length;r++){var s=n[r].effect;s!==null&&s.target===e&&s.pseudoElement===t&&i.push(n[r])}return i};sa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function db(e){return{name:e,group:new sa("group",e),imagePair:new sa("image-pair",e),old:new sa("old",e),new:new sa("new",e)}}function ci(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(e,t,n){var i=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(pb(s,e,t,n)===-1){var a=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){a.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(r=a.removeEventListener.bind(a,e,t,n),i.addEventListener("abort",r,{once:!0}),r=i.removeEventListener.bind(i,"abort",r)),i=No(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:r}),Yn(this._fragmentFiber.child,!1,mC,e,o,i)}this._eventListeners=s}};function mC(e,t,n,i){return je(e).addEventListener(t,n,i),!1}ci.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=pb(i,e,t,n),t!==-1)){var r=i[t];n=r.attachedListener;var s=r.cleanup;r=No(r.optionsOrUseCapture),Yn(this._fragmentFiber.child,!1,gC,e,n,r),i.splice(t,1),s!==null&&s()}};function gC(e,t,n,i){return je(e).removeEventListener(t,n,i),!1}function No(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function pb(e,t,n,i){if(e.length===0)return-1;i=gx(i);for(var r=0;r<e.length;r++){var s=e[r];if(s.type===t&&s.listener===n&&gx(s.optionsOrUseCapture)===i)return r}return-1}ci.prototype.dispatchEvent=function(e){var t=va(this._fragmentFiber);if(t===null)return!0;t=je(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var s=n[r];i.addEventListener(s.type,s.attachedListener,No(s.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(r=0;r<n.length;r++)s=n[r],i.removeEventListener(s.type,s.attachedListener,No(s.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ci.prototype.focus=function(e){Yn(this._fragmentFiber.child,!0,mb,e,void 0,void 0)};function mb(e,t){return e.tag===6?!1:(e=je(e),CC(e,t))}ci.prototype.focusLast=function(e){var t=[];Yn(this._fragmentFiber.child,!0,m0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!mb(t[n],e);n--);};function m0(e,t){return t.push(e),!1}ci.prototype.blur=function(){var e=va(this._fragmentFiber);e!==null&&(e=je(e),e=cc(e).activeElement,e!==null&&Yn(this._fragmentFiber.child,!1,_C,e,void 0,void 0))};function _C(e,t){return e.tag===6?!1:(e=je(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ci.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Yn(this._fragmentFiber.child,!1,yC,e,void 0,void 0)};function yC(e,t){return e.tag===6||(e=je(e),t.observe(e)),!1}ci.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Yn(this._fragmentFiber.child,!1,vC,e,void 0,void 0);for(var n=t=0;n<zi.length;n++){var i=zi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):zi[t++]=i}zi.length=t}};function vC(e,t){return e.tag===6||(e=je(e),t.unobserve(e)),!1}var zi=[],um=!1;function xC(e,t,n){zi.push({fragmentInstance:e,observer:t,instance:n}),um||(um=!0,RC(function(){um=!1;var i=zi;zi=[];for(var r=0;r<i.length;r++){var s=i[r];s.observer.unobserve(s.instance)}}))}ci.prototype.getClientRects=function(){var e=[];return Yn(this._fragmentFiber.child,!1,SC,e,void 0,void 0),e};function SC(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=je(e),t.push.apply(t,e.getClientRects());return!1}ci.prototype.getRootNode=function(e){var t=va(this._fragmentFiber);return t===null?this:je(t).getRootNode(e)};ci.prototype.compareDocumentPosition=function(e){var t=va(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Yn(this._fragmentFiber.child,!1,m0,n,void 0,void 0);var i=je(t);if(n.length===0){if(n=i,Ky(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var r=i=n.compareDocumentPosition(e);return n===e?r=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Bx(t)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=je(n).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=je(n[0]),r=je(n[n.length-1]);var s=Ky(this._fragmentFiber)?t.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var a=t.compareDocumentPosition(e),o=r.compareDocumentPosition(e),l=a&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&a&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||s&&r===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!s&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:a,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||MC(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function MC(e,t,n,i,r){var s=ra(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)t:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break t}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=r.ownerDocument,r===s||r===s.documentElement||r===s.body;t:{for(s=t,t=va(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break t}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=dm(n,s,Jy),t===null?t=!1:(Yn(t,!0,QT,s,n),s=$a,$a=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===i)&&(t=dm(i,s,Jy),t===null?t=!1:(Yn(t,!0,$T,s,i),s=$a,hm=$a=null,t=s!==null)),t):!1}function _x(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(tt(566));var t=[];Yn(this._fragmentFiber.child,!1,m0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=Bx(this._fragmentFiber);if(i=n?i[1]||i[0]||va(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=je(i),_x(e,n);return}if(i=je(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var r=t[i];r.tag===6?(r=je(r),_x(r,n)):je(r).scrollIntoView(e),i+=n?-1:1}};function bC(e,t){return e=je(e),gb(e,t),!1}function gb(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function _b(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];e.addEventListener(r.type,r.attachedListener,No(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var a=0,o=0;o<zi.length;o++){var l=zi[o];(l.fragmentInstance!==t||l.observer!==s||l.instance!==e)&&(zi[a++]=l)}zi.length=a,s.observe(e)}),gb(e,t))}function EC(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];e.removeEventListener(r.type,r.attachedListener,No(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?xC(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function _g(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":_g(n),Xf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function TC(e,t,n,i){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[yc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function AC(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ai(e.nextSibling),e===null))return null;return e}function yb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ai(e.nextSibling),e===null))return null;return e}function yg(e){return e.data==="$?"||e.data==="$~"}function g0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function wC(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ai(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var vg=null;function yx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ai(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function vx(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function CC(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function RC(e){dx(function(){dx(function(t){return e(t)})})}function vb(e,t,n){switch(t=cc(n),e){case"html":if(e=t.documentElement,!e)throw Error(tt(452));return e;case"head":if(e=t.head,!e)throw Error(tt(453));return e;case"body":if(e=t.body,!e)throw Error(tt(454));return e;default:throw Error(tt(451))}}function xb(e,t,n){for(var i in n){var r=n[i];n.hasOwnProperty(i)&&r!=null&&me(e,t,i,null,rC,r)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rr&&(e.onclick=null),Xf(e)}function fm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Xf(e)}var wi=new Map,xx=new Set;function uc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Fr=ue.d;ue.d={f:NC,r:DC,D:OC,C:LC,L:IC,m:UC,X:BC,S:PC,M:zC};function NC(){var e=Fr.f(),t=rh();return e||t}function DC(e){var t=Po(e);t!==null&&t.tag===5&&t.type==="form"?rM(t):Fr.r(e)}var Vo=typeof document>"u"?null:document;function Sb(e,t,n){var i=Vo;if(i&&typeof t=="string"&&t){var r=bi(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),xx.has(r)||(xx.add(r),e={rel:e,crossOrigin:n,href:t},i.querySelector(r)===null&&(t=i.createElement("link"),gn(t,"link",e),sn(t),i.head.appendChild(t)))}}function OC(e){Fr.D(e),Sb("dns-prefetch",e,null)}function LC(e,t){Fr.C(e,t),Sb("preconnect",e,t)}function IC(e,t,n){Fr.L(e,t,n);var i=Vo;if(i&&e&&t){var r='link[rel="preload"][as="'+bi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+bi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+bi(n.imageSizes)+'"]')):r+='[href="'+bi(e)+'"]';var s=r;switch(t){case"style":s=Do(e);break;case"script":s=Ho(e)}if(!(wi.has(s)||(e=Se({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),wi.set(s,e),i.querySelector(r)!==null||t==="style"&&i.querySelector(Ec(s))||t==="script"&&i.querySelector(Tc(s))))){var a=i.createElement("link");gn(a,"link",e),t==="style"&&(a[yf]=!0,a.onload=a.onerror=function(){Jx(a)}),sn(a),i.head.appendChild(a)}}}function UC(e,t){Fr.m(e,t);var n=Vo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+bi(i)+'"][href="'+bi(e)+'"]',s=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Ho(e)}if(!wi.has(s)&&(e=Se({rel:"modulepreload",href:e},t),wi.set(s,e),n.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Tc(s)))return}i=n.createElement("link"),gn(i,"link",e),sn(i),n.head.appendChild(i)}}}function PC(e,t,n){Fr.S(e,t,n);var i=Vo;if(i&&e){var r=fo(i).hoistableStyles,s=Do(e);t=t||"default";var a=r.get(s);if(!a){var o={loading:0,preload:null};if(a=i.querySelector(Ec(s)))o.loading=5;else{e=Se({rel:"stylesheet",href:e,"data-precedence":t},n),(n=wi.get(s))&&_0(e,n);var l=a=i.createElement("link");sn(l),gn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,cf(a,t,i)}a={type:"stylesheet",instance:a,count:1,state:o},r.set(s,a)}}}function BC(e,t){Fr.X(e,t);var n=Vo;if(n&&e){var i=fo(n).hoistableScripts,r=Ho(e),s=i.get(r);s||(s=n.querySelector(Tc(r)),s||(e=Se({src:e,async:!0},t),(t=wi.get(r))&&y0(e,t),s=n.createElement("script"),sn(s),gn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function zC(e,t){Fr.M(e,t);var n=Vo;if(n&&e){var i=fo(n).hoistableScripts,r=Ho(e),s=i.get(r);s||(s=n.querySelector(Tc(r)),s||(e=Se({src:e,async:!0,type:"module"},t),(t=wi.get(r))&&y0(e,t),s=n.createElement("script"),sn(s),gn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function Sx(e,t,n,i){var r=(r=ms.current)?uc(r):null;if(!r)throw Error(tt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Do(n.href),t=fo(r).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Do(n.href);var s=fo(r).hoistableStyles,a=s.get(e);if(a||(r=r.ownerDocument||r,a={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,a),(s=r.querySelector(Ec(e)))?s._p||(a.instance=s,a.state.loading=5):(s=wi.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},wi.set(e,s)),FC(r,e,s,a.state))),t&&i===null)throw Error(tt(528,""));return a}if(t&&i!==null)throw Error(tt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ho(n),t=fo(r).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(tt(444,e))}}function Do(e){return'href="'+bi(e)+'"'}function Ec(e){return'link[rel="stylesheet"]['+e+"]"}function Mb(e){return Se({},e,{"data-precedence":e.precedence,precedence:null})}function FC(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[yf]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[yf]=!0,t.onload=t.onerror=Jx.bind(null,t),gn(t,"link",n),sn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ho(e){return'[src="'+bi(e)+'"]'}function Tc(e){return"script[async]"+e}function Mx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+bi(n.href)+'"]');if(i)return t.instance=i,sn(i),i;var r=Se({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),sn(i),gn(i,"style",r),cf(i,n.precedence,e),t.instance=i;case"stylesheet":r=Do(n.href);var s=e.querySelector(Ec(r));if(s)return t.state.loading|=4,t.instance=s,sn(s),s;i=Mb(n),(r=wi.get(r))&&_0(i,r),s=(e.ownerDocument||e).createElement("link"),sn(s);var a=s;return a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),gn(s,"link",i),t.state.loading|=4,cf(s,n.precedence,e),t.instance=s;case"script":return s=Ho(n.src),(r=e.querySelector(Tc(s)))?(t.instance=r,sn(r),r):(i=n,(r=wi.get(s))&&(i=Se({},n),y0(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),sn(r),gn(r,"link",i),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(tt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,cf(i,n.precedence,e));return t.instance}function cf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,s=r,a=0;a<i.length;a++){var o=i[a];if(o.dataset.precedence===t)s=o;else if(s!==r)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function _0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function y0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var uf=null;function bx(e,t,n){if(uf===null){var i=new Map,r=uf=new Map;r.set(n,i)}else r=uf,i=r.get(n),i||(i=new Map,r.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var s=n[r];if(!(s[yc]||s[hn]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var a=s.getAttribute(t)||"";a=e+a;var o=i.get(a);o?o.push(s):i.set(a,[s])}}return i}function xg(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function VC(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Ex(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function bb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Eb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Tx(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Eb(t),e.suspenseyImages.push(t)),e=kC.bind(e),t.decode().then(e,e))}function HC(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=Do(i.href),s=t.querySelector(Ec(r));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=fc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,sn(s);return}s=t.ownerDocument||t,i=Mb(i),(r=wi.get(r))&&_0(i,r),s=s.createElement("link"),sn(s);var a=s;a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),gn(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=fc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ff=0;function GC(e,t){return e.stylesheets&&e.count===0&&hf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&hf(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&ff===0&&(ff=62500*aC());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&hf(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>ff?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Tb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)hf(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function fc(){this.count--,Tb(this)}function kC(){this.imgCount--,Tb(this)}var Hf=null;function hf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hf=new Map,t.forEach(XC,e),Hf=null,fc.call(e))}function XC(e,t){if(!(t.state.loading&4)){var n=Hf.get(e);if(n)var i=n.get(null);else{n=new Map,Hf.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<r.length;s++){var a=r[s];(a.nodeName==="LINK"||a.getAttribute("media")!=="not all")&&(n.set(a.dataset.precedence,a),i=a)}i&&n.set(null,i)}r=t.instance,a=r.getAttribute("data-precedence"),s=n.get(a)||i,s===i&&n.set(null,r),n.set(a,r),this.count++,i=fc.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),s?s.parentNode.insertBefore(r,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Oo={$$typeof:ir,Provider:null,Consumer:null,_currentValue:aa,_currentValue2:aa,_threadCount:0};function WC(e,t,n,i,r,s,a,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fp(0),this.hiddenUpdates=Fp(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=s,this.onRecoverableError=a,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ab(e,t,n,i,r,s,a,o,l,c,f,p){return e=new WC(e,t,n,a,l,c,f,p,o),t=1,s===!0&&(t|=24),s=Wn(3,null,null,t),e.current=s,s.stateNode=e,t=zg(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},Hg(s),e}function wb(e){return e?(e=oo,e):oo}function Cb(e,t,n,i,r,s){r=wb(r),i.context===null?i.context=r:i.pendingContext=r,i=_s(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=ys(e,i,t),n!==null&&(qn(n,e,t),kl(n,e,t))}function Ax(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function v0(e,t){Ax(e,t),(e=e.alternate)&&Ax(e,t)}function Rb(e){if(e.tag===13||e.tag===31){var t=Ma(e,67108864);t!==null&&qn(t,e,67108864),v0(e,67108864)}}function wx(e){if(e.tag===13||e.tag===31){var t=oi();t=Ag(t);var n=Ma(e,t);n!==null&&qn(n,e,t),v0(e,t)}}var Lo=!0;function qC(e,t,n,i){var r=Lt.T;Lt.T=null;var s=ue.p;try{ue.p=2,x0(e,t,n,i)}finally{ue.p=s,Lt.T=r}}function YC(e,t,n,i){var r=Lt.T;Lt.T=null;var s=ue.p;try{ue.p=8,x0(e,t,n,i)}finally{ue.p=s,Lt.T=r}}function x0(e,t,n,i){if(Lo){var r=Sg(i);if(r===null)lm(e,t,i,Gf,n),Cx(e,i);else if(KC(r,e,t,n,i))i.stopPropagation();else if(Cx(e,i),t&4&&-1<ZC.indexOf(e)){for(;r!==null;){var s=Po(r);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var a=ea(s.pendingLanes);if(a!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;a;){var l=1<<31-ai(a);o.entanglements[1]|=l,a&=~l}fr(s),(ce&6)===0&&(Pf=ri()+500,bc(0,!1))}}break;case 31:case 13:o=Ma(s,2),o!==null&&qn(o,s,2),rh(),v0(s,2)}if(s=Sg(i),s===null&&lm(e,t,i,Gf,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else lm(e,t,i,null,n)}}function Sg(e){return e=Rg(e),S0(e)}var Gf=null;function S0(e){if(Gf=null,e=ra(e),e!==null){var t=pc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Ix(t),e!==null)return e;e=null}else if(n===31){if(e=Ux(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Gf=e,null}function Nb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(lA()){case Hx:return 2;case Gx:return 8;case _f:case cA:return 32;case kx:return 268435456;default:return 32}default:return 32}}var Mg=!1,Ms=null,bs=null,Es=null,hc=new Map,dc=new Map,ls=[],ZC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cx(e,t){switch(e){case"focusin":case"focusout":Ms=null;break;case"dragenter":case"dragleave":bs=null;break;case"mouseover":case"mouseout":Es=null;break;case"pointerover":case"pointerout":hc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":dc.delete(t.pointerId)}}function Ol(e,t,n,i,r,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},t!==null&&(t=Po(t),t!==null&&Rb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function KC(e,t,n,i,r){switch(t){case"focusin":return Ms=Ol(Ms,e,t,n,i,r),!0;case"dragenter":return bs=Ol(bs,e,t,n,i,r),!0;case"mouseover":return Es=Ol(Es,e,t,n,i,r),!0;case"pointerover":var s=r.pointerId;return hc.set(s,Ol(hc.get(s)||null,e,t,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,dc.set(s,Ol(dc.get(s)||null,e,t,n,i,r)),!0}return!1}function Db(e){var t=ra(e.target);if(t!==null){var n=pc(t);if(n!==null){if(t=n.tag,t===13){if(t=Ix(n),t!==null){e.blockedOn=t,tv(e.priority,function(){wx(n)});return}}else if(t===31){if(t=Ux(n),t!==null){e.blockedOn=t,tv(e.priority,function(){wx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function df(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Sg(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Tm=i,n.target.dispatchEvent(i),Tm=null}else return t=Po(n),t!==null&&Rb(t),e.blockedOn=n,!1;t.shift()}return!0}function Rx(e,t,n){df(e)&&n.delete(t)}function JC(){Mg=!1,Ms!==null&&df(Ms)&&(Ms=null),bs!==null&&df(bs)&&(bs=null),Es!==null&&df(Es)&&(Es=null),hc.forEach(Rx),dc.forEach(Rx)}function qu(e,t){e.blockedOn===t&&(e.blockedOn=null,Mg||(Mg=!0,Qe.unstable_scheduleCallback(Qe.unstable_NormalPriority,JC)))}var Yu=null;function Nx(e){Yu!==e&&(Yu=e,Qe.unstable_scheduleCallback(Qe.unstable_NormalPriority,function(){Yu===e&&(Yu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],r=e[t+2];if(typeof i!="function"){if(S0(i||n)===null)continue;break}var s=Po(n);s!==null&&(e.splice(t,3),t-=3,Hm(s,{pending:!0,data:r,method:n.method,action:i},i,r))}}))}function Io(e){function t(l){return qu(l,e)}Ms!==null&&qu(Ms,e),bs!==null&&qu(bs,e),Es!==null&&qu(Es,e),hc.forEach(t),dc.forEach(t);for(var n=0;n<ls.length;n++){var i=ls[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ls.length&&(n=ls[0],n.blockedOn===null);)Db(n),n.blockedOn===null&&ls.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var r=n[i],s=n[i+1],a=r[Zn]||null;if(typeof s=="function")a||Nx(n);else if(a){var o=null;if(s&&s.hasAttribute("formAction")){if(r=s,a=s[Zn]||null)o=a.formAction;else if(S0(r)!==null)continue}else o=a.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Nx(n)}}}function Ob(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(a){return r=a})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function M0(e){this._internalRoot=e}oh.prototype.render=M0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(tt(409));var n=t.current,i=oi();Cb(n,i,e,t,null,null)};oh.prototype.unmount=M0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Cb(e.current,2,null,e,null,null),rh(),t[Uo]=null}};function oh(e){this._internalRoot=e}oh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Kx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ls.length&&t!==0&&t<ls[n].priority;n++);ls.splice(n,0,e),n===0&&Db(e)}};var Dx=Ox.version;if(Dx!=="19.3.1")throw Error(tt(527,Dx,"19.3.1"));ue.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(tt(188)):(e=Object.keys(e).join(","),Error(tt(268,e)));return e=jT(t),e=e!==null?Px(e):null,e=e===null?null:e.stateNode,e};var jC={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Lt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ll.isDisabled&&Ll.supportsFiber))try{mc=Ll.inject(jC),si=Ll}catch{}var Ll;lh.createRoot=function(e,t){if(!Lx(e))throw Error(tt(299));var n=!1,i="",r=hM,s=dM,a=pM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Ab(e,1,!1,null,null,n,i,null,r,s,a,Ob),e[Uo]=t.current,d0(e),new M0(t)};lh.hydrateRoot=function(e,t,n){if(!Lx(e))throw Error(tt(299));var i=!1,r="",s=hM,a=dM,o=pM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(a=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=Ab(e,1,!0,t,n??null,i,r,l,s,a,o,Ob),t.context=wb(null),n=t.current,i=oi(),i=Ag(i),r=_s(i),r.callback=null,ys(n,r,i),n=i,t.current.lanes=n,_c(t,n),fr(t),e[Uo]=t.current,d0(e),new oh(t)};lh.version="19.3.1"});var Pb=ts(($L,Ub)=>{"use strict";function Ib(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ib)}catch(e){console.error(e)}}Ib(),Ub.exports=Lb()});var ve=xu(Xa()),Mu=[["microsoft-power-bi","Power BI","Executive dashboards and KPI reporting","#ffca36"],["python","Python","Data analysis and reporting automation","#68aeec"],["snowflake-icon","Snowflake","Cloud data warehousing and transformation","#3ad6ff"],["databricks-icon","Databricks","Data cleaning and ETL pipelines","#ff7050"],["tableau-icon","Tableau","Interactive operational dashboards","#ffab63"],["git-icon","Git","Version control for analytics code","#ff7043"],["numpy","NumPy","Numerical analysis in Python","#6e97ff"],["aws-s3","Amazon S3","Storage for enterprise datasets","#9ddd54"]];function Ap(){let[e,t]=(0,ve.useState)(null);return ve.default.createElement("div",{className:"portrait"},ve.default.createElement("div",{className:"system","data-locked":e!==null},ve.default.createElement("div",{className:"halo"}),ve.default.createElement("div",{className:"photo"},ve.default.createElement("img",{loading:"lazy",src:"portrait.jpg",alt:"Neha Gondaliya"})),ve.default.createElement("div",{className:"orbit"},ve.default.createElement("svg",{viewBox:"-50 -50 100 100","aria-hidden":"true"},ve.default.createElement("defs",null,ve.default.createElement("linearGradient",{id:"spectrum"},ve.default.createElement("stop",{stopColor:"#a69aff"}),ve.default.createElement("stop",{offset:".43",stopColor:"#fc83aa"}),ve.default.createElement("stop",{offset:"1",stopColor:"#ffc171"}))),ve.default.createElement("g",{transform:"rotate(-29.79)",fill:"none",stroke:"url(#spectrum)"},ve.default.createElement("ellipse",{rx:"46",ry:"38",strokeWidth:".18"}),ve.default.createElement("ellipse",{rx:"48",ry:"36",strokeWidth:".1",opacity:".65",transform:"rotate(8)"}),ve.default.createElement("ellipse",{rx:"44",ry:"41",strokeWidth:".27",strokeDasharray:".13 1.28",opacity:".7"}))),Mu.map(([n,i,,r],s)=>ve.default.createElement("button",{key:n,style:{"--glow":r},"aria-label":i,"aria-pressed":e===s,onClick:()=>t(e===s?null:s)},ve.default.createElement("img",{src:"logos/"+n+".svg",alt:""}),ve.default.createElement("span",null,i))))),ve.default.createElement("div",{className:"tool-note","aria-live":"polite"},e===null?ve.default.createElement("small",null,"\u2727 \xA0 Select a logo to explore"):ve.default.createElement(ve.default.Fragment,null,ve.default.createElement("b",{style:{color:Mu[e][3]}},Mu[e][1])," \xB7 ",Mu[e][2])))}var nt=xu(Xa()),gT=xu(Pb());function yn(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var QC=typeof Symbol=="function"&&Symbol.observable||"@@observable",Bb=QC,b0=()=>Math.random().toString(36).substring(7).split("").join("."),$C={INIT:`@@redux/INIT${b0()}`,REPLACE:`@@redux/REPLACE${b0()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${b0()}`},ch=$C;function uh(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function E0(e,t,n){if(typeof e!="function")throw new Error(yn(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(yn(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(yn(1));return n(E0)(e,t)}let i=e,r=t,s=new Map,a=s,o=0,l=!1;function c(){a===s&&(a=new Map,s.forEach((g,h)=>{a.set(h,g)}))}function f(){if(l)throw new Error(yn(3));return r}function p(g){if(typeof g!="function")throw new Error(yn(4));if(l)throw new Error(yn(5));let h=!0;c();let m=o++;return a.set(m,g),function(){if(h){if(l)throw new Error(yn(6));h=!1,c(),a.delete(m),s=null}}}function u(g){if(!uh(g))throw new Error(yn(7));if(typeof g.type>"u")throw new Error(yn(8));if(typeof g.type!="string")throw new Error(yn(17));if(l)throw new Error(yn(9));try{l=!0,r=i(r,g)}finally{l=!1}return(s=a).forEach(m=>{m()}),g}function d(g){if(typeof g!="function")throw new Error(yn(10));i=g,u({type:ch.REPLACE})}function _(){let g=p;return{subscribe(h){if(typeof h!="object"||h===null)throw new Error(yn(11));function m(){let v=h;v.next&&v.next(f())}return m(),{unsubscribe:g(m)}},[Bb](){return this}}}return u({type:ch.INIT}),{dispatch:u,subscribe:p,getState:f,replaceReducer:d,[Bb]:_}}function tR(e){Object.keys(e).forEach(t=>{let n=e[t];if(typeof n(void 0,{type:ch.INIT})>"u")throw new Error(yn(12));if(typeof n(void 0,{type:ch.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(yn(13))})}function T0(e){let t=Object.keys(e),n={};for(let a=0;a<t.length;a++){let o=t[a];typeof e[o]=="function"&&(n[o]=e[o])}let i=Object.keys(n),r,s;try{tR(n)}catch(a){s=a}return function(o={},l){if(s)throw s;let c=!1,f={};for(let p=0;p<i.length;p++){let u=i[p],d=n[u],_=o[u],M=d(_,l);if(typeof M>"u"){let g=l&&l.type;throw new Error(yn(14))}f[u]=M,c=c||M!==_}return c=c||i.length!==Object.keys(o).length,c?f:o}}function Ac(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...i)=>t(n(...i)))}function zb(...e){return t=>(n,i)=>{let r=t(n,i),s=()=>{throw new Error(yn(15))},a={getState:r.getState,dispatch:(l,...c)=>s(l,...c)},o=e.map(l=>l(a));return s=Ac(...o)(r.dispatch),{...r,dispatch:s}}}function Fb(e){return uh(e)&&"type"in e&&typeof e.type=="string"}var jb=Symbol.for("immer-nothing"),Vb=Symbol.for("immer-draftable"),Tn=Symbol.for("immer-state");function ui(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Ze=Object,Vr=Ze.getPrototypeOf,dh="constructor",Os="prototype",hh="configurable",Cc="enumerable",wc="writable",Xo="value",hr=e=>!!e&&!!e[Tn];function Kn(e){return!e||typeof e!="object"&&typeof e!="function"?!1:Wo(e)||Qb(e)||!!e[Vb]||!!e[dh]?.[Vb]||Sh(e)||Dc(e)}var eR=Ze[Os][dh].toString(),Hb=new WeakMap;function Qb(e){if(!e||!B0(e))return!1;let t=Vr(e);if(t===null||t===Ze[Os])return!0;let n=Ze.hasOwnProperty.call(t,dh)&&t[dh];if(n===Object)return!0;if(!Go(n))return!1;let i=Hb.get(n);return i===void 0&&(i=Function.toString.call(n),Hb.set(n,i)),i===eR}function P0(e,t,n=!0){let i=Ta(e);if(i===0){let r=n?Reflect.ownKeys(e):Ze.keys(e);for(let s=0;s<r.length;s++){let a=r[s];t(a,e[a],e)}}else if(i===1)for(let r=0;r<e.length;r++)t(r,e[r],e);else e.forEach((r,s)=>t(s,r,e))}function Ta(e){let t=e[Tn];return t?t.type_:Wo(e)?1:Sh(e)?2:Dc(e)?3:0}var Gb=(e,t,n=Ta(e))=>n===2?e.has(t):Ze[Os].hasOwnProperty.call(e,t),Rc=(e,t,n=Ta(e))=>n===2?e.get(t):e[t],ph=(e,t,n,i=Ta(e))=>{i===2?e.set(t,n):i===3?e.add(n):e[t]=n};function nR(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}var Wo=Array.isArray,Sh=e=>e instanceof Map,Dc=e=>e instanceof Set,B0=e=>typeof e=="object",Go=e=>typeof e=="function",A0=e=>typeof e=="boolean";function iR(e){let t=+e;return Number.isInteger(t)&&String(t)===e}var Hi=e=>e.copy_||e.base_;var mh=e=>e.modified_?e.copy_:e.base_,rR=Array[Os][Symbol.iterator];function R0(e,t){if(Sh(e))return new Map(e);if(Dc(e))return new Set(e);if(Wo(e))return Ze.isFrozen(e)&&Ze.getPrototypeOf(e)===Array[Os]&&e[Symbol.iterator]===rR&&(t!==!0||!e.includes(void 0))?[...e]:Array[Os].slice.call(e);let n=Qb(e);if(t===!0||t==="class_only"&&!n){let i=Vr(e),r=i===Ze[Os]||i===null,s=Reflect.ownKeys(e),a=i===Ze[Os]?{}:Ze.create(i);for(let o=0;o<s.length;o++){let l=s[o];if(l===Tn)continue;let c=Ze.getOwnPropertyDescriptor(e,l);c.get||c.set?Ze.defineProperty(a,l,{[hh]:!0,[wc]:!0,[Cc]:c[Cc],[Xo]:e[l]}):r&&c[Cc]&&(c[hh]||c[wc]===!1)&&l!=="__proto__"?a[l]=c[Xo]:(c[wc]===!1&&(c[wc]=!0,c[hh]=!0),Ze.defineProperty(a,l,c))}return a}else{let i=Vr(e);if(i!==null&&n)return{...e};let r=Ze.create(i);return Ze.assign(r,e)}}function Ls(e,t=!1){if(!w0(e)||!t)return e;let n=[e];for(;n.length;){let i=n.pop(),r=Ta(i);if(r<2){let s=r===0?Ze.keys(i):void 0,a=s?s.length:i.length;for(let o=0;o<a;o++){let l=i[s?s[o]:o];l!==null&&(typeof l=="object"||typeof l=="function")&&w0(l)&&n.push(l)}}else i.forEach(s=>{s!==null&&(typeof s=="object"||typeof s=="function")&&w0(s)&&n.push(s)})}return e}function w0(e){return qo(e)||hr(e)||!Kn(e)?!1:(Ta(e)>1&&Ze.defineProperties(e,{set:fh,add:fh,clear:fh,delete:fh}),Ze.freeze(e),!0)}function sR(){ui(2)}var fh={[Xo]:sR};function qo(e){return e===null||!B0(e)?!0:Ze.isFrozen(e)}var gh="MapSet",N0="Patches",kb="ArrayMethods",$b={};function Ea(e){let t=$b[e];return t||ui(0,e),t}var Xb=e=>!!$b[e];var Nc,tE=()=>Nc,aR=(e,t)=>({drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:void 0,processedForPatches_:void 0,mapSetPlugin_:Xb(gh)?Ea(gh):void 0,arrayMethodsPlugin_:Xb(kb)?Ea(kb):void 0});function Wb(e,t){t&&(e.patchPlugin_=Ea(N0),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function D0(e){O0(e),e.drafts_.forEach(oR),e.drafts_=null}function O0(e){e===Nc&&(Nc=e.parent_)}var qb=e=>Nc=aR(Nc,e);function oR(e){e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function Yb(e,t){t.unfinalizedDrafts_=t.drafts_.length;let n=t.drafts_[0].draft_;if(e!==void 0&&e!==n){n[Tn].modified_&&(D0(t),ui(4)),Kn(e)&&(e=Zb(t,e));let{patchPlugin_:r}=t;r&&r.generateReplacementPatches_(n[Tn].base_,e,t)}else e=Zb(t,n);return eE(t)&&(lR(t),Ls(e,!0)),D0(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==jb?e:void 0}function Zb(e,t){if(qo(t))return t;let n=t[Tn];return n?_h(n,e)?n.modified_?(n.finalized_||(hR(e,n.callbacks_),rE(n,e)),n.copy_):n.base_:t:I0(t,e)}var eE=e=>!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_;function lR(e){let t=e.drafts_;for(let n=t.length-1;n>=0;n--){let i=t[n],{copy_:r}=i;if(!i.modified_||!r||qo(r))continue;if(!qo(i.base_)||i.type_===3){Ls(r,!0);continue}let{assigned_:s}=i;if(i.type_===1&&i.allIndicesReassigned_){if(cR(s)){Ls(r,!0);continue}}else s&&s.forEach((a,o)=>{a&&nE(i,r,o)&&Ls(Rc(r,o,i.type_),!0)});Ls(r)}}function cR(e){for(let[t,n]of e)if(n&&t!=="length")return!0;return!1}function nE(e,t,n){switch(e.type_){case 2:return!0;case 1:return uR(n);default:return typeof n=="string"&&Object.prototype.propertyIsEnumerable.call(t,n)}}function uR(e){let t=+e;return t>>>0===t&&""+t==""+e}function L0(e){e.finalized_=!0,e.scope_.unfinalizedDrafts_--}var _h=(e,t)=>e.scope_===t,fR=[];function iE(e,t,n,i){let r=Hi(e),s=e.type_;if(i!==void 0&&Rc(r,i,s)===t){ph(r,i,n,s);return}if(!e.draftLocations_){let o=e.draftLocations_=new Map;P0(r,(l,c)=>{if(hr(c)){let f=o.get(c)||[];f.push(l),o.set(c,f)}})}let a=e.draftLocations_.get(t)??fR;for(let o of a)ph(r,o,n,s)}function hR(e,t){let n=e.drafts_,i=e.mapSetPlugin_;for(let s=n.length-1;s>=0;s--){let a=n[s];i?.fixSetContents(a);let o=a.parent_;o?.copy_&&a.key_!==void 0&&iE(o,a.draft_,mh(a),a.key_)}for(;t.length>0;)t.pop()(e);let{patchPlugin_:r}=e;for(let s=n.length-1;s>=0;s--){let a=n[s];a.parent_&&a.key_!==void 0?rE(a,e):a.modified_&&r&&r.generatePatches_(a,[],e)}}function rE(e,t){if(e.modified_&&!e.finalized_&&(e.type_===3||e.type_===1&&e.allIndicesReassigned_||(e.assigned_?.size??0)>0)){let{patchPlugin_:i}=t;if(i){let r=i.getPath(e);r&&i.generatePatches_(e,r,t)}L0(e)}}function dR(e,t,n){let{scope_:i}=e;if(hr(n)){let r=n[Tn];_h(r,i)&&r.callbacks_.push(function(){ko(e);let a=mh(r);iE(e,n,a,t)})}else Kn(n)&&e.callbacks_.push(function(){let s=Hi(e);e.type_===3?s.has(n)&&I0(n,i):Rc(s,t,e.type_)===n&&i.drafts_.length>1&&(e.assigned_.get(t)??!1)===!0&&e.copy_&&I0(Rc(e.copy_,t,e.type_),i,nE(e,e.copy_,t))})}function I0(e,t,n=!0){if(!t.immer_.autoFreeze_&&t.unfinalizedDrafts_<1)return e;if(!hr(e)&&Kn(e)){let i=t.immer_.shouldUseStrictIteration(),r=n&&!i&&eE(t);pR(e,t,r?void 0:t.handledSet_??(t.handledSet_=new Set),i,r)}return e}function pR(e,t,n,i,r){let s=[e];for(;s.length;){let a=s.pop();if(qo(a)||n?.has(a))continue;let o=Wo(a)?1:Vr(a)===Object.prototype?0:Ta(a);if(!i&&o<2){let c=o===0?Object.keys(a):void 0,f=c?c.length:a.length,p=!1;for(let u=0;u<f;u++){let d=c?c[u]:u,_=a[d];if(_===null||typeof _!="object"&&typeof _!="function")continue;p=!0;let M=_[Tn];if(M){if(_h(M,t)){let g=mh(M);a[d]=g,L0(M),r&&!M.modified_&&s.push(g)}}else(Wo(_)||Vr(_)===Object.prototype||Kn(_))&&s.push(_)}n&&(p||f>8)&&n.add(a),r&&Object.freeze(a);continue}n?.add(a);let l=o===3?new Set(a):a;o===3&&a.clear(),P0(l,(c,f)=>{if(f===null||typeof f!="object"&&typeof f!="function")o===3&&a.add(f);else if(hr(f)){let p=f[Tn];if(_h(p,t)){let u=mh(p);ph(a,c,u,o),L0(p),r&&!p.modified_&&s.push(u)}else o===3&&a.add(f)}else Kn(f)&&s.push(f),o===3&&a.add(f)},i),r&&Ls(a)}}function mR(e,t){let n=Wo(e),i={type_:n?1:0,scope_:t?t.scope_:tE(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0,childKey_:void 0,childDraft_:void 0},r=i,s=yh;n&&(r=[i],s=vh);let{revoke:a,proxy:o}=Proxy.revocable(r,s);return i.draft_=o,i.revoke_=a,[o,i]}var Kb=Object.prototype.hasOwnProperty,yh={get(e,t){if(t===Tn)return e;let n=e.scope_.arrayMethodsPlugin_,i=e.type_===1&&typeof t=="string";if(i&&n?.isArrayOperationMethod(t))return n.createMethodInterceptor(e,t);let r=Hi(e);if(!Kb.call(r,t))return _R(e,r,t);let s=r[t];if(e.finalized_||s===null||typeof s!="object"&&typeof s!="function"||!Kn(s)||i&&e.operationMethod&&n?.isMutatingArrayMethod(e.operationMethod)&&iR(t))return s;if(s===C0(e.base_,t)||gR(e,t,s)){let a=e.type_===1?+t:t;if(!e.copy_){if(e.childDraft_===void 0)return e.childKey_=a,e.childDraft_=xh(e.scope_,s,e,a);if(e.childKey_===a)return e.childDraft_}ko(e);let o=xh(e.scope_,s,e,a);return e.copy_[a]=o}return s},has(e,t){return t in Hi(e)},ownKeys(e){return Reflect.ownKeys(Hi(e))},set(e,t,n){let i=Hi(e),r=Kb.call(i,t)?void 0:sE(i,t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){let s=U0(e,t)??C0(Hi(e),t),a=s?.[Tn];if(a&&a.base_===n)return ko(e),e.copy_[t]=n,e.assigned_.delete(t),!0;if(nR(n,s)&&(n!==void 0||Gb(e.base_,t,e.type_)))return!0;ko(e),Jb(e)}return e.copy_[t]===n&&(n!==void 0||Gb(e.copy_,t,e.type_))||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_.set(t,!0),dR(e,t,n)),!0},deleteProperty(e,t){return ko(e),C0(e.base_,t)!==void 0||t in e.base_?(e.assigned_.set(t,!1),Jb(e)):e.assigned_.delete(t),e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){let n=Hi(e),i=Reflect.getOwnPropertyDescriptor(n,t);return i&&{[wc]:!0,[hh]:e.type_!==1||t!=="length",[Cc]:i[Cc],[Xo]:U0(e,t)??n[t]}},defineProperty(){ui(11)},getPrototypeOf(e){return Vr(e.base_)},setPrototypeOf(){ui(12)}},vh={get(e,t,n){return yh.get(e[0],t,n)},has(e,t){return t in Hi(e[0])},ownKeys(e){return Reflect.ownKeys(Hi(e[0]))},getOwnPropertyDescriptor(e,t){return yh.getOwnPropertyDescriptor(e[0],t)},defineProperty(){ui(11)},getPrototypeOf(e){return Vr(e[0].base_)},setPrototypeOf(){ui(12)}};vh.deleteProperty=function(e,t){return vh.set.call(this,e,t,void 0)};vh.set=function(e,t,n){return yh.set.call(this,e[0],t,n,e[0])};function U0(e,t){if(e.copy_||e.childDraft_===void 0)return;let n=e.type_===1?+t:t;return e.childKey_===n?e.childDraft_:void 0}function C0(e,t){let n=e[Tn];return n?U0(n,t)??Hi(n)[t]:e[t]}function gR(e,t,n){if(e.type_!==1||!e.allIndicesReassigned_||!Kn(n)||n[Tn])return!1;let i=e;return(i.baseRefs_??(i.baseRefs_=new Set(i.base_))).has(n)}function _R(e,t,n){let i=sE(t,n);return i?Xo in i?i[Xo]:i.get?.call(e.draft_):void 0}function sE(e,t){if(!(t in e))return;let n=Vr(e);for(;n;){let i=Object.getOwnPropertyDescriptor(n,t);if(i)return i;n=Vr(n)}}function Jb(e){let t=e;for(;t&&!t.modified_;){t.modified_=!0;let n=t.parent_;n&&!n.copy_&&n.type_<2&&ko(n),t=n}}function ko(e){if(!e.copy_){e.assigned_=new Map,e.copy_=R0(e.base_,e.scope_.immer_.useStrictShallowCopy_);let t=e.childDraft_;if(t!==void 0){let n=e;e.copy_[n.childKey_]=t,n.childKey_=n.childDraft_=void 0}}}var yR=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(n,i,r)=>{if(Go(n)&&!Go(i)){let a=i;i=n;let o=this;return function(c=a,...f){return o.produce(c,p=>i.call(this,p,...f))}}Go(i)||ui(6),r!==void 0&&!Go(r)&&ui(7);let s;if(Kn(n)){let a=qb(this),o=xh(a,n,void 0),l=!0;try{s=i(o),l=!1}finally{l?D0(a):O0(a)}return Wb(a,r),Yb(s,a)}else if(!n||!B0(n)){if(s=i(n),s===void 0&&(s=n),s===jb&&(s=void 0),this.autoFreeze_&&Ls(s,!0),r){let a=[],o=[];Ea(N0).generateReplacementPatches_(n,s,{patches_:a,inversePatches_:o}),r(a,o)}return s}else ui(1,n)},this.produceWithPatches=(n,i)=>{if(Go(n))return(o,...l)=>this.produceWithPatches(o,c=>n(c,...l));let r,s;return[this.produce(n,i,(o,l)=>{r=o,s=l}),r,s]},A0(e?.autoFreeze)&&this.setAutoFreeze(e.autoFreeze);let t=e?.useStrictShallowCopy;(A0(t)||t==="class_only")&&this.setUseStrictShallowCopy(t),A0(e?.useStrictIteration)&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){Kn(e)||ui(8),hr(e)&&(e=aE(e));let t=qb(this),n=xh(t,e,void 0);return n[Tn].isManual_=!0,O0(t),n}finishDraft(e,t){let n=e&&e[Tn];(!n||!n.isManual_)&&ui(9);let{scope_:i}=n;return Wb(i,t),Yb(void 0,i)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){let r=t[n];if(r.path.length===0&&r.op==="replace"){e=r.value;break}}n>-1&&(t=t.slice(n+1));let i=Ea(N0).applyPatches_;return hr(e)?i(e,t):this.produce(e,r=>i(r,t))}};function xh(e,t,n,i){let[r,s]=Sh(t)?Ea(gh).proxyMap_(t,n):Dc(t)?Ea(gh).proxySet_(t,n):mR(t,n);return(n?.scope_??tE()).drafts_.push(s),s.callbacks_=n?.callbacks_??[],s.key_=i,r}function aE(e){return hr(e)||ui(10,e),oE(e)}function oE(e){if(!Kn(e)||qo(e))return e;let t=e[Tn],n,i=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=R0(t.type_===3?e:t.copy_,t.scope_.immer_.useStrictShallowCopy_),i=t.scope_.immer_.shouldUseStrictIteration()}else n=R0(e,!0);let r=n,s=Dc(n);s&&(n=new Set);let a=t&&!s?t.base_:void 0;return P0(r,(o,l)=>{if(a!==void 0&&l===Rc(a,o,t.type_))return;let c=oE(l);(s||c!==l)&&ph(n,o,c)},i),t&&(t.finalized_=!1),n}var vR=globalThis.Iterator,eI=typeof vR?.from=="function";var xR=new yR,z0=xR.produce;function lE(e){return({dispatch:n,getState:i})=>r=>s=>typeof s=="function"?s(n,i,e):r(s)}var cE=lE(),uE=lE;var SR=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Ac:Ac.apply(null,arguments)};typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION__&&window.__REDUX_DEVTOOLS_EXTENSION__;function Lc(e,t){function n(...i){if(t){let r=t(...i);if(!r)throw new Error(dr(0));return{type:e,payload:r.payload,..."meta"in r&&{meta:r.meta},..."error"in r&&{error:r.error}}}return{type:e,payload:i[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=i=>i!=null&&i.type===e&&Fb(i),n}var dE=class Oc extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Oc.prototype)}static get[Symbol.species](){return Oc}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Oc(...t[0].concat(this)):new Oc(...t.concat(this))}};function fE(e){return Kn(e)?z0(e,()=>{}):e}function Mh(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function MR(e){return typeof e=="boolean"}var bR=()=>function(t){let{thunk:n=!0,immutableCheck:i=!0,serializableCheck:r=!0,actionCreatorCheck:s=!0}=t??{},a=new dE;return n&&(MR(n)?a.push(cE):a.push(uE(n.extraArgument))),a},ER="RTK_autoBatch";var hE=e=>t=>{setTimeout(t,e)},TR=(e,t,n)=>i=>{let r=!1,s,a,o=()=>{r||(r=!0,t?.(s),clearTimeout(a),i())};s=e(o),a=setTimeout(o,n)},AR=(e={type:"raf"})=>t=>(...n)=>{let i=t(...n),r=!0,s=!1,a=!1,o=new Map,l,c=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?TR(window.requestAnimationFrame,window.cancelAnimationFrame,100):hE(10):e.type==="callback"?e.queueNotification:hE(e.timeout),f=()=>{a=!1,s&&(s=!1,l??=Array.from(o.values()),l.forEach(p=>p()))};return Object.assign({},i,{subscribe(p){let u=()=>r&&p(),d=i.subscribe(u);return o.set(u,p),l=void 0,()=>{d(),o.delete(u),l=void 0}},dispatch(p){try{return r=!p?.meta?.[ER],s=!r,s&&(a||(a=!0,c(f))),i.dispatch(p)}finally{r=!0}}})},wR=e=>function(n){let{autoBatch:i=!0}=n??{},r=new dE(e);return i&&r.push(AR(typeof i=="object"?i:void 0)),r};function pE(e){let t=bR(),{reducer:n=void 0,middleware:i,devTools:r=!0,duplicateMiddlewareCheck:s=!0,preloadedState:a=void 0,enhancers:o=void 0}=e||{},l;if(typeof n=="function")l=n;else if(uh(n))l=T0(n);else throw new Error(dr(1));let c;typeof i=="function"?c=i(t):c=t();let f=Ac;r&&(f=SR({trace:!1,...typeof r=="object"&&r}));let p=zb(...c),u=wR(p),d=typeof o=="function"?o(u):u(),_=f(...d);return E0(l,a,_)}function mE(e){let t={},n=[],i,r={addCase(s,a){let o=typeof s=="string"?s:s.type;if(!o)throw new Error(dr(28));if(o in t)throw new Error(dr(29));return t[o]=a,r},addAsyncThunk(s,a){return a.pending&&(t[s.pending.type]=a.pending),a.rejected&&(t[s.rejected.type]=a.rejected),a.fulfilled&&(t[s.fulfilled.type]=a.fulfilled),a.settled&&n.push({matcher:s.settled,reducer:a.settled}),r},addMatcher(s,a){return n.push({matcher:s,reducer:a}),r},addDefaultCase(s){return i=s,r}};return e(r),[t,n,i]}function CR(e){return typeof e=="function"}function RR(e,t){let[n,i,r]=mE(t),s;if(CR(e))s=()=>fE(e());else{let l=fE(e);s=()=>l}function a(l,c,f){if(hr(l)){let p=c(l,f);return p===void 0?l:p}else{if(Kn(l))return z0(l,p=>c(p,f));{let p=c(l,f);if(p===void 0){if(l===null)return l;throw new Error(dr(9))}return p}}}function o(l=s(),c){let f=n[c.type],p;for(let{matcher:u,reducer:d}of i)u(c)&&d&&(p??=[]).push(d);if(!f&&!p)return r?a(l,r,c):l;if(f&&(l=a(l,f,c)),p)for(let u of p)l=a(l,u,c);return l}return o.getInitialState=s,o}var NR=Symbol.for("rtk-slice-createasyncthunk");function DR(e,t){return`${e}/${t}`}function OR({creators:e}={}){let t=e?.asyncThunk?.[NR];return function(i){let{name:r,reducerPath:s=r}=i;if(!r)throw new Error(dr(11));typeof process<"u";let a=(typeof i.reducers=="function"?i.reducers(IR()):i.reducers)||{},o=Object.keys(a),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},c={addCase(x,v){let T=typeof x=="string"?x:x.type;if(!T)throw new Error(dr(12));if(T in l.sliceCaseReducersByType)throw new Error(dr(13));return l.sliceCaseReducersByType[T]=v,c},addMatcher(x,v){return l.sliceMatchers.push({matcher:x,reducer:v}),c},exposeAction(x,v){return l.actionCreators[x]=v,c},exposeCaseReducer(x,v){return l.sliceCaseReducersByName[x]=v,c}};o.forEach(x=>{let v=a[x],T={reducerName:x,type:DR(r,x),createNotation:typeof i.reducers=="function"};PR(v)?zR(T,v,c,t):UR(T,v,c)});function f(){let[x={},v=[],T=void 0]=typeof i.extraReducers=="function"?mE(i.extraReducers):[i.extraReducers],A={...x,...l.sliceCaseReducersByType};return RR(i.initialState,y=>{for(let E in A)y.addCase(E,A[E]);for(let E of l.sliceMatchers)y.addMatcher(E.matcher,E.reducer);for(let E of v)y.addMatcher(E.matcher,E.reducer);T&&y.addDefaultCase(T)})}let p=x=>x,u=new Map,d=new WeakMap,_;function M(x,v){return _||(_=f()),_(x,v)}function g(){return _||(_=f()),_.getInitialState()}function h(x,v=!1){function T(y){let E=y[x];return typeof E>"u"&&v&&(E=Mh(d,T,g)),E}function A(y=p){return Mh(Mh(u,v,()=>new WeakMap),y,()=>{let E={};for(let[I,R]of Object.entries(i.selectors??{}))E[I]=LR(R,y,()=>Mh(d,y,g),v);return E})}return{reducerPath:x,getSelectors:A,get selectors(){return A(T)},selectSlice:T}}let m={name:r,reducer:M,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:g,...h(s),injectInto(x,{reducerPath:v,...T}={}){let A=v??s;return x.inject({reducerPath:A,reducer:M},T),{...m,...h(A,!0)}}};return m}}function LR(e,t,n,i){function r(s,...a){let o=t(s);return typeof o>"u"&&i&&(o=n()),e(o,...a)}return r.unwrapped=e,r}var gE=OR();function IR(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function UR({type:e,reducerName:t,createNotation:n},i,r){let s,a;if("reducer"in i){if(n&&!BR(i))throw new Error(dr(17));s=i.reducer,a=i.prepare}else s=i;r.addCase(e,s).exposeCaseReducer(t,s).exposeAction(t,a?Lc(e,a):Lc(e))}function PR(e){return e._reducerDefinitionType==="asyncThunk"}function BR(e){return e._reducerDefinitionType==="reducerWithPrepare"}function zR({type:e,reducerName:t},n,i,r){if(!r)throw new Error(dr(18));let{payloadCreator:s,fulfilled:a,pending:o,rejected:l,settled:c,options:f}=n,p=r(e,s,f);i.exposeAction(t,p),a&&i.addCase(p.fulfilled,a),o&&i.addCase(p.pending,o),l&&i.addCase(p.rejected,l),c&&i.addMatcher(p.settled,c),i.exposeCaseReducer(t,{fulfilled:a||bh,pending:o||bh,rejected:l||bh,settled:c||bh})}function bh(){}var _E="listener",yE="completed",vE="cancelled",cI=`task-${vE}`,uI=`task-${yE}`,fI=`${_E}-${vE}`,hI=`${_E}-${yE}`;var{assign:xE}=Object;var F0="listenerMiddleware";var FR=xE(Lc(`${F0}/add`),{withTypes:()=>FR}),dI=Lc(`${F0}/removeAll`),VR=xE(Lc(`${F0}/remove`),{withTypes:()=>VR});function dr(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var we=xu(Xa(),1);var HR=Symbol.for("react.forward_ref");var GR=Symbol.for("react.memo");var kR=HR,XR=GR;function WR(e){e()}function qR(){let e=null,t=null;return{clear(){e=null,t=null},notify(){WR(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){let n=[],i=e;for(;i;)n.push(i),i=i.next;return n},subscribe(n){let i=!0,r=t={callback:n,next:null,prev:t};return r.prev?r.prev.next=r:e=r,function(){!i||e===null||(i=!1,r.next?r.next.prev=r.prev:t=r.prev,r.prev?r.prev.next=r.next:e=r.next)}}}}var SE={notify(){},get:()=>[]};function YR(e,t){let n,i=SE,r=0,s=!1;function a(M){f();let g=i.subscribe(M),h=!1;return()=>{h||(h=!0,g(),p())}}function o(){i.notify()}function l(){_.onStateChange&&_.onStateChange()}function c(){return s}function f(){r++,n||(n=t?t.addNestedSub(l):e.subscribe(l),i=qR())}function p(){r--,n&&r===0&&(n(),n=void 0,i.clear(),i=SE)}function u(){s||(s=!0,f())}function d(){s&&(s=!1,p())}let _={addNestedSub:a,notifyNestedSubs:o,handleChangeWrapper:l,isSubscribed:c,trySubscribe:u,tryUnsubscribe:d,getListeners:()=>i};return _}var ZR=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",KR=ZR(),JR=()=>typeof navigator<"u"&&navigator.product==="ReactNative",jR=JR(),QR=()=>KR||jR?we.useLayoutEffect:we.useEffect,$R=QR();var t3={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},e3={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},gI={[kR]:t3,[XR]:e3};var _I=Object.prototype;var n3=Symbol.for("react-redux-context"),i3=typeof globalThis<"u"?globalThis:{};function r3(){if(!we.createContext)return{};let e=i3[n3]??=new Map,t=e.get(we.createContext);return t||(t=we.createContext(null),e.set(we.createContext,t)),t}var Is=r3();function ME(e){let{children:t,context:n,serverState:i,store:r}=e,s=we.useMemo(()=>{let l=YR(r);return{store:r,subscription:l,getServerState:i!=null?()=>i:void 0}},[r,i]),a=we.useMemo(()=>r.getState(),[r]);return $R(()=>{let{subscription:l}=s;return l.onStateChange=l.notifyNestedSubs,l.trySubscribe(),a!==r.getState()&&l.notifyNestedSubs(),()=>{l.tryUnsubscribe(),l.onStateChange=void 0}},[s,a]),we.createElement((n||Is).Provider,{value:s},t)}function V0(e=Is){return function(){return we.useContext(e)}}var bE=V0();function EE(e=Is){let t=e===Is?bE:V0(e),n=()=>{let{store:i}=t();return i};return Object.assign(n,{withTypes:()=>n}),n}var s3=EE();function a3(e=Is){let t=e===Is?s3:EE(e),n=()=>t().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var Eh=a3(),o3=(e,t)=>e===t,l3={};function c3(e,t,n,i,r){let s=!1,a,o,l=c=>{if(s&&Object.is(a,c))return o;let f=t(c),p=s?o:e.value;return a=c,(s||e.hasValue)&&n(p,f)?o=p:o=f,s=!0,e.hasValue=!0,e.value=o,o};return{selector:t,equalityFn:n,getState:i,getServerState:r,getSnapshot:()=>l(i()),getServerSnapshot:()=>l((r||i)())}}function u3(e=Is){let t=e===Is?bE:V0(e),n=(i,r=l3)=>{let s=typeof r=="function"?r:r.equalityFn===void 0?o3:r.equalityFn,a=t(),{store:o,subscription:l,getServerState:c}=a,f=i,p=we.useRef(null);p.current===null&&(p.current={hasValue:!1,value:void 0,snapshot:null});let u=p.current,d=u.snapshot;(d===null||d.selector!==f||d.equalityFn!==s||d.getState!==o.getState||d.getServerState!==c)&&(d=c3(u,f,s,o.getState,c),u.snapshot=d);let _=we.useSyncExternalStore(l.addNestedSub,d.getSnapshot,d.getServerSnapshot);return we.useDebugValue(_),_};return Object.assign(n,{withTypes:()=>n}),n}var Yo=u3();var ZE=0,m_=1,KE=2;var nu=1,JE=2,gl=3,Ys=0,zn=1,vr=2,La=0,_l=1,iu=2,g_=3,__=4,jE=5;var Ia=100,QE=101,$E=102,t1=103,e1=104,n1=200,i1=201,r1=202,s1=203,y_=204,v_=205,a1=206,o1=207,l1=208,c1=209,u1=210,f1=211,h1=212,d1=213,p1=214,Kh=0,Jh=1,jh=2,ll=3,Qh=4,$h=5,td=6,ed=7,x_=0,m1=1,g1=2,xr=0,S_=1,M_=2,b_=3,E_=4,T_=5,A_=6,w_=7;var C_=300,Ua=301,yl=302,wd=303,Cd=304,nd=1e3,mr=1001,id=1002,ln=1003,_1=1004;var ru=1005;var Bn=1006,Rd=1007;var Kr=1008;var _i=1009,R_=1010,N_=1011,vl=1012,Nd=1013,qi=1014,Yi=1015,Zi=1016,Dd=1017,Od=1018,Pa=1020,D_=35902,O_=35899,L_=1021,I_=1022,Ki=1023,Yr=1026,Jr=1027,U_=1028,Ld=1029,Zs=1030,Id=1031;var Ud=1033,su=33776,au=33777,ou=33778,lu=33779,Pd=35840,Bd=35841,zd=35842,Fd=35843,Vd=36196,Hd=37492,Gd=37496,kd=37488,Xd=37489,cu=37490,Wd=37491,qd=37808,Yd=37809,Zd=37810,Kd=37811,Jd=37812,jd=37813,Qd=37814,$d=37815,tp=37816,ep=37817,np=37818,ip=37819,rp=37820,sp=37821,ap=36492,op=36494,lp=36495,cp=36283,up=36284,uu=36285,fp=36286;var Fc=2300,rd=2301,Yh=2302,l_=2303,c_=2400,u_=2401,f_=2402;var y1=3200;var P_=0,v1=1,jr="",di="srgb",Vc="srgb-linear",Hc="linear",de="srgb";var Zh=7680;var x1=519,S1=512,M1=513,b1=514,B_=515,E1=516,T1=517,z_=518,F_=519,A1=35044,V_=35048;var H_="300 es",Ri=2e3,Gc=2001;function f3(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function h3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function kc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function w1(){let e=kc("canvas");return e.style.display="block",e}var TE={},cl=null;function G_(...e){let t="THREE."+e.shift();cl?cl("log",t,...e):console.log(t,...e)}function C1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ot(...e){e=C1(e);let t="THREE."+e.shift();if(cl)cl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function It(...e){e=C1(e);let t="THREE."+e.shift();if(cl)cl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function zc(...e){let t=e.join(" ");t in TE||(TE[t]=!0,Ot(...e))}function R1(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var N1={[Kh]:Kh,[jh]:td,[Qh]:Qh,[ll]:$h,[Jh]:Jh,[td]:jh,[ed]:ed,[$h]:ll},gr=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var H0=Math.PI/180,sd=180/Math.PI;function fu(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[e&255]+An[e>>8&255]+An[e>>16&255]+An[e>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[n&63|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function $t(e,t,n){return Math.max(t,Math.min(n,e))}function d3(e,t){return(e%t+t)%t}function G0(e,t,n){return(1-n)*e+n*t}function D1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function k_(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function p3(e,t){if(t.constructor===Float32Array)return e;let n=k_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function m3(e,t){if(t.constructor===Float32Array)return e;let n=k_(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=$t(this.x,t.x,n.x),this.y=$t(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=$t(this.x,t,n),this.y=$t(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_r=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],p=i[r+3],u=s[a+0],d=s[a+1],_=s[a+2],M=s[a+3];if(p!==M||l!==u||c!==d||f!==_){let g=l*u+c*d+f*_+p*M;g<0&&(u=-u,d=-d,_=-_,M=-M,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),x=Math.sin(m);h=Math.sin(h*m)/x,o=Math.sin(o*m)/x,l=l*h+u*o,c=c*h+d*o,f=f*h+_*o,p=p*h+M*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+_*o,p=p*h+M*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],p=s[a],u=s[a+1],d=s[a+2],_=s[a+3];return t[n]=o*_+f*p+l*d-c*u,t[n+1]=l*_+f*u+c*p-o*d,t[n+2]=c*_+f*d+o*u-l*p,t[n+3]=f*_-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),p=o(s/2),u=l(i/2),d=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=u*f*p+c*d*_,this._y=c*d*p-u*f*_,this._z=c*f*_+u*d*p,this._w=c*f*p-u*d*_;break;case"YXZ":this._x=u*f*p+c*d*_,this._y=c*d*p-u*f*_,this._z=c*f*_-u*d*p,this._w=c*f*p+u*d*_;break;case"ZXY":this._x=u*f*p-c*d*_,this._y=c*d*p+u*f*_,this._z=c*f*_+u*d*p,this._w=c*f*p-u*d*_;break;case"ZYX":this._x=u*f*p-c*d*_,this._y=c*d*p+u*f*_,this._z=c*f*_-u*d*p,this._w=c*f*p+u*d*_;break;case"YZX":this._x=u*f*p+c*d*_,this._y=c*d*p+u*f*_,this._z=c*f*_-u*d*p,this._w=c*f*p-u*d*_;break;case"XZY":this._x=u*f*p-c*d*_,this._y=c*d*p-u*f*_,this._z=c*f*_+u*d*p,this._w=c*f*p+u*d*_;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,a=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(AE.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(AE.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),f=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+l*c+a*p-o*f,this.y=i+l*f+o*c-s*p,this.z=r+l*p+s*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=$t(this.x,t.x,n.x),this.y=$t(this.y,t.y,n.y),this.z=$t(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=$t(this.x,t,n),this.y=$t(this.y,t,n),this.z=$t(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return k0.copy(this).projectOnVector(t),this.sub(k0)}reflect(t){return this.sub(k0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},k0=new V,AE=new _r,Pt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,a,o,l,c)}set(t,n,i,r,s,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],_=i[8],M=r[0],g=r[3],h=r[6],m=r[1],x=r[4],v=r[7],T=r[2],A=r[5],y=r[8];return s[0]=a*M+o*m+l*T,s[3]=a*g+o*x+l*A,s[6]=a*h+o*v+l*y,s[1]=c*M+f*m+p*T,s[4]=c*g+f*x+p*A,s[7]=c*h+f*v+p*y,s[2]=u*M+d*m+_*T,s[5]=u*g+d*x+_*A,s[8]=u*h+d*v+_*y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*a*f-n*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*a-o*c,u=o*l-f*s,d=c*s-a*l,_=n*p+i*u+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=p*M,t[1]=(r*c-f*i)*M,t[2]=(o*i-r*a)*M,t[3]=u*M,t[4]=(f*n-r*l)*M,t[5]=(r*s-o*n)*M,t[6]=d*M,t[7]=(i*l-c*n)*M,t[8]=(a*n-i*s)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(t,n){return zc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(X0.makeScale(t,n)),this}rotate(t){return zc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(X0.makeRotation(-t)),this}translate(t,n){return zc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(X0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},X0=new Pt,wE=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),CE=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g3(){let e={enabled:!0,workingColorSpace:Vc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===de&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(r.r=ol(r.r),r.g=ol(r.g),r.b=ol(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jr?Hc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Vc]:{primaries:t,whitePoint:i,transfer:Hc,toXYZ:wE,fromXYZ:CE,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:i,transfer:de,toXYZ:wE,fromXYZ:CE,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),e}var Qt=g3();function qr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ol(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Zo,ad=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zo===void 0&&(Zo=kc("canvas")),Zo.width=t.width,Zo.height=t.height;let r=Zo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Zo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=kc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qr(n[i]/255)*255):n[i]=qr(n[i]);return{data:n,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_3=0,ul=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_3++}),this.uuid=fu(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(W0(r[a].image)):s.push(W0(r[a]))}else s=W0(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function W0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ad.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var y3=0,q0=new V,Qn=class e extends gr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=mr,r=mr,s=Bn,a=Kr,o=Ki,l=_i,c=e.DEFAULT_ANISOTROPY,f=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y3++}),this.uuid=fu(),this.name="",this.source=new ul(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(q0).x}get height(){return this.source.getSize(q0).y}get depth(){return this.source.getSize(q0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ot(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ot(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==C_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nd:t.x=t.x-Math.floor(t.x);break;case mr:t.x=t.x<0?0:1;break;case id:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nd:t.y=t.y-Math.floor(t.y);break;case mr:t.y=t.y<0?0:1;break;case id:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=C_;Qn.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,r=1){this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],_=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,v=(d+1)/2,T=(h+1)/2,A=(f+u)/4,y=(p+M)/4,E=(_+g)/4;return x>v&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=A/i,s=y/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=A/r,s=E/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=y/s,r=E/s),this.set(i,r,s,n),this}let m=Math.sqrt((g-_)*(g-_)+(p-M)*(p-M)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(p-M)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=$t(this.x,t.x,n.x),this.y=$t(this.y,t.y,n.y),this.z=$t(this.z,t.z,n.z),this.w=$t(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=$t(this.x,t,n),this.y=$t(this.y,t,n),this.z=$t(this.z,t,n),this.w=$t(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},od=class extends gr{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ze(0,0,t,n),this.scissorTest=!1,this.viewport=new ze(0,0,t,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Qn({width:t,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new ul(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends od{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Xc=class extends Qn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ld=class extends Qn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,r,s,a,o,l,c,f,p,u,d,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,a,o,l,c,f,p,u,d,_,M,g)}set(t,n,i,r,s,a,o,l,c,f,p,u,d,_,M,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=_,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,r=1/Ko.setFromMatrixColumn(t,0).length(),s=1/Ko.setFromMatrixColumn(t,1).length(),a=1/Ko.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let u=a*f,d=a*p,_=o*f,M=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+_*c,n[5]=u-M*c,n[9]=-o*l,n[2]=M-u*c,n[6]=_+d*c,n[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,_=c*f,M=c*p;n[0]=u+M*o,n[4]=_*o-d,n[8]=a*c,n[1]=a*p,n[5]=a*f,n[9]=-o,n[2]=d*o-_,n[6]=M+u*o,n[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,_=c*f,M=c*p;n[0]=u-M*o,n[4]=-a*p,n[8]=_+d*o,n[1]=d+_*o,n[5]=a*f,n[9]=M-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*p,_=o*f,M=o*p;n[0]=l*f,n[4]=_*c-d,n[8]=u*c+M,n[1]=l*p,n[5]=M*c+u,n[9]=d*c-_,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,_=o*l,M=o*c;n[0]=l*f,n[4]=M-u*p,n[8]=_*p+d,n[1]=p,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+_,n[10]=u-M*p}else if(t.order==="XZY"){let u=a*l,d=a*c,_=o*l,M=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+M,n[5]=a*f,n[9]=d*p-_,n[2]=_*p-d,n[6]=o*f,n[10]=M*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v3,t,x3)}lookAt(t,n,i){let r=this.elements;return fi.subVectors(t,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Us.crossVectors(i,fi),Us.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Us.crossVectors(i,fi)),Us.normalize(),Th.crossVectors(fi,Us),r[0]=Us.x,r[4]=Th.x,r[8]=fi.x,r[1]=Us.y,r[5]=Th.y,r[9]=fi.y,r[2]=Us.z,r[6]=Th.z,r[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],_=i[2],M=i[6],g=i[10],h=i[14],m=i[3],x=i[7],v=i[11],T=i[15],A=r[0],y=r[4],E=r[8],I=r[12],R=r[1],L=r[5],z=r[9],W=r[13],O=r[2],k=r[6],Y=r[10],H=r[14],it=r[3],G=r[7],j=r[11],Q=r[15];return s[0]=a*A+o*R+l*O+c*it,s[4]=a*y+o*L+l*k+c*G,s[8]=a*E+o*z+l*Y+c*j,s[12]=a*I+o*W+l*H+c*Q,s[1]=f*A+p*R+u*O+d*it,s[5]=f*y+p*L+u*k+d*G,s[9]=f*E+p*z+u*Y+d*j,s[13]=f*I+p*W+u*H+d*Q,s[2]=_*A+M*R+g*O+h*it,s[6]=_*y+M*L+g*k+h*G,s[10]=_*E+M*z+g*Y+h*j,s[14]=_*I+M*W+g*H+h*Q,s[3]=m*A+x*R+v*O+T*it,s[7]=m*y+x*L+v*k+T*G,s[11]=m*E+x*z+v*Y+T*j,s[15]=m*I+x*W+v*H+T*Q,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],_=t[3],M=t[7],g=t[11],h=t[15],m=l*d-c*u,x=o*d-c*p,v=o*u-l*p,T=a*d-c*f,A=a*u-l*f,y=a*p-o*f;return n*(M*m-g*x+h*v)-i*(_*m-g*T+h*A)+r*(_*x-M*T+h*y)-s*(_*v-M*A+g*y)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],_=t[12],M=t[13],g=t[14],h=t[15],m=n*o-i*a,x=n*l-r*a,v=n*c-s*a,T=i*l-r*o,A=i*c-s*o,y=r*c-s*l,E=f*M-p*_,I=f*g-u*_,R=f*h-d*_,L=p*g-u*M,z=p*h-d*M,W=u*h-d*g,O=m*W-x*z+v*L+T*R-A*I+y*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=(o*W-l*z+c*L)*k,t[1]=(r*z-i*W-s*L)*k,t[2]=(M*y-g*A+h*T)*k,t[3]=(u*A-p*y-d*T)*k,t[4]=(l*R-a*W-c*I)*k,t[5]=(n*W-r*R+s*I)*k,t[6]=(g*v-_*y-h*x)*k,t[7]=(f*y-u*v+d*x)*k,t[8]=(a*z-o*R+c*E)*k,t[9]=(i*R-n*z-s*E)*k,t[10]=(_*A-M*v+h*m)*k,t[11]=(p*v-f*A-d*m)*k,t[12]=(o*I-a*L-l*E)*k,t[13]=(n*L-i*I+r*E)*k,t[14]=(M*x-_*T-g*m)*k,t[15]=(f*T-p*x+u*m)*k,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,f=a+a,p=o+o,u=s*c,d=s*f,_=s*p,M=a*f,g=a*p,h=o*p,m=l*c,x=l*f,v=l*p,T=i.x,A=i.y,y=i.z;return r[0]=(1-(M+h))*T,r[1]=(d+v)*T,r[2]=(_-x)*T,r[3]=0,r[4]=(d-v)*A,r[5]=(1-(u+h))*A,r[6]=(g+m)*A,r[7]=0,r[8]=(_+x)*y,r[9]=(g-m)*y,r[10]=(1-(u+M))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ko.set(r[0],r[1],r[2]).length(),o=Ko.set(r[4],r[5],r[6]).length(),l=Ko.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Gi.copy(this);let c=1/a,f=1/o,p=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=f,Gi.elements[5]*=f,Gi.elements[6]*=f,Gi.elements[8]*=p,Gi.elements[9]*=p,Gi.elements[10]*=p,n.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,r,s,a,o=Ri,l=!1){let c=this.elements,f=2*s/(n-t),p=2*s/(i-r),u=(n+t)/(n-t),d=(i+r)/(i-r),_,M;if(l)_=s/(a-s),M=a*s/(a-s);else if(o===Ri)_=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Gc)_=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,a,o=Ri,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-r),u=-(n+t)/(n-t),d=-(i+r)/(i-r),_,M;if(l)_=1/(a-s),M=a/(a-s);else if(o===Ri)_=-2/(a-s),M=-(a+s)/(a-s);else if(o===Gc)_=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Ko=new V,Gi=new Ne,v3=new V(0,0,0),x3=new V(1,1,1),Us=new V,Th=new V,fi=new V,RE=new Ne,NE=new _r,Hs=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],p=r[2],u=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return RE.makeRotationFromQuaternion(t),this.setFromRotationMatrix(RE,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return NE.setFromEuler(this),this.setFromQuaternion(NE,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hs.DEFAULT_ORDER="XYZ";var Wc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S3=0,DE=new V,Jo=new _r,Hr=new Ne,Ah=new V,Ic=new V,M3=new V,b3=new _r,OE=new V(1,0,0),LE=new V(0,1,0),IE=new V(0,0,1),UE={type:"added"},E3={type:"removed"},jo={type:"childadded",child:null},Y0={type:"childremoved",child:null},mi=class e extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S3++}),this.uuid=fu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Hs,i=new _r,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Pt}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Jo.setFromAxisAngle(t,n),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(t,n){return Jo.setFromAxisAngle(t,n),this.quaternion.premultiply(Jo),this}rotateX(t){return this.rotateOnAxis(OE,t)}rotateY(t){return this.rotateOnAxis(LE,t)}rotateZ(t){return this.rotateOnAxis(IE,t)}translateOnAxis(t,n){return DE.copy(t).applyQuaternion(this.quaternion),this.position.add(DE.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(OE,t)}translateY(t){return this.translateOnAxis(LE,t)}translateZ(t){return this.translateOnAxis(IE,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ah.copy(t):Ah.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hr.lookAt(Ic,Ah,this.up):Hr.lookAt(Ah,Ic,this.up),this.quaternion.setFromRotationMatrix(Hr),r&&(Hr.extractRotation(r.matrixWorld),Jo.setFromRotationMatrix(Hr),this.quaternion.premultiply(Jo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(UE),jo.child=t,this.dispatchEvent(jo),jo.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(E3),Y0.child=t,this.dispatchEvent(Y0),Y0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(UE),jo.child=t,this.dispatchEvent(jo),jo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ic,t,M3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ic,b3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),p=a(t.shapes),u=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mi.DEFAULT_UP=new V(0,1,0);mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Na=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},T3={type:"move"},fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=n.getJointPose(M,i),h=this._getHandJoint(c,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T3)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Na;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},O1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},wh={h:0,s:0,l:0};function Z0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Zt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=Qt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Qt.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=Qt.workingColorSpace){if(t=d3(t,1),n=$t(n,0,1),i=$t(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Z0(a,s,t+1/3),this.g=Z0(a,s,t),this.b=Z0(a,s,t-1/3)}return Qt.colorSpaceToWorking(this,r),this}setStyle(t,n=di){function i(s){s!==void 0&&parseFloat(s)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ot("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=di){let i=O1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}copyLinearToSRGB(t){return this.r=ol(t.r),this.g=ol(t.g),this.b=ol(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return Qt.workingToColorSpace(wn.copy(this),t),Math.round($t(wn.r*255,0,255))*65536+Math.round($t(wn.g*255,0,255))*256+Math.round($t(wn.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Qt.workingColorSpace){Qt.workingToColorSpace(wn.copy(this),n);let i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=Qt.workingColorSpace){return Qt.workingToColorSpace(wn.copy(this),n),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=di){Qt.workingToColorSpace(wn.copy(this),t);let n=wn.r,i=wn.g,r=wn.b;return t!==di?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+n,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ps),t.getHSL(wh);let i=G0(Ps.h,wh.h,n),r=G0(Ps.s,wh.s,n),s=G0(Ps.l,wh.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Zt;Zt.NAMES=O1;var qc=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hs,this.environmentIntensity=1,this.environmentRotation=new Hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ki=new V,Gr=new V,K0=new V,kr=new V,Qo=new V,$o=new V,PE=new V,J0=new V,j0=new V,Q0=new V,$0=new ze,t_=new ze,e_=new ze,Vs=class e{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),ki.subVectors(t,n),r.cross(ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){ki.subVectors(r,n),Gr.subVectors(i,n),K0.subVectors(t,n);let a=ki.dot(ki),o=ki.dot(Gr),l=ki.dot(K0),c=Gr.dot(Gr),f=Gr.dot(K0),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,_=(a*f-o*l)*u;return s.set(1-d-_,_,d)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(t,n,i,r,s,a,o,l){return this.getBarycoord(t,n,i,r,kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,kr.x),l.addScaledVector(a,kr.y),l.addScaledVector(o,kr.z),l)}static getInterpolatedAttribute(t,n,i,r,s,a){return $0.setScalar(0),t_.setScalar(0),e_.setScalar(0),$0.fromBufferAttribute(t,n),t_.fromBufferAttribute(t,i),e_.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector($0,s.x),a.addScaledVector(t_,s.y),a.addScaledVector(e_,s.z),a}static isFrontFacing(t,n,i,r){return ki.subVectors(i,n),Gr.subVectors(t,n),ki.cross(Gr).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),Gr.subVectors(this.a,this.b),ki.cross(Gr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,a,o;Qo.subVectors(r,i),$o.subVectors(s,i),J0.subVectors(t,i);let l=Qo.dot(J0),c=$o.dot(J0);if(l<=0&&c<=0)return n.copy(i);j0.subVectors(t,r);let f=Qo.dot(j0),p=$o.dot(j0);if(f>=0&&p<=f)return n.copy(r);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(Qo,a);Q0.subVectors(t,s);let d=Qo.dot(Q0),_=$o.dot(Q0);if(_>=0&&d<=_)return n.copy(s);let M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector($o,o);let g=f*_-d*p;if(g<=0&&p-f>=0&&d-_>=0)return PE.subVectors(s,r),o=(p-f)/(p-f+(d-_)),n.copy(r).addScaledVector(PE,o);let h=1/(g+M+u);return a=M*h,o=u*h,n.copy(i).addScaledVector(Qo,a).addScaledVector($o,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gs=class{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Xi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Xi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Xi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(s,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ch.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ch.copy(i.boundingBox)),Ch.applyMatrix4(t.matrixWorld),this.union(Ch)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uc),Rh.subVectors(this.max,Uc),tl.subVectors(t.a,Uc),el.subVectors(t.b,Uc),nl.subVectors(t.c,Uc),Bs.subVectors(el,tl),zs.subVectors(nl,el),Aa.subVectors(tl,nl);let n=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-Aa.z,Aa.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,Aa.z,0,-Aa.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-Aa.y,Aa.x,0];return!n_(n,tl,el,nl,Rh)||(n=[1,0,0,0,1,0,0,0,1],!n_(n,tl,el,nl,Rh))?!1:(Nh.crossVectors(Bs,zs),n=[Nh.x,Nh.y,Nh.z],n_(n,tl,el,nl,Rh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xr=[new V,new V,new V,new V,new V,new V,new V,new V],Xi=new V,Ch=new Gs,tl=new V,el=new V,nl=new V,Bs=new V,zs=new V,Aa=new V,Uc=new V,Rh=new V,Nh=new V,wa=new V;function n_(e,t,n,i,r){for(let s=0,a=e.length-3;s<=a;s+=3){wa.fromArray(e,s);let o=r.x*Math.abs(wa.x)+r.y*Math.abs(wa.y)+r.z*Math.abs(wa.z),l=t.dot(wa),c=n.dot(wa),f=i.dot(wa);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ke=new V,Dh=new se,A3=0,Jn=class extends gr{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A3++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=A1,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=t!==void 0?k_(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Dh.fromBufferAttribute(this,n),Dh.applyMatrix3(t),this.setXY(n,Dh.x,Dh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyMatrix3(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyMatrix4(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyNormalMatrix(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.transformDirection(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):p3(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):m3(t,this.array)}};var Yc=class extends Jn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Zc=class extends Jn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var jn=class extends Jn{constructor(t,n,i){super(new Float32Array(t),n,i)}},w3=new Gs,Pc=new V,i_=new V,Da=class{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):w3.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pc.subVectors(t,this.center);let n=Pc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Pc,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(i_.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pc.copy(t.center).add(i_)),this.expandByPoint(Pc.copy(t.center).sub(i_))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},C3=0,Ci=new Ne,r_=new mi,il=new V,hi=new Gs,Bc=new Gs,on=new V,Ni=class e extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C3++}),this.uuid=fu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(f3(t)?Zc:Yc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,n,i){return Ci.makeTranslation(t,n,i),this.applyMatrix4(Ci),this}scale(t,n,i){return Ci.makeScale(t,n,i),this.applyMatrix4(Ci),this}lookAt(t){return r_.lookAt(t),r_.updateMatrix(),this.applyMatrix4(r_.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(il).negate(),this.translate(il.x,il.y,il.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jn(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Da);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Bc.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(hi.min,Bc.min),hi.expandByPoint(on),on.addVectors(hi.max,Bc.max),hi.expandByPoint(on)):(hi.expandByPoint(Bc.min),hi.expandByPoint(Bc.max))}hi.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)on.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(on));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)on.fromBufferAttribute(o,c),l&&(il.fromBufferAttribute(t,c),on.add(il)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new V,l[I]=new V;let f=new V,p=new V,u=new V,d=new se,_=new se,M=new se,g=new V,h=new V;function m(I,R,L){c[I]=c[R]=c[L]=1,f.fromBufferAttribute(i,I),p.fromBufferAttribute(i,R),u.fromBufferAttribute(i,L),d.fromBufferAttribute(s,I),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,L),p.sub(f),u.sub(f),_.sub(d),M.sub(d);let z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(z),h.copy(u).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(z),o[I].add(g),o[R].add(g),o[L].add(g),l[I].add(h),l[R].add(h),l[L].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,R=x.length;I<R;++I){let L=x[I],z=L.start,W=L.count;for(let O=z,k=z+W;O<k;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new V,T=new V,A=new V,y=new V;function E(I){A.fromBufferAttribute(r,I),y.copy(A);let R=o[I];v.copy(R),v.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(y,R);let z=T.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,z)}for(let I=0,R=i.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,f=new V,p=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let _=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,g),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*f;for(let h=0;h<f;h++)u[_++]=c[d++]}return new Jn(u,f,p)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(r[l]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(n))}let s=t.morphAttributes;for(let c in s){let f=[],p=s[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var s_=new V,R3=new V,N3=new Pt,Wi=class{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=s_.subVectors(i,n).cross(R3.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let r=t.delta(s_),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||N3.getNormalMatrix(t),r=this.coplanarPoint(s_).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D3=0,ks=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D3++}),this.uuid=fu(),this.name="",this.type="Material",this.blending=_l,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=y_,this.blendDst=v_,this.blendEquation=Ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zh,this.stencilZFail=Zh,this.stencilZPass=Zh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ot(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Ot(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wr=new V,a_=new V,Oh=new V,Lh=new V,Kc=class{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Wr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Wr.copy(this.origin).addScaledVector(this.direction,n),Wr.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){a_.copy(t).add(n).multiplyScalar(.5),Oh.copy(n).sub(t).normalize(),Lh.copy(this.origin).sub(a_);let s=t.distanceTo(n)*.5,a=-this.direction.dot(Oh),o=Lh.dot(this.direction),l=-Lh.dot(Oh),c=Lh.lengthSq(),f=Math.abs(1-a*a),p,u,d,_;if(f>0)if(p=a*l-o,u=a*o-l,_=s*f,p>=0)if(u>=-_)if(u<=_){let M=1/f;p*=M,u*=M,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-a*s+o)),u=p>0?-s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(p=Math.max(0,-(a*s+o)),u=p>0?s:Math.min(Math.max(-s,-l),s),d=-p*p+u*(u+2*l)+c);else u=a>0?-s:s,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(a_).addScaledVector(Oh,u),d}intersectSphere(t,n){if(t.radius<0)return null;Wr.subVectors(t.center,this.origin);let i=Wr.dot(this.direction),r=Wr.dot(Wr)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),f>=0?(s=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(s=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Wr)!==null}intersectTriangle(t,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-a.x,u=t.y-a.y,d=t.z-a.z,_=n.x-a.x,M=n.y-a.y,g=n.z-a.z,h=i.x-a.x,m=i.y-a.y,x=i.z-a.z,v=Math.abs(l),T=Math.abs(c),A=Math.abs(f),y,E,I,R,L,z,W,O,k,Y,H,it;if(v>=T&&v>=A?(I=l,z=p,k=_,it=h,l>=0?(y=c,E=f,R=u,L=d,W=M,O=g,Y=m,H=x):(y=f,E=c,R=d,L=u,W=g,O=M,Y=x,H=m)):T>=A?(I=c,z=u,k=M,it=m,c>=0?(y=f,E=l,R=d,L=p,W=g,O=_,Y=x,H=h):(y=l,E=f,R=p,L=d,W=_,O=g,Y=h,H=x)):(I=f,z=d,k=g,it=x,f>=0?(y=l,E=c,R=p,L=u,W=_,O=M,Y=h,H=m):(y=c,E=l,R=u,L=p,W=M,O=_,Y=m,H=h)),I===0)return null;let G=y/I,j=E/I,Q=1/I,vt=R-G*z,Rt=L-j*z,Z=W-G*k,pt=O-j*k,xt=Y-G*it,Nt=H-j*it,mt=xt*pt-Nt*Z,Ut=vt*Nt-Rt*xt,Ie=Z*Rt-pt*vt;if(r){if(mt<0||Ut<0||Ie<0)return null}else if((mt<0||Ut<0||Ie<0)&&(mt>0||Ut>0||Ie>0))return null;let Dt=mt+Ut+Ie;if(Dt===0)return null;let ee=Q*(mt*z+Ut*k+Ie*it);return(Dt>0?ee<0:ee>0)?null:this.at(ee/Dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cd=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.combine=x_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},BE=new Ne,Ca=new Kc,Ih=new Da,zE=new V,Uh=new V,Ph=new V,Bh=new V,o_=new V,zh=new V,FE=new V,Fh=new V,yr=class extends mi{constructor(t=new Ni,n=new cd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){zh.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],p=s[l];f!==0&&(o_.fromBufferAttribute(p,t),a?zh.addScaledVector(o_,f):zh.addScaledVector(o_.sub(n),f))}n.add(zh)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ih.copy(i.boundingSphere),Ih.applyMatrix4(s),Ca.copy(t.ray).recast(t.near),!(Ih.containsPoint(Ca.origin)===!1&&(Ca.intersectSphere(Ih,zE)===null||Ca.origin.distanceToSquared(zE)>(t.far-t.near)**2))&&(BE.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(BE),!(i.boundingBox!==null&&Ca.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ca)))}_computeIntersections(t,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let g=u[_],h=a[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=m,T=x;v<T;v+=3){let A=o.getX(v),y=o.getX(v+1),E=o.getX(v+2);r=Vh(this,h,t,i,c,f,p,A,y,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=_,h=M;g<h;g+=3){let m=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);r=Vh(this,a,t,i,c,f,p,m,x,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let g=u[_],h=a[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=m,T=x;v<T;v+=3){let A=v,y=v+1,E=v+2;r=Vh(this,h,t,i,c,f,p,A,y,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,h=M;g<h;g+=3){let m=g,x=g+1,v=g+2;r=Vh(this,a,t,i,c,f,p,m,x,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function O3(e,t,n,i,r,s,a,o){let l;if(t.side===zn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Ys,o),l===null)return null;Fh.copy(o),Fh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Fh);return c<n.near||c>n.far?null:{distance:c,point:Fh.clone(),object:e}}function Vh(e,t,n,i,r,s,a,o,l,c){e.getVertexPosition(o,Uh),e.getVertexPosition(l,Ph),e.getVertexPosition(c,Bh);let f=O3(e,t,n,i,Uh,Ph,Bh,FE);if(f){let p=new V;Vs.getBarycoord(FE,Uh,Ph,Bh,p),r&&(f.uv=Vs.getInterpolatedAttribute(r,o,l,c,p,new se)),s&&(f.uv1=Vs.getInterpolatedAttribute(s,o,l,c,p,new se)),a&&(f.normal=Vs.getInterpolatedAttribute(a,o,l,c,p,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Vs.getNormal(Uh,Ph,Bh,u.normal),f.face=u,f.barycoord=p}return f}var ud=class extends Qn{constructor(t=null,n=1,i=1,r,s,a,o,l,c=ln,f=ln,p,u){super(null,a,o,l,c,f,r,s,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=new Da,L3=new se(.5,.5),Hh=new V,Oa=class{constructor(t=new Wi,n=new Wi,i=new Wi,r=new Wi,s=new Wi,a=new Wi){this.planes=[t,n,i,r,s,a]}set(t,n,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ri,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],p=s[5],u=s[6],d=s[7],_=s[8],M=s[9],g=s[10],h=s[11],m=s[12],x=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-a,d-f,h-_,T-m).normalize(),r[1].setComponents(c+a,d+f,h+_,T+m).normalize(),r[2].setComponents(c+o,d+p,h+M,T+x).normalize(),r[3].setComponents(c-o,d-p,h-M,T-x).normalize(),i)r[4].setComponents(l,u,g,v).normalize(),r[5].setComponents(c-l,d-u,h-g,T-v).normalize();else if(r[4].setComponents(c-l,d-u,h-g,T-v).normalize(),n===Ri)r[5].setComponents(c+l,d+u,h+g,T+v).normalize();else if(n===Gc)r[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ra.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ra)}intersectsSprite(t){Ra.center.set(0,0,0);let n=L3.distanceTo(t.center);return Ra.radius=.7071067811865476+n,Ra.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ra)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Hh.x=r.normal.x>0?t.max.x:t.min.x,Hh.y=r.normal.y>0?t.max.y:t.min.y,Hh.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Hh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},VE=new Ne,fd=class e{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];VE.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Oa),i[r].setFromProjectionMatrix(VE,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)n[r]===void 0&&(n[r]=new Oa),n[r].copy(i[r]);return this._count=t._count,this}clone(){return new e().copy(this)}};var hl=class extends ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},HE=new Ne,h_=new Kc,Gh=new Da,kh=new V,dl=class extends mi{constructor(t=new Ni,n=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gh.copy(i.boundingSphere),Gh.applyMatrix4(r),Gh.radius+=s,t.ray.intersectsSphere(Gh)===!1)return;HE.copy(r).invert(),h_.copy(t.ray).applyMatrix4(HE);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=u,M=d;_<M;_++){let g=c.getX(_);kh.fromBufferAttribute(p,g),GE(kh,g,l,r,t,n,this)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let _=u,M=d;_<M;_++)kh.fromBufferAttribute(p,_),GE(kh,_,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function GE(e,t,n,i,r,s,a){let o=h_.distanceSqToPoint(e);if(o<n){let l=new V;h_.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jc=class extends Qn{constructor(t=[],n=Ua,i,r,s,a,o,l,c,f){super(t,n,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Zr=class extends Qn{constructor(t,n,i=qi,r,s,a,o=ln,l=ln,c,f=Yr,p=1){if(f!==Yr&&f!==Jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},jc=class extends Zr{constructor(t,n=qi,i=Ua,r,s,a=ln,o=ln,l,c=Yr){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qc=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pl=class e extends Ni{constructor(t=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],p=[],u=0,d=0;_("z","y","x",-1,-1,i,n,t,a,s,0),_("z","y","x",1,-1,i,n,-t,a,s,1),_("x","z","y",1,1,t,i,n,r,a,2),_("x","z","y",1,-1,t,i,-n,r,a,3),_("x","y","z",1,-1,t,n,i,r,s,4),_("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new jn(c,3)),this.setAttribute("normal",new jn(f,3)),this.setAttribute("uv",new jn(p,2));function _(M,g,h,m,x,v,T,A,y,E,I){let R=v/y,L=T/E,z=v/2,W=T/2,O=A/2,k=y+1,Y=E+1,H=0,it=0,G=new V;for(let j=0;j<Y;j++){let Q=j*L-W;for(let vt=0;vt<k;vt++){let Rt=vt*R-z;G[M]=Rt*m,G[g]=Q*x,G[h]=O,c.push(G.x,G.y,G.z),G[M]=0,G[g]=0,G[h]=A>0?1:-1,f.push(G.x,G.y,G.z),p.push(vt/y),p.push(1-j/E),H+=1}}for(let j=0;j<E;j++)for(let Q=0;Q<y;Q++){let vt=u+Q+k*j,Rt=u+Q+k*(j+1),Z=u+(Q+1)+k*(j+1),pt=u+(Q+1)+k*j;l.push(vt,Rt,pt),l.push(Rt,Z,pt),it+=6}o.addGroup(d,it,I),d+=it,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $c=class e extends Ni{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,p=t/o,u=n/l,d=[],_=[],M=[],g=[];for(let h=0;h<f;h++){let m=h*u-a;for(let x=0;x<c;x++){let v=x*p-s;_.push(v,-m,0),M.push(0,0,1),g.push(x/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let x=m+c*h,v=m+c*(h+1),T=m+1+c*(h+1),A=m+1+c*h;d.push(x,v,A),d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new jn(_,3)),this.setAttribute("normal",new jn(M,3)),this.setAttribute("uv",new jn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ba(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];if(kE(r))r.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone();else if(Array.isArray(r))if(kE(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[n][i]=s}else t[n][i]=r.slice();else t[n][i]=r}}return t}function Cn(e){let t={};for(let n=0;n<e.length;n++){let i=Ba(e[n]);for(let r in i)t[r]=i[r]}return t}function kE(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function I3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function X_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var L1={clone:Ba,merge:Cn},U3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U3,this.fragmentShader=P3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ba(t.uniforms),this.uniformsGroups=I3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(r.value);break;case"v2":this.uniforms[i].value=new se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hd=class extends Di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var dd=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pd=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Xh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Xs=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];t:{e:{let a;n:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],t<r)break e}a=n.length;break n}if(!(t>=s)){let o=n[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],t>=s)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},md=class extends Xs{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c_,endingEnd:c_}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case u_:s=t,o=2*n-i;break;case f_:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case u_:a=t,l=2*i-n;break;case f_:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(i-n)/(r-n),M=_*_,g=M*_,h=-u*g+2*u*M-u*_,m=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*_+1,x=(-1-d)*g+(1.5+d)*M+.5*_,v=d*g-d*M;for(let T=0;T!==o;++T)s[T]=h*a[f+T]+m*a[c+T]+x*a[l+T]+v*a[p+T];return s}},gd=class extends Xs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(r-n),p=1-f;for(let u=0;u!==o;++u)s[u]=a[c+u]*p+a[l+u]*f;return s}},_d=class extends Xs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},yd=class extends Xs{interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let _=(i-n)/(r-n),M=1-_;for(let g=0;g!==o;++g)s[g]=a[c+g]*M+a[l+g]*_;return s}let u=o*2,d=t-1;for(let _=0;_!==o;++_){let M=a[c+_],g=a[l+_],h=d*u+_*2,m=p[h],x=p[h+1],v=t*u+_*2,T=f[v],A=f[v+1],y=z3(i,n,m,T,r);s[_]=I1(y,M,x,A,g)}return s}};function I1(e,t,n,i,r){let s=1-e;return s*s*s*t+3*s*s*e*n+3*s*e*e*i+e*e*e*r}function B3(e,t,n,i,r){let s=1-e;return 3*s*s*(n-t)+6*s*e*(i-n)+3*e*e*(r-i)}function z3(e,t,n,i,r){let s=(e-t)/(r-t);for(let a=0;a<8;a++){let o=I1(s,t,n,i,r)-e;if(Math.abs(o)<1e-10)break;let l=B3(s,t,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var gi=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rl(n,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:rl(t.times,Array),values:rl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Xh(t.settings)&&(i.settings={inTangents:rl(t.settings.inTangents,Array),outTangents:rl(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _d(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new md(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new yd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Fc:n=this.InterpolantFactoryMethodDiscrete;break;case rd:n=this.InterpolantFactoryMethodLinear;break;case Yh:n=this.InterpolantFactoryMethodSmooth;break;case l_:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fc;case this.InterpolantFactoryMethodLinear:return rd;case this.InterpolantFactoryMethodSmooth:return Yh;case this.InterpolantFactoryMethodBezier:return l_}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t;Xh(this.settings)&&(XE(this.settings.inTangents,t),XE(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t;Xh(this.settings)&&(WE(this.settings.inTangents,t),WE(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&h3(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yh,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(r)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let _=0;_!==i;++_){let M=n[p+_];if(M!==n[u+_]||M!==n[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,u=a*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,Xh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function XE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function WE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=rd;var Ws=class extends gi{constructor(t,n,i){super(t,n,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Fc;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var vd=class extends gi{constructor(t,n,i,r){super(t,n,i,r)}};vd.prototype.ValueTypeName="color";var xd=class extends gi{constructor(t,n,i,r){super(t,n,i,r)}};xd.prototype.ValueTypeName="number";var Sd=class extends Xs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=t*o;for(let f=c+o;c!==f;c+=4)_r.slerpFlat(s,0,a,c-o,a,c,l);return s}},tu=class extends gi{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new Sd(this.times,this.values,this.getValueSize(),t)}};tu.prototype.ValueTypeName="quaternion";tu.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends gi{constructor(t,n,i){super(t,n,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Fc;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Md=class extends gi{constructor(t,n,i,r){super(t,n,i,r)}};Md.prototype.ValueTypeName="vector";var bd=class{constructor(t,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],_=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U1=new bd,Ed=class{constructor(t){this.manager=t!==void 0?t:U1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ed.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wh=new V,qh=new _r,pr=new V,eu=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wh,qh,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wh,qh,pr.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Wh,qh,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wh,qh,pr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new V,qE=new se,YE=new se,Pn=class extends eu{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=sd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(H0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sd*2*Math.atan(Math.tan(H0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,n){return this.getViewBounds(t,qE,YE),n.subVectors(YE,qE)}setViewOffset(t,n,i,r,s,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(H0*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Td=class extends eu{constructor(t=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var sl=-90,al=1,ml=class extends mi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(sl,al,t,n);r.layers=this.layers,this.add(r);let s=new Pn(sl,al,t,n);s.layers=this.layers,this.add(s);let a=new Pn(sl,al,t,n);a.layers=this.layers,this.add(a);let o=new Pn(sl,al,t,n);o.layers=this.layers,this.add(o);let l=new Pn(sl,al,t,n);l.layers=this.layers,this.add(l);let c=new Pn(sl,al,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ad=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var W_="\\[\\]\\.:\\/",F3=new RegExp("["+W_+"]","g"),q_="[^"+W_+"]",V3="[^"+W_.replace("\\.","")+"]",H3=/((?:WC+[\/:])*)/.source.replace("WC",q_),G3=/(WCOD+)?/.source.replace("WCOD",V3),k3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",q_),X3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",q_),W3=new RegExp("^"+H3+G3+k3+X3+"$"),q3=["material","materials","bones","map"],d_=class{constructor(t,n,i){let r=i||Re.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Re=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F3,"")}static parseTrackName(t){let n=W3.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);q3.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=n.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=d_;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vI=new Float32Array(1);var p_=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,r){let s=this.elements;return s[0]=t,s[2]=n,s[1]=i,s[3]=r,this}};function Y_(e,t,n,i){let r=Y3(i);switch(n){case L_:return e*t;case U_:return e*t/r.components*r.byteLength;case Ld:return e*t/r.components*r.byteLength;case Zs:return e*t*2/r.components*r.byteLength;case Id:return e*t*2/r.components*r.byteLength;case I_:return e*t*3/r.components*r.byteLength;case Ki:return e*t*4/r.components*r.byteLength;case Ud:return e*t*4/r.components*r.byteLength;case su:case au:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ou:case lu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bd:case Fd:return Math.max(e,16)*Math.max(t,8)/4;case Pd:case zd:return Math.max(e,8)*Math.max(t,8)/2;case Vd:case Hd:case kd:case Xd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gd:case cu:case Wd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Zd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Kd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case jd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Qd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $d:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ep:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case np:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ip:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case sp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ap:case op:case lp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cp:case up:return Math.ceil(e/4)*Math.ceil(t/4)*8;case uu:case fp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Y3(e){switch(e){case _i:case R_:return{byteLength:1,components:1};case vl:case N_:case Zi:return{byteLength:2,components:1};case Dd:case Od:return{byteLength:2,components:4};case qi:case Nd:case Yi:return{byteLength:4,components:1};case D_:case O_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function iT(){let e=null,t=!1,n=null,i=null;function r(s,a){i=e.requestAnimationFrame(r),n(s,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function K3(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<p.length;d++){let _=p[u],M=p[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,_=p.length;d<_;d++){let M=p[d];e.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var J3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j3=`#ifdef USE_ALPHAHASH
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
#endif`,Q3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tN=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eN=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nN=`#ifdef USE_AOMAP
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
#endif`,iN=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rN=`#ifdef USE_BATCHING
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
#endif`,sN=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aN=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oN=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lN=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cN=`#ifdef USE_IRIDESCENCE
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
#endif`,uN=`#ifdef USE_BUMPMAP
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
#endif`,fN=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pN=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_N=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vN=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,xN=`vec3 transformedNormal = objectNormal;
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
#endif`,SN=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,EN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TN="gl_FragColor = linearToOutputTexel( gl_FragColor );",AN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,CN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RN=`#ifdef USE_ENVMAP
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
#endif`,NN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ON=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PN=`#ifdef USE_GRADIENTMAP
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
}`,BN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VN=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,HN=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,GN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qN=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,YN=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,ZN=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,KN=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,JN=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jN=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,QN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$N=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s2=`#if defined( USE_POINTS_UV )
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
#endif`,a2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c2=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`#ifdef USE_MORPHTARGETS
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
#endif`,h2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y2=`#ifdef USE_NORMALMAP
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
#endif`,v2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,O2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,L2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,I2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,U2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P2=`#ifdef USE_SKINNING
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
#endif`,B2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z2=`#ifdef USE_SKINNING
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
#endif`,F2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X2=`#ifdef USE_TRANSMISSION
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Z2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J2=`uniform sampler2D t2D;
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tD=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eD=`#include <common>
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
}`,nD=`#if DEPTH_PACKING == 3200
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
}`,iD=`#define DISTANCE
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
}`,rD=`#define DISTANCE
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
void main() {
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
}`,sD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aD=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oD=`uniform float scale;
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
}`,lD=`uniform vec3 diffuse;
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
}`,cD=`#include <common>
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
}`,uD=`uniform vec3 diffuse;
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
}`,fD=`#define LAMBERT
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
}`,hD=`#define LAMBERT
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
}`,dD=`#define MATCAP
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
}`,pD=`#define MATCAP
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
}`,mD=`#define NORMAL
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
}`,gD=`#define NORMAL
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
}`,_D=`#define PHONG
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
}`,yD=`#define PHONG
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
}`,vD=`#define STANDARD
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
}`,xD=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,SD=`#define TOON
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
}`,MD=`#define TOON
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
}`,bD=`uniform float size;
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
}`,ED=`uniform vec3 diffuse;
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
}`,TD=`#include <common>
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
}`,AD=`uniform vec3 color;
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
}`,wD=`uniform float rotation;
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
}`,CD=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:J3,alphahash_pars_fragment:j3,alphamap_fragment:Q3,alphamap_pars_fragment:$3,alphatest_fragment:tN,alphatest_pars_fragment:eN,aomap_fragment:nN,aomap_pars_fragment:iN,batching_pars_vertex:rN,batching_vertex:sN,begin_vertex:aN,beginnormal_vertex:oN,bsdfs:lN,iridescence_fragment:cN,bumpmap_pars_fragment:uN,clipping_planes_fragment:fN,clipping_planes_pars_fragment:hN,clipping_planes_pars_vertex:dN,clipping_planes_vertex:pN,color_fragment:mN,color_pars_fragment:gN,color_pars_vertex:_N,color_vertex:yN,common:vN,defaultnormal_vertex:xN,displacementmap_pars_vertex:SN,displacementmap_vertex:MN,emissivemap_fragment:bN,emissivemap_pars_fragment:EN,colorspace_fragment:TN,colorspace_pars_fragment:AN,envmap_fragment:wN,envmap_common_pars_fragment:CN,envmap_pars_fragment:RN,envmap_pars_vertex:NN,envmap_physical_pars_fragment:HN,envmap_vertex:DN,fog_vertex:ON,fog_pars_vertex:LN,fog_fragment:IN,fog_pars_fragment:UN,gradientmap_pars_fragment:PN,lightmap_pars_fragment:BN,lights_lambert_fragment:zN,lights_lambert_pars_fragment:FN,lights_pars_begin:VN,lights_toon_fragment:GN,lights_toon_pars_fragment:kN,lights_phong_fragment:XN,lights_phong_pars_fragment:WN,lights_physical_fragment:qN,lights_physical_pars_fragment:YN,lights_fragment_begin:ZN,lights_fragment_maps:KN,lights_fragment_end:JN,lightprobes_pars_fragment:jN,logdepthbuf_fragment:QN,logdepthbuf_pars_fragment:$N,logdepthbuf_pars_vertex:t2,logdepthbuf_vertex:e2,map_fragment:n2,map_pars_fragment:i2,map_particle_fragment:r2,map_particle_pars_fragment:s2,metalnessmap_fragment:a2,metalnessmap_pars_fragment:o2,morphinstance_vertex:l2,morphcolor_vertex:c2,morphnormal_vertex:u2,morphtarget_pars_vertex:f2,morphtarget_vertex:h2,normal_fragment_begin:d2,normal_fragment_maps:p2,normal_pars_fragment:m2,normal_pars_vertex:g2,normal_vertex:_2,normalmap_pars_fragment:y2,clearcoat_normal_fragment_begin:v2,clearcoat_normal_fragment_maps:x2,clearcoat_pars_fragment:S2,iridescence_pars_fragment:M2,opaque_fragment:b2,packing:E2,premultiplied_alpha_fragment:T2,project_vertex:A2,dithering_fragment:w2,dithering_pars_fragment:C2,roughnessmap_fragment:R2,roughnessmap_pars_fragment:N2,shadowmap_pars_fragment:D2,shadowmap_pars_vertex:O2,shadowmap_vertex:L2,shadowmask_pars_fragment:I2,skinbase_vertex:U2,skinning_pars_vertex:P2,skinning_vertex:B2,skinnormal_vertex:z2,specularmap_fragment:F2,specularmap_pars_fragment:V2,tonemapping_fragment:H2,tonemapping_pars_fragment:G2,transmission_fragment:k2,transmission_pars_fragment:X2,uv_pars_fragment:W2,uv_pars_vertex:q2,uv_vertex:Y2,worldpos_vertex:Z2,background_vert:K2,background_frag:J2,backgroundCube_vert:j2,backgroundCube_frag:Q2,cube_vert:$2,cube_frag:tD,depth_vert:eD,depth_frag:nD,distance_vert:iD,distance_frag:rD,equirect_vert:sD,equirect_frag:aD,linedashed_vert:oD,linedashed_frag:lD,meshbasic_vert:cD,meshbasic_frag:uD,meshlambert_vert:fD,meshlambert_frag:hD,meshmatcap_vert:dD,meshmatcap_frag:pD,meshnormal_vert:mD,meshnormal_frag:gD,meshphong_vert:_D,meshphong_frag:yD,meshphysical_vert:vD,meshphysical_frag:xD,meshtoon_vert:SD,meshtoon_frag:MD,points_vert:bD,points_frag:ED,shadow_vert:TD,shadow_frag:AD,sprite_vert:wD,sprite_frag:CD},_t={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Mr={basic:{uniforms:Cn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Cn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Cn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Cn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Cn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Cn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Cn([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Cn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Cn([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Cn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Cn([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Cn([_t.common,_t.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Cn([_t.lights,_t.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Mr.physical={uniforms:Cn([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var hp={r:0,b:0,g:0},RD=new Ne,rT=new Pt;rT.set(-1,0,0,0,1,0,0,0,1);function ND(e,t,n,i,r,s){let a=new Zt(0),o=r===!0?0:1,l,c,f=null,p=0,u=null;function d(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){let v=m.backgroundBlurriness>0;x=t.get(x,v)}return x}function _(m){let x=!1,v=d(m);v===null?g(a,o):v&&v.isColor&&(g(v,1),x=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,x){let v=d(x);v&&v.isCubeTexture?(c===void 0&&(c=new yr(new pl(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Ba(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RD.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rT),c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==de,(f!==v||p!==v.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new yr(new $c(2,2),new Di({name:"BackgroundMaterial",uniforms:Ba(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==de,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=v,p=v.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,x){m.getRGB(hp,X_(e)),n.buffers.color.setClear(hp.r,hp.g,hp.b,x,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,x=1){a.set(m),o=x,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(a,o)},render:_,addToRenderList:M,dispose:h}}function DD(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(L,z,W,O,k){let Y=!1,H=p(L,O,W,z);s!==H&&(s=H,c(s.object)),Y=d(L,O,W,k),Y&&_(L,O,W,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(L,z,W,O),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function f(L){return e.deleteVertexArray(L)}function p(L,z,W,O){let k=O.wireframe===!0,Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);let H=L.isInstancedMesh===!0?L.id:0,it=Y[H];it===void 0&&(it={},Y[H]=it);let G=it[W.id];G===void 0&&(G={},it[W.id]=G);let j=G[k];return j===void 0&&(j=u(l()),G[k]=j),j}function u(L){let z=[],W=[],O=[];for(let k=0;k<n;k++)z[k]=0,W[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,z,W,O){let k=s.attributes,Y=z.attributes,H=0,it=W.getAttributes();for(let G in it)if(it[G].location>=0){let Q=k[G],vt=Y[G];if(vt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),Q===void 0||Q.attribute!==vt||vt&&Q.data!==vt.data)return!0;H++}return s.attributesNum!==H||s.index!==O}function _(L,z,W,O){let k={},Y=z.attributes,H=0,it=W.getAttributes();for(let G in it)if(it[G].location>=0){let Q=Y[G];Q===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let vt={};vt.attribute=Q,Q&&Q.data&&(vt.data=Q.data),k[G]=vt,H++}s.attributes=k,s.attributesNum=H,s.index=O}function M(){let L=s.newAttributes;for(let z=0,W=L.length;z<W;z++)L[z]=0}function g(L){h(L,0)}function h(L,z){let W=s.newAttributes,O=s.enabledAttributes,k=s.attributeDivisors;W[L]=1,O[L]===0&&(e.enableVertexAttribArray(L),O[L]=1),k[L]!==z&&(e.vertexAttribDivisor(L,z),k[L]=z)}function m(){let L=s.newAttributes,z=s.enabledAttributes;for(let W=0,O=z.length;W<O;W++)z[W]!==L[W]&&(e.disableVertexAttribArray(W),z[W]=0)}function x(L,z,W,O,k,Y,H){H===!0?e.vertexAttribIPointer(L,z,W,k,Y):e.vertexAttribPointer(L,z,W,O,k,Y)}function v(L,z,W,O){M();let k=O.attributes,Y=W.getAttributes(),H=z.defaultAttributeValues;for(let it in Y){let G=Y[it];if(G.location>=0){let j=k[it];if(j===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let Q=j.normalized,vt=j.itemSize,Rt=t.get(j);if(Rt===void 0)continue;let Z=Rt.buffer,pt=Rt.type,xt=Rt.bytesPerElement,Nt=pt===e.INT||pt===e.UNSIGNED_INT||j.gpuType===Nd;if(j.isInterleavedBufferAttribute){let mt=j.data,Ut=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ie=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Dt=0;Dt<G.locationSize;Dt++)h(G.location+Dt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)g(G.location+Dt);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let Dt=0;Dt<G.locationSize;Dt++)x(G.location+Dt,vt/G.locationSize,pt,Q,Ut*xt,(Ie+vt/G.locationSize*Dt)*xt,Nt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<G.locationSize;mt++)h(G.location+mt,j.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<G.locationSize;mt++)g(G.location+mt);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let mt=0;mt<G.locationSize;mt++)x(G.location+mt,vt/G.locationSize,pt,Q,vt*xt,vt/G.locationSize*mt*xt,Nt)}}else if(H!==void 0){let Q=H[it];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(G.location,Q);break;case 3:e.vertexAttrib3fv(G.location,Q);break;case 4:e.vertexAttrib4fv(G.location,Q);break;default:e.vertexAttrib1fv(G.location,Q)}}}}m()}function T(){I();for(let L in i){let z=i[L];for(let W in z){let O=z[W];for(let k in O){let Y=O[k];for(let H in Y)f(Y[H].object),delete Y[H];delete O[k]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let z=i[L.id];for(let W in z){let O=z[W];for(let k in O){let Y=O[k];for(let H in Y)f(Y[H].object),delete Y[H];delete O[k]}}delete i[L.id]}function y(L){for(let z in i){let W=i[z];for(let O in W){let k=W[O];if(k[L.id]===void 0)continue;let Y=k[L.id];for(let H in Y)f(Y[H].object),delete Y[H];delete k[L.id]}}}function E(L){for(let z in i){let W=i[z],O=L.isInstancedMesh===!0?L.id:0,k=W[O];if(k!==void 0){for(let Y in k){let H=k[Y];for(let it in H)f(H[it].object),delete H[it];delete k[Y]}delete W[O],Object.keys(W).length===0&&delete i[z]}}}function I(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function OD(e,t,n){let i;function r(l){i=l}function s(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function LD(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Ki&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==_i&&y!==Yi&&!E&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Ot("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:v,maxSamples:T,samples:A}}function ID(e){let t=this,n=null,i=0,r=!1,s=!1,a=new Wi,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||r;return r=u,i=p.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let _=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!r||_===null||_.length===0||s&&!g)s?f(null):c();else{let m=s?0:i,x=m*4,v=h.clippingState||null;l.value=v,v=f(_,u,x,d);for(let T=0;T!==x;++T)v[T]=n[T];h.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,_){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let h=d+M*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,v=d;x!==M;++x,v+=4)a.copy(p[x]).applyMatrix4(m,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var pu=class extends pi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Jc(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pl(5,5,5),s=new Di({name:"CubemapFromEquirect",uniforms:Ba(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:La});s.uniforms.tEquirect.value=n;let a=new yr(r,s),o=n.minFilter;return n.minFilter===Kr&&(n.minFilter=Bn),new ml(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,r);t.setRenderTarget(s)}},P1=256,UD=3,PD=20,sT=256,aT=16,BD=3,zD=new V,FD=new Zt,pp=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ml(1,10,null),this._boxMesh=new yr(new pl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=zD}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(FD));let g=new ml(i,r,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,t.background=M,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(P1,D1(t))}_fromTexture(t,n){t.mapping===Ua||t.mapping===yl?this._setSize(t.image.length===0?P1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=B1(t,!1,!1),i=Math.log2(t)-UD;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:t>>r,height:t>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=B1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Ua||t.mapping===yl?(this._cubemapMaterial===null&&(this._cubemapMaterial=F1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=VD(),this._integrationMaterial=HD());let n=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/aT);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-BD)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(sT*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=GD());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function B1(e,t,n){return new pu(e,{minFilter:Kr,generateMipmaps:t,type:Zi,colorSpace:Vc,depthBuffer:n})}function mu(e,t,n){return new Di({name:e,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:n,side:zn,blending:La,depthTest:!1,depthWrite:!1})}function VD(){return mu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sT}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function HD(){return mu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aT}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function GD(){return mu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PD}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function z1(){return mu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function F1(){return mu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kD(e){let t=new WeakMap,n=new WeakMap,i=null;function r(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===wd||d===Cd)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new pu(_.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===wd||d===Cd,M=d===Ua||d===yl;if(_||M){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new pp(e)),g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let m=u.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new pp(e)),g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===wd?u.mapping=Ua:d===Cd&&(u.mapping=yl),u}function l(u){let d=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function XD(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r=e.getExtension(i);return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&zc("WebGLRenderer: "+i+" extension not supported."),r}}}function WD(e,t,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);let M=s.get(_);M&&(t.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++),M}function f(_){let M=_.attributes;for(let g in M)t.update(M[g],e.ARRAY_BUFFER)}function p(_){let M=_.index,g=_.attributes.position,h=0;if(g===void 0)return;let m=M!==null?M.array.length:g.array.length/3-1,x=g.count>=65535?Zc:Yc,v=new x(Math.ceil(m/3)*6,1),T=v.array;if(M!==null){let y=M.array;h=M.version;for(let E=0,I=0;E<m;E+=3){let R=y[E+0],L=y[E+1],z=y[E+2];T[I++]=R,T[I++]=L,T[I++]=L,T[I++]=z,T[I++]=z,T[I++]=R}}else{h=g.version;for(let y=0,E=0;y<m;y+=3){let I=y+0,R=y+1,L=y+2;T[E++]=I,T[E++]=R,T[E++]=R,T[E++]=L,T[E++]=L,T[E++]=I}}v.version=h;let A=s.get(_);A&&t.remove(A),s.set(_,v)}function u(_){let M=s.get(_);if(M){let g=_.index;g!==null&&M.version<g.version&&p(_)}else p(_);return s.get(_)}function d(){for(let _ in r){let M=r[_].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function qD(e,t,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,u){e.drawElements(i,u,s,p*a),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,s,p*a,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];n.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function YD(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function ZD(e,t,n){let i=new WeakMap,r=new ze;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let I=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;d===!0&&(x=1),_===!0&&(x=2),M===!0&&(x=3);let v=o.attributes.position.count*x,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*T*4*p),y=new Xc(A,v,T,p);y.type=Yi,y.needsUpdate=!0;let E=x*4;for(let R=0;R<p;R++){let L=g[R],z=h[R],W=m[R],O=v*T*4*R;for(let k=0;k<L.count;k++){let Y=k*E;d===!0&&(r.fromBufferAttribute(L,k),A[O+Y+0]=r.x,A[O+Y+1]=r.y,A[O+Y+2]=r.z,A[O+Y+3]=0),_===!0&&(r.fromBufferAttribute(z,k),A[O+Y+4]=r.x,A[O+Y+5]=r.y,A[O+Y+6]=r.z,A[O+Y+7]=0),M===!0&&(r.fromBufferAttribute(W,k),A[O+Y+8]=r.x,A[O+Y+9]=r.y,A[O+Y+10]=r.z,A[O+Y+11]=W.itemSize===4?r.w:1)}}u={count:p,texture:y,size:new se(v,T)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function KD(e,t,n,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,p=c.geometry,u=t.get(c,p);if(s.get(u)!==f&&(t.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return u}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}var JD={[S_]:"LINEAR_TONE_MAPPING",[M_]:"REINHARD_TONE_MAPPING",[b_]:"CINEON_TONE_MAPPING",[E_]:"ACES_FILMIC_TONE_MAPPING",[A_]:"AGX_TONE_MAPPING",[w_]:"NEUTRAL_TONE_MAPPING",[T_]:"CUSTOM_TONE_MAPPING"};function jD(e,t,n,i,r,s){let a=new pi(t,n,{type:e,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ni;f.setAttribute("position",new jn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new jn([0,2,0,0,2,0],2));let p=new hd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yr(f,p),d=new Td(-1,1,1,-1,0,1),_=null,M=null,g=!1,h,m=null,x=[],v=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let y=0;y<x.length;y++){let E=x[y];E.setSize&&E.setSize(T,A)}},this.setEffects=function(T){x=T,v=x.length>0&&x[0].isRenderPass===!0;let A=a.width,y=a.height;x.length>0&&o===null&&(o=new pi(A,y,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(A,y,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&x.some(I=>I.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Zr(A,y),s===!0&&(c.format=Jr,c.type=Pa)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let I=0;I<x.length;I++){let R=x[I];R.setSize&&R.setSize(A,y),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,A){if(g||T.toneMapping===xr&&x.length===0)return!1;if(m=A,A!==null){let y=A.width,E=A.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return v===!1&&T.setRenderTarget(a),h=T.toneMapping,T.toneMapping=xr,!0},this.hasRenderPass=function(){return v},this.end=function(T,A){T.toneMapping=h,g=!0;let y=a,E=o;for(let I=0;I<x.length;I++){let R=x[I];R.enabled!==!1&&(R.render(T,E,y,A),R.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(_!==T.outputColorSpace||M!==T.toneMapping){_=T.outputColorSpace,M=T.toneMapping,p.defines={},Qt.getTransfer(_)===de&&(p.defines.SRGB_TRANSFER="");let I=JD[M];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(m),T.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var oT=new Qn,lT=new Zr(1,1),cT=new jc(1),uT=new Xc,fT=new ld,hT=new Jc,V1=[],H1=[],G1=new Float32Array(16),k1=new Float32Array(9),X1=new Float32Array(4);function Sl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=V1[r];if(s===void 0&&(s=new Float32Array(r),V1[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(s,o)}return s}function $e(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function gp(e,t){let n=H1[t];n===void 0&&(n=new Int32Array(t),H1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function QD(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function $D(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function tO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($e(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function eO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function nO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if($e(n,i))return;X1.set(i),e.uniformMatrix2fv(this.addr,!1,X1),tn(n,i)}}function iO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if($e(n,i))return;k1.set(i),e.uniformMatrix3fv(this.addr,!1,k1),tn(n,i)}}function rO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if($e(n,i))return;G1.set(i),e.uniformMatrix4fv(this.addr,!1,G1),tn(n,i)}}function sO(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function aO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function oO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($e(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function lO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function cO(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function fO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($e(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function hO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function _p(e){return e.version===0&&(e.compareFunction=F_,e.needsUpdate=!0),e}function dO(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?s=_p(lT):s=oT,n.setTexture2D(t||s,r)}function pO(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||fT,r)}function mO(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=_p(cT):s=hT,n.setTextureCube(t||s,r)}function gO(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||uT,r)}function _O(e){switch(e){case 5126:return QD;case 35664:return $D;case 35665:return tO;case 35666:return eO;case 35674:return nO;case 35675:return iO;case 35676:return rO;case 5124:case 35670:return sO;case 35667:case 35671:return aO;case 35668:case 35672:return oO;case 35669:case 35673:return lO;case 5125:return cO;case 36294:return uO;case 36295:return fO;case 36296:return hO;case 35678:case 36198:case 36298:case 36306:case 35682:return dO;case 35679:case 36299:case 36307:return pO;case 35680:case 36300:case 36308:case 36293:return mO;case 36289:case 36303:case 36311:case 36292:return gO}}function yO(e,t){e.uniform1fv(this.addr,t)}function vO(e,t){let n=Sl(t,this.size,2);e.uniform2fv(this.addr,n)}function xO(e,t){let n=Sl(t,this.size,3);e.uniform3fv(this.addr,n)}function SO(e,t){let n=Sl(t,this.size,4);e.uniform4fv(this.addr,n)}function MO(e,t){let n=Sl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bO(e,t){let n=Sl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function EO(e,t){let n=Sl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function TO(e,t){e.uniform1iv(this.addr,t)}function AO(e,t){e.uniform2iv(this.addr,t)}function wO(e,t){e.uniform3iv(this.addr,t)}function CO(e,t){e.uniform4iv(this.addr,t)}function RO(e,t){e.uniform1uiv(this.addr,t)}function NO(e,t){e.uniform2uiv(this.addr,t)}function DO(e,t){e.uniform3uiv(this.addr,t)}function OO(e,t){e.uniform4uiv(this.addr,t)}function LO(e,t,n){let i=this.cache,r=t.length,s=gp(n,r);$e(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));let a;this.type===e.SAMPLER_2D_SHADOW?a=_p(lT):a=oT;for(let o=0;o!==r;++o)n.setTexture2D(t[o]||a,s[o])}function IO(e,t,n){let i=this.cache,r=t.length,s=gp(n,r);$e(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||fT,s[a])}function UO(e,t,n){let i=this.cache,r=t.length,s=gp(n,r);$e(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=_p(cT):a=hT;for(let o=0;o!==r;++o)n.setTextureCube(t[o]||a,s[o])}function PO(e,t,n){let i=this.cache,r=t.length,s=gp(n,r);$e(i,s)||(e.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||uT,s[a])}function BO(e){switch(e){case 5126:return yO;case 35664:return vO;case 35665:return xO;case 35666:return SO;case 35674:return MO;case 35675:return bO;case 35676:return EO;case 5124:case 35670:return TO;case 35667:case 35671:return AO;case 35668:case 35672:return wO;case 35669:case 35673:return CO;case 5125:return RO;case 36294:return NO;case 36295:return DO;case 36296:return OO;case 35678:case 36198:case 36298:case 36306:case 35682:return LO;case 35679:case 36299:case 36307:return IO;case 35680:case 36300:case 36308:case 36293:return UO;case 36289:case 36303:case 36311:case 36292:return PO}}var J_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=_O(n.type)}},j_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=BO(n.type)}},Q_=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,n[o.id],i)}}},Z_=/(\w+)(\])?(\[|\.)?/g;function W1(e,t){e.seq.push(t),e.map[t.id]=t}function zO(e,t,n){let i=e.name,r=i.length;for(Z_.lastIndex=0;;){let s=Z_.exec(i),a=Z_.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){W1(n,c===void 0?new J_(o,e,t):new j_(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Q_(o),W1(n,p)),n=p}}}var xl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);zO(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in n&&i.push(a)}return i}};function q1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var FO=37297,VO=0;function HO(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Y1=new Pt;function GO(e){Qt._getMatrix(Y1,Qt.workingColorSpace,e);let t=`mat3( ${Y1.elements.map(n=>n.toFixed(4))} )`;switch(Qt.getTransfer(e)){case Hc:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Z1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+HO(e.getShaderSource(t),o)}else return s}function kO(e,t){let n=GO(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XO={[S_]:"Linear",[M_]:"Reinhard",[b_]:"Cineon",[E_]:"ACESFilmic",[A_]:"AgX",[w_]:"Neutral",[T_]:"Custom"};function WO(e,t){let n=XO[t];return n===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var dp=new V;function qO(){Qt.getLuminanceCoefficients(dp);let e=dp.x.toFixed(4),t=dp.y.toFixed(4),n=dp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YO(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(du).join(`
`)}function ZO(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function KO(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),a=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function du(e){return e!==""}function K1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function J1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var JO=/^[ \t]*#include +<([\w\d./]+)>/gm;function $_(e){return e.replace(JO,jO)}function jO(e,t){let n=Xt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $_(n)}var QO=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j1(e){return e.replace(QO,$O)}function $O(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Q1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tL={[nu]:"SHADOWMAP_TYPE_PCF",[gl]:"SHADOWMAP_TYPE_VSM"};function eL(e){return tL[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nL={[yl]:"ENVMAP_MODE_REFRACTION"};function iL(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":nL[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rL={[x_]:"ENVMAP_BLENDING_MULTIPLY",[m1]:"ENVMAP_BLENDING_MIX",[g1]:"ENVMAP_BLENDING_ADD"};function sL(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":rL[e.combine]||"ENVMAP_BLENDING_NONE"}function aL(e,t,n,i){let r=e.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=eL(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=iL(n),p=sL(n),u=YO(n),d=ZO(s),_=r.createProgram(),M,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(du).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(du).join(`
`),g.length>0&&(g+=`
`)):(M=[Q1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(du).join(`
`),g=[Q1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xr?"#define TONE_MAPPING":"",n.toneMapping!==xr?Xt.tonemapping_pars_fragment:"",n.toneMapping!==xr?WO("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,kO("linearToOutputTexel",n.outputColorSpace),qO(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(du).join(`
`)),a=$_(a),a=K1(a,n),a=J1(a,n),o=$_(o),o=K1(o,n),o=J1(o,n),a=j1(a),o=j1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===H_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===H_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=h+M+a,x=h+g+o,v=q1(r,r.VERTEX_SHADER,m),T=q1(r,r.FRAGMENT_SHADER,x);r.attachShader(_,v),r.attachShader(_,T),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(R){if(e.debug.checkShaderErrors){let L=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(v)||"",W=r.getShaderInfoLog(T)||"",O=L.trim(),k=z.trim(),Y=W.trim(),H=!0,it=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,_,v,T);else{let G=Z1(r,v,"vertex"),j=Z1(r,T,"fragment");It("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+G+`
`+j)}else O!==""?Ot("WebGLProgram: Program Info Log:",O):(k===""||Y==="")&&(it=!1);it&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:M},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(v),r.deleteShader(T),y=new xl(r,_),E=KO(r,_)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(_,FO)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=VO++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=T,this}var oL=0,ty=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new ey(t),n.set(t,i)),i}},ey=class{constructor(t){this.id=oL++,this.code=t,this.usedTimes=0}};function lL(e){return e===Zs||e===cu||e===uu}function cL(e,t,n,i,r,s){let a=new Wc,o=new ty,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,E,I,R,L,z){let W=R.fog,O=L.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||k,Y),it=u[y.type],G=i.precision;y.precision!==null&&(G=i.getMaxPrecision(y.precision),G!==y.precision&&Ot("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Q=j!==void 0?j.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Rt,Z,pt,xt;if(it){let gt=Mr[it];Rt=gt.vertexShader,Z=gt.fragmentShader}else{Rt=y.vertexShader,Z=y.fragmentShader;let gt=o.getVertexShaderStage(y),ie=o.getFragmentShaderStage(y);o.update(y,gt,ie),pt=gt.id,xt=ie.id}let Nt=e.getRenderTarget(),mt=e.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,Ie=L.isBatchedMesh===!0,Dt=!!y.map,ee=!!y.matcap,fe=!!H,Ht=fe&&H.isPMREMTexture===!0,ke=!!y.aoMap,Ue=!!y.lightMap,vn=!!y.bumpMap&&y.wireframe===!1,Ce=!!y.normalMap,Fn=!!y.displacementMap,ne=!!y.emissiveMap,Vn=!!y.metalnessMap,Rn=!!y.roughnessMap,Hn=y.anisotropy>0,D=y.clearcoat>0,De=y.diffuseRoughness>0,ae=y.dispersion>0,oe=y.retroreflectivity>0,ut=y.iridescence>0,Gt=y.sheen>0,Tt=y.transmission>0,Ct=Hn&&!!y.anisotropyMap,w=D&&!!y.clearcoatMap,S=D&&!!y.clearcoatNormalMap,U=D&&!!y.clearcoatRoughnessMap,et=De&&!!y.diffuseRoughnessMap,$=ut&&!!y.iridescenceMap,at=ut&&!!y.iridescenceThicknessMap,ft=Gt&&!!y.sheenColorMap,q=Gt&&!!y.sheenRoughnessMap,K=!!y.specularMap,lt=!!y.specularColorMap,C=!!y.specularIntensityMap,J=Tt&&!!y.transmissionMap,X=Tt&&!!y.thicknessMap,ot=!!y.gradientMap,st=!!y.alphaMap,ct=y.alphaTest>0,Mt=!!y.alphaHash,Vt=!!y.extensions,rt=xr;y.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(rt=e.toneMapping);let wt=Ht?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,zt={shaderID:it,shaderType:y.type,shaderName:y.name,vertexShader:Rt,fragmentShader:Z,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Ie,batchingColor:Ie&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Nt===null?e.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:ee,envMap:fe,envMapMode:fe&&H.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?wt.length-1:null,envMapSize:Ht?wt[0].width:null,aoMap:ke,lightMap:Ue,bumpMap:vn,normalMap:Ce,displacementMap:Fn,emissiveMap:ne,normalMapObjectSpace:Ce&&y.normalMapType===v1,normalMapTangentSpace:Ce&&y.normalMapType===P_,packedNormalMap:Ce&&y.normalMapType===P_&&lL(y.normalMap.format),metalnessMap:Vn,roughnessMap:Rn,anisotropy:Hn,anisotropyMap:Ct,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:De,diffuseRoughnessMap:et,dispersion:ae,retroreflection:oe,iridescence:ut,iridescenceMap:$,iridescenceThicknessMap:at,sheen:Gt,sheenColorMap:ft,sheenRoughnessMap:q,specularMap:K,specularColorMap:lt,specularIntensityMap:C,transmission:Tt,transmissionMap:J,thicknessMap:X,gradientMap:ot,opaque:y.transparent===!1&&y.blending===_l&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:Mt,combine:y.combine,mapUv:Dt&&d(y.map.channel),aoMapUv:ke&&d(y.aoMap.channel),lightMapUv:Ue&&d(y.lightMap.channel),bumpMapUv:vn&&d(y.bumpMap.channel),normalMapUv:Ce&&d(y.normalMap.channel),displacementMapUv:Fn&&d(y.displacementMap.channel),emissiveMapUv:ne&&d(y.emissiveMap.channel),metalnessMapUv:Vn&&d(y.metalnessMap.channel),roughnessMapUv:Rn&&d(y.roughnessMap.channel),anisotropyMapUv:Ct&&d(y.anisotropyMap.channel),clearcoatMapUv:w&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(y.sheenRoughnessMap.channel),specularMapUv:K&&d(y.specularMap.channel),specularColorMapUv:lt&&d(y.specularColorMap.channel),specularIntensityMapUv:C&&d(y.specularIntensityMap.channel),transmissionMapUv:J&&d(y.transmissionMap.channel),thicknessMapUv:X&&d(y.thicknessMap.channel),alphaMapUv:st&&d(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ce||Hn),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Dt||st),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&Ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:vt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(gt=>gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:ne&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vr,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function M(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)E.push(I),E.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(E,y),h(E,y),E.push(e.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function g(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function h(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function m(y){let E=u[y.type],I;if(E){let R=Mr[E];I=L1.clone(R.uniforms)}else I=y.uniforms;return I}function x(y,E){let I=f.get(E);return I!==void 0?++I.usedTimes:(I=new aL(e,E,y,r),c.push(I),f.set(E,I)),I}function v(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:m,acquireProgram:x,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:A}}function uL(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function r(a,o,l){e.get(a)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function fL(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function $1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function tT(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,_,M,g,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=_,m.materialVariant=a(u),m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=g,m.group=h),t++,m}function l(u,d,_,M,g,h,m){m.reversedDepth===!0&&(g=-g);let x=o(u,d,_,M,g,h);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function c(u,d,_,M,g,h){let m=o(u,d,_,M,g,h);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function f(u,d){n.length>1&&n.sort(u||fL),i.length>1&&i.sort(d||$1),r.length>1&&r.sort(d||$1)}function p(){for(let u=t,d=e.length;u<d;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:f}}function hL(){let e=new WeakMap;function t(i,r){let s=e.get(i),a;return s===void 0?(a=new tT,e.set(i,[a])):r>=s.length?(a=new tT,s.push(a)):a=s[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function dL(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Zt};break;case"SpotLight":n={position:new V,direction:new V,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":n={color:new Zt,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function pL(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var mL=0;function gL(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function _L(e){let t=new dL,n=pL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let r=new V,s=new Ne,a=new Ne;function o(c){let f=0,p=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let d=0,_=0,M=0,g=0,h=0,m=0,x=0,v=0,T=0,A=0,y=0,E=0,I=0,R=0;c.sort(gL);for(let z=0,W=c.length;z<W;z++){let O=c[z],k=O.color,Y=O.intensity,H=O.distance,it=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Zs?it=O.shadow.map.texture:it=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=k.r*Y,p+=k.g*Y,u+=k.b*Y;else if(O.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(O.sh.coefficients[G],Y);R++}else if(O.isSunLight){let G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,Q=n.get(O);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[_]=Q,i.sunShadowMap[_]=it;let vt=j.getViewportCount();for(let Rt=0;Rt<vt;Rt++)i.sunShadowMatrix[M+Rt]=j.getMatrix(Rt),i.sunShadowCascade[M+Rt]=j._cascadeData[Rt];M+=vt,_++}i.sun[d]=G,d++}else if(O.isDirectionalLight){let G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let j=O.shadow,Q=n.get(O);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=it,i.directionalShadowMatrix[g]=O.shadow.matrix,T++}i.directional[g]=G,g++}else if(O.isSpotLight){let G=t.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(k).multiplyScalar(Y),G.distance=H,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,i.spot[m]=G;let j=O.shadow;if(O.map&&(i.spotLightMap[E]=O.map,E++,j.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[m]=j.matrix,O.castShadow){let Q=n.get(O);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,i.spotShadow[m]=Q,i.spotShadowMap[m]=it,y++}m++}else if(O.isRectAreaLight){let G=t.get(O);G.color.copy(k).multiplyScalar(Y),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=G,x++}else if(O.isPointLight){let G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){let j=O.shadow,Q=n.get(O);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,i.pointShadow[h]=Q,i.pointShadowMap[h]=it,i.pointShadowMatrix[h]=O.shadow.matrix,A++}i.point[h]=G,h++}else if(O.isHemisphereLight){let G=t.get(O);G.skyColor.copy(O.color).multiplyScalar(Y),G.groundColor.copy(O.groundColor).multiplyScalar(Y),i.hemi[v]=G,v++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let L=i.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==h||L.spotLength!==m||L.rectAreaLength!==x||L.hemiLength!==v||L.numSunShadows!==_||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=x,i.point.length=h,i.hemi.length=v,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,L.sunLength=d,L.directionalLength=g,L.pointLength=h,L.spotLength=m,L.rectAreaLength=x,L.hemiLength=v,L.numSunShadows=_,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=R,i.version=mL++)}function l(c,f){let p=0,u=0,d=0,_=0,M=0,g=0,h=f.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let v=c[m];if(v.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(h),p++}else if(v.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),u++}else if(v.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),_++}else if(v.isRectAreaLight){let T=i.rectArea[M];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(h),a.identity(),s.copy(v.matrixWorld),s.premultiply(h),a.extractRotation(s),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(h),d++}else if(v.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function eT(e){let t=new _L(e),n=[],i=[],r=[];function s(p){f.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),r.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yL(e){let t=new WeakMap;function n(r,s=0){let a=t.get(r),o;return a===void 0?(o=new eT(e),t.set(r,[o])):s>=a.length?(o=new eT(e),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var vL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xL=`uniform sampler2D shadow_pass;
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
}`,SL=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ML=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],nT=new Ne,hu=new V,K_=new V;function bL(e,t,n){let i=new Oa,r=new se,s=new se,a=new ze,o=new dd,l=new pd,c={},f=n.maxTextureSize,p={[Ys]:zn,[zn]:Ys,[vr]:vr},u=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:vL,fragmentShader:xL}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ni;_.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new yr(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nu;let h=this.type;this.render=function(A,y,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===JE&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nu);let I=e.getRenderTarget(),R=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),z=e.state;z.setBlending(La),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let W=h!==this.type;W&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=A.length;O<k;O++){let Y=A[O],H=Y.shadow;if(H===void 0){Ot("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let it=H.getFrameExtents();r.multiply(it),s.copy(H.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/it.x),r.x=s.x*it.x,H.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/it.y),r.y=s.y*it.y,H.mapSize.y=s.y));let G=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||W===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===gl){if(Y.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pi(r.x,r.y,{format:Zs,type:Zi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Zr(r.x,r.y,Yi),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Yr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln}else Y.isPointLight?(H.map=new pu(r.x),H.map.depthTexture=new jc(r.x,qi)):(H.map=new pi(r.x,r.y),H.map.depthTexture=new Zr(r.x,r.y,qi)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Yr,this.type===nu?(H.map.depthTexture.compareFunction=G?z_:B_,H.map.depthTexture.minFilter=Bn,H.map.depthTexture.magFilter=Bn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,E);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let vt=0;vt<j;vt++){let Rt=H.getCamera(vt);if(Y.isPointLight){let Z=H.camera,pt=H.matrix,xt=Y.distance||Z.far;xt!==Z.far&&(Z.far=xt,Z.updateProjectionMatrix()),hu.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(hu),K_.copy(Z.position),K_.add(SL[vt]),Z.up.copy(ML[vt]),Z.lookAt(K_),Z.updateMatrixWorld(),pt.makeTranslation(-hu.x,-hu.y,-hu.z),nT.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(nT,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,vt),e.clear();else{vt===0&&(e.setRenderTarget(H.map),e.clear());let Z=H.getViewport(vt);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),z.viewport(a)}i=H.getFrustum(vt),v(y,E,Rt,Y,Q,this.type)}H.isPointLightShadow!==!0&&this.type===gl&&m(H,E),H.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(I,R,L)};function m(A,y){let E=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new pi(r.x,r.y,{format:Zs,type:Zi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(y,null,E,u,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(y,null,E,d,M,null)}function x(A,y,E,I){let R=null,L=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)R=L;else if(R=E.isPointLight===!0?l:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=R.uuid,W=y.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let k=O[W];k===void 0&&(k=R.clone(),O[W]=k,y.addEventListener("dispose",T)),R=k}if(R.visible=y.visible,R.wireframe=y.wireframe,I===gl?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:p[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=e.properties.get(R);z.light=E}return R}function v(A,y,E,I,R,L){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===gl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let O=t.update(A),k=A.material;if(Array.isArray(k)){let Y=O.groups;for(let H=0,it=Y.length;H<it;H++){let G=Y[H],j=k[G.materialIndex];if(j&&j.visible){let Q=x(A,j,I,L);A.onBeforeShadow(e,A,y,E,O,Q,G),e.renderBufferDirect(E,null,O,Q,A,G),A.onAfterShadow(e,A,y,E,O,Q,G)}}}else if(k.visible){let Y=x(A,k,I,L);A.onBeforeShadow(e,A,y,E,O,Y,null),e.renderBufferDirect(E,null,O,Y,A,null),A.onAfterShadow(e,A,y,E,O,Y,null)}}let W=A.children;for(let O=0,k=W.length;O<k;O++)v(W[O],y,E,I,R,L)}function T(A){A.target.removeEventListener("dispose",T);for(let E in c){let I=c[E],R=A.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function EL(e,t){function n(){let C=!1,J=new ze,X=null,ot=new ze(0,0,0,0);return{setMask:function(st){X!==st&&!C&&(e.colorMask(st,st,st,st),X=st)},setLocked:function(st){C=st},setClear:function(st,ct,Mt,Vt,rt){rt===!0&&(st*=Vt,ct*=Vt,Mt*=Vt),J.set(st,ct,Mt,Vt),ot.equals(J)===!1&&(e.clearColor(st,ct,Mt,Vt),ot.copy(J))},reset:function(){C=!1,X=null,ot.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,X=null,ot=null,st=null;return{setReversed:function(ct){if(J!==ct){let Mt=t.get("EXT_clip_control");ct?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),J=ct;let Vt=st;st=null,this.setClear(Vt)}},getReversed:function(){return J},setTest:function(ct){ct?mt(e.DEPTH_TEST):Ut(e.DEPTH_TEST)},setMask:function(ct){X!==ct&&!C&&(e.depthMask(ct),X=ct)},setFunc:function(ct){if(J&&(ct=N1[ct]),ot!==ct){switch(ct){case Kh:e.depthFunc(e.NEVER);break;case Jh:e.depthFunc(e.ALWAYS);break;case jh:e.depthFunc(e.LESS);break;case ll:e.depthFunc(e.LEQUAL);break;case Qh:e.depthFunc(e.EQUAL);break;case $h:e.depthFunc(e.GEQUAL);break;case td:e.depthFunc(e.GREATER);break;case ed:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ot=ct}},setLocked:function(ct){C=ct},setClear:function(ct){st!==ct&&(st=ct,J&&(ct=1-ct),e.clearDepth(ct))},reset:function(){C=!1,X=null,ot=null,st=null,J=!1}}}function r(){let C=!1,J=null,X=null,ot=null,st=null,ct=null,Mt=null,Vt=null,rt=null;return{setTest:function(wt){C||(wt?mt(e.STENCIL_TEST):Ut(e.STENCIL_TEST))},setMask:function(wt){J!==wt&&!C&&(e.stencilMask(wt),J=wt)},setFunc:function(wt,zt,gt){(X!==wt||ot!==zt||st!==gt)&&(e.stencilFunc(wt,zt,gt),X=wt,ot=zt,st=gt)},setOp:function(wt,zt,gt){(ct!==wt||Mt!==zt||Vt!==gt)&&(e.stencilOp(wt,zt,gt),ct=wt,Mt=zt,Vt=gt)},setLocked:function(wt){C=wt},setClear:function(wt){rt!==wt&&(e.clearStencil(wt),rt=wt)},reset:function(){C=!1,J=null,X=null,ot=null,st=null,ct=null,Mt=null,Vt=null,rt=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,_=[],M=null,g=!1,h=null,m=null,x=null,v=null,T=null,A=null,y=null,E=new Zt(0,0,0),I=0,R=!1,L=null,z=null,W=null,O=null,k=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=it>=2);let j=null,Q={},vt=e.getParameter(e.SCISSOR_BOX),Rt=e.getParameter(e.VIEWPORT),Z=new ze().fromArray(vt),pt=new ze().fromArray(Rt);function xt(C,J,X,ot){let st=new Uint8Array(4),ct=e.createTexture();e.bindTexture(C,ct),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Mt=0;Mt<X;Mt++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(J,0,e.RGBA,1,1,ot,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(J+Mt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return ct}let Nt={};Nt[e.TEXTURE_2D]=xt(e.TEXTURE_2D,e.TEXTURE_2D,1),Nt[e.TEXTURE_CUBE_MAP]=xt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[e.TEXTURE_2D_ARRAY]=xt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Nt[e.TEXTURE_3D]=xt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(e.DEPTH_TEST),a.setFunc(ll),vn(!1),Ce(m_),mt(e.CULL_FACE),ke(La);function mt(C){f[C]!==!0&&(e.enable(C),f[C]=!0)}function Ut(C){f[C]!==!1&&(e.disable(C),f[C]=!1)}function Ie(C,J){return u[C]!==J?(e.bindFramebuffer(C,J),u[C]=J,C===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=J),C===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=J),!0):!1}function Dt(C,J){let X=_,ot=!1;if(C){X=d.get(J),X===void 0&&(X=[],d.set(J,X));let st=C.textures;if(X.length!==st.length||X[0]!==e.COLOR_ATTACHMENT0){for(let ct=0,Mt=st.length;ct<Mt;ct++)X[ct]=e.COLOR_ATTACHMENT0+ct;X.length=st.length,ot=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,ot=!0);ot&&e.drawBuffers(X)}function ee(C){return M!==C?(e.useProgram(C),M=C,!0):!1}let fe={[Ia]:e.FUNC_ADD,[QE]:e.FUNC_SUBTRACT,[$E]:e.FUNC_REVERSE_SUBTRACT};fe[t1]=e.MIN,fe[e1]=e.MAX;let Ht={[n1]:e.ZERO,[i1]:e.ONE,[r1]:e.SRC_COLOR,[y_]:e.SRC_ALPHA,[u1]:e.SRC_ALPHA_SATURATE,[l1]:e.DST_COLOR,[a1]:e.DST_ALPHA,[s1]:e.ONE_MINUS_SRC_COLOR,[v_]:e.ONE_MINUS_SRC_ALPHA,[c1]:e.ONE_MINUS_DST_COLOR,[o1]:e.ONE_MINUS_DST_ALPHA,[f1]:e.CONSTANT_COLOR,[h1]:e.ONE_MINUS_CONSTANT_COLOR,[d1]:e.CONSTANT_ALPHA,[p1]:e.ONE_MINUS_CONSTANT_ALPHA};function ke(C,J,X,ot,st,ct,Mt,Vt,rt,wt){if(C===La){g===!0&&(Ut(e.BLEND),g=!1);return}if(g===!1&&(mt(e.BLEND),g=!0),C!==jE){if(C!==h||wt!==R){if((m!==Ia||T!==Ia)&&(e.blendEquation(e.FUNC_ADD),m=Ia,T=Ia),wt)switch(C){case _l:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case iu:e.blendFunc(e.ONE,e.ONE);break;case g_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case __:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:It("WebGLState: Invalid blending: ",C);break}else switch(C){case _l:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case iu:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case g_:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case __:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",C);break}x=null,v=null,A=null,y=null,E.set(0,0,0),I=0,h=C,R=wt}return}st=st||J,ct=ct||X,Mt=Mt||ot,(J!==m||st!==T)&&(e.blendEquationSeparate(fe[J],fe[st]),m=J,T=st),(X!==x||ot!==v||ct!==A||Mt!==y)&&(e.blendFuncSeparate(Ht[X],Ht[ot],Ht[ct],Ht[Mt]),x=X,v=ot,A=ct,y=Mt),(Vt.equals(E)===!1||rt!==I)&&(e.blendColor(Vt.r,Vt.g,Vt.b,rt),E.copy(Vt),I=rt),h=C,R=!1}function Ue(C,J){C.side===vr?Ut(e.CULL_FACE):mt(e.CULL_FACE);let X=C.side===zn;J&&(X=!X),vn(X),C.blending===_l&&C.transparent===!1?ke(La):ke(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let ot=C.stencilWrite;o.setTest(ot),ot&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(e.SAMPLE_ALPHA_TO_COVERAGE):Ut(e.SAMPLE_ALPHA_TO_COVERAGE)}function vn(C){L!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),L=C)}function Ce(C){C!==ZE?(mt(e.CULL_FACE),C!==z&&(C===m_?e.cullFace(e.BACK):C===KE?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ut(e.CULL_FACE),z=C}function Fn(C){C!==W&&(H&&e.lineWidth(C),W=C)}function ne(C,J,X){C?(mt(e.POLYGON_OFFSET_FILL),(O!==J||k!==X)&&(O=J,k=X,a.getReversed()&&(J=-J,X=-X),e.polygonOffset(J,X))):Ut(e.POLYGON_OFFSET_FILL)}function Vn(C){C?mt(e.SCISSOR_TEST):Ut(e.SCISSOR_TEST)}function Rn(C){C===void 0&&(C=e.TEXTURE0+Y-1),j!==C&&(e.activeTexture(C),j=C)}function Hn(C,J,X){X===void 0&&(j===null?X=e.TEXTURE0+Y-1:X=j);let ot=Q[X];ot===void 0&&(ot={type:void 0,texture:void 0},Q[X]=ot),(ot.type!==C||ot.texture!==J)&&(j!==X&&(e.activeTexture(X),j=X),e.bindTexture(C,J||Nt[C]),ot.type=C,ot.texture=J)}function D(){let C=Q[j];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function ae(){try{e.compressedTexImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function oe(){try{e.texSubImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function ut(){try{e.texSubImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function Gt(){try{e.compressedTexSubImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function Tt(){try{e.compressedTexSubImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function Ct(){try{e.texStorage2D(...arguments)}catch(C){It("WebGLState:",C)}}function w(){try{e.texStorage3D(...arguments)}catch(C){It("WebGLState:",C)}}function S(){try{e.texImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function U(){try{e.texImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function et(C){return p[C]!==void 0?p[C]:e.getParameter(C)}function $(C,J){p[C]!==J&&(e.pixelStorei(C,J),p[C]=J)}function at(C){Z.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function ft(C){pt.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),pt.copy(C))}function q(C,J){let X=c.get(J);X===void 0&&(X=new WeakMap,c.set(J,X));let ot=X.get(C);ot===void 0&&(ot=e.getUniformBlockIndex(J,C.name),e.uniformBlockBinding(J,ot,ot),X.set(C,ot))}function K(C,J,X){let st=c.get(J).get(C);l[st]!==X&&(e.bindBufferBase(e.UNIFORM_BUFFER,st,X),l[st]=X)}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},j=null,Q={},u={},l={},d=new WeakMap,_=[],M=null,g=!1,h=null,m=null,x=null,v=null,T=null,A=null,y=null,E=new Zt(0,0,0),I=0,R=!1,L=null,z=null,W=null,O=null,k=null,Z.set(0,0,e.canvas.width,e.canvas.height),pt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:mt,disable:Ut,bindFramebuffer:Ie,drawBuffers:Dt,useProgram:ee,setBlending:ke,setMaterial:Ue,setFlipSided:vn,setCullFace:Ce,setLineWidth:Fn,setPolygonOffset:ne,setScissorTest:Vn,activeTexture:Rn,bindTexture:Hn,unbindTexture:D,compressedTexImage2D:De,compressedTexImage3D:ae,texImage2D:S,texImage3D:U,pixelStorei:$,getParameter:et,updateUBOMapping:q,uniformBlockBinding:K,texStorage2D:Ct,texStorage3D:w,texSubImage2D:oe,texSubImage3D:ut,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Tt,scissor:at,viewport:ft,reset:lt}}function TL(e,t,n,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,f=new WeakMap,p=new Set,u,d=new WeakMap,_=new Set,M=new FinalizationRegistry(w=>_.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,S){return g?new OffscreenCanvas(w,S):kc("canvas")}function m(w,S,U){let et=1,$=Ct(w);if(($.width>U||$.height>U)&&(et=U/Math.max($.width,$.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let at=Math.floor(et*$.width),ft=Math.floor(et*$.height);u===void 0&&(u=h(at,ft));let q=S?h(at,ft):u;return q.width=at,q.height=ft,q.getContext("2d").drawImage(w,0,0,at,ft),Ot("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+at+"x"+ft+")."),q}else return"data"in w&&Ot("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function x(w){return w.generateMipmaps}function v(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,S,U,et,$,at=!1){if(w!==null){if(e[w]!==void 0)return e[w];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=S;if(S===e.RED&&(U===e.FLOAT&&(q=e.R32F),U===e.HALF_FLOAT&&(q=e.R16F),U===e.UNSIGNED_BYTE&&(q=e.R8),U===e.UNSIGNED_SHORT&&ft&&(q=ft.R16_EXT),U===e.SHORT&&ft&&(q=ft.R16_SNORM_EXT)),S===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(q=e.R8UI),U===e.UNSIGNED_SHORT&&(q=e.R16UI),U===e.UNSIGNED_INT&&(q=e.R32UI),U===e.BYTE&&(q=e.R8I),U===e.SHORT&&(q=e.R16I),U===e.INT&&(q=e.R32I)),S===e.RG&&(U===e.FLOAT&&(q=e.RG32F),U===e.HALF_FLOAT&&(q=e.RG16F),U===e.UNSIGNED_BYTE&&(q=e.RG8),U===e.UNSIGNED_SHORT&&ft&&(q=ft.RG16_EXT),U===e.SHORT&&ft&&(q=ft.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(q=e.RG8UI),U===e.UNSIGNED_SHORT&&(q=e.RG16UI),U===e.UNSIGNED_INT&&(q=e.RG32UI),U===e.BYTE&&(q=e.RG8I),U===e.SHORT&&(q=e.RG16I),U===e.INT&&(q=e.RG32I)),S===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(q=e.RGB8UI),U===e.UNSIGNED_SHORT&&(q=e.RGB16UI),U===e.UNSIGNED_INT&&(q=e.RGB32UI),U===e.BYTE&&(q=e.RGB8I),U===e.SHORT&&(q=e.RGB16I),U===e.INT&&(q=e.RGB32I)),S===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),U===e.UNSIGNED_INT&&(q=e.RGBA32UI),U===e.BYTE&&(q=e.RGBA8I),U===e.SHORT&&(q=e.RGBA16I),U===e.INT&&(q=e.RGBA32I)),S===e.RGB&&(U===e.UNSIGNED_SHORT&&ft&&(q=ft.RGB16_EXT),U===e.SHORT&&ft&&(q=ft.RGB16_SNORM_EXT),U===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),S===e.RGBA){let K=at?Hc:Qt.getTransfer($);U===e.FLOAT&&(q=e.RGBA32F),U===e.HALF_FLOAT&&(q=e.RGBA16F),U===e.UNSIGNED_BYTE&&(q=K===de?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT&&ft&&(q=ft.RGBA16_EXT),U===e.SHORT&&ft&&(q=ft.RGBA16_SNORM_EXT),U===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(w,S){let U;return w?S===null||S===qi||S===Pa?U=e.DEPTH24_STENCIL8:S===Yi?U=e.DEPTH32F_STENCIL8:S===vl&&(U=e.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qi||S===Pa?U=e.DEPTH_COMPONENT24:S===Yi?U=e.DEPTH_COMPONENT32F:S===vl&&(U=e.DEPTH_COMPONENT16),U}function E(w,S){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==ln&&w.minFilter!==Bn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function I(w){let S=new WeakRef(w);i.get(w).__ref=S,_.add(S),M.register(w,S,S)}function R(w){let S=i.get(w).__ref;S!==void 0&&(_.delete(S),M.unregister(S))}function L(w){W(w.target)}function z(w){O(w.target)}function W(w){w.removeEventListener("dispose",L),R(w),Y(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&p.delete(w)}function O(w){w.removeEventListener("dispose",z),R(w),it(w)}function k(){for(let w of _){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):W(S))}_.clear(),p.clear()}function Y(w){let S=i.get(w);if(S.__webglInit===void 0)return;let U=w.source,et=d.get(U);if(et){let $=et[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&H(w),Object.keys(et).length===0&&d.delete(U)}i.remove(w)}function H(w){let S=i.get(w);e.deleteTexture(S.__webglTexture);let U=w.source,et=d.get(U);delete et[S.__cacheKey],a.memory.textures--}function it(w){let S=i.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();let U=w.depthTexture;if(U&&U.renderTarget===w&&W(U),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let at=0;at<S.__webglFramebuffer[$].length;at++)e.deleteFramebuffer(S.__webglFramebuffer[$][at]);else e.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)e.deleteFramebuffer(S.__webglFramebuffer[$]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=w.textures;for(let $=0,at=et.length;$<at;$++){let ft=i.get(et[$]);ft.__webglTexture&&(e.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(et[$])}i.remove(w)}let G=0;function j(){G=0}function Q(){return G}function vt(w){G=w}function Rt(){let w=G;return w>=r.maxTextures&&Ot("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,w}function Z(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function pt(w,S){let U=i.get(w);if(w.isVideoTexture&&Gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let et=w.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(U,w,S);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+S)}function xt(w,S){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Ue(U,w,S);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+S)}function Nt(w,S){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){Ue(U,w,S);return}n.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+S)}function mt(w,S){let U=i.get(w);if(w.version>0&&U.__version!==w.version){vn(U,w,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+S)}let Ut={[nd]:e.REPEAT,[mr]:e.CLAMP_TO_EDGE,[id]:e.MIRRORED_REPEAT},Ie={[ln]:e.NEAREST,[_1]:e.NEAREST_MIPMAP_NEAREST,[ru]:e.NEAREST_MIPMAP_LINEAR,[Bn]:e.LINEAR,[Rd]:e.LINEAR_MIPMAP_NEAREST,[Kr]:e.LINEAR_MIPMAP_LINEAR},Dt={[S1]:e.NEVER,[F_]:e.ALWAYS,[M1]:e.LESS,[B_]:e.LEQUAL,[b1]:e.EQUAL,[z_]:e.GEQUAL,[E1]:e.GREATER,[T1]:e.NOTEQUAL};function ee(w,S){if(S.type===Yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Bn||S.magFilter===Rd||S.magFilter===ru||S.magFilter===Kr||S.minFilter===Bn||S.minFilter===Rd||S.minFilter===ru||S.minFilter===Kr)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Ut[S.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ut[S.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ut[S.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,Ie[S.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,Ie[S.minFilter]),S.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==ru&&S.minFilter!==Kr||S.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(w,S){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",L),I(S));let et=S.source,$=d.get(et);$===void 0&&($={},d.set(et,$));let at=Z(S);if(at!==w.__cacheKey){$[at]===void 0&&($[at]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[at].usedTimes++;let ft=$[w.__cacheKey];ft!==void 0&&($[w.__cacheKey].usedTimes--,ft.usedTimes===0&&H(S)),w.__cacheKey=at,w.__webglTexture=$[at].texture}return U}function Ht(w,S,U){return Math.floor(Math.floor(w/U)/S)}function ke(w,S,U,et){let at=w.updateRanges;if(at.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,U,et,S.data);else{at.sort((C,J)=>C.start-J.start);let ft=0;for(let C=1;C<at.length;C++){let J=at[ft],X=at[C],ot=J.start+J.count,st=Ht(X.start,S.width,4),ct=Ht(J.start,S.width,4);X.start<=ot+1&&st===ct&&Ht(X.start+X.count-1,S.width,4)===st?J.count=Math.max(J.count,X.start+X.count-J.start):(++ft,at[ft]=X)}at.length=ft+1;let q=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),lt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let C=0,J=at.length;C<J;C++){let X=at[C],ot=Math.floor(X.start/4),st=Math.ceil(X.count/4),ct=ot%S.width,Mt=Math.floor(ot/S.width),Vt=st,rt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(e.UNPACK_SKIP_ROWS,Mt),n.texSubImage2D(e.TEXTURE_2D,0,ct,Mt,Vt,rt,U,et,S.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,lt)}}function Ue(w,S,U){let et=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=e.TEXTURE_3D);let $=fe(w,S),at=S.source;n.bindTexture(et,w.__webglTexture,e.TEXTURE0+U);let ft=i.get(at);if(at.version!==ft.__version||$===!0){if(n.activeTexture(e.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let rt=Qt.getPrimaries(Qt.workingColorSpace),wt=S.colorSpace===jr?null:Qt.getPrimaries(S.colorSpace),zt=S.colorSpace===jr||rt===wt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let K=m(S.image,!1,r.maxTextureSize);K=Tt(S,K);let lt=s.convert(S.format,S.colorSpace),C=s.convert(S.type),J=A(S.internalFormat,lt,C,S.normalized,S.colorSpace,S.isVideoTexture);ee(et,S);let X,ot=S.mipmaps,st=S.isVideoTexture!==!0,ct=ft.__version===void 0||$===!0,Mt=at.dataReady,Vt=E(S,K);if(S.isDepthTexture)J=y(S.format===Jr,S.type),ct&&(st?n.texStorage2D(e.TEXTURE_2D,1,J,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,J,K.width,K.height,0,lt,C,null));else if(S.isDataTexture)if(ot.length>0){st&&ct&&n.texStorage2D(e.TEXTURE_2D,Vt,J,ot[0].width,ot[0].height);for(let rt=0,wt=ot.length;rt<wt;rt++)X=ot[rt],st?Mt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,X.width,X.height,lt,C,X.data):n.texImage2D(e.TEXTURE_2D,rt,J,X.width,X.height,0,lt,C,X.data);S.generateMipmaps=!1}else st?(ct&&n.texStorage2D(e.TEXTURE_2D,Vt,J,K.width,K.height),Mt&&ke(S,K,lt,C)):n.texImage2D(e.TEXTURE_2D,0,J,K.width,K.height,0,lt,C,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&ct&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,J,ot[0].width,ot[0].height,K.depth);for(let rt=0,wt=ot.length;rt<wt;rt++)if(X=ot[rt],S.format!==Ki)if(lt!==null)if(st){if(Mt)if(S.layerUpdates.size>0){let zt=Y_(X.width,X.height,S.format,S.type);for(let gt of S.layerUpdates){let ie=X.data.subarray(gt*zt/X.data.BYTES_PER_ELEMENT,(gt+1)*zt/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,gt,X.width,X.height,1,lt,ie)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,X.width,X.height,K.depth,lt,X.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,J,X.width,X.height,K.depth,0,X.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Mt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,X.width,X.height,K.depth,lt,C,X.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,J,X.width,X.height,K.depth,0,lt,C,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&ct&&n.texStorage2D(e.TEXTURE_2D,Vt,J,ot[0].width,ot[0].height);for(let rt=0,wt=ot.length;rt<wt;rt++)X=ot[rt],S.format!==Ki?lt!==null?st?Mt&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,X.width,X.height,lt,X.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,J,X.width,X.height,0,X.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Mt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,X.width,X.height,lt,C,X.data):n.texImage2D(e.TEXTURE_2D,rt,J,X.width,X.height,0,lt,C,X.data)}else if(S.isDataArrayTexture)if(st){if(ct&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,J,K.width,K.height,K.depth),Mt)if(S.layerUpdates.size>0){let rt=Y_(K.width,K.height,S.format,S.type);for(let wt of S.layerUpdates){let zt=K.data.subarray(wt*rt/K.data.BYTES_PER_ELEMENT,(wt+1)*rt/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,wt,K.width,K.height,1,lt,C,zt)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,C,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,lt,C,K.data);else if(S.isData3DTexture)st?(ct&&n.texStorage3D(e.TEXTURE_3D,Vt,J,K.width,K.height,K.depth),Mt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,C,K.data)):n.texImage3D(e.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,lt,C,K.data);else if(S.isFramebufferTexture){if(ct)if(st)n.texStorage2D(e.TEXTURE_2D,Vt,J,K.width,K.height);else{let rt=K.width,wt=K.height;for(let zt=0;zt<Vt;zt++)n.texImage2D(e.TEXTURE_2D,zt,J,rt,wt,0,lt,C,null),rt>>=1,wt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in e){let rt=e.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),p.add(S),rt.onpaint=wt=>{let zt=wt.changedElements;for(let gt of p)zt.includes(gt.image)&&(gt.needsUpdate=!0)},rt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{let zt=e.RGBA,gt=e.RGBA,ie=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,zt,gt,ie,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ot.length>0){if(st&&ct){let rt=Ct(ot[0]);n.texStorage2D(e.TEXTURE_2D,Vt,J,rt.width,rt.height)}for(let rt=0,wt=ot.length;rt<wt;rt++)X=ot[rt],st?Mt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,lt,C,X):n.texImage2D(e.TEXTURE_2D,rt,J,lt,C,X);S.generateMipmaps=!1}else if(st){if(ct){let rt=Ct(K);n.texStorage2D(e.TEXTURE_2D,Vt,J,rt.width,rt.height)}Mt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,lt,C,K)}else n.texImage2D(e.TEXTURE_2D,0,J,lt,C,K);x(S)&&S.mipmapsAutoUpdate===!0&&v(et),ft.__version=at.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function vn(w,S,U){if(S.image.length!==6)return;let et=fe(w,S),$=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+U);let at=i.get($);if($.version!==at.__version||et===!0){n.activeTexture(e.TEXTURE0+U);let ft=Qt.getPrimaries(Qt.workingColorSpace),q=S.colorSpace===jr?null:Qt.getPrimaries(S.colorSpace),K=S.colorSpace===jr||ft===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,C=S.image[0]&&S.image[0].isDataTexture,J=[];for(let gt=0;gt<6;gt++)!lt&&!C?J[gt]=m(S.image[gt],!0,r.maxCubemapSize):J[gt]=C?S.image[gt].image:S.image[gt],J[gt]=Tt(S,J[gt]);let X=J[0],ot=s.convert(S.format,S.colorSpace),st=s.convert(S.type),ct=A(S.internalFormat,ot,st,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,Vt=at.__version===void 0||et===!0,rt=$.dataReady,wt=E(S,X);ee(e.TEXTURE_CUBE_MAP,S);let zt;if(S.isDepthTexture){if(ct=y(S.format===Jr,S.type),Vt)if(Mt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let gt=0;gt<6;gt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,X.width,X.height,0,ot,st,null)}else if(lt){Mt&&Vt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,wt,ct,X.width,X.height);for(let gt=0;gt<6;gt++){zt=J[gt].mipmaps;for(let ie=0;ie<zt.length;ie++){let He=zt[ie];S.format!==Ki?ot!==null?Mt?rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,0,0,He.width,He.height,ot,He.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,ct,He.width,He.height,0,He.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,0,0,He.width,He.height,ot,st,He.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie,ct,He.width,He.height,0,ot,st,He.data)}}}else{if(zt=S.mipmaps,Mt&&Vt){zt.length>0&&wt++;let gt=Ct(J[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,wt,ct,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(C){Mt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J[gt].width,J[gt].height,ot,st,J[gt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,J[gt].width,J[gt].height,0,ot,st,J[gt].data);for(let ie=0;ie<zt.length;ie++){let Oi=zt[ie].image[gt].image;Mt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,0,0,Oi.width,Oi.height,ot,st,Oi.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,ct,Oi.width,Oi.height,0,ot,st,Oi.data)}}else{Mt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ot,st,J[gt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,ot,st,J[gt]);for(let ie=0;ie<zt.length;ie++){let He=zt[ie];Mt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,0,0,ot,st,He.image[gt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ie+1,ct,ot,st,He.image[gt])}}}x(S)&&S.mipmapsAutoUpdate===!0&&v(e.TEXTURE_CUBE_MAP),at.__version=$.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function Ce(w,S,U,et,$,at){let ft=s.convert(U.format,U.colorSpace),q=s.convert(U.type),K=A(U.internalFormat,ft,q,U.normalized,U.colorSpace),lt=i.get(S),C=i.get(U);if(C.__renderTarget=S,!lt.__hasExternalTextures){let J=Math.max(1,S.width>>at),X=Math.max(1,S.height>>at);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,at,K,J,X,S.depth,0,ft,q,null):n.texImage2D($,at,K,J,X,0,ft,q,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),ut(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,et,$,C.__webglTexture,0,oe(S)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,et,$,C.__webglTexture,at),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Fn(w,S,U){if(e.bindRenderbuffer(e.RENDERBUFFER,w),S.depthBuffer){let et=S.depthTexture,$=et&&et.isDepthTexture?et.type:null,at=y(S.stencilBuffer,$),ft=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ut(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(S),at,S.width,S.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(S),at,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,at,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,w)}else{let et=S.textures;for(let $=0;$<et.length;$++){let at=et[$],ft=s.convert(at.format,at.colorSpace),q=s.convert(at.type),K=A(at.internalFormat,ft,q,at.normalized,at.colorSpace);ut(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(S),K,S.width,S.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(S),K,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,K,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(w,S,U){let et=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(S.depthTexture);$.__renderTarget=S;let at=et?S.depthTexture.image[0]:S.depthTexture.image;(!$.__webglTexture||at.width!==S.width||at.height!==S.height)&&(at.width=S.width,at.height=S.height,S.depthTexture.needsUpdate=!0),et?mt(S.depthTexture,0):pt(S.depthTexture,0);let ft=$.__webglTexture,q=oe(S),K=et?e.TEXTURE_CUBE_MAP_POSITIVE_X+U:e.TEXTURE_2D,lt=S.depthTexture.format===Jr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yr)ut(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,K,ft,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,lt,K,ft,0);else if(S.depthTexture.format===Jr)ut(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,K,ft,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,lt,K,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vn(w){let S=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",$)};et.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=et}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let et=0;et<6;et++)ne(S.__webglFramebuffer[et],w,et);else w.texture.mipmaps.length>0?ne(S.__webglFramebuffer[0],w,0):ne(S.__webglFramebuffer,w,0);else if(U){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=e.createRenderbuffer(),Fn(S.__webglDepthbuffer[et],w,!1);else{let $=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[et];e.bindRenderbuffer(e.RENDERBUFFER,at),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,at)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Fn(S.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,at),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,at)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Rn(w,S,U){let et=i.get(w);S!==void 0&&Ce(et.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&Vn(w)}function Hn(w){let S=w.texture,U=i.get(w),et=i.get(S);w.addEventListener("dispose",z),I(w);let $=w.textures,at=w.isWebGLCubeRenderTarget===!0,ft=$.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=e.createTexture()),et.__version=S.version,a.memory.textures++),at){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(S.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let K=0;K<S.mipmaps.length;K++)U.__webglFramebuffer[q][K]=e.createFramebuffer()}else U.__webglFramebuffer[q]=e.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<S.mipmaps.length;q++)U.__webglFramebuffer[q]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(ft)for(let q=0,K=$.length;q<K;q++){let lt=i.get($[q]);lt.__webglTexture===void 0&&(lt.__webglTexture=e.createTexture(),a.memory.textures++)}if(w.samples>0&&ut(w)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let K=$[q];U.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let lt=s.convert(K.format,K.colorSpace),C=s.convert(K.type),J=A(K.internalFormat,lt,C,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),X=oe(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,X,J,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,U.__webglColorRenderbuffer[q])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),Fn(U.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(at){n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),ee(e.TEXTURE_CUBE_MAP,S);for(let q=0;q<6;q++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Ce(U.__webglFramebuffer[q][K],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else Ce(U.__webglFramebuffer[q],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);x(S)?v(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(ft){for(let q=0,K=$.length;q<K;q++){let lt=$[q],C=i.get(lt),J=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(J,C.__webglTexture),ee(J,lt),Ce(U.__webglFramebuffer,w,lt,e.COLOR_ATTACHMENT0+q,J,0),x(lt)&&v(J)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(q,et.__webglTexture),ee(q,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Ce(U.__webglFramebuffer[K],w,S,e.COLOR_ATTACHMENT0,q,K);else Ce(U.__webglFramebuffer,w,S,e.COLOR_ATTACHMENT0,q,0);x(S)?v(q):S.mipmaps.length>0&&e.texParameteri(q,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Vn(w)}function D(w){let S=w.textures;for(let U=0,et=S.length;U<et;U++){let $=S[U];if(x($)&&$.mipmapsAutoUpdate===!0){let at=T(w),ft=i.get($).__webglTexture;n.bindTexture(at,ft),v(at),n.unbindTexture()}}}let De=[];function ae(w){if(w.samples>0){if(ut(w)===!1){let S=w.textures,U=w.width,et=w.height,$=e.COLOR_BUFFER_BIT,at=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ft=i.get(w),q=S.length>1;if(q)for(let lt=0;lt<S.length;lt++)n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let lt=0;lt<S.length;lt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ft.__webglColorRenderbuffer[lt]);let C=i.get(S[lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0)}e.blitFramebuffer(0,0,U,et,0,0,U,et,$,e.NEAREST),l===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+lt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&De.push(at),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let lt=0;lt<S.length;lt++){n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,ft.__webglColorRenderbuffer[lt]);let C=i.get(S[lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,C,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function oe(w){return Math.min(r.maxSamples,w.samples)}function ut(w){let S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(w){let S=a.render.frame;f.get(w)!==S&&(f.set(w,S),w.update())}function Tt(w,S){let U=w.colorSpace,et=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==Vc&&U!==jr&&(Qt.getTransfer(U)===de?(et!==Ki||$!==_i)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",U)),S}function Ct(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=j,this.getTextureUnits=Q,this.setTextureUnits=vt,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=Nt,this.setTextureCube=mt,this.rebindTextures=Rn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Vn,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ut,this.dispose=k}function AL(e,t){function n(i,r=jr){let s,a=Qt.getTransfer(r);if(i===_i)return e.UNSIGNED_BYTE;if(i===Dd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Od)return e.UNSIGNED_SHORT_5_5_5_1;if(i===D_)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===O_)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===R_)return e.BYTE;if(i===N_)return e.SHORT;if(i===vl)return e.UNSIGNED_SHORT;if(i===Nd)return e.INT;if(i===qi)return e.UNSIGNED_INT;if(i===Yi)return e.FLOAT;if(i===Zi)return e.HALF_FLOAT;if(i===L_)return e.ALPHA;if(i===I_)return e.RGB;if(i===Ki)return e.RGBA;if(i===Yr)return e.DEPTH_COMPONENT;if(i===Jr)return e.DEPTH_STENCIL;if(i===U_)return e.RED;if(i===Ld)return e.RED_INTEGER;if(i===Zs)return e.RG;if(i===Id)return e.RG_INTEGER;if(i===Ud)return e.RGBA_INTEGER;if(i===su||i===au||i===ou||i===lu)if(a===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===su)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===au)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ou)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===su)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===au)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ou)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pd||i===Bd||i===zd||i===Fd)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vd||i===Hd||i===Gd||i===kd||i===Xd||i===cu||i===Wd)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vd||i===Hd)return a===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kd)return s.COMPRESSED_R11_EAC;if(i===Xd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===cu)return s.COMPRESSED_RG11_EAC;if(i===Wd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qd||i===Yd||i===Zd||i===Kd||i===Jd||i===jd||i===Qd||i===$d||i===tp||i===ep||i===np||i===ip||i===rp||i===sp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qd)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$d)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tp)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ep)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===np)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ip)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rp)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sp)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ap||i===op||i===lp)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ap)return a===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===op)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cp||i===up||i===uu||i===fp)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===cp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===up)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var wL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CL=`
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

}`,ny=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Qc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Di({vertexShader:wL,fragmentShader:CL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yr(new $c(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends gr{constructor(t,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,_=null,M=typeof XRWebGLBinding<"u",g=new ny,h={},m=n.getContextAttributes(),x=null,v=null,T=[],A=[],y=new se,E=null,I=null,R=new Pn;R.viewport=new ze;let L=new Pn;L.viewport=new ze;let z=[R,L],W=new Ad,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=T[Z];return pt===void 0&&(pt=new fl,T[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=T[Z];return pt===void 0&&(pt=new fl,T[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=T[Z];return pt===void 0&&(pt=new fl,T[Z]=pt),pt.getHandSpace()};function Y(Z){let pt=A.indexOf(Z.inputSource);if(pt===-1)return;let xt=T[pt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",it);for(let Z=0;Z<T.length;Z++){let pt=A[Z];pt!==null&&(A[Z]=null,T[Z].disconnect(pt))}O=null,k=null,g.reset();for(let Z in h)delete h[Z];if(t.setRenderTarget(x),d=null,u=null,p=null,r=null,v=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",H),r.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Nt=null,mt=null;m.depth&&(mt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=m.stencil?Jr:Yr,Nt=m.stencil?Pa:qi);let Ut={colorFormat:n.RGBA8,depthFormat:mt,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(Ut),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new pi(u.textureWidth,u.textureHeight,{format:Ki,type:_i,depthTexture:new Zr(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,xt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new pi(d.framebufferWidth,d.framebufferHeight,{format:Ki,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Rt.setContext(r),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(Z){for(let pt=0;pt<Z.removed.length;pt++){let xt=Z.removed[pt],Nt=A.indexOf(xt);Nt>=0&&(A[Nt]=null,T[Nt].disconnect(xt))}for(let pt=0;pt<Z.added.length;pt++){let xt=Z.added[pt],Nt=A.indexOf(xt);if(Nt===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=A.length){A.push(xt),Nt=Ut;break}else if(A[Ut]===null){A[Ut]=xt,Nt=Ut;break}if(Nt===-1)break}let mt=T[Nt];mt&&mt.connect(xt)}}function G(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let pt=Z.near,xt=Z.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),W.near=L.near=R.near=pt,W.far=L.far=R.far=xt,(O!==W.near||k!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,k=W.far),W.layers.mask=Z.layers.mask|6,R.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;let Nt=Z.parent,mt=W.cameras;G(W,Nt);for(let Ut=0;Ut<mt.length;Ut++)G(mt[Ut],Nt);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,W,Nt)};function j(Z,pt,xt){xt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=sd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(Z){return h[Z]};let Q=null;function vt(Z,pt){if(f=pt.getViewerPose(c||a),_=pt,f!==null){let xt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Nt=!1;xt.length!==W.cameras.length&&(W.cameras.length=0,Nt=!0);for(let Dt=0;Dt<xt.length;Dt++){let ee=xt[Dt],fe=null;if(d!==null)fe=d.getViewport(ee);else{let ke=p.getViewSubImage(u,ee);fe=ke.viewport,Dt===0&&(t.setRenderTargetTextures(v,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(v))}let Ht=z[Dt];Ht===void 0&&(Ht=new Pn,Ht.layers.enable(Dt),Ht.viewport=new ze,z[Dt]=Ht),Ht.matrix.fromArray(ee.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(ee.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(fe.x,fe.y,fe.width,fe.height),Dt===0&&(W.matrix.copy(Ht.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Nt===!0&&W.cameras.push(Ht)}let mt=r.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();let Dt=p.getDepthInformation(xt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,r.renderState)}if(mt&&mt.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let Dt=0;Dt<xt.length;Dt++){let ee=xt[Dt].camera;if(ee){let fe=h[ee];fe||(fe=new Qc,h[ee]=fe);let Ht=p.getCameraImage(ee);fe.sourceTexture=Ht}}}}for(let xt=0;xt<T.length;xt++){let Nt=A[xt],mt=T[xt];Nt!==null&&mt!==void 0&&mt.update(Nt,pt,c||a)}Q&&Q(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Rt=new iT;Rt.setAnimationLoop(vt),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},RL=new Ne,dT=new Pt;dT.set(-1,0,0,0,1,0,0,0,1);function NL(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,X_(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,m,x,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(g,h):h.isMeshLambertMaterial?(s(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(g,h),p(g,h)):h.isMeshPhongMaterial?(s(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,v)):h.isMeshMatcapMaterial?(s(g,h),_(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),M(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,x):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===zn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===zn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),x=m.envMap,v=m.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(RL.makeRotationFromEuler(v)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dT),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=x*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===zn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DL(e,t,n,i){let r={},s={};function a(m,x){let v=x.program;i.uniformBlockBinding(m,v,r[m.id])}function o(m,x){let v=r[m.id];v===void 0&&(_(m),v=l(m),r[m.id]=v,m.addEventListener("dispose",g));let T=x.program;i.updateUBOMapping(m,T);let A=t.render.frame;s[m.id]!==A&&(c(m),s[m.id]=A)}function l(m){let x=e.createBuffer(),v=m.__size,T=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,v,T),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(m){let x=r[m.id],v=m.uniforms,T=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,y=v.length;A<y;A++){let E=v[A];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)f(E[I],A,I,T);else f(E,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,x,v,T){if(u(m,x,v,T)===!0){let A=m.__offset,y=m.value;if(Array.isArray(y)){let E=0;for(let I=0;I<y.length;I++){let R=y[I],L=M(R,!0);p(R,m.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,x,v){typeof m=="number"||typeof m=="boolean"?x[v]=m:m.isMatrix3?(x[v]=m.elements[0],x[v+1]=m.elements[1],x[v+2]=m.elements[2],x[v+3]=0,x[v+4]=m.elements[3],x[v+5]=m.elements[4],x[v+6]=m.elements[5],x[v+7]=0,x[v+8]=m.elements[6],x[v+9]=m.elements[7],x[v+10]=m.elements[8],x[v+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-v),v):m.toArray(x,v)}function u(m,x,v,T){let A=m.value,y=x+"_"+v;if(Array.isArray(A)){T[y]===void 0&&(T[y]=[]);let E=T[y],I=!1;for(let R=0;R<A.length;R++)d(A[R],E,R)===!0&&(I=!0);return I}return d(A,T,y)}function d(m,x,v){if(x[v]===void 0)return typeof m=="number"||typeof m=="boolean"?x[v]=m:ArrayBuffer.isView(m)?x[v]=m.slice():x[v]=m.clone(),!0;{let T=x[v];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return x[v]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function _(m){let x=m.uniforms,v=0,T=16;for(let y=0,E=x.length;y<E;y++){let I=Array.isArray(x[y])?x[y]:[x[y]];for(let R=0,L=I.length;R<L;R++){let z=I[R],W=Array.isArray(z.value)?z.value:[z.value],O=Array.isArray(x[y])||Array.isArray(z.value),k=v;for(let H=0,it=W.length;H<it;H++){let G=W[H],j=M(G,O),Q=v%T,vt=Q%j.boundary,Rt=Q+vt;v+=vt,Rt!==0&&T-Rt<j.storage&&(v+=T-Rt),H===0&&(k=v),v+=j.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((v-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let A=v%T;return A>0&&(v+=T-A),m.__size=v,m.__cache={},this}function M(m,x){let v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=16,v.storage=48):m.isMatrix4?(v.boundary=16,v.storage=64):m.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(v.boundary=16,v.storage=m.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(m){let x=m.target;x.removeEventListener("dispose",g),e.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(let m in r)e.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:h}}var OL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sr=null;function LL(){return Sr===null&&(Sr=new ud(OL,16,16,Zs,Zi),Sr.name="DFG_LUT",Sr.minFilter=Bn,Sr.magFilter=Bn,Sr.wrapS=mr,Sr.wrapT=mr,Sr.generateMipmaps=!1,Sr.needsUpdate=!0),Sr}var mp=class{constructor(t={}){let{canvas:n=w1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let M=d,g=new Set([Ud,Id,Ld]),h=new Set([_i,qi,vl,Pa,Dd,Od]),m=new Uint32Array(4),x=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,A=null,y=[],E=[],I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,z=null,W=null,O=null,k=null;this._outputColorSpace=di;let Y=0,H=0,it=null,G=-1,j=null,Q=new ze,vt=new ze,Rt=null,Z=new Zt(0),pt=0,xt=n.width,Nt=n.height,mt=1,Ut=null,Ie=null,Dt=new ze(0,0,xt,Nt),ee=new ze(0,0,xt,Nt),fe=!1,Ht=new Oa,ke=new fd,Ue=!1,vn=!1,Ce=new Ne,Fn=new V,ne=new ze,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Hn(){return it===null?mt:1}let D=i;function De(b,N){return n.getContext(b,N)}let ae,oe,ut,Gt,Tt,Ct,w,S,U,et,$,at,ft,q,K,lt,C,J,X,ot,st,ct,Mt;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",wt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",gt,!1),D===null){let N="webgl2";if(D=De(N,b),D===null)throw De(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw n.removeEventListener("webglcontextlost",wt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",gt,!1),It("WebGLRenderer: "+b.message),b}function Vt(){ae=new XD(D),ae.init(),st=new AL(D,ae),oe=new LD(D,ae,t,st),ut=new EL(D,ae),oe.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),W=D.createFramebuffer(),O=D.createFramebuffer(),k=D.createFramebuffer(),Gt=new YD(D),Tt=new uL,Ct=new TL(D,ae,ut,Tt,oe,st,Gt),w=new kD(R),S=new K3(D),ct=new DD(D,S),U=new WD(D,S,Gt,ct),et=new KD(D,U,S,ct,Gt),J=new ZD(D,oe,Ct),K=new ID(Tt),$=new cL(R,w,ae,oe,ct,K),at=new NL(R,Tt),ft=new hL,q=new yL(ae),C=new ND(R,w,ut,et,_,l),lt=new bL(R,et,oe),Mt=new DL(D,Gt,oe,ut),X=new OD(D,ae,Gt),ot=new qD(D,ae,Gt),Gt.programs=$.programs,R.capabilities=oe,R.extensions=ae,R.properties=Tt,R.renderLists=ft,R.shadowMap=lt,R.state=ut,R.info=Gt}M!==_i&&(I=new jD(M,n.width,n.height,o,r,s));let rt=new iy(R,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(b){b!==void 0&&(mt=b,this.setSize(xt,Nt,!1))},this.getSize=function(b){return b.set(xt,Nt)},this.setSize=function(b,N,F=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=b,Nt=N,n.width=Math.floor(b*mt),n.height=Math.floor(N*mt),F===!0&&(n.style.width=b+"px",n.style.height=N+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(xt*mt,Nt*mt).floor()},this.setDrawingBufferSize=function(b,N,F){xt=b,Nt=N,mt=F,n.width=Math.floor(b*F),n.height=Math.floor(N*F),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(M===_i){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(Dt)},this.setViewport=function(b,N,F,P){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,N,F,P),ut.viewport(Q.copy(Dt).multiplyScalar(Hn()).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,N,F,P){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,N,F,P),ut.scissor(vt.copy(ee).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(b){ut.setScissorTest(fe=b)},this.setOpaqueSort=function(b){Ut=b},this.setTransparentSort=function(b){Ie=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,F=!0){let P=0;if(b){let B=!1;if(it!==null){let dt=it.texture.format;B=g.has(dt)}if(B){let dt=it.texture.type,St=h.has(dt),ht=C.getClearColor(),yt=C.getClearAlpha(),At=ht.r,Ft=ht.g,Kt=ht.b;St?(m[0]=At,m[1]=Ft,m[2]=Kt,m[3]=yt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=At,x[1]=Ft,x[2]=Kt,x[3]=yt,D.clearBufferiv(D.COLOR,0,x))}else P|=D.COLOR_BUFFER_BIT}N&&(P|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(P|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&D.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){n.removeEventListener("webglcontextlost",wt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",gt,!1),C.dispose(),ft.dispose(),q.dispose(),Ct.dispose(),Tt.dispose(),w.dispose(),et.dispose(),U.dispose(),ct.dispose(),Mt.dispose(),$.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",_u),rt.removeEventListener("sessionend",ay),Js.stop()};function wt(b){b.preventDefault(),G_("WebGLRenderer: Context Lost."),L=!0}function zt(){G_("WebGLRenderer: Context Restored."),L=!1;let b=Gt.autoReset,N=lt.enabled,F=lt.autoUpdate,P=lt.needsUpdate,B=lt.type;Vt(),Gt.autoReset=b,lt.enabled=N,lt.autoUpdate=F,lt.needsUpdate=P,lt.type=B}function gt(b){It("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ie(b){let N=b.target;N.removeEventListener("dispose",ie),He(N)}function He(b){Oi(b),Tt.remove(b)}function Oi(b){let N=Tt.get(b).programs;N!==void 0&&(N.forEach(function(F){$.releaseProgram(F)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,F,P,B,dt){N===null&&(N=Vn);let St=B.isMesh&&B.matrixWorld.determinantAffine()<0,ht=vT(b,N,F,P,B);ut.setMaterial(P,St);let yt=F.index,At=1;if(P.wireframe===!0){if(yt=U.getWireframeAttribute(F),yt===void 0)return;At=2}let Ft=F.drawRange,Kt=F.attributes.position,bt=Ft.start*At,Jt=(Ft.start+Ft.count)*At;dt!==null&&(bt=Math.max(bt,dt.start*At),Jt=Math.min(Jt,(dt.start+dt.count)*At)),yt!==null?(bt=Math.max(bt,0),Jt=Math.min(Jt,yt.count)):Kt!=null&&(bt=Math.max(bt,0),Jt=Math.min(Jt,Kt.count));let Xe=Jt-bt;if(Xe<0||Xe===1/0)return;ct.setup(B,P,ht,F,yt);let Me,ye=X;if(yt!==null&&(Me=S.get(yt),ye=ot,ye.setIndex(Me)),B.isMesh)P.wireframe===!0?(ut.setLineWidth(P.wireframeLinewidth*Hn()),ye.setMode(D.LINES)):ye.setMode(D.TRIANGLES);else if(B.isLine){let xn=P.linewidth;xn===void 0&&(xn=1),ut.setLineWidth(xn*Hn()),B.isLineSegments?ye.setMode(D.LINES):B.isLineLoop?ye.setMode(D.LINE_LOOP):ye.setMode(D.LINE_STRIP)}else B.isPoints?ye.setMode(D.POINTS):B.isSprite&&ye.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))ye.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let xn=B._multiDrawStarts,Et=B._multiDrawCounts,Nn=B._multiDrawCount,le=yt?S.get(yt).bytesPerElement:1,js=Tt.get(P).currentProgram.getUniforms();for(let Sn=0;Sn<Nn;Sn++)js.setValue(D,"_gl_DrawID",Sn),ye.render(xn[Sn]/le,Et[Sn])}else if(B.isInstancedMesh)ye.renderInstances(bt,Xe,B.count);else if(F.isInstancedBufferGeometry){let xn=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Et=Math.min(F.instanceCount,xn);ye.renderInstances(bt,Xe,Et)}else ye.render(bt,Xe)};function gu(b,N,F,P){z!==null&&b.isNodeMaterial&&z.setObject(P,b),Ue===!0&&K.setState(b,F,!1),b.transparent===!0&&b.side===vr&&b.forceSinglePass===!1?(b.side=zn,b.needsUpdate=!0,bl(b,N,P),b.side=Ys,b.needsUpdate=!0,bl(b,N,P),b.side=vr):bl(b,N,P)}this.compile=function(b,N,F=null){F===null&&(F=b),z!==null&&z.renderStart(b,N,F),A=q.get(F),A.init(N),E.push(A),F.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),b!==F&&b.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),vn=this.localClippingEnabled,Ue=K.init(this.clippingPlanes,vn),Ue===!0&&K.setGlobalState(this.clippingPlanes,N),z!==null&&lt.render(A.state.shadowsArray,F,N);let P=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let ht=dt[St];gu(ht,F,N,B),P.add(ht)}else gu(dt,F,N,B),P.add(dt)}),A=E.pop(),z!==null&&z.renderEnd(),P},this.compileAsync=function(b,N,F=null){let P=this.compile(b,N,F);return new Promise(B=>{function dt(){if(P.forEach(function(St){let yt=Tt.get(St).currentProgram;(yt===void 0||yt.isReady())&&P.delete(St)}),P.size===0){B(b);return}setTimeout(dt,10)}ae.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ml=null;function Li(b){Ml&&Ml(b)}function _u(){Js.stop()}function ay(){Js.start()}let Js=new iT;Js.setAnimationLoop(Li),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(b){Ml=b,rt.setAnimationLoop(b),b===null?Js.stop():Js.start()},rt.addEventListener("sessionstart",_u),rt.addEventListener("sessionend",ay),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(b,N);let F=rt.enabled===!0&&rt.isPresenting===!0,P=I!==null&&(it===null||F)&&I.begin(R,it);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,N,it),A=q.get(b,E.length),A.init(N),A.state.textureUnits=Ct.getTextureUnits(),E.push(A),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ke.setFromArrayCamera(N):Ht.setFromProjectionMatrix(Ce,Ri,N.reversedDepth),vn=this.localClippingEnabled,Ue=K.init(this.clippingPlanes,vn),T=ft.get(b,y.length),T.init(),y.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&yp(St,N,-1/0,R.sortObjects)}yp(b,N,0,R.sortObjects),T.finish(),z!==null&&z.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(Ut,Ie),Rn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Rn&&C.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&K.beginShadows();let B=A.state.shadowsArray;if(lt.render(B,b,N),Ue===!0&&K.endShadows(),(P&&I.hasRenderPass())===!1){let St=T.opaque,ht=T.transmissive;if(A.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ht.length>0)for(let At=0,Ft=yt.length;At<Ft;At++){let Kt=yt[At];ly(St,ht,b,Kt)}Rn&&C.render(b);for(let At=0,Ft=yt.length;At<Ft;At++){let Kt=yt[At];oy(T,b,Kt,Kt.viewport)}}else ht.length>0&&ly(St,ht,b,N),Rn&&C.render(b),oy(T,b,N)}it!==null&&H===0&&(Ct.updateMultisampleRenderTarget(it),Ct.updateRenderTargetMipmap(it)),P&&I.end(R),b.isScene===!0&&b.onAfterRender(R,b,N),ct.resetDefaultState(),G=-1,j=null,E.pop(),E.length>0?(A=E[E.length-1],Ct.setTextureUnits(A.state.textureUnits),Ue===!0&&K.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,z!==null&&z.renderEnd()};function yp(b,N,F,P){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let St=N.isArrayCamera?ke:Ht;if(!b.frustumCulled||b.intersectsFrustum(St)){P&&ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ce);let ht=et.update(b),yt=b.material;yt.visible&&T.push(b,ht,yt,F,ne.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let St=N.isArrayCamera?ke:Ht;if(!b.frustumCulled||b.intersectsFrustum(St)){let ht=et.update(b),yt=b.material;if(P&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ne.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ne.copy(ht.boundingSphere.center)),ne.applyMatrix4(b.matrixWorld).applyMatrix4(Ce)),Array.isArray(yt)){let At=ht.groups;for(let Ft=0,Kt=At.length;Ft<Kt;Ft++){let bt=At[Ft],Jt=yt[bt.materialIndex];Jt&&Jt.visible&&T.push(b,ht,Jt,F,ne.z,bt,N)}}else yt.visible&&T.push(b,ht,yt,F,ne.z,null,N)}}}let dt=b.children;for(let St=0,ht=dt.length;St<ht;St++)yp(dt[St],N,F,P)}function oy(b,N,F,P){let{opaque:B,transmissive:dt,transparent:St}=b;A.setupLightsView(F),Ue===!0&&K.setGlobalState(R.clippingPlanes,F),P&&ut.viewport(Q.copy(P)),B.length>0&&yu(B,N,F),dt.length>0&&yu(dt,N,F),St.length>0&&yu(St,N,F),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ly(b,N,F,P){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[P.id]===void 0){let bt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[P.id]=new pi(1,1,{generateMipmaps:!0,type:bt?Zi:_i,minFilter:Kr,samples:Math.max(4,oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let dt=A.state.transmissionRenderTarget[P.id],St=P.viewport||Q;dt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),yt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Z),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),Rn&&C.render(F);let Ft=R.toneMapping;R.toneMapping=xr;let Kt=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),A.setupLightsView(P),Ue===!0&&K.setGlobalState(R.clippingPlanes,P),yu(b,F,P),Ct.updateMultisampleRenderTarget(dt),Ct.updateRenderTargetMipmap(dt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Jt=0,Xe=N.length;Jt<Xe;Jt++){let Me=N[Jt],{object:ye,geometry:xn,material:Et,group:Nn}=Me;if(Et.side===vr&&ye.layers.test(P.layers)){let le=Et.side;Et.side=zn,Et.needsUpdate=!0,cy(ye,F,P,xn,Et,Nn),Et.side=le,Et.needsUpdate=!0,bt=!0}}bt===!0&&(Ct.updateMultisampleRenderTarget(dt),Ct.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,yt,At),R.setClearColor(Z,pt),Kt!==void 0&&(P.viewport=Kt),R.toneMapping=Ft}function yu(b,N,F){let P=N.isScene===!0?N.overrideMaterial:null;for(let B=0,dt=b.length;B<dt;B++){let St=b[B],{object:ht,geometry:yt,group:At}=St,Ft=St.material;Ft.allowOverride===!0&&P!==null&&(Ft=P),ht.layers.test(F.layers)&&cy(ht,N,F,yt,Ft,At)}}function cy(b,N,F,P,B,dt){z!==null&&B.isNodeMaterial&&z.setObject(b,B),b.onBeforeRender(R,N,F,P,B,dt),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(R,N,F,P,b,dt),B.transparent===!0&&B.side===vr&&B.forceSinglePass===!1?(B.side=zn,B.needsUpdate=!0,R.renderBufferDirect(F,N,P,B,b,dt),B.side=Ys,B.needsUpdate=!0,R.renderBufferDirect(F,N,P,B,b,dt),B.side=vr):R.renderBufferDirect(F,N,P,B,b,dt),b.onAfterRender(R,N,F,P,B,dt)}function uy(b){let N=0;for(let F of b)F.texture!==null&&N++;return N}function bl(b,N,F){N.isScene!==!0&&(N=Vn);let P=Tt.get(b),B=A.state.lights,dt=A.state.shadowsArray,St=B.state.version,ht=$.getParameters(b,B.state,dt,N,F,A.state.lightProbeGridArray),yt=$.getProgramCacheKey(ht),At=P.programs;P.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,P.fog=N.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;P.envMap=w.get(b.envMap||P.environment,Ft),P.envMapRotation=P.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",ie),At=new Map,P.programs=At,P.programVariants=new Map);let Kt=At.get(yt);if(Kt!==void 0){if(P.currentProgram===Kt&&P.lightsStateVersion===St)return hy(b,ht),Kt}else ht.uniforms=$.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,F,ht),b.onBeforeCompile(ht,R),Kt=$.acquireProgram(ht,yt),At.set(yt,Kt),P.uniforms=ht.uniforms;let bt=P.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=K.uniform),hy(b,ht),P.needsLights=ST(b),P.lightsStateVersion=St,P.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.sunLights.value=B.state.sun,bt.sunLightShadows.value=B.state.sunShadow,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.sunShadowMatrix.value=B.state.sunShadowMatrix,bt.sunShadowCascade.value=B.state.sunShadowCascade,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),P.numLightProbeGrids=uy(A.state.lightProbeGridArray),P.currentProgram=Kt,P.uniformsList=null,Kt}function yT(b,N,F,P,B){let dt=Tt.get(b),St=dt.currentProgram.id+","+P+","+B,ht=dt.programVariants.get(St);return ht===void 0?(ht=bl(b,N,F),dt.programVariants.set(St,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=P,dt.toneMapping=B),ht}function fy(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=xl.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function hy(b,N){let F=Tt.get(b);F.outputColorSpace=N.outputColorSpace,F.batching=N.batching,F.batchingColor=N.batchingColor,F.instancing=N.instancing,F.instancingColor=N.instancingColor,F.instancingMorph=N.instancingMorph,F.skinning=N.skinning,F.morphTargets=N.morphTargets,F.morphNormals=N.morphNormals,F.morphColors=N.morphColors,F.morphTargetsCount=N.morphTargetsCount,F.numClippingPlanes=N.numClippingPlanes,F.numIntersection=N.numClipIntersection,F.vertexAlphas=N.vertexAlphas,F.vertexTangents=N.vertexTangents,F.toneMapping=N.toneMapping}function vT(b,N,F,P,B){N.isScene!==!0&&(N=Vn),Ct.resetTextureUnits();let dt=N.fog,St=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?N.environment:null,ht=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Qt.workingColorSpace,yt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,At=w.get(P.envMap||St,yt),Ft=P.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Kt=!!F.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),bt=!!F.morphAttributes.position,Jt=!!F.morphAttributes.normal,Xe=!!F.morphAttributes.color,Me=xr;P.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Me=R.toneMapping);let ye=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xn=ye!==void 0?ye.length:0,Et=Tt.get(P),Nn=A.state.lights;if(Ue===!0&&(vn===!0||b!==j)){let Pe=b===j&&P.id===G;K.setState(P,b,Pe)}let le=!1,js=!1;P.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Nn.state.version||B.isBatchedMesh&&Et.batching===!1||!B.isBatchedMesh&&Et.batching===!0||B.isBatchedMesh&&Et.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Et.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Et.instancing===!1||!B.isInstancedMesh&&Et.instancing===!0||B.isSkinnedMesh&&Et.skinning===!1||!B.isSkinnedMesh&&Et.skinning===!0||B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null||Et.envMap!==At||P.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Ft||Et.vertexTangents!==Kt||Et.morphTargets!==bt||Et.morphNormals!==Jt||Et.morphColors!==Xe||Et.morphTargetsCount!==xn||Et.numLightProbeGrids!==uy(A.state.lightProbeGridArray)?le=!0:(Et.outputColorSpace!==ht||Et.toneMapping!==Me)&&(js=!0):(le=!0,Et.__version=P.version);let Sn=Et.currentProgram;(le===!0||js===!0)&&(Sn=js===!0?yT(P,N,B,ht,Me):bl(P,N,B),z&&P.isNodeMaterial&&z.onUpdateProgram(P,Sn,Et));let vu=!1,$r=!1,Qs=!1,te=Sn.getUniforms(),un=Et.uniforms;if(ut.useProgram(Sn.program)&&(vu=!0,$r=!0,Qs=!0),P.id!==G&&(G=P.id,$r=!0),vu||j!==b){ut.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),te.setValue(D,"projectionMatrix",b.projectionMatrix),te.setValue(D,"viewMatrix",b.matrixWorldInverse);let en=te.map.cameraPosition;en!==void 0&&en.setValue(D,Fn.setFromMatrixPosition(b.matrixWorld)),oe.logarithmicDepthBuffer&&te.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&te.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,$r=!0,Qs=!0)}if(Et.needsLights&&(Nn.state.sunShadowMap.length>0&&te.setValue(D,"sunShadowMap",Nn.state.sunShadowMap,Ct),Nn.state.directionalShadowMap.length>0&&te.setValue(D,"directionalShadowMap",Nn.state.directionalShadowMap,Ct),Nn.state.spotShadowMap.length>0&&te.setValue(D,"spotShadowMap",Nn.state.spotShadowMap,Ct),Nn.state.pointShadowMap.length>0&&te.setValue(D,"pointShadowMap",Nn.state.pointShadowMap,Ct)),B.isSkinnedMesh){te.setOptional(D,B,"bindMatrix"),te.setOptional(D,B,"bindMatrixInverse");let Pe=B.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),te.setValue(D,"boneTexture",Pe.boneTexture,Ct))}B.isBatchedMesh&&(te.setOptional(D,B,"batchingTexture"),te.setValue(D,"batchingTexture",B._matricesTexture,Ct),te.setOptional(D,B,"batchingIdTexture"),te.setValue(D,"batchingIdTexture",B._indirectTexture,Ct),te.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&te.setValue(D,"batchingColorTexture",B._colorsTexture,Ct));let Ii=F.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&J.update(B,F,Sn),($r||Et.receiveShadow!==B.receiveShadow)&&(Et.receiveShadow=B.receiveShadow,te.setValue(D,"receiveShadow",B.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=LL()),$r){if(te.setValue(D,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&xT(un,Qs),dt&&P.fog===!0&&at.refreshFogUniforms(un,dt),at.refreshMaterialUniforms(un,P,mt,Nt,A.state.transmissionRenderTarget[b.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Pe=v,en=0;for(let br of A.state.lightProbeGridArray)br.texture!==null&&(Pe.textures[en]=br.texture,Pe.min[en]=br.boundingBox.min,Pe.max[en]=br.boundingBox.max,Pe.resolution[en]=br.resolution,en++);for(let br in Pe)Pe[br].length=en;un.probesSH.value=Pe.textures,un.probesMin.value=Pe.min,un.probesMax.value=Pe.max,un.probesResolution.value=Pe.resolution}xl.upload(D,fy(Et),un,Ct)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(xl.upload(D,fy(Et),un,Ct),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&te.setValue(D,"center",B.center),te.setValue(D,"modelViewMatrix",B.modelViewMatrix),te.setValue(D,"normalMatrix",B.normalMatrix),te.setValue(D,"modelMatrix",B.matrixWorld),P.uniformsGroups!==void 0){let Pe=P.uniformsGroups;for(let en=0,br=Pe.length;en<br;en++){let py=Pe[en];Mt.update(py,Sn),Mt.bind(py,Sn)}}return Sn}function xT(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function ST(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(b,N,F){let P=Tt.get(b);P.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Tt.get(b.texture).__webglTexture=N,Tt.get(b.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:F,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let F=Tt.get(b);F.__webglFramebuffer=N,F.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,F=0){it=b,Y=N,H=F;let P=null,B=!1,dt=!1;if(b){let ht=Tt.get(b);if(ht.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(D.FRAMEBUFFER,ht.__webglFramebuffer),Q.copy(b.viewport),vt.copy(b.scissor),Rt=b.scissorTest,ut.viewport(Q),ut.scissor(vt),ut.setScissorTest(Rt),G=-1;return}else if(ht.__webglFramebuffer===void 0)Ct.setupRenderTarget(b);else if(ht.__hasExternalTextures)Ct.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(ht.__boundDepthTexture!==Ft){if(Ft!==null&&Tt.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(b)}}let yt=b.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let At=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[N])?P=At[N][F]:P=At[N],B=!0):b.samples>0&&Ct.useMultisampledRTT(b)===!1?P=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?P=At[F]:P=At,Q.copy(b.viewport),vt.copy(b.scissor),Rt=b.scissorTest}else Q.copy(Dt).multiplyScalar(mt).floor(),vt.copy(ee).multiplyScalar(mt).floor(),Rt=fe;if(F!==0&&(P=W),ut.bindFramebuffer(D.FRAMEBUFFER,P)&&ut.drawBuffers(b,P),ut.viewport(Q),ut.scissor(vt),ut.setScissorTest(Rt),B){let ht=Tt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ht.__webglTexture,F)}else if(dt){let ht=N;for(let yt=0;yt<b.textures.length;yt++){let At=Tt.get(b.textures[yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+yt,At.__webglTexture,F,ht)}}else if(b!==null&&F!==0){let ht=Tt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ht.__webglTexture,F)}G=-1};function dy(b){let N=Tt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=oe.textureFormatReadable(b.format),N.__typeReadable=oe.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,F,P,B,dt,St,ht=0){if(!(b&&b.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St],Array.isArray(yt)&&(yt=yt[0])),yt){ut.bindFramebuffer(D.FRAMEBUFFER,yt);try{let At=b.textures[ht],Ft=At.format,Kt=At.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ht);let bt=dy(At);if(bt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-P&&F>=0&&F<=b.height-B&&D.readPixels(N,F,P,B,st.convert(Ft),st.convert(Kt),dt)}finally{let At=it!==null?Tt.get(it).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,N,F,P,B,dt,St,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St],Array.isArray(yt)&&(yt=yt[0])),yt)if(N>=0&&N<=b.width-P&&F>=0&&F<=b.height-B){ut.bindFramebuffer(D.FRAMEBUFFER,yt);let At=b.textures[ht],Ft=At.format,Kt=At.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ht);let bt=dy(At);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(N,F,P,B,st.convert(Ft),st.convert(Kt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Xe=it!==null?Tt.get(it).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Xe);let Me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await R1(D,Me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Jt),D.deleteSync(Me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,F=0){let P=Math.pow(2,-F),B=Math.floor(b.image.width*P),dt=Math.floor(b.image.height*P),St=N!==null?N.x:0,ht=N!==null?N.y:0;Ct.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,F,0,0,St,ht,B,dt),ut.unbindTexture()},this.copyTextureToTexture=function(b,N,F=null,P=null,B=0,dt=0){let St,ht,yt,At,Ft,Kt,bt,Jt,Xe,Me=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(F!==null)St=F.max.x-F.min.x,ht=F.max.y-F.min.y,yt=F.isBox3?F.max.z-F.min.z:1,At=F.min.x,Ft=F.min.y,Kt=F.isBox3?F.min.z:0;else{let te=Math.pow(2,-B);St=Math.floor(Me.width*te),ht=Math.floor(Me.height*te),b.isDataArrayTexture?yt=Me.depth:b.isData3DTexture?yt=Math.floor(Me.depth*te):yt=1,At=0,Ft=0,Kt=0}P!==null?(bt=P.x,Jt=P.y,Xe=P.z):(bt=0,Jt=0,Xe=0);let ye=st.convert(N.format),xn=st.convert(N.type),Et;N.isData3DTexture?(Ct.setTexture3D(N,0),Et=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ct.setTexture2DArray(N,0),Et=D.TEXTURE_2D_ARRAY):(Ct.setTexture2D(N,0),Et=D.TEXTURE_2D),ut.activeTexture(D.TEXTURE0),ut.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Nn=ut.getParameter(D.UNPACK_ROW_LENGTH),le=ut.getParameter(D.UNPACK_IMAGE_HEIGHT),js=ut.getParameter(D.UNPACK_SKIP_PIXELS),Sn=ut.getParameter(D.UNPACK_SKIP_ROWS),vu=ut.getParameter(D.UNPACK_SKIP_IMAGES);ut.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,At),ut.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,Kt);let $r=b.isDataArrayTexture||b.isData3DTexture,Qs=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let te=Tt.get(b),un=Tt.get(N),Ii=Tt.get(te.__renderTarget),Pe=Tt.get(un.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Ii.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let en=0;en<yt;en++)$r&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,B,Kt+en),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(N).__webglTexture,dt,Xe+en)),D.blitFramebuffer(At,Ft,At+St,Ft+ht,bt,Jt,bt+St,Jt+ht,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||Tt.has(b)){let te=Tt.get(b),un=Tt.get(N);ut.bindFramebuffer(D.READ_FRAMEBUFFER,O),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let Ii=0;Ii<yt;Ii++)$r?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.__webglTexture,B,Kt+Ii):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,te.__webglTexture,B),Qs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,dt,Xe+Ii):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,dt),B!==0?D.blitFramebuffer(At,Ft,At+St,Ft+ht,bt,Jt,bt+St,Jt+ht,D.COLOR_BUFFER_BIT,D.NEAREST):Qs?D.copyTexSubImage3D(Et,dt,bt,Jt,Xe+Ii,At,Ft,St,ht):D.copyTexSubImage2D(Et,dt,bt,Jt,At,Ft,St,ht);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qs?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Et,dt,bt,Jt,Xe,St,ht,yt,ye,xn,Me.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,dt,bt,Jt,Xe,St,ht,yt,ye,Me.data):D.texSubImage3D(Et,dt,bt,Jt,Xe,St,ht,yt,ye,xn,Me):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,dt,bt,Jt,St,ht,ye,xn,Me.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,dt,bt,Jt,Me.width,Me.height,ye,Me.data):D.texSubImage2D(D.TEXTURE_2D,dt,bt,Jt,St,ht,ye,xn,Me);ut.pixelStorei(D.UNPACK_ROW_LENGTH,Nn),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,js),ut.pixelStorei(D.UNPACK_SKIP_ROWS,Sn),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,vu),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Et),ut.unbindTexture()},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&Ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ct.setTextureCube(b,0):b.isData3DTexture?Ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ct.setTexture2DArray(b,0):Ct.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){Y=0,H=0,it=null,ut.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Qt._getUnpackColorSpace()}};var{sin:cn,cos:Ji,PI:Va,random:Qr}=Math,ry=Va*2,Ha=e=>Math.max(0,Math.min(1,e)),za=e=>Ha(e)**2*(3-2*Ha(e)),Fa=(e,t,n)=>e+(t-e)*n;function UL(e){let t=Array.from({length:4},()=>new Float32Array(e*3)),n=new Float32Array(e*3),i=new Float32Array(e),r=["#a19cff","#7955ed","#ff618e","#ff9451","#ffdf9b","#fff6dc"].map(s=>new Zt(s));for(let s=0;s<e;s++){let a=s%360/360,o=(s/360|0)/Math.ceil(e/360),l=a*ry,c=o*ry,f=Qr()<.16?Qr()**3:.012,p=.39+.14*Ji(3*l+c)+f*(Qr()-.5),u=1+.29*Ji(3*l)+p*Ji(c+2*l);t[0].set([u*Ji(l),u*cn(l),.62*cn(3*l)+p*cn(c+2*l)],s*3),t[1].set([(a-.5)*3.5,.55*cn(1.3*l+2*o)+.25*Ji(2*l+o)+o-.5+f*.26,(o-.5)*2],s*3);let d=l*1.65+Va*(s/360%2|0)+o*.85;t[2].set([(.52+o*.32)*Ji(d)+f*.15,3.1*(a-.5),(.52+o*.32)*cn(d)],s*3);let _=Math.acos(1-2*o),M=1.28+f*.23+.044*cn(l*7+_*8);t[3].set([M*cn(_)*Ji(l),M*Ji(_),M*cn(_)*cn(l)],s*3);let g=4.99*Ha(.46+.34*cn(l+.65)+.16*cn(c+l)+Qr()*.08);r[Math.floor(g)].clone().lerp(r[Math.floor(g)+1],g%1).toArray(n,s*3),i[s]=Qr()<.022?2.3:.36+Qr()*.65}return{shapes:t,colors:n,sizes:i}}function pT(e,t,n){let i=matchMedia("(prefers-reduced-motion: reduce)"),r=document.getElementById("work"),s=document.getElementById("home"),a=s.querySelector(".intro"),o=document.querySelector(".photo img"),l=document.querySelector(".system"),c=l.querySelector(".orbit"),f=Array.from(c.querySelectorAll("button")),p=0,u=0;function d(D,De){let ae=l.getBoundingClientRect();if(ae.bottom<0||ae.top>innerHeight)return;let oe=l.dataset.locked==="true"||matchMedia("(hover:hover)").matches&&c.querySelector("button:hover")||c.querySelector(":focus-visible");if(!De&&!oe){p+=D*.085;let Gt=(Q*.5-ae.top-ae.height*.5)/Q;u+=(p+Gt*1.45-u)*Math.min(1,D*7),ne()}let ut=-.52;f.forEach((Gt,Tt)=>{let Ct=(De?0:u)+ry*Tt/f.length,w=46*Ji(Ct),S=38*cn(Ct),U=cn(Ct);Gt.style.left=50+w*Ji(ut)-S*cn(ut)+"%",Gt.style.top=50+w*cn(ut)+S*Ji(ut)+"%",Gt.style.setProperty("--scale",1+U*.16),Gt.style.zIndex=U<-.35?1:5})}c.addEventListener("pointerout",ne),c.addEventListener("focusout",ne);let _=new MutationObserver(ne);_.observe(l,{attributes:!0,attributeFilter:["data-locked"]});let M=s.querySelector(".actions"),g=s.querySelector(".bottom"),h=r.querySelector(".story"),m=document.createElement("canvas");e.append(m);let x=m.getContext("webgl2",{alpha:!0,antialias:!1}),v=x?new mp({canvas:m,context:x,alpha:!0}):null,T=x?null:m.getContext("2d"),A=new qc,y=new Pn(44,1,.1,60),E=x?innerWidth<760?32400:68400:14400,{shapes:I,colors:R,sizes:L}=UL(E),z=new Ni,W=I[0].slice(),O=new Jn(W,3).setUsage(V_);z.setAttribute("position",O),z.setAttribute("tint",new Jn(R,3)),z.setAttribute("size",new Jn(L,1));let k=new Di({transparent:!0,depthWrite:!1,blending:iu,uniforms:{pixel:{value:1}},vertexShader:`
   attribute float size;
   attribute vec3 tint;
   varying vec3 shade;
   uniform float pixel;
   void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*pos;
    gl_PointSize=max(1.,size*pixel*5.5/-pos.z);
    shade=tint*clamp(1.55+pos.z*.18,.16,1.2);
   }`,fragmentShader:`
   varying vec3 shade;
   void main(){
    float r=length(gl_PointCoord-.5);
    gl_FragColor=vec4(shade,(1.-smoothstep(.09,.5,r))*.87);
   }`}),Y=new dl(z,k);Y.frustumCulled=!1,A.add(Y);let H=new Ni,it=[];for(let D=0;D<950;D++)it.push(Qr()*14-7,Qr()*9-4,Qr()*5-4);H.setAttribute("position",new jn(it,3));let G=new dl(H,new hl({color:16767164,size:.009,transparent:!0,opacity:.47}));A.add(G);let j,Q,vt,Rt,Z,pt=0,xt=0,Nt=0,mt=0,Ut=0,Ie=0,Dt="",ee=0,fe=W.slice(),Ht=1,ke=new Ne,Ue=new V,vn=T?Array.from(L,(D,De)=>new Zt().fromArray(R,De*3).getStyle()):null;function Ce(){y.updateMatrixWorld(),Y.updateMatrixWorld(),ke.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(Y.matrixWorld),T.clearRect(0,0,m.width,m.height),T.globalCompositeOperation="lighter",T.globalAlpha=.78;for(let D=0;D<E;D++){Ue.fromArray(W,D*3).applyMatrix4(ke);let De=L[D]*vt*(Rt?1.5:2);T.fillStyle=vn[D],T.fillRect((Ue.x+1)*m.width/2,(1-Ue.y)*m.height/2,De,De)}}function Fn(){j=innerWidth,Q=innerHeight,Rt=j<=760&&!(j>=540&&Q<=550&&j>Q),vt=Math.min(devicePixelRatio,Rt?1.4:1.75),y.aspect=j/Q,y.updateProjectionMatrix(),v?(v.setPixelRatio(vt),v.setSize(j,Q,!1)):(m.width=j*vt,m.height=Q*vt),k.uniforms.pixel.value=vt*(Rt?2.15:2.85),ne()}function ne(){Z||(Z=requestAnimationFrame(Vn))}function Vn(D){Z=0;let De=Math.min(.05,(D-xt)/1e3);xt=D;let{paused:ae,model:oe,chapter:ut}=t.getState(),Gt=i.matches||ae,Tt=scrollY,Ct=r.offsetTop,w=Ct+r.offsetHeight-Q,S=za(Tt/Ct),U=2*Ha((Tt-Ct)/(w-Ct)),et=Math.round(U);et!==ut&&n(et);let $=za((Tt-w)/Q),at=za((Tt+Q-document.querySelector("footer").offsetTop)/Q),ft=$<1||at>0;e.style.opacity=ft?1-$+at*.68:0,a.style.transform=Gt?"":"translateY("+Math.min(Ct,Tt)*.26+"px)",a.style.opacity=Gt?1:1-za(Tt/Ct*1.55);let q=document.querySelector(".band div");q.style.transform=Gt?"":"translateX("+(-35+Ha(q.getBoundingClientRect().top/Q)*30)+"%)";let K=o.parentElement.getBoundingClientRect().top;if(o.style.transform=Gt?"":"translateY("+(Ha(K/Q)*10-5)+"%)",d(De,Gt),!ft)return;Gt||(pt+=De),Nt+=(Ut-Nt)*.07,mt+=(Ie-mt)*.07,oe!==ee&&(fe.set(W),ee=oe,Ht=0),Ht=Gt?1:Ha(Ht+De*1.35);let lt=I[oe],C=I[1],J=I[2],X=I[3],ot=Gt?et:U,st=za(ot),ct=za(ot-1),Mt=Gt?Math.round(S):S,Vt=za(Ht),rt=[oe,Vt,ot,Mt].join("/");if(rt!==Dt){Dt=rt;for(let Li=0;Li<W.length;Li++){let _u=Ht===1?lt[Li]:Fa(fe[Li],lt[Li],Vt);W[Li]=Fa(_u,Fa(Fa(C[Li],J[Li],st),X[Li],ct),Mt)}O.needsUpdate=!0}let wt=Gt?0:Math.sin(Va*S);y.position.z=5.5-2.55*wt-(Gt?0:.67*Math.sin(U*Va)**2);let zt=2*y.position.z*Math.tan(22*Va/180),gt=Rt?.5:Fa(.733,.25,Mt)+at*.5,ie=Rt?a.offsetTop+M.offsetTop+M.offsetHeight:0,He=Rt?g.offsetTop-ie:0,Oi=Rt?Math.max(0,h.offsetTop):0,gu=Rt?Fa((ie+He/2-Tt*.25)/Q,Oi*.5/Q,Mt)+at*.58:.49;Y.position.set((gt-.5)*zt*y.aspect,(.5-gu)*zt,0);let Ml=Rt?Math.min(j*.86,Fa(He,Oi,Mt)*.84):Math.min(j*.41,Q*.66);Y.scale.setScalar(Ml/Q*4.445/3.35),Y.rotation.set(.32+.23*cn(pt*.4)+(Gt?0:mt*.28),.34+.78*cn(pt*.16)+(Gt?0:S*Va*2+U*Va+Nt*.45),-.32+.19*cn(pt*.25)+wt),G.rotation.z=pt*.012,G.position.y=Gt?0:Tt/Q*.44,v?v.render(A,y):Ce(),Gt||ne()}function Rn(D){Ut=D.clientX/j-.5,Ie=D.clientY/Q-.5}let Hn=t.subscribe(ne);return window.addEventListener("scroll",ne,{passive:!0}),window.addEventListener("resize",Fn),window.addEventListener("pointermove",Rn),i.addEventListener("change",ne),Fn(),()=>{_.disconnect(),c.removeEventListener("pointerout",ne),c.removeEventListener("focusout",ne),Hn(),cancelAnimationFrame(Z),window.removeEventListener("resize",Fn),window.removeEventListener("scroll",ne),window.removeEventListener("pointermove",Rn),i.removeEventListener("change",ne),z.dispose(),k.dispose(),H.dispose(),G.material.dispose(),v?.dispose(),m.remove()}}var mT=[["Executive dashboards","Mphasis","12","Power BI dashboards","I worked with business users to define what leadership needed to track. Across 12 interactive dashboards, I brought together more than 25 KPIs so managers could follow changes in performance.","Power BI   /   SQL   /   DAX"],["Reporting automation","Mphasis","40%","less manual effort","I built pipelines to clean and transform over 1.5 million records, investigated discrepancies and automated recurring reports with Python and Power BI.","Python   /   Snowflake   /   Databricks"],["Operational analytics","Tata Consultancy Services","1M+","records queried","I optimized SQL queries, built 10 Tableau dashboards and produced more than 25 monthly reports to help operations teams spot changes in performance.","Tableau   /   SQL   /   Excel"]],PL=[["Reporting & Data Analyst","Jan 2025 \u2013 Present","Mphasis \xB7 Ontario, Canada","I analyze over two million records, validate performance metrics and present trends to business leaders. My work spans AWS S3, Snowflake, Databricks and Power BI."],["Data Analyst","Aug 2020 \u2013 Jul 2023","Tata Consultancy Services \xB7 India","I cleaned over 800,000 records and worked with operations teams to translate their questions into dashboards and recurring reports."],["Research Analyst","Feb \u2013 Jul 2020","Tata Consultancy Services \xB7 India","I explored over 500,000 records in Python and Excel, checked data quality and documented how I calculated reporting metrics."]],_T=gE({name:"portfolio",initialState:{model:0,chapter:0,job:0,menu:!1,paused:!1},reducers:{changeModel(e,t){e.model=(e.model+t.payload+4)%4},chapter(e,t){e.chapter=t.payload},expand(e,t){e.job=e.job===t.payload?-1:t.payload},menu(e,t){e.menu=t.payload},pause(e){e.paused=!e.paused}}}),sy=pE({reducer:_T.reducer}),Ks=_T.actions;function BL(){let e=(0,nt.useRef)();return(0,nt.useEffect)(()=>pT(e.current,sy,t=>sy.dispatch(Ks.chapter(t))),[]),nt.default.createElement("div",{ref:e,className:"universe","aria-hidden":"true"})}function zL(){let e=Yo(n=>n.menu),t=Eh();return(0,nt.useEffect)(()=>{let n=i=>{i.key==="Escape"&&t(Ks.menu(!1))};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[]),nt.default.createElement("header",{onClick:n=>{n.target.closest("a")&&t(Ks.menu(!1))}},nt.default.createElement("a",{href:"#home","aria-label":"Neha Gondaliya home"},nt.default.createElement("img",{width:"58",src:"logo.svg",alt:"NG"})),nt.default.createElement("nav",{className:e?"open":""},["Home","Work","Experience","About"].map(n=>nt.default.createElement("a",{key:n,href:"#"+n.toLowerCase()},n))),nt.default.createElement("a",{className:"talk",href:"#contact"},"Let\u2019s talk ",nt.default.createElement("span",null,"\u2197")),nt.default.createElement("button",{className:"menu","aria-label":"Menu","aria-expanded":e,onClick:()=>t(Ks.menu(!e))},e?"\xD7":"\u2630"))}function FL(){let e=Yo(i=>i.model),t=Yo(i=>i.paused),n=Eh();return nt.default.createElement("div",{id:"home"},nt.default.createElement(zL,null),nt.default.createElement("div",{className:"intro"},nt.default.createElement("small",null,nt.default.createElement("i",null)," BI & Data Analyst"),nt.default.createElement("h1",null,"Neha",nt.default.createElement("br",null),nt.default.createElement("em",null,"Gondaliya")),nt.default.createElement("p",null,"I turn complex data into dashboards and automated reports that help teams make better decisions."),nt.default.createElement("div",{className:"actions"},nt.default.createElement("a",{className:"primary",href:"#work"},"Explore work ",nt.default.createElement("span",null,"\u2198")),nt.default.createElement("a",{href:"resume.pdf",download:"Neha Gondaliya Resume.pdf"},nt.default.createElement("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7"},nt.default.createElement("path",{d:"M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"})),"R\xE9sum\xE9"))),nt.default.createElement("div",{className:"bottom"},nt.default.createElement("a",{href:"#work",className:"scroll"},nt.default.createElement("b",null,"\u2193")," Scroll to explore"),nt.default.createElement("div",{className:"controls"},nt.default.createElement("button",{className:"pause","aria-label":t?"Resume animation":"Pause animation",onClick:()=>n(Ks.pause())},t?"\u25B6":"\u2161"),nt.default.createElement("label",{"aria-live":"polite"},"0",e+1," \xA0 / \xA0 ",["Data orbit","Signal wave","Double helix","Data sphere"][e]),nt.default.createElement("button",{"aria-label":"Previous sculpture",onClick:()=>n(Ks.changeModel(-1))},"\u2190"),nt.default.createElement("button",{"aria-label":"Next sculpture",onClick:()=>n(Ks.changeModel(1))},"\u2192"))))}function VL(){let e=Yo(o=>o.chapter),[t,n,i,r,s,a]=mT[e];return nt.default.createElement("section",{id:"work"},nt.default.createElement("div",{className:"pin"},nt.default.createElement("div",{className:"story"},nt.default.createElement("small",null,"Selected work \xA0 / \xA0 0",e+1," \u2014 03"),nt.default.createElement("article",{key:e,"aria-live":"polite"},nt.default.createElement("h2",null,t),nt.default.createElement("b",null,n),nt.default.createElement("p",null,s),nt.default.createElement("strong",null,i)," ",r,nt.default.createElement("div",{className:"tech"},a)),nt.default.createElement("div",{className:"steps"},mT.map(([o],l)=>nt.default.createElement("button",{key:o,"aria-label":o,"aria-pressed":l===e,onClick:()=>{let c=document.getElementById("work");window.scrollTo({top:c.offsetTop+(c.offsetHeight-innerHeight)*l/2})}}))))))}function HL(){let e=Yo(n=>n.job),t=Eh();return nt.default.createElement("section",{id:"experience"},nt.default.createElement("small",null,"Career path"),nt.default.createElement("h2",null,"Experience"),PL.map(([n,i,r,s],a)=>nt.default.createElement("div",{className:"job",key:n},nt.default.createElement("button",{"aria-expanded":a===e,onClick:()=>t(Ks.expand(a))},n,nt.default.createElement("time",null,i),nt.default.createElement("span",null,a===e?"\u2212":"+")),a===e&&nt.default.createElement("article",null,nt.default.createElement("b",null,r),nt.default.createElement("p",null,s)))))}function GL(){return nt.default.createElement("section",{id:"about"},nt.default.createElement(Ap,null),nt.default.createElement("div",null,nt.default.createElement("small",null,"About me \xB7 Oshawa, Ontario"),nt.default.createElement("h2",null,"From physics",nt.default.createElement("br",null),"to ",nt.default.createElement("em",null,"analytics")),nt.default.createElement("p",null,"I\u2019m Neha, a BI analyst with over four years of experience. When a number surprises me, I trace it back to its source. That habit started during my master\u2019s in physics at Veer Narmad South Gujarat University."),nt.default.createElement("p",null,"At Durham College, I earned postgraduate certificates in business data analytics and artificial intelligence. Today I use SQL, Python and Power BI to answer business questions.")))}function kL(){return nt.default.createElement(nt.default.Fragment,null,nt.default.createElement(BL,null),nt.default.createElement("main",null,nt.default.createElement(FL,null),nt.default.createElement(VL,null),nt.default.createElement("div",{className:"solid"},nt.default.createElement(HL,null),nt.default.createElement("div",{className:"band"},nt.default.createElement("div",null,"Power BI ",nt.default.createElement("em",null,"\u2726")," SQL ",nt.default.createElement("em",null,"\u2726")," Python ",nt.default.createElement("em",null,"\u2726")," Tableau ",nt.default.createElement("em",null,"\u2726")," Snowflake ",nt.default.createElement("em",null,"\u2726")," Databricks ",nt.default.createElement("em",null,"\u2726")," Power BI ",nt.default.createElement("em",null,"\u2726")," SQL")),nt.default.createElement(GL,null))),nt.default.createElement("footer",{id:"contact"},nt.default.createElement("small",null,"Contact"),nt.default.createElement("h2",null,"Let\u2019s ",nt.default.createElement("em",null,"talk.")),nt.default.createElement("a",{href:"mailto:nehagondaliya125@gmail.com"},"nehagondaliya125@gmail.com \u2197"),nt.default.createElement("div",null,nt.default.createElement("a",{href:"https://www.linkedin.com/in/neha-gondaliya-3165a128b/"},"LinkedIn \u2197"),nt.default.createElement("a",{href:"#home"},"Back to top \u2191"))))}(0,gT.createRoot)(document.getElementById("root")).render(nt.default.createElement(ME,{store:sy},nt.default.createElement(kL,null)));})();
/*! Bundled license information:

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

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
