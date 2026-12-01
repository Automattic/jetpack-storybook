import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{L as o,Qn as s,_ as ee,gt as c,mt as te,t as l}from"./src-DOxkVbRx.js";import{B as u,K as d,Xt as ne}from"./charts-provider-CnRDMzHh.js";import{a as f}from"./src-CShB1V8A.js";import{J as re,i as p}from"./with-story-router-BSxWv_8S.js";import"./constants-BvyepKwK.js";import{n as m,r as h}from"./register-report-mocks-dOV5gI08.js";import{a as ie,c as ae,i as g,l as oe,o as se,r as ce,s as le,u as _}from"./with-widget-canvas-C2Nu7TVM.js";import{n as v,t as y}from"./register-stats-mocks-DvryRsvv.js";import{n as b,t as x}from"./force-stats-mock-state-BenEQxmt.js";function S(e,t){if(!(!t||!e.startsWith(`/`)||!f(e,{allowRelative:!0})))try{return new URL(e,t).href}catch{return}}function C(e){try{return decodeURI(e)}catch{return e}}function w(e,t){return e.map(({url:e,requests:n})=>{let r=S(e,t);return{id:e,label:C(e),value:n,...r?{action:{kind:`link`,href:r}}:{}}})}var T=e((()=>{p()})),E,D,ue=e((()=>{E=`_root_1lmof_1`,D={root:E}}));function de(){let{reportParams:e}=d(),t=ee(),{primary:n,isLoading:i,isFetching:a,isError:s,error:l,refetch:u}=te((0,k.useMemo)(()=>({...o(e),limit:10}),[e])),f=c(e),p=f?void 0:n.data?.data,m=(0,k.useMemo)(()=>w(p??[],t),[p,t]),h=(0,k.useMemo)(()=>({label:r(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,A.jsx)(`div`,{className:D.root,children:(0,A.jsx)(re,{rows:m,status:{isLoading:i,isFetching:a,isError:s&&!m.length,refetch:u},error:ne(l,{retryDescription:r(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:f?{description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:h})})}function O({attributes:e={},setError:t}){return(0,A.jsx)(u,{attributes:e,setError:t,children:(0,A.jsx)(de,{})})}var k,A,j=e((()=>{l(),p(),i(),k=t(n(),1),T(),ue(),A=a()})),M,N,P,F,I,L,R,z,B=e((()=>{M=`ai-traffic/top-ai-pages`,N=`jpa/page`,P=`Top pages by AI bot requests`,F=`The pages AI bots requested the most.`,I={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function V(e){return(0,H.jsx)(O,{attributes:{reportParams:s(!1,e)}})}function fe(e){return(0,H.jsx)(O,{...e})}var H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),oe(),se(),ce(),m(),y(),b(),j(),B(),H=a(),h(),v(),U=`storybook/top-ai-pages`,W=`stats/ua-queries`,G=ie(z),K={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},q={render:()=>V(`last-30-days`),decorators:[g]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`loading`),()=>x(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`error`),()=>x(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`error-retryable`),()=>x(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`empty`),()=>x(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(ae,{...e,widgetType:G,renderModule:U,renderComponent:fe,attributes:{reportParams:s(!1)}}),args:le,argTypes:_},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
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
}`,...Q.parameters?.docs?.source}}}}))();export{q as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,K as default};