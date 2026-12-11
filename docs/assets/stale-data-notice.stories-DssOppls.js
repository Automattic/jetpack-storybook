import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{r as o,t as s}from"./build-module-M2t7fMjZ.js";import{t as c}from"./src-DtOVlU8Y.js";import{r as l,t as u}from"./description-BBBOGCCY.js";import{t as d}from"./actions-BWb695Dg.js";import{t as f}from"./action-button-BK4fnLF3.js";import{n as p,t as m}from"./relative-since-s4zVfexD.js";function h(e){let[t,n]=(0,_.useState)(()=>Date.now());return(0,_.useEffect)(()=>{let e=setInterval(()=>n(Date.now()),y);return()=>clearInterval(e)},[]),t-e}function g({updatedAt:e,onRetry:t,isRetrying:i=!1,className:a}){let s=h(e),c=s<y?r(`Couldn't refresh. Showing data from less than a minute ago.`,`jetpack-premium-analytics-pkg`):n(r(`Couldn't refresh. Showing data from %s.`,`jetpack-premium-analytics-pkg`),m(new Date(e).toISOString(),new Date(e+s))),p=r(`Couldn't refresh. The numbers on screen may be out of date.`,`jetpack-premium-analytics-pkg`);return(0,_.useEffect)(()=>{o(p,`polite`)},[p]),(0,v.jsxs)(l,{intent:`warning`,className:a,children:[(0,v.jsx)(u,{children:c}),t&&(0,v.jsx)(d,{children:(0,v.jsx)(f,{variant:`outline`,onClick:t,disabled:i,loading:i,children:r(`Retry`,`jetpack-premium-analytics-pkg`)})})]})}var _,v,y;function b(){return(b=e((()=>{p(),c(),s(),i(),_=t(),v=a(),y=6e4})))()}var x,S,C,w,T,E,D;function O(){return(O=e((()=>{b(),x={title:`Packages/Premium Analytics/UI/StaleDataNotice`,component:g,tags:[`autodocs`],parameters:{docs:{description:{component:`Shown when a refresh failed while the data it was replacing is still on screen. The numbers stay: they are older than the reader asked for, not wrong — so this states their age instead of replacing them with an error.

The visible label ages on its own while the notice is mounted; the screen-reader announcement deliberately does not, so it is not repeated every minute. \`onRetry\` is left out where retrying cannot help (auth, permissions, a malformed response), and the button goes with it.`}}},argTypes:{updatedAt:{control:!1},onRetry:{control:!1},isRetrying:{control:`boolean`}}},S=e=>Date.now()-e*60*1e3,C={args:{updatedAt:S(5),onRetry:()=>{}}},w={name:`Without retry`,args:{updatedAt:S(42)}},T={args:{updatedAt:S(5),onRetry:()=>{},isRetrying:!0}},E={name:`Less than a minute old`,args:{updatedAt:Date.now(),onRetry:()=>{}}},D=[`Default`,`WithoutRetry`,`Retrying`,`JustFetched`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    updatedAt: minutesAgo(5),
    onRetry: () => {}
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Without retry',
  args: {
    updatedAt: minutesAgo(42)
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    updatedAt: minutesAgo(5),
    onRetry: () => {},
    isRetrying: true
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Less than a minute old',
  args: {
    updatedAt: Date.now(),
    onRetry: () => {}
  }
}`,...E.parameters?.docs?.source}}}})))()}O();export{C as Default,E as JustFetched,T as Retrying,w as WithoutRetry,D as __namedExportsOrder,x as default};