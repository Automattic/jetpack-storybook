import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{L as s,On as c,St as l,er as u,gt as ee,t as d}from"./src-B4gWgLS3.js";import{G as f,t as p}from"./src-DFtpSTCV.js";import"./constants-B9z0yYlV.js";import{R as m,en as te,q as ne}from"./charts-provider-IWSGhe4A.js";import{n as h,r as re}from"./register-report-mocks-BzZxXJdo.js";import{c as ie,d as ae,i as g,l as _,o as v,r as y,s as oe,u as se}from"./with-widget-canvas-DjIyrMM_.js";import{n as ce,t as b}from"./register-stats-mocks-DHYX95th.js";import{n as x,t as S}from"./force-stats-mock-state-BNPH2wuQ.js";function C(e){return{id:e.key,label:e.name,value:e.requests,childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:t.name===`Unknown`?i(`Unnamed bots`,`jetpack-premium-analytics-pkg`):t.name,value:t.requests}))}}function w(e,t){let n=e.find(e=>e.key===c),r=e.filter(e=>e!==n),a=t-+!!n,o=r.length>a,s=r.slice(0,o?a-1:a).map(C);if(o){let e=r.slice(a-1);s.push({id:T,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(C)})}return n&&s.push({...C(n),id:`unattributed`,label:i(`Unattributed`,`jetpack-premium-analytics-pkg`)}),s}var T,E=e((()=>{d(),a(),T=`other-companies`})),D,O,le=e((()=>{D=`_root_1lmof_1`,O={root:D}}));function ue(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function de(){let{reportParams:e}=ne(),{primary:t,isLoading:n,isFetching:r,isError:a,error:o,refetch:c}=ee((0,A.useMemo)(()=>s(e),[e])),u=l(e),d=u?void 0:t.data?.data,p=(0,A.useMemo)(()=>w(d??[],10),[d]),m=(0,A.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]),h=(0,A.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:ue}),[]);return(0,j.jsx)(`div`,{className:O.root,children:(0,j.jsx)(f,{rows:p,status:{isLoading:n,isFetching:r,isError:a&&!p.length,refetch:c},error:te(o,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:c}),empty:u?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:m,drillDown:h})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(m,{attributes:e,setError:t,children:(0,j.jsx)(de,{})})}var A,j,fe=e((()=>{d(),p(),a(),A=t(n(),1),E(),le(),j=o()})),M,N,P,F,I,L,R,z,B=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots were served the most requests.`,I={content:`The AI companies whose bots were served the most requests. Requests we blocked are not counted. Open a company to see its bots.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function V(e){return(0,H.jsx)(k,{attributes:{reportParams:u(!1,e)}})}function pe(e){return(0,H.jsx)(k,{...e})}var H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),se(),oe(),y(),h(),b(),x(),fe(),B(),H=o(),re(),ce(),U=`storybook/top-ai-companies`,W=`stats/ua-queries`,G=v(z),K={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots were served in the dashboard date range, blocked ones aside; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},q={render:()=>V(`last-30-days`),decorators:[g]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(S(W,`loading`),()=>S(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(S(W,`error`),()=>S(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(S(W,`error-retryable`),()=>S(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(S(W,`empty`),()=>S(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(_,{...e,widgetType:G,renderModule:U,renderComponent:pe,attributes:{reportParams:u(!1)}}),args:ie,argTypes:ae},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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