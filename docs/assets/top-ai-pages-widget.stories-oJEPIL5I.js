import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Ot as ee,T as te,fr as o,o as s,wt as ne}from"./src-OEhnwioi.js";import{O as re,et as ie,k as ae,t as c}from"./src-BZy2H9md.js";import"./constants-CAl34LYq.js";import{Qt as l,R as u,W as d,m as f}from"./charts-provider-BD19F2AC.js";import{n as p,r as m}from"./register-report-mocks-C-Lg8sPF.js";import{c as h,d as g,i as _,l as v,o as y,r as b,s as oe,u as se}from"./with-widget-canvas-dyuplXn-.js";import{n as x,t as ce}from"./register-stats-mocks-DvpNEgnc.js";import{n as le,t as S}from"./force-stats-mock-state-CYo-eVIX.js";var C,w,ue=e((()=>{C=`_root_1lmof_1`,w={root:C}}));function T(){let{reportParams:e}=d(),t=te(),{comparisonRows:n,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:u}=ne((0,D.useMemo)(()=>({...e,limit:10}),[e])),p=ee(e),m=p?void 0:n.rows,h=(0,D.useMemo)(()=>{let e=m??[];return ae(e,t).map(({id:t,label:n,href:r,requests:i},a)=>({id:t,label:n,value:i,previousValue:e[a].previousValue,...r?{action:{kind:`link`,href:r}}:{}}))},[m,t]);f({...!e.company&&{report:`ai-pages`},csv:{exporter:re,status:{isLoading:a,isError:s},rowCount:h.length}});let g=(0,D.useMemo)(()=>({label:r(`Pages`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]);return(0,O.jsx)(`div`,{className:w.root,children:(0,O.jsx)(ie,{rows:h,status:{isLoading:a,isFetching:o,isError:s&&!h.length,hasComparison:i,refetch:u},error:l(c,{retryDescription:r(`We couldn't load the pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:p?{description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:g})})}function E({attributes:e={},setError:t}){return(0,O.jsx)(u,{attributes:e,setError:t,children:(0,O.jsx)(T,{})})}var D,O,k=e((()=>{s(),c(),i(),D=t(n(),1),ue(),O=a()})),A,j,M,N,P,F,I,L,R=e((()=>{A=`ai-traffic/top-ai-pages`,j=`jpa/page`,M=`Top pages by AI bot requests`,N=`The pages AI bots requested the most.`,P={content:`The pages AI bots requested most over the selected period. Visits from people who followed a link in an AI app are not counted here.`},F=`traffic`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}}));function z(e,t=!1){return(0,V.jsx)(E,{attributes:{reportParams:o(t,e)}})}function B(e){return(0,V.jsx)(E,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{s(),se(),oe(),b(),p(),ce(),le(),k(),R(),V=a(),m(),x(),H=`storybook/top-ai-pages`,U=`stats/ua-queries`,W=y(L),G={title:`Packages/Premium Analytics/Widgets/TopAiPages`,component:E,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Top pages by AI bot requests" widget of the AI tab. Ranks the URLs AI bots requested most in the dashboard date range, each linking to its page.`}}}},K={render:()=>z(`last-30-days`),decorators:[_]},q={render:()=>z(`last-30-days`,!0),decorators:[_]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(S(U,`loading`),()=>S(U,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(S(U,`error`),()=>S(U,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(S(U,`error-retryable`),()=>S(U,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(S(U,`empty`),()=>S(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(v,{...e,widgetType:W,renderModule:H,renderComponent:B,attributes:{reportParams:o(!1)}}),args:h,argTypes:g},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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