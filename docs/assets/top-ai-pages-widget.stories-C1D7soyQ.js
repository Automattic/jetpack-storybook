import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{a}from"./utils-QS1zDkCV.js";import{d as o,n as s,p as c,r as l,u}from"./register-report-mocks-MSNl4DMW.js";import{S as d,c as f,d as p,i as m,o as h,p as g,r as _,s as ee,u as te,x as ne}from"./with-widget-canvas-BVMha08k.js";import{Q as re,et as ie,i as ae,r as oe}from"./use-site-day-B6PpAG5V.js";import{n as se,t as ce}from"./use-report-actions-CZxDEATL.js";import{n as le,r as ue,t as de}from"./use-stats-query-wH86FxmO.js";import{i as fe,n as pe}from"./use-stats-report-Bw3nTBev.js";import{C as me,S as he,_ as ge,b as v,f as _e,x as ve}from"./fetch-stats-report-rows-32DTEvFq.js";import{i as ye,s as be}from"./edge-window-Cn-_Fic0.js";import{n as xe}from"./safe-http-url-BRucu7rO.js";import{n as Se,t as Ce}from"./describe-error-C4T09vy2.js";import{n as we,r as Te}from"./context-CCSOLDMa.js";import{n as Ee,t as De}from"./leaderboard-2Huyw_ba.js";import{n as Oe,t as ke}from"./register-stats-mocks-CNVmR7c3.js";import{n as Ae,t as y}from"./force-stats-mock-state-CHEVXftm.js";function je(e,t){let n=be(e),r=oe(n),i=fe(me,c(n),`top-ai-urls`,t),a=i.primary.isPlaceholderData?void 0:i.primary.data,o=(0,b.useMemo)(()=>a?.data.map(e=>e.url)??[],[a]),s=he({from:n.compare_from,to:n.compare_to,urls:o}),l={...s,enabled:r&&!!s.enabled},u=ue(l,t),f=!!de(l,t),p=f&&u.isPlaceholderData?void 0:u.data,m=(0,b.useMemo)(()=>d(i.primary.data,p),[i.primary.data,p]),h=i.refetch,g=u.refetch,_=(0,b.useCallback)(async()=>{await Promise.all([h(),f?g():Promise.resolve()])},[h,g,f]);return{...i,comparisonRows:m,hasComparison:r&&m.hasComparison,isFetching:i.isFetching||u.isFetching,refetch:_}}var b;function x(){return(x=e((()=>{b=t(),ne(),ye(),v(),ae(),le(),pe()})))()}function Me(){return a()?.premium_analytics?.home_url||void 0}function S(){return(S=e((()=>{})))()}function Ne(e,t){if(t&&e.startsWith(`/`)&&xe(e,{allowRelative:!0}))try{return new URL(e,t).href}catch{return}}function Pe(e){try{return decodeURI(e)}catch{return e}}function C(e,t){return e.map(({url:e,requests:r,title:i})=>{let a=Ne(e,t),o=Pe(e);return{id:e,label:i||(e===`/`?n(`Home page`,`jetpack-premium-analytics-pkg`):o),path:o,requests:r,...a?{href:a}:{}}})}var w,T;function E(){return(E=e((()=>{ge(),r(),w=1e3,T={filenamePrefix:`ai-pages`,hasDateRange:!0,fetchItems:async e=>C(await _e({...e,limit:w})),toCsvRows:e=>e,getColumns:()=>[{label:n(`Page`,`jetpack-premium-analytics-pkg`),getValue:e=>e.label},{label:n(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.path},{label:n(`Requests`,`jetpack-premium-analytics-pkg`),getValue:e=>e.requests}]}})))()}var D,O;function k(){return(k=e((()=>{D=`_root_1lmof_1`,O={root:D}})))()}function Fe(){let{reportParams:e}=Te(),t=Me(),{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=je((0,j.useMemo)(()=>({...e,limit:10}),[e])),u=ve(e),d=u?void 0:r.rows,f=(0,j.useMemo)(()=>{let e=d??[];return C(e,t).map(({id:t,label:n,href:r,requests:i},a)=>({id:t,label:n,value:i,previousValue:e[a].previousValue,...r?{action:{kind:`link`,href:r}}:{}}))},[d,t]);se({...!e.company&&{report:`ai-pages`},csv:{exporter:T,status:{isLoading:a,isError:s},rowCount:f.length}});let p=(0,j.useMemo)(()=>({label:n(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,M.jsx)(`div`,{className:O.root,children:(0,M.jsx)(De,{rows:f,status:{isLoading:a,isFetching:o,isError:s&&!f.length,hasComparison:i,refetch:l},error:Ce(c,{retryDescription:n(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:u?{description:n(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:p})})}function A({attributes:e={},setError:t}){return(0,M.jsx)(u,{attributes:e,setError:t,children:(0,M.jsx)(Fe,{})})}var j,M;function N(){return(N=e((()=>{v(),S(),x(),Ee(),o(),E(),Se(),ce(),we(),r(),j=t(),k(),M=i()})))()}var P,F,I,L,R,z,B,V;function Ie(){return(Ie=e((()=>{P=`ai-traffic/top-ai-pages`,F=`jpa/page`,I=`Top pages by AI bot requests`,L=`The pages AI bots requested the most.`,R={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},z=`traffic`,B=`framed`,V={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:B}})))()}function H(e,t=!1){return(0,U.jsx)(A,{attributes:{reportParams:re(t,e)}})}function Le(e){return(0,U.jsx)(A,{...e})}var U,Re,W,G,ze,K,q,J,Y,X,Z,Q,Be;function $(){return($=e((()=>{ie(),p(),ee(),_(),s(),ke(),Ae(),N(),Ie(),U=i(),l(),Oe(),Re=`storybook/top-ai-pages`,W=`stats/ua-queries`,G=h(V),ze={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:A,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},K={render:()=>H(`last-30-days`),decorators:[m]},q={render:()=>H(`last-30-days`,!0),decorators:[m]},J={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(y(W,`loading`),()=>y(W,null))},Y={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(y(W,`error`),()=>y(W,null))},X={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(y(W,`error-retryable`),()=>y(W,null))},Z={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(y(W,`empty`),()=>y(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(te,{...e,widgetType:G,renderModule:Re,renderComponent:Le,attributes:{reportParams:re(!1)}}),args:f,argTypes:g},Be=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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