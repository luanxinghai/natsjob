import{A as e,C as t,E as n,O as r,S as i,T as a,b as o,d as s,h as c,k as l,l as u,n as d,o as f,t as p,u as m,v as h,w as g,x as _}from"./use-rtl-C95Jphda.js";import{t as v}from"./call-fCmD0dxi.js";import{a as y,i as b,r as x,t as S}from"./Close-DK8-hHbu.js";import{$r as C,Ar as w,Bi as T,Br as E,Gr as D,Lr as O,Nr as k,Rr as A,Ur as j,Xr as ee,Yr as M,di as te,fi as ne,jr as N,kr as P,mr as F,ni as I,qr as re,wr as ie,yi as L}from"./main-fpgGeKEm.js";function ae(e){return Object.keys(e)}function oe(e){return e.composedPath()[0]||null}var se={railInsetHorizontalBottom:`auto 2px 4px 2px`,railInsetHorizontalTop:`4px 2px auto 2px`,railInsetVerticalRight:`2px 4px 2px auto`,railInsetVerticalLeft:`2px auto 2px 4px`,railColor:`transparent`};function ce(e){let{scrollbarColor:t,scrollbarColorHover:n,scrollbarHeight:r,scrollbarWidth:i,scrollbarBorderRadius:a}=e;return{...se,height:r,width:i,borderRadius:a,color:t,colorHover:n}}var le={name:`Scrollbar`,common:s,self:ce};function R(e){return e.composedPath()[0]}var ue={mousemoveoutside:new WeakMap,clickoutside:new WeakMap};function de(e,t,n){if(e===`mousemoveoutside`){let e=e=>{t.contains(R(e))||n(e)};return{mousemove:e,touchstart:e}}if(e===`clickoutside`){let e=!1,r=n=>{e=!t.contains(R(n))},i=r=>{e&&(t.contains(R(r))||n(r))};return{mousedown:r,mouseup:i,touchstart:r,touchend:i}}return console.error(`[evtd/create-trap-handler]: name \`${e}\` is invalid. This could be a bug of evtd.`),{}}function fe(e,t,n){let r=ue[e],i=r.get(t);i===void 0&&r.set(t,i=new WeakMap);let a=i.get(n);return a===void 0&&i.set(n,a=de(e,t,n)),a}function pe(e,t,n,r){if(e===`mousemoveoutside`||e===`clickoutside`){let i=fe(e,t,n);return Object.keys(i).forEach(e=>{z(e,document,i[e],r)}),!0}return!1}function me(e,t,n,r){if(e===`mousemoveoutside`||e===`clickoutside`){let i=fe(e,t,n);return Object.keys(i).forEach(e=>{B(e,document,i[e],r)}),!0}return!1}function he(){if(typeof window>`u`)return{on:()=>{},off:()=>{}};let e=new WeakMap,t=new WeakMap;function n(){e.set(this,!0)}function r(){e.set(this,!0),t.set(this,!0)}function i(e,t,n){let r=e[t];return e[t]=function(){return n.apply(e,arguments),r.apply(e,arguments)},e}function a(e,t){e[t]=Event.prototype[t]}let o=new WeakMap,s=Object.getOwnPropertyDescriptor(Event.prototype,`currentTarget`);function c(){return o.get(this)??null}function l(e,t){s!==void 0&&Object.defineProperty(e,"currentTarget",{configurable:!0,enumerable:!0,get:t??s.get})}let u={bubble:{},capture:{}},d={};function f(){let s=function(s){let{type:d,eventPhase:f,bubbles:p}=s,m=R(s);if(f===2)return;let h=f===1?`capture`:`bubble`,g=m,_=[];for(;g===null&&(g=window),_.push(g),g!==window;)g=g.parentNode||null;let v=u.capture[d],y=u.bubble[d];if(i(s,`stopPropagation`,n),i(s,`stopImmediatePropagation`,r),l(s,c),h===`capture`){if(v===void 0)return;for(let n=_.length-1;n>=0&&!e.has(s);--n){let e=_[n],r=v.get(e);if(r!==void 0){o.set(s,e);for(let e of r){if(t.has(s))break;e(s)}}if(n===0&&!p&&y!==void 0){let n=y.get(e);if(n!==void 0)for(let e of n){if(t.has(s))break;e(s)}}}}else if(h===`bubble`){if(y===void 0)return;for(let n=0;n<_.length&&!e.has(s);++n){let e=_[n],r=y.get(e);if(r!==void 0){o.set(s,e);for(let e of r){if(t.has(s))break;e(s)}}}}a(s,`stopPropagation`),a(s,`stopImmediatePropagation`),l(s)};return s.displayName=`evtdUnifiedHandler`,s}function p(){let e=function(e){let{type:t,eventPhase:n}=e;if(n!==2)return;let r=d[t];r!==void 0&&r.forEach(t=>t(e))};return e.displayName=`evtdUnifiedWindowEventHandler`,e}let m=f(),h=p();function g(e,t){let n=u[e];return n[t]===void 0&&(n[t]=new Map,window.addEventListener(t,m,e===`capture`)),n[t]}function _(e){return d[e]===void 0&&(d[e]=new Set,window.addEventListener(e,h)),d[e]}function v(e,t){let n=e.get(t);return n===void 0&&e.set(t,n=new Set),n}function y(e,t,n,r){let i=u[t][n];if(i!==void 0){let t=i.get(e);if(t!==void 0&&t.has(r))return!0}return!1}function b(e,t){let n=d[e];return!!(n!==void 0&&n.has(t))}function x(e,t,n,r){let i;if(i=typeof r==`object`&&r.once===!0?a=>{S(e,t,i,r),n(a)}:n,pe(e,t,i,r))return;let a=v(g(r===!0||typeof r==`object`&&r.capture===!0?`capture`:`bubble`,e),t);if(a.has(i)||a.add(i),t===window){let t=_(e);t.has(i)||t.add(i)}}function S(e,t,n,r){if(me(e,t,n,r))return;let i=r===!0||typeof r==`object`&&r.capture===!0,a=i?`capture`:`bubble`,o=g(a,e),s=v(o,t);if(t===window&&!y(t,i?`bubble`:`capture`,e,n)&&b(e,n)){let t=d[e];t.delete(n),t.size===0&&(window.removeEventListener(e,h),d[e]=void 0)}s.has(n)&&s.delete(n),s.size===0&&o.delete(t),o.size===0&&(window.removeEventListener(e,m,a===`capture`),u[a][e]=void 0)}return{on:x,off:S}}var{on:z,off:B}=he(),V=(typeof window>`u`?!1:/iPad|iPhone|iPod/.test(navigator.platform)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1)&&!window.MSStream;function ge(){return V}function _e(e){let t={isDeactivated:!1},n=!1;return D(()=>{t.isDeactivated=!1,n?e():n=!0}),M(()=>{t.isDeactivated=!0,n||=!0}),t}function ve(e){let{left:t,right:n,top:r,bottom:i}=b(e);return`${r} ${t} ${i} ${n}`}var ye=O({render(){return this.$slots.default?.()}}),{cubicBezierEaseInOut:H}=o;function be({name:e=`fade-in`,enterDuration:n=`0.2s`,leaveDuration:r=`0.2s`,enterCubicBezier:i=H,leaveCubicBezier:a=H}={}){return[t(`&.${e}-transition-enter-active`,{transition:`all ${n} ${i}!important`}),t(`&.${e}-transition-leave-active`,{transition:`all ${r} ${a}!important`}),t(`&.${e}-transition-enter-from, &.${e}-transition-leave-to`,{opacity:0}),t(`&.${e}-transition-leave-from, &.${e}-transition-enter-to`,{opacity:1})]}var xe=g(`scrollbar`,`
 overflow: hidden;
 position: relative;
 z-index: auto;
 height: 100%;
 width: 100%;
`,[t(`>`,[g(`scrollbar-container`,`
 width: 100%;
 overflow: scroll;
 height: 100%;
 min-height: inherit;
 max-height: inherit;
 scrollbar-width: none;
 `,[t(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `),t(`>`,[g(`scrollbar-content`,`
 box-sizing: border-box;
 min-width: 100%;
 `)])])]),t(`>, +`,[g(`scrollbar-rail`,`
 position: absolute;
 pointer-events: none;
 user-select: none;
 background: var(--n-scrollbar-rail-color);
 -webkit-user-select: none;
 `,[n(`horizontal`,`
 height: var(--n-scrollbar-height);
 `,[t(`>`,[a(`scrollbar`,`
 height: var(--n-scrollbar-height);
 border-radius: var(--n-scrollbar-border-radius);
 right: 0;
 `)])]),n(`horizontal--top`,`
 top: var(--n-scrollbar-rail-top-horizontal-top); 
 right: var(--n-scrollbar-rail-right-horizontal-top); 
 bottom: var(--n-scrollbar-rail-bottom-horizontal-top); 
 left: var(--n-scrollbar-rail-left-horizontal-top); 
 `),n(`horizontal--bottom`,`
 top: var(--n-scrollbar-rail-top-horizontal-bottom); 
 right: var(--n-scrollbar-rail-right-horizontal-bottom); 
 bottom: var(--n-scrollbar-rail-bottom-horizontal-bottom); 
 left: var(--n-scrollbar-rail-left-horizontal-bottom); 
 `),n(`vertical`,`
 width: var(--n-scrollbar-width);
 `,[t(`>`,[a(`scrollbar`,`
 width: var(--n-scrollbar-width);
 border-radius: var(--n-scrollbar-border-radius);
 bottom: 0;
 `)])]),n(`vertical--left`,`
 top: var(--n-scrollbar-rail-top-vertical-left); 
 right: var(--n-scrollbar-rail-right-vertical-left); 
 bottom: var(--n-scrollbar-rail-bottom-vertical-left); 
 left: var(--n-scrollbar-rail-left-vertical-left); 
 `),n(`vertical--right`,`
 top: var(--n-scrollbar-rail-top-vertical-right); 
 right: var(--n-scrollbar-rail-right-vertical-right); 
 bottom: var(--n-scrollbar-rail-bottom-vertical-right); 
 left: var(--n-scrollbar-rail-left-vertical-right); 
 `),n(`disabled`,[t(`>`,[a(`scrollbar`,`pointer-events: none;`)])]),t(`>`,[a(`scrollbar`,`
 z-index: 1;
 position: absolute;
 cursor: pointer;
 pointer-events: all;
 background-color: var(--n-scrollbar-color);
 transition: background-color .2s var(--n-scrollbar-bezier);
 `,[be(),t(`&:hover`,`background-color: var(--n-scrollbar-color-hover);`)])])])])]);function Se(e,t){console.error(`[vueuc/${e}]: ${t}`)}var U=[],Ce=function(){return U.some(function(e){return e.activeTargets.length>0})},W=function(){return U.some(function(e){return e.skippedTargets.length>0})},we=`ResizeObserver loop completed with undelivered notifications.`,Te=function(){var e;typeof ErrorEvent==`function`?e=new ErrorEvent(`error`,{message:we}):(e=document.createEvent(`Event`),e.initEvent(`error`,!1,!1),e.message=we),window.dispatchEvent(e)},G;(function(e){e.BORDER_BOX=`border-box`,e.CONTENT_BOX=`content-box`,e.DEVICE_PIXEL_CONTENT_BOX=`device-pixel-content-box`})(G||={});var K=function(e){return Object.freeze(e)},Ee=function(){function e(e,t){this.inlineSize=e,this.blockSize=t,K(this)}return e}(),De=function(){function e(e,t,n,r){return this.x=e,this.y=t,this.width=n,this.height=r,this.top=this.y,this.left=this.x,this.bottom=this.top+this.height,this.right=this.left+this.width,K(this)}return e.prototype.toJSON=function(){var e=this;return{x:e.x,y:e.y,top:e.top,right:e.right,bottom:e.bottom,left:e.left,width:e.width,height:e.height}},e.fromRect=function(t){return new e(t.x,t.y,t.width,t.height)},e}(),q=function(e){return e instanceof SVGElement&&`getBBox`in e},Oe=function(e){if(q(e)){var t=e.getBBox(),n=t.width,r=t.height;return!n&&!r}var i=e,a=i.offsetWidth,o=i.offsetHeight;return!(a||o||e.getClientRects().length)},ke=function(e){if(e instanceof Element)return!0;var t=e?.ownerDocument?.defaultView;return!!(t&&e instanceof t.Element)},Ae=function(e){switch(e.tagName){case`INPUT`:if(e.type!==`image`)break;case`VIDEO`:case`AUDIO`:case`EMBED`:case`OBJECT`:case`CANVAS`:case`IFRAME`:case`IMG`:return!0}return!1},J=typeof window<`u`?window:{},Y=new WeakMap,je=/auto|scroll/,Me=/^tb|vertical/,Ne=/msie|trident/i.test(J.navigator&&J.navigator.userAgent),X=function(e){return parseFloat(e||`0`)},Z=function(e,t,n){return e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=!1),new Ee((n?t:e)||0,(n?e:t)||0)},Q=K({devicePixelContentBoxSize:Z(),borderBoxSize:Z(),contentBoxSize:Z(),contentRect:new De(0,0,0,0)}),$=function(e,t){if(t===void 0&&(t=!1),Y.has(e)&&!t)return Y.get(e);if(Oe(e))return Y.set(e,Q),Q;var n=getComputedStyle(e),r=q(e)&&e.ownerSVGElement&&e.getBBox(),i=!Ne&&n.boxSizing===`border-box`,a=Me.test(n.writingMode||``),o=!r&&je.test(n.overflowY||``),s=!r&&je.test(n.overflowX||``),c=r?0:X(n.paddingTop),l=r?0:X(n.paddingRight),u=r?0:X(n.paddingBottom),d=r?0:X(n.paddingLeft),f=r?0:X(n.borderTopWidth),p=r?0:X(n.borderRightWidth),m=r?0:X(n.borderBottomWidth),h=r?0:X(n.borderLeftWidth),g=d+l,_=c+u,v=h+p,y=f+m,b=s?e.offsetHeight-y-e.clientHeight:0,x=o?e.offsetWidth-v-e.clientWidth:0,S=i?g+v:0,C=i?_+y:0,w=r?r.width:X(n.width)-S-x,T=r?r.height:X(n.height)-C-b,E=w+g+x+v,D=T+_+b+y,O=K({devicePixelContentBoxSize:Z(Math.round(w*devicePixelRatio),Math.round(T*devicePixelRatio),a),borderBoxSize:Z(E,D,a),contentBoxSize:Z(w,T,a),contentRect:new De(d,c,w,T)});return Y.set(e,O),O},Pe=function(e,t,n){var r=$(e,n),i=r.borderBoxSize,a=r.contentBoxSize,o=r.devicePixelContentBoxSize;switch(t){case G.DEVICE_PIXEL_CONTENT_BOX:return o;case G.BORDER_BOX:return i;default:return a}},Fe=function(){function e(e){var t=$(e);this.target=e,this.contentRect=t.contentRect,this.borderBoxSize=K([t.borderBoxSize]),this.contentBoxSize=K([t.contentBoxSize]),this.devicePixelContentBoxSize=K([t.devicePixelContentBoxSize])}return e}(),Ie=function(e){if(Oe(e))return 1/0;for(var t=0,n=e.parentNode;n;)t+=1,n=n.parentNode;return t},Le=function(){var e=1/0,t=[];U.forEach(function(n){if(n.activeTargets.length!==0){var r=[];n.activeTargets.forEach(function(t){var n=new Fe(t.target),i=Ie(t.target);r.push(n),t.lastReportedSize=Pe(t.target,t.observedBox),i<e&&(e=i)}),t.push(function(){n.callback.call(n.observer,r,n.observer)}),n.activeTargets.splice(0,n.activeTargets.length)}});for(var n=0,r=t;n<r.length;n++)(0,r[n])();return e},Re=function(e){U.forEach(function(t){t.activeTargets.splice(0,t.activeTargets.length),t.skippedTargets.splice(0,t.skippedTargets.length),t.observationTargets.forEach(function(n){n.isActive()&&(Ie(n.target)>e?t.activeTargets.push(n):t.skippedTargets.push(n))})})},ze=function(){var e=0;for(Re(e);Ce();)e=Le(),Re(e);return W()&&Te(),e>0},Be,Ve=[],He=function(){return Ve.splice(0).forEach(function(e){return e()})},Ue=function(e){if(!Be){var t=0,n=document.createTextNode(``);new MutationObserver(function(){return He()}).observe(n,{characterData:!0}),Be=function(){n.textContent=`${t?t--:t++}`}}Ve.push(e),Be()},We=function(e){Ue(function(){requestAnimationFrame(e)})},Ge=0,Ke=function(){return!!Ge},qe=250,Je={attributes:!0,characterData:!0,childList:!0,subtree:!0},Ye=[`resize`,`load`,`transitionend`,`animationend`,`animationstart`,`animationiteration`,`keyup`,`keydown`,`mouseup`,`mousedown`,`mouseover`,`mouseout`,`blur`,`focus`],Xe=function(e){return e===void 0&&(e=0),Date.now()+e},Ze=!1,Qe=new(function(){function e(){var e=this;this.stopped=!0,this.listener=function(){return e.schedule()}}return e.prototype.run=function(e){var t=this;if(e===void 0&&(e=qe),!Ze){Ze=!0;var n=Xe(e);We(function(){var r=!1;try{r=ze()}finally{if(Ze=!1,e=n-Xe(),!Ke())return;r?t.run(1e3):e>0?t.run(e):t.start()}})}},e.prototype.schedule=function(){this.stop(),this.run()},e.prototype.observe=function(){var e=this,t=function(){return e.observer&&e.observer.observe(document.body,Je)};document.body?t():J.addEventListener(`DOMContentLoaded`,t)},e.prototype.start=function(){var e=this;this.stopped&&(this.stopped=!1,this.observer=new MutationObserver(this.listener),this.observe(),Ye.forEach(function(t){return J.addEventListener(t,e.listener,!0)}))},e.prototype.stop=function(){var e=this;this.stopped||=(this.observer&&this.observer.disconnect(),Ye.forEach(function(t){return J.removeEventListener(t,e.listener,!0)}),!0)},e}()),$e=function(e){!Ge&&e>0&&Qe.start(),Ge+=e,!Ge&&Qe.stop()},et=function(e){return!q(e)&&!Ae(e)&&getComputedStyle(e).display===`inline`},tt=function(){function e(e,t){this.target=e,this.observedBox=t||G.CONTENT_BOX,this.lastReportedSize={inlineSize:0,blockSize:0}}return e.prototype.isActive=function(){var e=Pe(this.target,this.observedBox,!0);return et(this.target)&&(this.lastReportedSize=e),this.lastReportedSize.inlineSize!==e.inlineSize||this.lastReportedSize.blockSize!==e.blockSize},e}(),nt=function(){function e(e,t){this.activeTargets=[],this.skippedTargets=[],this.observationTargets=[],this.observer=e,this.callback=t}return e}(),rt=new WeakMap,it=function(e,t){for(var n=0;n<e.length;n+=1)if(e[n].target===t)return n;return-1},at=function(){function e(){}return e.connect=function(e,t){var n=new nt(e,t);rt.set(e,n)},e.observe=function(e,t,n){var r=rt.get(e),i=r.observationTargets.length===0;it(r.observationTargets,t)<0&&(i&&U.push(r),r.observationTargets.push(new tt(t,n&&n.box)),$e(1),Qe.schedule())},e.unobserve=function(e,t){var n=rt.get(e),r=it(n.observationTargets,t),i=n.observationTargets.length===1;r>=0&&(i&&U.splice(U.indexOf(n),1),n.observationTargets.splice(r,1),$e(-1))},e.disconnect=function(e){var t=this,n=rt.get(e);n.observationTargets.slice().forEach(function(n){return t.unobserve(e,n.target)}),n.activeTargets.splice(0,n.activeTargets.length)},e}(),ot=function(){function e(e){if(arguments.length===0)throw TypeError(`Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.`);if(typeof e!=`function`)throw TypeError(`Failed to construct 'ResizeObserver': The callback provided as parameter 1 is not a function.`);at.connect(this,e)}return e.prototype.observe=function(e,t){if(arguments.length===0)throw TypeError(`Failed to execute 'observe' on 'ResizeObserver': 1 argument required, but only 0 present.`);if(!ke(e))throw TypeError(`Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element`);at.observe(this,e,t)},e.prototype.unobserve=function(e){if(arguments.length===0)throw TypeError(`Failed to execute 'unobserve' on 'ResizeObserver': 1 argument required, but only 0 present.`);if(!ke(e))throw TypeError(`Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'Element`);at.unobserve(this,e)},e.prototype.disconnect=function(){at.disconnect(this)},e.toString=function(){return`function ResizeObserver () { [polyfill code] }`},e}(),st=new class{constructor(){this.handleResize=this.handleResize.bind(this),this.observer=new(typeof window<`u`&&window.ResizeObserver||ot)(this.handleResize),this.elHandlersMap=new Map}handleResize(e){for(let t of e){let e=this.elHandlersMap.get(t.target);e!==void 0&&e(t)}}registerHandler(e,t){this.elHandlersMap.set(e,t),this.observer.observe(e)}unregisterHandler(e){this.elHandlersMap.has(e)&&(this.elHandlersMap.delete(e),this.observer.unobserve(e))}},ct=O({name:`ResizeObserver`,props:{onResize:Function},setup(e){let t=!1,n=A().proxy;function r(t){let{onResize:n}=e;n!==void 0&&n(t)}ee(()=>{let e=n.$el;e===void 0?Se(`resize-observer`,`$el does not exist.`):e.nextElementSibling!==e.nextSibling&&e.nodeType===3&&e.nodeValue!==``?Se(`resize-observer`,`$el can not be observed (it may be a text node).`):e.nextElementSibling!==null&&(st.registerHandler(e.nextElementSibling,r),t=!0)}),re(()=>{t&&st.unregisterHandler(n.$el.nextElementSibling)})},render(){return I(this.$slots,`default`)}}),lt=[`onMousedown`],ut=[`onScroll`,`onWheel`],dt=[`onMousedown`],ft={...u.props,duration:{type:Number,default:0},scrollable:{type:Boolean,default:!0},xScrollable:Boolean,trigger:{type:String,default:`hover`},useUnifiedContainer:Boolean,triggerDisplayManually:Boolean,container:Function,content:Function,containerClass:String,containerStyle:[String,Object],contentClass:[String,Array],contentStyle:[String,Object],horizontalRailStyle:[String,Object],verticalRailStyle:[String,Object],onScroll:Function,onWheel:Function,onResize:Function,internalOnUpdateScrollLeft:Function,internalHoistYRail:Boolean,internalExposeWidthCssVar:Boolean,yPlacement:{type:String,default:`right`},xPlacement:{type:String,default:`bottom`}},pt=O({name:`Scrollbar`,props:ft,inheritAttrs:!1,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n,mergedRtlRef:r}=_(e),i=p(`Scrollbar`,r,t),a=L(null),o=L(null),s=L(null),c=L(null),l=L(null),d=L(null),f=L(null),h=L(null),g=L(null),v=L(null),y=L(null),S=L(0),C=L(0),w=L(!1),T=L(!1),E=!1,D=!1,O,k,A=0,j=0,M=0,ne=0,N=ge(),F=u(`Scrollbar`,`-scrollbar`,xe,le,e,t),I=P(()=>{let{value:e}=h,{value:t}=d,{value:n}=v;return e===null||t===null||n===null?0:Math.min(e,n*e/t+x(F.value.self.width)*1.5)}),ie=P(()=>`${I.value}px`),ae=P(()=>{let{value:e}=g,{value:t}=f,{value:n}=y;return e===null||t===null||n===null?0:n*e/t+x(F.value.self.height)*1.5}),se=P(()=>`${ae.value}px`),ce=P(()=>{let{value:e}=h,{value:t}=S,{value:n}=d,{value:r}=v;if(e===null||n===null||r===null)return 0;{let i=n-e;return i?t/i*(r-I.value):0}}),R=P(()=>`${ce.value}px`),ue=P(()=>{let{value:e}=g,{value:t}=C,{value:n}=f,{value:r}=y;if(e===null||n===null||r===null)return 0;{let i=n-e;return i?t/i*(r-ae.value):0}}),de=P(()=>`${ue.value}px`),fe=P(()=>{let{value:e}=h,{value:t}=d;return e!==null&&t!==null&&t>e}),pe=P(()=>{let{value:e}=g,{value:t}=f;return e!==null&&t!==null&&t>e}),me=P(()=>{let{trigger:t}=e;return t===`none`||w.value}),he=P(()=>{let{trigger:t}=e;return t===`none`||T.value}),V=P(()=>{let{container:t}=e;return t?t():o.value}),ye=P(()=>{let{content:t}=e;return t?t():s.value}),H=(t,n)=>{if(!e.scrollable)return;if(typeof t==`number`){W(t,n??0,0,!1,`auto`);return}let{left:r,top:i,index:a,elSize:o,position:s,behavior:c,el:l,debounce:u=!0}=t;(r!==void 0||i!==void 0)&&W(r??0,i??0,0,!1,c),l===void 0?a!==void 0&&o!==void 0?W(0,a*o,o,u,c):s===`bottom`?W(0,2**53-1,0,!1,c):s===`top`&&W(0,0,0,!1,c):W(0,l.offsetTop,l.offsetHeight,u,c)},be=_e(()=>{e.container||H({top:S.value,left:C.value})}),Se=()=>{be.isDeactivated||Y()},U=t=>{if(be.isDeactivated)return;let{onResize:n}=e;n&&n(t),Y()},Ce=(t,n)=>{if(!e.scrollable)return;let{value:r}=V;r&&(typeof t==`object`?r.scrollBy(t):r.scrollBy(t,n||0))};function W(e,t,n,r,i){let{value:a}=V;if(a){if(r){let{scrollTop:r,offsetHeight:o}=a;if(t>r){t+n<=r+o||a.scrollTo({left:e,top:t+n-o,behavior:i});return}}a.scrollTo({left:e,top:t,behavior:i})}}function we(){De(),q(),Y()}function Te(){G()}function G(){K(),Ee()}function K(){k!==void 0&&window.clearTimeout(k),k=window.setTimeout(()=>{T.value=!1},e.duration)}function Ee(){O!==void 0&&window.clearTimeout(O),O=window.setTimeout(()=>{w.value=!1},e.duration)}function De(){O!==void 0&&window.clearTimeout(O),w.value=!0}function q(){k!==void 0&&window.clearTimeout(k),T.value=!0}function Oe(t){let{onScroll:n}=e;n&&n(t),ke()}function ke(){let{value:e}=V;e&&(S.value=e.scrollTop,C.value=e.scrollLeft*(i?.value?-1:1))}function Ae(){let{value:e}=ye;e&&(d.value=e.offsetHeight,f.value=e.offsetWidth);let{value:t}=V;t&&(h.value=t.offsetHeight,g.value=t.offsetWidth);let{value:n}=l,{value:r}=c;n&&(y.value=n.offsetWidth),r&&(v.value=r.offsetHeight)}function J(){let{value:e}=V;e&&(S.value=e.scrollTop,C.value=e.scrollLeft*(i?.value?-1:1),h.value=e.offsetHeight,g.value=e.offsetWidth,d.value=e.scrollHeight,f.value=e.scrollWidth);let{value:t}=l,{value:n}=c;t&&(y.value=t.offsetWidth),n&&(v.value=n.offsetHeight)}function Y(){e.scrollable&&(e.useUnifiedContainer?J():(Ae(),ke()))}function je(e){return!a.value?.contains(oe(e))}function Me(e){e.preventDefault(),e.stopPropagation(),D=!0,z(`mousemove`,window,Ne,!0),z(`mouseup`,window,X,!0),j=C.value,M=i?.value?window.innerWidth-e.clientX:e.clientX}function Ne(t){if(!D)return;O!==void 0&&window.clearTimeout(O),k!==void 0&&window.clearTimeout(k);let{value:n}=g,{value:r}=f,{value:a}=ae;if(n===null||r===null)return;let o=(i?.value?window.innerWidth-t.clientX-M:t.clientX-M)*(r-n)/(n-a),s=r-n,c=j+o;c=Math.min(s,c),c=Math.max(c,0);let{value:l}=V;if(l){l.scrollLeft=c*(i?.value?-1:1);let{internalOnUpdateScrollLeft:t}=e;t&&t(c)}}function X(e){e.preventDefault(),e.stopPropagation(),B(`mousemove`,window,Ne,!0),B(`mouseup`,window,X,!0),D=!1,Y(),je(e)&&G()}function Z(e){e.preventDefault(),e.stopPropagation(),E=!0,z(`mousemove`,window,Q,!0),z(`mouseup`,window,$,!0),A=S.value,ne=e.clientY}function Q(e){if(!E)return;O!==void 0&&window.clearTimeout(O),k!==void 0&&window.clearTimeout(k);let{value:t}=h,{value:n}=d,{value:r}=I;if(t===null||n===null)return;let i=(e.clientY-ne)*(n-t)/(t-r),a=n-t,o=A+i;o=Math.min(a,o),o=Math.max(o,0);let{value:s}=V;s&&(s.scrollTop=o)}function $(e){e.preventDefault(),e.stopPropagation(),B(`mousemove`,window,Q,!0),B(`mouseup`,window,$,!0),E=!1,Y(),je(e)&&G()}te(()=>{let{value:e}=pe,{value:n}=fe,{value:r}=t,{value:i}=l,{value:a}=c;i&&(e?i.classList.remove(`${r}-scrollbar-rail--disabled`):i.classList.add(`${r}-scrollbar-rail--disabled`)),a&&(n?a.classList.remove(`${r}-scrollbar-rail--disabled`):a.classList.add(`${r}-scrollbar-rail--disabled`))}),ee(()=>{e.container||Y()}),re(()=>{O!==void 0&&window.clearTimeout(O),k!==void 0&&window.clearTimeout(k),B(`mousemove`,window,Q,!0),B(`mouseup`,window,$,!0)});let Pe=P(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,colorHover:n,height:r,width:a,borderRadius:o,railInsetHorizontalTop:s,railInsetHorizontalBottom:c,railInsetVerticalRight:l,railInsetVerticalLeft:u,railColor:d}}=F.value,{top:f,right:p,bottom:m,left:h}=b(s),{top:g,right:_,bottom:v,left:y}=b(c),{top:x,right:S,bottom:C,left:w}=b(i?.value?ve(l):l),{top:T,right:E,bottom:D,left:O}=b(i?.value?ve(u):u);return{"--n-scrollbar-bezier":e,"--n-scrollbar-color":t,"--n-scrollbar-color-hover":n,"--n-scrollbar-border-radius":o,"--n-scrollbar-width":a,"--n-scrollbar-height":r,"--n-scrollbar-rail-top-horizontal-top":f,"--n-scrollbar-rail-right-horizontal-top":p,"--n-scrollbar-rail-bottom-horizontal-top":m,"--n-scrollbar-rail-left-horizontal-top":h,"--n-scrollbar-rail-top-horizontal-bottom":g,"--n-scrollbar-rail-right-horizontal-bottom":_,"--n-scrollbar-rail-bottom-horizontal-bottom":v,"--n-scrollbar-rail-left-horizontal-bottom":y,"--n-scrollbar-rail-top-vertical-right":x,"--n-scrollbar-rail-right-vertical-right":S,"--n-scrollbar-rail-bottom-vertical-right":C,"--n-scrollbar-rail-left-vertical-right":w,"--n-scrollbar-rail-top-vertical-left":T,"--n-scrollbar-rail-right-vertical-left":E,"--n-scrollbar-rail-bottom-vertical-left":D,"--n-scrollbar-rail-left-vertical-left":O,"--n-scrollbar-rail-color":d}}),Fe=n?m(`scrollbar`,void 0,Pe,e):void 0;return{scrollTo:H,scrollBy:Ce,sync:Y,syncUnifiedContainer:J,handleMouseEnterWrapper:we,handleMouseLeaveWrapper:Te,mergedClsPrefix:t,rtlEnabled:i,containerScrollTop:S,wrapperRef:a,containerRef:o,contentRef:s,yRailRef:c,xRailRef:l,needYBar:fe,needXBar:pe,yBarSizePx:ie,xBarSizePx:se,yBarTopPx:R,xBarLeftPx:de,isShowXBar:me,isShowYBar:he,isIos:N,handleScroll:Oe,handleContentResize:Se,handleContainerResize:U,handleYScrollMouseDown:Z,handleXScrollMouseDown:Me,containerWidth:g,cssVars:n?void 0:Pe,themeClass:Fe?.themeClass,onRender:Fe?.onRender}},render(){let{$slots:e,mergedClsPrefix:t,triggerDisplayManually:n,rtlEnabled:r,internalHoistYRail:i,yPlacement:a,xPlacement:o,xScrollable:s}=this;if(!this.scrollable)return e.default?.();let l=this.trigger===`none`,u=(e,n)=>(C(),k(`div`,{ref:`yRailRef`,class:c([`${t}-scrollbar-rail`,`${t}-scrollbar-rail--vertical`,`${t}-scrollbar-rail--vertical--${a}`,e]),"data-scrollbar-rail":!0,style:T([n||``,this.verticalRailStyle]),"aria-hidden":!0},[h(()=>E(l?ye:F,l?null:{name:`fade-in-transition`},{default:()=>this.needYBar&&this.isShowYBar&&!this.isIos?(C(),k(`div`,{key:1,class:c(`${t}-scrollbar-rail__scrollbar`),style:T({height:this.yBarSizePx,top:this.yBarTopPx}),onMousedown:this.handleYScrollMouseDown},null,46,lt)):null}))],6)),d=()=>(this.onRender?.(),E(`div`,j(this.$attrs,{role:`none`,ref:`wrapperRef`,class:[`${t}-scrollbar`,this.themeClass,r&&`${t}-scrollbar--rtl`],style:this.cssVars,onMouseenter:n?void 0:this.handleMouseEnterWrapper,onMouseleave:n?void 0:this.handleMouseLeaveWrapper}),[this.container?e.default?.():(C(),k(`div`,{key:2,role:`none`,ref:`containerRef`,class:c([`${t}-scrollbar-container`,this.containerClass]),style:T([this.containerStyle,this.internalExposeWidthCssVar?{"--n-scrollbar-current-width":y(this.containerWidth)}:void 0]),onScroll:this.handleScroll,onWheel:this.onWheel},[(C(),N(ct,{onResize:this.handleContentResize},{default:()=>(C(),k(`div`,{ref:`contentRef`,role:`none`,style:T([{width:this.xScrollable?`fit-content`:null},this.contentStyle]),class:c([`${t}-scrollbar-content`,this.contentClass])},[h(()=>e.default?.())],6))},1032,[`onResize`]))],46,ut)),i?null:u(void 0,void 0),s&&(C(),k(`div`,{ref:`xRailRef`,class:c([`${t}-scrollbar-rail`,`${t}-scrollbar-rail--horizontal`,`${t}-scrollbar-rail--horizontal--${o}`]),style:T(this.horizontalRailStyle),"data-scrollbar-rail":!0,"aria-hidden":!0},[h(()=>E(l?ye:F,l?null:{name:`fade-in-transition`},{default:()=>this.needXBar&&this.isShowXBar&&!this.isIos?(C(),k(`div`,{key:3,class:c(`${t}-scrollbar-rail__scrollbar`),style:T({width:this.xBarSizePx,right:r?this.xBarLeftPx:void 0,left:r?void 0:this.xBarLeftPx}),onMousedown:this.handleXScrollMouseDown},null,46,dt)):null}))],6))])),f=this.container?d():(C(),N(ct,{key:4,onResize:this.handleContainerResize},{default:d},1032,[`onResize`]));return i?(C(),k(ie,{key:5},[h(()=>f),h(()=>u(this.themeClass,this.cssVars))],64)):f}}),mt={paddingSmall:`12px 16px 12px`,paddingMedium:`19px 24px 20px`,paddingLarge:`23px 32px 24px`,paddingHuge:`27px 40px 28px`,titleFontSizeSmall:`16px`,titleFontSizeMedium:`18px`,titleFontSizeLarge:`18px`,titleFontSizeHuge:`18px`,closeIconSize:`18px`,closeSize:`22px`};function ht(e){let{primaryColor:t,borderRadius:n,lineHeight:r,fontSize:i,cardColor:a,textColor2:o,textColor1:s,dividerColor:c,fontWeightStrong:l,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:f,closeColorHover:p,closeColorPressed:m,modalColor:h,boxShadow1:g,popoverColor:_,actionColor:v}=e;return{...mt,lineHeight:r,color:a,colorModal:h,colorPopover:_,colorTarget:t,colorEmbedded:v,colorEmbeddedModal:v,colorEmbeddedPopover:v,textColor:o,titleTextColor:s,borderColor:c,actionColor:v,titleFontWeight:l,closeColorHover:p,closeColorPressed:m,closeBorderRadius:n,closeIconColor:u,closeIconColorHover:d,closeIconColorPressed:f,fontSizeSmall:i,fontSizeMedium:i,fontSizeLarge:i,fontSizeHuge:i,boxShadow:g,borderRadius:n}}var gt={name:`Card`,common:s,self:ht},_t=g(`card-content`,`
 flex: 1;
 min-width: 0;
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
`),vt=t([g(`card`,`
 font-size: var(--n-font-size);
 line-height: var(--n-line-height);
 display: flex;
 flex-direction: column;
 width: 100%;
 box-sizing: border-box;
 position: relative;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 color: var(--n-text-color);
 word-break: break-word;
 transition: 
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[i({background:`var(--n-color-modal)`}),n(`hoverable`,[t(`&:hover`,`box-shadow: var(--n-box-shadow);`)]),n(`content-segmented`,[t(`>`,[g(`card-content`,`
 padding-top: var(--n-padding-bottom);
 `),a(`content-scrollbar`,[t(`>`,[g(`scrollbar-container`,[t(`>`,[g(`card-content`,`
 padding-top: var(--n-padding-bottom);
 `)])])])])])]),n(`content-soft-segmented`,[t(`>`,[g(`card-content`,`
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `),a(`content-scrollbar`,[t(`>`,[g(`scrollbar-container`,[t(`>`,[g(`card-content`,`
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `)])])])])])]),n(`footer-segmented`,[t(`>`,[a(`footer`,`
 padding-top: var(--n-padding-bottom);
 `)])]),n(`footer-soft-segmented`,[t(`>`,[a(`footer`,`
 padding: var(--n-padding-bottom) 0;
 margin: 0 var(--n-padding-left);
 `)])]),t(`>`,[g(`card-header`,`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 font-size: var(--n-title-font-size);
 padding:
 var(--n-padding-top)
 var(--n-padding-left)
 var(--n-padding-bottom)
 var(--n-padding-left);
 `,[a(`main`,`
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 min-width: 0;
 color: var(--n-title-text-color);
 `),a(`extra`,`
 display: flex;
 align-items: center;
 font-size: var(--n-font-size);
 font-weight: 400;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),a(`close`,`
 margin: 0 0 0 8px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),a(`action`,`
 box-sizing: border-box;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 background-clip: padding-box;
 background-color: var(--n-action-color);
 `),_t,g(`card-content`,[t(`&:first-child`,`
 padding-top: var(--n-padding-bottom);
 `)]),a(`content-scrollbar`,`
 display: flex;
 flex-direction: column;
 `,[t(`>`,[g(`scrollbar-container`,[t(`>`,[_t])])]),t(`&:first-child >`,[g(`scrollbar-container`,[t(`>`,[g(`card-content`,`
 padding-top: var(--n-padding-bottom);
 `)])])])]),a(`footer`,`
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
 `,[t(`&:first-child`,`
 padding-top: var(--n-padding-bottom);
 `)]),a(`action`,`
 background-color: var(--n-action-color);
 padding: var(--n-padding-bottom) var(--n-padding-left);
 border-bottom-left-radius: var(--n-border-radius);
 border-bottom-right-radius: var(--n-border-radius);
 `)]),g(`card-cover`,`
 overflow: hidden;
 width: 100%;
 border-radius: var(--n-border-radius) var(--n-border-radius) 0 0;
 `,[t(`img`,`
 display: block;
 width: 100%;
 `)]),n(`bordered`,`
 border: 1px solid var(--n-border-color);
 `,[t(`&:target`,`border-color: var(--n-color-target);`)]),n(`action-segmented`,[t(`>`,[a(`action`,[t(`&:not(:first-child)`,`
 border-top: 1px solid var(--n-border-color);
 `)])])]),n(`content-segmented, content-soft-segmented`,[t(`>`,[g(`card-content`,`
 transition: border-color 0.3s var(--n-bezier);
 `,[t(`&:not(:first-child)`,`
 border-top: 1px solid var(--n-border-color);
 `)]),a(`content-scrollbar`,`
 transition: border-color 0.3s var(--n-bezier);
 `,[t(`&:not(:first-child)`,`
 border-top: 1px solid var(--n-border-color);
 `)])])]),n(`footer-segmented, footer-soft-segmented`,[t(`>`,[a(`footer`,`
 transition: border-color 0.3s var(--n-bezier);
 `,[t(`&:not(:first-child)`,`
 border-top: 1px solid var(--n-border-color);
 `)])])]),n(`embedded`,`
 background-color: var(--n-color-embedded);
 `)]),l(g(`card`,`
 background: var(--n-color-modal);
 `,[n(`embedded`,`
 background-color: var(--n-color-embedded-modal);
 `)])),e(g(`card`,`
 background: var(--n-color-popover);
 `,[n(`embedded`,`
 background-color: var(--n-color-embedded-popover);
 `)]))]),yt={title:[String,Function],contentClass:String,contentStyle:[Object,String],contentScrollable:Boolean,headerClass:String,headerStyle:[Object,String],headerExtraClass:String,headerExtraStyle:[Object,String],footerClass:String,footerStyle:[Object,String],embedded:Boolean,segmented:{type:[Boolean,Object],default:!1},size:String,bordered:{type:Boolean,default:!0},closable:Boolean,hoverable:Boolean,role:String,onClose:[Function,Array],tag:{type:String,default:`div`},cover:Function,content:[String,Function],footer:Function,action:Function,headerExtra:Function,closeFocusable:Boolean};ae(yt);var bt={...u.props,...yt},xt=O({name:`Card`,props:bt,slots:Object,setup(e){let t=()=>{let{onClose:t}=e;t&&v(t)},{inlineThemeDisabled:n,mergedClsPrefixRef:i,mergedRtlRef:a,mergedComponentPropsRef:o}=_(e),s=u(`Card`,`-card`,vt,gt,e,i),c=p(`Card`,a,i),l=P(()=>e.size||o?.value?.Card?.size||`medium`),d=P(()=>{let e=l.value,{self:{color:t,colorModal:n,colorTarget:i,textColor:a,titleTextColor:o,titleFontWeight:c,borderColor:u,actionColor:d,borderRadius:f,lineHeight:p,closeIconColor:m,closeIconColorHover:h,closeIconColorPressed:g,closeColorHover:_,closeColorPressed:v,closeBorderRadius:y,closeIconSize:x,closeSize:S,boxShadow:C,colorPopover:w,colorEmbedded:T,colorEmbeddedModal:E,colorEmbeddedPopover:D,[r(`padding`,e)]:O,[r(`fontSize`,e)]:k,[r(`titleFontSize`,e)]:A},common:{cubicBezierEaseInOut:j}}=s.value,{top:ee,left:M,bottom:te}=b(O);return{"--n-bezier":j,"--n-border-radius":f,"--n-color":t,"--n-color-modal":n,"--n-color-popover":w,"--n-color-embedded":T,"--n-color-embedded-modal":E,"--n-color-embedded-popover":D,"--n-color-target":i,"--n-text-color":a,"--n-line-height":p,"--n-action-color":d,"--n-title-text-color":o,"--n-title-font-weight":c,"--n-close-icon-color":m,"--n-close-icon-color-hover":h,"--n-close-icon-color-pressed":g,"--n-close-color-hover":_,"--n-close-color-pressed":v,"--n-border-color":u,"--n-box-shadow":C,"--n-padding-top":ee,"--n-padding-bottom":te,"--n-padding-left":M,"--n-font-size":k,"--n-title-font-size":A,"--n-close-size":S,"--n-close-icon-size":x,"--n-close-border-radius":y}}),f=n?m(`card`,P(()=>l.value[0]),d,e):void 0;return{rtlEnabled:c,mergedClsPrefix:i,mergedTheme:s,handleCloseClick:t,cssVars:n?void 0:d,themeClass:f?.themeClass,onRender:f?.onRender}},render(){let{segmented:e,bordered:t,hoverable:n,mergedClsPrefix:r,rtlEnabled:i,onRender:a,embedded:o,tag:s,$slots:l}=this;return a?.(),C(),N(s,{class:c([`${r}-card`,this.themeClass,o&&`${r}-card--embedded`,{[`${r}-card--rtl`]:i,[`${r}-card--content-scrollable`]:this.contentScrollable,[`${r}-card--content${typeof e!=`boolean`&&e.content===`soft`?`-soft`:``}-segmented`]:e===!0||e!==!1&&e.content,[`${r}-card--footer${typeof e!=`boolean`&&e.footer===`soft`?`-soft`:``}-segmented`]:e===!0||e!==!1&&e.footer,[`${r}-card--action-segmented`]:e===!0||e!==!1&&e.action,[`${r}-card--bordered`]:t,[`${r}-card--hoverable`]:n}]),style:T(this.cssVars),role:this.role},{default:ne(()=>[h(()=>f(l.cover,e=>{let t=this.cover?d([this.cover()]):e;return t&&(C(),k(`div`,{class:c(`${r}-card-cover`),role:`none`},[h(()=>t)],2))})),h(()=>f(l.header,e=>{let{title:t}=this,n=t?d(typeof t==`function`?[t()]:[t]):e;return n||this.closable?(C(),k(`div`,{key:1,class:c([`${r}-card-header`,this.headerClass]),style:T(this.headerStyle),role:`heading`},[w(`div`,{class:c(`${r}-card-header__main`),role:`heading`},[h(()=>n)],2),h(()=>f(l[`header-extra`],e=>{let t=this.headerExtra?d([this.headerExtra()]):e;return t&&(C(),k(`div`,{class:c([`${r}-card-header__extra`,this.headerExtraClass]),style:T(this.headerExtraStyle)},[h(()=>t)],6))})),h(()=>this.closable&&(C(),N(S,{clsPrefix:r,class:c(`${r}-card-header__close`),onClick:this.handleCloseClick,focusable:this.closeFocusable,absolute:!0},null,8,[`clsPrefix`,`class`,`onClick`,`focusable`])))],6)):null})),h(()=>f(l.default,e=>{let{content:t}=this,n=t?d(typeof t==`function`?[t()]:[t]):e;return n?this.contentScrollable?(C(),N(pt,{key:2,class:c(`${r}-card__content-scrollbar`),contentClass:[`${r}-card-content`,this.contentClass],contentStyle:this.contentStyle},{default:()=>n},1032,[`class`,`contentClass`,`contentStyle`])):(C(),k(`div`,{key:3,class:c([`${r}-card-content`,this.contentClass]),style:T(this.contentStyle),role:`none`},[h(()=>n)],6)):null})),h(()=>f(l.footer,e=>{let t=this.footer?d([this.footer()]):e;return t&&(C(),k(`div`,{class:c([`${r}-card__footer`,this.footerClass]),style:T(this.footerStyle),role:`none`},[h(()=>t)],6))})),h(()=>f(l.action,e=>{let t=this.action?d([this.action()]):e;return t&&(C(),k(`div`,{class:c(`${r}-card__action`),role:`none`},[h(()=>t)],2))}))]),_:2},1032,[`class`,`style`,`role`])}});export{xt as t};