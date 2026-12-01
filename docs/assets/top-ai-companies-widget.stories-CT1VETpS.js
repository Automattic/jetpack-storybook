import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Tn as s,Zn as c,bt as ee,t as l,vt as te}from"./src-QZ3vf11B.js";import{B as u,K as ne,Xt as re}from"./charts-provider-BB70d8Ca.js";import{J as ie,i as d}from"./with-story-router-R5B8grVN.js";import"./constants-SLF9S_Sa.js";import{n as f,r as p}from"./register-report-mocks-ISWl9Mzb.js";import{a as m,c as h,i as g,l as _,o as ae,r as oe,s as se,u as ce}from"./with-widget-canvas-nxqGCSDc.js";import{n as v,t as y}from"./register-stats-mocks-TZ874RuH.js";import{n as b,t as x}from"./force-stats-mock-state-zZpqwff-.js";function S(e){return{id:e.name,label:e.name,value:e.requests,childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),children:e.bots.map(t=>({id:`${e.name}/${t.name}`,label:t.name===`Unknown`?i(`Unnamed bots`,`jetpack-premium-analytics-pkg`):t.name,value:t.requests}))}}function C(e,t){let n=e.find(e=>e.name===s),r=e.filter(e=>e!==n),a=t-+!!n,o=r.length>a,c=r.slice(0,o?a-1:a).map(S);if(o){let e=r.slice(a-1);c.push({id:w,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(S)})}return n&&c.push({...S(n),id:`unattributed`,label:i(`Unattributed`,`jetpack-premium-analytics-pkg`)}),c}var w,T=e((()=>{l(),a(),w=`other-companies`})),E,D,le=e((()=>{E=`_root_1lmof_1`,D={root:E}}));function ue(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function O(){let{reportParams:e}=ne(),{primary:t,isLoading:n,isFetching:r,isError:a,error:o,refetch:s}=te(e),c=ee(e),l=c?void 0:t.data?.data,u=(0,A.useMemo)(()=>C(l??[],10),[l]),d=(0,A.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]),f=(0,A.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:ue}),[]);return(0,j.jsx)(`div`,{className:D.root,children:(0,j.jsx)(ie,{rows:u,status:{isLoading:n,isFetching:r,isError:a&&!u.length,refetch:s},error:re(o,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:s}),empty:c?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:d,drillDown:f})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(u,{attributes:e,setError:t,children:(0,j.jsx)(O,{})})}var A,j,de=e((()=>{l(),d(),a(),A=t(n(),1),T(),le(),j=o()})),M,N,P,F,I,L,R,z,B=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots sent the most requests.`,I={content:`The AI companies whose bots sent the most requests, including requests we blocked. Open a company to see its bots.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function V(e){return(0,H.jsx)(k,{attributes:{reportParams:c(!1,e)}})}function fe(e){return(0,H.jsx)(k,{...e})}var H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),_(),ae(),oe(),f(),y(),b(),de(),B(),H=o(),p(),v(),U=`storybook/top-ai-companies`,W=`stats/ua-queries`,G=m(z),K={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots sent in the dashboard date range; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},q={render:()=>V(`last-30-days`),decorators:[g]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`loading`),()=>x(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`error`),()=>x(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`error-retryable`),()=>x(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(x(W,`empty`),()=>x(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(h,{...e,widgetType:G,renderModule:U,renderComponent:fe,attributes:{reportParams:c(!1)}}),args:se,argTypes:ce},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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