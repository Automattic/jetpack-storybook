import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Kn as o}from"./build-module-Bt2eu7Jq.js";import{Hn as s,_t as c,ht as l,lr as u,o as d,v as f,wr as p}from"./src-DRtjFtRx.js";import{t as m}from"./src-CTwaDTRI.js";import{t as h,y as g}from"./src-DKu2-hms.js";import{t as _}from"./src-CjukizjR.js";import{Dt as v,Qt as y,R as b,W as x}from"./charts-provider-DanXAtIU.js";import{r as ee,t as te}from"./metric-tabs-chart-skeleton-2qWhmNJx.js";import{t as ne}from"./widget-state-Ye9balSa.js";import{n as re,r as ie}from"./register-report-mocks-AMb2y25o.js";import{c as ae,d as oe,i as S,l as se,o as ce,r as le,s as ue,u as de}from"./with-widget-canvas-DVK8V4Bn.js";import{n as fe,t as pe}from"./register-stats-mocks-bkkvfmjA.js";import{n as me,t as C}from"./force-stats-mock-state-DheRiUnk.js";var w,T,he=e((()=>{w=`_root_eyxqc_1`,T={root:w}}));function ge(){return[{key:`crawl`,label:r(`Crawl requests`,`jetpack-premium-analytics-pkg`),read:e=>e.ai},{key:`blocked`,label:r(`Blocked`,`jetpack-premium-analytics-pkg`),read:e=>e.blocked},{key:`total`,label:r(`Total attempts`,`jetpack-premium-analytics-pkg`),read:e=>e.ai+e.blocked}]}function _e(e){let t=p(e.from,e.to)<=D?`hour`:f(e.interval,s),n=(0,E.useMemo)(()=>({...e,period:t}),[e,t]),r=c(n),i=!!e.company,{primary:a,timezone:o,isLoading:u,isFetching:d,isError:m,error:h,refetch:_}=l(n,{enabled:i}),v=a.data,y=(0,E.useMemo)(()=>ge().map(({key:e,label:t,read:n})=>({key:e,label:t,value:v?n(v.summary):null,current:(v?.data??[]).flatMap(e=>{let t=g(e.date_start,o),r=g(e.date_end,o);return t?[{date:t,endDate:r,value:n(e)}]:[]})})),[v,o]),b=m&&!v?.data.length,x=y.some(e=>(e.value??0)>0);return{metrics:y,period:t,isLoading:u,isFetching:d,isError:i&&b,isEmpty:!i||r||!u&&!x,hasCompany:i,isRangeTooLong:r,error:i&&b?h:null,refetch:_}}var E,D,ve=e((()=>{d(),h(),i(),E=t(n(),1),D=2}));function ye({chartType:e}){let{reportParams:t}=x(),{metrics:n,period:i,isLoading:a,isFetching:s,isError:c,isEmpty:l,hasCompany:u,isRangeTooLong:d,error:f,refetch:p}=_e(t),m;return u?d&&(m={description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}):m={description:r(`Open an AI company to see its requests here.`,`jetpack-premium-analytics-pkg`)},(0,k.jsx)(o,{direction:`column`,className:T.root,children:(0,k.jsx)(ne,{isLoading:a,isFetching:s,isError:c,isEmpty:l,error:y(f,{retryDescription:r(`We couldn't load this company's requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:p}),empty:m,renderLoading:(0,k.jsx)(te,{}),children:(0,k.jsx)(ee,{metrics:n,dataFormat:v,chartType:e,groupLabel:r(`Request metric`,`jetpack-premium-analytics-pkg`),tickResolution:i})})})}function O({attributes:e={},setError:t}){return(0,k.jsx)(b,{attributes:e,setError:t,children:(0,k.jsx)(ye,{chartType:e.chartType??`line`})})}var k,be=e((()=>{m(),_(),i(),he(),ve(),k=a()})),A,j,M,N,P,F,I,L,R,xe=e((()=>{A=`ai-traffic/ai-company-summary`,j=`jpa/chart-bar`,M=`Summary`,N=`One AI company's crawl requests, blocked requests and total attempts over the selected period.`,P={content:`The requests from this company's bots that your site served, the requests it blocked, and the two together as total attempts. Pick one to chart it over the selected period. The figures include requests from this company's search crawler, if it has one, because the same crawl supplies its AI.`},F=`traffic`,I=`framed`,L=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],R={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I,attributes:L}}));function z(e=`last-30-days`,t=!1){return{...u(t,e),company:`openai`}}function B(e){return(0,V.jsx)(O,{attributes:{reportParams:z(e)}})}function Se(e){return(0,V.jsx)(O,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),de(),ue(),le(),re(),pe(),me(),be(),xe(),V=a(),ie(),fe(),H=`storybook/ai-company-summary`,U=`stats/ua-queries`,W=ce(R),G={title:`Packages/Premium Analytics/Widgets/AiCompanySummary`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Summary" widget of the AI company page. Totals one company's served crawl requests, blocked requests and total attempts, and charts the one picked over the page date range.`}}}},K={render:()=>B(`last-30-days`),decorators:[S]},q={render:()=>(0,V.jsx)(O,{attributes:{reportParams:z(),chartType:`bar`}}),decorators:[S]},J={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[S],beforeEach:()=>(C(U,`loading`),()=>C(U,null))},Y={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[S],beforeEach:()=>(C(U,`error`),()=>C(U,null))},X={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[S],beforeEach:()=>(C(U,`error-retryable`),()=>C(U,null))},Z={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[S],beforeEach:()=>(C(U,`empty`),()=>C(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(se,{...e,widgetType:W,renderModule:H,renderComponent:Se,attributes:{reportParams:z(`last-30-days`,!0)}}),args:{...ae},argTypes:{...oe}},$=[`Default`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <AiCompanySummaryRender attributes={{
    reportParams: companyParams(),
    chartType: 'bar'
  }} />,
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`The chart type setting swaps the line for bars.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`A period in which the company sent no requests gets the shared "no results" state.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: companyParams('last-30-days', true)
  }} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,K as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,G as default};