import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{En as s,L as c,Qn as l,bt as ee,t as u,vt as te}from"./src-DOxkVbRx.js";import{B as d,K as ne,Xt as re}from"./charts-provider-CnRDMzHh.js";import{J as ie,i as f}from"./with-story-router-BSxWv_8S.js";import"./constants-BvyepKwK.js";import{n as p,r as ae}from"./register-report-mocks-dOV5gI08.js";import{c as oe,d as se,i as m,l as ce,o as le,r as h,s as g,u as _}from"./with-widget-canvas--MK6kXtf.js";import{n as v,t as y}from"./register-stats-mocks-DvryRsvv.js";import{n as ue,t as b}from"./force-stats-mock-state-BenEQxmt.js";function x(e){return{id:e.key,label:e.name,value:e.requests,childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:t.name===`Unknown`?i(`Unnamed bots`,`jetpack-premium-analytics-pkg`):t.name,value:t.requests}))}}function S(e,t){let n=e.find(e=>e.key===s),r=e.filter(e=>e!==n),a=t-+!!n,o=r.length>a,c=r.slice(0,o?a-1:a).map(x);if(o){let e=r.slice(a-1);c.push({id:C,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(x)})}return n&&c.push({...x(n),id:`unattributed`,label:i(`Unattributed`,`jetpack-premium-analytics-pkg`)}),c}var C,w=e((()=>{u(),a(),C=`other-companies`})),T,E,D=e((()=>{T=`_root_1lmof_1`,E={root:T}}));function de(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function fe(){let{reportParams:e}=ne(),{primary:t,isLoading:n,isFetching:r,isError:a,error:o,refetch:s}=te((0,k.useMemo)(()=>c(e),[e])),l=ee(e),u=l?void 0:t.data?.data,d=(0,k.useMemo)(()=>S(u??[],10),[u]),f=(0,k.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]),p=(0,k.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:de}),[]);return(0,A.jsx)(`div`,{className:E.root,children:(0,A.jsx)(ie,{rows:d,status:{isLoading:n,isFetching:r,isError:a&&!d.length,refetch:s},error:re(o,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:s}),empty:l?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:f,drillDown:p})})}function O({attributes:e={},setError:t}){return(0,A.jsx)(d,{attributes:e,setError:t,children:(0,A.jsx)(fe,{})})}var k,A,j=e((()=>{u(),f(),a(),k=t(n(),1),w(),D(),A=o()})),M,N,P,F,I,L,R,z,B=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots were served the most requests.`,I={content:`The AI companies whose bots were served the most requests. Requests we blocked are not counted. Open a company to see its bots.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function V(e){return(0,H.jsx)(O,{attributes:{reportParams:l(!1,e)}})}function pe(e){return(0,H.jsx)(O,{...e})}var H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{u(),_(),g(),h(),p(),y(),ue(),j(),B(),H=o(),ae(),v(),U=`storybook/top-ai-companies`,W=`stats/ua-queries`,G=le(z),K={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots were served in the dashboard date range, blocked ones aside; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},q={render:()=>V(`last-30-days`),decorators:[m]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(b(W,`loading`),()=>b(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(b(W,`error`),()=>b(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(b(W,`error-retryable`),()=>b(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(b(W,`empty`),()=>b(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(ce,{...e,widgetType:G,renderModule:U,renderComponent:pe,attributes:{reportParams:l(!1)}}),args:oe,argTypes:se},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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