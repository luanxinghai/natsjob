import{Br as e,Lr as t,hr as n,mr as r}from"./main-fpgGeKEm.js";import{C as i,b as a}from"./use-rtl-C95Jphda.js";var o=t({name:`FadeInExpandTransition`,props:{appear:Boolean,group:Boolean,mode:String,onLeave:Function,onAfterLeave:Function,onAfterEnter:Function,width:Boolean,reverse:Boolean},setup(t,{slots:i}){function a(e){t.width?e.style.maxWidth=`${e.offsetWidth}px`:e.style.maxHeight=`${e.offsetHeight}px`,e.offsetWidth}function o(e){t.width?e.style.maxWidth=`0`:e.style.maxHeight=`0`,e.offsetWidth;let{onLeave:n}=t;n&&n()}function s(e){t.width?e.style.maxWidth=``:e.style.maxHeight=``;let{onAfterLeave:n}=t;n&&n()}function c(e){if(e.style.transition=`none`,t.width){let t=e.offsetWidth;e.style.maxWidth=`0`,e.offsetWidth,e.style.transition=``,e.style.maxWidth=`${t}px`}else if(t.reverse)e.style.maxHeight=`${e.offsetHeight}px`,e.offsetHeight,e.style.transition=``,e.style.maxHeight=`0`;else{let t=e.offsetHeight;e.style.maxHeight=`0`,e.offsetWidth,e.style.transition=``,e.style.maxHeight=`${t}px`}e.offsetWidth}function l(e){t.width?e.style.maxWidth=``:t.reverse||(e.style.maxHeight=``),t.onAfterEnter?.()}return()=>{let{group:u,width:d,appear:f,mode:p}=t,m=u?n:r,h={name:d?`fade-in-width-expand-transition`:`fade-in-height-expand-transition`,appear:f,onEnter:c,onAfterEnter:l,onBeforeLeave:a,onLeave:o,onAfterLeave:s};return u||(h.mode=p),e(m,h,i)}}}),{cubicBezierEaseInOut:s,cubicBezierEaseOut:c,cubicBezierEaseIn:l}=a;function u({overflow:e=`hidden`,duration:t=`.3s`,originalTransition:n=``,leavingDelay:r=`0s`,foldPadding:a=!1,enterToProps:o=void 0,leaveToProps:u=void 0,reverse:d=!1}={}){let f=d?`leave`:`enter`,p=d?`enter`:`leave`;return[i(`&.fade-in-height-expand-transition-${p}-from,
 &.fade-in-height-expand-transition-${f}-to`,{...o,opacity:1}),i(`&.fade-in-height-expand-transition-${p}-to,
 &.fade-in-height-expand-transition-${f}-from`,{...u,opacity:0,marginTop:`0 !important`,marginBottom:`0 !important`,paddingTop:a?`0 !important`:void 0,paddingBottom:a?`0 !important`:void 0}),i(`&.fade-in-height-expand-transition-${p}-active`,`
 overflow: ${e};
 transition:
 max-height ${t} ${s} ${r},
 opacity ${t} ${c} ${r},
 margin-top ${t} ${s} ${r},
 margin-bottom ${t} ${s} ${r},
 padding-top ${t} ${s} ${r},
 padding-bottom ${t} ${s} ${r}
 ${n?`,${n}`:``}
 `),i(`&.fade-in-height-expand-transition-${f}-active`,`
 overflow: ${e};
 transition:
 max-height ${t} ${s},
 opacity ${t} ${l},
 margin-top ${t} ${s},
 margin-bottom ${t} ${s},
 padding-top ${t} ${s},
 padding-bottom ${t} ${s}
 ${n?`,${n}`:``}
 `)]}export{o as n,u as t};