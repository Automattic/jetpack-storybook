import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,n as o,p as s,r as c,u as l}from"./register-report-mocks-CKCoB65E.js";import{b as u,c as d,d as f,i as p,l as m,o as h,r as g,s as _,u as ee,y as te}from"./with-widget-canvas-GYfvcJZz.js";import{a as ne}from"./utils-QS1zDkCV.js";import{Q as v,et as re,i as ie,r as ae}from"./use-site-day-06k3MTkH.js";import{n as oe,t as se}from"./use-report-actions-Czcr4lsk.js";import{n as ce,r as le,t as ue}from"./use-stats-query-BqCPXsZF.js";import{i as de,n as fe}from"./use-stats-report-0k3WGy17.js";import{C as pe,S as me,_ as he,b as y,f as ge,x as _e}from"./fetch-stats-report-rows-CzIzPlWK.js";import{i as ve,s as ye}from"./edge-window-BXL7ULNt.js";import{n as be}from"./safe-http-url-BRucu7rO.js";import{n as xe,t as Se}from"./describe-error-DsDtHj2-.js";import{n as Ce,r as we}from"./context-CCSOLDMa.js";import{n as Te,t as Ee}from"./leaderboard-YDCz6VbD.js";import{n as De,t as Oe}from"./register-stats-mocks-Cbq-wK99.js";import{n as ke,t as b}from"./force-stats-mock-state-DPNKvRZ9.js";function Ae(e,t){let n=ye(e),r=ae(n),i=de(pe,s(n),`top-ai-urls`,t),a=i.primary.isPlaceholderData?void 0:i.primary.data,o=(0,x.useMemo)(()=>a?.data.map(e=>e.url)??[],[a]),c=me({from:n.compare_from,to:n.compare_to,urls:o}),l={...c,enabled:r&&!!c.enabled},d=le(l,t),f=!!ue(l,t),p=f&&d.isPlaceholderData?void 0:d.data,m=(0,x.useMemo)(()=>u(i.primary.data,p),[i.primary.data,p]),h=i.refetch,g=d.refetch,_=(0,x.useCallback)(async()=>{await Promise.all([h(),f?g():Promise.resolve()])},[h,g,f]);return{...i,comparisonRows:m,hasComparison:r&&m.hasComparison,isFetching:i.isFetching||d.isFetching,refetch:_}}var x;function S(){return(S=e((()=>{x=t(),te(),ve(),y(),ie(),ce(),fe()})))()}function je(){return ne()?.premium_analytics?.home_url||void 0}function C(){return(C=e((()=>{})))()}function Me(e,t){if(t&&e.startsWith(`/`)&&be(e,{allowRelative:!0}))try{return new URL(e,t).href}catch{return}}function Ne(e){try{return decodeURI(e)}catch{return e}}function w(e,t){return e.map(({url:e,requests:r,title:i})=>{let a=Me(e,t),o=Ne(e);return{id:e,label:i||(e===`/`?n(`Home page`,`jetpack-premium-analytics-pkg`):o),path:o,requests:r,...a?{href:a}:{}}})}var T,E;function Pe(){return(Pe=e((()=>{he(),r(),T=1e3,E={filenamePrefix:`ai-pages`,hasDateRange:!0,fetchItems:async e=>w(await ge({...e,limit:T})),toCsvRows:e=>e,getColumns:()=>[{label:n(`Page`,`jetpack-premium-analytics-pkg`),getValue:e=>e.label},{label:n(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.path},{label:n(`Requests`,`jetpack-premium-analytics-pkg`),getValue:e=>e.requests}]}})))()}var D,O;function k(){return(k=e((()=>{D=`_root_1lmof_1`,O={root:D}})))()}function Fe(){let{reportParams:e}=we(),t=je(),{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=Ae((0,j.useMemo)(()=>({...e,limit:10}),[e])),u=_e(e),d=u?void 0:r.rows,f=(0,j.useMemo)(()=>{let e=d??[];return w(e,t).map(({id:t,label:n,href:r,requests:i},a)=>({id:t,label:n,value:i,previousValue:e[a].previousValue,...r?{action:{kind:`link`,href:r}}:{}}))},[d,t]);oe({...!e.company&&{report:`ai-pages`},csv:{exporter:E,status:{isLoading:a,isError:s},rowCount:f.length}});let p=(0,j.useMemo)(()=>({label:n(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,M.jsx)(`div`,{className:O.root,children:(0,M.jsx)(Ee,{rows:f,status:{isLoading:a,isFetching:o,isError:s&&!f.length,hasComparison:i,refetch:l},error:Se(c,{retryDescription:n(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:u?{description:n(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:p})})}function A({attributes:e={},setError:t}){return(0,M.jsx)(l,{attributes:e,setError:t,children:(0,M.jsx)(Fe,{})})}var j,M;function N(){return(N=e((()=>{y(),C(),S(),Te(),a(),Pe(),xe(),se(),Ce(),r(),j=t(),k(),M=i()})))()}var P,F,I,L,R,z,B,V;function Ie(){return(Ie=e((()=>{P=`ai-traffic/top-ai-pages`,F=`jpa/page`,I=`Top pages by AI bot requests`,L=`The pages AI bots requested the most.`,R={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},z=`traffic`,B=`framed`,V={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:B}})))()}function H(e,t=!1){return(0,U.jsx)(A,{attributes:{reportParams:v(t,e)}})}function Le(e){return(0,U.jsx)(A,{...e})}var U,Re,W,G,ze,K,q,J,Y,X,Z,Q,Be;function $(){return($=e((()=>{re(),ee(),_(),g(),o(),Oe(),ke(),N(),Ie(),U=i(),c(),De(),Re=`storybook/top-ai-pages`,W=`stats/ua-queries`,G=h(V),ze={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:A,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},K={render:()=>H(`last-30-days`),decorators:[p]},q={render:()=>H(`last-30-days`,!0),decorators:[p]},J={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(b(W,`loading`),()=>b(W,null))},Y={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(b(W,`error`),()=>b(W,null))},X={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(b(W,`error-retryable`),()=>b(W,null))},Z={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(b(W,`empty`),()=>b(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(m,{...e,widgetType:G,renderModule:Re,renderComponent:Le,attributes:{reportParams:v(!1)}}),args:d,argTypes:f},Be=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,Be as __namedExportsOrder,ze as default};