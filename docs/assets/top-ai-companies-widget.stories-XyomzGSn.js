import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{At as s,Mt as c,fr as l,o as u,rr as ee,sr as d}from"./src-OEhnwioi.js";import{E as f,T as p,W as m,et as te,t as h,w as ne}from"./src-CO2NL2XJ.js";import{Qt as re,R as g,W as ie,g as ae,m as oe}from"./charts-provider-BabXC6Zk.js";import{n as _,r as v}from"./register-report-mocks-C-Lg8sPF.js";import{n as se,r as y}from"./with-story-router-Dp2wdtrd.js";import{c as ce,d as le,i as b,l as ue,o as de,r as fe,s as pe,u as me}from"./with-widget-canvas-DOJ-yyjx.js";import{n as he,t as ge}from"./register-stats-mocks-DvpNEgnc.js";import{n as _e,t as x}from"./force-stats-mock-state-CYo-eVIX.js";function ve(e,t){let n=m(e.key);return n?{kind:`static`,link:{...n,search:t}}:void 0}function ye(e,t){return{id:e.key,label:f(e),value:e.requests,previousValue:e.previousValue,action:ve(e,t),figures:{blocked:{value:e.blocked,previousValue:e.previousBlocked}},childrenLabel:i(`Bots`,`jetpack-premium-analytics-pkg`),childrenHaveComparison:e.botsHaveComparison,children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:p(t),value:t.requests,previousValue:t.previousValue,figures:{blocked:{value:t.blocked,previousValue:t.previousBlocked}}}))}}function S(e,t){if(e.some(e=>t(e)!==void 0))return e.reduce((e,n)=>e+(t(n)??0),0)}function be(e,t){let n=e=>ye(e,t),r=e.find(e=>e.key===d),i=e.filter(e=>e!==r).map(n);return r&&i.push({...n(r),pinned:`end`}),i}function xe(e){return{id:C,label:i(`Other companies`,`jetpack-premium-analytics-pkg`),value:e.reduce((e,t)=>e+t.value,0),previousValue:S(e,e=>e.previousValue),figures:{blocked:{value:e.reduce((e,t)=>e+(t.figures?.blocked?.value??0),0),previousValue:S(e,e=>e.figures?.blocked?.previousValue)}},childrenLabel:i(`Companies`,`jetpack-premium-analytics-pkg`),children:e.map(e=>({...e,pinned:void 0})),childrenHaveComparison:e.some(e=>e.previousValue!==void 0)}}var C,Se=e((()=>{u(),h(),a(),C=`other-companies`})),w,T,E=e((()=>{w=`_root_1lmof_1`,T={root:w}}));function D(e){return e.id===`other-companies`?i(`View the other companies`,`jetpack-premium-analytics-pkg`):r(i(`View the bots of %s`,`jetpack-premium-analytics-pkg`),e.label)}function O(){let{reportParams:e}=ie(),{comparisonRows:t,hasComparison:n,isLoading:r,isFetching:a,isError:o,error:l,refetch:u}=s(e),d=c(e),f=d?void 0:t?.rows,p=ae(),m=(0,A.useMemo)(()=>be(f??[],p),[f,p]);oe(ee(e.post_id)>0?{}:{report:`ai-companies`,csv:{exporter:ne,status:{isLoading:r,isError:o},rowCount:m.length}});let h=(0,A.useMemo)(()=>({label:i(`Companies`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`,figures:[`blocked`]}),[]),g=(0,A.useMemo)(()=>({backLabel:i(`All AI companies`,`jetpack-premium-analytics-pkg`),rowAriaLabel:D}),[]);return(0,j.jsx)(`div`,{className:T.root,children:(0,j.jsx)(te,{rows:m,status:{isLoading:r,isFetching:a,isError:o&&!m.length,hasComparison:n,refetch:u},error:re(l,{retryDescription:i(`We couldn't load the AI companies. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:d?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:h,drillDown:g,overflowRow:xe})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(g,{attributes:e,setError:t,children:(0,j.jsx)(O,{})})}var A,j,Ce=e((()=>{u(),h(),a(),A=t(n(),1),Se(),E(),j=o()})),M,N,P,F,I,L,R,z,we=e((()=>{M=`ai-traffic/top-ai-companies`,N=`jpa/cloud`,P=`Top AI companies`,F=`The AI companies whose bots were served the most requests.`,I={content:`The AI companies whose bots were served the most requests on your site. Crawl requests count only the requests we served. Requests we blocked are shown separately, in red. Open a company to see its bots. Company totals include requests from the company's search crawler, such as Googlebot or Bingbot, because the same crawl supplies its AI. Those requests are counted under Search engines in Bot activity and are not part of AI bot requests.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}}));function B(e,t=!1){return(0,V.jsx)(k,{attributes:{reportParams:l(t,e)}})}function Te(e){return(0,V.jsx)(k,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{u(),me(),pe(),fe(),_(),ge(),_e(),se(),Ce(),we(),V=o(),v(),he(),H=`storybook/top-ai-companies`,U=`stats/ua-queries`,W=de(z),G={title:`Packages/Premium Analytics/Widgets/Top AI companies`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top AI companies" widget of the AI tab. Ranks the AI companies by the requests their bots were served in the dashboard date range, blocked ones aside; a company opens onto its bots, the companies past the row limit fold into one row, and bots with no known owner come last.`}}}},K={render:()=>B(`last-30-days`),decorators:[b,y]},q={render:()=>B(`last-30-days`,!0),decorators:[b,y]},J={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[b,y],beforeEach:()=>(x(U,`loading`),()=>x(U,null))},Y={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[b,y],beforeEach:()=>(x(U,`error`),()=>x(U,null))},X={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[b,y],beforeEach:()=>(x(U,`error-retryable`),()=>x(U,null))},Z={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[b,y],beforeEach:()=>(x(U,`empty`),()=>x(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(ue,{...e,widgetType:W,renderModule:H,renderComponent:Te,attributes:{reportParams:l(!1)}}),args:ce,argTypes:le},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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