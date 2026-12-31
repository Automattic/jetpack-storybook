import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{a}from"./utils-QS1zDkCV.js";import{d as o,n as s,p as c,r as l,u}from"./register-report-mocks-n8QjDvuQ.js";import{S as d,c as f,d as p,i as m,o as h,p as g,r as ee,s as te,u as ne,x as re}from"./with-widget-canvas-CGTYtz0V.js";import{f as ie,lt as ae,p as oe,st as se}from"./report-params-CK38_Zv7.js";import{n as ce,t as le}from"./use-report-actions-D0LZ2EPC.js";import{n as ue,r as de,t as fe}from"./use-stats-query-Byoced9S.js";import{i as pe,n as me}from"./use-stats-report-DaWo7KvX.js";import{C as he,S as ge,_ as _e,b as _,f as ve,x as ye}from"./fetch-stats-report-rows-B7qg9b3H.js";import{n as be}from"./safe-http-url-BRucu7rO.js";import{n as xe,t as Se}from"./describe-error-ZQKJoaQ-.js";import{n as Ce,r as we}from"./context-CCSOLDMa.js";import{n as Te,t as Ee}from"./leaderboard-uFQnvcO2.js";import{n as De,t as Oe}from"./register-stats-mocks-THtiHKyb.js";import{n as ke,t as v}from"./force-stats-mock-state-DV2tedLm.js";function Ae(e,t){let n=ie(e),r=pe(he,c(e),`top-ai-urls`,t),i=r.primary.isPlaceholderData?void 0:r.primary.data,a=(0,y.useMemo)(()=>i?.data.map(e=>e.url)??[],[i]),o=ge({from:e.compare_from,to:e.compare_to,urls:a}),s={...o,enabled:n&&!!o.enabled},l=de(s,t),u=!!fe(s,t),f=u&&l.isPlaceholderData?void 0:l.data,p=(0,y.useMemo)(()=>d(r.primary.data,f),[r.primary.data,f]),m=r.refetch,h=l.refetch,g=(0,y.useCallback)(async()=>{await Promise.all([m(),u?h():Promise.resolve()])},[m,h,u]);return{...r,comparisonRows:p,hasComparison:n&&p.hasComparison,isFetching:r.isFetching||l.isFetching,refetch:g}}var y;function b(){return(b=e((()=>{y=t(),re(),_(),oe(),ue(),me()})))()}function je(){return a()?.premium_analytics?.home_url||void 0}function x(){return(x=e((()=>{})))()}function Me(e,t){if(t&&e.startsWith(`/`)&&be(e,{allowRelative:!0}))try{return new URL(e,t).href}catch{return}}function Ne(e){try{return decodeURI(e)}catch{return e}}function S(e,t){return e.map(({url:e,requests:r,title:i})=>{let a=Me(e,t),o=Ne(e);return{id:e,label:i||(e===`/`?n(`Home page`,`jetpack-premium-analytics-pkg`):o),path:o,requests:r,...a?{href:a}:{}}})}var C,w;function T(){return(T=e((()=>{_e(),r(),C=1e3,w={filenamePrefix:`ai-pages`,hasDateRange:!0,fetchItems:async e=>S(await ve({...e,limit:C})),toCsvRows:e=>e,getColumns:()=>[{label:n(`Page`,`jetpack-premium-analytics-pkg`),getValue:e=>e.label},{label:n(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.path},{label:n(`Requests`,`jetpack-premium-analytics-pkg`),getValue:e=>e.requests}]}})))()}var E,D;function O(){return(O=e((()=>{E=`_root_1lmof_1`,D={root:E}})))()}function Pe(){let{reportParams:e}=we(),t=je(),{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=Ae((0,A.useMemo)(()=>({...e,limit:10}),[e])),u=ye(e),d=u?void 0:r.rows,f=(0,A.useMemo)(()=>{let e=d??[];return S(e,t).map(({id:t,label:n,href:r,requests:i},a)=>({id:t,label:n,value:i,previousValue:e[a].previousValue,...r?{action:{kind:`link`,href:r}}:{}}))},[d,t]);ce({...!e.company&&{report:`ai-pages`},csv:{exporter:w,status:{isLoading:a,isError:s},rowCount:f.length}});let p=(0,A.useMemo)(()=>({label:n(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,j.jsx)(`div`,{className:D.root,children:(0,j.jsx)(Ee,{rows:f,status:{isLoading:a,isFetching:o,isError:s&&!f.length,hasComparison:i,refetch:l},error:Se(c,{retryDescription:n(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:u?{description:n(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:p})})}function k({attributes:e={},setError:t}){return(0,j.jsx)(u,{attributes:e,setError:t,children:(0,j.jsx)(Pe,{})})}var A,j;function M(){return(M=e((()=>{_(),x(),b(),Te(),o(),T(),xe(),le(),Ce(),r(),A=t(),O(),j=i()})))()}var N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{N=`ai-traffic/top-ai-pages`,P=`jpa/page`,F=`Top pages by AI bot requests`,I=`The pages AI bots requested the most.`,L={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},R=`traffic`,z=`framed`,B={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z}})))()}function H(e,t=!1){return(0,U.jsx)(k,{attributes:{reportParams:se(t,e)}})}function Fe(e){return(0,U.jsx)(k,{...e})}var U,W,G,Ie,Le,K,q,J,Y,X,Z,Q,Re;function $(){return($=e((()=>{ae(),p(),te(),ee(),s(),Oe(),ke(),M(),V(),U=i(),l(),De(),W=`storybook/top-ai-pages`,G=`stats/ua-queries`,Ie=h(B),Le={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},K={render:()=>H(`last-30-days`),decorators:[m]},q={render:()=>H(`last-30-days`,!0),decorators:[m]},J={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(G,`loading`),()=>v(G,null))},Y={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(G,`error`),()=>v(G,null))},X={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(G,`error-retryable`),()=>v(G,null))},Z={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(G,`empty`),()=>v(G,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(ne,{...e,widgetType:Ie,renderModule:W,renderComponent:Fe,attributes:{reportParams:se(!1)}}),args:f,argTypes:g},Re=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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