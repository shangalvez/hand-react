(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function M2(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Ih={exports:{}},Vl={},Nh={exports:{}},Mt={};var f1;function NS(){if(f1)return Mt;f1=1;var t=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function x(U){return U===null||typeof U!="object"?null:(U=_&&U[_]||U["@@iterator"],typeof U=="function"?U:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,A={};function y(U,ee,Be){this.props=U,this.context=ee,this.refs=A,this.updater=Be||S}y.prototype.isReactComponent={},y.prototype.setState=function(U,ee){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,ee,"setState")},y.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function v(){}v.prototype=y.prototype;function I(U,ee,Be){this.props=U,this.context=ee,this.refs=A,this.updater=Be||S}var D=I.prototype=new v;D.constructor=I,T(D,y.prototype),D.isPureReactComponent=!0;var b=Array.isArray,B=Object.prototype.hasOwnProperty,F={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function j(U,ee,Be){var ze,Ve={},Z=null,fe=null;if(ee!=null)for(ze in ee.ref!==void 0&&(fe=ee.ref),ee.key!==void 0&&(Z=""+ee.key),ee)B.call(ee,ze)&&!k.hasOwnProperty(ze)&&(Ve[ze]=ee[ze]);var Ee=arguments.length-2;if(Ee===1)Ve.children=Be;else if(1<Ee){for(var Pe=Array(Ee),Ne=0;Ne<Ee;Ne++)Pe[Ne]=arguments[Ne+2];Ve.children=Pe}if(U&&U.defaultProps)for(ze in Ee=U.defaultProps,Ee)Ve[ze]===void 0&&(Ve[ze]=Ee[ze]);return{$$typeof:t,type:U,key:Z,ref:fe,props:Ve,_owner:F.current}}function C(U,ee){return{$$typeof:t,type:U.type,key:ee,ref:U.ref,props:U.props,_owner:U._owner}}function R(U){return typeof U=="object"&&U!==null&&U.$$typeof===t}function V(U){var ee={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Be){return ee[Be]})}var Q=/\/+/g;function te(U,ee){return typeof U=="object"&&U!==null&&U.key!=null?V(""+U.key):ee.toString(36)}function he(U,ee,Be,ze,Ve){var Z=typeof U;(Z==="undefined"||Z==="boolean")&&(U=null);var fe=!1;if(U===null)fe=!0;else switch(Z){case"string":case"number":fe=!0;break;case"object":switch(U.$$typeof){case t:case e:fe=!0}}if(fe)return fe=U,Ve=Ve(fe),U=ze===""?"."+te(fe,0):ze,b(Ve)?(Be="",U!=null&&(Be=U.replace(Q,"$&/")+"/"),he(Ve,ee,Be,"",function(Ne){return Ne})):Ve!=null&&(R(Ve)&&(Ve=C(Ve,Be+(!Ve.key||fe&&fe.key===Ve.key?"":(""+Ve.key).replace(Q,"$&/")+"/")+U)),ee.push(Ve)),1;if(fe=0,ze=ze===""?".":ze+":",b(U))for(var Ee=0;Ee<U.length;Ee++){Z=U[Ee];var Pe=ze+te(Z,Ee);fe+=he(Z,ee,Be,Pe,Ve)}else if(Pe=x(U),typeof Pe=="function")for(U=Pe.call(U),Ee=0;!(Z=U.next()).done;)Z=Z.value,Pe=ze+te(Z,Ee++),fe+=he(Z,ee,Be,Pe,Ve);else if(Z==="object")throw ee=String(U),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return fe}function le(U,ee,Be){if(U==null)return U;var ze=[],Ve=0;return he(U,ze,"","",function(Z){return ee.call(Be,Z,Ve++)}),ze}function de(U){if(U._status===-1){var ee=U._result;ee=ee(),ee.then(function(Be){(U._status===0||U._status===-1)&&(U._status=1,U._result=Be)},function(Be){(U._status===0||U._status===-1)&&(U._status=2,U._result=Be)}),U._status===-1&&(U._status=0,U._result=ee)}if(U._status===1)return U._result.default;throw U._result}var ce={current:null},H={transition:null},ue={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:H,ReactCurrentOwner:F};function se(){throw Error("act(...) is not supported in production builds of React.")}return Mt.Children={map:le,forEach:function(U,ee,Be){le(U,function(){ee.apply(this,arguments)},Be)},count:function(U){var ee=0;return le(U,function(){ee++}),ee},toArray:function(U){return le(U,function(ee){return ee})||[]},only:function(U){if(!R(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},Mt.Component=y,Mt.Fragment=n,Mt.Profiler=o,Mt.PureComponent=I,Mt.StrictMode=r,Mt.Suspense=h,Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,Mt.act=se,Mt.cloneElement=function(U,ee,Be){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var ze=T({},U.props),Ve=U.key,Z=U.ref,fe=U._owner;if(ee!=null){if(ee.ref!==void 0&&(Z=ee.ref,fe=F.current),ee.key!==void 0&&(Ve=""+ee.key),U.type&&U.type.defaultProps)var Ee=U.type.defaultProps;for(Pe in ee)B.call(ee,Pe)&&!k.hasOwnProperty(Pe)&&(ze[Pe]=ee[Pe]===void 0&&Ee!==void 0?Ee[Pe]:ee[Pe])}var Pe=arguments.length-2;if(Pe===1)ze.children=Be;else if(1<Pe){Ee=Array(Pe);for(var Ne=0;Ne<Pe;Ne++)Ee[Ne]=arguments[Ne+2];ze.children=Ee}return{$$typeof:t,type:U.type,key:Ve,ref:Z,props:ze,_owner:fe}},Mt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:a,_context:U},U.Consumer=U},Mt.createElement=j,Mt.createFactory=function(U){var ee=j.bind(null,U);return ee.type=U,ee},Mt.createRef=function(){return{current:null}},Mt.forwardRef=function(U){return{$$typeof:f,render:U}},Mt.isValidElement=R,Mt.lazy=function(U){return{$$typeof:g,_payload:{_status:-1,_result:U},_init:de}},Mt.memo=function(U,ee){return{$$typeof:p,type:U,compare:ee===void 0?null:ee}},Mt.startTransition=function(U){var ee=H.transition;H.transition={};try{U()}finally{H.transition=ee}},Mt.unstable_act=se,Mt.useCallback=function(U,ee){return ce.current.useCallback(U,ee)},Mt.useContext=function(U){return ce.current.useContext(U)},Mt.useDebugValue=function(){},Mt.useDeferredValue=function(U){return ce.current.useDeferredValue(U)},Mt.useEffect=function(U,ee){return ce.current.useEffect(U,ee)},Mt.useId=function(){return ce.current.useId()},Mt.useImperativeHandle=function(U,ee,Be){return ce.current.useImperativeHandle(U,ee,Be)},Mt.useInsertionEffect=function(U,ee){return ce.current.useInsertionEffect(U,ee)},Mt.useLayoutEffect=function(U,ee){return ce.current.useLayoutEffect(U,ee)},Mt.useMemo=function(U,ee){return ce.current.useMemo(U,ee)},Mt.useReducer=function(U,ee,Be){return ce.current.useReducer(U,ee,Be)},Mt.useRef=function(U){return ce.current.useRef(U)},Mt.useState=function(U){return ce.current.useState(U)},Mt.useSyncExternalStore=function(U,ee,Be){return ce.current.useSyncExternalStore(U,ee,Be)},Mt.useTransition=function(){return ce.current.useTransition()},Mt.version="18.3.1",Mt}var d1;function Um(){return d1||(d1=1,Nh.exports=NS()),Nh.exports}var h1;function US(){if(h1)return Vl;h1=1;var t=Um(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,p){var g,_={},x=null,S=null;p!==void 0&&(x=""+p),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(g in h)r.call(h,g)&&!a.hasOwnProperty(g)&&(_[g]=h[g]);if(f&&f.defaultProps)for(g in h=f.defaultProps,h)_[g]===void 0&&(_[g]=h[g]);return{$$typeof:e,type:f,key:x,ref:S,props:_,_owner:o.current}}return Vl.Fragment=n,Vl.jsx=u,Vl.jsxs=u,Vl}var p1;function FS(){return p1||(p1=1,Ih.exports=US()),Ih.exports}var Ue=FS(),_t=Um();const OS=M2(_t);var Dc={},Uh={exports:{}},pi={},Fh={exports:{}},Oh={};var m1;function kS(){return m1||(m1=1,(function(t){function e(H,ue){var se=H.length;H.push(ue);e:for(;0<se;){var U=se-1>>>1,ee=H[U];if(0<o(ee,ue))H[U]=ue,H[se]=ee,se=U;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var ue=H[0],se=H.pop();if(se!==ue){H[0]=se;e:for(var U=0,ee=H.length,Be=ee>>>1;U<Be;){var ze=2*(U+1)-1,Ve=H[ze],Z=ze+1,fe=H[Z];if(0>o(Ve,se))Z<ee&&0>o(fe,Ve)?(H[U]=fe,H[Z]=se,U=Z):(H[U]=Ve,H[ze]=se,U=ze);else if(Z<ee&&0>o(fe,se))H[U]=fe,H[Z]=se,U=Z;else break e}}return ue}function o(H,ue){var se=H.sortIndex-ue.sortIndex;return se!==0?se:H.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;t.unstable_now=function(){return a.now()}}else{var u=Date,f=u.now();t.unstable_now=function(){return u.now()-f}}var h=[],p=[],g=1,_=null,x=3,S=!1,T=!1,A=!1,y=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(H){for(var ue=n(p);ue!==null;){if(ue.callback===null)r(p);else if(ue.startTime<=H)r(p),ue.sortIndex=ue.expirationTime,e(h,ue);else break;ue=n(p)}}function b(H){if(A=!1,D(H),!T)if(n(h)!==null)T=!0,de(B);else{var ue=n(p);ue!==null&&ce(b,ue.startTime-H)}}function B(H,ue){T=!1,A&&(A=!1,v(j),j=-1),S=!0;var se=x;try{for(D(ue),_=n(h);_!==null&&(!(_.expirationTime>ue)||H&&!V());){var U=_.callback;if(typeof U=="function"){_.callback=null,x=_.priorityLevel;var ee=U(_.expirationTime<=ue);ue=t.unstable_now(),typeof ee=="function"?_.callback=ee:_===n(h)&&r(h),D(ue)}else r(h);_=n(h)}if(_!==null)var Be=!0;else{var ze=n(p);ze!==null&&ce(b,ze.startTime-ue),Be=!1}return Be}finally{_=null,x=se,S=!1}}var F=!1,k=null,j=-1,C=5,R=-1;function V(){return!(t.unstable_now()-R<C)}function Q(){if(k!==null){var H=t.unstable_now();R=H;var ue=!0;try{ue=k(!0,H)}finally{ue?te():(F=!1,k=null)}}else F=!1}var te;if(typeof I=="function")te=function(){I(Q)};else if(typeof MessageChannel<"u"){var he=new MessageChannel,le=he.port2;he.port1.onmessage=Q,te=function(){le.postMessage(null)}}else te=function(){y(Q,0)};function de(H){k=H,F||(F=!0,te())}function ce(H,ue){j=y(function(){H(t.unstable_now())},ue)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){T||S||(T=!0,de(B))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return x},t.unstable_getFirstCallbackNode=function(){return n(h)},t.unstable_next=function(H){switch(x){case 1:case 2:case 3:var ue=3;break;default:ue=x}var se=x;x=ue;try{return H()}finally{x=se}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,ue){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var se=x;x=H;try{return ue()}finally{x=se}},t.unstable_scheduleCallback=function(H,ue,se){var U=t.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?U+se:U):se=U,H){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=se+ee,H={id:g++,callback:ue,priorityLevel:H,startTime:se,expirationTime:ee,sortIndex:-1},se>U?(H.sortIndex=se,e(p,H),n(h)===null&&H===n(p)&&(A?(v(j),j=-1):A=!0,ce(b,se-U))):(H.sortIndex=ee,e(h,H),T||S||(T=!0,de(B))),H},t.unstable_shouldYield=V,t.unstable_wrapCallback=function(H){var ue=x;return function(){var se=x;x=ue;try{return H.apply(this,arguments)}finally{x=se}}}})(Oh)),Oh}var g1;function BS(){return g1||(g1=1,Fh.exports=kS()),Fh.exports}var _1;function zS(){if(_1)return pi;_1=1;var t=Um(),e=BS();function n(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function a(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function x(i){return h.call(_,i)?!0:h.call(g,i)?!1:p.test(i)?_[i]=!0:(g[i]=!0,!1)}function S(i,s,l,c){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return c?!1:l!==null?!l.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function T(i,s,l,c){if(s===null||typeof s>"u"||S(i,s,l,c))return!0;if(c)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function A(i,s,l,c,d,m,E){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=l,this.propertyName=i,this.type=s,this.sanitizeURL=m,this.removeEmptyString=E}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){y[i]=new A(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];y[s]=new A(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){y[i]=new A(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){y[i]=new A(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){y[i]=new A(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){y[i]=new A(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){y[i]=new A(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){y[i]=new A(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){y[i]=new A(i,5,!1,i.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function I(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(v,I);y[s]=new A(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(v,I);y[s]=new A(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(v,I);y[s]=new A(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){y[i]=new A(i,1,!1,i.toLowerCase(),null,!1,!1)}),y.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){y[i]=new A(i,1,!1,i.toLowerCase(),null,!0,!0)});function D(i,s,l,c){var d=y.hasOwnProperty(s)?y[s]:null;(d!==null?d.type!==0:c||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(T(s,l,d,c)&&(l=null),c||d===null?x(s)&&(l===null?i.removeAttribute(s):i.setAttribute(s,""+l)):d.mustUseProperty?i[d.propertyName]=l===null?d.type===3?!1:"":l:(s=d.attributeName,c=d.attributeNamespace,l===null?i.removeAttribute(s):(d=d.type,l=d===3||d===4&&l===!0?"":""+l,c?i.setAttributeNS(c,s,l):i.setAttribute(s,l))))}var b=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),F=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),V=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),te=Symbol.for("react.suspense"),he=Symbol.for("react.suspense_list"),le=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),H=Symbol.iterator;function ue(i){return i===null||typeof i!="object"?null:(i=H&&i[H]||i["@@iterator"],typeof i=="function"?i:null)}var se=Object.assign,U;function ee(i){if(U===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);U=s&&s[1]||""}return`
`+U+i}var Be=!1;function ze(i,s){if(!i||Be)return"";Be=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(J){var c=J}Reflect.construct(i,[],s)}else{try{s.call()}catch(J){c=J}i.call(s.prototype)}else{try{throw Error()}catch(J){c=J}i()}}catch(J){if(J&&c&&typeof J.stack=="string"){for(var d=J.stack.split(`
`),m=c.stack.split(`
`),E=d.length-1,L=m.length-1;1<=E&&0<=L&&d[E]!==m[L];)L--;for(;1<=E&&0<=L;E--,L--)if(d[E]!==m[L]){if(E!==1||L!==1)do if(E--,L--,0>L||d[E]!==m[L]){var O=`
`+d[E].replace(" at new "," at ");return i.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",i.displayName)),O}while(1<=E&&0<=L);break}}}finally{Be=!1,Error.prepareStackTrace=l}return(i=i?i.displayName||i.name:"")?ee(i):""}function Ve(i){switch(i.tag){case 5:return ee(i.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return i=ze(i.type,!1),i;case 11:return i=ze(i.type.render,!1),i;case 1:return i=ze(i.type,!0),i;default:return""}}function Z(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case k:return"Fragment";case F:return"Portal";case C:return"Profiler";case j:return"StrictMode";case te:return"Suspense";case he:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case V:return(i.displayName||"Context")+".Consumer";case R:return(i._context.displayName||"Context")+".Provider";case Q:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case le:return s=i.displayName||null,s!==null?s:Z(i.type)||"Memo";case de:s=i._payload,i=i._init;try{return Z(i(s))}catch{}}return null}function fe(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Z(s);case 8:return s===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ee(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Pe(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Ne(i){var s=Pe(i)?"checked":"value",l=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),c=""+i[s];if(!i.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var d=l.get,m=l.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return d.call(this)},set:function(E){c=""+E,m.call(this,E)}}),Object.defineProperty(i,s,{enumerable:l.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function vt(i){i._valueTracker||(i._valueTracker=Ne(i))}function un(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var l=s.getValue(),c="";return i&&(c=Pe(i)?i.checked?"true":"false":i.value),i=c,i!==l?(s.setValue(i),!0):!1}function N(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function It(i,s){var l=s.checked;return se({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??i._wrapperState.initialChecked})}function ht(i,s){var l=s.defaultValue==null?"":s.defaultValue,c=s.checked!=null?s.checked:s.defaultChecked;l=Ee(s.value!=null?s.value:l),i._wrapperState={initialChecked:c,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function at(i,s){s=s.checked,s!=null&&D(i,"checked",s,!1)}function Ge(i,s){at(i,s);var l=Ee(s.value),c=s.type;if(l!=null)c==="number"?(l===0&&i.value===""||i.value!=l)&&(i.value=""+l):i.value!==""+l&&(i.value=""+l);else if(c==="submit"||c==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?Re(i,s.type,l):s.hasOwnProperty("defaultValue")&&Re(i,s.type,Ee(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function Ie(i,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var c=s.type;if(!(c!=="submit"&&c!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,l||s===i.value||(i.value=s),i.defaultValue=s}l=i.name,l!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,l!==""&&(i.name=l)}function Re(i,s,l){(s!=="number"||N(i.ownerDocument)!==i)&&(l==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+l&&(i.defaultValue=""+l))}var it=Array.isArray;function yt(i,s,l,c){if(i=i.options,s){s={};for(var d=0;d<l.length;d++)s["$"+l[d]]=!0;for(l=0;l<i.length;l++)d=s.hasOwnProperty("$"+i[l].value),i[l].selected!==d&&(i[l].selected=d),d&&c&&(i[l].defaultSelected=!0)}else{for(l=""+Ee(l),s=null,d=0;d<i.length;d++){if(i[d].value===l){i[d].selected=!0,c&&(i[d].defaultSelected=!0);return}s!==null||i[d].disabled||(s=i[d])}s!==null&&(s.selected=!0)}}function Rt(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(n(91));return se({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function P(i,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(n(92));if(it(l)){if(1<l.length)throw Error(n(93));l=l[0]}s=l}s==null&&(s=""),l=s}i._wrapperState={initialValue:Ee(l)}}function M(i,s){var l=Ee(s.value),c=Ee(s.defaultValue);l!=null&&(l=""+l,l!==i.value&&(i.value=l),s.defaultValue==null&&i.defaultValue!==l&&(i.defaultValue=l)),c!=null&&(i.defaultValue=""+c)}function q(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function ae(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function re(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?ae(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var oe,$e=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,c,d){MSApp.execUnsafeLocalFunction(function(){return i(s,l,c,d)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(oe=oe||document.createElement("div"),oe.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=oe.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function ye(i,s){if(s){var l=i.firstChild;if(l&&l===i.lastChild&&l.nodeType===3){l.nodeValue=s;return}}i.textContent=s}var ke={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},We=["Webkit","ms","Moz","O"];Object.keys(ke).forEach(function(i){We.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),ke[s]=ke[i]})});function xe(i,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||ke.hasOwnProperty(i)&&ke[i]?(""+s).trim():s+"px"}function Ae(i,s){i=i.style;for(var l in s)if(s.hasOwnProperty(l)){var c=l.indexOf("--")===0,d=xe(l,s[l],c);l==="float"&&(l="cssFloat"),c?i.setProperty(l,d):i[l]=d}}var st=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Xe(i,s){if(s){if(st[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(n(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(n(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(n(61))}if(s.style!=null&&typeof s.style!="object")throw Error(n(62))}}function be(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pt=null;function z(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var ve=null,we=null,Ce=null;function ge(i){if(i=Rl(i)){if(typeof ve!="function")throw Error(n(280));var s=i.stateNode;s&&(s=Yu(s),ve(i.stateNode,i.type,s))}}function pe(i){we?Ce?Ce.push(i):Ce=[i]:we=i}function Ke(){if(we){var i=we,s=Ce;if(Ce=we=null,ge(i),s)for(i=0;i<s.length;i++)ge(s[i])}}function xt(i,s){return i(s)}function zt(){}var Ct=!1;function ki(i,s,l){if(Ct)return i(s,l);Ct=!0;try{return xt(i,s,l)}finally{Ct=!1,(we!==null||Ce!==null)&&(zt(),Ke())}}function Vn(i,s){var l=i.stateNode;if(l===null)return null;var c=Yu(l);if(c===null)return null;l=c[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(l&&typeof l!="function")throw Error(n(231,s,typeof l));return l}var zo=!1;if(f)try{var yi={};Object.defineProperty(yi,"passive",{get:function(){zo=!0}}),window.addEventListener("test",yi,yi),window.removeEventListener("test",yi,yi)}catch{zo=!1}function cl(i,s,l,c,d,m,E,L,O){var J=Array.prototype.slice.call(arguments,3);try{s.apply(l,J)}catch(_e){this.onError(_e)}}var fs=!1,$s=null,Or=!1,Ho=null,Vo={onError:function(i){fs=!0,$s=i}};function Au(i,s,l,c,d,m,E,L,O){fs=!1,$s=null,cl.apply(Vo,arguments)}function Ru(i,s,l,c,d,m,E,L,O){if(Au.apply(this,arguments),fs){if(fs){var J=$s;fs=!1,$s=null}else throw Error(n(198));Or||(Or=!0,Ho=J)}}function kr(i){var s=i,l=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(l=s.return),i=s.return;while(i)}return s.tag===3?l:null}function Cu(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function bu(i){if(kr(i)!==i)throw Error(n(188))}function nd(i){var s=i.alternate;if(!s){if(s=kr(i),s===null)throw Error(n(188));return s!==i?null:i}for(var l=i,c=s;;){var d=l.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){l=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===l)return bu(d),i;if(m===c)return bu(d),s;m=m.sibling}throw Error(n(188))}if(l.return!==c.return)l=d,c=m;else{for(var E=!1,L=d.child;L;){if(L===l){E=!0,l=d,c=m;break}if(L===c){E=!0,c=d,l=m;break}L=L.sibling}if(!E){for(L=m.child;L;){if(L===l){E=!0,l=m,c=d;break}if(L===c){E=!0,c=m,l=d;break}L=L.sibling}if(!E)throw Error(n(189))}}if(l.alternate!==c)throw Error(n(190))}if(l.tag!==3)throw Error(n(188));return l.stateNode.current===l?i:s}function Pu(i){return i=nd(i),i!==null?Lu(i):null}function Lu(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=Lu(i);if(s!==null)return s;i=i.sibling}return null}var w=e.unstable_scheduleCallback,X=e.unstable_cancelCallback,ne=e.unstable_shouldYield,ie=e.unstable_requestPaint,W=e.unstable_now,Me=e.unstable_getCurrentPriorityLevel,Le=e.unstable_ImmediatePriority,je=e.unstable_UserBlockingPriority,Fe=e.unstable_NormalPriority,ct=e.unstable_LowPriority,dt=e.unstable_IdlePriority,Je=null,mt=null;function Bt(i){if(mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Je,i,void 0,(i.current.flags&128)===128)}catch{}}var bt=Math.clz32?Math.clz32:ot,jt=Math.log,Ht=Math.LN2;function ot(i){return i>>>=0,i===0?32:31-(jt(i)/Ht|0)|0}var Vt=64,Tt=4194304;function Mn(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function er(i,s){var l=i.pendingLanes;if(l===0)return 0;var c=0,d=i.suspendedLanes,m=i.pingedLanes,E=l&268435455;if(E!==0){var L=E&~d;L!==0?c=Mn(L):(m&=E,m!==0&&(c=Mn(m)))}else E=l&~d,E!==0?c=Mn(E):m!==0&&(c=Mn(m));if(c===0)return 0;if(s!==0&&s!==c&&(s&d)===0&&(d=c&-c,m=s&-s,d>=m||d===16&&(m&4194240)!==0))return s;if((c&4)!==0&&(c|=l&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=c;0<s;)l=31-bt(s),d=1<<l,c|=i[l],s&=~d;return c}function ni(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zs(i,s){for(var l=i.suspendedLanes,c=i.pingedLanes,d=i.expirationTimes,m=i.pendingLanes;0<m;){var E=31-bt(m),L=1<<E,O=d[E];O===-1?((L&l)===0||(L&c)!==0)&&(d[E]=ni(L,s)):O<=s&&(i.expiredLanes|=L),m&=~L}}function Yt(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function ii(){var i=Vt;return Vt<<=1,(Vt&4194240)===0&&(Vt=64),i}function Gn(i){for(var s=[],l=0;31>l;l++)s.push(i);return s}function hn(i,s,l){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-bt(s),i[s]=l}function Wn(i,s){var l=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var c=i.eventTimes;for(i=i.expirationTimes;0<l;){var d=31-bt(l),m=1<<d;s[d]=0,c[d]=-1,i[d]=-1,l&=~m}}function Qs(i,s){var l=i.entangledLanes|=s;for(i=i.entanglements;l;){var c=31-bt(l),d=1<<c;d&s|i[c]&s&&(i[c]|=s),l&=~d}}var wt=0;function Gg(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var Wg,id,Xg,jg,Yg,rd=!1,Du=[],ds=null,hs=null,ps=null,fl=new Map,dl=new Map,ms=[],n3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qg(i,s){switch(i){case"focusin":case"focusout":ds=null;break;case"dragenter":case"dragleave":hs=null;break;case"mouseover":case"mouseout":ps=null;break;case"pointerover":case"pointerout":fl.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(s.pointerId)}}function hl(i,s,l,c,d,m){return i===null||i.nativeEvent!==m?(i={blockedOn:s,domEventName:l,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},s!==null&&(s=Rl(s),s!==null&&id(s)),i):(i.eventSystemFlags|=c,s=i.targetContainers,d!==null&&s.indexOf(d)===-1&&s.push(d),i)}function i3(i,s,l,c,d){switch(s){case"focusin":return ds=hl(ds,i,s,l,c,d),!0;case"dragenter":return hs=hl(hs,i,s,l,c,d),!0;case"mouseover":return ps=hl(ps,i,s,l,c,d),!0;case"pointerover":var m=d.pointerId;return fl.set(m,hl(fl.get(m)||null,i,s,l,c,d)),!0;case"gotpointercapture":return m=d.pointerId,dl.set(m,hl(dl.get(m)||null,i,s,l,c,d)),!0}return!1}function Kg(i){var s=Js(i.target);if(s!==null){var l=kr(s);if(l!==null){if(s=l.tag,s===13){if(s=Cu(l),s!==null){i.blockedOn=s,Yg(i.priority,function(){Xg(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){i.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}i.blockedOn=null}function Iu(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var l=od(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(l===null){l=i.nativeEvent;var c=new l.constructor(l.type,l);pt=c,l.target.dispatchEvent(c),pt=null}else return s=Rl(l),s!==null&&id(s),i.blockedOn=l,!1;s.shift()}return!0}function $g(i,s,l){Iu(i)&&l.delete(s)}function r3(){rd=!1,ds!==null&&Iu(ds)&&(ds=null),hs!==null&&Iu(hs)&&(hs=null),ps!==null&&Iu(ps)&&(ps=null),fl.forEach($g),dl.forEach($g)}function pl(i,s){i.blockedOn===s&&(i.blockedOn=null,rd||(rd=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,r3)))}function ml(i){function s(d){return pl(d,i)}if(0<Du.length){pl(Du[0],i);for(var l=1;l<Du.length;l++){var c=Du[l];c.blockedOn===i&&(c.blockedOn=null)}}for(ds!==null&&pl(ds,i),hs!==null&&pl(hs,i),ps!==null&&pl(ps,i),fl.forEach(s),dl.forEach(s),l=0;l<ms.length;l++)c=ms[l],c.blockedOn===i&&(c.blockedOn=null);for(;0<ms.length&&(l=ms[0],l.blockedOn===null);)Kg(l),l.blockedOn===null&&ms.shift()}var Go=b.ReactCurrentBatchConfig,Nu=!0;function s3(i,s,l,c){var d=wt,m=Go.transition;Go.transition=null;try{wt=1,sd(i,s,l,c)}finally{wt=d,Go.transition=m}}function o3(i,s,l,c){var d=wt,m=Go.transition;Go.transition=null;try{wt=4,sd(i,s,l,c)}finally{wt=d,Go.transition=m}}function sd(i,s,l,c){if(Nu){var d=od(i,s,l,c);if(d===null)Md(i,s,c,Uu,l),qg(i,c);else if(i3(d,i,s,l,c))c.stopPropagation();else if(qg(i,c),s&4&&-1<n3.indexOf(i)){for(;d!==null;){var m=Rl(d);if(m!==null&&Wg(m),m=od(i,s,l,c),m===null&&Md(i,s,c,Uu,l),m===d)break;d=m}d!==null&&c.stopPropagation()}else Md(i,s,c,null,l)}}var Uu=null;function od(i,s,l,c){if(Uu=null,i=z(c),i=Js(i),i!==null)if(s=kr(i),s===null)i=null;else if(l=s.tag,l===13){if(i=Cu(s),i!==null)return i;i=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return Uu=i,null}function Zg(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Me()){case Le:return 1;case je:return 4;case Fe:case ct:return 16;case dt:return 536870912;default:return 16}default:return 16}}var gs=null,ad=null,Fu=null;function Qg(){if(Fu)return Fu;var i,s=ad,l=s.length,c,d="value"in gs?gs.value:gs.textContent,m=d.length;for(i=0;i<l&&s[i]===d[i];i++);var E=l-i;for(c=1;c<=E&&s[l-c]===d[m-c];c++);return Fu=d.slice(i,1<c?1-c:void 0)}function Ou(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function ku(){return!0}function Jg(){return!1}function Si(i){function s(l,c,d,m,E){this._reactName=l,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var L in i)i.hasOwnProperty(L)&&(l=i[L],this[L]=l?l(m):m[L]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?ku:Jg,this.isPropagationStopped=Jg,this}return se(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=ku)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=ku)},persist:function(){},isPersistent:ku}),s}var Wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ld=Si(Wo),gl=se({},Wo,{view:0,detail:0}),a3=Si(gl),ud,cd,_l,Bu=se({},gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dd,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==_l&&(_l&&i.type==="mousemove"?(ud=i.screenX-_l.screenX,cd=i.screenY-_l.screenY):cd=ud=0,_l=i),ud)},movementY:function(i){return"movementY"in i?i.movementY:cd}}),e0=Si(Bu),l3=se({},Bu,{dataTransfer:0}),u3=Si(l3),c3=se({},gl,{relatedTarget:0}),fd=Si(c3),f3=se({},Wo,{animationName:0,elapsedTime:0,pseudoElement:0}),d3=Si(f3),h3=se({},Wo,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),p3=Si(h3),m3=se({},Wo,{data:0}),t0=Si(m3),g3={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_3={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},v3={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function x3(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=v3[i])?!!s[i]:!1}function dd(){return x3}var y3=se({},gl,{key:function(i){if(i.key){var s=g3[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=Ou(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?_3[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dd,charCode:function(i){return i.type==="keypress"?Ou(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Ou(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),S3=Si(y3),E3=se({},Bu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),n0=Si(E3),M3=se({},gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dd}),T3=Si(M3),w3=se({},Wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),A3=Si(w3),R3=se({},Bu,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),C3=Si(R3),b3=[9,13,27,32],hd=f&&"CompositionEvent"in window,vl=null;f&&"documentMode"in document&&(vl=document.documentMode);var P3=f&&"TextEvent"in window&&!vl,i0=f&&(!hd||vl&&8<vl&&11>=vl),r0=" ",s0=!1;function o0(i,s){switch(i){case"keyup":return b3.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function a0(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Xo=!1;function L3(i,s){switch(i){case"compositionend":return a0(s);case"keypress":return s.which!==32?null:(s0=!0,r0);case"textInput":return i=s.data,i===r0&&s0?null:i;default:return null}}function D3(i,s){if(Xo)return i==="compositionend"||!hd&&o0(i,s)?(i=Qg(),Fu=ad=gs=null,Xo=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return i0&&s.locale!=="ko"?null:s.data;default:return null}}var I3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function l0(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!I3[i.type]:s==="textarea"}function u0(i,s,l,c){pe(c),s=Wu(s,"onChange"),0<s.length&&(l=new ld("onChange","change",null,l,c),i.push({event:l,listeners:s}))}var xl=null,yl=null;function N3(i){R0(i,0)}function zu(i){var s=$o(i);if(un(s))return i}function U3(i,s){if(i==="change")return s}var c0=!1;if(f){var pd;if(f){var md="oninput"in document;if(!md){var f0=document.createElement("div");f0.setAttribute("oninput","return;"),md=typeof f0.oninput=="function"}pd=md}else pd=!1;c0=pd&&(!document.documentMode||9<document.documentMode)}function d0(){xl&&(xl.detachEvent("onpropertychange",h0),yl=xl=null)}function h0(i){if(i.propertyName==="value"&&zu(yl)){var s=[];u0(s,yl,i,z(i)),ki(N3,s)}}function F3(i,s,l){i==="focusin"?(d0(),xl=s,yl=l,xl.attachEvent("onpropertychange",h0)):i==="focusout"&&d0()}function O3(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return zu(yl)}function k3(i,s){if(i==="click")return zu(s)}function B3(i,s){if(i==="input"||i==="change")return zu(s)}function z3(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var tr=typeof Object.is=="function"?Object.is:z3;function Sl(i,s){if(tr(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var l=Object.keys(i),c=Object.keys(s);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var d=l[c];if(!h.call(s,d)||!tr(i[d],s[d]))return!1}return!0}function p0(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function m0(i,s){var l=p0(i);i=0;for(var c;l;){if(l.nodeType===3){if(c=i+l.textContent.length,i<=s&&c>=s)return{node:l,offset:s-i};i=c}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=p0(l)}}function g0(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?g0(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function _0(){for(var i=window,s=N();s instanceof i.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)i=s.contentWindow;else break;s=N(i.document)}return s}function gd(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function H3(i){var s=_0(),l=i.focusedElem,c=i.selectionRange;if(s!==l&&l&&l.ownerDocument&&g0(l.ownerDocument.documentElement,l)){if(c!==null&&gd(l)){if(s=c.start,i=c.end,i===void 0&&(i=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(i,l.value.length);else if(i=(s=l.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var d=l.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!i.extend&&m>c&&(d=c,c=m,m=d),d=m0(l,m);var E=m0(l,c);d&&E&&(i.rangeCount!==1||i.anchorNode!==d.node||i.anchorOffset!==d.offset||i.focusNode!==E.node||i.focusOffset!==E.offset)&&(s=s.createRange(),s.setStart(d.node,d.offset),i.removeAllRanges(),m>c?(i.addRange(s),i.extend(E.node,E.offset)):(s.setEnd(E.node,E.offset),i.addRange(s)))}}for(s=[],i=l;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)i=s[l],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var V3=f&&"documentMode"in document&&11>=document.documentMode,jo=null,_d=null,El=null,vd=!1;function v0(i,s,l){var c=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;vd||jo==null||jo!==N(c)||(c=jo,"selectionStart"in c&&gd(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),El&&Sl(El,c)||(El=c,c=Wu(_d,"onSelect"),0<c.length&&(s=new ld("onSelect","select",null,s,l),i.push({event:s,listeners:c}),s.target=jo)))}function Hu(i,s){var l={};return l[i.toLowerCase()]=s.toLowerCase(),l["Webkit"+i]="webkit"+s,l["Moz"+i]="moz"+s,l}var Yo={animationend:Hu("Animation","AnimationEnd"),animationiteration:Hu("Animation","AnimationIteration"),animationstart:Hu("Animation","AnimationStart"),transitionend:Hu("Transition","TransitionEnd")},xd={},x0={};f&&(x0=document.createElement("div").style,"AnimationEvent"in window||(delete Yo.animationend.animation,delete Yo.animationiteration.animation,delete Yo.animationstart.animation),"TransitionEvent"in window||delete Yo.transitionend.transition);function Vu(i){if(xd[i])return xd[i];if(!Yo[i])return i;var s=Yo[i],l;for(l in s)if(s.hasOwnProperty(l)&&l in x0)return xd[i]=s[l];return i}var y0=Vu("animationend"),S0=Vu("animationiteration"),E0=Vu("animationstart"),M0=Vu("transitionend"),T0=new Map,w0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _s(i,s){T0.set(i,s),a(s,[i])}for(var yd=0;yd<w0.length;yd++){var Sd=w0[yd],G3=Sd.toLowerCase(),W3=Sd[0].toUpperCase()+Sd.slice(1);_s(G3,"on"+W3)}_s(y0,"onAnimationEnd"),_s(S0,"onAnimationIteration"),_s(E0,"onAnimationStart"),_s("dblclick","onDoubleClick"),_s("focusin","onFocus"),_s("focusout","onBlur"),_s(M0,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),X3=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ml));function A0(i,s,l){var c=i.type||"unknown-event";i.currentTarget=l,Ru(c,s,void 0,i),i.currentTarget=null}function R0(i,s){s=(s&4)!==0;for(var l=0;l<i.length;l++){var c=i[l],d=c.event;c=c.listeners;e:{var m=void 0;if(s)for(var E=c.length-1;0<=E;E--){var L=c[E],O=L.instance,J=L.currentTarget;if(L=L.listener,O!==m&&d.isPropagationStopped())break e;A0(d,L,J),m=O}else for(E=0;E<c.length;E++){if(L=c[E],O=L.instance,J=L.currentTarget,L=L.listener,O!==m&&d.isPropagationStopped())break e;A0(d,L,J),m=O}}}if(Or)throw i=Ho,Or=!1,Ho=null,i}function $t(i,s){var l=s[bd];l===void 0&&(l=s[bd]=new Set);var c=i+"__bubble";l.has(c)||(C0(s,i,2,!1),l.add(c))}function Ed(i,s,l){var c=0;s&&(c|=4),C0(l,i,c,s)}var Gu="_reactListening"+Math.random().toString(36).slice(2);function Tl(i){if(!i[Gu]){i[Gu]=!0,r.forEach(function(l){l!=="selectionchange"&&(X3.has(l)||Ed(l,!1,i),Ed(l,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[Gu]||(s[Gu]=!0,Ed("selectionchange",!1,s))}}function C0(i,s,l,c){switch(Zg(s)){case 1:var d=s3;break;case 4:d=o3;break;default:d=sd}l=d.bind(null,s,l,i),d=void 0,!zo||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(d=!0),c?d!==void 0?i.addEventListener(s,l,{capture:!0,passive:d}):i.addEventListener(s,l,!0):d!==void 0?i.addEventListener(s,l,{passive:d}):i.addEventListener(s,l,!1)}function Md(i,s,l,c,d){var m=c;if((s&1)===0&&(s&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var L=c.stateNode.containerInfo;if(L===d||L.nodeType===8&&L.parentNode===d)break;if(E===4)for(E=c.return;E!==null;){var O=E.tag;if((O===3||O===4)&&(O=E.stateNode.containerInfo,O===d||O.nodeType===8&&O.parentNode===d))return;E=E.return}for(;L!==null;){if(E=Js(L),E===null)return;if(O=E.tag,O===5||O===6){c=m=E;continue e}L=L.parentNode}}c=c.return}ki(function(){var J=m,_e=z(l),Se=[];e:{var me=T0.get(i);if(me!==void 0){var Oe=ld,Ye=i;switch(i){case"keypress":if(Ou(l)===0)break e;case"keydown":case"keyup":Oe=S3;break;case"focusin":Ye="focus",Oe=fd;break;case"focusout":Ye="blur",Oe=fd;break;case"beforeblur":case"afterblur":Oe=fd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=e0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=u3;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=T3;break;case y0:case S0:case E0:Oe=d3;break;case M0:Oe=A3;break;case"scroll":Oe=a3;break;case"wheel":Oe=C3;break;case"copy":case"cut":case"paste":Oe=p3;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=n0}var Ze=(s&4)!==0,pn=!Ze&&i==="scroll",Y=Ze?me!==null?me+"Capture":null:me;Ze=[];for(var G=J,$;G!==null;){$=G;var Te=$.stateNode;if($.tag===5&&Te!==null&&($=Te,Y!==null&&(Te=Vn(G,Y),Te!=null&&Ze.push(wl(G,Te,$)))),pn)break;G=G.return}0<Ze.length&&(me=new Oe(me,Ye,null,l,_e),Se.push({event:me,listeners:Ze}))}}if((s&7)===0){e:{if(me=i==="mouseover"||i==="pointerover",Oe=i==="mouseout"||i==="pointerout",me&&l!==pt&&(Ye=l.relatedTarget||l.fromElement)&&(Js(Ye)||Ye[Br]))break e;if((Oe||me)&&(me=_e.window===_e?_e:(me=_e.ownerDocument)?me.defaultView||me.parentWindow:window,Oe?(Ye=l.relatedTarget||l.toElement,Oe=J,Ye=Ye?Js(Ye):null,Ye!==null&&(pn=kr(Ye),Ye!==pn||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(Oe=null,Ye=J),Oe!==Ye)){if(Ze=e0,Te="onMouseLeave",Y="onMouseEnter",G="mouse",(i==="pointerout"||i==="pointerover")&&(Ze=n0,Te="onPointerLeave",Y="onPointerEnter",G="pointer"),pn=Oe==null?me:$o(Oe),$=Ye==null?me:$o(Ye),me=new Ze(Te,G+"leave",Oe,l,_e),me.target=pn,me.relatedTarget=$,Te=null,Js(_e)===J&&(Ze=new Ze(Y,G+"enter",Ye,l,_e),Ze.target=$,Ze.relatedTarget=pn,Te=Ze),pn=Te,Oe&&Ye)t:{for(Ze=Oe,Y=Ye,G=0,$=Ze;$;$=qo($))G++;for($=0,Te=Y;Te;Te=qo(Te))$++;for(;0<G-$;)Ze=qo(Ze),G--;for(;0<$-G;)Y=qo(Y),$--;for(;G--;){if(Ze===Y||Y!==null&&Ze===Y.alternate)break t;Ze=qo(Ze),Y=qo(Y)}Ze=null}else Ze=null;Oe!==null&&b0(Se,me,Oe,Ze,!1),Ye!==null&&pn!==null&&b0(Se,pn,Ye,Ze,!0)}}e:{if(me=J?$o(J):window,Oe=me.nodeName&&me.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&me.type==="file")var Qe=U3;else if(l0(me))if(c0)Qe=B3;else{Qe=O3;var lt=F3}else(Oe=me.nodeName)&&Oe.toLowerCase()==="input"&&(me.type==="checkbox"||me.type==="radio")&&(Qe=k3);if(Qe&&(Qe=Qe(i,J))){u0(Se,Qe,l,_e);break e}lt&&lt(i,me,J),i==="focusout"&&(lt=me._wrapperState)&&lt.controlled&&me.type==="number"&&Re(me,"number",me.value)}switch(lt=J?$o(J):window,i){case"focusin":(l0(lt)||lt.contentEditable==="true")&&(jo=lt,_d=J,El=null);break;case"focusout":El=_d=jo=null;break;case"mousedown":vd=!0;break;case"contextmenu":case"mouseup":case"dragend":vd=!1,v0(Se,l,_e);break;case"selectionchange":if(V3)break;case"keydown":case"keyup":v0(Se,l,_e)}var ut;if(hd)e:{switch(i){case"compositionstart":var gt="onCompositionStart";break e;case"compositionend":gt="onCompositionEnd";break e;case"compositionupdate":gt="onCompositionUpdate";break e}gt=void 0}else Xo?o0(i,l)&&(gt="onCompositionEnd"):i==="keydown"&&l.keyCode===229&&(gt="onCompositionStart");gt&&(i0&&l.locale!=="ko"&&(Xo||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Xo&&(ut=Qg()):(gs=_e,ad="value"in gs?gs.value:gs.textContent,Xo=!0)),lt=Wu(J,gt),0<lt.length&&(gt=new t0(gt,i,null,l,_e),Se.push({event:gt,listeners:lt}),ut?gt.data=ut:(ut=a0(l),ut!==null&&(gt.data=ut)))),(ut=P3?L3(i,l):D3(i,l))&&(J=Wu(J,"onBeforeInput"),0<J.length&&(_e=new t0("onBeforeInput","beforeinput",null,l,_e),Se.push({event:_e,listeners:J}),_e.data=ut))}R0(Se,s)})}function wl(i,s,l){return{instance:i,listener:s,currentTarget:l}}function Wu(i,s){for(var l=s+"Capture",c=[];i!==null;){var d=i,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=Vn(i,l),m!=null&&c.unshift(wl(i,m,d)),m=Vn(i,s),m!=null&&c.push(wl(i,m,d))),i=i.return}return c}function qo(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function b0(i,s,l,c,d){for(var m=s._reactName,E=[];l!==null&&l!==c;){var L=l,O=L.alternate,J=L.stateNode;if(O!==null&&O===c)break;L.tag===5&&J!==null&&(L=J,d?(O=Vn(l,m),O!=null&&E.unshift(wl(l,O,L))):d||(O=Vn(l,m),O!=null&&E.push(wl(l,O,L)))),l=l.return}E.length!==0&&i.push({event:s,listeners:E})}var j3=/\r\n?/g,Y3=/\u0000|\uFFFD/g;function P0(i){return(typeof i=="string"?i:""+i).replace(j3,`
`).replace(Y3,"")}function Xu(i,s,l){if(s=P0(s),P0(i)!==s&&l)throw Error(n(425))}function ju(){}var Td=null,wd=null;function Ad(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Rd=typeof setTimeout=="function"?setTimeout:void 0,q3=typeof clearTimeout=="function"?clearTimeout:void 0,L0=typeof Promise=="function"?Promise:void 0,K3=typeof queueMicrotask=="function"?queueMicrotask:typeof L0<"u"?function(i){return L0.resolve(null).then(i).catch($3)}:Rd;function $3(i){setTimeout(function(){throw i})}function Cd(i,s){var l=s,c=0;do{var d=l.nextSibling;if(i.removeChild(l),d&&d.nodeType===8)if(l=d.data,l==="/$"){if(c===0){i.removeChild(d),ml(s);return}c--}else l!=="$"&&l!=="$?"&&l!=="$!"||c++;l=d}while(l);ml(s)}function vs(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function D0(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var l=i.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return i;s--}else l==="/$"&&s++}i=i.previousSibling}return null}var Ko=Math.random().toString(36).slice(2),_r="__reactFiber$"+Ko,Al="__reactProps$"+Ko,Br="__reactContainer$"+Ko,bd="__reactEvents$"+Ko,Z3="__reactListeners$"+Ko,Q3="__reactHandles$"+Ko;function Js(i){var s=i[_r];if(s)return s;for(var l=i.parentNode;l;){if(s=l[Br]||l[_r]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(i=D0(i);i!==null;){if(l=i[_r])return l;i=D0(i)}return s}i=l,l=i.parentNode}return null}function Rl(i){return i=i[_r]||i[Br],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function $o(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(n(33))}function Yu(i){return i[Al]||null}var Pd=[],Zo=-1;function xs(i){return{current:i}}function Zt(i){0>Zo||(i.current=Pd[Zo],Pd[Zo]=null,Zo--)}function Kt(i,s){Zo++,Pd[Zo]=i.current,i.current=s}var ys={},Xn=xs(ys),ui=xs(!1),eo=ys;function Qo(i,s){var l=i.type.contextTypes;if(!l)return ys;var c=i.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===s)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in l)d[m]=s[m];return c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=d),d}function ci(i){return i=i.childContextTypes,i!=null}function qu(){Zt(ui),Zt(Xn)}function I0(i,s,l){if(Xn.current!==ys)throw Error(n(168));Kt(Xn,s),Kt(ui,l)}function N0(i,s,l){var c=i.stateNode;if(s=s.childContextTypes,typeof c.getChildContext!="function")return l;c=c.getChildContext();for(var d in c)if(!(d in s))throw Error(n(108,fe(i)||"Unknown",d));return se({},l,c)}function Ku(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||ys,eo=Xn.current,Kt(Xn,i),Kt(ui,ui.current),!0}function U0(i,s,l){var c=i.stateNode;if(!c)throw Error(n(169));l?(i=N0(i,s,eo),c.__reactInternalMemoizedMergedChildContext=i,Zt(ui),Zt(Xn),Kt(Xn,i)):Zt(ui),Kt(ui,l)}var zr=null,$u=!1,Ld=!1;function F0(i){zr===null?zr=[i]:zr.push(i)}function J3(i){$u=!0,F0(i)}function Ss(){if(!Ld&&zr!==null){Ld=!0;var i=0,s=wt;try{var l=zr;for(wt=1;i<l.length;i++){var c=l[i];do c=c(!0);while(c!==null)}zr=null,$u=!1}catch(d){throw zr!==null&&(zr=zr.slice(i+1)),w(Le,Ss),d}finally{wt=s,Ld=!1}}return null}var Jo=[],ea=0,Zu=null,Qu=0,Bi=[],zi=0,to=null,Hr=1,Vr="";function no(i,s){Jo[ea++]=Qu,Jo[ea++]=Zu,Zu=i,Qu=s}function O0(i,s,l){Bi[zi++]=Hr,Bi[zi++]=Vr,Bi[zi++]=to,to=i;var c=Hr;i=Vr;var d=32-bt(c)-1;c&=~(1<<d),l+=1;var m=32-bt(s)+d;if(30<m){var E=d-d%5;m=(c&(1<<E)-1).toString(32),c>>=E,d-=E,Hr=1<<32-bt(s)+d|l<<d|c,Vr=m+i}else Hr=1<<m|l<<d|c,Vr=i}function Dd(i){i.return!==null&&(no(i,1),O0(i,1,0))}function Id(i){for(;i===Zu;)Zu=Jo[--ea],Jo[ea]=null,Qu=Jo[--ea],Jo[ea]=null;for(;i===to;)to=Bi[--zi],Bi[zi]=null,Vr=Bi[--zi],Bi[zi]=null,Hr=Bi[--zi],Bi[zi]=null}var Ei=null,Mi=null,Qt=!1,nr=null;function k0(i,s){var l=Wi(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=i,s=i.deletions,s===null?(i.deletions=[l],i.flags|=16):s.push(l)}function B0(i,s){switch(i.tag){case 5:var l=i.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,Ei=i,Mi=vs(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,Ei=i,Mi=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=to!==null?{id:Hr,overflow:Vr}:null,i.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=Wi(18,null,null,0),l.stateNode=s,l.return=i,i.child=l,Ei=i,Mi=null,!0):!1;default:return!1}}function Nd(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Ud(i){if(Qt){var s=Mi;if(s){var l=s;if(!B0(i,s)){if(Nd(i))throw Error(n(418));s=vs(l.nextSibling);var c=Ei;s&&B0(i,s)?k0(c,l):(i.flags=i.flags&-4097|2,Qt=!1,Ei=i)}}else{if(Nd(i))throw Error(n(418));i.flags=i.flags&-4097|2,Qt=!1,Ei=i}}}function z0(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Ei=i}function Ju(i){if(i!==Ei)return!1;if(!Qt)return z0(i),Qt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Ad(i.type,i.memoizedProps)),s&&(s=Mi)){if(Nd(i))throw H0(),Error(n(418));for(;s;)k0(i,s),s=vs(s.nextSibling)}if(z0(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(n(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var l=i.data;if(l==="/$"){if(s===0){Mi=vs(i.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}i=i.nextSibling}Mi=null}}else Mi=Ei?vs(i.stateNode.nextSibling):null;return!0}function H0(){for(var i=Mi;i;)i=vs(i.nextSibling)}function ta(){Mi=Ei=null,Qt=!1}function Fd(i){nr===null?nr=[i]:nr.push(i)}var eS=b.ReactCurrentBatchConfig;function Cl(i,s,l){if(i=l.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(n(309));var c=l.stateNode}if(!c)throw Error(n(147,i));var d=c,m=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===m?s.ref:(s=function(E){var L=d.refs;E===null?delete L[m]:L[m]=E},s._stringRef=m,s)}if(typeof i!="string")throw Error(n(284));if(!l._owner)throw Error(n(290,i))}return i}function ec(i,s){throw i=Object.prototype.toString.call(s),Error(n(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function V0(i){var s=i._init;return s(i._payload)}function G0(i){function s(Y,G){if(i){var $=Y.deletions;$===null?(Y.deletions=[G],Y.flags|=16):$.push(G)}}function l(Y,G){if(!i)return null;for(;G!==null;)s(Y,G),G=G.sibling;return null}function c(Y,G){for(Y=new Map;G!==null;)G.key!==null?Y.set(G.key,G):Y.set(G.index,G),G=G.sibling;return Y}function d(Y,G){return Y=bs(Y,G),Y.index=0,Y.sibling=null,Y}function m(Y,G,$){return Y.index=$,i?($=Y.alternate,$!==null?($=$.index,$<G?(Y.flags|=2,G):$):(Y.flags|=2,G)):(Y.flags|=1048576,G)}function E(Y){return i&&Y.alternate===null&&(Y.flags|=2),Y}function L(Y,G,$,Te){return G===null||G.tag!==6?(G=Rh($,Y.mode,Te),G.return=Y,G):(G=d(G,$),G.return=Y,G)}function O(Y,G,$,Te){var Qe=$.type;return Qe===k?_e(Y,G,$.props.children,Te,$.key):G!==null&&(G.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===de&&V0(Qe)===G.type)?(Te=d(G,$.props),Te.ref=Cl(Y,G,$),Te.return=Y,Te):(Te=Tc($.type,$.key,$.props,null,Y.mode,Te),Te.ref=Cl(Y,G,$),Te.return=Y,Te)}function J(Y,G,$,Te){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=Ch($,Y.mode,Te),G.return=Y,G):(G=d(G,$.children||[]),G.return=Y,G)}function _e(Y,G,$,Te,Qe){return G===null||G.tag!==7?(G=co($,Y.mode,Te,Qe),G.return=Y,G):(G=d(G,$),G.return=Y,G)}function Se(Y,G,$){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Rh(""+G,Y.mode,$),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case B:return $=Tc(G.type,G.key,G.props,null,Y.mode,$),$.ref=Cl(Y,null,G),$.return=Y,$;case F:return G=Ch(G,Y.mode,$),G.return=Y,G;case de:var Te=G._init;return Se(Y,Te(G._payload),$)}if(it(G)||ue(G))return G=co(G,Y.mode,$,null),G.return=Y,G;ec(Y,G)}return null}function me(Y,G,$,Te){var Qe=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return Qe!==null?null:L(Y,G,""+$,Te);if(typeof $=="object"&&$!==null){switch($.$$typeof){case B:return $.key===Qe?O(Y,G,$,Te):null;case F:return $.key===Qe?J(Y,G,$,Te):null;case de:return Qe=$._init,me(Y,G,Qe($._payload),Te)}if(it($)||ue($))return Qe!==null?null:_e(Y,G,$,Te,null);ec(Y,$)}return null}function Oe(Y,G,$,Te,Qe){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return Y=Y.get($)||null,L(G,Y,""+Te,Qe);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case B:return Y=Y.get(Te.key===null?$:Te.key)||null,O(G,Y,Te,Qe);case F:return Y=Y.get(Te.key===null?$:Te.key)||null,J(G,Y,Te,Qe);case de:var lt=Te._init;return Oe(Y,G,$,lt(Te._payload),Qe)}if(it(Te)||ue(Te))return Y=Y.get($)||null,_e(G,Y,Te,Qe,null);ec(G,Te)}return null}function Ye(Y,G,$,Te){for(var Qe=null,lt=null,ut=G,gt=G=0,Un=null;ut!==null&&gt<$.length;gt++){ut.index>gt?(Un=ut,ut=null):Un=ut.sibling;var Nt=me(Y,ut,$[gt],Te);if(Nt===null){ut===null&&(ut=Un);break}i&&ut&&Nt.alternate===null&&s(Y,ut),G=m(Nt,G,gt),lt===null?Qe=Nt:lt.sibling=Nt,lt=Nt,ut=Un}if(gt===$.length)return l(Y,ut),Qt&&no(Y,gt),Qe;if(ut===null){for(;gt<$.length;gt++)ut=Se(Y,$[gt],Te),ut!==null&&(G=m(ut,G,gt),lt===null?Qe=ut:lt.sibling=ut,lt=ut);return Qt&&no(Y,gt),Qe}for(ut=c(Y,ut);gt<$.length;gt++)Un=Oe(ut,Y,gt,$[gt],Te),Un!==null&&(i&&Un.alternate!==null&&ut.delete(Un.key===null?gt:Un.key),G=m(Un,G,gt),lt===null?Qe=Un:lt.sibling=Un,lt=Un);return i&&ut.forEach(function(Ps){return s(Y,Ps)}),Qt&&no(Y,gt),Qe}function Ze(Y,G,$,Te){var Qe=ue($);if(typeof Qe!="function")throw Error(n(150));if($=Qe.call($),$==null)throw Error(n(151));for(var lt=Qe=null,ut=G,gt=G=0,Un=null,Nt=$.next();ut!==null&&!Nt.done;gt++,Nt=$.next()){ut.index>gt?(Un=ut,ut=null):Un=ut.sibling;var Ps=me(Y,ut,Nt.value,Te);if(Ps===null){ut===null&&(ut=Un);break}i&&ut&&Ps.alternate===null&&s(Y,ut),G=m(Ps,G,gt),lt===null?Qe=Ps:lt.sibling=Ps,lt=Ps,ut=Un}if(Nt.done)return l(Y,ut),Qt&&no(Y,gt),Qe;if(ut===null){for(;!Nt.done;gt++,Nt=$.next())Nt=Se(Y,Nt.value,Te),Nt!==null&&(G=m(Nt,G,gt),lt===null?Qe=Nt:lt.sibling=Nt,lt=Nt);return Qt&&no(Y,gt),Qe}for(ut=c(Y,ut);!Nt.done;gt++,Nt=$.next())Nt=Oe(ut,Y,gt,Nt.value,Te),Nt!==null&&(i&&Nt.alternate!==null&&ut.delete(Nt.key===null?gt:Nt.key),G=m(Nt,G,gt),lt===null?Qe=Nt:lt.sibling=Nt,lt=Nt);return i&&ut.forEach(function(IS){return s(Y,IS)}),Qt&&no(Y,gt),Qe}function pn(Y,G,$,Te){if(typeof $=="object"&&$!==null&&$.type===k&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case B:e:{for(var Qe=$.key,lt=G;lt!==null;){if(lt.key===Qe){if(Qe=$.type,Qe===k){if(lt.tag===7){l(Y,lt.sibling),G=d(lt,$.props.children),G.return=Y,Y=G;break e}}else if(lt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===de&&V0(Qe)===lt.type){l(Y,lt.sibling),G=d(lt,$.props),G.ref=Cl(Y,lt,$),G.return=Y,Y=G;break e}l(Y,lt);break}else s(Y,lt);lt=lt.sibling}$.type===k?(G=co($.props.children,Y.mode,Te,$.key),G.return=Y,Y=G):(Te=Tc($.type,$.key,$.props,null,Y.mode,Te),Te.ref=Cl(Y,G,$),Te.return=Y,Y=Te)}return E(Y);case F:e:{for(lt=$.key;G!==null;){if(G.key===lt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){l(Y,G.sibling),G=d(G,$.children||[]),G.return=Y,Y=G;break e}else{l(Y,G);break}else s(Y,G);G=G.sibling}G=Ch($,Y.mode,Te),G.return=Y,Y=G}return E(Y);case de:return lt=$._init,pn(Y,G,lt($._payload),Te)}if(it($))return Ye(Y,G,$,Te);if(ue($))return Ze(Y,G,$,Te);ec(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,G!==null&&G.tag===6?(l(Y,G.sibling),G=d(G,$),G.return=Y,Y=G):(l(Y,G),G=Rh($,Y.mode,Te),G.return=Y,Y=G),E(Y)):l(Y,G)}return pn}var na=G0(!0),W0=G0(!1),tc=xs(null),nc=null,ia=null,Od=null;function kd(){Od=ia=nc=null}function Bd(i){var s=tc.current;Zt(tc),i._currentValue=s}function zd(i,s,l){for(;i!==null;){var c=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),i===l)break;i=i.return}}function ra(i,s){nc=i,Od=ia=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(fi=!0),i.firstContext=null)}function Hi(i){var s=i._currentValue;if(Od!==i)if(i={context:i,memoizedValue:s,next:null},ia===null){if(nc===null)throw Error(n(308));ia=i,nc.dependencies={lanes:0,firstContext:i}}else ia=ia.next=i;return s}var io=null;function Hd(i){io===null?io=[i]:io.push(i)}function X0(i,s,l,c){var d=s.interleaved;return d===null?(l.next=l,Hd(s)):(l.next=d.next,d.next=l),s.interleaved=l,Gr(i,c)}function Gr(i,s){i.lanes|=s;var l=i.alternate;for(l!==null&&(l.lanes|=s),l=i,i=i.return;i!==null;)i.childLanes|=s,l=i.alternate,l!==null&&(l.childLanes|=s),l=i,i=i.return;return l.tag===3?l.stateNode:null}var Es=!1;function Vd(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function j0(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Wr(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function Ms(i,s,l){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Lt&2)!==0){var d=c.pending;return d===null?s.next=s:(s.next=d.next,d.next=s),c.pending=s,Gr(i,l)}return d=c.interleaved,d===null?(s.next=s,Hd(c)):(s.next=d.next,d.next=s),c.interleaved=s,Gr(i,l)}function ic(i,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var c=s.lanes;c&=i.pendingLanes,l|=c,s.lanes=l,Qs(i,l)}}function Y0(i,s){var l=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var d=null,m=null;if(l=l.firstBaseUpdate,l!==null){do{var E={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};m===null?d=m=E:m=m.next=E,l=l.next}while(l!==null);m===null?d=m=s:m=m.next=s}else d=m=s;l={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=s:i.next=s,l.lastBaseUpdate=s}function rc(i,s,l,c){var d=i.updateQueue;Es=!1;var m=d.firstBaseUpdate,E=d.lastBaseUpdate,L=d.shared.pending;if(L!==null){d.shared.pending=null;var O=L,J=O.next;O.next=null,E===null?m=J:E.next=J,E=O;var _e=i.alternate;_e!==null&&(_e=_e.updateQueue,L=_e.lastBaseUpdate,L!==E&&(L===null?_e.firstBaseUpdate=J:L.next=J,_e.lastBaseUpdate=O))}if(m!==null){var Se=d.baseState;E=0,_e=J=O=null,L=m;do{var me=L.lane,Oe=L.eventTime;if((c&me)===me){_e!==null&&(_e=_e.next={eventTime:Oe,lane:0,tag:L.tag,payload:L.payload,callback:L.callback,next:null});e:{var Ye=i,Ze=L;switch(me=s,Oe=l,Ze.tag){case 1:if(Ye=Ze.payload,typeof Ye=="function"){Se=Ye.call(Oe,Se,me);break e}Se=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=Ze.payload,me=typeof Ye=="function"?Ye.call(Oe,Se,me):Ye,me==null)break e;Se=se({},Se,me);break e;case 2:Es=!0}}L.callback!==null&&L.lane!==0&&(i.flags|=64,me=d.effects,me===null?d.effects=[L]:me.push(L))}else Oe={eventTime:Oe,lane:me,tag:L.tag,payload:L.payload,callback:L.callback,next:null},_e===null?(J=_e=Oe,O=Se):_e=_e.next=Oe,E|=me;if(L=L.next,L===null){if(L=d.shared.pending,L===null)break;me=L,L=me.next,me.next=null,d.lastBaseUpdate=me,d.shared.pending=null}}while(!0);if(_e===null&&(O=Se),d.baseState=O,d.firstBaseUpdate=J,d.lastBaseUpdate=_e,s=d.shared.interleaved,s!==null){d=s;do E|=d.lane,d=d.next;while(d!==s)}else m===null&&(d.shared.lanes=0);oo|=E,i.lanes=E,i.memoizedState=Se}}function q0(i,s,l){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var c=i[s],d=c.callback;if(d!==null){if(c.callback=null,c=l,typeof d!="function")throw Error(n(191,d));d.call(c)}}}var bl={},vr=xs(bl),Pl=xs(bl),Ll=xs(bl);function ro(i){if(i===bl)throw Error(n(174));return i}function Gd(i,s){switch(Kt(Ll,s),Kt(Pl,i),Kt(vr,bl),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:re(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=re(s,i)}Zt(vr),Kt(vr,s)}function sa(){Zt(vr),Zt(Pl),Zt(Ll)}function K0(i){ro(Ll.current);var s=ro(vr.current),l=re(s,i.type);s!==l&&(Kt(Pl,i),Kt(vr,l))}function Wd(i){Pl.current===i&&(Zt(vr),Zt(Pl))}var nn=xs(0);function sc(i){for(var s=i;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var Xd=[];function jd(){for(var i=0;i<Xd.length;i++)Xd[i]._workInProgressVersionPrimary=null;Xd.length=0}var oc=b.ReactCurrentDispatcher,Yd=b.ReactCurrentBatchConfig,so=0,rn=null,Tn=null,In=null,ac=!1,Dl=!1,Il=0,tS=0;function jn(){throw Error(n(321))}function qd(i,s){if(s===null)return!1;for(var l=0;l<s.length&&l<i.length;l++)if(!tr(i[l],s[l]))return!1;return!0}function Kd(i,s,l,c,d,m){if(so=m,rn=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,oc.current=i===null||i.memoizedState===null?sS:oS,i=l(c,d),Dl){m=0;do{if(Dl=!1,Il=0,25<=m)throw Error(n(301));m+=1,In=Tn=null,s.updateQueue=null,oc.current=aS,i=l(c,d)}while(Dl)}if(oc.current=cc,s=Tn!==null&&Tn.next!==null,so=0,In=Tn=rn=null,ac=!1,s)throw Error(n(300));return i}function $d(){var i=Il!==0;return Il=0,i}function xr(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return In===null?rn.memoizedState=In=i:In=In.next=i,In}function Vi(){if(Tn===null){var i=rn.alternate;i=i!==null?i.memoizedState:null}else i=Tn.next;var s=In===null?rn.memoizedState:In.next;if(s!==null)In=s,Tn=i;else{if(i===null)throw Error(n(310));Tn=i,i={memoizedState:Tn.memoizedState,baseState:Tn.baseState,baseQueue:Tn.baseQueue,queue:Tn.queue,next:null},In===null?rn.memoizedState=In=i:In=In.next=i}return In}function Nl(i,s){return typeof s=="function"?s(i):s}function Zd(i){var s=Vi(),l=s.queue;if(l===null)throw Error(n(311));l.lastRenderedReducer=i;var c=Tn,d=c.baseQueue,m=l.pending;if(m!==null){if(d!==null){var E=d.next;d.next=m.next,m.next=E}c.baseQueue=d=m,l.pending=null}if(d!==null){m=d.next,c=c.baseState;var L=E=null,O=null,J=m;do{var _e=J.lane;if((so&_e)===_e)O!==null&&(O=O.next={lane:0,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),c=J.hasEagerState?J.eagerState:i(c,J.action);else{var Se={lane:_e,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null};O===null?(L=O=Se,E=c):O=O.next=Se,rn.lanes|=_e,oo|=_e}J=J.next}while(J!==null&&J!==m);O===null?E=c:O.next=L,tr(c,s.memoizedState)||(fi=!0),s.memoizedState=c,s.baseState=E,s.baseQueue=O,l.lastRenderedState=c}if(i=l.interleaved,i!==null){d=i;do m=d.lane,rn.lanes|=m,oo|=m,d=d.next;while(d!==i)}else d===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function Qd(i){var s=Vi(),l=s.queue;if(l===null)throw Error(n(311));l.lastRenderedReducer=i;var c=l.dispatch,d=l.pending,m=s.memoizedState;if(d!==null){l.pending=null;var E=d=d.next;do m=i(m,E.action),E=E.next;while(E!==d);tr(m,s.memoizedState)||(fi=!0),s.memoizedState=m,s.baseQueue===null&&(s.baseState=m),l.lastRenderedState=m}return[m,c]}function $0(){}function Z0(i,s){var l=rn,c=Vi(),d=s(),m=!tr(c.memoizedState,d);if(m&&(c.memoizedState=d,fi=!0),c=c.queue,Jd(e_.bind(null,l,c,i),[i]),c.getSnapshot!==s||m||In!==null&&In.memoizedState.tag&1){if(l.flags|=2048,Ul(9,J0.bind(null,l,c,d,s),void 0,null),Nn===null)throw Error(n(349));(so&30)!==0||Q0(l,s,d)}return d}function Q0(i,s,l){i.flags|=16384,i={getSnapshot:s,value:l},s=rn.updateQueue,s===null?(s={lastEffect:null,stores:null},rn.updateQueue=s,s.stores=[i]):(l=s.stores,l===null?s.stores=[i]:l.push(i))}function J0(i,s,l,c){s.value=l,s.getSnapshot=c,t_(s)&&n_(i)}function e_(i,s,l){return l(function(){t_(s)&&n_(i)})}function t_(i){var s=i.getSnapshot;i=i.value;try{var l=s();return!tr(i,l)}catch{return!0}}function n_(i){var s=Gr(i,1);s!==null&&or(s,i,1,-1)}function i_(i){var s=xr();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Nl,lastRenderedState:i},s.queue=i,i=i.dispatch=rS.bind(null,rn,i),[s.memoizedState,i]}function Ul(i,s,l,c){return i={tag:i,create:s,destroy:l,deps:c,next:null},s=rn.updateQueue,s===null?(s={lastEffect:null,stores:null},rn.updateQueue=s,s.lastEffect=i.next=i):(l=s.lastEffect,l===null?s.lastEffect=i.next=i:(c=l.next,l.next=i,i.next=c,s.lastEffect=i)),i}function r_(){return Vi().memoizedState}function lc(i,s,l,c){var d=xr();rn.flags|=i,d.memoizedState=Ul(1|s,l,void 0,c===void 0?null:c)}function uc(i,s,l,c){var d=Vi();c=c===void 0?null:c;var m=void 0;if(Tn!==null){var E=Tn.memoizedState;if(m=E.destroy,c!==null&&qd(c,E.deps)){d.memoizedState=Ul(s,l,m,c);return}}rn.flags|=i,d.memoizedState=Ul(1|s,l,m,c)}function s_(i,s){return lc(8390656,8,i,s)}function Jd(i,s){return uc(2048,8,i,s)}function o_(i,s){return uc(4,2,i,s)}function a_(i,s){return uc(4,4,i,s)}function l_(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function u_(i,s,l){return l=l!=null?l.concat([i]):null,uc(4,4,l_.bind(null,s,i),l)}function eh(){}function c_(i,s){var l=Vi();s=s===void 0?null:s;var c=l.memoizedState;return c!==null&&s!==null&&qd(s,c[1])?c[0]:(l.memoizedState=[i,s],i)}function f_(i,s){var l=Vi();s=s===void 0?null:s;var c=l.memoizedState;return c!==null&&s!==null&&qd(s,c[1])?c[0]:(i=i(),l.memoizedState=[i,s],i)}function d_(i,s,l){return(so&21)===0?(i.baseState&&(i.baseState=!1,fi=!0),i.memoizedState=l):(tr(l,s)||(l=ii(),rn.lanes|=l,oo|=l,i.baseState=!0),s)}function nS(i,s){var l=wt;wt=l!==0&&4>l?l:4,i(!0);var c=Yd.transition;Yd.transition={};try{i(!1),s()}finally{wt=l,Yd.transition=c}}function h_(){return Vi().memoizedState}function iS(i,s,l){var c=Rs(i);if(l={lane:c,action:l,hasEagerState:!1,eagerState:null,next:null},p_(i))m_(s,l);else if(l=X0(i,s,l,c),l!==null){var d=si();or(l,i,c,d),g_(l,s,c)}}function rS(i,s,l){var c=Rs(i),d={lane:c,action:l,hasEagerState:!1,eagerState:null,next:null};if(p_(i))m_(s,d);else{var m=i.alternate;if(i.lanes===0&&(m===null||m.lanes===0)&&(m=s.lastRenderedReducer,m!==null))try{var E=s.lastRenderedState,L=m(E,l);if(d.hasEagerState=!0,d.eagerState=L,tr(L,E)){var O=s.interleaved;O===null?(d.next=d,Hd(s)):(d.next=O.next,O.next=d),s.interleaved=d;return}}catch{}l=X0(i,s,d,c),l!==null&&(d=si(),or(l,i,c,d),g_(l,s,c))}}function p_(i){var s=i.alternate;return i===rn||s!==null&&s===rn}function m_(i,s){Dl=ac=!0;var l=i.pending;l===null?s.next=s:(s.next=l.next,l.next=s),i.pending=s}function g_(i,s,l){if((l&4194240)!==0){var c=s.lanes;c&=i.pendingLanes,l|=c,s.lanes=l,Qs(i,l)}}var cc={readContext:Hi,useCallback:jn,useContext:jn,useEffect:jn,useImperativeHandle:jn,useInsertionEffect:jn,useLayoutEffect:jn,useMemo:jn,useReducer:jn,useRef:jn,useState:jn,useDebugValue:jn,useDeferredValue:jn,useTransition:jn,useMutableSource:jn,useSyncExternalStore:jn,useId:jn,unstable_isNewReconciler:!1},sS={readContext:Hi,useCallback:function(i,s){return xr().memoizedState=[i,s===void 0?null:s],i},useContext:Hi,useEffect:s_,useImperativeHandle:function(i,s,l){return l=l!=null?l.concat([i]):null,lc(4194308,4,l_.bind(null,s,i),l)},useLayoutEffect:function(i,s){return lc(4194308,4,i,s)},useInsertionEffect:function(i,s){return lc(4,2,i,s)},useMemo:function(i,s){var l=xr();return s=s===void 0?null:s,i=i(),l.memoizedState=[i,s],i},useReducer:function(i,s,l){var c=xr();return s=l!==void 0?l(s):s,c.memoizedState=c.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},c.queue=i,i=i.dispatch=iS.bind(null,rn,i),[c.memoizedState,i]},useRef:function(i){var s=xr();return i={current:i},s.memoizedState=i},useState:i_,useDebugValue:eh,useDeferredValue:function(i){return xr().memoizedState=i},useTransition:function(){var i=i_(!1),s=i[0];return i=nS.bind(null,i[1]),xr().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,l){var c=rn,d=xr();if(Qt){if(l===void 0)throw Error(n(407));l=l()}else{if(l=s(),Nn===null)throw Error(n(349));(so&30)!==0||Q0(c,s,l)}d.memoizedState=l;var m={value:l,getSnapshot:s};return d.queue=m,s_(e_.bind(null,c,m,i),[i]),c.flags|=2048,Ul(9,J0.bind(null,c,m,l,s),void 0,null),l},useId:function(){var i=xr(),s=Nn.identifierPrefix;if(Qt){var l=Vr,c=Hr;l=(c&~(1<<32-bt(c)-1)).toString(32)+l,s=":"+s+"R"+l,l=Il++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=tS++,s=":"+s+"r"+l.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},oS={readContext:Hi,useCallback:c_,useContext:Hi,useEffect:Jd,useImperativeHandle:u_,useInsertionEffect:o_,useLayoutEffect:a_,useMemo:f_,useReducer:Zd,useRef:r_,useState:function(){return Zd(Nl)},useDebugValue:eh,useDeferredValue:function(i){var s=Vi();return d_(s,Tn.memoizedState,i)},useTransition:function(){var i=Zd(Nl)[0],s=Vi().memoizedState;return[i,s]},useMutableSource:$0,useSyncExternalStore:Z0,useId:h_,unstable_isNewReconciler:!1},aS={readContext:Hi,useCallback:c_,useContext:Hi,useEffect:Jd,useImperativeHandle:u_,useInsertionEffect:o_,useLayoutEffect:a_,useMemo:f_,useReducer:Qd,useRef:r_,useState:function(){return Qd(Nl)},useDebugValue:eh,useDeferredValue:function(i){var s=Vi();return Tn===null?s.memoizedState=i:d_(s,Tn.memoizedState,i)},useTransition:function(){var i=Qd(Nl)[0],s=Vi().memoizedState;return[i,s]},useMutableSource:$0,useSyncExternalStore:Z0,useId:h_,unstable_isNewReconciler:!1};function ir(i,s){if(i&&i.defaultProps){s=se({},s),i=i.defaultProps;for(var l in i)s[l]===void 0&&(s[l]=i[l]);return s}return s}function th(i,s,l,c){s=i.memoizedState,l=l(c,s),l=l==null?s:se({},s,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}var fc={isMounted:function(i){return(i=i._reactInternals)?kr(i)===i:!1},enqueueSetState:function(i,s,l){i=i._reactInternals;var c=si(),d=Rs(i),m=Wr(c,d);m.payload=s,l!=null&&(m.callback=l),s=Ms(i,m,d),s!==null&&(or(s,i,d,c),ic(s,i,d))},enqueueReplaceState:function(i,s,l){i=i._reactInternals;var c=si(),d=Rs(i),m=Wr(c,d);m.tag=1,m.payload=s,l!=null&&(m.callback=l),s=Ms(i,m,d),s!==null&&(or(s,i,d,c),ic(s,i,d))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var l=si(),c=Rs(i),d=Wr(l,c);d.tag=2,s!=null&&(d.callback=s),s=Ms(i,d,c),s!==null&&(or(s,i,c,l),ic(s,i,c))}};function __(i,s,l,c,d,m,E){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,m,E):s.prototype&&s.prototype.isPureReactComponent?!Sl(l,c)||!Sl(d,m):!0}function v_(i,s,l){var c=!1,d=ys,m=s.contextType;return typeof m=="object"&&m!==null?m=Hi(m):(d=ci(s)?eo:Xn.current,c=s.contextTypes,m=(c=c!=null)?Qo(i,d):ys),s=new s(l,m),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=fc,i.stateNode=s,s._reactInternals=i,c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=d,i.__reactInternalMemoizedMaskedChildContext=m),s}function x_(i,s,l,c){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,c),s.state!==i&&fc.enqueueReplaceState(s,s.state,null)}function nh(i,s,l,c){var d=i.stateNode;d.props=l,d.state=i.memoizedState,d.refs={},Vd(i);var m=s.contextType;typeof m=="object"&&m!==null?d.context=Hi(m):(m=ci(s)?eo:Xn.current,d.context=Qo(i,m)),d.state=i.memoizedState,m=s.getDerivedStateFromProps,typeof m=="function"&&(th(i,s,m,l),d.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(s=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),s!==d.state&&fc.enqueueReplaceState(d,d.state,null),rc(i,l,d,c),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308)}function oa(i,s){try{var l="",c=s;do l+=Ve(c),c=c.return;while(c);var d=l}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:i,source:s,stack:d,digest:null}}function ih(i,s,l){return{value:i,source:null,stack:l??null,digest:s??null}}function rh(i,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var lS=typeof WeakMap=="function"?WeakMap:Map;function y_(i,s,l){l=Wr(-1,l),l.tag=3,l.payload={element:null};var c=s.value;return l.callback=function(){vc||(vc=!0,xh=c),rh(i,s)},l}function S_(i,s,l){l=Wr(-1,l),l.tag=3;var c=i.type.getDerivedStateFromError;if(typeof c=="function"){var d=s.value;l.payload=function(){return c(d)},l.callback=function(){rh(i,s)}}var m=i.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(l.callback=function(){rh(i,s),typeof c!="function"&&(ws===null?ws=new Set([this]):ws.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})}),l}function E_(i,s,l){var c=i.pingCache;if(c===null){c=i.pingCache=new lS;var d=new Set;c.set(s,d)}else d=c.get(s),d===void 0&&(d=new Set,c.set(s,d));d.has(l)||(d.add(l),i=ES.bind(null,i,s,l),s.then(i,i))}function M_(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function T_(i,s,l,c,d){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=Wr(-1,1),s.tag=2,Ms(l,s,1))),l.lanes|=1),i):(i.flags|=65536,i.lanes=d,i)}var uS=b.ReactCurrentOwner,fi=!1;function ri(i,s,l,c){s.child=i===null?W0(s,null,l,c):na(s,i.child,l,c)}function w_(i,s,l,c,d){l=l.render;var m=s.ref;return ra(s,d),c=Kd(i,s,l,c,m,d),l=$d(),i!==null&&!fi?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~d,Xr(i,s,d)):(Qt&&l&&Dd(s),s.flags|=1,ri(i,s,c,d),s.child)}function A_(i,s,l,c,d){if(i===null){var m=l.type;return typeof m=="function"&&!Ah(m)&&m.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=m,R_(i,s,m,c,d)):(i=Tc(l.type,null,c,s,s.mode,d),i.ref=s.ref,i.return=s,s.child=i)}if(m=i.child,(i.lanes&d)===0){var E=m.memoizedProps;if(l=l.compare,l=l!==null?l:Sl,l(E,c)&&i.ref===s.ref)return Xr(i,s,d)}return s.flags|=1,i=bs(m,c),i.ref=s.ref,i.return=s,s.child=i}function R_(i,s,l,c,d){if(i!==null){var m=i.memoizedProps;if(Sl(m,c)&&i.ref===s.ref)if(fi=!1,s.pendingProps=c=m,(i.lanes&d)!==0)(i.flags&131072)!==0&&(fi=!0);else return s.lanes=i.lanes,Xr(i,s,d)}return sh(i,s,l,c,d)}function C_(i,s,l){var c=s.pendingProps,d=c.children,m=i!==null?i.memoizedState:null;if(c.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Kt(la,Ti),Ti|=l;else{if((l&1073741824)===0)return i=m!==null?m.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Kt(la,Ti),Ti|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:l,Kt(la,Ti),Ti|=c}else m!==null?(c=m.baseLanes|l,s.memoizedState=null):c=l,Kt(la,Ti),Ti|=c;return ri(i,s,d,l),s.child}function b_(i,s){var l=s.ref;(i===null&&l!==null||i!==null&&i.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function sh(i,s,l,c,d){var m=ci(l)?eo:Xn.current;return m=Qo(s,m),ra(s,d),l=Kd(i,s,l,c,m,d),c=$d(),i!==null&&!fi?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~d,Xr(i,s,d)):(Qt&&c&&Dd(s),s.flags|=1,ri(i,s,l,d),s.child)}function P_(i,s,l,c,d){if(ci(l)){var m=!0;Ku(s)}else m=!1;if(ra(s,d),s.stateNode===null)hc(i,s),v_(s,l,c),nh(s,l,c,d),c=!0;else if(i===null){var E=s.stateNode,L=s.memoizedProps;E.props=L;var O=E.context,J=l.contextType;typeof J=="object"&&J!==null?J=Hi(J):(J=ci(l)?eo:Xn.current,J=Qo(s,J));var _e=l.getDerivedStateFromProps,Se=typeof _e=="function"||typeof E.getSnapshotBeforeUpdate=="function";Se||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(L!==c||O!==J)&&x_(s,E,c,J),Es=!1;var me=s.memoizedState;E.state=me,rc(s,c,E,d),O=s.memoizedState,L!==c||me!==O||ui.current||Es?(typeof _e=="function"&&(th(s,l,_e,c),O=s.memoizedState),(L=Es||__(s,l,L,c,me,O,J))?(Se||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(s.flags|=4194308)):(typeof E.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=O),E.props=c,E.state=O,E.context=J,c=L):(typeof E.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{E=s.stateNode,j0(i,s),L=s.memoizedProps,J=s.type===s.elementType?L:ir(s.type,L),E.props=J,Se=s.pendingProps,me=E.context,O=l.contextType,typeof O=="object"&&O!==null?O=Hi(O):(O=ci(l)?eo:Xn.current,O=Qo(s,O));var Oe=l.getDerivedStateFromProps;(_e=typeof Oe=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(L!==Se||me!==O)&&x_(s,E,c,O),Es=!1,me=s.memoizedState,E.state=me,rc(s,c,E,d);var Ye=s.memoizedState;L!==Se||me!==Ye||ui.current||Es?(typeof Oe=="function"&&(th(s,l,Oe,c),Ye=s.memoizedState),(J=Es||__(s,l,J,c,me,Ye,O)||!1)?(_e||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,Ye,O),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,Ye,O)),typeof E.componentDidUpdate=="function"&&(s.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof E.componentDidUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(s.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=Ye),E.props=c,E.state=Ye,E.context=O,c=J):(typeof E.componentDidUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(s.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||L===i.memoizedProps&&me===i.memoizedState||(s.flags|=1024),c=!1)}return oh(i,s,l,c,m,d)}function oh(i,s,l,c,d,m){b_(i,s);var E=(s.flags&128)!==0;if(!c&&!E)return d&&U0(s,l,!1),Xr(i,s,m);c=s.stateNode,uS.current=s;var L=E&&typeof l.getDerivedStateFromError!="function"?null:c.render();return s.flags|=1,i!==null&&E?(s.child=na(s,i.child,null,m),s.child=na(s,null,L,m)):ri(i,s,L,m),s.memoizedState=c.state,d&&U0(s,l,!0),s.child}function L_(i){var s=i.stateNode;s.pendingContext?I0(i,s.pendingContext,s.pendingContext!==s.context):s.context&&I0(i,s.context,!1),Gd(i,s.containerInfo)}function D_(i,s,l,c,d){return ta(),Fd(d),s.flags|=256,ri(i,s,l,c),s.child}var ah={dehydrated:null,treeContext:null,retryLane:0};function lh(i){return{baseLanes:i,cachePool:null,transitions:null}}function I_(i,s,l){var c=s.pendingProps,d=nn.current,m=!1,E=(s.flags&128)!==0,L;if((L=E)||(L=i!==null&&i.memoizedState===null?!1:(d&2)!==0),L?(m=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(d|=1),Kt(nn,d&1),i===null)return Ud(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(E=c.children,i=c.fallback,m?(c=s.mode,m=s.child,E={mode:"hidden",children:E},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=E):m=wc(E,c,0,null),i=co(i,c,l,null),m.return=s,i.return=s,m.sibling=i,s.child=m,s.child.memoizedState=lh(l),s.memoizedState=ah,i):uh(s,E));if(d=i.memoizedState,d!==null&&(L=d.dehydrated,L!==null))return cS(i,s,E,c,L,d,l);if(m){m=c.fallback,E=s.mode,d=i.child,L=d.sibling;var O={mode:"hidden",children:c.children};return(E&1)===0&&s.child!==d?(c=s.child,c.childLanes=0,c.pendingProps=O,s.deletions=null):(c=bs(d,O),c.subtreeFlags=d.subtreeFlags&14680064),L!==null?m=bs(L,m):(m=co(m,E,l,null),m.flags|=2),m.return=s,c.return=s,c.sibling=m,s.child=c,c=m,m=s.child,E=i.child.memoizedState,E=E===null?lh(l):{baseLanes:E.baseLanes|l,cachePool:null,transitions:E.transitions},m.memoizedState=E,m.childLanes=i.childLanes&~l,s.memoizedState=ah,c}return m=i.child,i=m.sibling,c=bs(m,{mode:"visible",children:c.children}),(s.mode&1)===0&&(c.lanes=l),c.return=s,c.sibling=null,i!==null&&(l=s.deletions,l===null?(s.deletions=[i],s.flags|=16):l.push(i)),s.child=c,s.memoizedState=null,c}function uh(i,s){return s=wc({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function dc(i,s,l,c){return c!==null&&Fd(c),na(s,i.child,null,l),i=uh(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function cS(i,s,l,c,d,m,E){if(l)return s.flags&256?(s.flags&=-257,c=ih(Error(n(422))),dc(i,s,E,c)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(m=c.fallback,d=s.mode,c=wc({mode:"visible",children:c.children},d,0,null),m=co(m,d,E,null),m.flags|=2,c.return=s,m.return=s,c.sibling=m,s.child=c,(s.mode&1)!==0&&na(s,i.child,null,E),s.child.memoizedState=lh(E),s.memoizedState=ah,m);if((s.mode&1)===0)return dc(i,s,E,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var L=c.dgst;return c=L,m=Error(n(419)),c=ih(m,c,void 0),dc(i,s,E,c)}if(L=(E&i.childLanes)!==0,fi||L){if(c=Nn,c!==null){switch(E&-E){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|E))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Gr(i,d),or(c,i,d,-1))}return wh(),c=ih(Error(n(421))),dc(i,s,E,c)}return d.data==="$?"?(s.flags|=128,s.child=i.child,s=MS.bind(null,i),d._reactRetry=s,null):(i=m.treeContext,Mi=vs(d.nextSibling),Ei=s,Qt=!0,nr=null,i!==null&&(Bi[zi++]=Hr,Bi[zi++]=Vr,Bi[zi++]=to,Hr=i.id,Vr=i.overflow,to=s),s=uh(s,c.children),s.flags|=4096,s)}function N_(i,s,l){i.lanes|=s;var c=i.alternate;c!==null&&(c.lanes|=s),zd(i.return,s,l)}function ch(i,s,l,c,d){var m=i.memoizedState;m===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:d}:(m.isBackwards=s,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=l,m.tailMode=d)}function U_(i,s,l){var c=s.pendingProps,d=c.revealOrder,m=c.tail;if(ri(i,s,c.children,l),c=nn.current,(c&2)!==0)c=c&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&N_(i,l,s);else if(i.tag===19)N_(i,l,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}if(Kt(nn,c),(s.mode&1)===0)s.memoizedState=null;else switch(d){case"forwards":for(l=s.child,d=null;l!==null;)i=l.alternate,i!==null&&sc(i)===null&&(d=l),l=l.sibling;l=d,l===null?(d=s.child,s.child=null):(d=l.sibling,l.sibling=null),ch(s,!1,d,l,m);break;case"backwards":for(l=null,d=s.child,s.child=null;d!==null;){if(i=d.alternate,i!==null&&sc(i)===null){s.child=d;break}i=d.sibling,d.sibling=l,l=d,d=i}ch(s,!0,l,null,m);break;case"together":ch(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function hc(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function Xr(i,s,l){if(i!==null&&(s.dependencies=i.dependencies),oo|=s.lanes,(l&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(n(153));if(s.child!==null){for(i=s.child,l=bs(i,i.pendingProps),s.child=l,l.return=s;i.sibling!==null;)i=i.sibling,l=l.sibling=bs(i,i.pendingProps),l.return=s;l.sibling=null}return s.child}function fS(i,s,l){switch(s.tag){case 3:L_(s),ta();break;case 5:K0(s);break;case 1:ci(s.type)&&Ku(s);break;case 4:Gd(s,s.stateNode.containerInfo);break;case 10:var c=s.type._context,d=s.memoizedProps.value;Kt(tc,c._currentValue),c._currentValue=d;break;case 13:if(c=s.memoizedState,c!==null)return c.dehydrated!==null?(Kt(nn,nn.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?I_(i,s,l):(Kt(nn,nn.current&1),i=Xr(i,s,l),i!==null?i.sibling:null);Kt(nn,nn.current&1);break;case 19:if(c=(l&s.childLanes)!==0,(i.flags&128)!==0){if(c)return U_(i,s,l);s.flags|=128}if(d=s.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Kt(nn,nn.current),c)break;return null;case 22:case 23:return s.lanes=0,C_(i,s,l)}return Xr(i,s,l)}var F_,fh,O_,k_;F_=function(i,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},fh=function(){},O_=function(i,s,l,c){var d=i.memoizedProps;if(d!==c){i=s.stateNode,ro(vr.current);var m=null;switch(l){case"input":d=It(i,d),c=It(i,c),m=[];break;case"select":d=se({},d,{value:void 0}),c=se({},c,{value:void 0}),m=[];break;case"textarea":d=Rt(i,d),c=Rt(i,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(i.onclick=ju)}Xe(l,c);var E;l=null;for(J in d)if(!c.hasOwnProperty(J)&&d.hasOwnProperty(J)&&d[J]!=null)if(J==="style"){var L=d[J];for(E in L)L.hasOwnProperty(E)&&(l||(l={}),l[E]="")}else J!=="dangerouslySetInnerHTML"&&J!=="children"&&J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&J!=="autoFocus"&&(o.hasOwnProperty(J)?m||(m=[]):(m=m||[]).push(J,null));for(J in c){var O=c[J];if(L=d?.[J],c.hasOwnProperty(J)&&O!==L&&(O!=null||L!=null))if(J==="style")if(L){for(E in L)!L.hasOwnProperty(E)||O&&O.hasOwnProperty(E)||(l||(l={}),l[E]="");for(E in O)O.hasOwnProperty(E)&&L[E]!==O[E]&&(l||(l={}),l[E]=O[E])}else l||(m||(m=[]),m.push(J,l)),l=O;else J==="dangerouslySetInnerHTML"?(O=O?O.__html:void 0,L=L?L.__html:void 0,O!=null&&L!==O&&(m=m||[]).push(J,O)):J==="children"?typeof O!="string"&&typeof O!="number"||(m=m||[]).push(J,""+O):J!=="suppressContentEditableWarning"&&J!=="suppressHydrationWarning"&&(o.hasOwnProperty(J)?(O!=null&&J==="onScroll"&&$t("scroll",i),m||L===O||(m=[])):(m=m||[]).push(J,O))}l&&(m=m||[]).push("style",l);var J=m;(s.updateQueue=J)&&(s.flags|=4)}},k_=function(i,s,l,c){l!==c&&(s.flags|=4)};function Fl(i,s){if(!Qt)switch(i.tailMode){case"hidden":s=i.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i.tail=null:l.sibling=null;break;case"collapsed":l=i.tail;for(var c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function Yn(i){var s=i.alternate!==null&&i.alternate.child===i.child,l=0,c=0;if(s)for(var d=i.child;d!==null;)l|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=i,d=d.sibling;else for(d=i.child;d!==null;)l|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=i,d=d.sibling;return i.subtreeFlags|=c,i.childLanes=l,s}function dS(i,s,l){var c=s.pendingProps;switch(Id(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yn(s),null;case 1:return ci(s.type)&&qu(),Yn(s),null;case 3:return c=s.stateNode,sa(),Zt(ui),Zt(Xn),jd(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(i===null||i.child===null)&&(Ju(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,nr!==null&&(Eh(nr),nr=null))),fh(i,s),Yn(s),null;case 5:Wd(s);var d=ro(Ll.current);if(l=s.type,i!==null&&s.stateNode!=null)O_(i,s,l,c,d),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!c){if(s.stateNode===null)throw Error(n(166));return Yn(s),null}if(i=ro(vr.current),Ju(s)){c=s.stateNode,l=s.type;var m=s.memoizedProps;switch(c[_r]=s,c[Al]=m,i=(s.mode&1)!==0,l){case"dialog":$t("cancel",c),$t("close",c);break;case"iframe":case"object":case"embed":$t("load",c);break;case"video":case"audio":for(d=0;d<Ml.length;d++)$t(Ml[d],c);break;case"source":$t("error",c);break;case"img":case"image":case"link":$t("error",c),$t("load",c);break;case"details":$t("toggle",c);break;case"input":ht(c,m),$t("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},$t("invalid",c);break;case"textarea":P(c,m),$t("invalid",c)}Xe(l,m),d=null;for(var E in m)if(m.hasOwnProperty(E)){var L=m[E];E==="children"?typeof L=="string"?c.textContent!==L&&(m.suppressHydrationWarning!==!0&&Xu(c.textContent,L,i),d=["children",L]):typeof L=="number"&&c.textContent!==""+L&&(m.suppressHydrationWarning!==!0&&Xu(c.textContent,L,i),d=["children",""+L]):o.hasOwnProperty(E)&&L!=null&&E==="onScroll"&&$t("scroll",c)}switch(l){case"input":vt(c),Ie(c,m,!0);break;case"textarea":vt(c),q(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=ju)}c=d,s.updateQueue=c,c!==null&&(s.flags|=4)}else{E=d.nodeType===9?d:d.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=ae(l)),i==="http://www.w3.org/1999/xhtml"?l==="script"?(i=E.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof c.is=="string"?i=E.createElement(l,{is:c.is}):(i=E.createElement(l),l==="select"&&(E=i,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):i=E.createElementNS(i,l),i[_r]=s,i[Al]=c,F_(i,s,!1,!1),s.stateNode=i;e:{switch(E=be(l,c),l){case"dialog":$t("cancel",i),$t("close",i),d=c;break;case"iframe":case"object":case"embed":$t("load",i),d=c;break;case"video":case"audio":for(d=0;d<Ml.length;d++)$t(Ml[d],i);d=c;break;case"source":$t("error",i),d=c;break;case"img":case"image":case"link":$t("error",i),$t("load",i),d=c;break;case"details":$t("toggle",i),d=c;break;case"input":ht(i,c),d=It(i,c),$t("invalid",i);break;case"option":d=c;break;case"select":i._wrapperState={wasMultiple:!!c.multiple},d=se({},c,{value:void 0}),$t("invalid",i);break;case"textarea":P(i,c),d=Rt(i,c),$t("invalid",i);break;default:d=c}Xe(l,d),L=d;for(m in L)if(L.hasOwnProperty(m)){var O=L[m];m==="style"?Ae(i,O):m==="dangerouslySetInnerHTML"?(O=O?O.__html:void 0,O!=null&&$e(i,O)):m==="children"?typeof O=="string"?(l!=="textarea"||O!=="")&&ye(i,O):typeof O=="number"&&ye(i,""+O):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?O!=null&&m==="onScroll"&&$t("scroll",i):O!=null&&D(i,m,O,E))}switch(l){case"input":vt(i),Ie(i,c,!1);break;case"textarea":vt(i),q(i);break;case"option":c.value!=null&&i.setAttribute("value",""+Ee(c.value));break;case"select":i.multiple=!!c.multiple,m=c.value,m!=null?yt(i,!!c.multiple,m,!1):c.defaultValue!=null&&yt(i,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(i.onclick=ju)}switch(l){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Yn(s),null;case 6:if(i&&s.stateNode!=null)k_(i,s,i.memoizedProps,c);else{if(typeof c!="string"&&s.stateNode===null)throw Error(n(166));if(l=ro(Ll.current),ro(vr.current),Ju(s)){if(c=s.stateNode,l=s.memoizedProps,c[_r]=s,(m=c.nodeValue!==l)&&(i=Ei,i!==null))switch(i.tag){case 3:Xu(c.nodeValue,l,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Xu(c.nodeValue,l,(i.mode&1)!==0)}m&&(s.flags|=4)}else c=(l.nodeType===9?l:l.ownerDocument).createTextNode(c),c[_r]=s,s.stateNode=c}return Yn(s),null;case 13:if(Zt(nn),c=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Qt&&Mi!==null&&(s.mode&1)!==0&&(s.flags&128)===0)H0(),ta(),s.flags|=98560,m=!1;else if(m=Ju(s),c!==null&&c.dehydrated!==null){if(i===null){if(!m)throw Error(n(318));if(m=s.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(n(317));m[_r]=s}else ta(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Yn(s),m=!1}else nr!==null&&(Eh(nr),nr=null),m=!0;if(!m)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(c=c!==null,c!==(i!==null&&i.memoizedState!==null)&&c&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(nn.current&1)!==0?wn===0&&(wn=3):wh())),s.updateQueue!==null&&(s.flags|=4),Yn(s),null);case 4:return sa(),fh(i,s),i===null&&Tl(s.stateNode.containerInfo),Yn(s),null;case 10:return Bd(s.type._context),Yn(s),null;case 17:return ci(s.type)&&qu(),Yn(s),null;case 19:if(Zt(nn),m=s.memoizedState,m===null)return Yn(s),null;if(c=(s.flags&128)!==0,E=m.rendering,E===null)if(c)Fl(m,!1);else{if(wn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(E=sc(i),E!==null){for(s.flags|=128,Fl(m,!1),c=E.updateQueue,c!==null&&(s.updateQueue=c,s.flags|=4),s.subtreeFlags=0,c=l,l=s.child;l!==null;)m=l,i=c,m.flags&=14680066,E=m.alternate,E===null?(m.childLanes=0,m.lanes=i,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=E.childLanes,m.lanes=E.lanes,m.child=E.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=E.memoizedProps,m.memoizedState=E.memoizedState,m.updateQueue=E.updateQueue,m.type=E.type,i=E.dependencies,m.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),l=l.sibling;return Kt(nn,nn.current&1|2),s.child}i=i.sibling}m.tail!==null&&W()>ua&&(s.flags|=128,c=!0,Fl(m,!1),s.lanes=4194304)}else{if(!c)if(i=sc(E),i!==null){if(s.flags|=128,c=!0,l=i.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),Fl(m,!0),m.tail===null&&m.tailMode==="hidden"&&!E.alternate&&!Qt)return Yn(s),null}else 2*W()-m.renderingStartTime>ua&&l!==1073741824&&(s.flags|=128,c=!0,Fl(m,!1),s.lanes=4194304);m.isBackwards?(E.sibling=s.child,s.child=E):(l=m.last,l!==null?l.sibling=E:s.child=E,m.last=E)}return m.tail!==null?(s=m.tail,m.rendering=s,m.tail=s.sibling,m.renderingStartTime=W(),s.sibling=null,l=nn.current,Kt(nn,c?l&1|2:l&1),s):(Yn(s),null);case 22:case 23:return Th(),c=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==c&&(s.flags|=8192),c&&(s.mode&1)!==0?(Ti&1073741824)!==0&&(Yn(s),s.subtreeFlags&6&&(s.flags|=8192)):Yn(s),null;case 24:return null;case 25:return null}throw Error(n(156,s.tag))}function hS(i,s){switch(Id(s),s.tag){case 1:return ci(s.type)&&qu(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return sa(),Zt(ui),Zt(Xn),jd(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Wd(s),null;case 13:if(Zt(nn),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(n(340));ta()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Zt(nn),null;case 4:return sa(),null;case 10:return Bd(s.type._context),null;case 22:case 23:return Th(),null;case 24:return null;default:return null}}var pc=!1,qn=!1,pS=typeof WeakSet=="function"?WeakSet:Set,He=null;function aa(i,s){var l=i.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(c){cn(i,s,c)}else l.current=null}function dh(i,s,l){try{l()}catch(c){cn(i,s,c)}}var B_=!1;function mS(i,s){if(Td=Nu,i=_0(),gd(i)){if("selectionStart"in i)var l={start:i.selectionStart,end:i.selectionEnd};else e:{l=(l=i.ownerDocument)&&l.defaultView||window;var c=l.getSelection&&l.getSelection();if(c&&c.rangeCount!==0){l=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{l.nodeType,m.nodeType}catch{l=null;break e}var E=0,L=-1,O=-1,J=0,_e=0,Se=i,me=null;t:for(;;){for(var Oe;Se!==l||d!==0&&Se.nodeType!==3||(L=E+d),Se!==m||c!==0&&Se.nodeType!==3||(O=E+c),Se.nodeType===3&&(E+=Se.nodeValue.length),(Oe=Se.firstChild)!==null;)me=Se,Se=Oe;for(;;){if(Se===i)break t;if(me===l&&++J===d&&(L=E),me===m&&++_e===c&&(O=E),(Oe=Se.nextSibling)!==null)break;Se=me,me=Se.parentNode}Se=Oe}l=L===-1||O===-1?null:{start:L,end:O}}else l=null}l=l||{start:0,end:0}}else l=null;for(wd={focusedElem:i,selectionRange:l},Nu=!1,He=s;He!==null;)if(s=He,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,He=i;else for(;He!==null;){s=He;try{var Ye=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var Ze=Ye.memoizedProps,pn=Ye.memoizedState,Y=s.stateNode,G=Y.getSnapshotBeforeUpdate(s.elementType===s.type?Ze:ir(s.type,Ze),pn);Y.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var $=s.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Te){cn(s,s.return,Te)}if(i=s.sibling,i!==null){i.return=s.return,He=i;break}He=s.return}return Ye=B_,B_=!1,Ye}function Ol(i,s,l){var c=s.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&i)===i){var m=d.destroy;d.destroy=void 0,m!==void 0&&dh(s,l,m)}d=d.next}while(d!==c)}}function mc(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&i)===i){var c=l.create;l.destroy=c()}l=l.next}while(l!==s)}}function hh(i){var s=i.ref;if(s!==null){var l=i.stateNode;i.tag,i=l,typeof s=="function"?s(i):s.current=i}}function z_(i){var s=i.alternate;s!==null&&(i.alternate=null,z_(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[_r],delete s[Al],delete s[bd],delete s[Z3],delete s[Q3])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function H_(i){return i.tag===5||i.tag===3||i.tag===4}function V_(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||H_(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function ph(i,s,l){var c=i.tag;if(c===5||c===6)i=i.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(i,s):l.insertBefore(i,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(i,l)):(s=l,s.appendChild(i)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=ju));else if(c!==4&&(i=i.child,i!==null))for(ph(i,s,l),i=i.sibling;i!==null;)ph(i,s,l),i=i.sibling}function mh(i,s,l){var c=i.tag;if(c===5||c===6)i=i.stateNode,s?l.insertBefore(i,s):l.appendChild(i);else if(c!==4&&(i=i.child,i!==null))for(mh(i,s,l),i=i.sibling;i!==null;)mh(i,s,l),i=i.sibling}var Bn=null,rr=!1;function Ts(i,s,l){for(l=l.child;l!==null;)G_(i,s,l),l=l.sibling}function G_(i,s,l){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Je,l)}catch{}switch(l.tag){case 5:qn||aa(l,s);case 6:var c=Bn,d=rr;Bn=null,Ts(i,s,l),Bn=c,rr=d,Bn!==null&&(rr?(i=Bn,l=l.stateNode,i.nodeType===8?i.parentNode.removeChild(l):i.removeChild(l)):Bn.removeChild(l.stateNode));break;case 18:Bn!==null&&(rr?(i=Bn,l=l.stateNode,i.nodeType===8?Cd(i.parentNode,l):i.nodeType===1&&Cd(i,l),ml(i)):Cd(Bn,l.stateNode));break;case 4:c=Bn,d=rr,Bn=l.stateNode.containerInfo,rr=!0,Ts(i,s,l),Bn=c,rr=d;break;case 0:case 11:case 14:case 15:if(!qn&&(c=l.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,E=m.destroy;m=m.tag,E!==void 0&&((m&2)!==0||(m&4)!==0)&&dh(l,s,E),d=d.next}while(d!==c)}Ts(i,s,l);break;case 1:if(!qn&&(aa(l,s),c=l.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=l.memoizedProps,c.state=l.memoizedState,c.componentWillUnmount()}catch(L){cn(l,s,L)}Ts(i,s,l);break;case 21:Ts(i,s,l);break;case 22:l.mode&1?(qn=(c=qn)||l.memoizedState!==null,Ts(i,s,l),qn=c):Ts(i,s,l);break;default:Ts(i,s,l)}}function W_(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var l=i.stateNode;l===null&&(l=i.stateNode=new pS),s.forEach(function(c){var d=TS.bind(null,i,c);l.has(c)||(l.add(c),c.then(d,d))})}}function sr(i,s){var l=s.deletions;if(l!==null)for(var c=0;c<l.length;c++){var d=l[c];try{var m=i,E=s,L=E;e:for(;L!==null;){switch(L.tag){case 5:Bn=L.stateNode,rr=!1;break e;case 3:Bn=L.stateNode.containerInfo,rr=!0;break e;case 4:Bn=L.stateNode.containerInfo,rr=!0;break e}L=L.return}if(Bn===null)throw Error(n(160));G_(m,E,d),Bn=null,rr=!1;var O=d.alternate;O!==null&&(O.return=null),d.return=null}catch(J){cn(d,s,J)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)X_(s,i),s=s.sibling}function X_(i,s){var l=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(sr(s,i),yr(i),c&4){try{Ol(3,i,i.return),mc(3,i)}catch(Ze){cn(i,i.return,Ze)}try{Ol(5,i,i.return)}catch(Ze){cn(i,i.return,Ze)}}break;case 1:sr(s,i),yr(i),c&512&&l!==null&&aa(l,l.return);break;case 5:if(sr(s,i),yr(i),c&512&&l!==null&&aa(l,l.return),i.flags&32){var d=i.stateNode;try{ye(d,"")}catch(Ze){cn(i,i.return,Ze)}}if(c&4&&(d=i.stateNode,d!=null)){var m=i.memoizedProps,E=l!==null?l.memoizedProps:m,L=i.type,O=i.updateQueue;if(i.updateQueue=null,O!==null)try{L==="input"&&m.type==="radio"&&m.name!=null&&at(d,m),be(L,E);var J=be(L,m);for(E=0;E<O.length;E+=2){var _e=O[E],Se=O[E+1];_e==="style"?Ae(d,Se):_e==="dangerouslySetInnerHTML"?$e(d,Se):_e==="children"?ye(d,Se):D(d,_e,Se,J)}switch(L){case"input":Ge(d,m);break;case"textarea":M(d,m);break;case"select":var me=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Oe=m.value;Oe!=null?yt(d,!!m.multiple,Oe,!1):me!==!!m.multiple&&(m.defaultValue!=null?yt(d,!!m.multiple,m.defaultValue,!0):yt(d,!!m.multiple,m.multiple?[]:"",!1))}d[Al]=m}catch(Ze){cn(i,i.return,Ze)}}break;case 6:if(sr(s,i),yr(i),c&4){if(i.stateNode===null)throw Error(n(162));d=i.stateNode,m=i.memoizedProps;try{d.nodeValue=m}catch(Ze){cn(i,i.return,Ze)}}break;case 3:if(sr(s,i),yr(i),c&4&&l!==null&&l.memoizedState.isDehydrated)try{ml(s.containerInfo)}catch(Ze){cn(i,i.return,Ze)}break;case 4:sr(s,i),yr(i);break;case 13:sr(s,i),yr(i),d=i.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(vh=W())),c&4&&W_(i);break;case 22:if(_e=l!==null&&l.memoizedState!==null,i.mode&1?(qn=(J=qn)||_e,sr(s,i),qn=J):sr(s,i),yr(i),c&8192){if(J=i.memoizedState!==null,(i.stateNode.isHidden=J)&&!_e&&(i.mode&1)!==0)for(He=i,_e=i.child;_e!==null;){for(Se=He=_e;He!==null;){switch(me=He,Oe=me.child,me.tag){case 0:case 11:case 14:case 15:Ol(4,me,me.return);break;case 1:aa(me,me.return);var Ye=me.stateNode;if(typeof Ye.componentWillUnmount=="function"){c=me,l=me.return;try{s=c,Ye.props=s.memoizedProps,Ye.state=s.memoizedState,Ye.componentWillUnmount()}catch(Ze){cn(c,l,Ze)}}break;case 5:aa(me,me.return);break;case 22:if(me.memoizedState!==null){q_(Se);continue}}Oe!==null?(Oe.return=me,He=Oe):q_(Se)}_e=_e.sibling}e:for(_e=null,Se=i;;){if(Se.tag===5){if(_e===null){_e=Se;try{d=Se.stateNode,J?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(L=Se.stateNode,O=Se.memoizedProps.style,E=O!=null&&O.hasOwnProperty("display")?O.display:null,L.style.display=xe("display",E))}catch(Ze){cn(i,i.return,Ze)}}}else if(Se.tag===6){if(_e===null)try{Se.stateNode.nodeValue=J?"":Se.memoizedProps}catch(Ze){cn(i,i.return,Ze)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===i)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===i)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===i)break e;_e===Se&&(_e=null),Se=Se.return}_e===Se&&(_e=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:sr(s,i),yr(i),c&4&&W_(i);break;case 21:break;default:sr(s,i),yr(i)}}function yr(i){var s=i.flags;if(s&2){try{e:{for(var l=i.return;l!==null;){if(H_(l)){var c=l;break e}l=l.return}throw Error(n(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(ye(d,""),c.flags&=-33);var m=V_(i);mh(i,m,d);break;case 3:case 4:var E=c.stateNode.containerInfo,L=V_(i);ph(i,L,E);break;default:throw Error(n(161))}}catch(O){cn(i,i.return,O)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function gS(i,s,l){He=i,j_(i)}function j_(i,s,l){for(var c=(i.mode&1)!==0;He!==null;){var d=He,m=d.child;if(d.tag===22&&c){var E=d.memoizedState!==null||pc;if(!E){var L=d.alternate,O=L!==null&&L.memoizedState!==null||qn;L=pc;var J=qn;if(pc=E,(qn=O)&&!J)for(He=d;He!==null;)E=He,O=E.child,E.tag===22&&E.memoizedState!==null?K_(d):O!==null?(O.return=E,He=O):K_(d);for(;m!==null;)He=m,j_(m),m=m.sibling;He=d,pc=L,qn=J}Y_(i)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,He=m):Y_(i)}}function Y_(i){for(;He!==null;){var s=He;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:qn||mc(5,s);break;case 1:var c=s.stateNode;if(s.flags&4&&!qn)if(l===null)c.componentDidMount();else{var d=s.elementType===s.type?l.memoizedProps:ir(s.type,l.memoizedProps);c.componentDidUpdate(d,l.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=s.updateQueue;m!==null&&q0(s,m,c);break;case 3:var E=s.updateQueue;if(E!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}q0(s,E,l)}break;case 5:var L=s.stateNode;if(l===null&&s.flags&4){l=L;var O=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":O.autoFocus&&l.focus();break;case"img":O.src&&(l.src=O.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var J=s.alternate;if(J!==null){var _e=J.memoizedState;if(_e!==null){var Se=_e.dehydrated;Se!==null&&ml(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}qn||s.flags&512&&hh(s)}catch(me){cn(s,s.return,me)}}if(s===i){He=null;break}if(l=s.sibling,l!==null){l.return=s.return,He=l;break}He=s.return}}function q_(i){for(;He!==null;){var s=He;if(s===i){He=null;break}var l=s.sibling;if(l!==null){l.return=s.return,He=l;break}He=s.return}}function K_(i){for(;He!==null;){var s=He;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{mc(4,s)}catch(O){cn(s,l,O)}break;case 1:var c=s.stateNode;if(typeof c.componentDidMount=="function"){var d=s.return;try{c.componentDidMount()}catch(O){cn(s,d,O)}}var m=s.return;try{hh(s)}catch(O){cn(s,m,O)}break;case 5:var E=s.return;try{hh(s)}catch(O){cn(s,E,O)}}}catch(O){cn(s,s.return,O)}if(s===i){He=null;break}var L=s.sibling;if(L!==null){L.return=s.return,He=L;break}He=s.return}}var _S=Math.ceil,gc=b.ReactCurrentDispatcher,gh=b.ReactCurrentOwner,Gi=b.ReactCurrentBatchConfig,Lt=0,Nn=null,_n=null,zn=0,Ti=0,la=xs(0),wn=0,kl=null,oo=0,_c=0,_h=0,Bl=null,di=null,vh=0,ua=1/0,jr=null,vc=!1,xh=null,ws=null,xc=!1,As=null,yc=0,zl=0,yh=null,Sc=-1,Ec=0;function si(){return(Lt&6)!==0?W():Sc!==-1?Sc:Sc=W()}function Rs(i){return(i.mode&1)===0?1:(Lt&2)!==0&&zn!==0?zn&-zn:eS.transition!==null?(Ec===0&&(Ec=ii()),Ec):(i=wt,i!==0||(i=window.event,i=i===void 0?16:Zg(i.type)),i)}function or(i,s,l,c){if(50<zl)throw zl=0,yh=null,Error(n(185));hn(i,l,c),((Lt&2)===0||i!==Nn)&&(i===Nn&&((Lt&2)===0&&(_c|=l),wn===4&&Cs(i,zn)),hi(i,c),l===1&&Lt===0&&(s.mode&1)===0&&(ua=W()+500,$u&&Ss()))}function hi(i,s){var l=i.callbackNode;Zs(i,s);var c=er(i,i===Nn?zn:0);if(c===0)l!==null&&X(l),i.callbackNode=null,i.callbackPriority=0;else if(s=c&-c,i.callbackPriority!==s){if(l!=null&&X(l),s===1)i.tag===0?J3(Z_.bind(null,i)):F0(Z_.bind(null,i)),K3(function(){(Lt&6)===0&&Ss()}),l=null;else{switch(Gg(c)){case 1:l=Le;break;case 4:l=je;break;case 16:l=Fe;break;case 536870912:l=dt;break;default:l=Fe}l=s1(l,$_.bind(null,i))}i.callbackPriority=s,i.callbackNode=l}}function $_(i,s){if(Sc=-1,Ec=0,(Lt&6)!==0)throw Error(n(327));var l=i.callbackNode;if(ca()&&i.callbackNode!==l)return null;var c=er(i,i===Nn?zn:0);if(c===0)return null;if((c&30)!==0||(c&i.expiredLanes)!==0||s)s=Mc(i,c);else{s=c;var d=Lt;Lt|=2;var m=J_();(Nn!==i||zn!==s)&&(jr=null,ua=W()+500,lo(i,s));do try{yS();break}catch(L){Q_(i,L)}while(!0);kd(),gc.current=m,Lt=d,_n!==null?s=0:(Nn=null,zn=0,s=wn)}if(s!==0){if(s===2&&(d=Yt(i),d!==0&&(c=d,s=Sh(i,d))),s===1)throw l=kl,lo(i,0),Cs(i,c),hi(i,W()),l;if(s===6)Cs(i,c);else{if(d=i.current.alternate,(c&30)===0&&!vS(d)&&(s=Mc(i,c),s===2&&(m=Yt(i),m!==0&&(c=m,s=Sh(i,m))),s===1))throw l=kl,lo(i,0),Cs(i,c),hi(i,W()),l;switch(i.finishedWork=d,i.finishedLanes=c,s){case 0:case 1:throw Error(n(345));case 2:uo(i,di,jr);break;case 3:if(Cs(i,c),(c&130023424)===c&&(s=vh+500-W(),10<s)){if(er(i,0)!==0)break;if(d=i.suspendedLanes,(d&c)!==c){si(),i.pingedLanes|=i.suspendedLanes&d;break}i.timeoutHandle=Rd(uo.bind(null,i,di,jr),s);break}uo(i,di,jr);break;case 4:if(Cs(i,c),(c&4194240)===c)break;for(s=i.eventTimes,d=-1;0<c;){var E=31-bt(c);m=1<<E,E=s[E],E>d&&(d=E),c&=~m}if(c=d,c=W()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*_S(c/1960))-c,10<c){i.timeoutHandle=Rd(uo.bind(null,i,di,jr),c);break}uo(i,di,jr);break;case 5:uo(i,di,jr);break;default:throw Error(n(329))}}}return hi(i,W()),i.callbackNode===l?$_.bind(null,i):null}function Sh(i,s){var l=Bl;return i.current.memoizedState.isDehydrated&&(lo(i,s).flags|=256),i=Mc(i,s),i!==2&&(s=di,di=l,s!==null&&Eh(s)),i}function Eh(i){di===null?di=i:di.push.apply(di,i)}function vS(i){for(var s=i;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var c=0;c<l.length;c++){var d=l[c],m=d.getSnapshot;d=d.value;try{if(!tr(m(),d))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Cs(i,s){for(s&=~_h,s&=~_c,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var l=31-bt(s),c=1<<l;i[l]=-1,s&=~c}}function Z_(i){if((Lt&6)!==0)throw Error(n(327));ca();var s=er(i,0);if((s&1)===0)return hi(i,W()),null;var l=Mc(i,s);if(i.tag!==0&&l===2){var c=Yt(i);c!==0&&(s=c,l=Sh(i,c))}if(l===1)throw l=kl,lo(i,0),Cs(i,s),hi(i,W()),l;if(l===6)throw Error(n(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,uo(i,di,jr),hi(i,W()),null}function Mh(i,s){var l=Lt;Lt|=1;try{return i(s)}finally{Lt=l,Lt===0&&(ua=W()+500,$u&&Ss())}}function ao(i){As!==null&&As.tag===0&&(Lt&6)===0&&ca();var s=Lt;Lt|=1;var l=Gi.transition,c=wt;try{if(Gi.transition=null,wt=1,i)return i()}finally{wt=c,Gi.transition=l,Lt=s,(Lt&6)===0&&Ss()}}function Th(){Ti=la.current,Zt(la)}function lo(i,s){i.finishedWork=null,i.finishedLanes=0;var l=i.timeoutHandle;if(l!==-1&&(i.timeoutHandle=-1,q3(l)),_n!==null)for(l=_n.return;l!==null;){var c=l;switch(Id(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&qu();break;case 3:sa(),Zt(ui),Zt(Xn),jd();break;case 5:Wd(c);break;case 4:sa();break;case 13:Zt(nn);break;case 19:Zt(nn);break;case 10:Bd(c.type._context);break;case 22:case 23:Th()}l=l.return}if(Nn=i,_n=i=bs(i.current,null),zn=Ti=s,wn=0,kl=null,_h=_c=oo=0,di=Bl=null,io!==null){for(s=0;s<io.length;s++)if(l=io[s],c=l.interleaved,c!==null){l.interleaved=null;var d=c.next,m=l.pending;if(m!==null){var E=m.next;m.next=d,c.next=E}l.pending=c}io=null}return i}function Q_(i,s){do{var l=_n;try{if(kd(),oc.current=cc,ac){for(var c=rn.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}ac=!1}if(so=0,In=Tn=rn=null,Dl=!1,Il=0,gh.current=null,l===null||l.return===null){wn=1,kl=s,_n=null;break}e:{var m=i,E=l.return,L=l,O=s;if(s=zn,L.flags|=32768,O!==null&&typeof O=="object"&&typeof O.then=="function"){var J=O,_e=L,Se=_e.tag;if((_e.mode&1)===0&&(Se===0||Se===11||Se===15)){var me=_e.alternate;me?(_e.updateQueue=me.updateQueue,_e.memoizedState=me.memoizedState,_e.lanes=me.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Oe=M_(E);if(Oe!==null){Oe.flags&=-257,T_(Oe,E,L,m,s),Oe.mode&1&&E_(m,J,s),s=Oe,O=J;var Ye=s.updateQueue;if(Ye===null){var Ze=new Set;Ze.add(O),s.updateQueue=Ze}else Ye.add(O);break e}else{if((s&1)===0){E_(m,J,s),wh();break e}O=Error(n(426))}}else if(Qt&&L.mode&1){var pn=M_(E);if(pn!==null){(pn.flags&65536)===0&&(pn.flags|=256),T_(pn,E,L,m,s),Fd(oa(O,L));break e}}m=O=oa(O,L),wn!==4&&(wn=2),Bl===null?Bl=[m]:Bl.push(m),m=E;do{switch(m.tag){case 3:m.flags|=65536,s&=-s,m.lanes|=s;var Y=y_(m,O,s);Y0(m,Y);break e;case 1:L=O;var G=m.type,$=m.stateNode;if((m.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(ws===null||!ws.has($)))){m.flags|=65536,s&=-s,m.lanes|=s;var Te=S_(m,L,s);Y0(m,Te);break e}}m=m.return}while(m!==null)}t1(l)}catch(Qe){s=Qe,_n===l&&l!==null&&(_n=l=l.return);continue}break}while(!0)}function J_(){var i=gc.current;return gc.current=cc,i===null?cc:i}function wh(){(wn===0||wn===3||wn===2)&&(wn=4),Nn===null||(oo&268435455)===0&&(_c&268435455)===0||Cs(Nn,zn)}function Mc(i,s){var l=Lt;Lt|=2;var c=J_();(Nn!==i||zn!==s)&&(jr=null,lo(i,s));do try{xS();break}catch(d){Q_(i,d)}while(!0);if(kd(),Lt=l,gc.current=c,_n!==null)throw Error(n(261));return Nn=null,zn=0,wn}function xS(){for(;_n!==null;)e1(_n)}function yS(){for(;_n!==null&&!ne();)e1(_n)}function e1(i){var s=r1(i.alternate,i,Ti);i.memoizedProps=i.pendingProps,s===null?t1(i):_n=s,gh.current=null}function t1(i){var s=i;do{var l=s.alternate;if(i=s.return,(s.flags&32768)===0){if(l=dS(l,s,Ti),l!==null){_n=l;return}}else{if(l=hS(l,s),l!==null){l.flags&=32767,_n=l;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{wn=6,_n=null;return}}if(s=s.sibling,s!==null){_n=s;return}_n=s=i}while(s!==null);wn===0&&(wn=5)}function uo(i,s,l){var c=wt,d=Gi.transition;try{Gi.transition=null,wt=1,SS(i,s,l,c)}finally{Gi.transition=d,wt=c}return null}function SS(i,s,l,c){do ca();while(As!==null);if((Lt&6)!==0)throw Error(n(327));l=i.finishedWork;var d=i.finishedLanes;if(l===null)return null;if(i.finishedWork=null,i.finishedLanes=0,l===i.current)throw Error(n(177));i.callbackNode=null,i.callbackPriority=0;var m=l.lanes|l.childLanes;if(Wn(i,m),i===Nn&&(_n=Nn=null,zn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||xc||(xc=!0,s1(Fe,function(){return ca(),null})),m=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||m){m=Gi.transition,Gi.transition=null;var E=wt;wt=1;var L=Lt;Lt|=4,gh.current=null,mS(i,l),X_(l,i),H3(wd),Nu=!!Td,wd=Td=null,i.current=l,gS(l),ie(),Lt=L,wt=E,Gi.transition=m}else i.current=l;if(xc&&(xc=!1,As=i,yc=d),m=i.pendingLanes,m===0&&(ws=null),Bt(l.stateNode),hi(i,W()),s!==null)for(c=i.onRecoverableError,l=0;l<s.length;l++)d=s[l],c(d.value,{componentStack:d.stack,digest:d.digest});if(vc)throw vc=!1,i=xh,xh=null,i;return(yc&1)!==0&&i.tag!==0&&ca(),m=i.pendingLanes,(m&1)!==0?i===yh?zl++:(zl=0,yh=i):zl=0,Ss(),null}function ca(){if(As!==null){var i=Gg(yc),s=Gi.transition,l=wt;try{if(Gi.transition=null,wt=16>i?16:i,As===null)var c=!1;else{if(i=As,As=null,yc=0,(Lt&6)!==0)throw Error(n(331));var d=Lt;for(Lt|=4,He=i.current;He!==null;){var m=He,E=m.child;if((He.flags&16)!==0){var L=m.deletions;if(L!==null){for(var O=0;O<L.length;O++){var J=L[O];for(He=J;He!==null;){var _e=He;switch(_e.tag){case 0:case 11:case 15:Ol(8,_e,m)}var Se=_e.child;if(Se!==null)Se.return=_e,He=Se;else for(;He!==null;){_e=He;var me=_e.sibling,Oe=_e.return;if(z_(_e),_e===J){He=null;break}if(me!==null){me.return=Oe,He=me;break}He=Oe}}}var Ye=m.alternate;if(Ye!==null){var Ze=Ye.child;if(Ze!==null){Ye.child=null;do{var pn=Ze.sibling;Ze.sibling=null,Ze=pn}while(Ze!==null)}}He=m}}if((m.subtreeFlags&2064)!==0&&E!==null)E.return=m,He=E;else e:for(;He!==null;){if(m=He,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Ol(9,m,m.return)}var Y=m.sibling;if(Y!==null){Y.return=m.return,He=Y;break e}He=m.return}}var G=i.current;for(He=G;He!==null;){E=He;var $=E.child;if((E.subtreeFlags&2064)!==0&&$!==null)$.return=E,He=$;else e:for(E=G;He!==null;){if(L=He,(L.flags&2048)!==0)try{switch(L.tag){case 0:case 11:case 15:mc(9,L)}}catch(Qe){cn(L,L.return,Qe)}if(L===E){He=null;break e}var Te=L.sibling;if(Te!==null){Te.return=L.return,He=Te;break e}He=L.return}}if(Lt=d,Ss(),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Je,i)}catch{}c=!0}return c}finally{wt=l,Gi.transition=s}}return!1}function n1(i,s,l){s=oa(l,s),s=y_(i,s,1),i=Ms(i,s,1),s=si(),i!==null&&(hn(i,1,s),hi(i,s))}function cn(i,s,l){if(i.tag===3)n1(i,i,l);else for(;s!==null;){if(s.tag===3){n1(s,i,l);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ws===null||!ws.has(c))){i=oa(l,i),i=S_(s,i,1),s=Ms(s,i,1),i=si(),s!==null&&(hn(s,1,i),hi(s,i));break}}s=s.return}}function ES(i,s,l){var c=i.pingCache;c!==null&&c.delete(s),s=si(),i.pingedLanes|=i.suspendedLanes&l,Nn===i&&(zn&l)===l&&(wn===4||wn===3&&(zn&130023424)===zn&&500>W()-vh?lo(i,0):_h|=l),hi(i,s)}function i1(i,s){s===0&&((i.mode&1)===0?s=1:(s=Tt,Tt<<=1,(Tt&130023424)===0&&(Tt=4194304)));var l=si();i=Gr(i,s),i!==null&&(hn(i,s,l),hi(i,l))}function MS(i){var s=i.memoizedState,l=0;s!==null&&(l=s.retryLane),i1(i,l)}function TS(i,s){var l=0;switch(i.tag){case 13:var c=i.stateNode,d=i.memoizedState;d!==null&&(l=d.retryLane);break;case 19:c=i.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(s),i1(i,l)}var r1;r1=function(i,s,l){if(i!==null)if(i.memoizedProps!==s.pendingProps||ui.current)fi=!0;else{if((i.lanes&l)===0&&(s.flags&128)===0)return fi=!1,fS(i,s,l);fi=(i.flags&131072)!==0}else fi=!1,Qt&&(s.flags&1048576)!==0&&O0(s,Qu,s.index);switch(s.lanes=0,s.tag){case 2:var c=s.type;hc(i,s),i=s.pendingProps;var d=Qo(s,Xn.current);ra(s,l),d=Kd(null,s,c,i,d,l);var m=$d();return s.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,ci(c)?(m=!0,Ku(s)):m=!1,s.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Vd(s),d.updater=fc,s.stateNode=d,d._reactInternals=s,nh(s,c,i,l),s=oh(null,s,c,!0,m,l)):(s.tag=0,Qt&&m&&Dd(s),ri(null,s,d,l),s=s.child),s;case 16:c=s.elementType;e:{switch(hc(i,s),i=s.pendingProps,d=c._init,c=d(c._payload),s.type=c,d=s.tag=AS(c),i=ir(c,i),d){case 0:s=sh(null,s,c,i,l);break e;case 1:s=P_(null,s,c,i,l);break e;case 11:s=w_(null,s,c,i,l);break e;case 14:s=A_(null,s,c,ir(c.type,i),l);break e}throw Error(n(306,c,""))}return s;case 0:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:ir(c,d),sh(i,s,c,d,l);case 1:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:ir(c,d),P_(i,s,c,d,l);case 3:e:{if(L_(s),i===null)throw Error(n(387));c=s.pendingProps,m=s.memoizedState,d=m.element,j0(i,s),rc(s,c,null,l);var E=s.memoizedState;if(c=E.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},s.updateQueue.baseState=m,s.memoizedState=m,s.flags&256){d=oa(Error(n(423)),s),s=D_(i,s,c,l,d);break e}else if(c!==d){d=oa(Error(n(424)),s),s=D_(i,s,c,l,d);break e}else for(Mi=vs(s.stateNode.containerInfo.firstChild),Ei=s,Qt=!0,nr=null,l=W0(s,null,c,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ta(),c===d){s=Xr(i,s,l);break e}ri(i,s,c,l)}s=s.child}return s;case 5:return K0(s),i===null&&Ud(s),c=s.type,d=s.pendingProps,m=i!==null?i.memoizedProps:null,E=d.children,Ad(c,d)?E=null:m!==null&&Ad(c,m)&&(s.flags|=32),b_(i,s),ri(i,s,E,l),s.child;case 6:return i===null&&Ud(s),null;case 13:return I_(i,s,l);case 4:return Gd(s,s.stateNode.containerInfo),c=s.pendingProps,i===null?s.child=na(s,null,c,l):ri(i,s,c,l),s.child;case 11:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:ir(c,d),w_(i,s,c,d,l);case 7:return ri(i,s,s.pendingProps,l),s.child;case 8:return ri(i,s,s.pendingProps.children,l),s.child;case 12:return ri(i,s,s.pendingProps.children,l),s.child;case 10:e:{if(c=s.type._context,d=s.pendingProps,m=s.memoizedProps,E=d.value,Kt(tc,c._currentValue),c._currentValue=E,m!==null)if(tr(m.value,E)){if(m.children===d.children&&!ui.current){s=Xr(i,s,l);break e}}else for(m=s.child,m!==null&&(m.return=s);m!==null;){var L=m.dependencies;if(L!==null){E=m.child;for(var O=L.firstContext;O!==null;){if(O.context===c){if(m.tag===1){O=Wr(-1,l&-l),O.tag=2;var J=m.updateQueue;if(J!==null){J=J.shared;var _e=J.pending;_e===null?O.next=O:(O.next=_e.next,_e.next=O),J.pending=O}}m.lanes|=l,O=m.alternate,O!==null&&(O.lanes|=l),zd(m.return,l,s),L.lanes|=l;break}O=O.next}}else if(m.tag===10)E=m.type===s.type?null:m.child;else if(m.tag===18){if(E=m.return,E===null)throw Error(n(341));E.lanes|=l,L=E.alternate,L!==null&&(L.lanes|=l),zd(E,l,s),E=m.sibling}else E=m.child;if(E!==null)E.return=m;else for(E=m;E!==null;){if(E===s){E=null;break}if(m=E.sibling,m!==null){m.return=E.return,E=m;break}E=E.return}m=E}ri(i,s,d.children,l),s=s.child}return s;case 9:return d=s.type,c=s.pendingProps.children,ra(s,l),d=Hi(d),c=c(d),s.flags|=1,ri(i,s,c,l),s.child;case 14:return c=s.type,d=ir(c,s.pendingProps),d=ir(c.type,d),A_(i,s,c,d,l);case 15:return R_(i,s,s.type,s.pendingProps,l);case 17:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:ir(c,d),hc(i,s),s.tag=1,ci(c)?(i=!0,Ku(s)):i=!1,ra(s,l),v_(s,c,d),nh(s,c,d,l),oh(null,s,c,!0,i,l);case 19:return U_(i,s,l);case 22:return C_(i,s,l)}throw Error(n(156,s.tag))};function s1(i,s){return w(i,s)}function wS(i,s,l,c){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wi(i,s,l,c){return new wS(i,s,l,c)}function Ah(i){return i=i.prototype,!(!i||!i.isReactComponent)}function AS(i){if(typeof i=="function")return Ah(i)?1:0;if(i!=null){if(i=i.$$typeof,i===Q)return 11;if(i===le)return 14}return 2}function bs(i,s){var l=i.alternate;return l===null?(l=Wi(i.tag,s,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=s,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&14680064,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,s=i.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l}function Tc(i,s,l,c,d,m){var E=2;if(c=i,typeof i=="function")Ah(i)&&(E=1);else if(typeof i=="string")E=5;else e:switch(i){case k:return co(l.children,d,m,s);case j:E=8,d|=8;break;case C:return i=Wi(12,l,s,d|2),i.elementType=C,i.lanes=m,i;case te:return i=Wi(13,l,s,d),i.elementType=te,i.lanes=m,i;case he:return i=Wi(19,l,s,d),i.elementType=he,i.lanes=m,i;case ce:return wc(l,d,m,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case R:E=10;break e;case V:E=9;break e;case Q:E=11;break e;case le:E=14;break e;case de:E=16,c=null;break e}throw Error(n(130,i==null?i:typeof i,""))}return s=Wi(E,l,s,d),s.elementType=i,s.type=c,s.lanes=m,s}function co(i,s,l,c){return i=Wi(7,i,c,s),i.lanes=l,i}function wc(i,s,l,c){return i=Wi(22,i,c,s),i.elementType=ce,i.lanes=l,i.stateNode={isHidden:!1},i}function Rh(i,s,l){return i=Wi(6,i,null,s),i.lanes=l,i}function Ch(i,s,l){return s=Wi(4,i.children!==null?i.children:[],i.key,s),s.lanes=l,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function RS(i,s,l,c,d){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gn(0),this.expirationTimes=Gn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gn(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function bh(i,s,l,c,d,m,E,L,O){return i=new RS(i,s,l,L,O),s===1?(s=1,m===!0&&(s|=8)):s=0,m=Wi(3,null,null,s),i.current=m,m.stateNode=i,m.memoizedState={element:c,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vd(m),i}function CS(i,s,l){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:c==null?null:""+c,children:i,containerInfo:s,implementation:l}}function o1(i){if(!i)return ys;i=i._reactInternals;e:{if(kr(i)!==i||i.tag!==1)throw Error(n(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(ci(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(n(171))}if(i.tag===1){var l=i.type;if(ci(l))return N0(i,l,s)}return s}function a1(i,s,l,c,d,m,E,L,O){return i=bh(l,c,!0,i,d,m,E,L,O),i.context=o1(null),l=i.current,c=si(),d=Rs(l),m=Wr(c,d),m.callback=s??null,Ms(l,m,d),i.current.lanes=d,hn(i,d,c),hi(i,c),i}function Ac(i,s,l,c){var d=s.current,m=si(),E=Rs(d);return l=o1(l),s.context===null?s.context=l:s.pendingContext=l,s=Wr(m,E),s.payload={element:i},c=c===void 0?null:c,c!==null&&(s.callback=c),i=Ms(d,s,E),i!==null&&(or(i,d,E,m),ic(i,d,E)),E}function Rc(i){return i=i.current,i.child?(i.child.tag===5,i.child.stateNode):null}function l1(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<s?l:s}}function Ph(i,s){l1(i,s),(i=i.alternate)&&l1(i,s)}function bS(){return null}var u1=typeof reportError=="function"?reportError:function(i){console.error(i)};function Lh(i){this._internalRoot=i}Cc.prototype.render=Lh.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(n(409));Ac(i,s,null,null)},Cc.prototype.unmount=Lh.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;ao(function(){Ac(null,i,null,null)}),s[Br]=null}};function Cc(i){this._internalRoot=i}Cc.prototype.unstable_scheduleHydration=function(i){if(i){var s=jg();i={blockedOn:null,target:i,priority:s};for(var l=0;l<ms.length&&s!==0&&s<ms[l].priority;l++);ms.splice(l,0,i),l===0&&Kg(i)}};function Dh(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function bc(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function c1(){}function PS(i,s,l,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var J=Rc(E);m.call(J)}}var E=a1(s,c,i,0,null,!1,!1,"",c1);return i._reactRootContainer=E,i[Br]=E.current,Tl(i.nodeType===8?i.parentNode:i),ao(),E}for(;d=i.lastChild;)i.removeChild(d);if(typeof c=="function"){var L=c;c=function(){var J=Rc(O);L.call(J)}}var O=bh(i,0,!1,null,null,!1,!1,"",c1);return i._reactRootContainer=O,i[Br]=O.current,Tl(i.nodeType===8?i.parentNode:i),ao(function(){Ac(s,O,l,c)}),O}function Pc(i,s,l,c,d){var m=l._reactRootContainer;if(m){var E=m;if(typeof d=="function"){var L=d;d=function(){var O=Rc(E);L.call(O)}}Ac(s,E,i,d)}else E=PS(l,s,i,d,c);return Rc(E)}Wg=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var l=Mn(s.pendingLanes);l!==0&&(Qs(s,l|1),hi(s,W()),(Lt&6)===0&&(ua=W()+500,Ss()))}break;case 13:ao(function(){var c=Gr(i,1);if(c!==null){var d=si();or(c,i,1,d)}}),Ph(i,1)}},id=function(i){if(i.tag===13){var s=Gr(i,134217728);if(s!==null){var l=si();or(s,i,134217728,l)}Ph(i,134217728)}},Xg=function(i){if(i.tag===13){var s=Rs(i),l=Gr(i,s);if(l!==null){var c=si();or(l,i,s,c)}Ph(i,s)}},jg=function(){return wt},Yg=function(i,s){var l=wt;try{return wt=i,s()}finally{wt=l}},ve=function(i,s,l){switch(s){case"input":if(Ge(i,l),s=l.name,l.type==="radio"&&s!=null){for(l=i;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var c=l[s];if(c!==i&&c.form===i.form){var d=Yu(c);if(!d)throw Error(n(90));un(c),Ge(c,d)}}}break;case"textarea":M(i,l);break;case"select":s=l.value,s!=null&&yt(i,!!l.multiple,s,!1)}},xt=Mh,zt=ao;var LS={usingClientEntryPoint:!1,Events:[Rl,$o,Yu,pe,Ke,Mh]},Hl={findFiberByHostInstance:Js,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DS={bundleType:Hl.bundleType,version:Hl.version,rendererPackageName:Hl.rendererPackageName,rendererConfig:Hl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Pu(i),i===null?null:i.stateNode},findFiberByHostInstance:Hl.findFiberByHostInstance||bS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lc.isDisabled&&Lc.supportsFiber)try{Je=Lc.inject(DS),mt=Lc}catch{}}return pi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LS,pi.createPortal=function(i,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Dh(s))throw Error(n(200));return CS(i,s,null,l)},pi.createRoot=function(i,s){if(!Dh(i))throw Error(n(299));var l=!1,c="",d=u1;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(c=s.identifierPrefix),s.onRecoverableError!==void 0&&(d=s.onRecoverableError)),s=bh(i,1,!1,null,null,l,!1,c,d),i[Br]=s.current,Tl(i.nodeType===8?i.parentNode:i),new Lh(s)},pi.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(n(188)):(i=Object.keys(i).join(","),Error(n(268,i)));return i=Pu(s),i=i===null?null:i.stateNode,i},pi.flushSync=function(i){return ao(i)},pi.hydrate=function(i,s,l){if(!bc(s))throw Error(n(200));return Pc(null,i,s,!0,l)},pi.hydrateRoot=function(i,s,l){if(!Dh(i))throw Error(n(405));var c=l!=null&&l.hydratedSources||null,d=!1,m="",E=u1;if(l!=null&&(l.unstable_strictMode===!0&&(d=!0),l.identifierPrefix!==void 0&&(m=l.identifierPrefix),l.onRecoverableError!==void 0&&(E=l.onRecoverableError)),s=a1(s,null,i,1,l??null,d,!1,m,E),i[Br]=s.current,Tl(i),c)for(i=0;i<c.length;i++)l=c[i],d=l._getVersion,d=d(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,d]:s.mutableSourceEagerHydrationData.push(l,d);return new Cc(s)},pi.render=function(i,s,l){if(!bc(s))throw Error(n(200));return Pc(null,i,s,!1,l)},pi.unmountComponentAtNode=function(i){if(!bc(i))throw Error(n(40));return i._reactRootContainer?(ao(function(){Pc(null,null,i,!1,function(){i._reactRootContainer=null,i[Br]=null})}),!0):!1},pi.unstable_batchedUpdates=Mh,pi.unstable_renderSubtreeIntoContainer=function(i,s,l,c){if(!bc(l))throw Error(n(200));if(i==null||i._reactInternals===void 0)throw Error(n(38));return Pc(i,s,l,!1,c)},pi.version="18.3.1-next-f1338f8080-20240426",pi}var v1;function HS(){if(v1)return Uh.exports;v1=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(e){console.error(e)}}return t(),Uh.exports=zS(),Uh.exports}var x1;function VS(){if(x1)return Dc;x1=1;var t=HS();return Dc.createRoot=t.createRoot,Dc.hydrateRoot=t.hydrateRoot,Dc}var GS=VS();const WS=M2(GS);const Fm="180",XS=0,y1=1,jS=2,T2=1,YS=2,Jr=3,js=0,ai=1,es=2,Gs=0,Pa=1,wp=2,S1=3,E1=4,qS=5,So=100,KS=101,$S=102,ZS=103,QS=104,JS=200,eE=201,tE=202,nE=203,Ap=204,Rp=205,iE=206,rE=207,sE=208,oE=209,aE=210,lE=211,uE=212,cE=213,fE=214,Cp=0,bp=1,Pp=2,Na=3,Lp=4,Dp=5,Ip=6,Np=7,w2=0,dE=1,hE=2,Ws=0,pE=1,mE=2,gE=3,_E=4,vE=5,xE=6,yE=7,A2=300,Ua=301,Fa=302,Up=303,Fp=304,bf=306,Op=1e3,Mo=1001,kp=1002,dr=1003,SE=1004,Ic=1005,Tr=1006,kh=1007,To=1008,rs=1009,R2=1010,C2=1011,iu=1012,Om=1013,Do=1014,ns=1015,du=1016,km=1017,Bm=1018,ru=1020,b2=35902,P2=35899,L2=1021,D2=1022,fr=1023,su=1026,ou=1027,I2=1028,zm=1029,N2=1030,Hm=1031,Vm=1033,cf=33776,ff=33777,df=33778,hf=33779,Bp=35840,zp=35841,Hp=35842,Vp=35843,Gp=36196,Wp=37492,Xp=37496,jp=37808,Yp=37809,qp=37810,Kp=37811,$p=37812,Zp=37813,Qp=37814,Jp=37815,em=37816,tm=37817,nm=37818,im=37819,rm=37820,sm=37821,om=36492,am=36494,lm=36495,um=36283,cm=36284,fm=36285,dm=36286,EE=3200,ME=3201,TE=0,wE=1,zs="",Ki="srgb",Oa="srgb-linear",_f="linear",Gt="srgb",fa=7680,M1=519,AE=512,RE=513,CE=514,U2=515,bE=516,PE=517,LE=518,DE=519,T1=35044,w1="300 es",wr=2e3,vf=2001;class $a{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const a=o.indexOf(n);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const r=n[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let a=0,u=o.length;a<u;a++)o[a].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=Math.PI/180,hm=180/Math.PI;function hu(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Kn[t&255]+Kn[t>>8&255]+Kn[t>>16&255]+Kn[t>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[n&63|128]+Kn[n>>8&255]+"-"+Kn[n>>16&255]+Kn[n>>24&255]+Kn[r&255]+Kn[r>>8&255]+Kn[r>>16&255]+Kn[r>>24&255]).toLowerCase()}function At(t,e,n){return Math.max(e,Math.min(n,t))}function IE(t,e){return(t%e+e)%e}function zh(t,e,n){return(1-n)*t+n*e}function Gl(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function mi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(e=0,n=0){Xt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=At(this.x,e.x,n.x),this.y=At(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=At(this.x,e,n),this.y=At(this.y,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(At(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),a=this.x-e.x,u=this.y-e.y;return this.x=a*r-u*o+e.x,this.y=a*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pu{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,a,u,f){let h=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];const x=a[u+0],S=a[u+1],T=a[u+2],A=a[u+3];if(f===0){e[n+0]=h,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(f===1){e[n+0]=x,e[n+1]=S,e[n+2]=T,e[n+3]=A;return}if(_!==A||h!==x||p!==S||g!==T){let y=1-f;const v=h*x+p*S+g*T+_*A,I=v>=0?1:-1,D=1-v*v;if(D>Number.EPSILON){const B=Math.sqrt(D),F=Math.atan2(B,v*I);y=Math.sin(y*F)/B,f=Math.sin(f*F)/B}const b=f*I;if(h=h*y+x*b,p=p*y+S*b,g=g*y+T*b,_=_*y+A*b,y===1-f){const B=1/Math.sqrt(h*h+p*p+g*g+_*_);h*=B,p*=B,g*=B,_*=B}}e[n]=h,e[n+1]=p,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,o,a,u){const f=r[o],h=r[o+1],p=r[o+2],g=r[o+3],_=a[u],x=a[u+1],S=a[u+2],T=a[u+3];return e[n]=f*T+g*_+h*S-p*x,e[n+1]=h*T+g*x+p*_-f*S,e[n+2]=p*T+g*S+f*x-h*_,e[n+3]=g*T-f*_-h*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,a=e._z,u=e._order,f=Math.cos,h=Math.sin,p=f(r/2),g=f(o/2),_=f(a/2),x=h(r/2),S=h(o/2),T=h(a/2);switch(u){case"XYZ":this._x=x*g*_+p*S*T,this._y=p*S*_-x*g*T,this._z=p*g*T+x*S*_,this._w=p*g*_-x*S*T;break;case"YXZ":this._x=x*g*_+p*S*T,this._y=p*S*_-x*g*T,this._z=p*g*T-x*S*_,this._w=p*g*_+x*S*T;break;case"ZXY":this._x=x*g*_-p*S*T,this._y=p*S*_+x*g*T,this._z=p*g*T+x*S*_,this._w=p*g*_-x*S*T;break;case"ZYX":this._x=x*g*_-p*S*T,this._y=p*S*_+x*g*T,this._z=p*g*T-x*S*_,this._w=p*g*_+x*S*T;break;case"YZX":this._x=x*g*_+p*S*T,this._y=p*S*_+x*g*T,this._z=p*g*T-x*S*_,this._w=p*g*_-x*S*T;break;case"XZY":this._x=x*g*_-p*S*T,this._y=p*S*_-x*g*T,this._z=p*g*T+x*S*_,this._w=p*g*_+x*S*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],a=n[8],u=n[1],f=n[5],h=n[9],p=n[2],g=n[6],_=n[10],x=r+f+_;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-h)*S,this._y=(a-p)*S,this._z=(u-o)*S}else if(r>f&&r>_){const S=2*Math.sqrt(1+r-f-_);this._w=(g-h)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(a+p)/S}else if(f>_){const S=2*Math.sqrt(1+f-r-_);this._w=(a-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(h+g)/S}else{const S=2*Math.sqrt(1+_-r-f);this._w=(u-o)/S,this._x=(a+p)/S,this._y=(h+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,a=e._z,u=e._w,f=n._x,h=n._y,p=n._z,g=n._w;return this._x=r*g+u*f+o*p-a*h,this._y=o*g+u*h+a*f-r*p,this._z=a*g+u*p+r*h-o*f,this._w=u*g-r*f-o*h-a*p,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,o=this._y,a=this._z,u=this._w;let f=u*e._w+r*e._x+o*e._y+a*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=u,this._x=r,this._y=o,this._z=a,this;const h=1-f*f;if(h<=Number.EPSILON){const S=1-n;return this._w=S*u+n*this._w,this._x=S*r+n*this._x,this._y=S*o+n*this._y,this._z=S*a+n*this._z,this.normalize(),this}const p=Math.sqrt(h),g=Math.atan2(p,f),_=Math.sin((1-n)*g)/p,x=Math.sin(n*g)/p;return this._w=u*_+this._w*x,this._x=r*_+this._x*x,this._y=o*_+this._y*x,this._z=a*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,n=0,r=0){K.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(A1.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(A1.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6]*o,this.y=a[1]*n+a[4]*r+a[7]*o,this.z=a[2]*n+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,a=e.elements,u=1/(a[3]*n+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*n+a[4]*r+a[8]*o+a[12])*u,this.y=(a[1]*n+a[5]*r+a[9]*o+a[13])*u,this.z=(a[2]*n+a[6]*r+a[10]*o+a[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,a=e.x,u=e.y,f=e.z,h=e.w,p=2*(u*o-f*r),g=2*(f*n-a*o),_=2*(a*r-u*n);return this.x=n+h*p+u*_-f*g,this.y=r+h*g+f*p-a*_,this.z=o+h*_+a*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*n+a[4]*r+a[8]*o,this.y=a[1]*n+a[5]*r+a[9]*o,this.z=a[2]*n+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=At(this.x,e.x,n.x),this.y=At(this.y,e.y,n.y),this.z=At(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=At(this.x,e,n),this.y=At(this.y,e,n),this.z=At(this.z,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,a=e.z,u=n.x,f=n.y,h=n.z;return this.x=o*h-a*f,this.y=a*u-r*h,this.z=r*f-o*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(At(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hh=new K,A1=new pu;class St{constructor(e,n,r,o,a,u,f,h,p){St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,a,u,f,h,p)}set(e,n,r,o,a,u,f,h,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=n,g[4]=a,g[5]=h,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,a=this.elements,u=r[0],f=r[3],h=r[6],p=r[1],g=r[4],_=r[7],x=r[2],S=r[5],T=r[8],A=o[0],y=o[3],v=o[6],I=o[1],D=o[4],b=o[7],B=o[2],F=o[5],k=o[8];return a[0]=u*A+f*I+h*B,a[3]=u*y+f*D+h*F,a[6]=u*v+f*b+h*k,a[1]=p*A+g*I+_*B,a[4]=p*y+g*D+_*F,a[7]=p*v+g*b+_*k,a[2]=x*A+S*I+T*B,a[5]=x*y+S*D+T*F,a[8]=x*v+S*b+T*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8];return n*u*g-n*f*p-r*a*g+r*f*h+o*a*p-o*u*h}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8],_=g*u-f*p,x=f*h-g*a,S=p*a-u*h,T=n*_+r*x+o*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=_*A,e[1]=(o*p-g*r)*A,e[2]=(f*r-o*u)*A,e[3]=x*A,e[4]=(g*n-o*h)*A,e[5]=(o*a-f*n)*A,e[6]=S*A,e[7]=(r*h-p*n)*A,e[8]=(u*n-r*a)*A,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,a,u,f){const h=Math.cos(a),p=Math.sin(a);return this.set(r*h,r*p,-r*(h*u+p*f)+u+e,-o*p,o*h,-o*(-p*u+h*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(Vh.makeScale(e,n)),this}rotate(e){return this.premultiply(Vh.makeRotation(-e)),this}translate(e,n){return this.premultiply(Vh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Vh=new St;function F2(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function xf(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function NE(){const t=xf("canvas");return t.style.display="block",t}const R1={};function au(t){t in R1||(R1[t]=!0,console.warn(t))}function UE(t,e,n){return new Promise(function(r,o){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:o();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}const C1=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b1=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FE(){const t={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(o,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===Gt&&(o.r=is(o.r),o.g=is(o.g),o.b=is(o.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Gt&&(o.r=La(o.r),o.g=La(o.g),o.b=La(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===zs?_f:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,u){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,a){return au("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(o,a)},toWorkingColorSpace:function(o,a){return au("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(o,a)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[Oa]:{primaries:e,whitePoint:r,transfer:_f,toXYZ:C1,fromXYZ:b1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:e,whitePoint:r,transfer:Gt,toXYZ:C1,fromXYZ:b1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),t}const Ut=FE();function is(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function La(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let da;class OE{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{da===void 0&&(da=xf("canvas")),da.width=e.width,da.height=e.height;const o=da.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=da}return r.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=xf("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let u=0;u<a.length;u++)a[u]=is(a[u]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(is(n[r]/255)*255):n[r]=is(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kE=0;class Gm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=hu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?a.push(Gh(o[u].image)):a.push(Gh(o[u]))}else a=Gh(o);r.url=a}return n||(e.images[this.uuid]=r),r}}function Gh(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?OE.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let BE=0;const Wh=new K;class vi extends $a{constructor(e=vi.DEFAULT_IMAGE,n=vi.DEFAULT_MAPPING,r=Mo,o=Mo,a=Tr,u=To,f=fr,h=rs,p=vi.DEFAULT_ANISOTROPY,g=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=hu(),this.name="",this.source=new Gm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A2)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Op:e.x=e.x-Math.floor(e.x);break;case Mo:e.x=e.x<0?0:1;break;case kp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Op:e.y=e.y-Math.floor(e.y);break;case Mo:e.y=e.y<0?0:1;break;case kp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=A2;vi.DEFAULT_ANISOTROPY=1;class gn{constructor(e=0,n=0,r=0,o=1){gn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,a=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*o+u[12]*a,this.y=u[1]*n+u[5]*r+u[9]*o+u[13]*a,this.z=u[2]*n+u[6]*r+u[10]*o+u[14]*a,this.w=u[3]*n+u[7]*r+u[11]*o+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,a;const h=e.elements,p=h[0],g=h[4],_=h[8],x=h[1],S=h[5],T=h[9],A=h[2],y=h[6],v=h[10];if(Math.abs(g-x)<.01&&Math.abs(_-A)<.01&&Math.abs(T-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(_+A)<.1&&Math.abs(T+y)<.1&&Math.abs(p+S+v-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(p+1)/2,b=(S+1)/2,B=(v+1)/2,F=(g+x)/4,k=(_+A)/4,j=(T+y)/4;return D>b&&D>B?D<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(D),o=F/r,a=k/r):b>B?b<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(b),r=F/o,a=j/o):B<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(B),r=k/a,o=j/a),this.set(r,o,a,n),this}let I=Math.sqrt((y-T)*(y-T)+(_-A)*(_-A)+(x-g)*(x-g));return Math.abs(I)<.001&&(I=1),this.x=(y-T)/I,this.y=(_-A)/I,this.z=(x-g)/I,this.w=Math.acos((p+S+v-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=At(this.x,e.x,n.x),this.y=At(this.y,e.y,n.y),this.z=At(this.z,e.z,n.z),this.w=At(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=At(this.x,e,n),this.y=At(this.y,e,n),this.z=At(this.z,e,n),this.w=At(this.w,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zE extends $a{constructor(e=1,n=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=r.depth,this.scissor=new gn(0,0,e,n),this.scissorTest=!1,this.viewport=new gn(0,0,e,n);const o={width:e,height:n,depth:r.depth},a=new vi(o);this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=a.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const n={minFilter:Tr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},e.textures[n].image);this.textures[n].source=new Gm(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Io extends zE{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class O2 extends vi{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=dr,this.minFilter=dr,this.wrapR=Mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class HE extends vi{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=dr,this.minFilter=dr,this.wrapR=Mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mu{constructor(e=new K(1/0,1/0,1/0),n=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(ar.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(ar.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=ar.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const a=r.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=a.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,ar):ar.fromBufferAttribute(a,u),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Nc.copy(r.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}const o=e.children;for(let a=0,u=o.length;a<u;a++)this.expandByObject(o[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wl),Uc.subVectors(this.max,Wl),ha.subVectors(e.a,Wl),pa.subVectors(e.b,Wl),ma.subVectors(e.c,Wl),Ls.subVectors(pa,ha),Ds.subVectors(ma,pa),fo.subVectors(ha,ma);let n=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-fo.z,fo.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,fo.z,0,-fo.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-fo.y,fo.x,0];return!Xh(n,ha,pa,ma,Uc)||(n=[1,0,0,0,1,0,0,0,1],!Xh(n,ha,pa,ma,Uc))?!1:(Fc.crossVectors(Ls,Ds),n=[Fc.x,Fc.y,Fc.z],Xh(n,ha,pa,ma,Uc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yr=[new K,new K,new K,new K,new K,new K,new K,new K],ar=new K,Nc=new mu,ha=new K,pa=new K,ma=new K,Ls=new K,Ds=new K,fo=new K,Wl=new K,Uc=new K,Fc=new K,ho=new K;function Xh(t,e,n,r,o){for(let a=0,u=t.length-3;a<=u;a+=3){ho.fromArray(t,a);const f=o.x*Math.abs(ho.x)+o.y*Math.abs(ho.y)+o.z*Math.abs(ho.z),h=e.dot(ho),p=n.dot(ho),g=r.dot(ho);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>f)return!1}return!0}const VE=new mu,Xl=new K,jh=new K;class Pf{constructor(e=new K,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):VE.setFromPoints(e).getCenter(r);let o=0;for(let a=0,u=e.length;a<u;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xl.subVectors(e,this.center);const n=Xl.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Xl,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xl.copy(e.center).add(jh)),this.expandByPoint(Xl.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qr=new K,Yh=new K,Oc=new K,Is=new K,qh=new K,kc=new K,Kh=new K;class k2{constructor(e=new K,n=new K(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=qr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,n),qr.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){Yh.copy(e).add(n).multiplyScalar(.5),Oc.copy(n).sub(e).normalize(),Is.copy(this.origin).sub(Yh);const a=e.distanceTo(n)*.5,u=-this.direction.dot(Oc),f=Is.dot(this.direction),h=-Is.dot(Oc),p=Is.lengthSq(),g=Math.abs(1-u*u);let _,x,S,T;if(g>0)if(_=u*h-f,x=u*f-h,T=a*g,_>=0)if(x>=-T)if(x<=T){const A=1/g;_*=A,x*=A,S=_*(_+u*x+2*f)+x*(u*_+x+2*h)+p}else x=a,_=Math.max(0,-(u*x+f)),S=-_*_+x*(x+2*h)+p;else x=-a,_=Math.max(0,-(u*x+f)),S=-_*_+x*(x+2*h)+p;else x<=-T?(_=Math.max(0,-(-u*a+f)),x=_>0?-a:Math.min(Math.max(-a,-h),a),S=-_*_+x*(x+2*h)+p):x<=T?(_=0,x=Math.min(Math.max(-a,-h),a),S=x*(x+2*h)+p):(_=Math.max(0,-(u*a+f)),x=_>0?a:Math.min(Math.max(-a,-h),a),S=-_*_+x*(x+2*h)+p);else x=u>0?-a:a,_=Math.max(0,-(u*x+f)),S=-_*_+x*(x+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Yh).addScaledVector(Oc,x),S}intersectSphere(e,n){qr.subVectors(e.center,this.origin);const r=qr.dot(this.direction),o=qr.dot(qr)-r*r,a=e.radius*e.radius;if(o>a)return null;const u=Math.sqrt(a-o),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,n):this.at(f,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,a,u,f,h;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),g>=0?(a=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(a=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),r>u||a>o||((a>r||isNaN(r))&&(r=a),(u<o||isNaN(o))&&(o=u),_>=0?(f=(e.min.z-x.z)*_,h=(e.max.z-x.z)*_):(f=(e.max.z-x.z)*_,h=(e.min.z-x.z)*_),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,n,r,o,a){qh.subVectors(n,e),kc.subVectors(r,e),Kh.crossVectors(qh,kc);let u=this.direction.dot(Kh),f;if(u>0){if(o)return null;f=1}else if(u<0)f=-1,u=-u;else return null;Is.subVectors(this.origin,e);const h=f*this.direction.dot(kc.crossVectors(Is,kc));if(h<0)return null;const p=f*this.direction.dot(qh.cross(Is));if(p<0||h+p>u)return null;const g=-f*Is.dot(Kh);return g<0?null:this.at(g/u,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(e,n,r,o,a,u,f,h,p,g,_,x,S,T,A,y){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,a,u,f,h,p,g,_,x,S,T,A,y)}set(e,n,r,o,a,u,f,h,p,g,_,x,S,T,A,y){const v=this.elements;return v[0]=e,v[4]=n,v[8]=r,v[12]=o,v[1]=a,v[5]=u,v[9]=f,v[13]=h,v[2]=p,v[6]=g,v[10]=_,v[14]=x,v[3]=S,v[7]=T,v[11]=A,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,o=1/ga.setFromMatrixColumn(e,0).length(),a=1/ga.setFromMatrixColumn(e,1).length(),u=1/ga.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*a,n[5]=r[5]*a,n[6]=r[6]*a,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,a=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(o),p=Math.sin(o),g=Math.cos(a),_=Math.sin(a);if(e.order==="XYZ"){const x=u*g,S=u*_,T=f*g,A=f*_;n[0]=h*g,n[4]=-h*_,n[8]=p,n[1]=S+T*p,n[5]=x-A*p,n[9]=-f*h,n[2]=A-x*p,n[6]=T+S*p,n[10]=u*h}else if(e.order==="YXZ"){const x=h*g,S=h*_,T=p*g,A=p*_;n[0]=x+A*f,n[4]=T*f-S,n[8]=u*p,n[1]=u*_,n[5]=u*g,n[9]=-f,n[2]=S*f-T,n[6]=A+x*f,n[10]=u*h}else if(e.order==="ZXY"){const x=h*g,S=h*_,T=p*g,A=p*_;n[0]=x-A*f,n[4]=-u*_,n[8]=T+S*f,n[1]=S+T*f,n[5]=u*g,n[9]=A-x*f,n[2]=-u*p,n[6]=f,n[10]=u*h}else if(e.order==="ZYX"){const x=u*g,S=u*_,T=f*g,A=f*_;n[0]=h*g,n[4]=T*p-S,n[8]=x*p+A,n[1]=h*_,n[5]=A*p+x,n[9]=S*p-T,n[2]=-p,n[6]=f*h,n[10]=u*h}else if(e.order==="YZX"){const x=u*h,S=u*p,T=f*h,A=f*p;n[0]=h*g,n[4]=A-x*_,n[8]=T*_+S,n[1]=_,n[5]=u*g,n[9]=-f*g,n[2]=-p*g,n[6]=S*_+T,n[10]=x-A*_}else if(e.order==="XZY"){const x=u*h,S=u*p,T=f*h,A=f*p;n[0]=h*g,n[4]=-_,n[8]=p*g,n[1]=x*_+A,n[5]=u*g,n[9]=S*_-T,n[2]=T*_-S,n[6]=f*g,n[10]=A*_+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(GE,e,WE)}lookAt(e,n,r){const o=this.elements;return wi.subVectors(e,n),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Ns.crossVectors(r,wi),Ns.lengthSq()===0&&(Math.abs(r.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Ns.crossVectors(r,wi)),Ns.normalize(),Bc.crossVectors(wi,Ns),o[0]=Ns.x,o[4]=Bc.x,o[8]=wi.x,o[1]=Ns.y,o[5]=Bc.y,o[9]=wi.y,o[2]=Ns.z,o[6]=Bc.z,o[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,a=this.elements,u=r[0],f=r[4],h=r[8],p=r[12],g=r[1],_=r[5],x=r[9],S=r[13],T=r[2],A=r[6],y=r[10],v=r[14],I=r[3],D=r[7],b=r[11],B=r[15],F=o[0],k=o[4],j=o[8],C=o[12],R=o[1],V=o[5],Q=o[9],te=o[13],he=o[2],le=o[6],de=o[10],ce=o[14],H=o[3],ue=o[7],se=o[11],U=o[15];return a[0]=u*F+f*R+h*he+p*H,a[4]=u*k+f*V+h*le+p*ue,a[8]=u*j+f*Q+h*de+p*se,a[12]=u*C+f*te+h*ce+p*U,a[1]=g*F+_*R+x*he+S*H,a[5]=g*k+_*V+x*le+S*ue,a[9]=g*j+_*Q+x*de+S*se,a[13]=g*C+_*te+x*ce+S*U,a[2]=T*F+A*R+y*he+v*H,a[6]=T*k+A*V+y*le+v*ue,a[10]=T*j+A*Q+y*de+v*se,a[14]=T*C+A*te+y*ce+v*U,a[3]=I*F+D*R+b*he+B*H,a[7]=I*k+D*V+b*le+B*ue,a[11]=I*j+D*Q+b*de+B*se,a[15]=I*C+D*te+b*ce+B*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],a=e[12],u=e[1],f=e[5],h=e[9],p=e[13],g=e[2],_=e[6],x=e[10],S=e[14],T=e[3],A=e[7],y=e[11],v=e[15];return T*(+a*h*_-o*p*_-a*f*x+r*p*x+o*f*S-r*h*S)+A*(+n*h*S-n*p*x+a*u*x-o*u*S+o*p*g-a*h*g)+y*(+n*p*_-n*f*S-a*u*_+r*u*S+a*f*g-r*p*g)+v*(-o*f*g-n*h*_+n*f*x+o*u*_-r*u*x+r*h*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],a=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8],_=e[9],x=e[10],S=e[11],T=e[12],A=e[13],y=e[14],v=e[15],I=_*y*p-A*x*p+A*h*S-f*y*S-_*h*v+f*x*v,D=T*x*p-g*y*p-T*h*S+u*y*S+g*h*v-u*x*v,b=g*A*p-T*_*p+T*f*S-u*A*S-g*f*v+u*_*v,B=T*_*h-g*A*h-T*f*x+u*A*x+g*f*y-u*_*y,F=n*I+r*D+o*b+a*B;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/F;return e[0]=I*k,e[1]=(A*x*a-_*y*a-A*o*S+r*y*S+_*o*v-r*x*v)*k,e[2]=(f*y*a-A*h*a+A*o*p-r*y*p-f*o*v+r*h*v)*k,e[3]=(_*h*a-f*x*a-_*o*p+r*x*p+f*o*S-r*h*S)*k,e[4]=D*k,e[5]=(g*y*a-T*x*a+T*o*S-n*y*S-g*o*v+n*x*v)*k,e[6]=(T*h*a-u*y*a-T*o*p+n*y*p+u*o*v-n*h*v)*k,e[7]=(u*x*a-g*h*a+g*o*p-n*x*p-u*o*S+n*h*S)*k,e[8]=b*k,e[9]=(T*_*a-g*A*a-T*r*S+n*A*S+g*r*v-n*_*v)*k,e[10]=(u*A*a-T*f*a+T*r*p-n*A*p-u*r*v+n*f*v)*k,e[11]=(g*f*a-u*_*a-g*r*p+n*_*p+u*r*S-n*f*S)*k,e[12]=B*k,e[13]=(g*A*o-T*_*o+T*r*x-n*A*x-g*r*y+n*_*y)*k,e[14]=(T*f*o-u*A*o-T*r*h+n*A*h+u*r*y-n*f*y)*k,e[15]=(u*_*o-g*f*o+g*r*h-n*_*h-u*r*x+n*f*x)*k,this}scale(e){const n=this.elements,r=e.x,o=e.y,a=e.z;return n[0]*=r,n[4]*=o,n[8]*=a,n[1]*=r,n[5]*=o,n[9]*=a,n[2]*=r,n[6]*=o,n[10]*=a,n[3]*=r,n[7]*=o,n[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),a=1-r,u=e.x,f=e.y,h=e.z,p=a*u,g=a*f;return this.set(p*u+r,p*f-o*h,p*h+o*f,0,p*f+o*h,g*f+r,g*h-o*u,0,p*h-o*f,g*h+o*u,a*h*h+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,a,u){return this.set(1,r,a,0,e,1,u,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,a=n._x,u=n._y,f=n._z,h=n._w,p=a+a,g=u+u,_=f+f,x=a*p,S=a*g,T=a*_,A=u*g,y=u*_,v=f*_,I=h*p,D=h*g,b=h*_,B=r.x,F=r.y,k=r.z;return o[0]=(1-(A+v))*B,o[1]=(S+b)*B,o[2]=(T-D)*B,o[3]=0,o[4]=(S-b)*F,o[5]=(1-(x+v))*F,o[6]=(y+I)*F,o[7]=0,o[8]=(T+D)*k,o[9]=(y-I)*k,o[10]=(1-(x+A))*k,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;let a=ga.set(o[0],o[1],o[2]).length();const u=ga.set(o[4],o[5],o[6]).length(),f=ga.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),e.x=o[12],e.y=o[13],e.z=o[14],lr.copy(this);const p=1/a,g=1/u,_=1/f;return lr.elements[0]*=p,lr.elements[1]*=p,lr.elements[2]*=p,lr.elements[4]*=g,lr.elements[5]*=g,lr.elements[6]*=g,lr.elements[8]*=_,lr.elements[9]*=_,lr.elements[10]*=_,n.setFromRotationMatrix(lr),r.x=a,r.y=u,r.z=f,this}makePerspective(e,n,r,o,a,u,f=wr,h=!1){const p=this.elements,g=2*a/(n-e),_=2*a/(r-o),x=(n+e)/(n-e),S=(r+o)/(r-o);let T,A;if(h)T=a/(u-a),A=u*a/(u-a);else if(f===wr)T=-(u+a)/(u-a),A=-2*u*a/(u-a);else if(f===vf)T=-u/(u-a),A=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,o,a,u,f=wr,h=!1){const p=this.elements,g=2/(n-e),_=2/(r-o),x=-(n+e)/(n-e),S=-(r+o)/(r-o);let T,A;if(h)T=1/(u-a),A=u/(u-a);else if(f===wr)T=-2/(u-a),A=-(u+a)/(u-a);else if(f===vf)T=-1/(u-a),A=-a/(u-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=_,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=T,p[14]=A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const ga=new K,lr=new Sn,GE=new K(0,0,0),WE=new K(1,1,1),Ns=new K,Bc=new K,wi=new K,P1=new Sn,L1=new pu;class ss{constructor(e=0,n=0,r=0,o=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,a=o[0],u=o[4],f=o[8],h=o[1],p=o[5],g=o[9],_=o[2],x=o[6],S=o[10];switch(n){case"XYZ":this._y=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-At(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(At(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-At(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(f,a)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return P1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P1,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return L1.setFromEuler(this),this.setFromQuaternion(L1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class B2{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let XE=0;const D1=new K,_a=new pu,Kr=new Sn,zc=new K,jl=new K,jE=new K,YE=new pu,I1=new K(1,0,0),N1=new K(0,1,0),U1=new K(0,0,1),F1={type:"added"},qE={type:"removed"},va={type:"childadded",child:null},$h={type:"childremoved",child:null};class li extends $a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=hu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=li.DEFAULT_UP.clone();const e=new K,n=new ss,r=new pu,o=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Sn},normalMatrix:{value:new St}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=li.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new B2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return _a.setFromAxisAngle(e,n),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,n){return _a.setFromAxisAngle(e,n),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(I1,e)}rotateY(e){return this.rotateOnAxis(N1,e)}rotateZ(e){return this.rotateOnAxis(U1,e)}translateOnAxis(e,n){return D1.copy(e).applyQuaternion(this.quaternion),this.position.add(D1.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(I1,e)}translateY(e){return this.translateOnAxis(N1,e)}translateZ(e){return this.translateOnAxis(U1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kr.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?zc.copy(e):zc.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kr.lookAt(jl,zc,this.up):Kr.lookAt(zc,jl,this.up),this.quaternion.setFromRotationMatrix(Kr),o&&(Kr.extractRotation(o.matrixWorld),_a.setFromRotationMatrix(Kr),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F1),va.child=e,this.dispatchEvent(va),va.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qE),$h.child=e,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F1),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,e,jE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,YE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const _=h[p];a(e.shapes,_)}else a(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(a(e.materials,this.material[h]));o.material=f}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(a(e.animations,h))}}if(n){const f=u(e.geometries),h=u(e.materials),p=u(e.textures),g=u(e.images),_=u(e.shapes),x=u(e.skeletons),S=u(e.animations),T=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),T.length>0&&(r.nodes=T)}return r.object=o,r;function u(f){const h=[];for(const p in f){const g=f[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}li.DEFAULT_UP=new K(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ur=new K,$r=new K,Zh=new K,Zr=new K,xa=new K,ya=new K,O1=new K,Qh=new K,Jh=new K,ep=new K,tp=new gn,np=new gn,ip=new gn;class cr{constructor(e=new K,n=new K,r=new K){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),ur.subVectors(e,n),o.cross(ur);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,n,r,o,a){ur.subVectors(o,n),$r.subVectors(r,n),Zh.subVectors(e,n);const u=ur.dot(ur),f=ur.dot($r),h=ur.dot(Zh),p=$r.dot($r),g=$r.dot(Zh),_=u*p-f*f;if(_===0)return a.set(0,0,0),null;const x=1/_,S=(p*h-f*g)*x,T=(u*g-f*h)*x;return a.set(1-S-T,T,S)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,Zr)===null?!1:Zr.x>=0&&Zr.y>=0&&Zr.x+Zr.y<=1}static getInterpolation(e,n,r,o,a,u,f,h){return this.getBarycoord(e,n,r,o,Zr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Zr.x),h.addScaledVector(u,Zr.y),h.addScaledVector(f,Zr.z),h)}static getInterpolatedAttribute(e,n,r,o,a,u){return tp.setScalar(0),np.setScalar(0),ip.setScalar(0),tp.fromBufferAttribute(e,n),np.fromBufferAttribute(e,r),ip.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(tp,a.x),u.addScaledVector(np,a.y),u.addScaledVector(ip,a.z),u}static isFrontFacing(e,n,r,o){return ur.subVectors(r,n),$r.subVectors(e,n),ur.cross($r).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ur.subVectors(this.c,this.b),$r.subVectors(this.a,this.b),ur.cross($r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return cr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,a){return cr.getInterpolation(e,this.a,this.b,this.c,n,r,o,a)}containsPoint(e){return cr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,a=this.c;let u,f;xa.subVectors(o,r),ya.subVectors(a,r),Qh.subVectors(e,r);const h=xa.dot(Qh),p=ya.dot(Qh);if(h<=0&&p<=0)return n.copy(r);Jh.subVectors(e,o);const g=xa.dot(Jh),_=ya.dot(Jh);if(g>=0&&_<=g)return n.copy(o);const x=h*_-g*p;if(x<=0&&h>=0&&g<=0)return u=h/(h-g),n.copy(r).addScaledVector(xa,u);ep.subVectors(e,a);const S=xa.dot(ep),T=ya.dot(ep);if(T>=0&&S<=T)return n.copy(a);const A=S*p-h*T;if(A<=0&&p>=0&&T<=0)return f=p/(p-T),n.copy(r).addScaledVector(ya,f);const y=g*T-S*_;if(y<=0&&_-g>=0&&S-T>=0)return O1.subVectors(a,o),f=(_-g)/(_-g+(S-T)),n.copy(o).addScaledVector(O1,f);const v=1/(y+A+x);return u=A*v,f=x*v,n.copy(r).addScaledVector(xa,u).addScaledVector(ya,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const z2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function rp(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ft{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ki){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,n),this}setRGB(e,n,r,o=Ut.workingColorSpace){return this.r=e,this.g=n,this.b=r,Ut.colorSpaceToWorking(this,o),this}setHSL(e,n,r,o=Ut.workingColorSpace){if(e=IE(e,1),n=At(n,0,1),r=At(r,0,1),n===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+n):r+n-r*n,u=2*r-a;this.r=rp(u,a,e+1/3),this.g=rp(u,a,e),this.b=rp(u,a,e-1/3)}return Ut.colorSpaceToWorking(this,o),this}setStyle(e,n=Ki){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ki){const r=z2[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ki){return Ut.workingToColorSpace($n.copy(this),e),Math.round(At($n.r*255,0,255))*65536+Math.round(At($n.g*255,0,255))*256+Math.round(At($n.b*255,0,255))}getHexString(e=Ki){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ut.workingColorSpace){Ut.workingToColorSpace($n.copy(this),n);const r=$n.r,o=$n.g,a=$n.b,u=Math.max(r,o,a),f=Math.min(r,o,a);let h,p;const g=(f+u)/2;if(f===u)h=0,p=0;else{const _=u-f;switch(p=g<=.5?_/(u+f):_/(2-u-f),u){case r:h=(o-a)/_+(o<a?6:0);break;case o:h=(a-r)/_+2;break;case a:h=(r-o)/_+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,n=Ut.workingColorSpace){return Ut.workingToColorSpace($n.copy(this),n),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Ki){Ut.workingToColorSpace($n.copy(this),e);const n=$n.r,r=$n.g,o=$n.b;return e!==Ki?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+n,Us.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Us),e.getHSL(Hc);const r=zh(Us.h,Hc.h,n),o=zh(Us.s,Hc.s,n),a=zh(Us.l,Hc.l,n);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*n+a[3]*r+a[6]*o,this.g=a[1]*n+a[4]*r+a[7]*o,this.b=a[2]*n+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new Ft;Ft.NAMES=z2;let KE=0;class gu extends $a{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=hu(),this.name="",this.type="Material",this.blending=Pa,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ap,this.blendDst=Rp,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Pa&&(r.blending=this.blending),this.side!==js&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ap&&(r.blendSrc=this.blendSrc),this.blendDst!==Rp&&(r.blendDst=this.blendDst),this.blendEquation!==So&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==M1&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(r.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){const u=[];for(const f in a){const h=a[f];delete h.metadata,u.push(h)}return u}if(n){const a=o(e.textures),u=o(e.images);a.length>0&&(r.textures=a),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=n[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wm extends gu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=w2,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vn=new K,Vc=new Xt;let $E=0;class Cr{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$E++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=T1,this.updateRanges=[],this.gpuType=ns,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)Vc.fromBufferAttribute(this,n),Vc.applyMatrix3(e),this.setXY(n,Vc.x,Vc.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix3(e),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix4(e),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)vn.fromBufferAttribute(this,n),vn.applyNormalMatrix(e),this.setXYZ(n,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)vn.fromBufferAttribute(this,n),vn.transformDirection(e),this.setXYZ(n,vn.x,vn.y,vn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Gl(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=mi(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Gl(n,this.array)),n}setX(e,n){return this.normalized&&(n=mi(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Gl(n,this.array)),n}setY(e,n){return this.normalized&&(n=mi(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Gl(n,this.array)),n}setZ(e,n){return this.normalized&&(n=mi(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Gl(n,this.array)),n}setW(e,n){return this.normalized&&(n=mi(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=mi(n,this.array),r=mi(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=mi(n,this.array),r=mi(r,this.array),o=mi(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,a){return e*=this.itemSize,this.normalized&&(n=mi(n,this.array),r=mi(r,this.array),o=mi(o,this.array),a=mi(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==T1&&(e.usage=this.usage),e}}class H2 extends Cr{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class V2 extends Cr{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Pi extends Cr{constructor(e,n,r){super(new Float32Array(e),n,r)}}let ZE=0;const Xi=new Sn,sp=new li,Sa=new K,Ai=new mu,Yl=new mu,Fn=new K;class Lr extends $a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=hu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F2(e)?V2:H2)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new St().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,n,r){return Xi.makeTranslation(e,n,r),this.applyMatrix4(Xi),this}scale(e,n,r){return Xi.makeScale(e,n,r),this.applyMatrix4(Xi),this}lookAt(e){return sp.lookAt(e),sp.updateMatrix(),this.applyMatrix4(sp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,a=e.length;o<a;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Pi(r,3))}else{const r=Math.min(e.length,n.count);for(let o=0;o<r;o++){const a=e[o];n.setXYZ(o,a.x,a.y,a.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mu);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Ai.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pf);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const r=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),n)for(let a=0,u=n.length;a<u;a++){const f=n[a];Yl.setFromBufferAttribute(f),this.morphTargetsRelative?(Fn.addVectors(Ai.min,Yl.min),Ai.expandByPoint(Fn),Fn.addVectors(Ai.max,Yl.max),Ai.expandByPoint(Fn)):(Ai.expandByPoint(Yl.min),Ai.expandByPoint(Yl.max))}Ai.getCenter(r);let o=0;for(let a=0,u=e.count;a<u;a++)Fn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(Fn));if(n)for(let a=0,u=n.length;a<u;a++){const f=n[a],h=this.morphTargetsRelative;for(let p=0,g=f.count;p<g;p++)Fn.fromBufferAttribute(f,p),h&&(Sa.fromBufferAttribute(e,p),Fn.add(Sa)),o=Math.max(o,r.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cr(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),f=[],h=[];for(let j=0;j<r.count;j++)f[j]=new K,h[j]=new K;const p=new K,g=new K,_=new K,x=new Xt,S=new Xt,T=new Xt,A=new K,y=new K;function v(j,C,R){p.fromBufferAttribute(r,j),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,R),x.fromBufferAttribute(a,j),S.fromBufferAttribute(a,C),T.fromBufferAttribute(a,R),g.sub(p),_.sub(p),S.sub(x),T.sub(x);const V=1/(S.x*T.y-T.x*S.y);isFinite(V)&&(A.copy(g).multiplyScalar(T.y).addScaledVector(_,-S.y).multiplyScalar(V),y.copy(_).multiplyScalar(S.x).addScaledVector(g,-T.x).multiplyScalar(V),f[j].add(A),f[C].add(A),f[R].add(A),h[j].add(y),h[C].add(y),h[R].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let j=0,C=I.length;j<C;++j){const R=I[j],V=R.start,Q=R.count;for(let te=V,he=V+Q;te<he;te+=3)v(e.getX(te+0),e.getX(te+1),e.getX(te+2))}const D=new K,b=new K,B=new K,F=new K;function k(j){B.fromBufferAttribute(o,j),F.copy(B);const C=f[j];D.copy(C),D.sub(B.multiplyScalar(B.dot(C))).normalize(),b.crossVectors(F,C);const V=b.dot(h[j])<0?-1:1;u.setXYZW(j,D.x,D.y,D.z,V)}for(let j=0,C=I.length;j<C;++j){const R=I[j],V=R.start,Q=R.count;for(let te=V,he=V+Q;te<he;te+=3)k(e.getX(te+0)),k(e.getX(te+1)),k(e.getX(te+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Cr(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const o=new K,a=new K,u=new K,f=new K,h=new K,p=new K,g=new K,_=new K;if(e)for(let x=0,S=e.count;x<S;x+=3){const T=e.getX(x+0),A=e.getX(x+1),y=e.getX(x+2);o.fromBufferAttribute(n,T),a.fromBufferAttribute(n,A),u.fromBufferAttribute(n,y),g.subVectors(u,a),_.subVectors(o,a),g.cross(_),f.fromBufferAttribute(r,T),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),f.add(g),h.add(g),p.add(g),r.setXYZ(T,f.x,f.y,f.z),r.setXYZ(A,h.x,h.y,h.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,S=n.count;x<S;x+=3)o.fromBufferAttribute(n,x+0),a.fromBufferAttribute(n,x+1),u.fromBufferAttribute(n,x+2),g.subVectors(u,a),_.subVectors(o,a),g.cross(_),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)Fn.fromBufferAttribute(e,n),Fn.normalize(),e.setXYZ(n,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(f,h){const p=f.array,g=f.itemSize,_=f.normalized,x=new p.constructor(h.length*g);let S=0,T=0;for(let A=0,y=h.length;A<y;A++){f.isInterleavedBufferAttribute?S=h[A]*f.data.stride+f.offset:S=h[A]*g;for(let v=0;v<g;v++)x[T++]=p[S++]}return new Cr(x,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Lr,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],p=e(h,r);n.setAttribute(f,p)}const a=this.morphAttributes;for(const f in a){const h=[],p=a[f];for(let g=0,_=p.length;g<_;g++){const x=p[g],S=e(x,r);h.push(S)}n.morphAttributes[f]=h}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const p=u[f];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let a=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let _=0,x=p.length;_<x;_++){const S=p[_];g.push(S.toJSON(e.data))}g.length>0&&(o[h]=g,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const a=e.morphAttributes;for(const p in a){const g=[],_=a[p];for(let x=0,S=_.length;x<S;x++)g.push(_[x].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const k1=new Sn,po=new k2,Gc=new Pf,B1=new K,Wc=new K,Xc=new K,jc=new K,op=new K,Yc=new K,z1=new K,qc=new K;class Ar extends li{constructor(e=new Lr,n=new Wm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){const f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(a&&f){Yc.set(0,0,0);for(let h=0,p=a.length;h<p;h++){const g=f[h],_=a[h];g!==0&&(op.fromBufferAttribute(_,e),u?Yc.addScaledVector(op,g):Yc.addScaledVector(op.sub(n),g))}n.add(Yc)}return n}raycast(e,n){const r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Gc.copy(r.boundingSphere),Gc.applyMatrix4(a),po.copy(e.ray).recast(e.near),!(Gc.containsPoint(po.origin)===!1&&(po.intersectSphere(Gc,B1)===null||po.origin.distanceToSquared(B1)>(e.far-e.near)**2))&&(k1.copy(a).invert(),po.copy(e.ray).applyMatrix4(k1),!(r.boundingBox!==null&&po.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,po)))}_computeIntersections(e,n,r){let o;const a=this.geometry,u=this.material,f=a.index,h=a.attributes.position,p=a.attributes.uv,g=a.attributes.uv1,_=a.attributes.normal,x=a.groups,S=a.drawRange;if(f!==null)if(Array.isArray(u))for(let T=0,A=x.length;T<A;T++){const y=x[T],v=u[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(f.count,Math.min(y.start+y.count,S.start+S.count));for(let b=I,B=D;b<B;b+=3){const F=f.getX(b),k=f.getX(b+1),j=f.getX(b+2);o=Kc(this,v,e,r,p,g,_,F,k,j),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,n.push(o))}}else{const T=Math.max(0,S.start),A=Math.min(f.count,S.start+S.count);for(let y=T,v=A;y<v;y+=3){const I=f.getX(y),D=f.getX(y+1),b=f.getX(y+2);o=Kc(this,u,e,r,p,g,_,I,D,b),o&&(o.faceIndex=Math.floor(y/3),n.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let T=0,A=x.length;T<A;T++){const y=x[T],v=u[y.materialIndex],I=Math.max(y.start,S.start),D=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let b=I,B=D;b<B;b+=3){const F=b,k=b+1,j=b+2;o=Kc(this,v,e,r,p,g,_,F,k,j),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,n.push(o))}}else{const T=Math.max(0,S.start),A=Math.min(h.count,S.start+S.count);for(let y=T,v=A;y<v;y+=3){const I=y,D=y+1,b=y+2;o=Kc(this,u,e,r,p,g,_,I,D,b),o&&(o.faceIndex=Math.floor(y/3),n.push(o))}}}}function QE(t,e,n,r,o,a,u,f){let h;if(e.side===ai?h=r.intersectTriangle(u,a,o,!0,f):h=r.intersectTriangle(o,a,u,e.side===js,f),h===null)return null;qc.copy(f),qc.applyMatrix4(t.matrixWorld);const p=n.ray.origin.distanceTo(qc);return p<n.near||p>n.far?null:{distance:p,point:qc.clone(),object:t}}function Kc(t,e,n,r,o,a,u,f,h,p){t.getVertexPosition(f,Wc),t.getVertexPosition(h,Xc),t.getVertexPosition(p,jc);const g=QE(t,e,n,r,Wc,Xc,jc,z1);if(g){const _=new K;cr.getBarycoord(z1,Wc,Xc,jc,_),o&&(g.uv=cr.getInterpolatedAttribute(o,f,h,p,_,new Xt)),a&&(g.uv1=cr.getInterpolatedAttribute(a,f,h,p,_,new Xt)),u&&(g.normal=cr.getInterpolatedAttribute(u,f,h,p,_,new K),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:f,b:h,c:p,normal:new K,materialIndex:0};cr.getNormal(Wc,Xc,jc,x.normal),g.face=x,g.barycoord=_}return g}class _u extends Lr{constructor(e=1,n=1,r=1,o=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:a,depthSegments:u};const f=this;o=Math.floor(o),a=Math.floor(a),u=Math.floor(u);const h=[],p=[],g=[],_=[];let x=0,S=0;T("z","y","x",-1,-1,r,n,e,u,a,0),T("z","y","x",1,-1,r,n,-e,u,a,1),T("x","z","y",1,1,e,r,n,o,u,2),T("x","z","y",1,-1,e,r,-n,o,u,3),T("x","y","z",1,-1,e,n,r,o,a,4),T("x","y","z",-1,-1,e,n,-r,o,a,5),this.setIndex(h),this.setAttribute("position",new Pi(p,3)),this.setAttribute("normal",new Pi(g,3)),this.setAttribute("uv",new Pi(_,2));function T(A,y,v,I,D,b,B,F,k,j,C){const R=b/k,V=B/j,Q=b/2,te=B/2,he=F/2,le=k+1,de=j+1;let ce=0,H=0;const ue=new K;for(let se=0;se<de;se++){const U=se*V-te;for(let ee=0;ee<le;ee++){const Be=ee*R-Q;ue[A]=Be*I,ue[y]=U*D,ue[v]=he,p.push(ue.x,ue.y,ue.z),ue[A]=0,ue[y]=0,ue[v]=F>0?1:-1,g.push(ue.x,ue.y,ue.z),_.push(ee/k),_.push(1-se/j),ce+=1}}for(let se=0;se<j;se++)for(let U=0;U<k;U++){const ee=x+U+le*se,Be=x+U+le*(se+1),ze=x+(U+1)+le*(se+1),Ve=x+(U+1)+le*se;h.push(ee,Be,Ve),h.push(Be,ze,Ve),H+=6}f.addGroup(S,H,C),S+=H,x+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _u(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ka(t){const e={};for(const n in t){e[n]={};for(const r in t[n]){const o=t[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function oi(t){const e={};for(let n=0;n<t.length;n++){const r=ka(t[n]);for(const o in r)e[o]=r[o]}return e}function JE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function G2(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const eM={clone:ka,merge:oi};var tM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class os extends gu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tM,this.fragmentShader=nM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ka(e.uniforms),this.uniformsGroups=JE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class W2 extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=wr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fs=new K,H1=new Xt,V1=new Xt;class $i extends W2{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=hm*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hm*2*Math.atan(Math.tan(Bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,n){return this.getViewBounds(e,H1,V1),n.subVectors(V1,H1)}setViewOffset(e,n,r,o,a,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Bh*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,a=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;a+=u.offsetX*o/h,n-=u.offsetY*r/p,o*=u.width/h,r*=u.height/p}const f=this.filmOffset;f!==0&&(a+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,n,n-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ea=-90,Ma=1;class iM extends li{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new $i(Ea,Ma,e,n);o.layers=this.layers,this.add(o);const a=new $i(Ea,Ma,e,n);a.layers=this.layers,this.add(a);const u=new $i(Ea,Ma,e,n);u.layers=this.layers,this.add(u);const f=new $i(Ea,Ma,e,n);f.layers=this.layers,this.add(f);const h=new $i(Ea,Ma,e,n);h.layers=this.layers,this.add(h);const p=new $i(Ea,Ma,e,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,a,u,f,h]=n;for(const p of n)this.remove(p);if(e===wr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vf)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of n)this.add(p),p.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,u,f,h,p,g]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(n,a),e.setRenderTarget(r,1,o),e.render(n,u),e.setRenderTarget(r,2,o),e.render(n,f),e.setRenderTarget(r,3,o),e.render(n,h),e.setRenderTarget(r,4,o),e.render(n,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,o),e.render(n,g),e.setRenderTarget(_,x,S),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class X2 extends vi{constructor(e=[],n=Ua,r,o,a,u,f,h,p,g){super(e,n,r,o,a,u,f,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rM extends Io{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new X2(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new _u(5,5,5),a=new os({name:"CubemapFromEquirect",uniforms:ka(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:Gs});a.uniforms.tEquirect.value=n;const u=new Ar(o,a),f=n.minFilter;return n.minFilter===To&&(n.minFilter=Tr),new iM(1,10,this).update(e,u),n.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,n=!0,r=!0,o=!0){const a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,o);e.setRenderTarget(a)}}class $c extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sM={type:"move"};class ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $c,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $c,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $c,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,a=null,u=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const A of e.hand.values()){const y=n.getJointPose(A,r),v=this._getHandJoint(p,A);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=g.position.distanceTo(_.position),S=.02,T=.005;p.inputState.pinching&&x>S+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,r),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));f!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(sM)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=a!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new $c;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}class Xm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(e),this.density=n}clone(){return new Xm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oM extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const lp=new K,aM=new K,lM=new St;class xo{constructor(e=new K(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=lp.subVectors(r,n).cross(aM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(lp),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||lM.getNormalMatrix(e),o=this.coplanarPoint(lp).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mo=new Pf,uM=new Xt(.5,.5),Zc=new K;class j2{constructor(e=new xo,n=new xo,r=new xo,o=new xo,a=new xo,u=new xo){this.planes=[e,n,r,o,a,u]}set(e,n,r,o,a,u){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(r),f[3].copy(o),f[4].copy(a),f[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=wr,r=!1){const o=this.planes,a=e.elements,u=a[0],f=a[1],h=a[2],p=a[3],g=a[4],_=a[5],x=a[6],S=a[7],T=a[8],A=a[9],y=a[10],v=a[11],I=a[12],D=a[13],b=a[14],B=a[15];if(o[0].setComponents(p-u,S-g,v-T,B-I).normalize(),o[1].setComponents(p+u,S+g,v+T,B+I).normalize(),o[2].setComponents(p+f,S+_,v+A,B+D).normalize(),o[3].setComponents(p-f,S-_,v-A,B-D).normalize(),r)o[4].setComponents(h,x,y,b).normalize(),o[5].setComponents(p-h,S-x,v-y,B-b).normalize();else if(o[4].setComponents(p-h,S-x,v-y,B-b).normalize(),n===wr)o[5].setComponents(p+h,S+x,v+y,B+b).normalize();else if(n===vf)o[5].setComponents(h,x,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mo)}intersectsSprite(e){mo.center.set(0,0,0);const n=uM.distanceTo(e.center);return mo.radius=.7071067811865476+n,mo.applyMatrix4(e.matrixWorld),this.intersectsSphere(mo)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(Zc.x=o.normal.x>0?e.max.x:e.min.x,Zc.y=o.normal.y>0?e.max.y:e.min.y,Zc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cM extends gu{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const G1=new Sn,pm=new k2,Qc=new Pf,Jc=new K;class fM extends li{constructor(e=new Lr,n=new cM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const r=this.geometry,o=this.matrixWorld,a=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Qc.copy(r.boundingSphere),Qc.applyMatrix4(o),Qc.radius+=a,e.ray.intersectsSphere(Qc)===!1)return;G1.copy(o).invert(),pm.copy(e.ray).applyMatrix4(G1);const f=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=r.index,_=r.attributes.position;if(p!==null){const x=Math.max(0,u.start),S=Math.min(p.count,u.start+u.count);for(let T=x,A=S;T<A;T++){const y=p.getX(T);Jc.fromBufferAttribute(_,y),W1(Jc,y,h,o,e,n,this)}}else{const x=Math.max(0,u.start),S=Math.min(_.count,u.start+u.count);for(let T=x,A=S;T<A;T++)Jc.fromBufferAttribute(_,T),W1(Jc,T,h,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){const f=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=a}}}}}function W1(t,e,n,r,o,a,u){const f=pm.distanceSqToPoint(t);if(f<n){const h=new K;pm.closestPointToPoint(t,h),h.applyMatrix4(r);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;a.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Y2 extends vi{constructor(e,n,r=Do,o,a,u,f=dr,h=dr,p,g=su,_=1){if(g!==su&&g!==ou)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:n,depth:_};super(x,o,a,u,f,h,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class q2 extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Lf extends Lr{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const a=e/2,u=n/2,f=Math.floor(r),h=Math.floor(o),p=f+1,g=h+1,_=e/f,x=n/h,S=[],T=[],A=[],y=[];for(let v=0;v<g;v++){const I=v*x-u;for(let D=0;D<p;D++){const b=D*_-a;T.push(b,-I,0),A.push(0,0,1),y.push(D/f),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let I=0;I<f;I++){const D=I+p*v,b=I+p*(v+1),B=I+1+p*(v+1),F=I+1+p*v;S.push(D,b,F),S.push(b,B,F)}this.setIndex(S),this.setAttribute("position",new Pi(T,3)),this.setAttribute("normal",new Pi(A,3)),this.setAttribute("uv",new Pi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lf(e.width,e.height,e.widthSegments,e.heightSegments)}}class jm extends Lr{constructor(e=1,n=32,r=16,o=0,a=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:o,phiLength:a,thetaStart:u,thetaLength:f},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const h=Math.min(u+f,Math.PI);let p=0;const g=[],_=new K,x=new K,S=[],T=[],A=[],y=[];for(let v=0;v<=r;v++){const I=[],D=v/r;let b=0;v===0&&u===0?b=.5/n:v===r&&h===Math.PI&&(b=-.5/n);for(let B=0;B<=n;B++){const F=B/n;_.x=-e*Math.cos(o+F*a)*Math.sin(u+D*f),_.y=e*Math.cos(u+D*f),_.z=e*Math.sin(o+F*a)*Math.sin(u+D*f),T.push(_.x,_.y,_.z),x.copy(_).normalize(),A.push(x.x,x.y,x.z),y.push(F+b,1-D),I.push(p++)}g.push(I)}for(let v=0;v<r;v++)for(let I=0;I<n;I++){const D=g[v][I+1],b=g[v][I],B=g[v+1][I],F=g[v+1][I+1];(v!==0||u>0)&&S.push(D,b,F),(v!==r-1||h<Math.PI)&&S.push(b,B,F)}this.setIndex(S),this.setAttribute("position",new Pi(T,3)),this.setAttribute("normal",new Pi(A,3)),this.setAttribute("uv",new Pi(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dM extends gu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=EE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hM extends gu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class pM extends li{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class mM extends W2{constructor(e=-1,n=1,r=1,o=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=r-e,u=r+e,f=o+n,h=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=p*this.view.offsetX,u=a+p*this.view.width,f-=g*this.view.offsetY,h=f-g*this.view.height}this.projectionMatrix.makeOrthographic(a,u,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class gM extends pM{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class _M extends $i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class vM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function X1(t,e,n,r){const o=xM(r);switch(n){case L2:return t*e;case I2:return t*e/o.components*o.byteLength;case zm:return t*e/o.components*o.byteLength;case N2:return t*e*2/o.components*o.byteLength;case Hm:return t*e*2/o.components*o.byteLength;case D2:return t*e*3/o.components*o.byteLength;case fr:return t*e*4/o.components*o.byteLength;case Vm:return t*e*4/o.components*o.byteLength;case cf:case ff:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case df:case hf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zp:case Vp:return Math.max(t,16)*Math.max(e,8)/4;case Bp:case Hp:return Math.max(t,8)*Math.max(e,8)/2;case Gp:case Wp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jp:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yp:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case qp:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $p:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Qp:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Jp:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case em:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case tm:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case nm:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case im:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case rm:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case sm:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case om:case am:case lm:return Math.ceil(t/4)*Math.ceil(e/4)*16;case um:case cm:return Math.ceil(t/4)*Math.ceil(e/4)*8;case fm:case dm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function xM(t){switch(t){case rs:case R2:return{byteLength:1,components:1};case iu:case C2:case du:return{byteLength:2,components:1};case km:case Bm:return{byteLength:2,components:4};case Do:case Om:case ns:return{byteLength:4,components:1};case b2:case P2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fm);function K2(){let t=null,e=!1,n=null,r=null;function o(a,u){n(a,u),r=t.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=t.requestAnimationFrame(o),e=!0)},stop:function(){t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function yM(t){const e=new WeakMap;function n(f,h){const p=f.array,g=f.usage,_=p.byteLength,x=t.createBuffer();t.bindBuffer(h,x),t.bufferData(h,p,g),f.onUploadCallback();let S;if(p instanceof Float32Array)S=t.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=t.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?S=t.HALF_FLOAT:S=t.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=t.SHORT;else if(p instanceof Uint32Array)S=t.UNSIGNED_INT;else if(p instanceof Int32Array)S=t.INT;else if(p instanceof Int8Array)S=t.BYTE;else if(p instanceof Uint8Array)S=t.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,h,p){const g=h.array,_=h.updateRanges;if(t.bindBuffer(p,f),_.length===0)t.bufferSubData(p,0,g);else{_.sort((S,T)=>S.start-T.start);let x=0;for(let S=1;S<_.length;S++){const T=_[x],A=_[S];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++x,_[x]=A)}_.length=x+1;for(let S=0,T=_.length;S<T;S++){const A=_[S];t.bufferSubData(p,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function a(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(t.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=e.get(f);(!g||g.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=e.get(f);if(p===void 0)e.set(f,n(f,h));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,f,h),p.version=f.version}}return{get:o,remove:a,update:u}}var SM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EM=`#ifdef USE_ALPHAHASH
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
#endif`,MM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RM=`#ifdef USE_AOMAP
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
#endif`,CM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bM=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,PM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NM=`#ifdef USE_IRIDESCENCE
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
#endif`,UM=`#ifdef USE_BUMPMAP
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,HM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,VM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,GM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,WM=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,XM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jM=`vec3 transformedNormal = objectNormal;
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
#endif`,YM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$M=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZM="gl_FragColor = linearToOutputTexel( gl_FragColor );",QM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JM=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,eT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tT=`#ifdef USE_ENVMAP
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
#endif`,nT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iT=`#ifdef USE_ENVMAP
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
#endif`,rT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lT=`#ifdef USE_GRADIENTMAP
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
}`,uT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dT=`uniform bool receiveShadow;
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
#endif`,hT=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,pT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,xT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yT=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ST=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ET=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PT=`#if defined( USE_POINTS_UV )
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
#endif`,LT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,UT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FT=`#ifdef USE_MORPHTARGETS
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
#endif`,OT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GT=`#ifdef USE_NORMALMAP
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
#endif`,WT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$T=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ew=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,iw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,sw=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ow=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aw=`#ifdef USE_SKINNING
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
#endif`,lw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uw=`#ifdef USE_SKINNING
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
#endif`,cw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pw=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mw=`#ifdef USE_TRANSMISSION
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
#endif`,gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sw=`uniform sampler2D t2D;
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
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ww=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Aw=`#include <common>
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
}`,Rw=`#if DEPTH_PACKING == 3200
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
}`,Cw=`#define DISTANCE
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
}`,bw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dw=`uniform float scale;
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
}`,Iw=`uniform vec3 diffuse;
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
}`,Nw=`#include <common>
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
}`,Uw=`uniform vec3 diffuse;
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
}`,Fw=`#define LAMBERT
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
}`,Ow=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kw=`#define MATCAP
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
}`,Bw=`#define MATCAP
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
}`,zw=`#define NORMAL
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
}`,Hw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vw=`#define PHONG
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
}`,Gw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ww=`#define STANDARD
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
}`,Xw=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,jw=`#define TOON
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
}`,Yw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qw=`uniform float size;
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
}`,Kw=`uniform vec3 diffuse;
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
}`,$w=`#include <common>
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
}`,Zw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qw=`uniform float rotation;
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
}`,Jw=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:SM,alphahash_pars_fragment:EM,alphamap_fragment:MM,alphamap_pars_fragment:TM,alphatest_fragment:wM,alphatest_pars_fragment:AM,aomap_fragment:RM,aomap_pars_fragment:CM,batching_pars_vertex:bM,batching_vertex:PM,begin_vertex:LM,beginnormal_vertex:DM,bsdfs:IM,iridescence_fragment:NM,bumpmap_pars_fragment:UM,clipping_planes_fragment:FM,clipping_planes_pars_fragment:OM,clipping_planes_pars_vertex:kM,clipping_planes_vertex:BM,color_fragment:zM,color_pars_fragment:HM,color_pars_vertex:VM,color_vertex:GM,common:WM,cube_uv_reflection_fragment:XM,defaultnormal_vertex:jM,displacementmap_pars_vertex:YM,displacementmap_vertex:qM,emissivemap_fragment:KM,emissivemap_pars_fragment:$M,colorspace_fragment:ZM,colorspace_pars_fragment:QM,envmap_fragment:JM,envmap_common_pars_fragment:eT,envmap_pars_fragment:tT,envmap_pars_vertex:nT,envmap_physical_pars_fragment:hT,envmap_vertex:iT,fog_vertex:rT,fog_pars_vertex:sT,fog_fragment:oT,fog_pars_fragment:aT,gradientmap_pars_fragment:lT,lightmap_pars_fragment:uT,lights_lambert_fragment:cT,lights_lambert_pars_fragment:fT,lights_pars_begin:dT,lights_toon_fragment:pT,lights_toon_pars_fragment:mT,lights_phong_fragment:gT,lights_phong_pars_fragment:_T,lights_physical_fragment:vT,lights_physical_pars_fragment:xT,lights_fragment_begin:yT,lights_fragment_maps:ST,lights_fragment_end:ET,logdepthbuf_fragment:MT,logdepthbuf_pars_fragment:TT,logdepthbuf_pars_vertex:wT,logdepthbuf_vertex:AT,map_fragment:RT,map_pars_fragment:CT,map_particle_fragment:bT,map_particle_pars_fragment:PT,metalnessmap_fragment:LT,metalnessmap_pars_fragment:DT,morphinstance_vertex:IT,morphcolor_vertex:NT,morphnormal_vertex:UT,morphtarget_pars_vertex:FT,morphtarget_vertex:OT,normal_fragment_begin:kT,normal_fragment_maps:BT,normal_pars_fragment:zT,normal_pars_vertex:HT,normal_vertex:VT,normalmap_pars_fragment:GT,clearcoat_normal_fragment_begin:WT,clearcoat_normal_fragment_maps:XT,clearcoat_pars_fragment:jT,iridescence_pars_fragment:YT,opaque_fragment:qT,packing:KT,premultiplied_alpha_fragment:$T,project_vertex:ZT,dithering_fragment:QT,dithering_pars_fragment:JT,roughnessmap_fragment:ew,roughnessmap_pars_fragment:tw,shadowmap_pars_fragment:nw,shadowmap_pars_vertex:iw,shadowmap_vertex:rw,shadowmask_pars_fragment:sw,skinbase_vertex:ow,skinning_pars_vertex:aw,skinning_vertex:lw,skinnormal_vertex:uw,specularmap_fragment:cw,specularmap_pars_fragment:fw,tonemapping_fragment:dw,tonemapping_pars_fragment:hw,transmission_fragment:pw,transmission_pars_fragment:mw,uv_pars_fragment:gw,uv_pars_vertex:_w,uv_vertex:vw,worldpos_vertex:xw,background_vert:yw,background_frag:Sw,backgroundCube_vert:Ew,backgroundCube_frag:Mw,cube_vert:Tw,cube_frag:ww,depth_vert:Aw,depth_frag:Rw,distanceRGBA_vert:Cw,distanceRGBA_frag:bw,equirect_vert:Pw,equirect_frag:Lw,linedashed_vert:Dw,linedashed_frag:Iw,meshbasic_vert:Nw,meshbasic_frag:Uw,meshlambert_vert:Fw,meshlambert_frag:Ow,meshmatcap_vert:kw,meshmatcap_frag:Bw,meshnormal_vert:zw,meshnormal_frag:Hw,meshphong_vert:Vw,meshphong_frag:Gw,meshphysical_vert:Ww,meshphysical_frag:Xw,meshtoon_vert:jw,meshtoon_frag:Yw,points_vert:qw,points_frag:Kw,shadow_vert:$w,shadow_frag:Zw,sprite_vert:Qw,sprite_frag:Jw},De={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Mr={basic:{uniforms:oi([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:oi([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:oi([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:oi([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:oi([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:oi([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:oi([De.points,De.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:oi([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:oi([De.common,De.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:oi([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:oi([De.sprite,De.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:oi([De.common,De.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:oi([De.lights,De.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Mr.physical={uniforms:oi([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ef={r:0,b:0,g:0},go=new ss,e4=new Sn;function t4(t,e,n,r,o,a,u){const f=new Ft(0);let h=a===!0?0:1,p,g,_=null,x=0,S=null;function T(D){let b=D.isScene===!0?D.background:null;return b&&b.isTexture&&(b=(D.backgroundBlurriness>0?n:e).get(b)),b}function A(D){let b=!1;const B=T(D);B===null?v(f,h):B&&B.isColor&&(v(B,1),b=!0);const F=t.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(t.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(D,b){const B=T(b);B&&(B.isCubeTexture||B.mapping===bf)?(g===void 0&&(g=new Ar(new _u(1,1,1),new os({name:"BackgroundCubeMaterial",uniforms:ka(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(F,k,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),go.copy(b.backgroundRotation),go.x*=-1,go.y*=-1,go.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),g.material.uniforms.envMap.value=B,g.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(e4.makeRotationFromEuler(go)),g.material.toneMapped=Ut.getTransfer(B.colorSpace)!==Gt,(_!==B||x!==B.version||S!==t.toneMapping)&&(g.material.needsUpdate=!0,_=B,x=B.version,S=t.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):B&&B.isTexture&&(p===void 0&&(p=new Ar(new Lf(2,2),new os({name:"BackgroundMaterial",uniforms:ka(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=B,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.toneMapped=Ut.getTransfer(B.colorSpace)!==Gt,B.matrixAutoUpdate===!0&&B.updateMatrix(),p.material.uniforms.uvTransform.value.copy(B.matrix),(_!==B||x!==B.version||S!==t.toneMapping)&&(p.material.needsUpdate=!0,_=B,x=B.version,S=t.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function v(D,b){D.getRGB(ef,G2(t)),r.buffers.color.setClear(ef.r,ef.g,ef.b,b,u)}function I(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(D,b=1){f.set(D),h=b,v(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,v(f,h)},render:A,addToRenderList:y,dispose:I}}function n4(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},o=x(null);let a=o,u=!1;function f(R,V,Q,te,he){let le=!1;const de=_(te,Q,V);a!==de&&(a=de,p(a.object)),le=S(R,te,Q,he),le&&T(R,te,Q,he),he!==null&&e.update(he,t.ELEMENT_ARRAY_BUFFER),(le||u)&&(u=!1,b(R,V,Q,te),he!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function h(){return t.createVertexArray()}function p(R){return t.bindVertexArray(R)}function g(R){return t.deleteVertexArray(R)}function _(R,V,Q){const te=Q.wireframe===!0;let he=r[R.id];he===void 0&&(he={},r[R.id]=he);let le=he[V.id];le===void 0&&(le={},he[V.id]=le);let de=le[te];return de===void 0&&(de=x(h()),le[te]=de),de}function x(R){const V=[],Q=[],te=[];for(let he=0;he<n;he++)V[he]=0,Q[he]=0,te[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Q,attributeDivisors:te,object:R,attributes:{},index:null}}function S(R,V,Q,te){const he=a.attributes,le=V.attributes;let de=0;const ce=Q.getAttributes();for(const H in ce)if(ce[H].location>=0){const se=he[H];let U=le[H];if(U===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(U=R.instanceColor)),se===void 0||se.attribute!==U||U&&se.data!==U.data)return!0;de++}return a.attributesNum!==de||a.index!==te}function T(R,V,Q,te){const he={},le=V.attributes;let de=0;const ce=Q.getAttributes();for(const H in ce)if(ce[H].location>=0){let se=le[H];se===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(se=R.instanceColor));const U={};U.attribute=se,se&&se.data&&(U.data=se.data),he[H]=U,de++}a.attributes=he,a.attributesNum=de,a.index=te}function A(){const R=a.newAttributes;for(let V=0,Q=R.length;V<Q;V++)R[V]=0}function y(R){v(R,0)}function v(R,V){const Q=a.newAttributes,te=a.enabledAttributes,he=a.attributeDivisors;Q[R]=1,te[R]===0&&(t.enableVertexAttribArray(R),te[R]=1),he[R]!==V&&(t.vertexAttribDivisor(R,V),he[R]=V)}function I(){const R=a.newAttributes,V=a.enabledAttributes;for(let Q=0,te=V.length;Q<te;Q++)V[Q]!==R[Q]&&(t.disableVertexAttribArray(Q),V[Q]=0)}function D(R,V,Q,te,he,le,de){de===!0?t.vertexAttribIPointer(R,V,Q,he,le):t.vertexAttribPointer(R,V,Q,te,he,le)}function b(R,V,Q,te){A();const he=te.attributes,le=Q.getAttributes(),de=V.defaultAttributeValues;for(const ce in le){const H=le[ce];if(H.location>=0){let ue=he[ce];if(ue===void 0&&(ce==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),ce==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor)),ue!==void 0){const se=ue.normalized,U=ue.itemSize,ee=e.get(ue);if(ee===void 0)continue;const Be=ee.buffer,ze=ee.type,Ve=ee.bytesPerElement,Z=ze===t.INT||ze===t.UNSIGNED_INT||ue.gpuType===Om;if(ue.isInterleavedBufferAttribute){const fe=ue.data,Ee=fe.stride,Pe=ue.offset;if(fe.isInstancedInterleavedBuffer){for(let Ne=0;Ne<H.locationSize;Ne++)v(H.location+Ne,fe.meshPerAttribute);R.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ne=0;Ne<H.locationSize;Ne++)y(H.location+Ne);t.bindBuffer(t.ARRAY_BUFFER,Be);for(let Ne=0;Ne<H.locationSize;Ne++)D(H.location+Ne,U/H.locationSize,ze,se,Ee*Ve,(Pe+U/H.locationSize*Ne)*Ve,Z)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)v(H.location+fe,ue.meshPerAttribute);R.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<H.locationSize;fe++)y(H.location+fe);t.bindBuffer(t.ARRAY_BUFFER,Be);for(let fe=0;fe<H.locationSize;fe++)D(H.location+fe,U/H.locationSize,ze,se,U*Ve,U/H.locationSize*fe*Ve,Z)}}else if(de!==void 0){const se=de[ce];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(H.location,se);break;case 3:t.vertexAttrib3fv(H.location,se);break;case 4:t.vertexAttrib4fv(H.location,se);break;default:t.vertexAttrib1fv(H.location,se)}}}}I()}function B(){j();for(const R in r){const V=r[R];for(const Q in V){const te=V[Q];for(const he in te)g(te[he].object),delete te[he];delete V[Q]}delete r[R]}}function F(R){if(r[R.id]===void 0)return;const V=r[R.id];for(const Q in V){const te=V[Q];for(const he in te)g(te[he].object),delete te[he];delete V[Q]}delete r[R.id]}function k(R){for(const V in r){const Q=r[V];if(Q[R.id]===void 0)continue;const te=Q[R.id];for(const he in te)g(te[he].object),delete te[he];delete Q[R.id]}}function j(){C(),u=!0,a!==o&&(a=o,p(a.object))}function C(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:j,resetDefaultState:C,dispose:B,releaseStatesOfGeometry:F,releaseStatesOfProgram:k,initAttributes:A,enableAttribute:y,disableUnusedAttributes:I}}function i4(t,e,n){let r;function o(p){r=p}function a(p,g){t.drawArrays(r,p,g),n.update(g,r,1)}function u(p,g,_){_!==0&&(t.drawArraysInstanced(r,p,g,_),n.update(g,r,_))}function f(p,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,_);let S=0;for(let T=0;T<_;T++)S+=g[T];n.update(S,r,1)}function h(p,g,_,x){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<p.length;T++)u(p[T],g[T],x[T]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,g,0,x,0,_);let T=0;for(let A=0;A<_;A++)T+=g[A]*x[A];n.update(T,r,1)}}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function r4(t,e,n,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");o=t.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(k){return!(k!==fr&&r.convert(k)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(k){const j=k===du&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==rs&&r.convert(k)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==ns&&!j)}function h(k){if(k==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=h(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=n.logarithmicDepthBuffer===!0,x=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),T=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),v=t.getParameter(t.MAX_VERTEX_ATTRIBS),I=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),D=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),B=T>0,F=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:b,vertexTextures:B,maxSamples:F}}function s4(t){const e=this;let n=null,r=0,o=!1,a=!1;const u=new xo,f=new St,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const S=_.length!==0||x||r!==0||o;return o=x,r=_.length,S},this.beginShadows=function(){a=!0,g(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,x){n=g(_,x,0)},this.setState=function(_,x,S){const T=_.clippingPlanes,A=_.clipIntersection,y=_.clipShadows,v=t.get(_);if(!o||T===null||T.length===0||a&&!y)a?g(null):p();else{const I=a?0:r,D=I*4;let b=v.clippingState||null;h.value=b,b=g(T,x,D,S);for(let B=0;B!==D;++B)b[B]=n[B];v.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=I}};function p(){h.value!==n&&(h.value=n,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,x,S,T){const A=_!==null?_.length:0;let y=null;if(A!==0){if(y=h.value,T!==!0||y===null){const v=S+A*4,I=x.matrixWorldInverse;f.getNormalMatrix(I),(y===null||y.length<v)&&(y=new Float32Array(v));for(let D=0,b=S;D!==A;++D,b+=4)u.copy(_[D]).applyMatrix4(I,f),u.normal.toArray(y,b),y[b+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,y}}function o4(t){let e=new WeakMap;function n(u,f){return f===Up?u.mapping=Ua:f===Fp&&(u.mapping=Fa),u}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Up||f===Fp)if(e.has(u)){const h=e.get(u).texture;return n(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const p=new rM(h.height);return p.fromEquirectangularTexture(t,u),e.set(u,p),u.addEventListener("dispose",o),n(p.texture,u.mapping)}else return null}}return u}function o(u){const f=u.target;f.removeEventListener("dispose",o);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function a(){e=new WeakMap}return{get:r,dispose:a}}const Ca=4,j1=[.125,.215,.35,.446,.526,.582],Eo=20,up=new mM,Y1=new Ft;let cp=null,fp=0,dp=0,hp=!1;const yo=(1+Math.sqrt(5))/2,Ta=1/yo,q1=[new K(-yo,Ta,0),new K(yo,Ta,0),new K(-Ta,0,yo),new K(Ta,0,yo),new K(0,yo,-Ta),new K(0,yo,Ta),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],a4=new K;class K1{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,o=100,a={}){const{size:u=256,position:f=a4}=a;cp=this._renderer.getRenderTarget(),fp=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),hp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,r,o,h,f),n>0&&this._blur(h,0,0,n),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cp,fp,dp),this._renderer.xr.enabled=hp,e.scissorTest=!1,tf(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ua||e.mapping===Fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cp=this._renderer.getRenderTarget(),fp=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),hp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Tr,minFilter:Tr,generateMipmaps:!1,type:du,format:fr,colorSpace:Oa,depthBuffer:!1},o=$1(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$1(e,n,r);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l4(a)),this._blurMaterial=u4(a,e,n)}return o}_compileMaterial(e){const n=new Ar(this._lodPlanes[0],e);this._renderer.compile(n,up)}_sceneToCubeUV(e,n,r,o,a){const h=new $i(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,S=_.toneMapping;_.getClearColor(Y1),_.toneMapping=Ws,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(o),_.clearDepth(),_.setRenderTarget(null));const A=new Wm({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),y=new Ar(new _u,A);let v=!1;const I=e.background;I?I.isColor&&(A.color.copy(I),e.background=null,v=!0):(A.color.copy(Y1),v=!0);for(let D=0;D<6;D++){const b=D%3;b===0?(h.up.set(0,p[D],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x+g[D],a.y,a.z)):b===1?(h.up.set(0,0,p[D]),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y+g[D],a.z)):(h.up.set(0,p[D],0),h.position.set(a.x,a.y,a.z),h.lookAt(a.x,a.y,a.z+g[D]));const B=this._cubeSize;tf(o,b*B,D>2?B:0,B,B),_.setRenderTarget(o),v&&_.render(y,h),_.render(e,h)}y.geometry.dispose(),y.material.dispose(),_.toneMapping=S,_.autoClear=x,e.background=I}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===Ua||e.mapping===Fa;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z1());const a=o?this._cubemapMaterial:this._equirectMaterial,u=new Ar(this._lodPlanes[0],a),f=a.uniforms;f.envMap.value=e;const h=this._cubeSize;tf(n,0,0,3*h,2*h),r.setRenderTarget(n),r.render(u,up)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const u=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),f=q1[(o-a-1)%q1.length];this._blur(e,a-1,a,u,f)}n.autoClear=r}_blur(e,n,r,o,a){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,o,"latitudinal",a),this._halfBlur(u,e,r,r,o,"longitudinal",a)}_halfBlur(e,n,r,o,a,u,f){const h=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Ar(this._lodPlanes[o],p),x=p.uniforms,S=this._sizeLods[r]-1,T=isFinite(a)?Math.PI/(2*S):2*Math.PI/(2*Eo-1),A=a/T,y=isFinite(a)?1+Math.floor(g*A):Eo;y>Eo&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Eo}`);const v=[];let I=0;for(let k=0;k<Eo;++k){const j=k/A,C=Math.exp(-j*j/2);v.push(C),k===0?I+=C:k<y&&(I+=2*C)}for(let k=0;k<v.length;k++)v[k]=v[k]/I;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=v,x.latitudinal.value=u==="latitudinal",f&&(x.poleAxis.value=f);const{_lodMax:D}=this;x.dTheta.value=T,x.mipInt.value=D-r;const b=this._sizeLods[o],B=3*b*(o>D-Ca?o-D+Ca:0),F=4*(this._cubeSize-b);tf(n,B,F,3*b,2*b),h.setRenderTarget(n),h.render(_,up)}}function l4(t){const e=[],n=[],r=[];let o=t;const a=t-Ca+1+j1.length;for(let u=0;u<a;u++){const f=Math.pow(2,o);n.push(f);let h=1/f;u>t-Ca?h=j1[u-t+Ca-1]:u===0&&(h=0),r.push(h);const p=1/(f-2),g=-p,_=1+p,x=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,T=6,A=3,y=2,v=1,I=new Float32Array(A*T*S),D=new Float32Array(y*T*S),b=new Float32Array(v*T*S);for(let F=0;F<S;F++){const k=F%3*2/3-1,j=F>2?0:-1,C=[k,j,0,k+2/3,j,0,k+2/3,j+1,0,k,j,0,k+2/3,j+1,0,k,j+1,0];I.set(C,A*T*F),D.set(x,y*T*F);const R=[F,F,F,F,F,F];b.set(R,v*T*F)}const B=new Lr;B.setAttribute("position",new Cr(I,A)),B.setAttribute("uv",new Cr(D,y)),B.setAttribute("faceIndex",new Cr(b,v)),e.push(B),o>Ca&&o--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function $1(t,e,n){const r=new Io(t,e,n);return r.texture.mapping=bf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function tf(t,e,n,r,o){t.viewport.set(e,n,r,o),t.scissor.set(e,n,r,o)}function u4(t,e,n){const r=new Float32Array(Eo),o=new K(0,1,0);return new os({name:"SphericalGaussianBlur",defines:{n:Eo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ym(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Z1(){return new os({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ym(),fragmentShader:`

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
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Q1(){return new os({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ym(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gs,depthTest:!1,depthWrite:!1})}function Ym(){return`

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
	`}function c4(t){let e=new WeakMap,n=null;function r(f){if(f&&f.isTexture){const h=f.mapping,p=h===Up||h===Fp,g=h===Ua||h===Fa;if(p||g){let _=e.get(f);const x=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new K1(t)),_=p?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{const S=f.image;return p&&S&&S.height>0||g&&S&&o(S)?(n===null&&(n=new K1(t)),_=p?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",a),_.texture):null}}}return f}function o(f){let h=0;const p=6;for(let g=0;g<p;g++)f[g]!==void 0&&h++;return h===p}function a(f){const h=f.target;h.removeEventListener("dispose",a);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function f4(t){const e={};function n(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=t.getExtension(r)}return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&au("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function d4(t,e,n,r){const o={},a=new WeakMap;function u(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",u),delete o[x.id];const S=a.get(x);S&&(e.remove(S),a.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function f(_,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,n.memory.geometries++),x}function h(_){const x=_.attributes;for(const S in x)e.update(x[S],t.ARRAY_BUFFER)}function p(_){const x=[],S=_.index,T=_.attributes.position;let A=0;if(S!==null){const I=S.array;A=S.version;for(let D=0,b=I.length;D<b;D+=3){const B=I[D+0],F=I[D+1],k=I[D+2];x.push(B,F,F,k,k,B)}}else if(T!==void 0){const I=T.array;A=T.version;for(let D=0,b=I.length/3-1;D<b;D+=3){const B=D+0,F=D+1,k=D+2;x.push(B,F,F,k,k,B)}}else return;const y=new(F2(x)?V2:H2)(x,1);y.version=A;const v=a.get(_);v&&e.remove(v),a.set(_,y)}function g(_){const x=a.get(_);if(x){const S=_.index;S!==null&&x.version<S.version&&p(_)}else p(_);return a.get(_)}return{get:f,update:h,getWireframeAttribute:g}}function h4(t,e,n){let r;function o(x){r=x}let a,u;function f(x){a=x.type,u=x.bytesPerElement}function h(x,S){t.drawElements(r,S,a,x*u),n.update(S,r,1)}function p(x,S,T){T!==0&&(t.drawElementsInstanced(r,S,a,x*u,T),n.update(S,r,T))}function g(x,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,a,x,0,T);let y=0;for(let v=0;v<T;v++)y+=S[v];n.update(y,r,1)}function _(x,S,T,A){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let v=0;v<x.length;v++)p(x[v]/u,S[v],A[v]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,a,x,0,A,0,T);let v=0;for(let I=0;I<T;I++)v+=S[I]*A[I];n.update(v,r,1)}}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function p4(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,u,f){switch(n.calls++,u){case t.TRIANGLES:n.triangles+=f*(a/3);break;case t.LINES:n.lines+=f*(a/2);break;case t.LINE_STRIP:n.lines+=f*(a-1);break;case t.LINE_LOOP:n.lines+=f*a;break;case t.POINTS:n.points+=f*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function m4(t,e,n){const r=new WeakMap,o=new gn;function a(u,f,h){const p=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=g!==void 0?g.length:0;let x=r.get(f);if(x===void 0||x.count!==_){let R=function(){j.dispose(),r.delete(f),f.removeEventListener("dispose",R)};var S=R;x!==void 0&&x.texture.dispose();const T=f.morphAttributes.position!==void 0,A=f.morphAttributes.normal!==void 0,y=f.morphAttributes.color!==void 0,v=f.morphAttributes.position||[],I=f.morphAttributes.normal||[],D=f.morphAttributes.color||[];let b=0;T===!0&&(b=1),A===!0&&(b=2),y===!0&&(b=3);let B=f.attributes.position.count*b,F=1;B>e.maxTextureSize&&(F=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const k=new Float32Array(B*F*4*_),j=new O2(k,B,F,_);j.type=ns,j.needsUpdate=!0;const C=b*4;for(let V=0;V<_;V++){const Q=v[V],te=I[V],he=D[V],le=B*F*4*V;for(let de=0;de<Q.count;de++){const ce=de*C;T===!0&&(o.fromBufferAttribute(Q,de),k[le+ce+0]=o.x,k[le+ce+1]=o.y,k[le+ce+2]=o.z,k[le+ce+3]=0),A===!0&&(o.fromBufferAttribute(te,de),k[le+ce+4]=o.x,k[le+ce+5]=o.y,k[le+ce+6]=o.z,k[le+ce+7]=0),y===!0&&(o.fromBufferAttribute(he,de),k[le+ce+8]=o.x,k[le+ce+9]=o.y,k[le+ce+10]=o.z,k[le+ce+11]=he.itemSize===4?o.w:1)}}x={count:_,texture:j,size:new Xt(B,F)},r.set(f,x),f.addEventListener("dispose",R)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(t,"morphTexture",u.morphTexture,n);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const A=f.morphTargetsRelative?1:1-T;h.getUniforms().setValue(t,"morphTargetBaseInfluence",A),h.getUniforms().setValue(t,"morphTargetInfluences",p)}h.getUniforms().setValue(t,"morphTargetsTexture",x.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",x.size)}return{update:a}}function g4(t,e,n,r){let o=new WeakMap;function a(h){const p=r.render.frame,g=h.geometry,_=e.get(h,g);if(o.get(_)!==p&&(e.update(_),o.set(_,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),o.get(h)!==p&&(n.update(h.instanceMatrix,t.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,t.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const x=h.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return _}function u(){o=new WeakMap}function f(h){const p=h.target;p.removeEventListener("dispose",f),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:a,dispose:u}}const $2=new vi,J1=new Y2(1,1),Z2=new O2,Q2=new HE,J2=new X2,ev=[],tv=[],nv=new Float32Array(16),iv=new Float32Array(9),rv=new Float32Array(4);function Za(t,e,n){const r=t[0];if(r<=0||r>0)return t;const o=e*n;let a=ev[o];if(a===void 0&&(a=new Float32Array(o),ev[o]=a),e!==0){r.toArray(a,0);for(let u=1,f=0;u!==e;++u)f+=n,t[u].toArray(a,f)}return a}function Pn(t,e){if(t.length!==e.length)return!1;for(let n=0,r=t.length;n<r;n++)if(t[n]!==e[n])return!1;return!0}function Ln(t,e){for(let n=0,r=e.length;n<r;n++)t[n]=e[n]}function Df(t,e){let n=tv[e];n===void 0&&(n=new Int32Array(e),tv[e]=n);for(let r=0;r!==e;++r)n[r]=t.allocateTextureUnit();return n}function _4(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function v4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Pn(n,e))return;t.uniform2fv(this.addr,e),Ln(n,e)}}function x4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Pn(n,e))return;t.uniform3fv(this.addr,e),Ln(n,e)}}function y4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Pn(n,e))return;t.uniform4fv(this.addr,e),Ln(n,e)}}function S4(t,e){const n=this.cache,r=e.elements;if(r===void 0){if(Pn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ln(n,e)}else{if(Pn(n,r))return;rv.set(r),t.uniformMatrix2fv(this.addr,!1,rv),Ln(n,r)}}function E4(t,e){const n=this.cache,r=e.elements;if(r===void 0){if(Pn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ln(n,e)}else{if(Pn(n,r))return;iv.set(r),t.uniformMatrix3fv(this.addr,!1,iv),Ln(n,r)}}function M4(t,e){const n=this.cache,r=e.elements;if(r===void 0){if(Pn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ln(n,e)}else{if(Pn(n,r))return;nv.set(r),t.uniformMatrix4fv(this.addr,!1,nv),Ln(n,r)}}function T4(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function w4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Pn(n,e))return;t.uniform2iv(this.addr,e),Ln(n,e)}}function A4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Pn(n,e))return;t.uniform3iv(this.addr,e),Ln(n,e)}}function R4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Pn(n,e))return;t.uniform4iv(this.addr,e),Ln(n,e)}}function C4(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function b4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Pn(n,e))return;t.uniform2uiv(this.addr,e),Ln(n,e)}}function P4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Pn(n,e))return;t.uniform3uiv(this.addr,e),Ln(n,e)}}function L4(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Pn(n,e))return;t.uniform4uiv(this.addr,e),Ln(n,e)}}function D4(t,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(t.uniform1i(this.addr,o),r[0]=o);let a;this.type===t.SAMPLER_2D_SHADOW?(J1.compareFunction=U2,a=J1):a=$2,n.setTexture2D(e||a,o)}function I4(t,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(t.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||Q2,o)}function N4(t,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(t.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||J2,o)}function U4(t,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(t.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||Z2,o)}function F4(t){switch(t){case 5126:return _4;case 35664:return v4;case 35665:return x4;case 35666:return y4;case 35674:return S4;case 35675:return E4;case 35676:return M4;case 5124:case 35670:return T4;case 35667:case 35671:return w4;case 35668:case 35672:return A4;case 35669:case 35673:return R4;case 5125:return C4;case 36294:return b4;case 36295:return P4;case 36296:return L4;case 35678:case 36198:case 36298:case 36306:case 35682:return D4;case 35679:case 36299:case 36307:return I4;case 35680:case 36300:case 36308:case 36293:return N4;case 36289:case 36303:case 36311:case 36292:return U4}}function O4(t,e){t.uniform1fv(this.addr,e)}function k4(t,e){const n=Za(e,this.size,2);t.uniform2fv(this.addr,n)}function B4(t,e){const n=Za(e,this.size,3);t.uniform3fv(this.addr,n)}function z4(t,e){const n=Za(e,this.size,4);t.uniform4fv(this.addr,n)}function H4(t,e){const n=Za(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function V4(t,e){const n=Za(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function G4(t,e){const n=Za(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function W4(t,e){t.uniform1iv(this.addr,e)}function X4(t,e){t.uniform2iv(this.addr,e)}function j4(t,e){t.uniform3iv(this.addr,e)}function Y4(t,e){t.uniform4iv(this.addr,e)}function q4(t,e){t.uniform1uiv(this.addr,e)}function K4(t,e){t.uniform2uiv(this.addr,e)}function $4(t,e){t.uniform3uiv(this.addr,e)}function Z4(t,e){t.uniform4uiv(this.addr,e)}function Q4(t,e,n){const r=this.cache,o=e.length,a=Df(n,o);Pn(r,a)||(t.uniform1iv(this.addr,a),Ln(r,a));for(let u=0;u!==o;++u)n.setTexture2D(e[u]||$2,a[u])}function J4(t,e,n){const r=this.cache,o=e.length,a=Df(n,o);Pn(r,a)||(t.uniform1iv(this.addr,a),Ln(r,a));for(let u=0;u!==o;++u)n.setTexture3D(e[u]||Q2,a[u])}function eA(t,e,n){const r=this.cache,o=e.length,a=Df(n,o);Pn(r,a)||(t.uniform1iv(this.addr,a),Ln(r,a));for(let u=0;u!==o;++u)n.setTextureCube(e[u]||J2,a[u])}function tA(t,e,n){const r=this.cache,o=e.length,a=Df(n,o);Pn(r,a)||(t.uniform1iv(this.addr,a),Ln(r,a));for(let u=0;u!==o;++u)n.setTexture2DArray(e[u]||Z2,a[u])}function nA(t){switch(t){case 5126:return O4;case 35664:return k4;case 35665:return B4;case 35666:return z4;case 35674:return H4;case 35675:return V4;case 35676:return G4;case 5124:case 35670:return W4;case 35667:case 35671:return X4;case 35668:case 35672:return j4;case 35669:case 35673:return Y4;case 5125:return q4;case 36294:return K4;case 36295:return $4;case 36296:return Z4;case 35678:case 36198:case 36298:case 36306:case 35682:return Q4;case 35679:case 36299:case 36307:return J4;case 35680:case 36300:case 36308:case 36293:return eA;case 36289:case 36303:case 36311:case 36292:return tA}}class iA{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=F4(n.type)}}class rA{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=nA(n.type)}}class sA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let a=0,u=o.length;a!==u;++a){const f=o[a];f.setValue(e,n[f.id],r)}}}const pp=/(\w+)(\])?(\[|\.)?/g;function sv(t,e){t.seq.push(e),t.map[e.id]=e}function oA(t,e,n){const r=t.name,o=r.length;for(pp.lastIndex=0;;){const a=pp.exec(r),u=pp.lastIndex;let f=a[1];const h=a[2]==="]",p=a[3];if(h&&(f=f|0),p===void 0||p==="["&&u+2===o){sv(n,p===void 0?new iA(f,t,e):new rA(f,t,e));break}else{let _=n.map[f];_===void 0&&(_=new sA(f),sv(n,_)),n=_}}}class pf{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const a=e.getActiveUniform(n,o),u=e.getUniformLocation(n,a.name);oA(a,u,this)}}setValue(e,n,r,o){const a=this.map[n];a!==void 0&&a.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let a=0,u=n.length;a!==u;++a){const f=n[a],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,a=e.length;o!==a;++o){const u=e[o];u.id in n&&r.push(u)}return r}}function ov(t,e,n){const r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r}const aA=37297;let lA=0;function uA(t,e){const n=t.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let u=o;u<a;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${n[u]}`)}return r.join(`
`)}const av=new St;function cA(t){Ut._getMatrix(av,Ut.workingColorSpace,t);const e=`mat3( ${av.elements.map(n=>n.toFixed(4))} )`;switch(Ut.getTransfer(t)){case _f:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function lv(t,e,n){const r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";const u=/ERROR: 0:(\d+)/.exec(a);if(u){const f=parseInt(u[1]);return n.toUpperCase()+`

`+a+`

`+uA(t.getShaderSource(e),f)}else return a}function fA(t,e){const n=cA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function dA(t,e){let n;switch(e){case pE:n="Linear";break;case mE:n="Reinhard";break;case gE:n="Cineon";break;case _E:n="ACESFilmic";break;case xE:n="AgX";break;case yE:n="Neutral";break;case vE:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const nf=new K;function hA(){Ut.getLuminanceCoefficients(nf);const t=nf.x.toFixed(4),e=nf.y.toFixed(4),n=nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kl).join(`
`)}function mA(t){const e=[];for(const n in t){const r=t[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function gA(t,e){const n={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const a=t.getActiveAttrib(e,o),u=a.name;let f=1;a.type===t.FLOAT_MAT2&&(f=2),a.type===t.FLOAT_MAT3&&(f=3),a.type===t.FLOAT_MAT4&&(f=4),n[u]={type:a.type,location:t.getAttribLocation(e,u),locationSize:f}}return n}function Kl(t){return t!==""}function uv(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _A=/^[ \t]*#include +<([\w\d./]+)>/gm;function mm(t){return t.replace(_A,xA)}const vA=new Map;function xA(t,e){let n=Et[e];if(n===void 0){const r=vA.get(e);if(r!==void 0)n=Et[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return mm(n)}const yA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fv(t){return t.replace(yA,SA)}function SA(t,e,n,r){let o="";for(let a=parseInt(e);a<parseInt(n);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function dv(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function EA(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===T2?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===YS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Jr&&(e="SHADOWMAP_TYPE_VSM"),e}function MA(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ua:case Fa:e="ENVMAP_TYPE_CUBE";break;case bf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TA(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Fa&&(e="ENVMAP_MODE_REFRACTION"),e}function wA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case w2:e="ENVMAP_BLENDING_MULTIPLY";break;case dE:e="ENVMAP_BLENDING_MIX";break;case hE:e="ENVMAP_BLENDING_ADD";break}return e}function AA(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function RA(t,e,n,r){const o=t.getContext(),a=n.defines;let u=n.vertexShader,f=n.fragmentShader;const h=EA(n),p=MA(n),g=TA(n),_=wA(n),x=AA(n),S=pA(n),T=mA(a),A=o.createProgram();let y,v,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(Kl).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(Kl).join(`
`),v.length>0&&(v+=`
`)):(y=[dv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kl).join(`
`),v=[dv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ws?"#define TONE_MAPPING":"",n.toneMapping!==Ws?Et.tonemapping_pars_fragment:"",n.toneMapping!==Ws?dA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,fA("linearToOutputTexel",n.outputColorSpace),hA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Kl).join(`
`)),u=mm(u),u=uv(u,n),u=cv(u,n),f=mm(f),f=uv(f,n),f=cv(f,n),u=fv(u),f=fv(f),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===w1?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===w1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const D=I+y+u,b=I+v+f,B=ov(o,o.VERTEX_SHADER,D),F=ov(o,o.FRAGMENT_SHADER,b);o.attachShader(A,B),o.attachShader(A,F),n.index0AttributeName!==void 0?o.bindAttribLocation(A,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(A,0,"position"),o.linkProgram(A);function k(V){if(t.debug.checkShaderErrors){const Q=o.getProgramInfoLog(A)||"",te=o.getShaderInfoLog(B)||"",he=o.getShaderInfoLog(F)||"",le=Q.trim(),de=te.trim(),ce=he.trim();let H=!0,ue=!0;if(o.getProgramParameter(A,o.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(o,A,B,F);else{const se=lv(o,B,"vertex"),U=lv(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(A,o.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+le+`
`+se+`
`+U)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(de===""||ce==="")&&(ue=!1);ue&&(V.diagnostics={runnable:H,programLog:le,vertexShader:{log:de,prefix:y},fragmentShader:{log:ce,prefix:v}})}o.deleteShader(B),o.deleteShader(F),j=new pf(o,A),C=gA(o,A)}let j;this.getUniforms=function(){return j===void 0&&k(this),j};let C;this.getAttributes=function(){return C===void 0&&k(this),C};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(A,aA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(A),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=B,this.fragmentShader=F,this}let CA=0;class bA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),a=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new PA(e),n.set(e,r)),r}}class PA{constructor(e){this.id=CA++,this.code=e,this.usedTimes=0}}function LA(t,e,n,r,o,a,u){const f=new B2,h=new bA,p=new Set,g=[],_=o.logarithmicDepthBuffer,x=o.vertexTextures;let S=o.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return p.add(C),C===0?"uv":`uv${C}`}function y(C,R,V,Q,te){const he=Q.fog,le=te.geometry,de=C.isMeshStandardMaterial?Q.environment:null,ce=(C.isMeshStandardMaterial?n:e).get(C.envMap||de),H=ce&&ce.mapping===bf?ce.image.height:null,ue=T[C.type];C.precision!==null&&(S=o.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const se=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,U=se!==void 0?se.length:0;let ee=0;le.morphAttributes.position!==void 0&&(ee=1),le.morphAttributes.normal!==void 0&&(ee=2),le.morphAttributes.color!==void 0&&(ee=3);let Be,ze,Ve,Z;if(ue){const Ct=Mr[ue];Be=Ct.vertexShader,ze=Ct.fragmentShader}else Be=C.vertexShader,ze=C.fragmentShader,h.update(C),Ve=h.getVertexShaderID(C),Z=h.getFragmentShaderID(C);const fe=t.getRenderTarget(),Ee=t.state.buffers.depth.getReversed(),Pe=te.isInstancedMesh===!0,Ne=te.isBatchedMesh===!0,vt=!!C.map,un=!!C.matcap,N=!!ce,It=!!C.aoMap,ht=!!C.lightMap,at=!!C.bumpMap,Ge=!!C.normalMap,Ie=!!C.displacementMap,Re=!!C.emissiveMap,it=!!C.metalnessMap,yt=!!C.roughnessMap,Rt=C.anisotropy>0,P=C.clearcoat>0,M=C.dispersion>0,q=C.iridescence>0,ae=C.sheen>0,re=C.transmission>0,oe=Rt&&!!C.anisotropyMap,$e=P&&!!C.clearcoatMap,ye=P&&!!C.clearcoatNormalMap,ke=P&&!!C.clearcoatRoughnessMap,We=q&&!!C.iridescenceMap,xe=q&&!!C.iridescenceThicknessMap,Ae=ae&&!!C.sheenColorMap,st=ae&&!!C.sheenRoughnessMap,Xe=!!C.specularMap,be=!!C.specularColorMap,pt=!!C.specularIntensityMap,z=re&&!!C.transmissionMap,ve=re&&!!C.thicknessMap,we=!!C.gradientMap,Ce=!!C.alphaMap,ge=C.alphaTest>0,pe=!!C.alphaHash,Ke=!!C.extensions;let xt=Ws;C.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(xt=t.toneMapping);const zt={shaderID:ue,shaderType:C.type,shaderName:C.name,vertexShader:Be,fragmentShader:ze,defines:C.defines,customVertexShaderID:Ve,customFragmentShaderID:Z,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:Ne,batchingColor:Ne&&te._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&te.instanceColor!==null,instancingMorph:Pe&&te.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:fe===null?t.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Oa,alphaToCoverage:!!C.alphaToCoverage,map:vt,matcap:un,envMap:N,envMapMode:N&&ce.mapping,envMapCubeUVHeight:H,aoMap:It,lightMap:ht,bumpMap:at,normalMap:Ge,displacementMap:x&&Ie,emissiveMap:Re,normalMapObjectSpace:Ge&&C.normalMapType===wE,normalMapTangentSpace:Ge&&C.normalMapType===TE,metalnessMap:it,roughnessMap:yt,anisotropy:Rt,anisotropyMap:oe,clearcoat:P,clearcoatMap:$e,clearcoatNormalMap:ye,clearcoatRoughnessMap:ke,dispersion:M,iridescence:q,iridescenceMap:We,iridescenceThicknessMap:xe,sheen:ae,sheenColorMap:Ae,sheenRoughnessMap:st,specularMap:Xe,specularColorMap:be,specularIntensityMap:pt,transmission:re,transmissionMap:z,thicknessMap:ve,gradientMap:we,opaque:C.transparent===!1&&C.blending===Pa&&C.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ge,alphaHash:pe,combine:C.combine,mapUv:vt&&A(C.map.channel),aoMapUv:It&&A(C.aoMap.channel),lightMapUv:ht&&A(C.lightMap.channel),bumpMapUv:at&&A(C.bumpMap.channel),normalMapUv:Ge&&A(C.normalMap.channel),displacementMapUv:Ie&&A(C.displacementMap.channel),emissiveMapUv:Re&&A(C.emissiveMap.channel),metalnessMapUv:it&&A(C.metalnessMap.channel),roughnessMapUv:yt&&A(C.roughnessMap.channel),anisotropyMapUv:oe&&A(C.anisotropyMap.channel),clearcoatMapUv:$e&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:ye&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:st&&A(C.sheenRoughnessMap.channel),specularMapUv:Xe&&A(C.specularMap.channel),specularColorMapUv:be&&A(C.specularColorMap.channel),specularIntensityMapUv:pt&&A(C.specularIntensityMap.channel),transmissionMapUv:z&&A(C.transmissionMap.channel),thicknessMapUv:ve&&A(C.thicknessMap.channel),alphaMapUv:Ce&&A(C.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Ge||Rt),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!le.attributes.uv&&(vt||Ce),fog:!!he,useFog:C.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ee,skinning:te.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ee,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:C.dithering,shadowMapEnabled:t.shadowMap.enabled&&V.length>0,shadowMapType:t.shadowMap.type,toneMapping:xt,decodeVideoTexture:vt&&C.map.isVideoTexture===!0&&Ut.getTransfer(C.map.colorSpace)===Gt,decodeVideoTextureEmissive:Re&&C.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(C.emissiveMap.colorSpace)===Gt,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===es,flipSided:C.side===ai,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ke&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&C.extensions.multiDraw===!0||Ne)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return zt.vertexUv1s=p.has(1),zt.vertexUv2s=p.has(2),zt.vertexUv3s=p.has(3),p.clear(),zt}function v(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const V in C.defines)R.push(V),R.push(C.defines[V]);return C.isRawShaderMaterial===!1&&(I(R,C),D(R,C),R.push(t.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function I(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function D(C,R){f.disableAll(),R.supportsVertexTextures&&f.enable(0),R.instancing&&f.enable(1),R.instancingColor&&f.enable(2),R.instancingMorph&&f.enable(3),R.matcap&&f.enable(4),R.envMap&&f.enable(5),R.normalMapObjectSpace&&f.enable(6),R.normalMapTangentSpace&&f.enable(7),R.clearcoat&&f.enable(8),R.iridescence&&f.enable(9),R.alphaTest&&f.enable(10),R.vertexColors&&f.enable(11),R.vertexAlphas&&f.enable(12),R.vertexUv1s&&f.enable(13),R.vertexUv2s&&f.enable(14),R.vertexUv3s&&f.enable(15),R.vertexTangents&&f.enable(16),R.anisotropy&&f.enable(17),R.alphaHash&&f.enable(18),R.batching&&f.enable(19),R.dispersion&&f.enable(20),R.batchingColor&&f.enable(21),R.gradientMap&&f.enable(22),C.push(f.mask),f.disableAll(),R.fog&&f.enable(0),R.useFog&&f.enable(1),R.flatShading&&f.enable(2),R.logarithmicDepthBuffer&&f.enable(3),R.reversedDepthBuffer&&f.enable(4),R.skinning&&f.enable(5),R.morphTargets&&f.enable(6),R.morphNormals&&f.enable(7),R.morphColors&&f.enable(8),R.premultipliedAlpha&&f.enable(9),R.shadowMapEnabled&&f.enable(10),R.doubleSided&&f.enable(11),R.flipSided&&f.enable(12),R.useDepthPacking&&f.enable(13),R.dithering&&f.enable(14),R.transmission&&f.enable(15),R.sheen&&f.enable(16),R.opaque&&f.enable(17),R.pointsUvs&&f.enable(18),R.decodeVideoTexture&&f.enable(19),R.decodeVideoTextureEmissive&&f.enable(20),R.alphaToCoverage&&f.enable(21),C.push(f.mask)}function b(C){const R=T[C.type];let V;if(R){const Q=Mr[R];V=eM.clone(Q.uniforms)}else V=C.uniforms;return V}function B(C,R){let V;for(let Q=0,te=g.length;Q<te;Q++){const he=g[Q];if(he.cacheKey===R){V=he,++V.usedTimes;break}}return V===void 0&&(V=new RA(t,R,C,a),g.push(V)),V}function F(C){if(--C.usedTimes===0){const R=g.indexOf(C);g[R]=g[g.length-1],g.pop(),C.destroy()}}function k(C){h.remove(C)}function j(){h.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:b,acquireProgram:B,releaseProgram:F,releaseShaderCache:k,programs:g,dispose:j}}function DA(){let t=new WeakMap;function e(u){return t.has(u)}function n(u){let f=t.get(u);return f===void 0&&(f={},t.set(u,f)),f}function r(u){t.delete(u)}function o(u,f,h){t.get(u)[f]=h}function a(){t=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:a}}function IA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function hv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function pv(){const t=[];let e=0;const n=[],r=[],o=[];function a(){e=0,n.length=0,r.length=0,o.length=0}function u(_,x,S,T,A,y){let v=t[e];return v===void 0?(v={id:_.id,object:_,geometry:x,material:S,groupOrder:T,renderOrder:_.renderOrder,z:A,group:y},t[e]=v):(v.id=_.id,v.object=_,v.geometry=x,v.material=S,v.groupOrder=T,v.renderOrder=_.renderOrder,v.z=A,v.group=y),e++,v}function f(_,x,S,T,A,y){const v=u(_,x,S,T,A,y);S.transmission>0?r.push(v):S.transparent===!0?o.push(v):n.push(v)}function h(_,x,S,T,A,y){const v=u(_,x,S,T,A,y);S.transmission>0?r.unshift(v):S.transparent===!0?o.unshift(v):n.unshift(v)}function p(_,x){n.length>1&&n.sort(_||IA),r.length>1&&r.sort(x||hv),o.length>1&&o.sort(x||hv)}function g(){for(let _=e,x=t.length;_<x;_++){const S=t[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:r,transparent:o,init:a,push:f,unshift:h,finish:g,sort:p}}function NA(){let t=new WeakMap;function e(r,o){const a=t.get(r);let u;return a===void 0?(u=new pv,t.set(r,[u])):o>=a.length?(u=new pv,a.push(u)):u=a[o],u}function n(){t=new WeakMap}return{get:e,dispose:n}}function UA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new K,color:new Ft};break;case"SpotLight":n={position:new K,direction:new K,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new K,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":n={direction:new K,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":n={color:new Ft,position:new K,halfWidth:new K,halfHeight:new K};break}return t[e.id]=n,n}}}function FA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let OA=0;function kA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BA(t){const e=new UA,n=FA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new K);const o=new K,a=new Sn,u=new Sn;function f(p){let g=0,_=0,x=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let S=0,T=0,A=0,y=0,v=0,I=0,D=0,b=0,B=0,F=0,k=0;p.sort(kA);for(let C=0,R=p.length;C<R;C++){const V=p[C],Q=V.color,te=V.intensity,he=V.distance,le=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)g+=Q.r*te,_+=Q.g*te,x+=Q.b*te;else if(V.isLightProbe){for(let de=0;de<9;de++)r.probe[de].addScaledVector(V.sh.coefficients[de],te);k++}else if(V.isDirectionalLight){const de=e.get(V);if(de.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ce=V.shadow,H=n.get(V);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,r.directionalShadow[S]=H,r.directionalShadowMap[S]=le,r.directionalShadowMatrix[S]=V.shadow.matrix,I++}r.directional[S]=de,S++}else if(V.isSpotLight){const de=e.get(V);de.position.setFromMatrixPosition(V.matrixWorld),de.color.copy(Q).multiplyScalar(te),de.distance=he,de.coneCos=Math.cos(V.angle),de.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),de.decay=V.decay,r.spot[A]=de;const ce=V.shadow;if(V.map&&(r.spotLightMap[B]=V.map,B++,ce.updateMatrices(V),V.castShadow&&F++),r.spotLightMatrix[A]=ce.matrix,V.castShadow){const H=n.get(V);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,r.spotShadow[A]=H,r.spotShadowMap[A]=le,b++}A++}else if(V.isRectAreaLight){const de=e.get(V);de.color.copy(Q).multiplyScalar(te),de.halfWidth.set(V.width*.5,0,0),de.halfHeight.set(0,V.height*.5,0),r.rectArea[y]=de,y++}else if(V.isPointLight){const de=e.get(V);if(de.color.copy(V.color).multiplyScalar(V.intensity),de.distance=V.distance,de.decay=V.decay,V.castShadow){const ce=V.shadow,H=n.get(V);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,H.shadowCameraNear=ce.camera.near,H.shadowCameraFar=ce.camera.far,r.pointShadow[T]=H,r.pointShadowMap[T]=le,r.pointShadowMatrix[T]=V.shadow.matrix,D++}r.point[T]=de,T++}else if(V.isHemisphereLight){const de=e.get(V);de.skyColor.copy(V.color).multiplyScalar(te),de.groundColor.copy(V.groundColor).multiplyScalar(te),r.hemi[v]=de,v++}}y>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=x;const j=r.hash;(j.directionalLength!==S||j.pointLength!==T||j.spotLength!==A||j.rectAreaLength!==y||j.hemiLength!==v||j.numDirectionalShadows!==I||j.numPointShadows!==D||j.numSpotShadows!==b||j.numSpotMaps!==B||j.numLightProbes!==k)&&(r.directional.length=S,r.spot.length=A,r.rectArea.length=y,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=b+B-F,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=k,j.directionalLength=S,j.pointLength=T,j.spotLength=A,j.rectAreaLength=y,j.hemiLength=v,j.numDirectionalShadows=I,j.numPointShadows=D,j.numSpotShadows=b,j.numSpotMaps=B,j.numLightProbes=k,r.version=OA++)}function h(p,g){let _=0,x=0,S=0,T=0,A=0;const y=g.matrixWorldInverse;for(let v=0,I=p.length;v<I;v++){const D=p[v];if(D.isDirectionalLight){const b=r.directional[_];b.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(y),_++}else if(D.isSpotLight){const b=r.spot[S];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(y),S++}else if(D.isRectAreaLight){const b=r.rectArea[T];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),u.identity(),a.copy(D.matrixWorld),a.premultiply(y),u.extractRotation(a),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),b.halfWidth.applyMatrix4(u),b.halfHeight.applyMatrix4(u),T++}else if(D.isPointLight){const b=r.point[x];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const b=r.hemi[A];b.direction.setFromMatrixPosition(D.matrixWorld),b.direction.transformDirection(y),A++}}}return{setup:f,setupView:h,state:r}}function mv(t){const e=new BA(t),n=[],r=[];function o(g){p.camera=g,n.length=0,r.length=0}function a(g){n.push(g)}function u(g){r.push(g)}function f(){e.setup(n)}function h(g){e.setupView(n,g)}const p={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:f,setupLightsView:h,pushLight:a,pushShadow:u}}function zA(t){let e=new WeakMap;function n(o,a=0){const u=e.get(o);let f;return u===void 0?(f=new mv(t),e.set(o,[f])):a>=u.length?(f=new mv(t),u.push(f)):f=u[a],f}function r(){e=new WeakMap}return{get:n,dispose:r}}const HA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function GA(t,e,n){let r=new j2;const o=new Xt,a=new Xt,u=new gn,f=new dM({depthPacking:ME}),h=new hM,p={},g=n.maxTextureSize,_={[js]:ai,[ai]:js,[es]:es},x=new os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:HA,fragmentShader:VA}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const T=new Lr;T.setAttribute("position",new Cr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Ar(T,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T2;let v=this.type;this.render=function(F,k,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const C=t.getRenderTarget(),R=t.getActiveCubeFace(),V=t.getActiveMipmapLevel(),Q=t.state;Q.setBlending(Gs),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const te=v!==Jr&&this.type===Jr,he=v===Jr&&this.type!==Jr;for(let le=0,de=F.length;le<de;le++){const ce=F[le],H=ce.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const ue=H.getFrameExtents();if(o.multiply(ue),a.copy(H.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(a.x=Math.floor(g/ue.x),o.x=a.x*ue.x,H.mapSize.x=a.x),o.y>g&&(a.y=Math.floor(g/ue.y),o.y=a.y*ue.y,H.mapSize.y=a.y)),H.map===null||te===!0||he===!0){const U=this.type!==Jr?{minFilter:dr,magFilter:dr}:{};H.map!==null&&H.map.dispose(),H.map=new Io(o.x,o.y,U),H.map.texture.name=ce.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();const se=H.getViewportCount();for(let U=0;U<se;U++){const ee=H.getViewport(U);u.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),Q.viewport(u),H.updateMatrices(ce,U),r=H.getFrustum(),b(k,j,H.camera,ce,this.type)}H.isPointLightShadow!==!0&&this.type===Jr&&I(H,j),H.needsUpdate=!1}v=this.type,y.needsUpdate=!1,t.setRenderTarget(C,R,V)};function I(F,k){const j=e.update(A);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,S.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Io(o.x,o.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,t.setRenderTarget(F.mapPass),t.clear(),t.renderBufferDirect(k,null,j,x,A,null),S.uniforms.shadow_pass.value=F.mapPass.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,t.setRenderTarget(F.map),t.clear(),t.renderBufferDirect(k,null,j,S,A,null)}function D(F,k,j,C){let R=null;const V=j.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(V!==void 0)R=V;else if(R=j.isPointLight===!0?h:f,t.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const Q=R.uuid,te=k.uuid;let he=p[Q];he===void 0&&(he={},p[Q]=he);let le=he[te];le===void 0&&(le=R.clone(),he[te]=le,k.addEventListener("dispose",B)),R=le}if(R.visible=k.visible,R.wireframe=k.wireframe,C===Jr?R.side=k.shadowSide!==null?k.shadowSide:k.side:R.side=k.shadowSide!==null?k.shadowSide:_[k.side],R.alphaMap=k.alphaMap,R.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,R.map=k.map,R.clipShadows=k.clipShadows,R.clippingPlanes=k.clippingPlanes,R.clipIntersection=k.clipIntersection,R.displacementMap=k.displacementMap,R.displacementScale=k.displacementScale,R.displacementBias=k.displacementBias,R.wireframeLinewidth=k.wireframeLinewidth,R.linewidth=k.linewidth,j.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Q=t.properties.get(R);Q.light=j}return R}function b(F,k,j,C,R){if(F.visible===!1)return;if(F.layers.test(k.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&R===Jr)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,F.matrixWorld);const te=e.update(F),he=F.material;if(Array.isArray(he)){const le=te.groups;for(let de=0,ce=le.length;de<ce;de++){const H=le[de],ue=he[H.materialIndex];if(ue&&ue.visible){const se=D(F,ue,C,R);F.onBeforeShadow(t,F,k,j,te,se,H),t.renderBufferDirect(j,null,te,se,F,H),F.onAfterShadow(t,F,k,j,te,se,H)}}}else if(he.visible){const le=D(F,he,C,R);F.onBeforeShadow(t,F,k,j,te,le,null),t.renderBufferDirect(j,null,te,le,F,null),F.onAfterShadow(t,F,k,j,te,le,null)}}const Q=F.children;for(let te=0,he=Q.length;te<he;te++)b(Q[te],k,j,C,R)}function B(F){F.target.removeEventListener("dispose",B);for(const j in p){const C=p[j],R=F.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const WA={[Cp]:bp,[Pp]:Ip,[Lp]:Np,[Na]:Dp,[bp]:Cp,[Ip]:Pp,[Np]:Lp,[Dp]:Na};function XA(t,e){function n(){let z=!1;const ve=new gn;let we=null;const Ce=new gn(0,0,0,0);return{setMask:function(ge){we!==ge&&!z&&(t.colorMask(ge,ge,ge,ge),we=ge)},setLocked:function(ge){z=ge},setClear:function(ge,pe,Ke,xt,zt){zt===!0&&(ge*=xt,pe*=xt,Ke*=xt),ve.set(ge,pe,Ke,xt),Ce.equals(ve)===!1&&(t.clearColor(ge,pe,Ke,xt),Ce.copy(ve))},reset:function(){z=!1,we=null,Ce.set(-1,0,0,0)}}}function r(){let z=!1,ve=!1,we=null,Ce=null,ge=null;return{setReversed:function(pe){if(ve!==pe){const Ke=e.get("EXT_clip_control");pe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ve=pe;const xt=ge;ge=null,this.setClear(xt)}},getReversed:function(){return ve},setTest:function(pe){pe?fe(t.DEPTH_TEST):Ee(t.DEPTH_TEST)},setMask:function(pe){we!==pe&&!z&&(t.depthMask(pe),we=pe)},setFunc:function(pe){if(ve&&(pe=WA[pe]),Ce!==pe){switch(pe){case Cp:t.depthFunc(t.NEVER);break;case bp:t.depthFunc(t.ALWAYS);break;case Pp:t.depthFunc(t.LESS);break;case Na:t.depthFunc(t.LEQUAL);break;case Lp:t.depthFunc(t.EQUAL);break;case Dp:t.depthFunc(t.GEQUAL);break;case Ip:t.depthFunc(t.GREATER);break;case Np:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ce=pe}},setLocked:function(pe){z=pe},setClear:function(pe){ge!==pe&&(ve&&(pe=1-pe),t.clearDepth(pe),ge=pe)},reset:function(){z=!1,we=null,Ce=null,ge=null,ve=!1}}}function o(){let z=!1,ve=null,we=null,Ce=null,ge=null,pe=null,Ke=null,xt=null,zt=null;return{setTest:function(Ct){z||(Ct?fe(t.STENCIL_TEST):Ee(t.STENCIL_TEST))},setMask:function(Ct){ve!==Ct&&!z&&(t.stencilMask(Ct),ve=Ct)},setFunc:function(Ct,ki,Vn){(we!==Ct||Ce!==ki||ge!==Vn)&&(t.stencilFunc(Ct,ki,Vn),we=Ct,Ce=ki,ge=Vn)},setOp:function(Ct,ki,Vn){(pe!==Ct||Ke!==ki||xt!==Vn)&&(t.stencilOp(Ct,ki,Vn),pe=Ct,Ke=ki,xt=Vn)},setLocked:function(Ct){z=Ct},setClear:function(Ct){zt!==Ct&&(t.clearStencil(Ct),zt=Ct)},reset:function(){z=!1,ve=null,we=null,Ce=null,ge=null,pe=null,Ke=null,xt=null,zt=null}}}const a=new n,u=new r,f=new o,h=new WeakMap,p=new WeakMap;let g={},_={},x=new WeakMap,S=[],T=null,A=!1,y=null,v=null,I=null,D=null,b=null,B=null,F=null,k=new Ft(0,0,0),j=0,C=!1,R=null,V=null,Q=null,te=null,he=null;const le=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let de=!1,ce=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(H)[1]),de=ce>=1):H.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),de=ce>=2);let ue=null,se={};const U=t.getParameter(t.SCISSOR_BOX),ee=t.getParameter(t.VIEWPORT),Be=new gn().fromArray(U),ze=new gn().fromArray(ee);function Ve(z,ve,we,Ce){const ge=new Uint8Array(4),pe=t.createTexture();t.bindTexture(z,pe),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ke=0;Ke<we;Ke++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(ve,0,t.RGBA,1,1,Ce,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(ve+Ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return pe}const Z={};Z[t.TEXTURE_2D]=Ve(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=Ve(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=Ve(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=Ve(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),f.setClear(0),fe(t.DEPTH_TEST),u.setFunc(Na),at(!1),Ge(y1),fe(t.CULL_FACE),It(Gs);function fe(z){g[z]!==!0&&(t.enable(z),g[z]=!0)}function Ee(z){g[z]!==!1&&(t.disable(z),g[z]=!1)}function Pe(z,ve){return _[z]!==ve?(t.bindFramebuffer(z,ve),_[z]=ve,z===t.DRAW_FRAMEBUFFER&&(_[t.FRAMEBUFFER]=ve),z===t.FRAMEBUFFER&&(_[t.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ne(z,ve){let we=S,Ce=!1;if(z){we=x.get(ve),we===void 0&&(we=[],x.set(ve,we));const ge=z.textures;if(we.length!==ge.length||we[0]!==t.COLOR_ATTACHMENT0){for(let pe=0,Ke=ge.length;pe<Ke;pe++)we[pe]=t.COLOR_ATTACHMENT0+pe;we.length=ge.length,Ce=!0}}else we[0]!==t.BACK&&(we[0]=t.BACK,Ce=!0);Ce&&t.drawBuffers(we)}function vt(z){return T!==z?(t.useProgram(z),T=z,!0):!1}const un={[So]:t.FUNC_ADD,[KS]:t.FUNC_SUBTRACT,[$S]:t.FUNC_REVERSE_SUBTRACT};un[ZS]=t.MIN,un[QS]=t.MAX;const N={[JS]:t.ZERO,[eE]:t.ONE,[tE]:t.SRC_COLOR,[Ap]:t.SRC_ALPHA,[aE]:t.SRC_ALPHA_SATURATE,[sE]:t.DST_COLOR,[iE]:t.DST_ALPHA,[nE]:t.ONE_MINUS_SRC_COLOR,[Rp]:t.ONE_MINUS_SRC_ALPHA,[oE]:t.ONE_MINUS_DST_COLOR,[rE]:t.ONE_MINUS_DST_ALPHA,[lE]:t.CONSTANT_COLOR,[uE]:t.ONE_MINUS_CONSTANT_COLOR,[cE]:t.CONSTANT_ALPHA,[fE]:t.ONE_MINUS_CONSTANT_ALPHA};function It(z,ve,we,Ce,ge,pe,Ke,xt,zt,Ct){if(z===Gs){A===!0&&(Ee(t.BLEND),A=!1);return}if(A===!1&&(fe(t.BLEND),A=!0),z!==qS){if(z!==y||Ct!==C){if((v!==So||b!==So)&&(t.blendEquation(t.FUNC_ADD),v=So,b=So),Ct)switch(z){case Pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wp:t.blendFunc(t.ONE,t.ONE);break;case S1:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case E1:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wp:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case S1:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E1:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}I=null,D=null,B=null,F=null,k.set(0,0,0),j=0,y=z,C=Ct}return}ge=ge||ve,pe=pe||we,Ke=Ke||Ce,(ve!==v||ge!==b)&&(t.blendEquationSeparate(un[ve],un[ge]),v=ve,b=ge),(we!==I||Ce!==D||pe!==B||Ke!==F)&&(t.blendFuncSeparate(N[we],N[Ce],N[pe],N[Ke]),I=we,D=Ce,B=pe,F=Ke),(xt.equals(k)===!1||zt!==j)&&(t.blendColor(xt.r,xt.g,xt.b,zt),k.copy(xt),j=zt),y=z,C=!1}function ht(z,ve){z.side===es?Ee(t.CULL_FACE):fe(t.CULL_FACE);let we=z.side===ai;ve&&(we=!we),at(we),z.blending===Pa&&z.transparent===!1?It(Gs):It(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),u.setFunc(z.depthFunc),u.setTest(z.depthTest),u.setMask(z.depthWrite),a.setMask(z.colorWrite);const Ce=z.stencilWrite;f.setTest(Ce),Ce&&(f.setMask(z.stencilWriteMask),f.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),f.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):Ee(t.SAMPLE_ALPHA_TO_COVERAGE)}function at(z){R!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),R=z)}function Ge(z){z!==XS?(fe(t.CULL_FACE),z!==V&&(z===y1?t.cullFace(t.BACK):z===jS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ee(t.CULL_FACE),V=z}function Ie(z){z!==Q&&(de&&t.lineWidth(z),Q=z)}function Re(z,ve,we){z?(fe(t.POLYGON_OFFSET_FILL),(te!==ve||he!==we)&&(t.polygonOffset(ve,we),te=ve,he=we)):Ee(t.POLYGON_OFFSET_FILL)}function it(z){z?fe(t.SCISSOR_TEST):Ee(t.SCISSOR_TEST)}function yt(z){z===void 0&&(z=t.TEXTURE0+le-1),ue!==z&&(t.activeTexture(z),ue=z)}function Rt(z,ve,we){we===void 0&&(ue===null?we=t.TEXTURE0+le-1:we=ue);let Ce=se[we];Ce===void 0&&(Ce={type:void 0,texture:void 0},se[we]=Ce),(Ce.type!==z||Ce.texture!==ve)&&(ue!==we&&(t.activeTexture(we),ue=we),t.bindTexture(z,ve||Z[z]),Ce.type=z,Ce.texture=ve)}function P(){const z=se[ue];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function M(){try{t.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{t.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{t.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{t.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{t.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $e(){try{t.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{t.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{t.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(){try{t.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{t.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(z){Be.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),Be.copy(z))}function st(z){ze.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),ze.copy(z))}function Xe(z,ve){let we=p.get(ve);we===void 0&&(we=new WeakMap,p.set(ve,we));let Ce=we.get(z);Ce===void 0&&(Ce=t.getUniformBlockIndex(ve,z.name),we.set(z,Ce))}function be(z,ve){const Ce=p.get(ve).get(z);h.get(ve)!==Ce&&(t.uniformBlockBinding(ve,Ce,z.__bindingPointIndex),h.set(ve,Ce))}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),u.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),g={},ue=null,se={},_={},x=new WeakMap,S=[],T=null,A=!1,y=null,v=null,I=null,D=null,b=null,B=null,F=null,k=new Ft(0,0,0),j=0,C=!1,R=null,V=null,Q=null,te=null,he=null,Be.set(0,0,t.canvas.width,t.canvas.height),ze.set(0,0,t.canvas.width,t.canvas.height),a.reset(),u.reset(),f.reset()}return{buffers:{color:a,depth:u,stencil:f},enable:fe,disable:Ee,bindFramebuffer:Pe,drawBuffers:Ne,useProgram:vt,setBlending:It,setMaterial:ht,setFlipSided:at,setCullFace:Ge,setLineWidth:Ie,setPolygonOffset:Re,setScissorTest:it,activeTexture:yt,bindTexture:Rt,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:We,texImage3D:xe,updateUBOMapping:Xe,uniformBlockBinding:be,texStorage2D:ye,texStorage3D:ke,texSubImage2D:ae,texSubImage3D:re,compressedTexSubImage2D:oe,compressedTexSubImage3D:$e,scissor:Ae,viewport:st,reset:pt}}function jA(t,e,n,r,o,a,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Xt,g=new WeakMap;let _;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,M){return S?new OffscreenCanvas(P,M):xf("canvas")}function A(P,M,q){let ae=1;const re=Rt(P);if((re.width>q||re.height>q)&&(ae=q/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const oe=Math.floor(ae*re.width),$e=Math.floor(ae*re.height);_===void 0&&(_=T(oe,$e));const ye=M?T(oe,$e):_;return ye.width=oe,ye.height=$e,ye.getContext("2d").drawImage(P,0,0,oe,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+oe+"x"+$e+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function y(P){return P.generateMipmaps}function v(P){t.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function D(P,M,q,ae,re=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe=M;if(M===t.RED&&(q===t.FLOAT&&(oe=t.R32F),q===t.HALF_FLOAT&&(oe=t.R16F),q===t.UNSIGNED_BYTE&&(oe=t.R8)),M===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(oe=t.R8UI),q===t.UNSIGNED_SHORT&&(oe=t.R16UI),q===t.UNSIGNED_INT&&(oe=t.R32UI),q===t.BYTE&&(oe=t.R8I),q===t.SHORT&&(oe=t.R16I),q===t.INT&&(oe=t.R32I)),M===t.RG&&(q===t.FLOAT&&(oe=t.RG32F),q===t.HALF_FLOAT&&(oe=t.RG16F),q===t.UNSIGNED_BYTE&&(oe=t.RG8)),M===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(oe=t.RG8UI),q===t.UNSIGNED_SHORT&&(oe=t.RG16UI),q===t.UNSIGNED_INT&&(oe=t.RG32UI),q===t.BYTE&&(oe=t.RG8I),q===t.SHORT&&(oe=t.RG16I),q===t.INT&&(oe=t.RG32I)),M===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(oe=t.RGB8UI),q===t.UNSIGNED_SHORT&&(oe=t.RGB16UI),q===t.UNSIGNED_INT&&(oe=t.RGB32UI),q===t.BYTE&&(oe=t.RGB8I),q===t.SHORT&&(oe=t.RGB16I),q===t.INT&&(oe=t.RGB32I)),M===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(oe=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(oe=t.RGBA16UI),q===t.UNSIGNED_INT&&(oe=t.RGBA32UI),q===t.BYTE&&(oe=t.RGBA8I),q===t.SHORT&&(oe=t.RGBA16I),q===t.INT&&(oe=t.RGBA32I)),M===t.RGB&&(q===t.UNSIGNED_INT_5_9_9_9_REV&&(oe=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(oe=t.R11F_G11F_B10F)),M===t.RGBA){const $e=re?_f:Ut.getTransfer(ae);q===t.FLOAT&&(oe=t.RGBA32F),q===t.HALF_FLOAT&&(oe=t.RGBA16F),q===t.UNSIGNED_BYTE&&(oe=$e===Gt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function b(P,M){let q;return P?M===null||M===Do||M===ru?q=t.DEPTH24_STENCIL8:M===ns?q=t.DEPTH32F_STENCIL8:M===iu&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Do||M===ru?q=t.DEPTH_COMPONENT24:M===ns?q=t.DEPTH_COMPONENT32F:M===iu&&(q=t.DEPTH_COMPONENT16),q}function B(P,M){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==dr&&P.minFilter!==Tr?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function F(P){const M=P.target;M.removeEventListener("dispose",F),j(M),M.isVideoTexture&&g.delete(M)}function k(P){const M=P.target;M.removeEventListener("dispose",k),R(M)}function j(P){const M=r.get(P);if(M.__webglInit===void 0)return;const q=P.source,ae=x.get(q);if(ae){const re=ae[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&C(P),Object.keys(ae).length===0&&x.delete(q)}r.remove(P)}function C(P){const M=r.get(P);t.deleteTexture(M.__webglTexture);const q=P.source,ae=x.get(q);delete ae[M.__cacheKey],u.memory.textures--}function R(P){const M=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let re=0;re<M.__webglFramebuffer[ae].length;re++)t.deleteFramebuffer(M.__webglFramebuffer[ae][re]);else t.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)t.deleteFramebuffer(M.__webglFramebuffer[ae]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const q=P.textures;for(let ae=0,re=q.length;ae<re;ae++){const oe=r.get(q[ae]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),u.memory.textures--),r.remove(q[ae])}r.remove(P)}let V=0;function Q(){V=0}function te(){const P=V;return P>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),V+=1,P}function he(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function le(P,M){const q=r.get(P);if(P.isVideoTexture&&it(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const ae=P.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+M)}function de(P,M){const q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Z(q,P,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+M)}function ce(P,M){const q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Z(q,P,M);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+M)}function H(P,M){const q=r.get(P);if(P.version>0&&q.__version!==P.version){fe(q,P,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+M)}const ue={[Op]:t.REPEAT,[Mo]:t.CLAMP_TO_EDGE,[kp]:t.MIRRORED_REPEAT},se={[dr]:t.NEAREST,[SE]:t.NEAREST_MIPMAP_NEAREST,[Ic]:t.NEAREST_MIPMAP_LINEAR,[Tr]:t.LINEAR,[kh]:t.LINEAR_MIPMAP_NEAREST,[To]:t.LINEAR_MIPMAP_LINEAR},U={[AE]:t.NEVER,[DE]:t.ALWAYS,[RE]:t.LESS,[U2]:t.LEQUAL,[CE]:t.EQUAL,[LE]:t.GEQUAL,[bE]:t.GREATER,[PE]:t.NOTEQUAL};function ee(P,M){if(M.type===ns&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Tr||M.magFilter===kh||M.magFilter===Ic||M.magFilter===To||M.minFilter===Tr||M.minFilter===kh||M.minFilter===Ic||M.minFilter===To)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,ue[M.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,ue[M.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,ue[M.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,se[M.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,U[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dr||M.minFilter!==Ic&&M.minFilter!==To||M.type===ns&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,o.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function Be(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",F));const ae=M.source;let re=x.get(ae);re===void 0&&(re={},x.set(ae,re));const oe=he(M);if(oe!==P.__cacheKey){re[oe]===void 0&&(re[oe]={texture:t.createTexture(),usedTimes:0},u.memory.textures++,q=!0),re[oe].usedTimes++;const $e=re[P.__cacheKey];$e!==void 0&&(re[P.__cacheKey].usedTimes--,$e.usedTimes===0&&C(M)),P.__cacheKey=oe,P.__webglTexture=re[oe].texture}return q}function ze(P,M,q){return Math.floor(Math.floor(P/q)/M)}function Ve(P,M,q,ae){const oe=P.updateRanges;if(oe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,q,ae,M.data);else{oe.sort((xe,Ae)=>xe.start-Ae.start);let $e=0;for(let xe=1;xe<oe.length;xe++){const Ae=oe[$e],st=oe[xe],Xe=Ae.start+Ae.count,be=ze(st.start,M.width,4),pt=ze(Ae.start,M.width,4);st.start<=Xe+1&&be===pt&&ze(st.start+st.count-1,M.width,4)===be?Ae.count=Math.max(Ae.count,st.start+st.count-Ae.start):(++$e,oe[$e]=st)}oe.length=$e+1;const ye=t.getParameter(t.UNPACK_ROW_LENGTH),ke=t.getParameter(t.UNPACK_SKIP_PIXELS),We=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let xe=0,Ae=oe.length;xe<Ae;xe++){const st=oe[xe],Xe=Math.floor(st.start/4),be=Math.ceil(st.count/4),pt=Xe%M.width,z=Math.floor(Xe/M.width),ve=be,we=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,pt),t.pixelStorei(t.UNPACK_SKIP_ROWS,z),n.texSubImage2D(t.TEXTURE_2D,0,pt,z,ve,we,q,ae,M.data)}P.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ye),t.pixelStorei(t.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(t.UNPACK_SKIP_ROWS,We)}}function Z(P,M,q){let ae=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=t.TEXTURE_3D);const re=Be(P,M),oe=M.source;n.bindTexture(ae,P.__webglTexture,t.TEXTURE0+q);const $e=r.get(oe);if(oe.version!==$e.__version||re===!0){n.activeTexture(t.TEXTURE0+q);const ye=Ut.getPrimaries(Ut.workingColorSpace),ke=M.colorSpace===zs?null:Ut.getPrimaries(M.colorSpace),We=M.colorSpace===zs||ye===ke?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let xe=A(M.image,!1,o.maxTextureSize);xe=yt(M,xe);const Ae=a.convert(M.format,M.colorSpace),st=a.convert(M.type);let Xe=D(M.internalFormat,Ae,st,M.colorSpace,M.isVideoTexture);ee(ae,M);let be;const pt=M.mipmaps,z=M.isVideoTexture!==!0,ve=$e.__version===void 0||re===!0,we=oe.dataReady,Ce=B(M,xe);if(M.isDepthTexture)Xe=b(M.format===ou,M.type),ve&&(z?n.texStorage2D(t.TEXTURE_2D,1,Xe,xe.width,xe.height):n.texImage2D(t.TEXTURE_2D,0,Xe,xe.width,xe.height,0,Ae,st,null));else if(M.isDataTexture)if(pt.length>0){z&&ve&&n.texStorage2D(t.TEXTURE_2D,Ce,Xe,pt[0].width,pt[0].height);for(let ge=0,pe=pt.length;ge<pe;ge++)be=pt[ge],z?we&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,be.width,be.height,Ae,st,be.data):n.texImage2D(t.TEXTURE_2D,ge,Xe,be.width,be.height,0,Ae,st,be.data);M.generateMipmaps=!1}else z?(ve&&n.texStorage2D(t.TEXTURE_2D,Ce,Xe,xe.width,xe.height),we&&Ve(M,xe,Ae,st)):n.texImage2D(t.TEXTURE_2D,0,Xe,xe.width,xe.height,0,Ae,st,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,Xe,pt[0].width,pt[0].height,xe.depth);for(let ge=0,pe=pt.length;ge<pe;ge++)if(be=pt[ge],M.format!==fr)if(Ae!==null)if(z){if(we)if(M.layerUpdates.size>0){const Ke=X1(be.width,be.height,M.format,M.type);for(const xt of M.layerUpdates){const zt=be.data.subarray(xt*Ke/be.data.BYTES_PER_ELEMENT,(xt+1)*Ke/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,xt,be.width,be.height,1,Ae,zt)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,xe.depth,Ae,be.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,Xe,be.width,be.height,xe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?we&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,xe.depth,Ae,st,be.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,Xe,be.width,be.height,xe.depth,0,Ae,st,be.data)}else{z&&ve&&n.texStorage2D(t.TEXTURE_2D,Ce,Xe,pt[0].width,pt[0].height);for(let ge=0,pe=pt.length;ge<pe;ge++)be=pt[ge],M.format!==fr?Ae!==null?z?we&&n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,be.width,be.height,Ae,be.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,Xe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?we&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,be.width,be.height,Ae,st,be.data):n.texImage2D(t.TEXTURE_2D,ge,Xe,be.width,be.height,0,Ae,st,be.data)}else if(M.isDataArrayTexture)if(z){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,Xe,xe.width,xe.height,xe.depth),we)if(M.layerUpdates.size>0){const ge=X1(xe.width,xe.height,M.format,M.type);for(const pe of M.layerUpdates){const Ke=xe.data.subarray(pe*ge/xe.data.BYTES_PER_ELEMENT,(pe+1)*ge/xe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,pe,xe.width,xe.height,1,Ae,st,Ke)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ae,st,xe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Xe,xe.width,xe.height,xe.depth,0,Ae,st,xe.data);else if(M.isData3DTexture)z?(ve&&n.texStorage3D(t.TEXTURE_3D,Ce,Xe,xe.width,xe.height,xe.depth),we&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ae,st,xe.data)):n.texImage3D(t.TEXTURE_3D,0,Xe,xe.width,xe.height,xe.depth,0,Ae,st,xe.data);else if(M.isFramebufferTexture){if(ve)if(z)n.texStorage2D(t.TEXTURE_2D,Ce,Xe,xe.width,xe.height);else{let ge=xe.width,pe=xe.height;for(let Ke=0;Ke<Ce;Ke++)n.texImage2D(t.TEXTURE_2D,Ke,Xe,ge,pe,0,Ae,st,null),ge>>=1,pe>>=1}}else if(pt.length>0){if(z&&ve){const ge=Rt(pt[0]);n.texStorage2D(t.TEXTURE_2D,Ce,Xe,ge.width,ge.height)}for(let ge=0,pe=pt.length;ge<pe;ge++)be=pt[ge],z?we&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ae,st,be):n.texImage2D(t.TEXTURE_2D,ge,Xe,Ae,st,be);M.generateMipmaps=!1}else if(z){if(ve){const ge=Rt(xe);n.texStorage2D(t.TEXTURE_2D,Ce,Xe,ge.width,ge.height)}we&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ae,st,xe)}else n.texImage2D(t.TEXTURE_2D,0,Xe,Ae,st,xe);y(M)&&v(ae),$e.__version=oe.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function fe(P,M,q){if(M.image.length!==6)return;const ae=Be(P,M),re=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+q);const oe=r.get(re);if(re.version!==oe.__version||ae===!0){n.activeTexture(t.TEXTURE0+q);const $e=Ut.getPrimaries(Ut.workingColorSpace),ye=M.colorSpace===zs?null:Ut.getPrimaries(M.colorSpace),ke=M.colorSpace===zs||$e===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const We=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let pe=0;pe<6;pe++)!We&&!xe?Ae[pe]=A(M.image[pe],!0,o.maxCubemapSize):Ae[pe]=xe?M.image[pe].image:M.image[pe],Ae[pe]=yt(M,Ae[pe]);const st=Ae[0],Xe=a.convert(M.format,M.colorSpace),be=a.convert(M.type),pt=D(M.internalFormat,Xe,be,M.colorSpace),z=M.isVideoTexture!==!0,ve=oe.__version===void 0||ae===!0,we=re.dataReady;let Ce=B(M,st);ee(t.TEXTURE_CUBE_MAP,M);let ge;if(We){z&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ce,pt,st.width,st.height);for(let pe=0;pe<6;pe++){ge=Ae[pe].mipmaps;for(let Ke=0;Ke<ge.length;Ke++){const xt=ge[Ke];M.format!==fr?Xe!==null?z?we&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,0,0,xt.width,xt.height,Xe,xt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?we&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,0,0,xt.width,xt.height,Xe,be,xt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke,pt,xt.width,xt.height,0,Xe,be,xt.data)}}}else{if(ge=M.mipmaps,z&&ve){ge.length>0&&Ce++;const pe=Rt(Ae[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ce,pt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(xe){z?we&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ae[pe].width,Ae[pe].height,Xe,be,Ae[pe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,pt,Ae[pe].width,Ae[pe].height,0,Xe,be,Ae[pe].data);for(let Ke=0;Ke<ge.length;Ke++){const zt=ge[Ke].image[pe].image;z?we&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,0,0,zt.width,zt.height,Xe,be,zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,pt,zt.width,zt.height,0,Xe,be,zt.data)}}else{z?we&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Xe,be,Ae[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,pt,Xe,be,Ae[pe]);for(let Ke=0;Ke<ge.length;Ke++){const xt=ge[Ke];z?we&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,0,0,Xe,be,xt.image[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ke+1,pt,Xe,be,xt.image[pe])}}}y(M)&&v(t.TEXTURE_CUBE_MAP),oe.__version=re.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ee(P,M,q,ae,re,oe){const $e=a.convert(q.format,q.colorSpace),ye=a.convert(q.type),ke=D(q.internalFormat,$e,ye,q.colorSpace),We=r.get(M),xe=r.get(q);if(xe.__renderTarget=M,!We.__hasExternalTextures){const Ae=Math.max(1,M.width>>oe),st=Math.max(1,M.height>>oe);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,oe,ke,Ae,st,M.depth,0,$e,ye,null):n.texImage2D(re,oe,ke,Ae,st,0,$e,ye,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Re(M)?f.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,re,xe.__webglTexture,0,Ie(M)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,re,xe.__webglTexture,oe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pe(P,M,q){if(t.bindRenderbuffer(t.RENDERBUFFER,P),M.depthBuffer){const ae=M.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,oe=b(M.stencilBuffer,re),$e=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=Ie(M);Re(M)?f.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ye,oe,M.width,M.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,ye,oe,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,oe,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,$e,t.RENDERBUFFER,P)}else{const ae=M.textures;for(let re=0;re<ae.length;re++){const oe=ae[re],$e=a.convert(oe.format,oe.colorSpace),ye=a.convert(oe.type),ke=D(oe.internalFormat,$e,ye,oe.colorSpace),We=Ie(M);q&&Re(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,We,ke,M.width,M.height):Re(M)?f.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,We,ke,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,ke,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ne(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=r.get(M.depthTexture);ae.__renderTarget=M,(!ae.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),le(M.depthTexture,0);const re=ae.__webglTexture,oe=Ie(M);if(M.depthTexture.format===su)Re(M)?f.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(M.depthTexture.format===ou)Re(M)?f.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function vt(P){const M=r.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const ae=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){const re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ae}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ae=P.texture.mipmaps;ae&&ae.length>0?Ne(M.__webglFramebuffer[0],P):Ne(M.__webglFramebuffer,P)}else if(q){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=t.createRenderbuffer(),Pe(M.__webglDepthbuffer[ae],P,!1);else{const re=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[ae];t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,oe)}}else{const ae=P.texture.mipmaps;if(ae&&ae.length>0?n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),Pe(M.__webglDepthbuffer,P,!1);else{const re=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,oe),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,oe)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function un(P,M,q){const ae=r.get(P);M!==void 0&&Ee(ae.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&vt(P)}function N(P){const M=P.texture,q=r.get(P),ae=r.get(M);P.addEventListener("dispose",k);const re=P.textures,oe=P.isWebGLCubeRenderTarget===!0,$e=re.length>1;if($e||(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=M.version,u.memory.textures++),oe){q.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ye]=[];for(let ke=0;ke<M.mipmaps.length;ke++)q.__webglFramebuffer[ye][ke]=t.createFramebuffer()}else q.__webglFramebuffer[ye]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)q.__webglFramebuffer[ye]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if($e)for(let ye=0,ke=re.length;ye<ke;ye++){const We=r.get(re[ye]);We.__webglTexture===void 0&&(We.__webglTexture=t.createTexture(),u.memory.textures++)}if(P.samples>0&&Re(P)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ye=0;ye<re.length;ye++){const ke=re[ye];q.__webglColorRenderbuffer[ye]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[ye]);const We=a.convert(ke.format,ke.colorSpace),xe=a.convert(ke.type),Ae=D(ke.internalFormat,We,xe,ke.colorSpace,P.isXRRenderTarget===!0),st=Ie(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,st,Ae,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,q.__webglColorRenderbuffer[ye])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),Pe(q.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(oe){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),ee(t.TEXTURE_CUBE_MAP,M);for(let ye=0;ye<6;ye++)if(M.mipmaps&&M.mipmaps.length>0)for(let ke=0;ke<M.mipmaps.length;ke++)Ee(q.__webglFramebuffer[ye][ke],P,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke);else Ee(q.__webglFramebuffer[ye],P,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);y(M)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if($e){for(let ye=0,ke=re.length;ye<ke;ye++){const We=re[ye],xe=r.get(We);let Ae=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ae=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Ae,xe.__webglTexture),ee(Ae,We),Ee(q.__webglFramebuffer,P,We,t.COLOR_ATTACHMENT0+ye,Ae,0),y(We)&&v(Ae)}n.unbindTexture()}else{let ye=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ye,ae.__webglTexture),ee(ye,M),M.mipmaps&&M.mipmaps.length>0)for(let ke=0;ke<M.mipmaps.length;ke++)Ee(q.__webglFramebuffer[ke],P,M,t.COLOR_ATTACHMENT0,ye,ke);else Ee(q.__webglFramebuffer,P,M,t.COLOR_ATTACHMENT0,ye,0);y(M)&&v(ye),n.unbindTexture()}P.depthBuffer&&vt(P)}function It(P){const M=P.textures;for(let q=0,ae=M.length;q<ae;q++){const re=M[q];if(y(re)){const oe=I(P),$e=r.get(re).__webglTexture;n.bindTexture(oe,$e),v(oe),n.unbindTexture()}}}const ht=[],at=[];function Ge(P){if(P.samples>0){if(Re(P)===!1){const M=P.textures,q=P.width,ae=P.height;let re=t.COLOR_BUFFER_BIT;const oe=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$e=r.get(P),ye=M.length>1;if(ye)for(let We=0;We<M.length;We++)n.bindFramebuffer(t.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+We,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,$e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+We,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer);const ke=P.texture.mipmaps;ke&&ke.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let We=0;We<M.length;We++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),ye){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,$e.__webglColorRenderbuffer[We]);const xe=r.get(M[We]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,xe,0)}t.blitFramebuffer(0,0,q,ae,0,0,q,ae,re,t.NEAREST),h===!0&&(ht.length=0,at.length=0,ht.push(t.COLOR_ATTACHMENT0+We),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ht.push(oe),at.push(oe),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,at)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ht))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ye)for(let We=0;We<M.length;We++){n.bindFramebuffer(t.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+We,t.RENDERBUFFER,$e.__webglColorRenderbuffer[We]);const xe=r.get(M[We]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,$e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+We,t.TEXTURE_2D,xe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&h){const M=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function Ie(P){return Math.min(o.maxSamples,P.samples)}function Re(P){const M=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function it(P){const M=u.render.frame;g.get(P)!==M&&(g.set(P,M),P.update())}function yt(P,M){const q=P.colorSpace,ae=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Oa&&q!==zs&&(Ut.getTransfer(q)===Gt?(ae!==fr||re!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=te,this.resetTextureUnits=Q,this.setTexture2D=le,this.setTexture2DArray=de,this.setTexture3D=ce,this.setTextureCube=H,this.rebindTextures=un,this.setupRenderTarget=N,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Re}function YA(t,e){function n(r,o=zs){let a;const u=Ut.getTransfer(o);if(r===rs)return t.UNSIGNED_BYTE;if(r===km)return t.UNSIGNED_SHORT_4_4_4_4;if(r===Bm)return t.UNSIGNED_SHORT_5_5_5_1;if(r===b2)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===P2)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===R2)return t.BYTE;if(r===C2)return t.SHORT;if(r===iu)return t.UNSIGNED_SHORT;if(r===Om)return t.INT;if(r===Do)return t.UNSIGNED_INT;if(r===ns)return t.FLOAT;if(r===du)return t.HALF_FLOAT;if(r===L2)return t.ALPHA;if(r===D2)return t.RGB;if(r===fr)return t.RGBA;if(r===su)return t.DEPTH_COMPONENT;if(r===ou)return t.DEPTH_STENCIL;if(r===I2)return t.RED;if(r===zm)return t.RED_INTEGER;if(r===N2)return t.RG;if(r===Hm)return t.RG_INTEGER;if(r===Vm)return t.RGBA_INTEGER;if(r===cf||r===ff||r===df||r===hf)if(u===Gt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cf)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ff)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===df)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hf)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cf)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ff)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===df)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hf)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bp||r===zp||r===Hp||r===Vp)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Bp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Gp||r===Wp||r===Xp)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Gp||r===Wp)return u===Gt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Xp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===jp||r===Yp||r===qp||r===Kp||r===$p||r===Zp||r===Qp||r===Jp||r===em||r===tm||r===nm||r===im||r===rm||r===sm)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===jp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Yp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Kp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$p)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jp)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===em)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tm)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nm)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===im)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===rm)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===sm)return u===Gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===om||r===am||r===lm)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===om)return u===Gt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===am)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===lm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===um||r===cm||r===fm||r===dm)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===um)return a.COMPRESSED_RED_RGTC1_EXT;if(r===cm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fm)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===dm)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ru?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:n}}const qA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KA=`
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

}`;class $A{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const r=new q2(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new os({vertexShader:qA,fragmentShader:KA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ar(new Lf(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZA extends $a{constructor(e,n){super();const r=this;let o=null,a=1,u=null,f="local-floor",h=1,p=null,g=null,_=null,x=null,S=null,T=null;const A=typeof XRWebGLBinding<"u",y=new $A,v={},I=n.getContextAttributes();let D=null,b=null;const B=[],F=[],k=new Xt;let j=null;const C=new $i;C.viewport=new gn;const R=new $i;R.viewport=new gn;const V=[C,R],Q=new _M;let te=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=B[Z];return fe===void 0&&(fe=new ap,B[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=B[Z];return fe===void 0&&(fe=new ap,B[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=B[Z];return fe===void 0&&(fe=new ap,B[Z]=fe),fe.getHandSpace()};function le(Z){const fe=F.indexOf(Z.inputSource);if(fe===-1)return;const Ee=B[fe];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,p||u),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function de(){o.removeEventListener("select",le),o.removeEventListener("selectstart",le),o.removeEventListener("selectend",le),o.removeEventListener("squeeze",le),o.removeEventListener("squeezestart",le),o.removeEventListener("squeezeend",le),o.removeEventListener("end",de),o.removeEventListener("inputsourceschange",ce);for(let Z=0;Z<B.length;Z++){const fe=F[Z];fe!==null&&(F[Z]=null,B[Z].disconnect(fe))}te=null,he=null,y.reset();for(const Z in v)delete v[Z];e.setRenderTarget(D),S=null,x=null,_=null,o=null,b=null,Ve.stop(),r.isPresenting=!1,e.setPixelRatio(j),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){f=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(Z){p=Z},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return _===null&&A&&(_=new XRWebGLBinding(o,n)),_},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(D=e.getRenderTarget(),o.addEventListener("select",le),o.addEventListener("selectstart",le),o.addEventListener("selectend",le),o.addEventListener("squeeze",le),o.addEventListener("squeezestart",le),o.addEventListener("squeezeend",le),o.addEventListener("end",de),o.addEventListener("inputsourceschange",ce),I.xrCompatible!==!0&&await n.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(k),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Pe=null,Ne=null;I.depth&&(Ne=I.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ee=I.stencil?ou:su,Pe=I.stencil?ru:Do);const vt={colorFormat:n.RGBA8,depthFormat:Ne,scaleFactor:a};_=this.getBinding(),x=_.createProjectionLayer(vt),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),b=new Io(x.textureWidth,x.textureHeight,{format:fr,type:rs,depthTexture:new Y2(x.textureWidth,x.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Ee={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:a};S=new XRWebGLLayer(o,n,Ee),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new Io(S.framebufferWidth,S.framebufferHeight,{format:fr,type:rs,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(f),Ve.setContext(o),Ve.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ce(Z){for(let fe=0;fe<Z.removed.length;fe++){const Ee=Z.removed[fe],Pe=F.indexOf(Ee);Pe>=0&&(F[Pe]=null,B[Pe].disconnect(Ee))}for(let fe=0;fe<Z.added.length;fe++){const Ee=Z.added[fe];let Pe=F.indexOf(Ee);if(Pe===-1){for(let vt=0;vt<B.length;vt++)if(vt>=F.length){F.push(Ee),Pe=vt;break}else if(F[vt]===null){F[vt]=Ee,Pe=vt;break}if(Pe===-1)break}const Ne=B[Pe];Ne&&Ne.connect(Ee)}}const H=new K,ue=new K;function se(Z,fe,Ee){H.setFromMatrixPosition(fe.matrixWorld),ue.setFromMatrixPosition(Ee.matrixWorld);const Pe=H.distanceTo(ue),Ne=fe.projectionMatrix.elements,vt=Ee.projectionMatrix.elements,un=Ne[14]/(Ne[10]-1),N=Ne[14]/(Ne[10]+1),It=(Ne[9]+1)/Ne[5],ht=(Ne[9]-1)/Ne[5],at=(Ne[8]-1)/Ne[0],Ge=(vt[8]+1)/vt[0],Ie=un*at,Re=un*Ge,it=Pe/(-at+Ge),yt=it*-at;if(fe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(yt),Z.translateZ(it),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ne[10]===-1)Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Rt=un+it,P=N+it,M=Ie-yt,q=Re+(Pe-yt),ae=It*N/P*Rt,re=ht*N/P*Rt;Z.projectionMatrix.makePerspective(M,q,ae,re,Rt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function U(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let fe=Z.near,Ee=Z.far;y.texture!==null&&(y.depthNear>0&&(fe=y.depthNear),y.depthFar>0&&(Ee=y.depthFar)),Q.near=R.near=C.near=fe,Q.far=R.far=C.far=Ee,(te!==Q.near||he!==Q.far)&&(o.updateRenderState({depthNear:Q.near,depthFar:Q.far}),te=Q.near,he=Q.far),Q.layers.mask=Z.layers.mask|6,C.layers.mask=Q.layers.mask&3,R.layers.mask=Q.layers.mask&5;const Pe=Z.parent,Ne=Q.cameras;U(Q,Pe);for(let vt=0;vt<Ne.length;vt++)U(Ne[vt],Pe);Ne.length===2?se(Q,C,R):Q.projectionMatrix.copy(C.projectionMatrix),ee(Z,Q,Pe)};function ee(Z,fe,Ee){Ee===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hm*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(Z){h=Z,x!==null&&(x.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Q)},this.getCameraTexture=function(Z){return v[Z]};let Be=null;function ze(Z,fe){if(g=fe.getViewerPose(p||u),T=fe,g!==null){const Ee=g.views;S!==null&&(e.setRenderTargetFramebuffer(b,S.framebuffer),e.setRenderTarget(b));let Pe=!1;Ee.length!==Q.cameras.length&&(Q.cameras.length=0,Pe=!0);for(let N=0;N<Ee.length;N++){const It=Ee[N];let ht=null;if(S!==null)ht=S.getViewport(It);else{const Ge=_.getViewSubImage(x,It);ht=Ge.viewport,N===0&&(e.setRenderTargetTextures(b,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(b))}let at=V[N];at===void 0&&(at=new $i,at.layers.enable(N),at.viewport=new gn,V[N]=at),at.matrix.fromArray(It.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(It.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ht.x,ht.y,ht.width,ht.height),N===0&&(Q.matrix.copy(at.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Pe===!0&&Q.cameras.push(at)}const Ne=o.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&A){_=r.getBinding();const N=_.getDepthInformation(Ee[0]);N&&N.isValid&&N.texture&&y.init(N,o.renderState)}if(Ne&&Ne.includes("camera-access")&&A){e.state.unbindTexture(),_=r.getBinding();for(let N=0;N<Ee.length;N++){const It=Ee[N].camera;if(It){let ht=v[It];ht||(ht=new q2,v[It]=ht);const at=_.getCameraImage(It);ht.sourceTexture=at}}}}for(let Ee=0;Ee<B.length;Ee++){const Pe=F[Ee],Ne=B[Ee];Pe!==null&&Ne!==void 0&&Ne.update(Pe,fe,p||u)}Be&&Be(Z,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),T=null}const Ve=new K2;Ve.setAnimationLoop(ze),this.setAnimationLoop=function(Z){Be=Z},this.dispose=function(){}}}const _o=new ss,QA=new Sn;function JA(t,e){function n(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,G2(t)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function o(y,v,I,D,b){v.isMeshBasicMaterial||v.isMeshLambertMaterial?a(y,v):v.isMeshToonMaterial?(a(y,v),_(y,v)):v.isMeshPhongMaterial?(a(y,v),g(y,v)):v.isMeshStandardMaterial?(a(y,v),x(y,v),v.isMeshPhysicalMaterial&&S(y,v,b)):v.isMeshMatcapMaterial?(a(y,v),T(y,v)):v.isMeshDepthMaterial?a(y,v):v.isMeshDistanceMaterial?(a(y,v),A(y,v)):v.isMeshNormalMaterial?a(y,v):v.isLineBasicMaterial?(u(y,v),v.isLineDashedMaterial&&f(y,v)):v.isPointsMaterial?h(y,v,I,D):v.isSpriteMaterial?p(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,n(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,n(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,n(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===ai&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,n(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===ai&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,n(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,n(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,n(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const I=e.get(v),D=I.envMap,b=I.envMapRotation;D&&(y.envMap.value=D,_o.copy(b),_o.x*=-1,_o.y*=-1,_o.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),y.envMapRotation.value.setFromMatrix4(QA.makeRotationFromEuler(_o)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,n(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,n(v.aoMap,y.aoMapTransform))}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,n(v.map,y.mapTransform))}function f(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,I,D){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*I,y.scale.value=D*.5,v.map&&(y.map.value=v.map,n(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,n(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,n(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,n(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function g(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function x(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,n(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,n(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function S(y,v,I){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,n(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,n(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,n(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,n(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,n(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ai&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,n(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,n(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=I.texture,y.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,n(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,n(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,n(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,n(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,n(v.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,v){v.matcap&&(y.matcap.value=v.matcap)}function A(y,v){const I=e.get(v).light;y.referencePosition.value.setFromMatrixPosition(I.matrixWorld),y.nearDistance.value=I.shadow.camera.near,y.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function eR(t,e,n,r){let o={},a={},u=[];const f=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function h(I,D){const b=D.program;r.uniformBlockBinding(I,b)}function p(I,D){let b=o[I.id];b===void 0&&(T(I),b=g(I),o[I.id]=b,I.addEventListener("dispose",y));const B=D.program;r.updateUBOMapping(I,B);const F=e.render.frame;a[I.id]!==F&&(x(I),a[I.id]=F)}function g(I){const D=_();I.__bindingPointIndex=D;const b=t.createBuffer(),B=I.__size,F=I.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,B,F),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,D,b),b}function _(){for(let I=0;I<f;I++)if(u.indexOf(I)===-1)return u.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){const D=o[I.id],b=I.uniforms,B=I.__cache;t.bindBuffer(t.UNIFORM_BUFFER,D);for(let F=0,k=b.length;F<k;F++){const j=Array.isArray(b[F])?b[F]:[b[F]];for(let C=0,R=j.length;C<R;C++){const V=j[C];if(S(V,F,C,B)===!0){const Q=V.__offset,te=Array.isArray(V.value)?V.value:[V.value];let he=0;for(let le=0;le<te.length;le++){const de=te[le],ce=A(de);typeof de=="number"||typeof de=="boolean"?(V.__data[0]=de,t.bufferSubData(t.UNIFORM_BUFFER,Q+he,V.__data)):de.isMatrix3?(V.__data[0]=de.elements[0],V.__data[1]=de.elements[1],V.__data[2]=de.elements[2],V.__data[3]=0,V.__data[4]=de.elements[3],V.__data[5]=de.elements[4],V.__data[6]=de.elements[5],V.__data[7]=0,V.__data[8]=de.elements[6],V.__data[9]=de.elements[7],V.__data[10]=de.elements[8],V.__data[11]=0):(de.toArray(V.__data,he),he+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,Q,V.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function S(I,D,b,B){const F=I.value,k=D+"_"+b;if(B[k]===void 0)return typeof F=="number"||typeof F=="boolean"?B[k]=F:B[k]=F.clone(),!0;{const j=B[k];if(typeof F=="number"||typeof F=="boolean"){if(j!==F)return B[k]=F,!0}else if(j.equals(F)===!1)return j.copy(F),!0}return!1}function T(I){const D=I.uniforms;let b=0;const B=16;for(let k=0,j=D.length;k<j;k++){const C=Array.isArray(D[k])?D[k]:[D[k]];for(let R=0,V=C.length;R<V;R++){const Q=C[R],te=Array.isArray(Q.value)?Q.value:[Q.value];for(let he=0,le=te.length;he<le;he++){const de=te[he],ce=A(de),H=b%B,ue=H%ce.boundary,se=H+ue;b+=ue,se!==0&&B-se<ce.storage&&(b+=B-se),Q.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=b,b+=ce.storage}}}const F=b%B;return F>0&&(b+=B-F),I.__size=b,I.__cache={},this}function A(I){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=48,D.storage=48):I.isMatrix4?(D.boundary=64,D.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),D}function y(I){const D=I.target;D.removeEventListener("dispose",y);const b=u.indexOf(D.__bindingPointIndex);u.splice(b,1),t.deleteBuffer(o[D.id]),delete o[D.id],delete a[D.id]}function v(){for(const I in o)t.deleteBuffer(o[I]);u=[],o={},a={}}return{bind:h,update:p,dispose:v}}class tR{constructor(e={}){const{canvas:n=NE(),context:r=null,depth:o=!0,stencil:a=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const T=new Uint32Array(4),A=new Int32Array(4);let y=null,v=null;const I=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let B=!1;this._outputColorSpace=Ki;let F=0,k=0,j=null,C=-1,R=null;const V=new gn,Q=new gn;let te=null;const he=new Ft(0);let le=0,de=n.width,ce=n.height,H=1,ue=null,se=null;const U=new gn(0,0,de,ce),ee=new gn(0,0,de,ce);let Be=!1;const ze=new j2;let Ve=!1,Z=!1;const fe=new Sn,Ee=new K,Pe=new gn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function un(){return j===null?H:1}let N=r;function It(w,X){return n.getContext(w,X)}try{const w={alpha:!0,depth:o,stencil:a,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Fm}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",Ce,!1),n.addEventListener("webglcontextcreationerror",ge,!1),N===null){const X="webgl2";if(N=It(X,w),N===null)throw It(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ht,at,Ge,Ie,Re,it,yt,Rt,P,M,q,ae,re,oe,$e,ye,ke,We,xe,Ae,st,Xe,be,pt;function z(){ht=new f4(N),ht.init(),Xe=new YA(N,ht),at=new r4(N,ht,e,Xe),Ge=new XA(N,ht),at.reversedDepthBuffer&&x&&Ge.buffers.depth.setReversed(!0),Ie=new p4(N),Re=new DA,it=new jA(N,ht,Ge,Re,at,Xe,Ie),yt=new o4(b),Rt=new c4(b),P=new yM(N),be=new n4(N,P),M=new d4(N,P,Ie,be),q=new g4(N,M,P,Ie),xe=new m4(N,at,it),ye=new s4(Re),ae=new LA(b,yt,Rt,ht,at,be,ye),re=new JA(b,Re),oe=new NA,$e=new zA(ht),We=new t4(b,yt,Rt,Ge,q,S,h),ke=new GA(b,q,at),pt=new eR(N,Ie,at,Ge),Ae=new i4(N,ht,Ie),st=new h4(N,ht,Ie),Ie.programs=ae.programs,b.capabilities=at,b.extensions=ht,b.properties=Re,b.renderLists=oe,b.shadowMap=ke,b.state=Ge,b.info=Ie}z();const ve=new ZA(b,N);this.xr=ve,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(de,ce,!1))},this.getSize=function(w){return w.set(de,ce)},this.setSize=function(w,X,ne=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}de=w,ce=X,n.width=Math.floor(w*H),n.height=Math.floor(X*H),ne===!0&&(n.style.width=w+"px",n.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(de*H,ce*H).floor()},this.setDrawingBufferSize=function(w,X,ne){de=w,ce=X,H=ne,n.width=Math.floor(w*ne),n.height=Math.floor(X*ne),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(U)},this.setViewport=function(w,X,ne,ie){w.isVector4?U.set(w.x,w.y,w.z,w.w):U.set(w,X,ne,ie),Ge.viewport(V.copy(U).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,X,ne,ie){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,X,ne,ie),Ge.scissor(Q.copy(ee).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){Ge.setScissorTest(Be=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,ne=!0){let ie=0;if(w){let W=!1;if(j!==null){const Me=j.texture.format;W=Me===Vm||Me===Hm||Me===zm}if(W){const Me=j.texture.type,Le=Me===rs||Me===Do||Me===iu||Me===ru||Me===km||Me===Bm,je=We.getClearColor(),Fe=We.getClearAlpha(),ct=je.r,dt=je.g,Je=je.b;Le?(T[0]=ct,T[1]=dt,T[2]=Je,T[3]=Fe,N.clearBufferuiv(N.COLOR,0,T)):(A[0]=ct,A[1]=dt,A[2]=Je,A[3]=Fe,N.clearBufferiv(N.COLOR,0,A))}else ie|=N.COLOR_BUFFER_BIT}X&&(ie|=N.DEPTH_BUFFER_BIT),ne&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",Ce,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),We.dispose(),oe.dispose(),$e.dispose(),Re.dispose(),yt.dispose(),Rt.dispose(),q.dispose(),be.dispose(),pt.dispose(),ae.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Vn),ve.removeEventListener("sessionend",zo),yi.stop()};function we(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const w=Ie.autoReset,X=ke.enabled,ne=ke.autoUpdate,ie=ke.needsUpdate,W=ke.type;z(),Ie.autoReset=w,ke.enabled=X,ke.autoUpdate=ne,ke.needsUpdate=ie,ke.type=W}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function pe(w){const X=w.target;X.removeEventListener("dispose",pe),Ke(X)}function Ke(w){xt(w),Re.remove(w)}function xt(w){const X=Re.get(w).programs;X!==void 0&&(X.forEach(function(ne){ae.releaseProgram(ne)}),w.isShaderMaterial&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,ne,ie,W,Me){X===null&&(X=Ne);const Le=W.isMesh&&W.matrixWorld.determinant()<0,je=kr(w,X,ne,ie,W);Ge.setMaterial(ie,Le);let Fe=ne.index,ct=1;if(ie.wireframe===!0){if(Fe=M.getWireframeAttribute(ne),Fe===void 0)return;ct=2}const dt=ne.drawRange,Je=ne.attributes.position;let mt=dt.start*ct,Bt=(dt.start+dt.count)*ct;Me!==null&&(mt=Math.max(mt,Me.start*ct),Bt=Math.min(Bt,(Me.start+Me.count)*ct)),Fe!==null?(mt=Math.max(mt,0),Bt=Math.min(Bt,Fe.count)):Je!=null&&(mt=Math.max(mt,0),Bt=Math.min(Bt,Je.count));const bt=Bt-mt;if(bt<0||bt===1/0)return;be.setup(W,ie,je,ne,Fe);let jt,Ht=Ae;if(Fe!==null&&(jt=P.get(Fe),Ht=st,Ht.setIndex(jt)),W.isMesh)ie.wireframe===!0?(Ge.setLineWidth(ie.wireframeLinewidth*un()),Ht.setMode(N.LINES)):Ht.setMode(N.TRIANGLES);else if(W.isLine){let ot=ie.linewidth;ot===void 0&&(ot=1),Ge.setLineWidth(ot*un()),W.isLineSegments?Ht.setMode(N.LINES):W.isLineLoop?Ht.setMode(N.LINE_LOOP):Ht.setMode(N.LINE_STRIP)}else W.isPoints?Ht.setMode(N.POINTS):W.isSprite&&Ht.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)au("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ht.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ot=W._multiDrawStarts,Vt=W._multiDrawCounts,Tt=W._multiDrawCount,Mn=Fe?P.get(Fe).bytesPerElement:1,er=Re.get(ie).currentProgram.getUniforms();for(let ni=0;ni<Tt;ni++)er.setValue(N,"_gl_DrawID",ni),Ht.render(ot[ni]/Mn,Vt[ni])}else if(W.isInstancedMesh)Ht.renderInstances(mt,bt,W.count);else if(ne.isInstancedBufferGeometry){const ot=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Vt=Math.min(ne.instanceCount,ot);Ht.renderInstances(mt,bt,Vt)}else Ht.render(mt,bt)};function zt(w,X,ne){w.transparent===!0&&w.side===es&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,Vo(w,X,ne),w.side=js,w.needsUpdate=!0,Vo(w,X,ne),w.side=es):Vo(w,X,ne)}this.compile=function(w,X,ne=null){ne===null&&(ne=w),v=$e.get(ne),v.init(X),D.push(v),ne.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),w!==ne&&w.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const ie=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Me=W.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){const je=Me[Le];zt(je,ne,W),ie.add(je)}else zt(Me,ne,W),ie.add(Me)}),v=D.pop(),ie},this.compileAsync=function(w,X,ne=null){const ie=this.compile(w,X,ne);return new Promise(W=>{function Me(){if(ie.forEach(function(Le){Re.get(Le).currentProgram.isReady()&&ie.delete(Le)}),ie.size===0){W(w);return}setTimeout(Me,10)}ht.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ct=null;function ki(w){Ct&&Ct(w)}function Vn(){yi.stop()}function zo(){yi.start()}const yi=new K2;yi.setAnimationLoop(ki),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(w){Ct=w,ve.setAnimationLoop(w),w===null?yi.stop():yi.start()},ve.addEventListener("sessionstart",Vn),ve.addEventListener("sessionend",zo),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(X),X=ve.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,X,j),v=$e.get(w,D.length),v.init(X),D.push(v),fe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ze.setFromProjectionMatrix(fe,wr,X.reversedDepth),Z=this.localClippingEnabled,Ve=ye.init(this.clippingPlanes,Z),y=oe.get(w,I.length),y.init(),I.push(y),ve.enabled===!0&&ve.isPresenting===!0){const Me=b.xr.getDepthSensingMesh();Me!==null&&cl(Me,X,-1/0,b.sortObjects)}cl(w,X,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(ue,se),vt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,vt&&We.addToRenderList(y,w),this.info.render.frame++,Ve===!0&&ye.beginShadows();const ne=v.state.shadowsArray;ke.render(ne,w,X),Ve===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=y.opaque,W=y.transmissive;if(v.setupLights(),X.isArrayCamera){const Me=X.cameras;if(W.length>0)for(let Le=0,je=Me.length;Le<je;Le++){const Fe=Me[Le];$s(ie,W,w,Fe)}vt&&We.render(w);for(let Le=0,je=Me.length;Le<je;Le++){const Fe=Me[Le];fs(y,w,Fe,Fe.viewport)}}else W.length>0&&$s(ie,W,w,X),vt&&We.render(w),fs(y,w,X);j!==null&&k===0&&(it.updateMultisampleRenderTarget(j),it.updateRenderTargetMipmap(j)),w.isScene===!0&&w.onAfterRender(b,w,X),be.resetDefaultState(),C=-1,R=null,D.pop(),D.length>0?(v=D[D.length-1],Ve===!0&&ye.setGlobalState(b.clippingPlanes,v.state.camera)):v=null,I.pop(),I.length>0?y=I[I.length-1]:y=null};function cl(w,X,ne,ie){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ze.intersectsSprite(w)){ie&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);const Le=q.update(w),je=w.material;je.visible&&y.push(w,Le,je,ne,Pe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ze.intersectsObject(w))){const Le=q.update(w),je=w.material;if(ie&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Pe.copy(Le.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(je)){const Fe=Le.groups;for(let ct=0,dt=Fe.length;ct<dt;ct++){const Je=Fe[ct],mt=je[Je.materialIndex];mt&&mt.visible&&y.push(w,Le,mt,ne,Pe.z,Je)}}else je.visible&&y.push(w,Le,je,ne,Pe.z,null)}}const Me=w.children;for(let Le=0,je=Me.length;Le<je;Le++)cl(Me[Le],X,ne,ie)}function fs(w,X,ne,ie){const W=w.opaque,Me=w.transmissive,Le=w.transparent;v.setupLightsView(ne),Ve===!0&&ye.setGlobalState(b.clippingPlanes,ne),ie&&Ge.viewport(V.copy(ie)),W.length>0&&Or(W,X,ne),Me.length>0&&Or(Me,X,ne),Le.length>0&&Or(Le,X,ne),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function $s(w,X,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ie.id]===void 0&&(v.state.transmissionRenderTarget[ie.id]=new Io(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?du:rs,minFilter:To,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Me=v.state.transmissionRenderTarget[ie.id],Le=ie.viewport||V;Me.setSize(Le.z*b.transmissionResolutionScale,Le.w*b.transmissionResolutionScale);const je=b.getRenderTarget(),Fe=b.getActiveCubeFace(),ct=b.getActiveMipmapLevel();b.setRenderTarget(Me),b.getClearColor(he),le=b.getClearAlpha(),le<1&&b.setClearColor(16777215,.5),b.clear(),vt&&We.render(ne);const dt=b.toneMapping;b.toneMapping=Ws;const Je=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),Ve===!0&&ye.setGlobalState(b.clippingPlanes,ie),Or(w,ne,ie),it.updateMultisampleRenderTarget(Me),it.updateRenderTargetMipmap(Me),ht.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Bt=0,bt=X.length;Bt<bt;Bt++){const jt=X[Bt],Ht=jt.object,ot=jt.geometry,Vt=jt.material,Tt=jt.group;if(Vt.side===es&&Ht.layers.test(ie.layers)){const Mn=Vt.side;Vt.side=ai,Vt.needsUpdate=!0,Ho(Ht,ne,ie,ot,Vt,Tt),Vt.side=Mn,Vt.needsUpdate=!0,mt=!0}}mt===!0&&(it.updateMultisampleRenderTarget(Me),it.updateRenderTargetMipmap(Me))}b.setRenderTarget(je,Fe,ct),b.setClearColor(he,le),Je!==void 0&&(ie.viewport=Je),b.toneMapping=dt}function Or(w,X,ne){const ie=X.isScene===!0?X.overrideMaterial:null;for(let W=0,Me=w.length;W<Me;W++){const Le=w[W],je=Le.object,Fe=Le.geometry,ct=Le.group;let dt=Le.material;dt.allowOverride===!0&&ie!==null&&(dt=ie),je.layers.test(ne.layers)&&Ho(je,X,ne,Fe,dt,ct)}}function Ho(w,X,ne,ie,W,Me){w.onBeforeRender(b,X,ne,ie,W,Me),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(b,X,ne,ie,w,Me),W.transparent===!0&&W.side===es&&W.forceSinglePass===!1?(W.side=ai,W.needsUpdate=!0,b.renderBufferDirect(ne,X,ie,W,w,Me),W.side=js,W.needsUpdate=!0,b.renderBufferDirect(ne,X,ie,W,w,Me),W.side=es):b.renderBufferDirect(ne,X,ie,W,w,Me),w.onAfterRender(b,X,ne,ie,W,Me)}function Vo(w,X,ne){X.isScene!==!0&&(X=Ne);const ie=Re.get(w),W=v.state.lights,Me=v.state.shadowsArray,Le=W.state.version,je=ae.getParameters(w,W.state,Me,X,ne),Fe=ae.getProgramCacheKey(je);let ct=ie.programs;ie.environment=w.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(w.isMeshStandardMaterial?Rt:yt).get(w.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,ct===void 0&&(w.addEventListener("dispose",pe),ct=new Map,ie.programs=ct);let dt=ct.get(Fe);if(dt!==void 0){if(ie.currentProgram===dt&&ie.lightsStateVersion===Le)return Ru(w,je),dt}else je.uniforms=ae.getUniforms(w),w.onBeforeCompile(je,b),dt=ae.acquireProgram(je,Fe),ct.set(Fe,dt),ie.uniforms=je.uniforms;const Je=ie.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Je.clippingPlanes=ye.uniform),Ru(w,je),ie.needsLights=bu(w),ie.lightsStateVersion=Le,ie.needsLights&&(Je.ambientLightColor.value=W.state.ambient,Je.lightProbe.value=W.state.probe,Je.directionalLights.value=W.state.directional,Je.directionalLightShadows.value=W.state.directionalShadow,Je.spotLights.value=W.state.spot,Je.spotLightShadows.value=W.state.spotShadow,Je.rectAreaLights.value=W.state.rectArea,Je.ltc_1.value=W.state.rectAreaLTC1,Je.ltc_2.value=W.state.rectAreaLTC2,Je.pointLights.value=W.state.point,Je.pointLightShadows.value=W.state.pointShadow,Je.hemisphereLights.value=W.state.hemi,Je.directionalShadowMap.value=W.state.directionalShadowMap,Je.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Je.spotShadowMap.value=W.state.spotShadowMap,Je.spotLightMatrix.value=W.state.spotLightMatrix,Je.spotLightMap.value=W.state.spotLightMap,Je.pointShadowMap.value=W.state.pointShadowMap,Je.pointShadowMatrix.value=W.state.pointShadowMatrix),ie.currentProgram=dt,ie.uniformsList=null,dt}function Au(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=pf.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Ru(w,X){const ne=Re.get(w);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function kr(w,X,ne,ie,W){X.isScene!==!0&&(X=Ne),it.resetTextureUnits();const Me=X.fog,Le=ie.isMeshStandardMaterial?X.environment:null,je=j===null?b.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Oa,Fe=(ie.isMeshStandardMaterial?Rt:yt).get(ie.envMap||Le),ct=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,dt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Je=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,Bt=!!ne.morphAttributes.color;let bt=Ws;ie.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=b.toneMapping);const jt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ht=jt!==void 0?jt.length:0,ot=Re.get(ie),Vt=v.state.lights;if(Ve===!0&&(Z===!0||w!==R)){const hn=w===R&&ie.id===C;ye.setState(ie,w,hn)}let Tt=!1;ie.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==Vt.state.version||ot.outputColorSpace!==je||W.isBatchedMesh&&ot.batching===!1||!W.isBatchedMesh&&ot.batching===!0||W.isBatchedMesh&&ot.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ot.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ot.instancing===!1||!W.isInstancedMesh&&ot.instancing===!0||W.isSkinnedMesh&&ot.skinning===!1||!W.isSkinnedMesh&&ot.skinning===!0||W.isInstancedMesh&&ot.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ot.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ot.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ot.instancingMorph===!1&&W.morphTexture!==null||ot.envMap!==Fe||ie.fog===!0&&ot.fog!==Me||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==ye.numPlanes||ot.numIntersection!==ye.numIntersection)||ot.vertexAlphas!==ct||ot.vertexTangents!==dt||ot.morphTargets!==Je||ot.morphNormals!==mt||ot.morphColors!==Bt||ot.toneMapping!==bt||ot.morphTargetsCount!==Ht)&&(Tt=!0):(Tt=!0,ot.__version=ie.version);let Mn=ot.currentProgram;Tt===!0&&(Mn=Vo(ie,X,W));let er=!1,ni=!1,Zs=!1;const Yt=Mn.getUniforms(),ii=ot.uniforms;if(Ge.useProgram(Mn.program)&&(er=!0,ni=!0,Zs=!0),ie.id!==C&&(C=ie.id,ni=!0),er||R!==w){Ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Yt.setValue(N,"projectionMatrix",w.projectionMatrix),Yt.setValue(N,"viewMatrix",w.matrixWorldInverse);const Wn=Yt.map.cameraPosition;Wn!==void 0&&Wn.setValue(N,Ee.setFromMatrixPosition(w.matrixWorld)),at.logarithmicDepthBuffer&&Yt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Yt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,ni=!0,Zs=!0)}if(W.isSkinnedMesh){Yt.setOptional(N,W,"bindMatrix"),Yt.setOptional(N,W,"bindMatrixInverse");const hn=W.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Yt.setValue(N,"boneTexture",hn.boneTexture,it))}W.isBatchedMesh&&(Yt.setOptional(N,W,"batchingTexture"),Yt.setValue(N,"batchingTexture",W._matricesTexture,it),Yt.setOptional(N,W,"batchingIdTexture"),Yt.setValue(N,"batchingIdTexture",W._indirectTexture,it),Yt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Yt.setValue(N,"batchingColorTexture",W._colorsTexture,it));const Gn=ne.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&xe.update(W,ne,Mn),(ni||ot.receiveShadow!==W.receiveShadow)&&(ot.receiveShadow=W.receiveShadow,Yt.setValue(N,"receiveShadow",W.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(ii.envMap.value=Fe,ii.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(ii.envMapIntensity.value=X.environmentIntensity),ni&&(Yt.setValue(N,"toneMappingExposure",b.toneMappingExposure),ot.needsLights&&Cu(ii,Zs),Me&&ie.fog===!0&&re.refreshFogUniforms(ii,Me),re.refreshMaterialUniforms(ii,ie,H,ce,v.state.transmissionRenderTarget[w.id]),pf.upload(N,Au(ot),ii,it)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(pf.upload(N,Au(ot),ii,it),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Yt.setValue(N,"center",W.center),Yt.setValue(N,"modelViewMatrix",W.modelViewMatrix),Yt.setValue(N,"normalMatrix",W.normalMatrix),Yt.setValue(N,"modelMatrix",W.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const hn=ie.uniformsGroups;for(let Wn=0,Qs=hn.length;Wn<Qs;Wn++){const wt=hn[Wn];pt.update(wt,Mn),pt.bind(wt,Mn)}}return Mn}function Cu(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function bu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,X,ne){const ie=Re.get(w);ie.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Re.get(w.texture).__webglTexture=X,Re.get(w.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const ne=Re.get(w);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0};const nd=N.createFramebuffer();this.setRenderTarget=function(w,X=0,ne=0){j=w,F=X,k=ne;let ie=!0,W=null,Me=!1,Le=!1;if(w){const Fe=Re.get(w);if(Fe.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(N.FRAMEBUFFER,null),ie=!1;else if(Fe.__webglFramebuffer===void 0)it.setupRenderTarget(w);else if(Fe.__hasExternalTextures)it.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Je=w.depthTexture;if(Fe.__boundDepthTexture!==Je){if(Je!==null&&Re.has(Je)&&(w.width!==Je.image.width||w.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(w)}}const ct=w.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Le=!0);const dt=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(dt[X])?W=dt[X][ne]:W=dt[X],Me=!0):w.samples>0&&it.useMultisampledRTT(w)===!1?W=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(dt)?W=dt[ne]:W=dt,V.copy(w.viewport),Q.copy(w.scissor),te=w.scissorTest}else V.copy(U).multiplyScalar(H).floor(),Q.copy(ee).multiplyScalar(H).floor(),te=Be;if(ne!==0&&(W=nd),Ge.bindFramebuffer(N.FRAMEBUFFER,W)&&ie&&Ge.drawBuffers(w,W),Ge.viewport(V),Ge.scissor(Q),Ge.setScissorTest(te),Me){const Fe=Re.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Fe.__webglTexture,ne)}else if(Le){const Fe=X;for(let ct=0;ct<w.textures.length;ct++){const dt=Re.get(w.textures[ct]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ct,dt.__webglTexture,ne,Fe)}}else if(w!==null&&ne!==0){const Fe=Re.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,ne)}C=-1},this.readRenderTargetPixels=function(w,X,ne,ie,W,Me,Le,je=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){Ge.bindFramebuffer(N.FRAMEBUFFER,Fe);try{const ct=w.textures[je],dt=ct.format,Je=ct.type;if(!at.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-ie&&ne>=0&&ne<=w.height-W&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+je),N.readPixels(X,ne,ie,W,Xe.convert(dt),Xe.convert(Je),Me))}finally{const ct=j!==null?Re.get(j).__webglFramebuffer:null;Ge.bindFramebuffer(N.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(w,X,ne,ie,W,Me,Le,je=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(X>=0&&X<=w.width-ie&&ne>=0&&ne<=w.height-W){Ge.bindFramebuffer(N.FRAMEBUFFER,Fe);const ct=w.textures[je],dt=ct.format,Je=ct.type;if(!at.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.bufferData(N.PIXEL_PACK_BUFFER,Me.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+je),N.readPixels(X,ne,ie,W,Xe.convert(dt),Xe.convert(Je),0);const Bt=j!==null?Re.get(j).__webglFramebuffer:null;Ge.bindFramebuffer(N.FRAMEBUFFER,Bt);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await UE(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Me),N.deleteBuffer(mt),N.deleteSync(bt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,ne=0){const ie=Math.pow(2,-ne),W=Math.floor(w.image.width*ie),Me=Math.floor(w.image.height*ie),Le=X!==null?X.x:0,je=X!==null?X.y:0;it.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,Le,je,W,Me),Ge.unbindTexture()};const Pu=N.createFramebuffer(),Lu=N.createFramebuffer();this.copyTextureToTexture=function(w,X,ne=null,ie=null,W=0,Me=null){Me===null&&(W!==0?(au("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=W,W=0):Me=0);let Le,je,Fe,ct,dt,Je,mt,Bt,bt;const jt=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(ne!==null)Le=ne.max.x-ne.min.x,je=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,ct=ne.min.x,dt=ne.min.y,Je=ne.isBox3?ne.min.z:0;else{const Gn=Math.pow(2,-W);Le=Math.floor(jt.width*Gn),je=Math.floor(jt.height*Gn),w.isDataArrayTexture?Fe=jt.depth:w.isData3DTexture?Fe=Math.floor(jt.depth*Gn):Fe=1,ct=0,dt=0,Je=0}ie!==null?(mt=ie.x,Bt=ie.y,bt=ie.z):(mt=0,Bt=0,bt=0);const Ht=Xe.convert(X.format),ot=Xe.convert(X.type);let Vt;X.isData3DTexture?(it.setTexture3D(X,0),Vt=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(it.setTexture2DArray(X,0),Vt=N.TEXTURE_2D_ARRAY):(it.setTexture2D(X,0),Vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const Tt=N.getParameter(N.UNPACK_ROW_LENGTH),Mn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),er=N.getParameter(N.UNPACK_SKIP_PIXELS),ni=N.getParameter(N.UNPACK_SKIP_ROWS),Zs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,jt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ct),N.pixelStorei(N.UNPACK_SKIP_ROWS,dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);const Yt=w.isDataArrayTexture||w.isData3DTexture,ii=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const Gn=Re.get(w),hn=Re.get(X),Wn=Re.get(Gn.__renderTarget),Qs=Re.get(hn.__renderTarget);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let wt=0;wt<Fe;wt++)Yt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,W,Je+wt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(X).__webglTexture,Me,bt+wt)),N.blitFramebuffer(ct,dt,Le,je,mt,Bt,Le,je,N.DEPTH_BUFFER_BIT,N.NEAREST);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Re.has(w)){const Gn=Re.get(w),hn=Re.get(X);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,Pu),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Lu);for(let Wn=0;Wn<Fe;Wn++)Yt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gn.__webglTexture,W,Je+Wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gn.__webglTexture,W),ii?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,hn.__webglTexture,Me,bt+Wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,hn.__webglTexture,Me),W!==0?N.blitFramebuffer(ct,dt,Le,je,mt,Bt,Le,je,N.COLOR_BUFFER_BIT,N.NEAREST):ii?N.copyTexSubImage3D(Vt,Me,mt,Bt,bt+Wn,ct,dt,Le,je):N.copyTexSubImage2D(Vt,Me,mt,Bt,ct,dt,Le,je);Ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ii?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Vt,Me,mt,Bt,bt,Le,je,Fe,Ht,ot,jt.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Vt,Me,mt,Bt,bt,Le,je,Fe,Ht,jt.data):N.texSubImage3D(Vt,Me,mt,Bt,bt,Le,je,Fe,Ht,ot,jt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Me,mt,Bt,Le,je,Ht,ot,jt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Me,mt,Bt,jt.width,jt.height,Ht,jt.data):N.texSubImage2D(N.TEXTURE_2D,Me,mt,Bt,Le,je,Ht,ot,jt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Tt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,er),N.pixelStorei(N.UNPACK_SKIP_ROWS,ni),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Zs),Me===0&&X.generateMipmaps&&N.generateMipmap(Vt),Ge.unbindTexture()},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&it.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?it.setTextureCube(w,0):w.isData3DTexture?it.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?it.setTexture2DArray(w,0):it.setTexture2D(w,0),Ge.unbindTexture()},this.resetState=function(){F=0,k=0,j=null,Ge.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ut._getUnpackColorSpace()}}var Ba=typeof self<"u"?self:{};function ex(t,e){e:{for(var n=["CLOSURE_FLAGS"],r=Ba,o=0;o<n.length;o++)if((r=r[n[o]])==null){n=null;break e}n=r}return(t=n&&n[t])!=null?t:e}function vo(){throw Error("Invalid UTF8")}function gv(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}let rf,mp;const nR=typeof TextDecoder<"u";let iR;const rR=typeof TextEncoder<"u";function tx(t){if(rR)t=(iR||=new TextEncoder).encode(t);else{let n=0;const r=new Uint8Array(3*t.length);for(let o=0;o<t.length;o++){var e=t.charCodeAt(o);if(e<128)r[n++]=e;else{if(e<2048)r[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&o<t.length){const a=t.charCodeAt(++o);if(a>=56320&&a<=57343){e=1024*(e-55296)+a-56320+65536,r[n++]=e>>18|240,r[n++]=e>>12&63|128,r[n++]=e>>6&63|128,r[n++]=63&e|128;continue}o--}e=65533}r[n++]=e>>12|224,r[n++]=e>>6&63|128}r[n++]=63&e|128}}t=n===r.length?r:r.subarray(0,n)}return t}function nx(t){Ba.setTimeout((()=>{throw t}),0)}var gm,sR=ex(610401301,!1),_v=ex(748402147,!0);function vv(){var t=Ba.navigator;return t&&(t=t.userAgent)?t:""}const xv=Ba.navigator;function If(t){return If[" "](t),t}gm=xv&&xv.userAgentData||null,If[" "]=function(){};const ix={};let $l=null;function oR(t){const e=t.length;let n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);const r=new Uint8Array(n);let o=0;return(function(a,u){function f(p){for(;h<a.length;){const g=a.charAt(h++),_=$l[g];if(_!=null)return _;if(!/^[\s\xa0]*$/.test(g))throw Error("Unknown base64 encoding at char: "+g)}return p}rx();let h=0;for(;;){const p=f(-1),g=f(0),_=f(64),x=f(64);if(x===64&&p===-1)break;u(p<<2|g>>4),_!=64&&(u(g<<4&240|_>>2),x!=64&&u(_<<6&192|x))}})(t,(function(a){r[o++]=a})),o!==n?r.subarray(0,o):r}function rx(){if(!$l){$l={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const r=t.concat(e[n].split(""));ix[n]=r;for(let o=0;o<r.length;o++){const a=r[o];$l[a]===void 0&&($l[a]=o)}}}}var aR=typeof Uint8Array<"u",sx=!(!(sR&&gm&&gm.brands.length>0)&&(vv().indexOf("Trident")!=-1||vv().indexOf("MSIE")!=-1))&&typeof btoa=="function";const yv=/[-_.]/g,lR={"-":"+",_:"/",".":"="};function uR(t){return lR[t]||""}function ox(t){if(!sx)return oR(t);t=yv.test(t)?t.replace(yv,uR):t,t=atob(t);const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function qm(t){return aR&&t!=null&&t instanceof Uint8Array}var za={};function No(){return cR||=new br(null,za)}function Km(t){ax(za);var e=t.g;return(e=e==null||qm(e)?e:typeof e=="string"?ox(e):null)==null?e:t.g=e}var br=class{h(){return new Uint8Array(Km(this)||0)}constructor(t,e){if(ax(e),this.g=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};let cR,fR;function ax(t){if(t!==za)throw Error("illegal external caller")}function lx(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function _m(t){return lx(t=Error(t),"warning"),t}function Ha(t,e){if(t!=null){var n=fR??={},r=n[t]||0;r>=e||(n[t]=r+1,lx(t=Error(),"incident"),nx(t))}}function Qa(){return typeof BigInt=="function"}var Ja=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Dr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var dR=Dr("jas",void 0,!0),Sv=Dr(void 0,"0di"),ql=Dr(void 0,"1oa"),Li=Dr(void 0,Symbol()),hR=Dr(void 0,"0ub"),pR=Dr(void 0,"0ubs"),vm=Dr(void 0,"0ubsb"),mR=Dr(void 0,"0actk"),Va=Dr("m_m","Pa",!0),Ev=Dr();const ux={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},cx=Object.defineProperties,et=Ja?dR:"Ga";var Oo;const Mv=[];function vu(t,e){Ja||et in t||cx(t,ux),t[et]|=e}function Dn(t,e){Ja||et in t||cx(t,ux),t[et]=e}function xu(t){return vu(t,34),t}function lu(t){return vu(t,8192),t}Dn(Mv,7),Oo=Object.freeze(Mv);var Ga={};function Ii(t,e){return e===void 0?t.h!==Uo&&!!(2&(0|t.v[et])):!!(2&e)&&t.h!==Uo}const Uo={};function $m(t,e){if(t!=null){if(typeof t=="string")t=t?new br(t,za):No();else if(t.constructor!==br)if(qm(t))t=t.length?new br(new Uint8Array(t),za):No();else{if(!e)throw Error();t=void 0}}return t}class Tv{constructor(e,n,r){this.g=e,this.h=n,this.l=r}next(){const e=this.g.next();return e.done||(e.value=this.h.call(this.l,e.value)),e}[Symbol.iterator](){return this}}var gR=Object.freeze({});function fx(t,e,n){const r=128&e?0:-1,o=t.length;var a;(a=!!o)&&(a=(a=t[o-1])!=null&&typeof a=="object"&&a.constructor===Object);const u=o+(a?-1:0);for(e=128&e?1:0;e<u;e++)n(e-r,t[e]);if(a){t=t[o-1];for(const f in t)!isNaN(f)&&n(+f,t[f])}}var dx={};function el(t){return 128&t?dx:void 0}function Nf(t){return t.Na=!0,t}var _R=Nf((t=>typeof t=="number")),wv=Nf((t=>typeof t=="string")),vR=Nf((t=>typeof t=="boolean")),Uf=typeof Ba.BigInt=="function"&&typeof Ba.BigInt(0)=="bigint";function Di(t){var e=t;if(wv(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(_R(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Uf?BigInt(t):t=vR(t)?t?"1":"0":wv(t)?t.trim()||"0":String(t)}var xm=Nf((t=>Uf?t>=yR&&t<=ER:t[0]==="-"?Av(t,xR):Av(t,SR)));const xR=Number.MIN_SAFE_INTEGER.toString(),yR=Uf?BigInt(Number.MIN_SAFE_INTEGER):void 0,SR=Number.MAX_SAFE_INTEGER.toString(),ER=Uf?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Av(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){const r=t[n],o=e[n];if(r>o)return!1;if(r<o)return!0}}const MR=typeof Uint8Array.prototype.slice=="function";let TR,sn=0,xn=0;function Rv(t){const e=t>>>0;sn=e,xn=(t-e)/4294967296>>>0}function Wa(t){if(t<0){Rv(-t);const[e,n]=Jm(sn,xn);sn=e>>>0,xn=n>>>0}else Rv(t)}function Zm(t){const e=TR||=new DataView(new ArrayBuffer(8));e.setFloat32(0,+t,!0),xn=0,sn=e.getUint32(0,!0)}function hx(t,e){const n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:uu(t,e)}function wR(t,e){return Di(Qa()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):uu(t,e))}function px(t,e){return Qa()?Di(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Di(Qm(t,e))}function uu(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Qa()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Cv(n)+Cv(t));return n}function Cv(t){return t=String(t),"0000000".slice(t.length)+t}function Qm(t,e){if(2147483648&e)if(Qa())t=""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0));else{const[n,r]=Jm(t,e);t="-"+uu(n,r)}else t=uu(t,e);return t}function Ff(t){if(t.length<16)Wa(Number(t));else if(Qa())t=BigInt(t),sn=Number(t&BigInt(4294967295))>>>0,xn=Number(t>>BigInt(32)&BigInt(4294967295));else{const e=+(t[0]==="-");xn=sn=0;const n=t.length;for(let r=e,o=(n-e)%6+e;o<=n;r=o,o+=6){const a=Number(t.slice(r,o));xn*=1e6,sn=1e6*sn+a,sn>=4294967296&&(xn+=Math.trunc(sn/4294967296),xn>>>=0,sn>>>=0)}if(e){const[r,o]=Jm(sn,xn);sn=r,xn=o}}}function Jm(t,e){return e=~e,t?t=1+~t:e+=1,[t,e]}function hr(t){return Array.prototype.slice.call(t)}const yu=typeof BigInt=="function"?BigInt.asIntN:void 0,AR=typeof BigInt=="function"?BigInt.asUintN:void 0,Fo=Number.isSafeInteger,Of=Number.isFinite,Xa=Math.trunc,RR=Di(0);function Zl(t){if(t!=null&&typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Rr(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function cu(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function mx(t){return t==null||typeof t=="boolean"?t:typeof t=="number"?!!t:void 0}const CR=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Su(t){switch(typeof t){case"bigint":return!0;case"number":return Of(t);case"string":return CR.test(t);default:return!1}}function tl(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Of(t)?0|t:void 0}function gx(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Of(t)?t>>>0:void 0}function _x(t){const e=t.length;return(t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807")?t:(Ff(t),Qm(sn,xn))}function eg(t){if(t=Xa(t),!Fo(t)){Wa(t);var e=sn,n=xn;(t=2147483648&n)&&(n=~n>>>0,(e=1+~e>>>0)==0&&(n=n+1>>>0)),t=typeof(e=hx(e,n))=="number"?t?-e:e:t?"-"+e:e}return t}function vx(t){var e=Xa(Number(t));return Fo(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),_x(t))}function xx(t){var e=Xa(Number(t));return Fo(e)?Di(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Qa()?Di(yu(64,BigInt(t))):Di(_x(t)))}function yx(t){return Fo(t)?t=Di(eg(t)):(t=Xa(t),Fo(t)?t=String(t):(Wa(t),t=Qm(sn,xn)),t=Di(t)),t}function yf(t){const e=typeof t;return t==null?t:e==="bigint"?Di(yu(64,t)):Su(t)?e==="string"?xx(t):yx(t):void 0}function Sx(t){if(typeof t!="string")throw Error();return t}function Eu(t){if(t!=null&&typeof t!="string")throw Error();return t}function Hn(t){return t==null||typeof t=="string"?t:void 0}function tg(t,e,n,r){return t!=null&&t[Va]===Ga?t:Array.isArray(t)?((r=(n=0|t[et])|32&r|2&r)!==n&&Dn(t,r),new e(t)):(n?2&r?((t=e[Sv])||(xu((t=new e).v),t=e[Sv]=t),e=t):e=new e:e=void 0,e)}function bR(t,e,n){if(e)e:{if(!Su(e=t))throw _m("int64");switch(typeof e){case"string":e=xx(e);break e;case"bigint":e=Di(yu(64,e));break e;default:e=yx(e)}}else e=yf(t);return(t=e)==null?n?RR:void 0:t}const PR={};let LR=(function(){try{return If(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class gp{constructor(){this.g=new Map}get(e){return this.g.get(e)}set(e,n){return this.g.set(e,n),this.size=this.g.size,this}delete(e){return e=this.g.delete(e),this.size=this.g.size,e}clear(){this.g.clear(),this.size=this.g.size}has(e){return this.g.has(e)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(e,n){return this.g.forEach(e,n)}[Symbol.iterator](){return this.entries()}}const DR=LR?(Object.setPrototypeOf(gp.prototype,Map.prototype),Object.defineProperties(gp.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),gp):class extends Map{constructor(){super()}};function bv(t){return t}function _p(t){if(2&t.J)throw Error("Cannot mutate an immutable Map")}var as=class extends DR{constructor(t,e,n=bv,r=bv){super(),this.J=0|t[et],this.K=e,this.S=n,this.fa=this.K?IR:r;for(let o=0;o<t.length;o++){const a=t[o],u=n(a[0],!1,!0);let f=a[1];e?f===void 0&&(f=null):f=r(a[1],!1,!0,void 0,void 0,this.J),super.set(u,f)}}V(t){return lu(Array.from(super.entries(),t))}clear(){_p(this),super.clear()}delete(t){return _p(this),super.delete(this.S(t,!0,!1))}entries(){if(this.K){var t=super.keys();t=new Tv(t,NR,this)}else t=super.entries();return t}values(){if(this.K){var t=super.keys();t=new Tv(t,as.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.K?super.forEach(((n,r,o)=>{t.call(e,o.get(r),r,o)})):super.forEach(t,e)}set(t,e){return _p(this),(t=this.S(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.fa(e,!0,!0,this.K,!1,this.J))}Ma(t){const e=this.S(t[0],!1,!0);t=t[1],t=this.K?t===void 0?null:t:this.fa(t,!1,!0,void 0,!1,this.J),super.set(e,t)}has(t){return super.has(this.S(t,!1,!1))}get(t){t=this.S(t,!1,!1);const e=super.get(t);if(e!==void 0){var n=this.K;return n?((n=this.fa(e,!1,!0,n,this.ra,this.J))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function IR(t,e,n,r,o,a){return t=tg(t,r,n,a),o&&(t=ig(t)),t}function NR(t){return[t,this.get(t)]}let UR;function Pv(){return UR||=new as(xu([]),void 0,void 0,void 0,PR)}function kf(t){return Li?t[Li]:void 0}function Sf(t,e){for(const n in t)!isNaN(n)&&e(t,+n,t[n])}as.prototype.toJSON=void 0;var ym=class{};const FR={Ka:!0};function OR(t,e){e<100||Ha(pR,1)}function Bf(t,e,n,r){const o=r!==void 0;r=!!r;var a,u=Li;!o&&Ja&&u&&(a=t[u])&&Sf(a,OR),u=[];var f=t.length;let h;a=4294967295;let p=!1;const g=!!(64&e),_=g?128&e?0:-1:void 0;1&e||(h=f&&t[f-1],h!=null&&typeof h=="object"&&h.constructor===Object?a=--f:h=void 0,!g||128&e||o||(p=!0,a=a-_+_)),e=void 0;for(var x=0;x<f;x++){let S=t[x];if(S!=null&&(S=n(S,r))!=null)if(g&&x>=a){const T=x-_;(e??={})[T]=S}else u[x]=S}if(h)for(let S in h){if((f=h[S])==null||(f=n(f,r))==null)continue;let T;x=+S,g&&!Number.isNaN(x)&&(T=x+_)<a?u[T]=f:(e??={})[S]=f}return e&&(p?u.push(e):u[a]=e),o&&Li&&(t=kf(t))&&t instanceof ym&&(u[Li]=(function(S){const T=new ym;return Sf(S,((A,y,v)=>{T[y]=hr(v)})),T.da=S.da,T})(t)),u}function kR(t){return t[0]=fu(t[0]),t[1]=fu(t[1]),t}function fu(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return xm(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[et];return t.length===0&&1&e?void 0:Bf(t,e,fu)}if(t!=null&&t[Va]===Ga)return Ex(t);if(t instanceof br){if((e=t.g)==null)t="";else if(typeof e=="string")t=e;else{if(sx){for(var n="",r=0,o=e.length-10240;r<o;)n+=String.fromCharCode.apply(null,e.subarray(r,r+=10240));n+=String.fromCharCode.apply(null,r?e.subarray(r):e),e=btoa(n)}else{n===void 0&&(n=0),rx(),n=ix[n],r=Array(Math.floor(e.length/3)),o=n[64]||"";let p=0,g=0;for(;p<e.length-2;p+=3){var a=e[p],u=e[p+1],f=e[p+2],h=n[a>>2];a=n[(3&a)<<4|u>>4],u=n[(15&u)<<2|f>>6],f=n[63&f],r[g++]=h+a+u+f}switch(h=0,f=o,e.length-p){case 2:f=n[(15&(h=e[p+1]))<<2]||o;case 1:e=e[p],r[g]=n[e>>2]+n[(3&e)<<4|h>>4]+f+o}e=r.join("")}t=t.g=e}return t}return t instanceof as?t=t.size!==0?t.V(kR):void 0:void 0}return t}let BR,zR;function Ex(t){return Bf(t=t.v,0|t[et],fu)}function Ro(t,e){return Mx(t,e[0],e[1])}function Mx(t,e,n,r=0){if(t==null){var o=32;n?(t=[n],o|=128):t=[],e&&(o=-16760833&o|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(o=0|t[et],_v&&1&o)throw Error("rfarr");if(2048&o&&!(2&o)&&(function(){if(_v)throw Error("carr");Ha(mR,5)})(),256&o)throw Error("farr");if(64&o)return(o|r)!==o&&Dn(t,o|r),t;if(n&&(o|=128,n!==t[0]))throw Error("mid");e:{o|=64;var a=(n=t).length;if(a){var u=a-1;const h=n[u];if(h!=null&&typeof h=="object"&&h.constructor===Object){if((u-=e=128&o?0:-1)>=1024)throw Error("pvtlmt");for(var f in h)(a=+f)<u&&(n[a+e]=h[f],delete h[f]);o=-16760833&o|(1023&u)<<14;break e}}if(e){if((f=Math.max(e,a-(128&o?0:-1)))>1024)throw Error("spvt");o=-16760833&o|(1023&f)<<14}}}return Dn(t,64|o|r),t}function HR(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[et];return t.length===0&&1&n?void 0:Lv(t,n,e)}if(t!=null&&t[Va]===Ga)return Dv(t);if(t instanceof as){if(2&(e=t.J))return t;if(!t.size)return;if(n=xu(t.V()),t.K)for(t=0;t<n.length;t++){const r=n[t];let o=r[1];o=o==null||typeof o!="object"?void 0:o!=null&&o[Va]===Ga?Dv(o):Array.isArray(o)?Lv(o,0|o[et],!!(32&e)):void 0,r[1]=o}return n}return t instanceof br?t:void 0}function Lv(t,e,n){return 2&e||(!n||4096&e||16&e?t=nl(t,e,!1,n&&!(16&e)):(vu(t,34),4&e&&Object.freeze(t))),t}function ng(t,e,n){return t=new t.constructor(e),n&&(t.h=Uo),t.m=Uo,t}function Dv(t){const e=t.v,n=0|e[et];return Ii(t,n)?t:rg(t,e,n)?ng(t,e):nl(e,n)}function nl(t,e,n,r){return r??=!!(34&e),t=Bf(t,e,HR,r),r=32,n&&(r|=2),Dn(t,e=16769217&e|r),t}function ig(t){const e=t.v,n=0|e[et];return Ii(t,n)?rg(t,e,n)?ng(t,e,!0):new t.constructor(nl(e,n,!1)):t}function il(t){if(t.h!==Uo)return!1;var e=t.v;return vu(e=nl(e,0|e[et]),2048),t.v=e,t.h=void 0,t.m=void 0,!0}function rl(t){if(!il(t)&&Ii(t,0|t.v[et]))throw Error()}function ko(t,e){e===void 0&&(e=0|t[et]),32&e&&!(4096&e)&&Dn(t,4096|e)}function rg(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Dn(e,2|n),t.h=Uo,!0)}const Tx=Di(0),Os={};function on(t,e,n,r,o){if((e=ls(t.v,e,n,o))!==null||r&&t.m!==Uo)return e}function ls(t,e,n,r){if(e===-1)return null;const o=e+(n?0:-1),a=t.length-1;let u,f;if(!(a<1+(n?0:-1))){if(o>=a)if(u=t[a],u!=null&&typeof u=="object"&&u.constructor===Object)n=u[e],f=!0;else{if(o!==a)return;n=u}else n=t[o];if(r&&n!=null){if((r=r(n))==null)return r;if(!Object.is(r,n))return f?u[e]=r:t[o]=r,r}return n}}function Wt(t,e,n,r){rl(t),Cn(t=t.v,0|t[et],e,n,r)}function Cn(t,e,n,r,o){const a=n+(o?0:-1);var u=t.length-1;if(u>=1+(o?0:-1)&&a>=u){const f=t[u];if(f!=null&&typeof f=="object"&&f.constructor===Object)return f[n]=r,e}return a<=u?(t[a]=r,e):(r!==void 0&&(n>=(u=(e??=0|t[et])>>14&1023||536870912)?r!=null&&(t[u+(o?0:-1)]={[n]:r}):t[a]=r),e)}function wo(){return gR===void 0?2:4}function Ao(t,e,n,r,o){let a=t.v,u=0|a[et];r=Ii(t,u)?1:r,o=!!o||r===3,r===2&&il(t)&&(a=t.v,u=0|a[et]);let f=(t=sg(a,e))===Oo?7:0|t[et],h=og(f,u);var p=!(4&h);if(p){4&h&&(t=hr(t),f=0,h=bo(h,u),u=Cn(a,u,e,t));let g=0,_=0;for(;g<t.length;g++){const x=n(t[g]);x!=null&&(t[_++]=x)}_<g&&(t.length=_),n=-513&(4|h),h=n&=-1025,h&=-4097}return h!==f&&(Dn(t,h),2&h&&Object.freeze(t)),wx(t,h,a,u,e,r,p,o)}function wx(t,e,n,r,o,a,u,f){let h=e;return a===1||a===4&&(2&e||!(16&e)&&32&r)?Co(e)||((e|=!t.length||u&&!(4096&e)||32&r&&!(4096&e||16&e)?2:256)!==h&&Dn(t,e),Object.freeze(t)):(a===2&&Co(e)&&(t=hr(t),h=0,e=bo(e,r),r=Cn(n,r,o,t)),Co(e)||(f||(e|=16),e!==h&&Dn(t,e))),2&e||!(4096&e||16&e)||ko(n,r),t}function sg(t,e,n){return t=ls(t,e,n),Array.isArray(t)?t:Oo}function og(t,e){return 2&e&&(t|=2),1|t}function Co(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Ax(t){return $m(t,!0)}function Rx(t){t=hr(t);for(let e=0;e<t.length;e++){const n=t[e]=hr(t[e]);Array.isArray(n[1])&&(n[1]=xu(n[1]))}return lu(t)}function Bs(t,e,n,r){rl(t),Cn(t=t.v,0|t[et],e,(r==="0"?Number(n)===0:n===r)?void 0:n)}function sl(t,e,n){if(2&e)throw Error();const r=el(e);let o=sg(t,n,r),a=o===Oo?7:0|o[et],u=og(a,e);return(2&u||Co(u)||16&u)&&(u===a||Co(u)||Dn(o,u),o=hr(o),a=0,u=bo(u,e),Cn(t,e,n,o,r)),u&=-13,u!==a&&Dn(o,u),o}function vp(t,e){var n=vy;return lg(ag(t=t.v),t,void 0,n)===e?e:-1}function ag(t){if(Ja)return t[ql]??(t[ql]=new Map);if(ql in t)return t[ql];const e=new Map;return Object.defineProperty(t,ql,{value:e}),e}function Cx(t,e,n,r,o){const a=ag(t),u=lg(a,t,e,n,o);return u!==r&&(u&&(e=Cn(t,e,u,void 0,o)),a.set(n,r)),e}function lg(t,e,n,r,o){let a=t.get(r);if(a!=null)return a;a=0;for(let u=0;u<r.length;u++){const f=r[u];ls(e,f,o)!=null&&(a!==0&&(n=Cn(e,n,a,void 0,o)),a=f)}return t.set(r,a),a}function ug(t,e,n){let r=0|t[et];const o=el(r),a=ls(t,n,o);let u;if(a!=null&&a[Va]===Ga){if(!Ii(a))return il(a),a.v;u=a.v}else Array.isArray(a)&&(u=a);if(u){const f=0|u[et];2&f&&(u=nl(u,f))}return u=Ro(u,e),u!==a&&Cn(t,r,n,u,o),u}function bx(t,e,n,r,o){let a=!1;if((r=ls(t,r,o,(u=>{const f=tg(u,n,!1,e);return a=f!==u&&f!=null,f})))!=null)return a&&!Ii(r)&&ko(t,e),r}function Ot(t,e,n,r){let o=t.v,a=0|o[et];if((e=bx(o,a,e,n,r))==null)return e;if(a=0|o[et],!Ii(t,a)){const u=ig(e);u!==e&&(il(t)&&(o=t.v,a=0|o[et]),a=Cn(o,a,n,e=u,r),ko(o,a))}return e}function Px(t,e,n,r,o,a,u,f){var h=Ii(t,n);a=h?1:a,u=!!u||a===3,h=f&&!h,(a===2||h)&&il(t)&&(n=0|(e=t.v)[et]);var p=(t=sg(e,o))===Oo?7:0|t[et],g=og(p,n);if(f=!(4&g)){var _=t,x=n;const S=!!(2&g);S&&(x|=2);let T=!S,A=!0,y=0,v=0;for(;y<_.length;y++){const I=tg(_[y],r,!1,x);if(I instanceof r){if(!S){const D=Ii(I);T&&=!D,A&&=D}_[v++]=I}}v<y&&(_.length=v),g|=4,g=A?-4097&g:4096|g,g=T?8|g:-9&g}if(g!==p&&(Dn(t,g),2&g&&Object.freeze(t)),h&&!(8&g||!t.length&&(a===1||a===4&&(2&g||!(16&g)&&32&n)))){for(Co(g)&&(t=hr(t),g=bo(g,n),n=Cn(e,n,o,t)),r=t,h=g,p=0;p<r.length;p++)(_=r[p])!==(g=ig(_))&&(r[p]=g);h|=8,Dn(t,g=h=r.length?4096|h:-4097&h)}return wx(t,g,e,n,o,a,f,u)}function us(t,e,n){const r=t.v;return Px(t,r,0|r[et],e,n,wo(),!1,!0)}function Lx(t){return t==null&&(t=void 0),t}function ft(t,e,n,r,o){return Wt(t,n,r=Lx(r),o),r&&!Ii(r)&&ko(t.v),t}function Ql(t,e,n,r){e:{var o=r=Lx(r);rl(t);const a=t.v;let u=0|a[et];if(o==null){const f=ag(a);if(lg(f,a,u,n)!==e)break e;f.set(n,0)}else u=Cx(a,u,n,e);Cn(a,u,e,o)}r&&!Ii(r)&&ko(t.v)}function bo(t,e){return-273&(2&e?2|t:-3&t)}function cg(t,e,n,r){var o=r;rl(t),t=Px(t,r=t.v,0|r[et],n,e,2,!0),o=o??new n,t.push(o),e=n=t===Oo?7:0|t[et],(o=Ii(o))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Dn(t,n),o||ko(r)}function Zi(t,e,n){return tl(on(t,e,void 0,n))}function mn(t,e){return on(t,e,void 0,void 0,Rr)??0}function cs(t,e,n){if(n!=null){if(typeof n!="number"||!Of(n))throw _m("int32");n|=0}Wt(t,e,n)}function rt(t,e,n){Wt(t,e,Zl(n))}function Ni(t,e,n){Bs(t,e,Eu(n),"")}function Ef(t,e,n){{rl(t);const u=t.v;let f=0|u[et];if(n==null)Cn(u,f,e);else{var r=t=n===Oo?7:0|n[et],o=Co(t),a=o||Object.isFrozen(n);for(o||(t=0),a||(n=hr(n),r=0,t=bo(t,f),a=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,o=0;o<n.length;o++){const h=n[o],p=Sx(h);Object.is(h,p)||(a&&(n=hr(n),r=0,t=bo(t,f),a=!1),n[o]=p)}t!==r&&(a&&(n=hr(n),t=bo(t,f)),Dn(n,t)),Cn(u,f,e,n)}}}function zf(t,e,n){rl(t),Ao(t,e,Hn,2,!0).push(Sx(n))}var wa=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.g=e}};function fg(t,e){if(typeof t=="string")return new wa(ox(t),e);if(Array.isArray(t))return new wa(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new wa(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new wa(t,!1);if(t.constructor===br)return e=Km(t)||new Uint8Array(0),new wa(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new wa(t,!1);throw Error()}function dg(t,e){let n,r=0,o=0,a=0;const u=t.h;let f=t.g;do n=u[f++],r|=(127&n)<<a,a+=7;while(a<32&&128&n);if(a>32)for(o|=(127&n)>>4,a=3;a<32&&128&n;a+=7)n=u[f++],o|=(127&n)<<a;if(Po(t,f),!(128&n))return e(r>>>0,o>>>0);throw Error()}function hg(t){let e=0,n=t.g;const r=n+10,o=t.h;for(;n<r;){const a=o[n++];if(e|=a,(128&a)==0)return Po(t,n),!!(127&e)}throw Error()}function Ys(t){const e=t.h;let n=t.g,r=e[n++],o=127&r;if(128&r&&(r=e[n++],o|=(127&r)<<7,128&r&&(r=e[n++],o|=(127&r)<<14,128&r&&(r=e[n++],o|=(127&r)<<21,128&r&&(r=e[n++],o|=r<<28,128&r&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return Po(t,n),o}function Pr(t){return Ys(t)>>>0}function Mf(t){var e=t.h;const n=t.g;var r=e[n],o=e[n+1];const a=e[n+2];return e=e[n+3],Po(t,t.g+4),t=2*((o=(r<<0|o<<8|a<<16|e<<24)>>>0)>>31)+1,r=o>>>23&255,o&=8388607,r==255?o?NaN:t*(1/0):r==0?1401298464324817e-60*t*o:t*Math.pow(2,r-150)*(o+8388608)}function VR(t){return Ys(t)}function Po(t,e){if(t.g=e,e>t.l)throw Error()}function Dx(t,e){if(e<0)throw Error();const n=t.g;if((e=n+e)>t.l)throw Error();return t.g=e,n}function Ix(t,e){if(e==0)return No();var n=Dx(t,e);return t.Y&&t.j?n=t.h.subarray(n,n+e):(t=t.h,n=n===(e=n+e)?new Uint8Array(0):MR?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?No():new br(n,za)}var Iv=[];function Nx(t,e,n,r){if(Tf.length){const o=Tf.pop();return o.o(r),o.g.init(t,e,n,r),o}return new GR(t,e,n,r)}function Ux(t){t.g.clear(),t.l=-1,t.h=-1,Tf.length<100&&Tf.push(t)}function Fx(t){var e=t.g;if(e.g==e.l)return!1;t.m=t.g.g;var n=Pr(t.g);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.h=n,!0}function mf(t){switch(t.h){case 0:t.h!=0?mf(t):hg(t.g);break;case 1:Po(t=t.g,t.g+8);break;case 2:if(t.h!=2)mf(t);else{var e=Pr(t.g);Po(t=t.g,t.g+e)}break;case 5:Po(t=t.g,t.g+4);break;case 3:for(e=t.l;;){if(!Fx(t))throw Error();if(t.h==4){if(t.l!=e)throw Error();break}mf(t)}break;default:throw Error()}}function Mu(t,e,n){const r=t.g.l;var o=Pr(t.g);let a=(o=t.g.g+o)-r;if(a<=0&&(t.g.l=o,n(e,t,void 0,void 0,void 0),a=o-t.g.g),a)throw Error();return t.g.g=o,t.g.l=r,e}function pg(t){var e=Pr(t.g),n=Dx(t=t.g,e);if(t=t.h,nR){var r,o=t;(r=mp)||(r=mp=new TextDecoder("utf-8",{fatal:!0})),e=n+e,o=n===0&&e===o.length?o:o.subarray(n,e);try{var a=r.decode(o)}catch(f){if(rf===void 0){try{r.decode(new Uint8Array([128]))}catch{}try{r.decode(new Uint8Array([97])),rf=!0}catch{rf=!1}}throw!rf&&(mp=void 0),f}}else{e=(a=n)+e,n=[];let f,h=null;for(;a<e;){var u=t[a++];u<128?n.push(u):u<224?a>=e?vo():(f=t[a++],u<194||(192&f)!=128?(a--,vo()):n.push((31&u)<<6|63&f)):u<240?a>=e-1?vo():(f=t[a++],(192&f)!=128||u===224&&f<160||u===237&&f>=160||(192&(r=t[a++]))!=128?(a--,vo()):n.push((15&u)<<12|(63&f)<<6|63&r)):u<=244?a>=e-2?vo():(f=t[a++],(192&f)!=128||f-144+(u<<28)>>30!=0||(192&(r=t[a++]))!=128||(192&(o=t[a++]))!=128?(a--,vo()):(u=(7&u)<<18|(63&f)<<12|(63&r)<<6|63&o,u-=65536,n.push(55296+(u>>10&1023),56320+(1023&u)))):vo(),n.length>=8192&&(h=gv(h,n),n.length=0)}a=gv(h,n)}return a}function Ox(t){const e=Pr(t.g);return Ix(t.g,e)}function Hf(t,e,n){var r=Pr(t.g);for(r=t.g.g+r;t.g.g<r;)n.push(e(t.g))}var GR=class{constructor(t,e,n,r){if(Iv.length){const o=Iv.pop();o.init(t,e,n,r),t=o}else t=new class{constructor(o,a,u,f){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(o,a,u,f)}init(o,a,u,{Y:f=!1,ea:h=!1}={}){this.Y=f,this.ea=h,o&&(o=fg(o,this.ea),this.h=o.buffer,this.j=o.g,this.m=a||0,this.l=u!==void 0?this.m+u:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(t,e,n,r);this.g=t,this.m=this.g.g,this.h=this.l=-1,this.o(r)}o({ha:t=!1}={}){this.ha=t}},Tf=[];function Nv(t){return t?/^\d+$/.test(t)?(Ff(t),new Sm(sn,xn)):null:WR||=new Sm(0,0)}var Sm=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};let WR;function Uv(t){return t?/^-?\d+$/.test(t)?(Ff(t),new Em(sn,xn)):null:XR||=new Em(0,0)}var Em=class{constructor(t,e){this.h=t>>>0,this.g=e>>>0}};let XR;function Da(t,e,n){for(;n>0||e>127;)t.g.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.g.push(e)}function ol(t,e){for(;e>127;)t.g.push(127&e|128),e>>>=7;t.g.push(e)}function Vf(t,e){if(e>=0)ol(t,e);else{for(let n=0;n<9;n++)t.g.push(127&e|128),e>>=7;t.g.push(1)}}function mg(t){var e=sn;t.g.push(e>>>0&255),t.g.push(e>>>8&255),t.g.push(e>>>16&255),t.g.push(e>>>24&255)}function ja(t,e){e.length!==0&&(t.l.push(e),t.h+=e.length)}function Qi(t,e,n){ol(t.g,8*e+n)}function gg(t,e){return Qi(t,e,2),e=t.g.end(),ja(t,e),e.push(t.h),e}function _g(t,e){var n=e.pop();for(n=t.h+t.g.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.h++;e.push(n),t.h++}function Gf(t,e,n){Qi(t,e,2),ol(t.g,n.length),ja(t,t.g.end()),ja(t,n)}function wf(t,e,n,r){n!=null&&(e=gg(t,e),r(n,t),_g(t,e))}function Ir(){const t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var vg=Ir(),kx=Ir(),xg=Ir(),yg=Ir(),Sg=Ir(),Bx=Ir(),jR=Ir(),Wf=Ir(),zx=Ir(),Hx=Ir();function Nr(t,e,n){var r=t.v;Li&&Li in r&&(r=r[Li])&&delete r[e.g],e.h?e.j(t,e.h,e.g,n,e.l):e.j(t,e.g,n,e.l)}var tt=class{constructor(t,e){this.v=Mx(t,e,void 0,2048)}toJSON(){return Ex(this)}j(){var t=RC,e=this.v,n=t.g,r=Li;if(Ja&&r&&e[r]?.[n]!=null&&Ha(hR,3),e=t.g,Ev&&Li&&Ev===void 0&&(r=(n=this.v)[Li])&&(r=r.da))try{r(n,e,FR)}catch(o){nx(o)}return t.h?t.m(this,t.h,t.g,t.l):t.m(this,t.g,t.defaultValue,t.l)}clone(){const t=this.v,e=0|t[et];return rg(this,t,e)?ng(this,t,!0):new this.constructor(nl(t,e,!1))}};tt.prototype[Va]=Ga,tt.prototype.toString=function(){return this.v.toString()};var al=class{constructor(t,e,n){this.g=t,this.h=e,t=vg,this.l=!!t&&n===t||!1}};function Xf(t,e){return new al(t,e,vg)}function Vx(t,e,n,r,o){wf(t,n,jx(e,r),o)}const YR=Xf((function(t,e,n,r,o){return t.h===2&&(Mu(t,ug(e,r,n),o),!0)}),Vx),qR=Xf((function(t,e,n,r,o){return t.h===2&&(Mu(t,ug(e,r,n),o),!0)}),Vx);var jf=Symbol(),Yf=Symbol(),Mm=Symbol(),Fv=Symbol(),Ov=Symbol();let Gx,Wx;function Bo(t,e,n,r){var o=r[t];if(o)return o;(o={}).qa=r,o.T=(function(_){switch(typeof _){case"boolean":return BR||=[0,void 0,!0];case"number":return _>0?void 0:_===0?zR||=[0,void 0]:[-_,void 0];case"string":return[0,_];case"object":return _}})(r[0]);var a=r[1];let u=1;a&&a.constructor===Object&&(o.ba=a,typeof(a=r[++u])=="function"&&(o.ma=!0,Gx??=a,Wx??=r[u+1],a=r[u+=2]));const f={};for(;a&&Array.isArray(a)&&a.length&&typeof a[0]=="number"&&a[0]>0;){for(var h=0;h<a.length;h++)f[a[h]]=a;a=r[++u]}for(h=1;a!==void 0;){let _;typeof a=="number"&&(h+=a,a=r[++u]);var p=void 0;if(a instanceof al?_=a:(_=YR,u--),_?.l){a=r[++u],p=r;var g=u;typeof a=="function"&&(a=a(),p[g]=a),p=a}for(g=h+1,typeof(a=r[++u])=="number"&&a<0&&(g-=a,a=r[++u]);h<g;h++){const x=f[h];p?n(o,h,_,p,x):e(o,h,_,x)}}return r[t]=o}function Xx(t){return Array.isArray(t)?t[0]instanceof al?t:[qR,t]:[t,void 0]}function jx(t,e){return t instanceof tt?t.v:Array.isArray(t)?Ro(t,e):void 0}function Eg(t,e,n,r){const o=n.g;t[e]=r?(a,u,f)=>o(a,u,f,r):o}function Mg(t,e,n,r,o){const a=n.g;let u,f;t[e]=(h,p,g)=>a(h,p,g,f||=Bo(Yf,Eg,Mg,r).T,u||=Tg(r),o)}function Tg(t){let e=t[Mm];if(e!=null)return e;const n=Bo(Yf,Eg,Mg,t);return e=n.ma?(r,o)=>Gx(r,o,n):(r,o)=>{for(;Fx(o)&&o.h!=4;){var a=o.l,u=n[a];if(u==null){var f=n.ba;f&&(f=f[a])&&(f=$R(f))!=null&&(u=n[a]=f)}if(u==null||!u(o,r,a)){if(u=(f=o).m,mf(f),f.ha)var h=void 0;else h=f.g.g-u,f.g.g=u,h=Ix(f.g,h);u=void 0,f=r,h&&((u=f[Li]??(f[Li]=new ym))[a]??(u[a]=[])).push(h)}}return(r=kf(r))&&(r.da=n.qa[Ov]),!0},t[Mm]=e,t[Ov]=KR.bind(t),e}function KR(t,e,n,r){var o=this[Yf];const a=this[Mm],u=Ro(void 0,o.T),f=kf(t);if(f){var h=!1,p=o.ba;if(p){if(o=(g,_,x)=>{if(x.length!==0)if(p[_])for(const S of x){g=Nx(S);try{h=!0,a(u,g)}finally{Ux(g)}}else r?.(t,_,x)},e==null)Sf(f,o);else if(f!=null){const g=f[e];g&&o(f,e,g)}if(h){let g=0|t[et];if(2&g&&2048&g&&!n?.Ka)throw Error();const _=el(g),x=(S,T)=>{if(ls(t,S,_)!=null){if(n?.Qa===1)return;throw Error()}T!=null&&(g=Cn(t,g,S,T,_)),delete f[S]};e==null?fx(u,0|u[et],((S,T)=>{x(S,T)})):x(e,ls(u,e,_))}}}}function $R(t){const e=(t=Xx(t))[0].g;if(t=t[1]){const n=Tg(t),r=Bo(Yf,Eg,Mg,t).T;return(o,a,u)=>e(o,a,u,r,n)}return e}function qf(t,e,n){t[e]=n.h}function Kf(t,e,n,r){let o,a;const u=n.h;t[e]=(f,h,p)=>u(f,h,p,a||=Bo(jf,qf,Kf,r).T,o||=Yx(r))}function Yx(t){let e=t[Fv];if(!e){const n=Bo(jf,qf,Kf,t);e=(r,o)=>qx(r,o,n),t[Fv]=e}return e}function qx(t,e,n){fx(t,0|t[et],((r,o)=>{if(o!=null){var a=(function(u,f){var h=u[f];if(h)return h;if((h=u.ba)&&(h=h[f])){var p=(h=Xx(h))[0].h;if(h=h[1]){const g=Yx(h),_=Bo(jf,qf,Kf,h).T;h=u.ma?Wx(_,g):(x,S,T)=>p(x,S,T,_,g)}else h=p;return u[f]=h}})(n,r);a?a(e,o,r):r<500||Ha(vm,3)}})),(t=kf(t))&&Sf(t,((r,o,a)=>{for(ja(e,e.g.end()),r=0;r<a.length;r++)ja(e,Km(a[r])||new Uint8Array(0))}))}const ZR=Di(0);function ll(t,e){if(Array.isArray(e)){var n=0|e[et];if(4&n)return e;for(var r=0,o=0;r<e.length;r++){const a=t(e[r]);a!=null&&(e[o++]=a)}return o<r&&(e.length=o),(t=-1537&(5|n))!==n&&Dn(e,t),2&t&&Object.freeze(e),e}}function ei(t,e,n){return new al(t,e,n)}function ul(t,e,n){return new al(t,e,n)}function ti(t,e,n){Cn(t,0|t[et],e,n,el(0|t[et]))}var QR=Xf((function(t,e,n,r,o){if(t.h!==2)return!1;if(t=hr(t=Mu(t,Ro([void 0,void 0],r),o)),o=el(r=0|e[et]),2&r)throw Error();let a=ls(e,n,o);if(a instanceof as)(2&a.J)!=0?(a=a.V(),a.push(t),Cn(e,r,n,a,o)):a.Ma(t);else if(Array.isArray(a)){var u=0|a[et];8192&u||Dn(a,u|=8192),2&u&&(a=Rx(a),Cn(e,r,n,a,o)),a.push(t)}else Cn(e,r,n,lu([t]),o);return!0}),(function(t,e,n,r,o){if(e instanceof as)e.forEach(((a,u)=>{wf(t,n,Ro([u,a],r),o)}));else if(Array.isArray(e)){for(let a=0;a<e.length;a++){const u=e[a];Array.isArray(u)&&wf(t,n,Ro(u,r),o)}lu(e)}}));function Kx(t,e,n){(e=Rr(e))!=null&&(Qi(t,n,5),t=t.g,Zm(e),mg(t))}function $x(t,e,n){if(e=(function(r){if(r==null)return r;const o=typeof r;if(o==="bigint")return String(yu(64,r));if(Su(r)){if(o==="string")return vx(r);if(o==="number")return eg(r)}})(e),e!=null&&(typeof e=="string"&&Uv(e),e!=null))switch(Qi(t,n,0),typeof e){case"number":t=t.g,Wa(e),Da(t,sn,xn);break;case"bigint":n=BigInt.asUintN(64,e),n=new Em(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Da(t.g,n.h,n.g);break;default:n=Uv(e),Da(t.g,n.h,n.g)}}function Zx(t,e,n){(e=tl(e))!=null&&e!=null&&(Qi(t,n,0),Vf(t.g,e))}function Qx(t,e,n){(e=mx(e))!=null&&(Qi(t,n,0),t.g.g.push(e?1:0))}function Jx(t,e,n){(e=Hn(e))!=null&&Gf(t,n,tx(e))}function ey(t,e,n,r,o){wf(t,n,jx(e,r),o)}function ty(t,e,n){(e=e==null||typeof e=="string"||e instanceof br?e:void 0)!=null&&Gf(t,n,fg(e,!0).buffer)}function ny(t,e,n){(e=gx(e))!=null&&e!=null&&(Qi(t,n,0),ol(t.g,e))}function iy(t,e,n){return(t.h===5||t.h===2)&&(e=sl(e,0|e[et],n),t.h==2?Hf(t,Mf,e):e.push(Mf(t.g)),!0)}var yn=ei((function(t,e,n){return t.h===5&&(ti(e,n,Mf(t.g)),!0)}),Kx,Wf),JR=ul(iy,(function(t,e,n){if((e=ll(Rr,e))!=null)for(let u=0;u<e.length;u++){var r=t,o=n,a=e[u];a!=null&&(Qi(r,o,5),r=r.g,Zm(a),mg(r))}}),Wf),wg=ul(iy,(function(t,e,n){if((e=ll(Rr,e))!=null&&e.length){Qi(t,n,2),ol(t.g,4*e.length);for(let r=0;r<e.length;r++)n=t.g,Zm(e[r]),mg(n)}}),Wf),eC=ei((function(t,e,n){return t.h===5&&(ti(e,n,(t=Mf(t.g))===0?void 0:t),!0)}),Kx,Wf),qs=ei((function(t,e,n){return t.h!==0?t=!1:(ti(e,n,dg(t.g,px)),t=!0),t}),$x,Bx),xp=ei((function(t,e,n){return t.h!==0?e=!1:(ti(e,n,(t=dg(t.g,px))===ZR?void 0:t),e=!0),e}),$x,Bx),tC=ei((function(t,e,n){return t.h!==0?t=!1:(ti(e,n,dg(t.g,wR)),t=!0),t}),(function(t,e,n){if(e=(function(r){if(r==null)return r;var o=typeof r;if(o==="bigint")return String(AR(64,r));if(Su(r)){if(o==="string")return o=Xa(Number(r)),Fo(o)&&o>=0?r=String(o):((o=r.indexOf("."))!==-1&&(r=r.substring(0,o)),(o=r[0]!=="-"&&((o=r.length)<20||o===20&&r<="18446744073709551615"))||(Ff(r),r=uu(sn,xn))),r;if(o==="number")return(r=Xa(r))>=0&&Fo(r)||(Wa(r),r=hx(sn,xn)),r}})(e),e!=null&&(typeof e=="string"&&Nv(e),e!=null))switch(Qi(t,n,0),typeof e){case"number":t=t.g,Wa(e),Da(t,sn,xn);break;case"bigint":n=BigInt.asUintN(64,e),n=new Sm(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Da(t.g,n.h,n.g);break;default:n=Nv(e),Da(t.g,n.h,n.g)}}),jR),Rn=ei((function(t,e,n){return t.h===0&&(ti(e,n,Ys(t.g)),!0)}),Zx,yg),Tu=ul((function(t,e,n){return(t.h===0||t.h===2)&&(e=sl(e,0|e[et],n),t.h==2?Hf(t,Ys,e):e.push(Ys(t.g)),!0)}),(function(t,e,n){if((e=ll(tl,e))!=null&&e.length){n=gg(t,n);for(let r=0;r<e.length;r++)Vf(t.g,e[r]);_g(t,n)}}),yg),ba=ei((function(t,e,n){return t.h===0&&(ti(e,n,(t=Ys(t.g))===0?void 0:t),!0)}),Zx,yg),an=ei((function(t,e,n){return t.h===0&&(ti(e,n,hg(t.g)),!0)}),Qx,kx),Lo=ei((function(t,e,n){return t.h===0&&(ti(e,n,(t=hg(t.g))===!1?void 0:t),!0)}),Qx,kx),Zn=ul((function(t,e,n){return t.h===2&&(t=pg(t),sl(e,0|e[et],n).push(t),!0)}),(function(t,e,n){if((e=ll(Hn,e))!=null)for(let u=0;u<e.length;u++){var r=t,o=n,a=e[u];a!=null&&Gf(r,o,tx(a))}}),xg),Hs=ei((function(t,e,n){return t.h===2&&(ti(e,n,(t=pg(t))===""?void 0:t),!0)}),Jx,xg),qt=ei((function(t,e,n){return t.h===2&&(ti(e,n,pg(t)),!0)}),Jx,xg),kn=(function(t,e,n=vg){return new al(t,e,n)})((function(t,e,n,r,o){return t.h===2&&(r=Ro(void 0,r),sl(e,0|e[et],n).push(r),Mu(t,r,o),!0)}),(function(t,e,n,r,o){if(Array.isArray(e)){for(let a=0;a<e.length;a++)ey(t,e[a],n,r,o);1&(t=0|e[et])||Dn(e,1|t)}})),en=Xf((function(t,e,n,r,o,a){if(t.h!==2)return!1;let u=0|e[et];return Cx(e,u,a,n,el(u)),Mu(t,e=ug(e,r,n),o),!0}),ey),ry=ei((function(t,e,n){return t.h===2&&(ti(e,n,Ox(t)),!0)}),ty,zx),nC=ul((function(t,e,n){return(t.h===0||t.h===2)&&(e=sl(e,0|e[et],n),t.h==2?Hf(t,Pr,e):e.push(Pr(t.g)),!0)}),(function(t,e,n){if((e=ll(gx,e))!=null)for(let u=0;u<e.length;u++){var r=t,o=n,a=e[u];a!=null&&(Qi(r,o,0),ol(r.g,a))}}),Sg),iC=ei((function(t,e,n){return t.h===0&&(ti(e,n,(t=Pr(t.g))===0?void 0:t),!0)}),ny,Sg),Jn=ei((function(t,e,n){return t.h===0&&(ti(e,n,Ys(t.g)),!0)}),(function(t,e,n){(e=tl(e))!=null&&(e=parseInt(e,10),Qi(t,n,0),Vf(t.g,e))}),Hx);class rC{constructor(e,n){var r=Fi;this.g=e,this.h=n,this.m=Ot,this.j=ft,this.defaultValue=void 0,this.l=r.Oa!=null?dx:void 0}register(){If(this)}}function Ur(t,e){return new rC(t,e)}function Ks(t,e){return(n,r)=>{{const a={ea:!0};r&&Object.assign(a,r),n=Nx(n,void 0,void 0,a);try{const u=new t,f=u.v;Tg(e)(f,n);var o=u}finally{Ux(n)}}return o}}function $f(t){return function(){const e=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const u=this.g;return this.g=[],u}}}};qx(this.v,e,Bo(jf,qf,Kf,t)),ja(e,e.g.end());const n=new Uint8Array(e.h),r=e.l,o=r.length;let a=0;for(let u=0;u<o;u++){const f=r[u];n.set(f,a),a+=f.length}return e.l=[n],n}}var kv=class extends tt{constructor(t){super(t)}},Bv=[0,Hs,ei((function(t,e,n){return t.h===2&&(ti(e,n,(t=Ox(t))===No()?void 0:t),!0)}),(function(t,e,n){if(e!=null){if(e instanceof tt){const r=e.Ra;return void(r?(e=r(e),e!=null&&Gf(t,n,fg(e,!0).buffer)):Ha(vm,3))}if(Array.isArray(e))return void Ha(vm,3)}ty(t,e,n)}),zx)];let yp,zv=globalThis.trustedTypes;function Hv(t){var e;return yp===void 0&&(yp=(function(){let n=null;if(!zv)return n;try{const r=o=>o;n=zv.createPolicy("goog#html",{createHTML:r,createScript:r,createScriptURL:r})}catch{}return n})()),t=(e=yp)?e.createScriptURL(t):t,new class{constructor(n){this.g=n}toString(){return this.g+""}}(t)}function sf(t,...e){if(e.length===0)return Hv(t[0]);let n=t[0];for(let r=0;r<e.length;r++)n+=encodeURIComponent(e[r])+t[r+1];return Hv(n)}var sy=[0,Rn,Jn,an,-1,Tu,Jn,-1,an],sC=class extends tt{constructor(t){super(t)}},oy=[0,an,qt,an,Jn,-1,ul((function(t,e,n){return(t.h===0||t.h===2)&&(e=sl(e,0|e[et],n),t.h==2?Hf(t,VR,e):e.push(Ys(t.g)),!0)}),(function(t,e,n){if((e=ll(tl,e))!=null&&e.length){n=gg(t,n);for(let r=0;r<e.length;r++)Vf(t.g,e[r]);_g(t,n)}}),Hx),qt,-1,[0,an,-1],Jn,an,-1],ay=[0,3,an,-1,2,[0,[2],Rn,en,[0,ei((function(t,e,n){return t.h===0&&(ti(e,n,Pr(t.g)),!0)}),ny,Sg)]],[0,Jn,an,Jn,an,Jn,an,qt,-1],[0,[3,4],qt,-1,en,[0,Rn],en,[0,Jn]],[0]],ly=[0,qt,-2],Vv=class extends tt{constructor(t){super(t)}},uy=[0],cy=[0,Rn,an,1,an,-4],Fi=class extends tt{constructor(t){super(t,2)}},bn={};bn[336783863]=[0,qt,an,-1,Rn,[0,[1,2,3,4,5,6,7,8,9],en,uy,en,oy,en,ly,en,cy,en,sy,en,[0,qt,-2],en,[0,qt,Jn],en,ay,en,[0,Jn,-1,an]],[0,qt],an,[0,[1,3],[2,4],en,[0,Tu],-1,en,[0,Zn],-1,kn,[0,qt,-1]],qt];var Gv=[0,xp,-1,Lo,-3,xp,Tu,Hs,ba,xp,-1,Lo,ba,Lo,-2,Hs];function tn(t,e){zf(t,3,e)}function Pt(t,e){zf(t,4,e)}var xi=class extends tt{constructor(t){super(t,500)}o(t){return ft(this,0,7,t)}},Jl=[-1,{}],Wv=[0,qt,1,Jl],Xv=[0,qt,Zn,Jl];function Ji(t,e){cg(t,1,xi,e)}function ln(t,e){zf(t,10,e)}function kt(t,e){zf(t,15,e)}var Oi=class extends tt{constructor(t){super(t,500)}o(t){return ft(this,0,1001,t)}},fy=[-500,kn,[-500,Hs,-1,Zn,-3,[-2,bn,an],kn,Bv,ba,-1,Wv,Xv,kn,[0,Hs,Lo],Hs,Gv,ba,Zn,987,Zn],4,kn,[-500,qt,-1,[-1,{}],998,qt],kn,[-500,qt,Zn,-1,[-2,{},an],997,Zn,-1],ba,kn,[-500,qt,Zn,Jl,998,Zn],Zn,ba,Wv,Xv,kn,[0,Hs,-1,Jl],Zn,-2,Gv,Hs,-1,Lo,[0,Lo,iC],978,Jl,kn,Bv];Oi.prototype.g=$f(fy);var oC=Ks(Oi,fy),aC=class extends tt{constructor(t){super(t)}},dy=class extends tt{constructor(t){super(t)}g(){return us(this,aC,1)}},hy=[0,kn,[0,Rn,yn,qt,-1]],Zf=Ks(dy,hy),lC=class extends tt{constructor(t){super(t)}},uC=class extends tt{constructor(t){super(t)}},Sp=class extends tt{constructor(t){super(t)}l(){return Ot(this,lC,2)}g(){return us(this,uC,5)}},py=Ks(class extends tt{constructor(t){super(t)}},[0,Zn,Tu,wg,[0,Jn,[0,Rn,-3],[0,yn,-3],[0,Rn,-1,[0,kn,[0,Rn,-2]]],kn,[0,yn,-1,qt,yn]],qt,-1,qs,kn,[0,Rn,yn],Zn,qs]),my=class extends tt{constructor(t){super(t)}},Ia=Ks(class extends tt{constructor(t){super(t)}},[0,kn,[0,yn,-4]]),gy=class extends tt{constructor(t){super(t)}},wu=Ks(class extends tt{constructor(t){super(t)}},[0,kn,[0,yn,-4]]),cC=class extends tt{constructor(t){super(t)}},fC=[0,Rn,-1,wg,Jn],_y=class extends tt{constructor(t){super(t)}};_y.prototype.g=$f([0,yn,-4,qs]);var dC=class extends tt{constructor(t){super(t)}},hC=Ks(class extends tt{constructor(t){super(t)}},[0,kn,[0,1,Rn,qt,hy],qs]),jv=class extends tt{constructor(t){super(t)}},pC=class extends tt{constructor(t){super(t)}na(){const t=on(this,1,void 0,void 0,Ax);return t??No()}},mC=class extends tt{constructor(t){super(t)}},vy=[1,2],gC=Ks(class extends tt{constructor(t){super(t)}},[0,kn,[0,vy,en,[0,wg],en,[0,ry],Rn,qt],qs]),Ag=class extends tt{constructor(t){super(t)}},xy=[0,qt,Rn,yn,Zn,-1],Yv=class extends tt{constructor(t){super(t)}},_C=[0,an,-1],qv=class extends tt{constructor(t){super(t)}},gf=[1,2,3,4,5,6],Af=class extends tt{constructor(t){super(t)}g(){return on(this,1,void 0,void 0,Ax)!=null}l(){return Hn(on(this,2))!=null}},dn=class extends tt{constructor(t){super(t)}g(){return mx(on(this,2))??!1}},yy=[0,ry,qt,[0,Rn,qs,-1],[0,tC,qs]],En=[0,yy,an,[0,gf,en,cy,en,oy,en,sy,en,uy,en,ly,en,ay],Jn],Qf=class extends tt{constructor(t){super(t)}},Rg=[0,En,yn,-1,Rn],vC=Ur(502141897,Qf);bn[502141897]=Rg;var xC=Ks(class extends tt{constructor(t){super(t)}},[0,[0,Jn,-1,JR,nC],fC]),Sy=class extends tt{constructor(t){super(t)}},Ey=class extends tt{constructor(t){super(t)}},Tm=[0,En,yn,[0,En],an],yC=Ur(508968150,Ey);bn[508968150]=[0,En,Rg,Tm,yn,[0,[0,yy]]],bn[508968149]=Tm;var Aa=class extends tt{constructor(t){super(t)}l(){return Ot(this,Ag,2)}g(){Wt(this,2)}},My=[0,En,xy];bn[478825465]=My;var SC=class extends tt{constructor(t){super(t)}},Ty=class extends tt{constructor(t){super(t)}},Cg=class extends tt{constructor(t){super(t)}},bg=class extends tt{constructor(t){super(t)}},wy=class extends tt{constructor(t){super(t)}},Kv=[0,En,[0,En],My,-1],Ay=[0,En,yn,Rn],Pg=[0,En,yn],Ry=[0,En,Ay,Pg,yn],EC=Ur(479097054,wy);bn[479097054]=[0,En,Ry,Kv],bn[463370452]=Kv,bn[464864288]=Ay;var MC=Ur(462713202,bg);bn[462713202]=Ry,bn[474472470]=Pg;var TC=class extends tt{constructor(t){super(t)}},Cy=class extends tt{constructor(t){super(t)}},by=class extends tt{constructor(t){super(t)}},Py=class extends tt{constructor(t){super(t)}},Lg=[0,En,yn,-1,Rn],wm=[0,En,yn,an];Py.prototype.g=$f([0,En,Pg,[0,En],Rg,Tm,Lg,wm]);var Ly=class extends tt{constructor(t){super(t)}},wC=Ur(456383383,Ly);bn[456383383]=[0,En,xy];var Dy=class extends tt{constructor(t){super(t)}},AC=Ur(476348187,Dy);bn[476348187]=[0,En,_C];var Iy=class extends tt{constructor(t){super(t)}},$v=class extends tt{constructor(t){super(t)}},Ny=[0,Jn,-1],RC=Ur(458105876,class extends tt{constructor(t){super(t)}g(){let t;var e=this.v;const n=0|e[et];return t=Ii(this,n),e=(function(r,o,a,u){var f=$v;!u&&il(r)&&(a=0|(o=r.v)[et]);var h=ls(o,2);if(r=!1,h==null){if(u)return Pv();h=[]}else if(h.constructor===as){if(!(2&h.J)||u)return h;h=h.V()}else Array.isArray(h)?r=!!(2&(0|h[et])):h=[];if(u){if(!h.length)return Pv();r||(r=!0,xu(h))}else r&&(r=!1,lu(h),h=Rx(h));return!r&&32&a&&vu(h,32),a=Cn(o,a,2,u=new as(h,f,bR,void 0)),r||ko(o,a),u})(this,e,n,t),!t&&$v&&(e.ra=!0),e}});bn[458105876]=[0,Ny,QR,[!0,qs,[0,qt,-1,Zn]],[0,Tu,an,Jn]];var Dg=class extends tt{constructor(t){super(t)}},Uy=Ur(458105758,Dg);bn[458105758]=[0,En,qt,Ny];var Ep=class extends tt{constructor(t){super(t)}},Zv=[0,eC,-1,Lo],CC=class extends tt{constructor(t){super(t)}},Fy=class extends tt{constructor(t){super(t)}},Am=[1,2];Fy.prototype.g=$f([0,Am,en,Zv,en,[0,kn,Zv]]);var Oy=class extends tt{constructor(t){super(t)}},bC=Ur(443442058,Oy);bn[443442058]=[0,En,qt,Rn,yn,Zn,-1,an,yn],bn[514774813]=Lg;var ky=class extends tt{constructor(t){super(t)}},PC=Ur(516587230,ky);function Rm(t,e){return e=e?e.clone():new Ag,t.displayNamesLocale!==void 0?Wt(e,1,Eu(t.displayNamesLocale)):t.displayNamesLocale===void 0&&Wt(e,1),t.maxResults!==void 0?cs(e,2,t.maxResults):"maxResults"in t&&Wt(e,2),t.scoreThreshold!==void 0?rt(e,3,t.scoreThreshold):"scoreThreshold"in t&&Wt(e,3),t.categoryAllowlist!==void 0?Ef(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&Wt(e,4),t.categoryDenylist!==void 0?Ef(e,5,t.categoryDenylist):"categoryDenylist"in t&&Wt(e,5),e}function By(t){const e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Ig(t,e=-1,n=""){return{categories:t.map((r=>({index:Zi(r,1)??0??-1,score:mn(r,2)??0,categoryName:Hn(on(r,3))??""??"",displayName:Hn(on(r,4))??""??""}))),headIndex:e,headName:n}}function LC(t){const e={classifications:us(t,dC,1).map((n=>Ig(Ot(n,dy,4)?.g()??[],Zi(n,2)??0,Hn(on(n,3))??"")))};return(function(n){return n==null?n:typeof n=="bigint"?(xm(n)?n=Number(n):(n=yu(64,n),n=xm(n)?Number(n):String(n)),n):Su(n)?typeof n=="number"?eg(n):vx(n):void 0})(on(t,2,void 0,void 0,yf))!=null&&(e.timestampMs=By(on(t,2,void 0,void 0,yf)??Tx)),e}function zy(t){var e=Ao(t,3,Rr,wo()),n=Ao(t,2,tl,wo()),r=Ao(t,1,Hn,wo()),o=Ao(t,9,Hn,wo());const a={categories:[],keypoints:[]};for(let u=0;u<e.length;u++)a.categories.push({score:e[u],index:n[u]??-1,categoryName:r[u]??"",displayName:o[u]??""});if((e=Ot(t,Sp,4)?.l())&&(a.boundingBox={originX:Zi(e,1,Os)??0,originY:Zi(e,2,Os)??0,width:Zi(e,3,Os)??0,height:Zi(e,4,Os)??0,angle:0}),Ot(t,Sp,4)?.g().length)for(const u of Ot(t,Sp,4).g())a.keypoints.push({x:on(u,1,void 0,Os,Rr)??0,y:on(u,2,void 0,Os,Rr)??0,score:on(u,4,void 0,Os,Rr)??0,label:Hn(on(u,3,void 0,Os))??""});return a}function Jf(t){const e=[];for(const n of us(t,gy,1))e.push({x:mn(n,1)??0,y:mn(n,2)??0,z:mn(n,3)??0,visibility:mn(n,4)??0});return e}function eu(t){const e=[];for(const n of us(t,my,1))e.push({x:mn(n,1)??0,y:mn(n,2)??0,z:mn(n,3)??0,visibility:mn(n,4)??0});return e}function Qv(t){return Array.from(t,(e=>e>127?e-256:e))}function Jv(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);let n=0,r=0,o=0;for(let a=0;a<t.length;a++)n+=t[a]*e[a],r+=t[a]*t[a],o+=e[a]*e[a];if(r<=0||o<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(r*o)}let of;bn[516587230]=[0,En,Lg,wm,yn],bn[518928384]=wm;const DC=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Hy(t){if(t)return!0;if(of===void 0)try{await WebAssembly.instantiate(DC),of=!0}catch{of=!1}return of}async function af(t,e,n){return{wasmLoaderPath:`${e}/${t}_${n=`wasm${n?"_module":""}${await Hy(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`}}var Ra=class{};function Vy(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function e2(t){if(typeof importScripts!="function"){const e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise(((n,r)=>{e.addEventListener("load",(()=>{n()}),!1),e.addEventListener("error",(o=>{r(o)}),!1),document.body.appendChild(e)}))}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;await self.import(t.toString())}}function Gy(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function nt(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.i.stringToNewUTF8(e)),t.i._free(e)}function t2(t,e,n){if(!t.i.canvas)throw Error("No OpenGL canvas configured.");if(n?t.i._bindTextureToStream(n):t.i._bindTextureToCanvas(),!(n=t.i.canvas.getContext("webgl2")||t.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[r,o]=Gy(e);return!t.l||r===t.i.canvas.width&&o===t.i.canvas.height||(t.i.canvas.width=r,t.i.canvas.height=o),[r,o]}function n2(t,e,n){t.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const r=new Uint32Array(e.length);for(let o=0;o<e.length;o++)r[o]=t.i.stringToNewUTF8(e[o]);e=t.i._malloc(4*r.length),t.i.HEAPU32.set(r,e>>2),n(e);for(const o of r)t.i._free(o);t.i._free(e)}function Sr(t,e,n){t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=n}function ks(t,e,n){let r=[];t.i.simpleListeners=t.i.simpleListeners||{},t.i.simpleListeners[e]=(o,a,u)=>{a?(n(r,u),r=[]):r.push(o)}}Ra.forVisionTasks=function(t,e=!1){return af("vision",t??sf``,e)},Ra.forTextTasks=function(t,e=!1){return af("text",t??sf``,e)},Ra.forGenAiTasks=function(t,e=!1){return af("genai",t??sf``,e)},Ra.forAudioTasks=function(t,e=!1){return af("audio",t??sf``,e)},Ra.isSimdSupported=function(t=!1){return Hy(t)};async function IC(t,e,n,r){return t=await(async(o,a,u,f,h)=>{if(a&&await e2(a),!self.ModuleFactory||u&&(await e2(u),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&h&&((a=self.Module).locateFile=h.locateFile,h.mainScriptUrlOrBlob&&(a.mainScriptUrlOrBlob=h.mainScriptUrlOrBlob)),h=await self.ModuleFactory(self.Module||h),self.ModuleFactory=self.Module=void 0,new o(h,f)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:o=>o.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&o.endsWith(".data")?n.assetBinaryPath.toString():o}),await t.o(r),t}function Mp(t,e){const n=Ot(t.baseOptions,Af,1)||new Af;typeof e=="string"?(Wt(n,2,Eu(e)),Wt(n,1)):e instanceof Uint8Array&&(Wt(n,1,$m(e,!1)),Wt(n,2)),ft(t.baseOptions,0,1,n)}function i2(t){try{const e=t.H.length;if(e===1)throw Error(t.H[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.H.map((n=>n.message)).join(", "))}finally{t.H=[]}}function qe(t,e){t.C=Math.max(t.C,e)}function ed(t,e){t.B=new xi,Ni(t.B,2,"PassThroughCalculator"),tn(t.B,"free_memory"),Pt(t.B,"free_memory_unused_out"),ln(e,"free_memory"),Ji(e,t.B)}function Ya(t,e){tn(t.B,e),Pt(t.B,e+"_unused_out")}function td(t){t.g.addBoolToStream(!0,"free_memory",t.C)}var Cm=class{constructor(t){this.g=t,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(t,e=!0){if(e){const n=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Ot(this.baseOptions,Af,1)?.g()||Ot(this.baseOptions,Af,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(r,o){let a=Ot(r.baseOptions,qv,3);if(!a){var u=a=new qv,f=new Vv;Ql(u,4,gf,f)}"delegate"in o&&(o.delegate==="GPU"?(o=a,u=new sC,Ql(o,2,gf,u)):(o=a,u=new Vv,Ql(o,4,gf,u))),ft(r.baseOptions,0,3,a)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((r=>{if(r.ok)return r.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${r.status})`)})).then((r=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(r),!0,!1,!1),Mp(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Mp(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(r){const o=[];for(var a=0;;){const{done:u,value:f}=await r.read();if(u)break;o.push(f),a+=f.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];r=new Uint8Array(a),a=0;for(const u of o)r.set(u,a),a+=u.length;return r})(n.modelAssetBuffer).then((r=>{Mp(this,r),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let t;if(this.g.ca((e=>{t=oC(e)})),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.g.attachErrorListener(((n,r)=>{this.H.push(Error(r))})),this.g.Ja(),this.g.setGraph(t,e),this.B=void 0,i2(this)}finishProcessing(){this.g.finishProcessing(),i2(this)}close(){this.B=void 0,this.g.closeGraph()}};function Xs(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}Cm.prototype.close=Cm.prototype.close;class NC{constructor(e,n,r,o){this.g=e,this.h=n,this.m=r,this.l=o}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function r2(t,e,n){const r=t.g;if(n=Xs(r.createShader(n),"Failed to create WebGL shader"),r.shaderSource(n,e),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${r.getShaderInfoLog(n)}`);return r.attachShader(t.h,n),n}function s2(t,e){const n=t.g,r=Xs(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(r);const o=Xs(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,o),n.enableVertexAttribArray(t.O),n.vertexAttribPointer(t.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const a=Xs(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,a),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new NC(n,r,o,a)}function Ng(t,e){if(t.g){if(e!==t.g)throw Error("Cannot change GL context once initialized")}else t.g=e}function UC(t,e,n,r){return Ng(t,e),t.h||(t.m(),t.D()),n?(t.u||(t.u=s2(t,!0)),n=t.u):(t.A||(t.A=s2(t,!1)),n=t.A),e.useProgram(t.h),n.bind(),t.l(),t=r(),n.g.bindVertexArray(null),t}function Wy(t,e,n){return Ng(t,e),t=Xs(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Xy(t,e,n){Ng(t,e),t.B||(t.B=Xs(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function FC(t){t.g?.bindFramebuffer(t.g.FRAMEBUFFER,null)}var jy=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const t=this.g;if(this.h=Xs(t.createProgram(),"Failed to create WebGL program"),this.X=r2(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.W=r2(this,this.H(),t.FRAGMENT_SHADER),t.linkProgram(this.h),!t.getProgramParameter(this.h,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.h)}`);this.O=t.getAttribLocation(this.h,"aVertex"),this.L=t.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const t=this.g;t.deleteProgram(this.h),t.deleteShader(this.X),t.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function ts(t,e){switch(e){case 0:return t.g.find((n=>n instanceof Uint8Array));case 1:return t.g.find((n=>n instanceof Float32Array));case 2:return t.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${e}`)}}function bm(t){var e=ts(t,1);if(!e){if(e=ts(t,0))e=new Float32Array(e).map((r=>r/255));else{e=new Float32Array(t.width*t.height);const r=qa(t);var n=Ug(t);if(Xy(n,r,Yy(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),r.readPixels(0,0,t.width,t.height,r.RGBA,r.FLOAT,n);for(let o=0,a=0;o<e.length;++o,a+=4)e[o]=n[a]}else r.readPixels(0,0,t.width,t.height,r.RED,r.FLOAT,e)}t.g.push(e)}return e}function Yy(t){let e=ts(t,2);if(!e){const n=qa(t);e=Ky(t);const r=bm(t),o=qy(t);n.texImage2D(n.TEXTURE_2D,0,o,t.width,t.height,0,n.RED,n.FLOAT,r),Pm(t)}return e}function qa(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.h||(t.h=Xs(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.h}function qy(t){if(t=qa(t),!lf)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))lf=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");lf=t.R16F}return lf}function Ug(t){return t.l||(t.l=new jy),t.l}function Ky(t){const e=qa(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);let n=ts(t,2);return n||(n=Wy(Ug(t),e,t.m?e.LINEAR:e.NEAREST),t.g.push(n),t.j=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Pm(t){t.h.bindTexture(t.h.TEXTURE_2D,null)}var lf,On=class{constructor(t,e,n,r,o,a,u){this.g=t,this.m=e,this.j=n,this.canvas=r,this.l=o,this.width=a,this.height=u,this.j&&--o2===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!ts(this,0)}ka(){return!!ts(this,1)}R(){return!!ts(this,2)}ja(){return(e=ts(t=this,0))||(e=bm(t),e=new Uint8Array(e.map((n=>Math.round(255*n)))),t.g.push(e)),e;var t,e}ia(){return bm(this)}N(){return Yy(this)}clone(){const t=[];for(const e of this.g){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{const r=qa(this),o=Ug(this);r.activeTexture(r.TEXTURE1),n=Wy(o,r,this.m?r.LINEAR:r.NEAREST),r.bindTexture(r.TEXTURE_2D,n);const a=qy(this);r.texImage2D(r.TEXTURE_2D,0,a,this.width,this.height,0,r.RED,r.FLOAT,null),r.bindTexture(r.TEXTURE_2D,null),Xy(o,r,n),UC(o,r,!1,(()=>{Ky(this),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4),Pm(this)})),FC(o),Pm(this)}}t.push(n)}return new On(t,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&qa(this).deleteTexture(ts(this,2)),o2=-1}};On.prototype.close=On.prototype.close,On.prototype.clone=On.prototype.clone,On.prototype.getAsWebGLTexture=On.prototype.N,On.prototype.getAsFloat32Array=On.prototype.ia,On.prototype.getAsUint8Array=On.prototype.ja,On.prototype.hasWebGLTexture=On.prototype.R,On.prototype.hasFloat32Array=On.prototype.ka,On.prototype.hasUint8Array=On.prototype.Fa;var o2=250;function pr(...t){return t.map((([e,n])=>({start:e,end:n})))}const OC=(function(t){return class extends t{Ja(){this.i._registerModelResourcesGraphService()}}})((a2=class{constructor(t,e){this.l=!0,this.i=t,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",e!==void 0?this.i.canvas=e:Vy()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(t){const e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){const n=t.length,r=this.i._malloc(n);this.i.HEAPU8.set(t,r),e?this.i._changeBinaryGraph(n,r):this.i._changeTextGraph(n,r),this.i._free(r)}configureAudio(t,e,n,r,o){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),nt(this,r||"input_audio",(a=>{nt(this,o=o||"audio_header",(u=>{this.i._configureAudio(a,u,t,e??0,n)}))}))}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.i._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.i.gpuOriginForWebTexturesIsBottomLeft=t}ca(t){Sr(this,"__graph_config__",(e=>{t(e)})),nt(this,"__graph_config__",(e=>{this.i._getGraphConfig(e,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(t){this.i.errorListener=t}attachEmptyPacketListener(t,e){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,r,o){const a=4*t.length;this.h!==a&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(a),this.h=a),this.i.HEAPF32.set(t,this.g/4),nt(this,r,(u=>{this.i._addAudioToInputStream(this.g,e,n,u,o)}))}addGpuBufferToStream(t,e,n){nt(this,e,(r=>{const[o,a]=t2(this,t,r);this.i._addBoundTextureToStream(r,o,a,n)}))}addBoolToStream(t,e,n){nt(this,e,(r=>{this.i._addBoolToInputStream(t,r,n)}))}addDoubleToStream(t,e,n){nt(this,e,(r=>{this.i._addDoubleToInputStream(t,r,n)}))}addFloatToStream(t,e,n){nt(this,e,(r=>{this.i._addFloatToInputStream(t,r,n)}))}addIntToStream(t,e,n){nt(this,e,(r=>{this.i._addIntToInputStream(t,r,n)}))}addUintToStream(t,e,n){nt(this,e,(r=>{this.i._addUintToInputStream(t,r,n)}))}addStringToStream(t,e,n){nt(this,e,(r=>{nt(this,t,(o=>{this.i._addStringToInputStream(o,r,n)}))}))}addStringRecordToStream(t,e,n){nt(this,e,(r=>{n2(this,Object.keys(t),(o=>{n2(this,Object.values(t),(a=>{this.i._addFlatHashMapToInputStream(o,a,Object.keys(t).length,r,n)}))}))}))}addProtoToStream(t,e,n,r){nt(this,n,(o=>{nt(this,e,(a=>{const u=this.i._malloc(t.length);this.i.HEAPU8.set(t,u),this.i._addProtoToInputStream(u,t.length,a,o,r),this.i._free(u)}))}))}addEmptyPacketToStream(t,e){nt(this,t,(n=>{this.i._addEmptyPacketToInputStream(n,e)}))}addBoolVectorToStream(t,e,n){nt(this,e,(r=>{const o=this.i._allocateBoolVector(t.length);if(!o)throw Error("Unable to allocate new bool vector on heap.");for(const a of t)this.i._addBoolVectorEntry(o,a);this.i._addBoolVectorToInputStream(o,r,n)}))}addDoubleVectorToStream(t,e,n){nt(this,e,(r=>{const o=this.i._allocateDoubleVector(t.length);if(!o)throw Error("Unable to allocate new double vector on heap.");for(const a of t)this.i._addDoubleVectorEntry(o,a);this.i._addDoubleVectorToInputStream(o,r,n)}))}addFloatVectorToStream(t,e,n){nt(this,e,(r=>{const o=this.i._allocateFloatVector(t.length);if(!o)throw Error("Unable to allocate new float vector on heap.");for(const a of t)this.i._addFloatVectorEntry(o,a);this.i._addFloatVectorToInputStream(o,r,n)}))}addIntVectorToStream(t,e,n){nt(this,e,(r=>{const o=this.i._allocateIntVector(t.length);if(!o)throw Error("Unable to allocate new int vector on heap.");for(const a of t)this.i._addIntVectorEntry(o,a);this.i._addIntVectorToInputStream(o,r,n)}))}addUintVectorToStream(t,e,n){nt(this,e,(r=>{const o=this.i._allocateUintVector(t.length);if(!o)throw Error("Unable to allocate new unsigned int vector on heap.");for(const a of t)this.i._addUintVectorEntry(o,a);this.i._addUintVectorToInputStream(o,r,n)}))}addStringVectorToStream(t,e,n){nt(this,e,(r=>{const o=this.i._allocateStringVector(t.length);if(!o)throw Error("Unable to allocate new string vector on heap.");for(const a of t)nt(this,a,(u=>{this.i._addStringVectorEntry(o,u)}));this.i._addStringVectorToInputStream(o,r,n)}))}addBoolToInputSidePacket(t,e){nt(this,e,(n=>{this.i._addBoolToInputSidePacket(t,n)}))}addDoubleToInputSidePacket(t,e){nt(this,e,(n=>{this.i._addDoubleToInputSidePacket(t,n)}))}addFloatToInputSidePacket(t,e){nt(this,e,(n=>{this.i._addFloatToInputSidePacket(t,n)}))}addIntToInputSidePacket(t,e){nt(this,e,(n=>{this.i._addIntToInputSidePacket(t,n)}))}addUintToInputSidePacket(t,e){nt(this,e,(n=>{this.i._addUintToInputSidePacket(t,n)}))}addStringToInputSidePacket(t,e){nt(this,e,(n=>{nt(this,t,(r=>{this.i._addStringToInputSidePacket(r,n)}))}))}addProtoToInputSidePacket(t,e,n){nt(this,n,(r=>{nt(this,e,(o=>{const a=this.i._malloc(t.length);this.i.HEAPU8.set(t,a),this.i._addProtoToInputSidePacket(a,t.length,o,r),this.i._free(a)}))}))}addBoolVectorToInputSidePacket(t,e){nt(this,e,(n=>{const r=this.i._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(const o of t)this.i._addBoolVectorEntry(r,o);this.i._addBoolVectorToInputSidePacket(r,n)}))}addDoubleVectorToInputSidePacket(t,e){nt(this,e,(n=>{const r=this.i._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(const o of t)this.i._addDoubleVectorEntry(r,o);this.i._addDoubleVectorToInputSidePacket(r,n)}))}addFloatVectorToInputSidePacket(t,e){nt(this,e,(n=>{const r=this.i._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(const o of t)this.i._addFloatVectorEntry(r,o);this.i._addFloatVectorToInputSidePacket(r,n)}))}addIntVectorToInputSidePacket(t,e){nt(this,e,(n=>{const r=this.i._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(const o of t)this.i._addIntVectorEntry(r,o);this.i._addIntVectorToInputSidePacket(r,n)}))}addUintVectorToInputSidePacket(t,e){nt(this,e,(n=>{const r=this.i._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(const o of t)this.i._addUintVectorEntry(r,o);this.i._addUintVectorToInputSidePacket(r,n)}))}addStringVectorToInputSidePacket(t,e){nt(this,e,(n=>{const r=this.i._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(const o of t)nt(this,o,(a=>{this.i._addStringVectorEntry(r,a)}));this.i._addStringVectorToInputSidePacket(r,n)}))}attachBoolListener(t,e){Sr(this,t,e),nt(this,t,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(t,e){ks(this,t,e),nt(this,t,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(t,e){Sr(this,t,e),nt(this,t,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(t,e){ks(this,t,e),nt(this,t,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(t,e){Sr(this,t,e),nt(this,t,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(t,e){ks(this,t,e),nt(this,t,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(t,e){Sr(this,t,e),nt(this,t,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(t,e){ks(this,t,e),nt(this,t,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(t,e){Sr(this,t,e),nt(this,t,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(t,e){ks(this,t,e),nt(this,t,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(t,e){Sr(this,t,e),nt(this,t,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(t,e){ks(this,t,e),nt(this,t,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(t,e,n){Sr(this,t,e),nt(this,t,(r=>{this.i._attachProtoListener(r,n||!1)}))}attachProtoVectorListener(t,e,n){ks(this,t,e),nt(this,t,(r=>{this.i._attachProtoVectorListener(r,n||!1)}))}attachAudioListener(t,e,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Sr(this,t,((r,o)=>{r=new Float32Array(r.buffer,r.byteOffset,r.length/4),e(r,o)})),nt(this,t,(r=>{this.i._attachAudioListener(r,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends a2{get ga(){return this.i}pa(t,e,n){nt(this,e,(r=>{const[o,a]=t2(this,t,r);this.ga._addBoundTextureAsImageToStream(r,o,a,n)}))}Z(t,e){Sr(this,t,e),nt(this,t,(n=>{this.ga._attachImageListener(n)}))}aa(t,e){ks(this,t,e),nt(this,t,(n=>{this.ga._attachImageVectorListener(n)}))}}));var a2,mr=class extends OC{};async function Dt(t,e,n){return(async function(r,o,a,u){return IC(r,o,a,u)})(t,n.canvas??(Vy()?void 0:document.createElement("canvas")),e,n)}function $y(t,e,n,r){if(t.U){const a=new _y;if(n?.regionOfInterest){if(!t.oa)throw Error("This task doesn't support region-of-interest.");var o=n.regionOfInterest;if(o.left>=o.right||o.top>=o.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(o.left<0||o.top<0||o.right>1||o.bottom>1)throw Error("Expected RectF values to be in [0,1].");rt(a,1,(o.left+o.right)/2),rt(a,2,(o.top+o.bottom)/2),rt(a,4,o.right-o.left),rt(a,3,o.bottom-o.top)}else rt(a,1,.5),rt(a,2,.5),rt(a,4,1),rt(a,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(rt(a,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[u,f]=Gy(e);n=mn(a,3)*f/u,o=mn(a,4)*u/f,rt(a,4,n),rt(a,3,o)}}t.g.addProtoToStream(a.g(),"mediapipe.NormalizedRect",t.U,r)}t.g.pa(e,t.X,r??performance.now()),t.finishProcessing()}function gr(t,e,n){if(t.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");$y(t,e,n,t.C+1)}function Fr(t,e,n,r){if(!t.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");$y(t,e,n,r)}function Ka(t,e,n,r){var o=e.data;const a=e.width,u=a*(e=e.height);if((o instanceof Uint8Array||o instanceof Float32Array)&&o.length!==u)throw Error("Unsupported channel count: "+o.length/u);return t=new On([o],n,!1,t.g.i.canvas,t.P,a,e),r?t.clone():t}var Ui=class extends Cm{constructor(t,e,n,r){super(t),this.g=t,this.X=e,this.U=n,this.oa=r,this.P=new jy}l(t,e=!0){if("runningMode"in t&&Wt(this.baseOptions,2,cu(!!t.runningMode&&t.runningMode!=="IMAGE")),t.canvas!==void 0&&this.g.i.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e)}close(){this.P.close(),super.close()}};Ui.prototype.close=Ui.prototype.close;var ji=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect_in",!1),this.j={detections:[]},ft(t=this.h=new Qf,0,1,e=new dn),rt(this.h,2,.5),rt(this.h,3,.3)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return"minDetectionConfidence"in t&&rt(this.h,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&rt(this.h,3,t.minSuppressionThreshold??.3),this.l(t)}F(t,e){return this.j={detections:[]},gr(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},Fr(this,t,n,e),this.j}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect_in"),kt(t,"detections");const e=new Fi;Nr(e,vC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect_in"),Pt(n,"DETECTIONS:detections"),n.o(e),Ji(t,n),this.g.attachProtoVectorListener("detections",((r,o)=>{for(const a of r)r=py(a),this.j.detections.push(zy(r));qe(this,o)})),this.g.attachEmptyPacketListener("detections",(r=>{qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};ji.prototype.detectForVideo=ji.prototype.G,ji.prototype.detect=ji.prototype.F,ji.prototype.setOptions=ji.prototype.o,ji.createFromModelPath=async function(t,e){return Dt(ji,t,{baseOptions:{modelAssetPath:e}})},ji.createFromModelBuffer=function(t,e){return Dt(ji,t,{baseOptions:{modelAssetBuffer:e}})},ji.createFromOptions=function(t,e){return Dt(ji,t,e)};var Fg=pr([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Og=pr([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),kg=pr([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Zy=pr([474,475],[475,476],[476,477],[477,474]),Bg=pr([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),zg=pr([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Qy=pr([469,470],[470,471],[471,472],[472,469]),Hg=pr([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Jy=[...Fg,...Og,...kg,...Bg,...zg,...Hg],e3=pr([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function l2(t){t.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var fn=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,ft(t=this.h=new Ey,0,1,e=new dn),this.A=new Sy,ft(this.h,0,3,this.A),this.u=new Qf,ft(this.h,0,2,this.u),cs(this.u,4,1),rt(this.u,2,.5),rt(this.A,2,.5),rt(this.h,4,.5)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return"numFaces"in t&&cs(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&rt(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&rt(this.h,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&rt(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}F(t,e){return l2(this),gr(this,t,e),this.j}G(t,e,n){return l2(this),Fr(this,t,n,e),this.j}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect"),kt(t,"face_landmarks");const e=new Fi;Nr(e,yC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"NORM_LANDMARKS:face_landmarks"),n.o(e),Ji(t,n),this.g.attachProtoVectorListener("face_landmarks",((r,o)=>{for(const a of r)r=wu(a),this.j.faceLandmarks.push(Jf(r));qe(this,o)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{qe(this,r)})),this.outputFaceBlendshapes&&(kt(t,"blendshapes"),Pt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((r,o)=>{if(this.outputFaceBlendshapes)for(const a of r)r=Zf(a),this.j.faceBlendshapes.push(Ig(r.g()??[]));qe(this,o)})),this.g.attachEmptyPacketListener("blendshapes",(r=>{qe(this,r)}))),this.outputFacialTransformationMatrixes&&(kt(t,"face_geometry"),Pt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((r,o)=>{if(this.outputFacialTransformationMatrixes)for(const a of r)(r=Ot(r=xC(a),cC,2))&&this.j.facialTransformationMatrixes.push({rows:Zi(r,1)??0??0,columns:Zi(r,2)??0??0,data:Ao(r,3,Rr,wo()).slice()??[]});qe(this,o)})),this.g.attachEmptyPacketListener("face_geometry",(r=>{qe(this,r)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};fn.prototype.detectForVideo=fn.prototype.G,fn.prototype.detect=fn.prototype.F,fn.prototype.setOptions=fn.prototype.o,fn.createFromModelPath=function(t,e){return Dt(fn,t,{baseOptions:{modelAssetPath:e}})},fn.createFromModelBuffer=function(t,e){return Dt(fn,t,{baseOptions:{modelAssetBuffer:e}})},fn.createFromOptions=function(t,e){return Dt(fn,t,e)},fn.FACE_LANDMARKS_LIPS=Fg,fn.FACE_LANDMARKS_LEFT_EYE=Og,fn.FACE_LANDMARKS_LEFT_EYEBROW=kg,fn.FACE_LANDMARKS_LEFT_IRIS=Zy,fn.FACE_LANDMARKS_RIGHT_EYE=Bg,fn.FACE_LANDMARKS_RIGHT_EYEBROW=zg,fn.FACE_LANDMARKS_RIGHT_IRIS=Qy,fn.FACE_LANDMARKS_FACE_OVAL=Hg,fn.FACE_LANDMARKS_CONTOURS=Jy,fn.FACE_LANDMARKS_TESSELATION=e3;var Vg=pr([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function u2(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function c2(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function f2(t,e=!0){const n=[];for(const o of t){var r=Zf(o);t=[];for(const a of r.g())r=e&&Zi(a,1)!=null?Zi(a,1)??0:-1,t.push({score:mn(a,2)??0,index:r,categoryName:Hn(on(a,3))??""??"",displayName:Hn(on(a,4))??""??""});n.push(t)}return n}var Ri=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ft(t=this.j=new wy,0,1,e=new dn),this.u=new bg,ft(this.j,0,2,this.u),this.D=new Cg,ft(this.u,0,3,this.D),this.A=new Ty,ft(this.u,0,2,this.A),this.h=new SC,ft(this.j,0,3,this.h),rt(this.A,2,.5),rt(this.u,4,.5),rt(this.D,2,.5)}get baseOptions(){return Ot(this.j,dn,1)}set baseOptions(t){ft(this.j,0,1,t)}o(t){if(cs(this.A,3,t.numHands??1),"minHandDetectionConfidence"in t&&rt(this.A,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&rt(this.u,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&rt(this.D,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Aa,n=e,r=Rm(t.cannedGesturesClassifierOptions,Ot(this.h,Aa,3)?.l());ft(n,0,2,r),ft(this.h,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Ot(this.h,Aa,3)?.g();return t.customGesturesClassifierOptions?(ft(n=e=new Aa,0,2,r=Rm(t.customGesturesClassifierOptions,Ot(this.h,Aa,4)?.l())),ft(this.h,0,4,e)):t.customGesturesClassifierOptions===void 0&&Ot(this.h,Aa,4)?.g(),this.l(t)}Ha(t,e){return u2(this),gr(this,t,e),c2(this)}Ia(t,e,n){return u2(this),Fr(this,t,n,e),c2(this)}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect"),kt(t,"hand_gestures"),kt(t,"hand_landmarks"),kt(t,"world_hand_landmarks"),kt(t,"handedness");const e=new Fi;Nr(e,EC,this.j);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"HAND_GESTURES:hand_gestures"),Pt(n,"LANDMARKS:hand_landmarks"),Pt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Pt(n,"HANDEDNESS:handedness"),n.o(e),Ji(t,n),this.g.attachProtoVectorListener("hand_landmarks",((r,o)=>{for(const a of r){r=wu(a);const u=[];for(const f of us(r,gy,1))u.push({x:mn(f,1)??0,y:mn(f,2)??0,z:mn(f,3)??0,visibility:mn(f,4)??0});this.landmarks.push(u)}qe(this,o)})),this.g.attachEmptyPacketListener("hand_landmarks",(r=>{qe(this,r)})),this.g.attachProtoVectorListener("world_hand_landmarks",((r,o)=>{for(const a of r){r=Ia(a);const u=[];for(const f of us(r,my,1))u.push({x:mn(f,1)??0,y:mn(f,2)??0,z:mn(f,3)??0,visibility:mn(f,4)??0});this.worldLandmarks.push(u)}qe(this,o)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(r=>{qe(this,r)})),this.g.attachProtoVectorListener("hand_gestures",((r,o)=>{this.gestures.push(...f2(r,!1)),qe(this,o)})),this.g.attachEmptyPacketListener("hand_gestures",(r=>{qe(this,r)})),this.g.attachProtoVectorListener("handedness",((r,o)=>{this.handedness.push(...f2(r)),qe(this,o)})),this.g.attachEmptyPacketListener("handedness",(r=>{qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};function d2(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}Ri.prototype.recognizeForVideo=Ri.prototype.Ia,Ri.prototype.recognize=Ri.prototype.Ha,Ri.prototype.setOptions=Ri.prototype.o,Ri.createFromModelPath=function(t,e){return Dt(Ri,t,{baseOptions:{modelAssetPath:e}})},Ri.createFromModelBuffer=function(t,e){return Dt(Ri,t,{baseOptions:{modelAssetBuffer:e}})},Ri.createFromOptions=function(t,e){return Dt(Ri,t,e)},Ri.HAND_CONNECTIONS=Vg;var _i=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ft(t=this.h=new bg,0,1,e=new dn),this.u=new Cg,ft(this.h,0,3,this.u),this.j=new Ty,ft(this.h,0,2,this.j),cs(this.j,3,1),rt(this.j,2,.5),rt(this.u,2,.5),rt(this.h,4,.5)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return"numHands"in t&&cs(this.j,3,t.numHands??1),"minHandDetectionConfidence"in t&&rt(this.j,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&rt(this.h,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&rt(this.u,2,t.minHandPresenceConfidence??.5),this.l(t)}F(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],gr(this,t,e),d2(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Fr(this,t,n,e),d2(this)}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect"),kt(t,"hand_landmarks"),kt(t,"world_hand_landmarks"),kt(t,"handedness");const e=new Fi;Nr(e,MC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"LANDMARKS:hand_landmarks"),Pt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Pt(n,"HANDEDNESS:handedness"),n.o(e),Ji(t,n),this.g.attachProtoVectorListener("hand_landmarks",((r,o)=>{for(const a of r)r=wu(a),this.landmarks.push(Jf(r));qe(this,o)})),this.g.attachEmptyPacketListener("hand_landmarks",(r=>{qe(this,r)})),this.g.attachProtoVectorListener("world_hand_landmarks",((r,o)=>{for(const a of r)r=Ia(a),this.worldLandmarks.push(eu(r));qe(this,o)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(r=>{qe(this,r)})),this.g.attachProtoVectorListener("handedness",((r,o)=>{var a=this.handedness,u=a.push;const f=[];for(const h of r){r=Zf(h);const p=[];for(const g of r.g())p.push({score:mn(g,2)??0,index:Zi(g,1)??0??-1,categoryName:Hn(on(g,3))??""??"",displayName:Hn(on(g,4))??""??""});f.push(p)}u.call(a,...f),qe(this,o)})),this.g.attachEmptyPacketListener("handedness",(r=>{qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};_i.prototype.detectForVideo=_i.prototype.G,_i.prototype.detect=_i.prototype.F,_i.prototype.setOptions=_i.prototype.o,_i.createFromModelPath=function(t,e){return Dt(_i,t,{baseOptions:{modelAssetPath:e}})},_i.createFromModelBuffer=function(t,e){return Dt(_i,t,{baseOptions:{modelAssetBuffer:e}})},_i.createFromOptions=function(t,e){return Dt(_i,t,e)},_i.HAND_CONNECTIONS=Vg;var t3=pr([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function h2(t){t.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function p2(t){try{if(!t.D)return t.h;t.D(t.h)}finally{td(t)}}function uf(t,e){t=wu(t),e.push(Jf(t))}var Jt=class extends Ui{constructor(t,e){super(new mr(t,e),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,ft(t=this.j=new Py,0,1,e=new dn),this.I=new Cg,ft(this.j,0,2,this.I),this.W=new TC,ft(this.j,0,3,this.W),this.u=new Qf,ft(this.j,0,4,this.u),this.O=new Sy,ft(this.j,0,5,this.O),this.A=new Cy,ft(this.j,0,6,this.A),this.M=new by,ft(this.j,0,7,this.M),rt(this.u,2,.5),rt(this.u,3,.3),rt(this.O,2,.5),rt(this.A,2,.5),rt(this.A,3,.3),rt(this.M,2,.5),rt(this.I,2,.5)}get baseOptions(){return Ot(this.j,dn,1)}set baseOptions(t){ft(this.j,0,1,t)}o(t){return"minFaceDetectionConfidence"in t&&rt(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&rt(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&rt(this.O,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&rt(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&rt(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&rt(this.M,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&rt(this.I,2,t.minHandLandmarksConfidence??.5),this.l(t)}F(t,e,n){const r=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:n,h2(this),gr(this,t,r),p2(this)}G(t,e,n,r){const o=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:r,h2(this),Fr(this,t,o,e),p2(this)}m(){var t=new Oi;ln(t,"input_frames_image"),kt(t,"pose_landmarks"),kt(t,"pose_world_landmarks"),kt(t,"face_landmarks"),kt(t,"left_hand_landmarks"),kt(t,"left_hand_world_landmarks"),kt(t,"right_hand_landmarks"),kt(t,"right_hand_world_landmarks");const e=new Fi,n=new kv;Ni(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(o,a){if(a!=null)if(Array.isArray(a))Wt(o,2,Bf(a,0,fu));else{if(!(typeof a=="string"||a instanceof br||qm(a)))throw Error("invalid value in Any.value field: "+a+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Bs(o,2,$m(a,!1),No())}})(n,this.j.g());const r=new xi;Ni(r,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),cg(r,8,kv,n),tn(r,"IMAGE:input_frames_image"),Pt(r,"POSE_LANDMARKS:pose_landmarks"),Pt(r,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Pt(r,"FACE_LANDMARKS:face_landmarks"),Pt(r,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Pt(r,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Pt(r,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Pt(r,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),r.o(e),Ji(t,r),ed(this,t),this.g.attachProtoListener("pose_landmarks",((o,a)=>{uf(o,this.h.poseLandmarks),qe(this,a)})),this.g.attachEmptyPacketListener("pose_landmarks",(o=>{qe(this,o)})),this.g.attachProtoListener("pose_world_landmarks",((o,a)=>{var u=this.h.poseWorldLandmarks;o=Ia(o),u.push(eu(o)),qe(this,a)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(o=>{qe(this,o)})),this.outputPoseSegmentationMasks&&(Pt(r,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Ya(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((o,a)=>{this.h.poseSegmentationMasks=[Ka(this,o,!0,!this.D)],qe(this,a)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(o=>{this.h.poseSegmentationMasks=[],qe(this,o)}))),this.g.attachProtoListener("face_landmarks",((o,a)=>{uf(o,this.h.faceLandmarks),qe(this,a)})),this.g.attachEmptyPacketListener("face_landmarks",(o=>{qe(this,o)})),this.outputFaceBlendshapes&&(kt(t,"extra_blendshapes"),Pt(r,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((o,a)=>{var u=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(o=Zf(o),u.push(Ig(o.g()??[]))),qe(this,a)})),this.g.attachEmptyPacketListener("extra_blendshapes",(o=>{qe(this,o)}))),this.g.attachProtoListener("left_hand_landmarks",((o,a)=>{uf(o,this.h.leftHandLandmarks),qe(this,a)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(o=>{qe(this,o)})),this.g.attachProtoListener("left_hand_world_landmarks",((o,a)=>{var u=this.h.leftHandWorldLandmarks;o=Ia(o),u.push(eu(o)),qe(this,a)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(o=>{qe(this,o)})),this.g.attachProtoListener("right_hand_landmarks",((o,a)=>{uf(o,this.h.rightHandLandmarks),qe(this,a)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(o=>{qe(this,o)})),this.g.attachProtoListener("right_hand_world_landmarks",((o,a)=>{var u=this.h.rightHandWorldLandmarks;o=Ia(o),u.push(eu(o)),qe(this,a)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(o=>{qe(this,o)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Jt.prototype.detectForVideo=Jt.prototype.G,Jt.prototype.detect=Jt.prototype.F,Jt.prototype.setOptions=Jt.prototype.o,Jt.createFromModelPath=function(t,e){return Dt(Jt,t,{baseOptions:{modelAssetPath:e}})},Jt.createFromModelBuffer=function(t,e){return Dt(Jt,t,{baseOptions:{modelAssetBuffer:e}})},Jt.createFromOptions=function(t,e){return Dt(Jt,t,e)},Jt.HAND_CONNECTIONS=Vg,Jt.POSE_CONNECTIONS=t3,Jt.FACE_LANDMARKS_LIPS=Fg,Jt.FACE_LANDMARKS_LEFT_EYE=Og,Jt.FACE_LANDMARKS_LEFT_EYEBROW=kg,Jt.FACE_LANDMARKS_LEFT_IRIS=Zy,Jt.FACE_LANDMARKS_RIGHT_EYE=Bg,Jt.FACE_LANDMARKS_RIGHT_EYEBROW=zg,Jt.FACE_LANDMARKS_RIGHT_IRIS=Qy,Jt.FACE_LANDMARKS_FACE_OVAL=Hg,Jt.FACE_LANDMARKS_CONTOURS=Jy,Jt.FACE_LANDMARKS_TESSELATION=e3;var Yi=class extends Ui{constructor(t,e){super(new mr(t,e),"input_image","norm_rect",!0),this.j={classifications:[]},ft(t=this.h=new Ly,0,1,e=new dn)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return ft(this.h,0,2,Rm(t,Ot(this.h,Ag,2))),this.l(t)}sa(t,e){return this.j={classifications:[]},gr(this,t,e),this.j}ta(t,e,n){return this.j={classifications:[]},Fr(this,t,n,e),this.j}m(){var t=new Oi;ln(t,"input_image"),ln(t,"norm_rect"),kt(t,"classifications");const e=new Fi;Nr(e,wC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),tn(n,"IMAGE:input_image"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"CLASSIFICATIONS:classifications"),n.o(e),Ji(t,n),this.g.attachProtoListener("classifications",((r,o)=>{this.j=LC(hC(r)),qe(this,o)})),this.g.attachEmptyPacketListener("classifications",(r=>{qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Yi.prototype.classifyForVideo=Yi.prototype.ta,Yi.prototype.classify=Yi.prototype.sa,Yi.prototype.setOptions=Yi.prototype.o,Yi.createFromModelPath=function(t,e){return Dt(Yi,t,{baseOptions:{modelAssetPath:e}})},Yi.createFromModelBuffer=function(t,e){return Dt(Yi,t,{baseOptions:{modelAssetBuffer:e}})},Yi.createFromOptions=function(t,e){return Dt(Yi,t,e)};var Ci=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect",!0),this.h=new Dy,this.embeddings={embeddings:[]},ft(t=this.h,0,1,e=new dn)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){var e=this.h,n=Ot(this.h,Yv,2);return n=n?n.clone():new Yv,t.l2Normalize!==void 0?Wt(n,1,cu(t.l2Normalize)):"l2Normalize"in t&&Wt(n,1),t.quantize!==void 0?Wt(n,2,cu(t.quantize)):"quantize"in t&&Wt(n,2),ft(e,0,2,n),this.l(t)}za(t,e){return gr(this,t,e),this.embeddings}Aa(t,e,n){return Fr(this,t,n,e),this.embeddings}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect"),kt(t,"embeddings_out");const e=new Fi;Nr(e,AC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"EMBEDDINGS:embeddings_out"),n.o(e),Ji(t,n),this.g.attachProtoListener("embeddings_out",((r,o)=>{r=gC(r),this.embeddings=(function(a){return{embeddings:us(a,mC,1).map((u=>{const f={headIndex:Zi(u,3)??0??-1,headName:Hn(on(u,4))??""??""};var h=u.v;return bx(h,0|h[et],jv,vp(u,1))!==void 0?(u=Ao(u=Ot(u,jv,vp(u,1),void 0),1,Rr,wo()),f.floatEmbedding=u.slice()):(h=new Uint8Array(0),f.quantizedEmbedding=Ot(u,pC,vp(u,2),void 0)?.na()?.h()??h),f})),timestampMs:By(on(a,2,void 0,void 0,yf)??Tx)}})(r),qe(this,o)})),this.g.attachEmptyPacketListener("embeddings_out",(r=>{qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Ci.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=Jv(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=Jv(Qv(t.quantizedEmbedding),Qv(e.quantizedEmbedding))}return t},Ci.prototype.embedForVideo=Ci.prototype.Aa,Ci.prototype.embed=Ci.prototype.za,Ci.prototype.setOptions=Ci.prototype.o,Ci.createFromModelPath=function(t,e){return Dt(Ci,t,{baseOptions:{modelAssetPath:e}})},Ci.createFromModelBuffer=function(t,e){return Dt(Ci,t,{baseOptions:{modelAssetBuffer:e}})},Ci.createFromOptions=function(t,e){return Dt(Ci,t,e)};var Lm=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};function kC(t){const e=(function(n){return us(n,xi,1)})(t.ca()).filter((n=>(Hn(on(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Ot(e[0],Fi,7)?.j()?.g()??new Map).forEach(((n,r)=>{t.u[Number(r)]=Hn(on(n,1))??""}))}function m2(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function g2(t){try{const e=new Lm(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.j)return e;t.j(e)}finally{td(t)}}Lm.prototype.close=Lm.prototype.close;var gi=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Dg,this.A=new Iy,ft(this.h,0,3,this.A),ft(t=this.h,0,1,e=new dn)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Wt(this.h,2,Eu(t.displayNamesLocale)):"displayNamesLocale"in t&&Wt(this.h,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}L(){kC(this)}segment(t,e,n){const r=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:n,m2(this),gr(this,t,r),g2(this)}La(t,e,n,r){const o=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:r,m2(this),Fr(this,t,o,e),g2(this)}Da(){return this.u}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect");const e=new Fi;Nr(e,Uy,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect"),n.o(e),Ji(t,n),ed(this,t),this.outputConfidenceMasks&&(kt(t,"confidence_masks"),Pt(n,"CONFIDENCE_MASKS:confidence_masks"),Ya(this,"confidence_masks"),this.g.aa("confidence_masks",((r,o)=>{this.confidenceMasks=r.map((a=>Ka(this,a,!0,!this.j))),qe(this,o)})),this.g.attachEmptyPacketListener("confidence_masks",(r=>{this.confidenceMasks=[],qe(this,r)}))),this.outputCategoryMask&&(kt(t,"category_mask"),Pt(n,"CATEGORY_MASK:category_mask"),Ya(this,"category_mask"),this.g.Z("category_mask",((r,o)=>{this.categoryMask=Ka(this,r,!1,!this.j),qe(this,o)})),this.g.attachEmptyPacketListener("category_mask",(r=>{this.categoryMask=void 0,qe(this,r)}))),kt(t,"quality_scores"),Pt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((r,o)=>{this.qualityScores=r,qe(this,o)})),this.g.attachEmptyPacketListener("quality_scores",(r=>{this.categoryMask=void 0,qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};gi.prototype.getLabels=gi.prototype.Da,gi.prototype.segmentForVideo=gi.prototype.La,gi.prototype.segment=gi.prototype.segment,gi.prototype.setOptions=gi.prototype.o,gi.createFromModelPath=function(t,e){return Dt(gi,t,{baseOptions:{modelAssetPath:e}})},gi.createFromModelBuffer=function(t,e){return Dt(gi,t,{baseOptions:{modelAssetBuffer:e}})},gi.createFromOptions=function(t,e){return Dt(gi,t,e)};var Dm=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach((t=>{t.close()})),this.categoryMask?.close()}};Dm.prototype.close=Dm.prototype.close;var Er=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Dg,this.u=new Iy,ft(this.h,0,3,this.u),ft(t=this.h,0,1,e=new dn)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,r){const o=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:r,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,r=new Fy,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var a=new Ep;Bs(a,3,cu(!0),!1),Bs(a,1,Zl(e.keypoint.x),0),Bs(a,2,Zl(e.keypoint.y),0),Ql(r,1,Am,a)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{const f=new CC;for(a of e.scribble)Bs(e=new Ep,3,cu(!0),!1),Bs(e,1,Zl(a.x),0),Bs(e,2,Zl(a.y),0),cg(f,1,Ep,e);Ql(r,2,Am,f)}}this.g.addProtoToStream(r.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),gr(this,t,o);e:{try{const f=new Dm(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var u=f;break e}this.j(f)}finally{td(this)}u=void 0}return u}m(){var t=new Oi;ln(t,"image_in"),ln(t,"roi_in"),ln(t,"norm_rect_in");const e=new Fi;Nr(e,Uy,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),tn(n,"IMAGE:image_in"),tn(n,"ROI:roi_in"),tn(n,"NORM_RECT:norm_rect_in"),n.o(e),Ji(t,n),ed(this,t),this.outputConfidenceMasks&&(kt(t,"confidence_masks"),Pt(n,"CONFIDENCE_MASKS:confidence_masks"),Ya(this,"confidence_masks"),this.g.aa("confidence_masks",((r,o)=>{this.confidenceMasks=r.map((a=>Ka(this,a,!0,!this.j))),qe(this,o)})),this.g.attachEmptyPacketListener("confidence_masks",(r=>{this.confidenceMasks=[],qe(this,r)}))),this.outputCategoryMask&&(kt(t,"category_mask"),Pt(n,"CATEGORY_MASK:category_mask"),Ya(this,"category_mask"),this.g.Z("category_mask",((r,o)=>{this.categoryMask=Ka(this,r,!1,!this.j),qe(this,o)})),this.g.attachEmptyPacketListener("category_mask",(r=>{this.categoryMask=void 0,qe(this,r)}))),kt(t,"quality_scores"),Pt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((r,o)=>{this.qualityScores=r,qe(this,o)})),this.g.attachEmptyPacketListener("quality_scores",(r=>{this.categoryMask=void 0,qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};Er.prototype.segment=Er.prototype.segment,Er.prototype.setOptions=Er.prototype.o,Er.createFromModelPath=function(t,e){return Dt(Er,t,{baseOptions:{modelAssetPath:e}})},Er.createFromModelBuffer=function(t,e){return Dt(Er,t,{baseOptions:{modelAssetBuffer:e}})},Er.createFromOptions=function(t,e){return Dt(Er,t,e)};var qi=class extends Ui{constructor(t,e){super(new mr(t,e),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},ft(t=this.h=new Oy,0,1,e=new dn)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return t.displayNamesLocale!==void 0?Wt(this.h,2,Eu(t.displayNamesLocale)):"displayNamesLocale"in t&&Wt(this.h,2),t.maxResults!==void 0?cs(this.h,3,t.maxResults):"maxResults"in t&&Wt(this.h,3),t.scoreThreshold!==void 0?rt(this.h,4,t.scoreThreshold):"scoreThreshold"in t&&Wt(this.h,4),t.categoryAllowlist!==void 0?Ef(this.h,5,t.categoryAllowlist):"categoryAllowlist"in t&&Wt(this.h,5),t.categoryDenylist!==void 0?Ef(this.h,6,t.categoryDenylist):"categoryDenylist"in t&&Wt(this.h,6),this.l(t)}F(t,e){return this.j={detections:[]},gr(this,t,e),this.j}G(t,e,n){return this.j={detections:[]},Fr(this,t,n,e),this.j}m(){var t=new Oi;ln(t,"input_frame_gpu"),ln(t,"norm_rect"),kt(t,"detections");const e=new Fi;Nr(e,bC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),tn(n,"IMAGE:input_frame_gpu"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"DETECTIONS:detections"),n.o(e),Ji(t,n),this.g.attachProtoVectorListener("detections",((r,o)=>{for(const a of r)r=py(a),this.j.detections.push(zy(r));qe(this,o)})),this.g.attachEmptyPacketListener("detections",(r=>{qe(this,r)})),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};qi.prototype.detectForVideo=qi.prototype.G,qi.prototype.detect=qi.prototype.F,qi.prototype.setOptions=qi.prototype.o,qi.createFromModelPath=async function(t,e){return Dt(qi,t,{baseOptions:{modelAssetPath:e}})},qi.createFromModelBuffer=function(t,e){return Dt(qi,t,{baseOptions:{modelAssetBuffer:e}})},qi.createFromOptions=function(t,e){return Dt(qi,t,e)};var Im=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((t=>{t.close()}))}};function _2(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function v2(t){try{const e=new Im(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{td(t)}}Im.prototype.close=Im.prototype.close;var bi=class extends Ui{constructor(t,e){super(new mr(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,ft(t=this.h=new ky,0,1,e=new dn),this.A=new by,ft(this.h,0,3,this.A),this.j=new Cy,ft(this.h,0,2,this.j),cs(this.j,4,1),rt(this.j,2,.5),rt(this.A,2,.5),rt(this.h,4,.5)}get baseOptions(){return Ot(this.h,dn,1)}set baseOptions(t){ft(this.h,0,1,t)}o(t){return"numPoses"in t&&cs(this.j,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&rt(this.j,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&rt(this.h,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&rt(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}F(t,e,n){const r=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,_2(this),gr(this,t,r),v2(this)}G(t,e,n,r){const o=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:r,_2(this),Fr(this,t,o,e),v2(this)}m(){var t=new Oi;ln(t,"image_in"),ln(t,"norm_rect"),kt(t,"normalized_landmarks"),kt(t,"world_landmarks"),kt(t,"segmentation_masks");const e=new Fi;Nr(e,PC,this.h);const n=new xi;Ni(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),tn(n,"IMAGE:image_in"),tn(n,"NORM_RECT:norm_rect"),Pt(n,"NORM_LANDMARKS:normalized_landmarks"),Pt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(e),Ji(t,n),ed(this,t),this.g.attachProtoVectorListener("normalized_landmarks",((r,o)=>{this.landmarks=[];for(const a of r)r=wu(a),this.landmarks.push(Jf(r));qe(this,o)})),this.g.attachEmptyPacketListener("normalized_landmarks",(r=>{this.landmarks=[],qe(this,r)})),this.g.attachProtoVectorListener("world_landmarks",((r,o)=>{this.worldLandmarks=[];for(const a of r)r=Ia(a),this.worldLandmarks.push(eu(r));qe(this,o)})),this.g.attachEmptyPacketListener("world_landmarks",(r=>{this.worldLandmarks=[],qe(this,r)})),this.outputSegmentationMasks&&(Pt(n,"SEGMENTATION_MASK:segmentation_masks"),Ya(this,"segmentation_masks"),this.g.aa("segmentation_masks",((r,o)=>{this.segmentationMasks=r.map((a=>Ka(this,a,!0,!this.u))),qe(this,o)})),this.g.attachEmptyPacketListener("segmentation_masks",(r=>{this.segmentationMasks=[],qe(this,r)}))),t=t.g(),this.setGraph(new Uint8Array(t),!0)}};bi.prototype.detectForVideo=bi.prototype.G,bi.prototype.detect=bi.prototype.F,bi.prototype.setOptions=bi.prototype.o,bi.createFromModelPath=function(t,e){return Dt(bi,t,{baseOptions:{modelAssetPath:e}})},bi.createFromModelBuffer=function(t,e){return Dt(bi,t,{baseOptions:{modelAssetBuffer:e}})},bi.createFromOptions=function(t,e){return Dt(bi,t,e)},bi.POSE_CONNECTIONS=t3;const x2={background:"rgba(2, 6, 23, 0.72)",border:"1px solid rgba(255,255,255,0.1)",backdropFilter:"blur(20px)",boxShadow:"0 24px 80px rgba(0,0,0,0.45)"},BC=["/mediapipe/wasm","https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm","https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22/wasm"],zC=["/models/hand_landmarker.task","https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task","https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"],Qr=[{id:"sphere",label:"Sphere"},{id:"torus",label:"Saturn"},{id:"spiral",label:"Spiral"},{id:"galaxy",label:"Galaxy"},{id:"flower",label:"Rose"},{id:"peace",label:"Peace Hand"},{id:"heart",label:"Heart Shape"},{id:"ily",label:"I LOVE YOU"}],Qn=(t,e,n)=>Math.min(n,Math.max(e,t)),tu=(t,e,n)=>t+(e-t)*n;function An(t,e){const n=t.x-e.x,r=t.y-e.y;return Math.sqrt(n*n+r*r)}function Vs(t,e){const n=e.reduce((o,a)=>(o.x+=t[a].x,o.y+=t[a].y,o.z+=t[a].z||0,o),{x:0,y:0,z:0}),r=e.length||1;return{x:n.x/r,y:n.y/r,z:n.z/r}}function Rf(t,e,n){const r=t.x-e.x,o=t.y-e.y,a=n.x-e.x,u=n.y-e.y,f=Math.hypot(r,o)*Math.hypot(a,u)||1e-6,h=Qn((r*a+o*u)/f,-1,1);return Math.acos(h)}function y2(t){return new Ft(t)}function HC(t,e,n=6){const r=Math.acos(1-2*(t+.5)/e),o=Math.PI*(1+Math.sqrt(5))*(t+.5);return new K(n*Math.cos(o)*Math.sin(r),n*Math.sin(o)*Math.sin(r),n*Math.cos(r))}function Cf(t,e){return t+Math.random()*(e-t)}function Tp(t,e,n,r,o){const a=Math.random(),u=tu(t,n,a),f=tu(e,r,a),h=n-t,p=r-e,g=Math.hypot(h,p)||1,_=-p/g,x=h/g,S=(Math.random()-.5)*o;return new K(u+_*S,f+x*S,(Math.random()-.5)*1.2)}function S2(t,e,n,r,o=1.4){return new K(Cf(t,e),Cf(n,r),(Math.random()-.5)*o)}function VC(){const t=Math.random();if(t<.18)return S2(-1.2,1.1,-5.6,-3.4,1.1);if(t<.5){const e=Cf(-2.2,2.2),n=Cf(-3.8,-.6),r=1-Math.pow(Math.abs(e)/2.6,1.8);return new K(e,n+r*.35,(Math.random()-.5)*1.5)}return t<.71?Tp(-.55,-1,-2.55,5.4,1.15):t<.92?Tp(.55,-1,2.75,5.95,1.18):t<.97?Tp(-1.95,-1.6,.65,.35,1):S2(.15,2,-1.5,.4,1)}function GC(t=.34){const e=Math.random()*Math.PI*2,n=16*Math.pow(Math.sin(e),3),r=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e),o=Math.sqrt(Math.random())*.92+.06;return{x:n*t*o,y:r*t*o,fill:o}}function WC(){const t=GC(.34);return new K(t.x+(Math.random()-.5)*.16,t.y+(Math.random()-.5)*.12,(Math.random()-.5)*.06)}let e0=null;function n0(){if(e0)return e0;const t=document.createElement("canvas"),e=t.getContext("2d",{willReadFrequently:!0}),n=1200,r=280;t.width=n,t.height=r,e.clearRect(0,0,n,r),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font="900 168px Arial, Helvetica, sans-serif",e.fillText("I LOVE YOU",n/2,r/2+8);const o=e.getImageData(0,0,n,r).data,a=[];for(let u=0;u<r;u+=4)for(let f=0;f<n;f+=4)o[(u*n+f)*4+3]>24&&a.push({x:(f-n/2)*.018,y:(r/2-u)*.018});return e0=a,a}function r0(){const t=n0(),e=t[Math.floor(Math.random()*t.length)]||{x:0,y:0};return new K(e.x+(Math.random()-.5)*.12,e.y+(Math.random()-.5)*.12,(Math.random()-.5)*.04)}function XC(){const t=Math.random();if(t<.58){const o=Math.random()*Math.PI*2,a=2.6+Math.cos(o*5)*.9+Math.cos(o*10+.4)*.22,u=.28+Math.pow(Math.random(),.64)*.84,f=a*u;return new K(Math.cos(o)*f,3+Math.sin(o)*f,1.35-u*1.2+Math.cos(o*5)*.28+(Math.random()-.5)*.18)}if(t<.85){const o=Math.random();return new K(Math.sin(o*Math.PI)*.18+(Math.random()-.5)*.12,1.55-o*8.2,(Math.random()-.5)*.22)}const e=t<.925?-1:1,n=Math.random(),r=Math.sin(n*Math.PI)*1.9;return new K(e*(.45+r),-2.2+(n-.5)*1.45,e*Math.sin(n*Math.PI)*.36+(Math.random()-.5)*.1)}function jC(){if(Math.random()<.6){const a=Math.random(),u=Math.random(),f=a*Math.PI*2,h=Math.acos(2*u-1),p=3.6*Math.cbrt(Math.random());return new K(p*Math.sin(h)*Math.cos(f),p*Math.cos(h)*.82,p*Math.sin(h)*Math.sin(f))}const e=Math.random()*Math.PI*2,n=4.9+Math.pow(Math.random(),.85)*2.5,r=(Math.random()-.5)*.28,o=new K(Math.cos(e)*n,r,Math.sin(e)*n);return o.applyAxisAngle(new K(1,0,0),.63),o.applyAxisAngle(new K(0,1,0),-.22),o}function YC(t,e){const n=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e);for(let a=0;a<e;a+=1){let u=new K;const f=a/Math.max(1,e-1),h=f*Math.PI*12;switch(t){case"torus":{u=jC();break}case"spiral":{const g=.5+f*5.2,_=(f-.5)*10;u.set(Math.cos(h)*g,_,Math.sin(h)*g);break}case"galaxy":{const x=a%5/5*Math.PI*2,S=Math.pow(f,.6)*6.8,T=S*1.45,A=(Math.random()-.5)*.65*(1-f*.35);u.set(Math.cos(x+T)*S+A,(Math.random()-.5)*1.2*(1-f*.45),Math.sin(x+T)*S+A);break}case"flower":{u=XC();break}case"peace":{u=VC();break}case"heart":{u=WC();break}case"ily":{u=r0();break}default:{u=HC(a,e,5.8);break}}n[a*3+0]=u.x,n[a*3+1]=u.y,n[a*3+2]=u.z;const p=new K((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2).normalize();r[a*3+0]=p.x,r[a*3+1]=p.y,r[a*3+2]=p.z,o[a]=Math.random()}return{positions:n,randomness:r,seeds:o}}function Nm(t){const e=t[0],n=t[9],r=t[5],o=t[17];return(An(e,n)+An(r,o))*.5||.1}function E2(t,[e,n,r,o]){const a=Rf(t[e],t[n],t[r]),u=Rf(t[n],t[r],t[o]),f=An(t[o],t[0]),h=An(t[n],t[0]);return a>2.45&&u>2.25&&f>h*1.15}function nu(t,[e,n,r,o]){const a=Rf(t[e],t[n],t[r]),u=Rf(t[n],t[r],t[o]),f=An(t[o],t[0]),h=An(t[n],t[0]);return a<2.25||u<2.05||f<h*1.08}function qC(t){if(!t||t.length<21)return{name:"none",score:0};const e=Nm(t),n=E2(t,[5,6,7,8]),r=E2(t,[9,10,11,12]),o=nu(t,[13,14,15,16]),a=nu(t,[17,18,19,20]),u=E2(t,[17,18,19,20]),f=t[4],h=t[8],p=t[12],g=t[5],_=An(h,p)/e,x=An(f,h)/e,S=An(f,g)/e,T=(n?.32:0)+(r?.32:0)+(o?.16:0)+(a?.16:0)+Qn((_-.28)/.28,0,1)*.12,y=(n?.24:0)+(u?.24:0)+(o?.16:0)+(a?.16:0)+Qn((S-.42)/.22,0,1)*.2+Qn((x-.48)/.26,0,1)*.16;return n&&r&&o&&a&&_>.33&&x>.2?{name:"peace",score:Qn(T,0,1)}:n&&u&&o&&!r&&S>.42&&x>.48?{name:"ily",score:Qn(y,0,1)}:{name:"none",score:0}}function KC(t){if(!t||t.length<2)return{name:"none",score:0};const e=[...t].sort((I,D)=>Vs(I,[0,5,9,13,17]).x-Vs(D,[0,5,9,13,17]).x),[n,r]=e,o=(Nm(n)+Nm(r))*.5,a=[n,r].reduce((I,D)=>I+(nu(D,[9,10,11,12])?.16:0)+(nu(D,[13,14,15,16])?.17:0)+(nu(D,[17,18,19,20])?.17:0),0),u=n[4],f=r[4],h=n[8],p=r[8],g=An(u,f)/o,_=An(h,p)/o,x=An(u,h)/o,S=An(f,p)/o,T=Vs([h,p],[0,1]),y=(Vs([u,f],[0,1]).y-T.y)/o,v=Qn(1-g/.95,0,1)*.24+Qn(1-_/1.05,0,1)*.24+Qn((x-.38)/.5,0,1)*.11+Qn((S-.38)/.5,0,1)*.11+Qn((y-.08)/.22,0,1)*.14+a;return g<.95&&_<1.05&&x>.38&&S>.38&&y>.08&&a>.66?{name:"heart",score:Qn(v,0,1)}:{name:"none",score:0}}function $C(t){if(!t||t.length===0)return{name:"none",score:0};const e=KC(t);return e.name==="heart"?e:t.map(r=>qC(r)).reduce((r,o)=>o.score>r.score?o:r,{name:"none",score:0})}function ZC(t){if(!t||t.length<21)return 0;const e=t[0],n=t[9],r=t[5],o=t[17],a=t[4],u=t[8],f=t[12],h=t[16],p=t[20],g=(An(e,n)+An(r,o))*.5||.1,_=(An(e,u)+An(e,f)+An(e,h)+An(e,p))/4,x=An(a,u),S=_/g,T=Qn((S-1.55)/(2.35-1.55),0,1),A=Qn((x/g-.2)/.7,0,1);return Qn(T*.82+A*.18,0,1)}const QC=`
  attribute vec3 aRandom;
  attribute float aSeed;
  uniform float uTime;
  uniform float uOpen;
  uniform float uBurst;
  uniform float uSize;
  uniform float uDispersion;
  varying float vAlpha;

  void main() {
    vec3 base = position;
    float contractScale = mix(0.16, 1.0, uOpen);
    vec3 contracted = base * contractScale;

    float wave = sin(uTime * 2.0 + aSeed * 31.4159) * 0.5 + 0.5;
    float pulse = 1.0 + (uOpen * 0.08) + wave * 0.04;
    vec3 expanded = contracted * pulse;

    float burstMask = smoothstep(0.2, 1.0, uOpen);
    vec3 radial = normalize(expanded + aRandom * 0.001);
    vec3 exploded = expanded
      + aRandom * (uBurst * uDispersion * (2.4 + wave * 3.4)) * burstMask
      + radial * (uBurst * uDispersion * 1.1) * burstMask;

    vec4 mvPosition = modelViewMatrix * vec4(exploded, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = 240.0 / max(1.0, -mvPosition.z);
    gl_PointSize = uSize * depthScale * (1.0 + wave * 0.65);
    vAlpha = mix(0.62, 1.25, uOpen) * (0.95 + wave * 0.38);
  }
`,JC=`
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float glow = smoothstep(0.56, 0.0, d);
    float mid = smoothstep(0.34, 0.02, d);
    float core = smoothstep(0.16, 0.0, d);
    vec3 color = uColor * (glow * 1.25 + mid * 0.9 + core * 1.15);
    gl_FragColor = vec4(color, (glow * 1.1 + mid * 0.45 + core * 0.7) * vAlpha);
  }
`,eb=`
  .gps-root {
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  .gps-panel,
  .gps-video-panel {
    overscroll-behavior: contain;
  }
  .gps-panel {
    max-height: calc(100dvh - 104px);
    overflow: auto;
  }
  .gps-panel::-webkit-scrollbar {
    width: 8px;
  }
  .gps-panel::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,0.14);
    border-radius: 999px;
  }
  .gps-camera-btn {
    min-height: 52px;
    font-size: 15px;
    letter-spacing: 0.01em;
    box-shadow: 0 12px 40px rgba(124,58,237,0.35), 0 0 0 1px rgba(255,255,255,0.14) inset;
  }
  .gps-camera-btn:focus-visible,
  .gps-ghost-btn:focus-visible,
  .gps-pattern-btn:focus-visible,
  .gps-fullscreen-btn:focus-visible {
    outline: 3px solid rgba(255,255,255,0.95);
    outline-offset: 2px;
  }
  .gps-camera-tip {
    margin-top: 6px;
    font-size: 11px;
    color: rgba(255,255,255,0.72);
    line-height: 1.45;
  }
  .gps-live-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 6px;
    border-radius: 999px;
    background: #34d399;
    box-shadow: 0 0 0 6px rgba(52,211,153,0.14);
    vertical-align: middle;
  }
  @media (max-width: 1080px) {
    .gps-panel {
      width: min(360px, calc(100vw - 24px));
      max-height: calc(100dvh - 132px);
    }
    .gps-video-panel {
      width: min(320px, 42vw);
    }
  }
  @media (max-width: 760px) {
    .gps-panel {
      left: 12px !important;
      right: 12px !important;
      top: max(12px, env(safe-area-inset-top)) !important;
      width: auto !important;
      max-height: calc(100dvh - 172px);
      padding: 12px !important;
      border-radius: 22px !important;
    }
    .gps-video-panel {
      left: auto !important;
      right: 12px !important;
      bottom: max(12px, env(safe-area-inset-bottom)) !important;
      width: min(168px, 42vw) !important;
      padding: 8px !important;
      border-radius: 20px !important;
    }
    .gps-header {
      flex-direction: column;
      align-items: stretch !important;
    }
    .gps-top-actions {
      width: 100% !important;
      grid-template-columns: 1fr;
    }
    .gps-fullscreen-btn {
      width: 100%;
      min-height: 48px;
      font-size: 14px !important;
    }
  }
  @media (max-width: 520px) {
    .gps-panel {
      max-height: calc(100dvh - 156px);
    }
    .gps-status-grid {
      grid-template-columns: 1fr !important;
    }
    .gps-pattern-grid {
      grid-template-columns: 1fr 1fr !important;
    }
    .gps-pattern-btn {
      min-height: 40px;
      font-size: 12px !important;
    }
    .gps-camera-btn {
      min-height: 50px;
      font-size: 15px;
    }
    .gps-video-panel video {
      border-radius: 16px !important;
    }
  }
`;function tb(){const t=_t.useRef(null),e=_t.useRef(null),n=_t.useRef(null),r=_t.useRef(null),o=_t.useRef(null),a=_t.useRef(null),u=_t.useRef(null),f=_t.useRef(null),h=_t.useRef(new vM),p=_t.useRef(0),g=_t.useRef(null),_=_t.useRef(null),x=_t.useRef(-1),S=_t.useRef(!1),T=_t.useRef(y2("#7c3aed")),A=_t.useRef(.085),y=_t.useRef(8.5),v=_t.useRef({candidate:"none",frames:0,locked:"none"}),I=_t.useRef({openTarget:0,openSmooth:0,prevOpen:0,burst:0,offsetTarget:new K,offsetSmooth:new K,twistTarget:0,twistSmooth:0}),[D,b]=_t.useState("sphere"),[B,F]=_t.useState(null),[k,j]=_t.useState(18e3),[C,R]=_t.useState(.085),[V,Q]=_t.useState(8.5),[te,he]=_t.useState(!1),[le,de]=_t.useState("#7c3aed"),[ce,H]=_t.useState(!1),[ue,se]=_t.useState(!1),[U,ee]=_t.useState(0),[Be,ze]=_t.useState("Idle"),[Ve,Z]=_t.useState("None"),[fe,Ee]=_t.useState(!1),[Pe,Ne]=_t.useState(!0),vt=_t.useRef(!1),un=_t.useRef("sphere"),N=_t.useRef(!1),It=_t.useMemo(()=>te?D:B||D,[te,B,D]);_t.useEffect(()=>{T.current=y2(le)},[le]),_t.useEffect(()=>{A.current=C},[C]),_t.useEffect(()=>{y.current=V},[V]),_t.useEffect(()=>{vt.current=te,N.current=!1,te&&F(null)},[te]),_t.useEffect(()=>{un.current=D},[D]),_t.useEffect(()=>{const Ie=e.current;if(!Ie)return;const Re=new oM;Re.fog=new Xm(263691,.035);const it=new $i(48,Ie.clientWidth/Ie.clientHeight,.1,100);it.position.set(0,0,18);const yt=new tR({antialias:!0,alpha:!0,powerPreference:"high-performance"});yt.setPixelRatio(Math.min(window.devicePixelRatio,2)),yt.setSize(Ie.clientWidth,Ie.clientHeight),yt.setClearColor(263691,1),Ie.appendChild(yt.domElement);const Rt=new gM(16777215,.35);Re.add(Rt);const P=new Ar(new jm(8,32,32),new Wm({color:1120295,transparent:!0,opacity:.18,side:ai}));Re.add(P),o.current=Re,a.current=it,r.current=yt,f.current=P;const M=()=>{if(!e.current||!r.current||!a.current)return;const ae=e.current.clientWidth,re=e.current.clientHeight;r.current.setSize(ae,re),a.current.aspect=ae/re,a.current.updateProjectionMatrix()},q=()=>{p.current=requestAnimationFrame(q);const ae=h.current.getElapsedTime(),re=I.current;re.openSmooth=tu(re.openSmooth,re.openTarget,.16),re.burst=Math.max(re.burst*.92,Math.max(0,re.openSmooth-re.prevOpen)*6.8),re.prevOpen=re.openSmooth,re.offsetSmooth.lerp(re.offsetTarget,.14),re.twistSmooth=tu(re.twistSmooth,re.twistTarget,.16);const oe=n.current,$e=g.current;if(S.current&&$e&&oe&&oe.readyState>=2&&oe.currentTime!==x.current){x.current=oe.currentTime;const ye=$e.detectForVideo(oe,performance.now()),ke=ye?.landmarks||[],We=ye?.worldLandmarks||[],xe=ke[0];if(We[0],xe){const Ae=ZC(xe),tnOpen=Math.abs(Ae-re.openTarget)<.028?re.openTarget:tu(re.openTarget,Ae,.42);if(re.openTarget=tnOpen,ee(tnOpen),ze(tnOpen>.72?"Open":tnOpen<.28?"Closed":"Transition"),vt.current){if(Ae<.24)N.current=!0;else if(N.current&&Ae>.76){N.current=!1;const Ce=Qr.findIndex(pe=>pe.id===un.current),ge=Qr[(Ce+1+Qr.length)%Qr.length]?.id||Qr[0].id;b(ge),Z(`Cycle → ${Qr.find(pe=>pe.id===ge)?.label||ge}`)}}const st=ke.length>=2?ke:[xe],Xe=Vs(st.map(Ce=>Vs(Ce,[0,5,9,13,17])),st.map((Ce,ge)=>ge));const tnX=Qn((.5-Xe.x)*10,-5.8,5.8),tnY=Qn((.5-Xe.y)*6,-3.8,3.8);Math.abs(tnX-re.offsetTarget.x)>.1&&(re.offsetTarget.x=tu(re.offsetTarget.x,tnX,.34)),Math.abs(tnY-re.offsetTarget.y)>.08&&(re.offsetTarget.y=tu(re.offsetTarget.y,tnY,.34));const be=We.length?Vs(We.map(Ce=>Vs(Ce,[0,5,9,13,17])),We.map((Ce,ge)=>ge)).z:0,tnZ=Qn(-be*18,-2.4,2.4);Math.abs(tnZ-re.offsetTarget.z)>.05&&(re.offsetTarget.z=tu(re.offsetTarget.z,tnZ,.28));const pt=Math.atan2(xe[17].y-xe[5].y,xe[17].x-xe[5].x),tnTw=Qn(-pt*.9,-1.15,1.15);Math.abs(tnTw-re.twistTarget)>.03&&(re.twistTarget=tu(re.twistTarget,tnTw,.28));const z=$C(ke),ve=v.current;z.name===ve.candidate?ve.frames+=1:(ve.candidate=z.name,ve.frames=1);const we=z.name==="none"?6:4;if(ve.frames>=we&&ve.locked!==z.name){ve.locked=z.name;const Ce=z.name==="none"?null:z.name;vt.current||F(Ce),Z(z.name==="peace"?"Peace Sign":z.name==="heart"?"Two-Hand Heart":z.name==="ily"?"I Love You Sign":vt.current?"Cycle Ready":"None")}}else{re.openTarget=tu(re.openTarget,0,.08),re.offsetTarget.set(0,0,0),re.twistTarget=0,ee(re.openTarget),ze(ce?"Searching":"Idle");const Ae=v.current;Ae.candidate="none",Ae.frames+=1,Ae.frames>6&&Ae.locked!=="none"&&(Ae.locked="none",vt.current||F(null),Z(vt.current?"Cycle Ready":"None"))}}if(u.current){const ye=u.current.material,bt=u.current.userData?.shape||It,mt=bt==="heart",xt=bt==="ily",wt=mt||xt,Pt=mt?1+Math.max(0,Math.sin(ae*4.6))*.085:1;u.current.position.copy(re.offsetSmooth),u.current.scale.setScalar(Pt),u.current.rotation.x=xt?0:mt?Math.sin(ae*2.3)*.02:Math.sin(ae*.35)*.08+re.offsetSmooth.y*.04,u.current.rotation.y=wt?0:ae*.08+re.offsetSmooth.x*.04,u.current.rotation.z=xt?0:mt?Math.sin(ae*4.6)*.045+re.twistSmooth*.12:re.twistSmooth,ye.uniforms.uTime.value=ae,ye.uniforms.uOpen.value=re.openSmooth,ye.uniforms.uBurst.value=re.burst,ye.uniforms.uColor.value.copy(T.current),ye.uniforms.uSize.value=A.current,ye.uniforms.uDispersion.value=y.current}f.current&&(f.current.rotation.y=ae*.04),yt.render(Re,it)};return window.addEventListener("resize",M),q(),()=>{cancelAnimationFrame(p.current),window.removeEventListener("resize",M),u.current&&(u.current.geometry.dispose(),u.current.material.dispose(),Re.remove(u.current)),P.geometry.dispose(),P.material.dispose(),yt.dispose(),yt.domElement.parentNode&&yt.domElement.parentNode.removeChild(yt.domElement)}},[ce]),_t.useEffect(()=>{if(!o.current)return;const{positions:Ie,randomness:Re,seeds:it}=YC(It,k),yt=new Lr;yt.setAttribute("position",new Pi(Ie,3)),yt.setAttribute("aRandom",new Pi(Re,3)),yt.setAttribute("aSeed",new Pi(it,1));const Rt=new os({vertexShader:QC,fragmentShader:JC,uniforms:{uTime:{value:0},uOpen:{value:I.current.openSmooth},uBurst:{value:0},uColor:{value:T.current.clone()},uSize:{value:A.current},uDispersion:{value:y.current}},transparent:!0,depthWrite:!1,blending:wp});u.current&&(o.current.remove(u.current),u.current.geometry.dispose(),u.current.material.dispose());const P=new fM(yt,Rt);return P.userData.shape=It,u.current=P,o.current.add(P),()=>{u.current===P&&(o.current?.remove(P),yt.dispose(),Rt.dispose(),u.current=null)}},[It,k]),_t.useEffect(()=>{const Ie=()=>Ee(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",Ie),()=>document.removeEventListener("fullscreenchange",Ie)},[]),_t.useEffect(()=>()=>{_.current?.getTracks?.().forEach(Ie=>Ie.stop()),g.current?.close?.()},[]);const ht=async()=>{if(!(ue||ce)){se(!0);try{const Ie=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:960},height:{ideal:540}},audio:!1});_.current=Ie,n.current&&(n.current.srcObject=Ie,await n.current.play());let Re=null,it=null;for(const yt of BC)try{const Rt=await Ra.forVisionTasks(yt);for(const P of zC)try{Re=await _i.createFromOptions(Rt,{baseOptions:{modelAssetPath:P,delegate:"GPU"},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.7,minHandPresenceConfidence:.65,minTrackingConfidence:.65});break}catch(M){it=M}if(Re)break}catch(Rt){it=Rt}if(!Re)throw it||new Error("Unable to load MediaPipe hand tracker assets.");g.current=Re,S.current=!0,v.current={candidate:"none",frames:0,locked:"none"},N.current=!1,H(!0),ze("Searching"),Z("None")}catch(Ie){console.error(Ie),ze("Tracker load failed")}finally{se(!1)}}},at=()=>{S.current=!1,g.current?.close?.(),g.current=null,_.current?.getTracks?.().forEach(Ie=>Ie.stop()),_.current=null,n.current&&(n.current.srcObject=null),x.current=-1,v.current={candidate:"none",frames:0,locked:"none"},N.current=!1,I.current.openTarget=0,I.current.openSmooth=0,I.current.prevOpen=0,I.current.burst=0,I.current.offsetTarget.set(0,0,0),I.current.offsetSmooth.set(0,0,0),I.current.twistTarget=0,I.current.twistSmooth=0,F(null),ee(0),ze("Idle"),Z("None"),H(!1)},Ge=async()=>{const Ie=t.current;Ie&&(document.fullscreenElement?await document.exitFullscreen?.():await Ie.requestFullscreen?.())};return Ue.jsxs("div",{ref:t,className:"gps-root",style:{position:"relative",width:"100%",height:"100dvh",minHeight:"100dvh",overflow:"hidden",background:"radial-gradient(circle at 50% 50%, rgba(124,58,237,0.10), transparent 40%), radial-gradient(circle at 28% 18%, rgba(255,255,255,0.07), transparent 22%), #020617",color:"white",fontFamily:'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'},children:[Ue.jsx("style",{children:eb}),Ue.jsx("div",{ref:e,style:{position:"absolute",inset:0}}),Ue.jsx("button",{type:"button",onClick:()=>Ne(Ie=>!Ie),className:"gps-ghost-btn","aria-label":Pe?"Hide control panel":"Show control panel",style:{position:"absolute",top:"max(16px, env(safe-area-inset-top))",right:16,zIndex:24,minHeight:46,borderRadius:18,border:"1px solid rgba(255,255,255,0.14)",background:Pe?"rgba(15,23,42,0.78)":"rgba(124,58,237,0.88)",color:"white",padding:"12px 14px",fontSize:13,fontWeight:700,cursor:"pointer",boxShadow:Pe?"0 10px 30px rgba(0,0,0,0.28)":"0 12px 34px rgba(124,58,237,0.34)",backdropFilter:"blur(14px)"},children:Pe?"Hide Controls":"Show Controls"}),Pe&&Ue.jsxs("div",{className:"gps-panel",style:{position:"absolute",left:16,top:16,zIndex:20,width:326,borderRadius:22,padding:12,...x2},children:[Ue.jsxs("div",{className:"gps-header",style:{display:"flex",justifyContent:"space-between",gap:12,alignItems:"flex-start",flexWrap:"wrap"},children:[Ue.jsxs("div",{style:{flex:1,minWidth:0},children:[Ue.jsx("div",{style:{fontSize:10,letterSpacing:"0.24em",textTransform:"uppercase",color:"rgba(255,255,255,0.45)"},children:"Gesture Particle Studio"}),Ue.jsx("div",{style:{marginTop:4,fontSize:21,fontWeight:750,letterSpacing:"0.01em"},children:"HandReact"}),Ue.jsx("div",{style:{marginTop:4,fontSize:12,lineHeight:1.4,color:"rgba(255,255,255,0.66)"},children:"Gesture-controlled particles with peace, heart, rose, Saturn, and live motion tracking."})]}),Ue.jsxs("div",{className:"gps-top-actions",style:{display:"grid",gap:8,width:136,flexShrink:0},children:[Ue.jsx("button",{onClick:Ge,className:"gps-fullscreen-btn gps-ghost-btn",style:{borderRadius:16,border:"1px solid rgba(255,255,255,0.14)",background:"rgba(255,255,255,0.08)",color:"white",padding:"9px 10px",fontSize:11,fontWeight:700,cursor:"pointer"},children:fe?"Exit Fullscreen":"Fullscreen"}),ce?Ue.jsx("button",{onClick:at,className:"gps-ghost-btn",style:{width:"100%",minHeight:50,borderRadius:18,padding:"12px 12px",border:"1px solid rgba(255,255,255,0.14)",background:"rgba(255,255,255,0.08)",color:"white",fontWeight:700,cursor:"pointer"},children:"Stop Camera"}):Ue.jsx("button",{onClick:ht,className:"gps-camera-btn","aria-label":"Enable camera control",style:{width:"100%",borderRadius:18,padding:"12px 12px",border:"1px solid rgba(255,255,255,0.2)",background:"linear-gradient(135deg, #8b5cf6 0%, #7c3aed 38%, #2563eb 100%)",color:"white",fontWeight:800,cursor:"pointer"},children:ue?"Starting camera...":"Enable Camera"}),Ue.jsx("div",{style:{width:136,marginLeft:"auto",marginTop:4,textAlign:"center",fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.78)",lineHeight:1.3},children:"Made By Shan Handsome"})]})]}),Ue.jsx("div",{className:"gps-pattern-grid",style:{marginTop:12,display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6},children:Qr.map(Ie=>{const Re=D===Ie.id;return Ue.jsx("button",{className:"gps-pattern-btn",onClick:()=>b(Ie.id),style:{borderRadius:14,padding:"8px 8px",minHeight:38,cursor:"pointer",fontSize:12,border:Re?"1px solid white":"1px solid rgba(255,255,255,0.1)",background:Re?"white":"rgba(255,255,255,0.05)",color:Re?"#020617":"rgba(255,255,255,0.82)",fontWeight:600},children:Ie.label},Ie.id)})}),Ue.jsxs("div",{style:{marginTop:12,display:"grid",gap:10},children:[Ue.jsxs("div",{children:[Ue.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"rgba(255,255,255,0.75)",marginBottom:8},children:[Ue.jsx("span",{children:"Particle tint"}),Ue.jsx("span",{style:{fontFamily:"monospace",color:"rgba(255,255,255,0.5)"},children:le})]}),Ue.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center",borderRadius:18,padding:10,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)"},children:[Ue.jsx("input",{type:"color",value:le,"aria-label":"Particle color",onChange:Ie=>de(Ie.target.value),style:{width:46,height:34,border:0,background:"transparent",cursor:"pointer",flexShrink:0}}),Ue.jsx("div",{style:{fontSize:12,color:"rgba(255,255,255,0.62)",lineHeight:1.35},children:"Adjust particle color."})]})]}),Ue.jsxs("div",{children:[Ue.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"rgba(255,255,255,0.75)",marginBottom:8},children:[Ue.jsx("span",{children:"Particle count"}),Ue.jsx("span",{children:k.toLocaleString()})]}),Ue.jsx("input",{type:"range",min:"6000",max:"32000",step:"1000",value:k,onChange:Ie=>j(Number(Ie.target.value)),style:{width:"100%"}})]}),Ue.jsxs("div",{children:[Ue.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"rgba(255,255,255,0.75)",marginBottom:8},children:[Ue.jsx("span",{children:"Particle size"}),Ue.jsx("span",{children:C.toFixed(3)})]}),Ue.jsx("input",{type:"range",min:"0.04",max:"0.16",step:"0.005",value:C,onChange:Ie=>R(Number(Ie.target.value)),style:{width:"100%"}})]}),Ue.jsxs("div",{children:[Ue.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,color:"rgba(255,255,255,0.75)",marginBottom:8},children:[Ue.jsx("span",{children:"Dispersion strength"}),Ue.jsx("span",{children:V.toFixed(2)})]}),Ue.jsx("input",{type:"range",min:"2",max:"14",step:"0.1",value:V,onChange:Ie=>Q(Number(Ie.target.value)),style:{width:"100%"}})]})]}),Ue.jsx("div",{style:{marginTop:10,borderRadius:18,border:"1px solid rgba(255,255,255,0.1)",background:te?"rgba(124,58,237,0.16)":"rgba(255,255,255,0.05)",padding:12},children:Ue.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10},children:[Ue.jsxs("div",{children:[Ue.jsx("div",{style:{fontSize:13,fontWeight:700,color:"white"},children:"Cycle Designs"}),Ue.jsx("div",{style:{marginTop:4,fontSize:11,lineHeight:1.4,color:"rgba(255,255,255,0.68)"},children:"Close then open your hand to switch to the next design automatically."})]}),Ue.jsx("button",{type:"button",onClick:()=>he(Ie=>!Ie),className:"gps-ghost-btn",style:{minWidth:74,minHeight:40,borderRadius:999,border:"1px solid rgba(255,255,255,0.14)",background:te?"linear-gradient(135deg, #8b5cf6 0%, #2563eb 100%)":"rgba(255,255,255,0.08)",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",padding:"0 12px"},children:te?"On":"Off"})]})}),Ue.jsxs("div",{style:{marginTop:12,borderRadius:18,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)",padding:12},children:[Ue.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8},children:[Ue.jsx("span",{style:{color:"rgba(255,255,255,0.66)"},children:"Gesture openness"}),Ue.jsx("span",{style:{fontWeight:600},children:Be})]}),Ue.jsx("div",{style:{height:8,borderRadius:999,overflow:"hidden",background:"rgba(255,255,255,0.1)"},children:Ue.jsx("div",{style:{width:`${Math.round(U*100)}%`,height:"100%",borderRadius:999,background:"linear-gradient(90deg, #a78bfa, #ffffff)",transition:"width 100ms linear"}})}),Ue.jsxs("div",{className:"gps-status-grid",style:{marginTop:8,display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,fontSize:11,color:"rgba(255,255,255,0.62)"},children:[Ue.jsxs("div",{children:[Ue.jsx("div",{style:{color:"rgba(255,255,255,0.42)",marginBottom:4},children:"Detected gesture"}),Ue.jsx("div",{style:{color:"white",fontWeight:600},children:Ve})]}),Ue.jsxs("div",{children:[Ue.jsx("div",{style:{color:"rgba(255,255,255,0.42)",marginBottom:4},children:"Rendered shape"}),Ue.jsx("div",{style:{color:"white",fontWeight:600},children:B?`${Qr.find(Ie=>Ie.id===B)?.label||B} (Auto)`:Qr.find(Ie=>Ie.id===It)?.label})]})]})]}),Ue.jsx("div",{style:{marginTop:10},children:Ue.jsx("div",{className:"gps-camera-tip",children:"Tap to allow camera access. Works best on phones, tablets, laptops, and desktops with a front camera and modern browser."})})]}),Ue.jsxs("div",{className:"gps-video-panel",style:{position:"absolute",right:16,bottom:16,zIndex:20,width:280,borderRadius:28,padding:10,...x2},children:[Ue.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"2px 6px 10px",fontSize:11,letterSpacing:"0.24em",textTransform:"uppercase",color:"rgba(255,255,255,0.45)"},children:[Ue.jsx("span",{children:"Hand input"}),Ue.jsx("span",{children:ce?Ue.jsxs(Ue.Fragment,{children:[Ue.jsx("span",{className:"gps-live-dot"}),"Live"]}):"Off"})]}),Ue.jsx("video",{ref:n,muted:!0,playsInline:!0,autoPlay:!0,style:{width:"100%",aspectRatio:"16 / 9",objectFit:"cover",background:"black",borderRadius:22,transform:"scaleX(-1)"}})]})]})}WS.createRoot(document.getElementById("root")).render(Ue.jsx(OS.StrictMode,{children:Ue.jsx(tb,{})}));
