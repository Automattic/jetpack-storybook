import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{$n as s,St as c,Yn as l,ir as u,t as d,wt as ee}from"./src-DVECSwLd.js";import{E as f,T as p,W as m,et as te,t as h,w as g}from"./src-CUKJ9wVi.js";import"./constants-CcaCUHLN.js";import{R as _,g as v,m as ne,q as re,tn as y}from"./charts-provider-QfYJWcn6.js";import{n as ie,r as ae}from"./register-report-mocks-D03xRdbH.js";import{n as oe,r as b}from"./with-story-router-B5mfxMhf.js";import{c as se,d as ce,i as x,l as le,o as ue,r as S,s as de,u as fe}from"./with-widget-canvas-BuRV9z-6.js";import{n as pe,t as me}from"./register-stats-mocks-bkkvfmjA.js";import{n as C,t as w}from"./force-stats-mock-state-Tvkh5c_n.js";function he(e,t){let n=m(e.key);return n?{kind:`static`,link:{...n,search:t}}:void 0}function ge(e,t){return{id:e.key,label:f(e),value:e.requests,previousValue:e.previousValue,action:he(e,t),figures:{blocked:{value:e.blocked,previousValue:e.previousBlocked}},childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),childrenHaveComparison:e.botsHaveComparison,children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:p(t),value:t.requests,previousValue:t.previousValue,figures:{blocked:{value:t.blocked,previousValue:t.previousBlocked}}}))}}function T(e,t){if(e.some(e=>t(e)!==void 0))return e.reduce((e,n)=>e+(t(n)??0),0)}function _e(e,t,n){let r=e=>ge(e,n),a=e.find(e=>e.key===s),o=e.filter(e=>e!==a),c=t-+!!a,l=o.length>c,u=o.slice(0,l?c-1:c).map(r);if(l){let e=o.slice(c-1);u.push({id:E,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.requests,0),previousValue:T(e,e=>e.previousValue),figures:{blocked:{value:e.reduce((e,t)=>e+t.blocked,0),previousValue:T(e,e=>e.previousBlocked)}},childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(r),childrenHaveComparison:e.some(e=>e.previousValue!==void 0)})}return a&&u.push(r(a)),u}var E,ve=e((()=>{d(),h(),a(),E=`other-companies`})),D,O,ye=e((()=>{D=`_root_1lmof_1`,O={root:D}}));function be(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function xe(){let{reportParams:e}=re(),{comparisonRows:t,hasComparison:n,isLoading:r,isFetching:a,isError:o,error:s,refetch:u}=c(e),d=ee(e),f=d?void 0:t?.rows,p=v(),m=(0,A.useMemo)(()=>_e(f??[],10,p),[f,p]);ne(l(e.post_id)>0?{}:{report:`ai-companies`,csv:{exporter:g,status:{isLoading:r,isError:o},rowCount:m.length}});let h=(0,A.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`,figures:[`blocked`]}),[]),_=(0,A.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:be}),[]);return(0,j.jsx)(`div`,{className:O.root,children:(0,j.jsx)(te,{rows:m,status:{isLoading:r,isFetching:a,isError:o&&!m.length,hasComparison:n,refetch:u},error:y(s,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:d?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:h,drillDown:_})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(_,{attributes:e,setError:t,children:(0,j.jsx)(xe,{})})}var A,j,Se=e((()=>{d(),h(),a(),A=t(n(),1),ve(),ye(),j=o()})),M,N,P,F,I,L,R,z,Ce=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots were served the most requests.`,I={content:`The AI companies whose bots were served the most requests on your site. Crawl requests count only the requests we served. Requests we blocked are shown separately, in red. Open a company to see its bots.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function B(e,t=!1){return(0,V.jsx)(k,{attributes:{reportParams:u(t,e)}})}function we(e){return(0,V.jsx)(k,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),fe(),de(),S(),ie(),me(),C(),oe(),Se(),Ce(),V=o(),ae(),pe(),H=`storybook/top-ai-companies`,U=`stats/ua-queries`,W=ue(z),G={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots were served in the dashboard date range, blocked ones aside; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},K={render:()=>B(`last-30-days`),decorators:[x,b]},q={render:()=>B(`last-30-days`,!0),decorators:[x,b]},J={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(w(U,`loading`),()=>w(U,null))},Y={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(w(U,`error`),()=>w(U,null))},X={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(w(U,`error-retryable`),()=>w(U,null))},Z={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(w(U,`empty`),()=>w(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(le,{...e,widgetType:W,renderModule:H,renderComponent:we,attributes:{reportParams:u(!1)}}),args:se,argTypes:ce},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days', true),
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'loading');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error-retryable');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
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