import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Gn as s,ft as c,mt as ee,t as l,yn as u}from"./src-5RiygVm-.js";import{B as d,K as te,Xt as f}from"./charts-provider-BvG3AkwO.js";import{J as p,i as m}from"./with-story-router-DwRyt-EC.js";import"./constants-GDx8OkWo.js";import{n as h,r as ne}from"./register-report-mocks-C8vGiTw_.js";import{a as g,c as re,i as _,l as ie,o as ae,r as v,s as oe,u as se}from"./with-widget-canvas-C-LGejOV.js";import{n as ce,t as y}from"./register-stats-mocks-BAB5wtHi.js";import{n as le,t as b}from"./force-stats-mock-state-Bf3zaL0m.js";function x(e){return{id:e.name,label:e.name,value:e.requests,children:e.bots.map(t=>({id:`${e.name}/${t.name}`,label:t.name===`Unknown`?i(`Unnamed bots`,`jetpack-premium-analytics-pkg`):t.name,value:t.requests}))}}function ue(e,t){let n=e.find(e=>e.name===u),r=e.filter(e=>e!==n),a=t-+!!n,o=r.length>a,s=r.slice(0,o?a-1:a).map(x);if(o){let e=r.slice(a-1);s.push({id:S,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),children:e.map(x)})}return n&&s.push({...x(n),id:`unattributed`,label:i(`Unattributed`,`jetpack-premium-analytics-pkg`)}),s}var S,C=e((()=>{l(),a(),S=`other-companies`})),w,T,E=e((()=>{w=`_root_1lmof_1`,T={root:w}}));function D(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function O(){let{reportParams:e}=te(),{primary:t,isLoading:n,isFetching:r,isError:a,error:o,refetch:s}=c(e),l=ee(e),u=l?void 0:t.data?.data,d=(0,A.useMemo)(()=>ue(u??[],10),[u]),m=(0,A.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`requests`}),[]),h=(0,A.useMemo)(()=>({backLabel:i(`All companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:D}),[]);return(0,j.jsx)(`div`,{className:T.root,children:(0,j.jsx)(p,{rows:d,status:{isLoading:n,isFetching:r,isError:a&&!d.length,refetch:s},error:f(o,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:s}),empty:l?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:m,drillDown:h})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(d,{attributes:e,setError:t,children:(0,j.jsx)(O,{})})}var A,j,de=e((()=>{l(),m(),a(),A=t(n(),1),C(),E(),j=o()})),M,N,P,F,I,L,R,z,B=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots requested your site the most.`,I={content:`The AI companies whose bots sent the most requests to your site, including requests we blocked. Open a company to see its bots.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function V(e){return(0,H.jsx)(k,{attributes:{reportParams:s(!1,e)}})}function fe(e){return(0,H.jsx)(k,{...e})}var H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),ie(),ae(),v(),h(),y(),le(),de(),B(),H=o(),ne(),ce(),U=`storybook/top-ai-companies`,W=`stats/ua-queries`,G=g(z),K={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots sent in the dashboard date range; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},q={render:()=>V(`last-30-days`),decorators:[_]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(W,`loading`),()=>b(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(W,`error`),()=>b(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(W,`error-retryable`),()=>b(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(b(W,`empty`),()=>b(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(re,{...e,widgetType:G,renderModule:U,renderComponent:fe,attributes:{reportParams:s(!1)}}),args:oe,argTypes:se},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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