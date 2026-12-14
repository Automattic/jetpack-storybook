import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{a}from"./utils-QS1zDkCV.js";import{d as o,n as s,p as c,r as l,u}from"./register-report-mocks-DdlGHo5n.js";import{S as d,c as f,d as p,i as m,o as h,p as g,r as ee,s as te,u as ne,x as re}from"./with-widget-canvas-CSjuO8xR.js";import{Q as ie,et as ae,i as oe,r as se}from"./use-site-day-BitAU8Lh.js";import{n as ce,t as le}from"./use-report-actions-DFkqiFzh.js";import{n as ue,r as de,t as fe}from"./use-stats-query-DYdQH1W_.js";import{i as pe,n as me}from"./use-stats-report-CTXisV__.js";import{C as he,S as ge,_ as _e,b as _,f as ve,x as ye}from"./fetch-stats-report-rows-CD3eyBup.js";import{n as be}from"./safe-http-url-BRucu7rO.js";import{n as xe,t as Se}from"./describe-error-PDNJ_O5D.js";import{n as Ce,r as we}from"./context-CCSOLDMa.js";import{n as Te,t as Ee}from"./leaderboard-BuM-YoFs.js";import{n as De,t as Oe}from"./register-stats-mocks-B99eD5xh.js";import{n as ke,t as v}from"./force-stats-mock-state-CWm-M8xc.js";function Ae(e,t){let n=se(e),r=pe(he,c(e),`top-ai-urls`,t),i=r.primary.isPlaceholderData?void 0:r.primary.data,a=(0,y.useMemo)(()=>i?.data.map(e=>e.url)??[],[i]),o=ge({from:e.compare_from,to:e.compare_to,urls:a}),s={...o,enabled:n&&!!o.enabled},l=de(s,t),u=!!fe(s,t),f=u&&l.isPlaceholderData?void 0:l.data,p=(0,y.useMemo)(()=>d(r.primary.data,f),[r.primary.data,f]),m=r.refetch,h=l.refetch,g=(0,y.useCallback)(async()=>{await Promise.all([m(),u?h():Promise.resolve()])},[m,h,u]);return{...r,comparisonRows:p,hasComparison:n&&p.hasComparison,isFetching:r.isFetching||l.isFetching,refetch:g}}var y;function b(){return(b=e((()=>{y=t(),re(),_(),oe(),ue(),me()})))()}function je(){return a()?.premium_analytics?.home_url||void 0}function x(){return(x=e((()=>{})))()}function Me(e,t){if(t&&e.startsWith(`/`)&&be(e,{allowRelative:!0}))try{return new URL(e,t).href}catch{return}}function Ne(e){try{return decodeURI(e)}catch{return e}}function S(e,t){return e.map(({url:e,requests:r,title:i})=>{let a=Me(e,t),o=Ne(e);return{id:e,label:i||(e===`/`?n(`Home page`,`jetpack-premium-analytics-pkg`):o),path:o,requests:r,...a?{href:a}:{}}})}var C,w;function Pe(){return(Pe=e((()=>{_e(),r(),C=1e3,w={filenamePrefix:`ai-pages`,hasDateRange:!0,fetchItems:async e=>S(await ve({...e,limit:C})),toCsvRows:e=>e,getColumns:()=>[{label:n(`Page`,`jetpack-premium-analytics-pkg`),getValue:e=>e.label},{label:n(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.path},{label:n(`Requests`,`jetpack-premium-analytics-pkg`),getValue:e=>e.requests}]}})))()}var T,E;function D(){return(D=e((()=>{T=`_root_1lmof_1`,E={root:T}})))()}function Fe(){let{reportParams:e}=we(),t=je(),{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=Ae((0,k.useMemo)(()=>({...e,limit:10}),[e])),u=ye(e),d=u?void 0:r.rows,f=(0,k.useMemo)(()=>{let e=d??[];return S(e,t).map(({id:t,label:n,href:r,requests:i},a)=>({id:t,label:n,value:i,previousValue:e[a].previousValue,...r?{action:{kind:`link`,href:r}}:{}}))},[d,t]);ce({...!e.company&&{report:`ai-pages`},csv:{exporter:w,status:{isLoading:a,isError:s},rowCount:f.length}});let p=(0,k.useMemo)(()=>({label:n(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,A.jsx)(`div`,{className:E.root,children:(0,A.jsx)(Ee,{rows:f,status:{isLoading:a,isFetching:o,isError:s&&!f.length,hasComparison:i,refetch:l},error:Se(c,{retryDescription:n(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:u?{description:n(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:p})})}function O({attributes:e={},setError:t}){return(0,A.jsx)(u,{attributes:e,setError:t,children:(0,A.jsx)(Fe,{})})}var k,A;function j(){return(j=e((()=>{_(),x(),b(),Te(),o(),Pe(),xe(),le(),Ce(),r(),k=t(),D(),A=i()})))()}var M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{M=`ai-traffic/top-ai-pages`,N=`jpa/page`,P=`Top pages by AI bot requests`,F=`The pages AI bots requested the most.`,I={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},L=`traffic`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}})))()}function V(e,t=!1){return(0,H.jsx)(O,{attributes:{reportParams:ie(t,e)}})}function Ie(e){return(0,H.jsx)(O,{...e})}var H,U,W,G,Le,K,q,J,Y,X,Z,Q,Re;function $(){return($=e((()=>{ae(),p(),te(),ee(),s(),Oe(),ke(),j(),B(),H=i(),l(),De(),U=`storybook/top-ai-pages`,W=`stats/ua-queries`,G=h(z),Le={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},K={render:()=>V(`last-30-days`),decorators:[m]},q={render:()=>V(`last-30-days`,!0),decorators:[m]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(W,`loading`),()=>v(W,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(W,`error`),()=>v(W,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(W,`error-retryable`),()=>v(W,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(W,`empty`),()=>v(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(ne,{...e,widgetType:G,renderModule:U,renderComponent:Ie,attributes:{reportParams:ie(!1)}}),args:f,argTypes:g},Re=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,Re as __namedExportsOrder,Le as default};