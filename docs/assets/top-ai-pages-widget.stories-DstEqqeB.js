import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{_ as o,ht as ee,t as s,tr as c,yt as te}from"./src-BddXNTE8.js";import{Y as ne,t as l}from"./src-C9kS7aLc.js";import"./constants-BIxYjcvV.js";import{R as u,q as re,tn as d}from"./charts-provider-wYOXbHcO.js";import{s as f}from"./src-BCcmp3CX.js";import{n as p,r as m}from"./register-report-mocks-BesnyWXp.js";import{c as h,d as g,i as _,l as v,o as y,r as ie,s as ae,u as oe}from"./with-widget-canvas-CZ39jWul.js";import{n as se,t as ce}from"./register-stats-mocks-C8VpqrqL.js";import{n as le,t as b}from"./force-stats-mock-state-NkKOblu_.js";function ue(e,t){if(!(!t||!e.startsWith(`/`)||!f(e,{allowRelative:!0})))try{return new URL(e,t).href}catch{return}}function x(e){try{return decodeURI(e)}catch{return e}}function S(e,t){return e.map(({url:e,requests:n,previousValue:r})=>{let i=ue(e,t);return{id:e,label:x(e),value:n,previousValue:r,...i?{action:{kind:`link`,href:i}}:{}}})}var de=e((()=>{l()})),C,w,T=e((()=>{C=`_root_1lmof_1`,w={root:C}}));function E(){let{reportParams:e}=re(),t=o(),{comparisonRows:n,hasComparison:i,isLoading:a,isFetching:s,isError:c,error:l,refetch:u}=ee((0,O.useMemo)(()=>({...e,limit:10}),[e])),f=te(e),p=f?void 0:n.rows,m=(0,O.useMemo)(()=>S(p??[],t),[p,t]),h=(0,O.useMemo)(()=>({label:r(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,k.jsx)(`div`,{className:w.root,children:(0,k.jsx)(ne,{rows:m,status:{isLoading:a,isFetching:s,isError:c&&!m.length,hasComparison:i,refetch:u},error:d(l,{retryDescription:r(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:f?{description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:h})})}function D({attributes:e={},setError:t}){return(0,k.jsx)(u,{attributes:e,setError:t,children:(0,k.jsx)(E,{})})}var O,k,fe=e((()=>{s(),l(),i(),O=t(n(),1),de(),T(),k=a()})),A,j,M,N,P,F,I,L,R=e((()=>{A=`ai-traffic/top-ai-pages`,j=`jpa/page`,M=`Top pages by AI bot requests`,N=`The pages AI bots requested the most.`,P={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},F=`traffic`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}}));function z(e,t=!1){return(0,V.jsx)(D,{attributes:{reportParams:c(t,e)}})}function B(e){return(0,V.jsx)(D,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{s(),oe(),ae(),ie(),p(),ce(),le(),fe(),R(),V=a(),m(),se(),H=`storybook/top-ai-pages`,U=`stats/ua-queries`,W=y(L),G={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:D,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},K={render:()=>z(`last-30-days`),decorators:[_]},q={render:()=>z(`last-30-days`,!0),decorators:[_]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(U,`loading`),()=>b(U,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(U,`error`),()=>b(U,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(U,`error-retryable`),()=>b(U,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(U,`empty`),()=>b(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(v,{...e,widgetType:W,renderModule:H,renderComponent:B,attributes:{reportParams:c(!1)}}),args:h,argTypes:g},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days', true),
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'loading');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error-retryable');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'empty');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: getDefaultQueryParams(false)
  }} />,
  args: DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
  argTypes: widgetDashboardWithWidgetArgTypes
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};