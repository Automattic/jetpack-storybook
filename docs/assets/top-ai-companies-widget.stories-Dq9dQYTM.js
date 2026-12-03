import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{$n as s,Ct as ee,R as c,kn as l,t as u,tr as d,xt as f}from"./src-CL-NofoQ.js";import{E as p,T as m,Y as h,t as g,w as _}from"./src-BDP9pBp2.js";import"./constants-BM8k7KxQ.js";import{R as v,m as y,q as te,tn as ne}from"./charts-provider-B0n0yPVA.js";import{n as re,r as ie}from"./register-report-mocks-Bx8jkTyu.js";import{c as ae,d as oe,i as b,l as se,o as ce,r as x,s as le,u as ue}from"./with-widget-canvas--M7VDziZ.js";import{n as de,t as S}from"./register-stats-mocks-DHYX95th.js";import{n as C,t as w}from"./force-stats-mock-state-BNUpwqWI.js";function T(e){return{id:e.key,label:p(e),value:e.requests,figures:{blocked:{value:e.blocked}},childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:m(t),value:t.requests,figures:{blocked:{value:t.blocked}}}))}}function fe(e,t){let n=e.find(e=>e.key===l),r=e.filter(e=>e!==n),a=t-+!!n,o=r.length>a,s=r.slice(0,o?a-1:a).map(T);if(o){let e=r.slice(a-1);s.push({id:E,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),figures:{blocked:{value:e.reduce((e,t)=>e+t.blocked,0)}},childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(T)})}return n&&s.push(T(n)),s}var E,pe=e((()=>{u(),g(),a(),E=`other-companies`})),D,O,me=e((()=>{D=`_root_1lmof_1`,O={root:D}}));function he(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function ge(){let{reportParams:e}=te(),{primary:t,isLoading:n,isFetching:r,isError:a,error:o,refetch:l}=f((0,A.useMemo)(()=>c(e),[e])),u=ee(e),d=u?void 0:t.data?.data,p=(0,A.useMemo)(()=>fe(d??[],10),[d]);y(s(e.post_id)>0?{}:{report:`ai-companies`,csv:{exporter:_,status:{isLoading:n,isError:a},rowCount:p.length}});let m=(0,A.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`,figures:[`blocked`]}),[]),g=(0,A.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:he}),[]);return(0,j.jsx)(`div`,{className:O.root,children:(0,j.jsx)(h,{rows:p,status:{isLoading:n,isFetching:r,isError:a&&!p.length,refetch:l},error:ne(o,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:u?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:m,drillDown:g})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(v,{attributes:e,setError:t,children:(0,j.jsx)(ge,{})})}var A,j,M=e((()=>{u(),g(),a(),A=t(n(),1),pe(),me(),j=o()})),N,P,F,I,L,R,z,B,_e=e((()=>{N=`ai-traffic/top-ai-companies`,P=`jpa/cloud`,F=`Top AI companies`,I=`The AI companies whose bots were served the most requests.`,L={content:`The AI companies whose bots were served the most requests on your site. Crawl requests count only the requests we served. Requests we blocked are shown separately, in red. Open a company to see its bots.`},R=`traffic`,z=`framed`,B={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z}}));function V(e){return(0,H.jsx)(k,{attributes:{reportParams:d(!1,e)}})}function ve(e){return(0,H.jsx)(k,{...e})}var H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{u(),ue(),le(),x(),re(),S(),C(),M(),_e(),H=o(),ie(),de(),U=`storybook/top-ai-companies`,W=`stats/ua-queries`,G=ce(B),K={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots were served in the dashboard date range, blocked ones aside; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},q={render:()=>V(`last-30-days`),decorators:[b]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(w(W,`loading`),()=>w(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(w(W,`error`),()=>w(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(w(W,`error-retryable`),()=>w(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(w(W,`empty`),()=>w(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(se,{...e,widgetType:G,renderModule:U,renderComponent:ve,attributes:{reportParams:d(!1)}}),args:ae,argTypes:oe},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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