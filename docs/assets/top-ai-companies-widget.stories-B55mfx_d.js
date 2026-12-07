import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{$n as s,Ct as ee,kn as c,t as l,tr as u,xt as d}from"./src-BddXNTE8.js";import{E as f,T as p,Y as te,t as m,w as ne}from"./src-C9kS7aLc.js";import"./constants-BIxYjcvV.js";import{R as h,m as re,q as ie,tn as ae}from"./charts-provider-wYOXbHcO.js";import{n as oe,r as se}from"./register-report-mocks-BesnyWXp.js";import{c as ce,d as g,i as _,l as v,o as y,r as b,s as le,u as ue}from"./with-widget-canvas-CZ39jWul.js";import{n as de,t as fe}from"./register-stats-mocks-C8VpqrqL.js";import{n as pe,t as x}from"./force-stats-mock-state-NkKOblu_.js";function S(e){return{id:e.key,label:f(e),value:e.requests,previousValue:e.previousValue,figures:{blocked:{value:e.blocked,previousValue:e.previousBlocked}},childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),childrenHaveComparison:e.botsHaveComparison,children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:p(t),value:t.requests,previousValue:t.previousValue,figures:{blocked:{value:t.blocked,previousValue:t.previousBlocked}}}))}}function C(e,t){if(e.some(e=>t(e)!==void 0))return e.reduce((e,n)=>e+(t(n)??0),0)}function me(e,t){let n=e.find(e=>e.key===c),r=e.filter(e=>e!==n),a=t-+!!n,o=r.length>a,s=r.slice(0,o?a-1:a).map(S);if(o){let e=r.slice(a-1);s.push({id:w,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),previousValue:C(e,e=>e.previousValue),figures:{blocked:{value:e.reduce((e,t)=>e+t.blocked,0),previousValue:C(e,e=>e.previousBlocked)}},childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(S),childrenHaveComparison:e.some(e=>e.previousValue!==void 0)})}return n&&s.push(S(n)),s}var w,he=e((()=>{l(),m(),a(),w=`other-companies`})),T,E,ge=e((()=>{T=`_root_1lmof_1`,E={root:T}}));function D(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function _e(){let{reportParams:e}=ie(),{comparisonRows:t,hasComparison:n,isLoading:r,isFetching:a,isError:o,error:c,refetch:l}=d(e),u=ee(e),f=u?void 0:t?.rows,p=(0,k.useMemo)(()=>me(f??[],10),[f]);re(s(e.post_id)>0?{}:{report:`ai-companies`,csv:{exporter:ne,status:{isLoading:r,isError:o},rowCount:p.length}});let m=(0,k.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`,figures:[`blocked`]}),[]),h=(0,k.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:D}),[]);return(0,A.jsx)(`div`,{className:E.root,children:(0,A.jsx)(te,{rows:p,status:{isLoading:r,isFetching:a,isError:o&&!p.length,hasComparison:n,refetch:l},error:ae(c,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:u?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:m,drillDown:h})})}function O({attributes:e={},setError:t}){return(0,A.jsx)(h,{attributes:e,setError:t,children:(0,A.jsx)(_e,{})})}var k,A,j=e((()=>{l(),m(),a(),k=t(n(),1),he(),ge(),A=o()})),M,N,P,F,I,L,R,z,ve=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots were served the most requests.`,I={content:`The AI companies whose bots were served the most requests on your site. Crawl requests count only the requests we served. Requests we blocked are shown separately, in red. Open a company to see its bots.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function B(e,t=!1){return(0,V.jsx)(O,{attributes:{reportParams:u(t,e)}})}function ye(e){return(0,V.jsx)(O,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),ue(),le(),b(),oe(),fe(),pe(),j(),ve(),V=o(),se(),de(),H=`storybook/top-ai-companies`,U=`stats/ua-queries`,W=y(z),G={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots were served in the dashboard date range, blocked ones aside; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},K={render:()=>B(`last-30-days`),decorators:[_]},q={render:()=>B(`last-30-days`,!0),decorators:[_]},J={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(x(U,`loading`),()=>x(U,null))},Y={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(x(U,`error`),()=>x(U,null))},X={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(x(U,`error-retryable`),()=>x(U,null))},Z={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(x(U,`empty`),()=>x(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(v,{...e,widgetType:W,renderModule:H,renderComponent:ye,attributes:{reportParams:u(!1)}}),args:ce,argTypes:g},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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