import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Mn as s,Sr as c,_ as ee,_t as l,ht as u,lr as d,o as f}from"./src-Cj1awuXV.js";import{_ as p,t as m}from"./src-CFLkDNMV.js";import{i as h,t as g}from"./src-r9LY4Z1I.js";import{t as _}from"./metric-with-comparison-CKrAJqJO.js";import{t as te}from"./src-CBF7yyJu.js";import{Dt as v,Qt as y,R as b,W as ne,tt as re}from"./charts-provider-Dl9pLrO_.js";import{n as ie}from"./chart-tooltip-Die7Qd_A.js";import{o as ae}from"./metric-tabs-chart-skeleton-CmRXk4EB.js";import{t as oe}from"./stacked-area-chart-BbfJejJ4.js";import{t as se}from"./widget-state-Ye9balSa.js";import{n as ce,r as le}from"./register-report-mocks-ZOAiOgwA.js";import{n as ue,r as de,t as fe}from"./src-B_EhxmCu.js";import{c as pe,d as me,i as x,l as he,o as ge,r as _e,s as ve,u as ye}from"./with-widget-canvas-DNoTGpym.js";import{n as be,t as xe}from"./register-stats-mocks-bkkvfmjA.js";import{n as Se,t as S}from"./force-stats-mock-state-DTmTl8st.js";var C,w,T,E,D,O,k,A,j,M,N,Ce=e((()=>{C=`_root_o9jwe_1`,w=`_body_o9jwe_9`,T=`_totals_o9jwe_17`,E=`_totalItem_o9jwe_27`,D=`_total_o9jwe_17`,O=`_label_o9jwe_58`,k=`_share_o9jwe_65`,A=`_chartArea_o9jwe_70`,j=`_figure_o9jwe_87`,M=`_chart_o9jwe_70`,N={root:C,body:w,totals:T,totalItem:E,total:D,label:O,share:k,chartArea:A,figure:j,chart:M}})),P,we,Te=e((()=>{fe(),P=[`hour`,`day`,`week`,`month`],we={attributes:[{...ue(),elements:de(P)}],example:{attributes:{}}}}));function Ee(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function De(e,t){let n=c(),r=ee({...e,interval:t},P,n),i=(0,F.useMemo)(()=>({...e,period:r}),[e,r]),a=l(i),{primary:o,comparison:d,timezone:f,isLoading:m,isFetching:h,isError:g,error:_,refetch:te}=u(i),v=o.data,y=d.data,b=(0,F.useMemo)(()=>{let e=Ee(),t=v?.summary,n=s.reduce((e,n)=>e+(t?.[n]??0),0);return s.map(r=>{let i=t?.[r]??0,a=(v?.data??[]).flatMap(e=>{let t=p(e.date_start,f),n=p(e.date_end,f);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:Oe}:{}},previousTotal:y?y.summary[r]??0:null}})},[v,y,f]),ne=b.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:b,period:r,isLoading:m,isFetching:h,isError:g&&!v?.data.length,isEmpty:a||!m&&!ne,isRangeTooLong:a,error:_,refetch:te}}var F,Oe,ke=e((()=>{f(),m(),a(),F=t(n(),1),Te(),Oe=`var(--a8c-charts-color-trend-down)`}));function Ae({source:e,indicatorStyle:t,chartType:n,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,L.useCallback)(()=>s(e.key),[s,e.key]);return(0,R.jsx)(`li`,{className:N.totalItem,children:(0,R.jsxs)(`button`,{type:`button`,className:N.total,"aria-pressed":a,onClick:c,children:[(0,R.jsxs)(`span`,{className:N.label,children:[(0,R.jsx)(ie,{indicatorType:n===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,R.jsx)(_,{value:e.total,previousValue:e.previousTotal,dataFormat:v,fontSize:`2xl`,wrap:`wrap`,className:N.figure}),e.share!==null&&(0,R.jsx)(`span`,{className:N.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),h(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function je({chartType:e,interval:t}){let{reportParams:n}=ne(),{sources:r,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:ee,isRangeTooLong:l,error:u,refetch:d}=De(n,t),f=(0,L.useMemo)(()=>r.map(e=>e.series),[r]),p=re(f),[m,h]=(0,L.useState)(null),g=(0,L.useCallback)(e=>h(t=>t===e?null:e),[]),_=r.find(e=>e.key===m)?.label??null;return(0,R.jsx)(`div`,{className:N.root,children:(0,R.jsx)(se,{isLoading:o,isFetching:s,isError:c,isEmpty:ee,error:y(u,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:l?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,R.jsxs)(`div`,{className:N.body,children:[(0,R.jsx)(`ul`,{className:N.totals,children:r.map((t,n)=>(0,R.jsx)(Ae,{source:t,indicatorStyle:p[n],chartType:e,isPressed:t.key===m,isDimmed:m!==null&&t.key!==m,onToggle:g},t.key))}),(0,R.jsx)(`div`,{className:N.chartArea,children:e===`bar`?(0,R.jsx)(ae,{className:N.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:_,dataFormat:v,tickResolution:a,compactWhenShort:!0}):(0,R.jsx)(oe,{className:N.chart,series:f,dataFormat:v,tickResolution:a,emphasizedSeries:_,compactWhenShort:!0})})]})})})}function I({attributes:e={},setError:t}){return(0,R.jsx)(b,{attributes:e,setError:t,children:(0,R.jsx)(je,{chartType:e?.chartType===`bar`?`bar`:`area`,interval:e.chartInterval})})}var L,R,Me=e((()=>{g(),te(),a(),L=t(n(),1),Ce(),ke(),R=o()})),Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He=e((()=>{Ne=`ai-traffic/requests-by-source`,Pe=`jpa/people`,Fe=`Requests by source`,Ie=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Le={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab. AI bots does not include search engine crawlers, such as Googlebot or Bingbot. They count as Other bots.`},Re=`traffic`,ze=`framed`,Be=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ve={name:Ne,icon:Pe,title:Fe,description:Ie,help:Le,category:Re,presentation:ze,attributes:Be}}));function Ue({withComparison:e}){return(0,B.jsx)(I,{attributes:{reportParams:d(e,`last-30-days`)}})}function z(e){return(0,B.jsx)(I,{attributes:{reportParams:d(!1,e)}})}function We(e){return(0,B.jsx)(I,{...e})}var B,Ge,V,H,U,Ke,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{f(),ye(),ve(),_e(),ce(),xe(),Se(),Me(),Te(),He(),B=o(),le(),be(),Ge=`storybook/requests-by-source`,V=`stats/ua-queries`,H=ge(Ve,we),U={control:`boolean`,description:`Include previous-period comparison report params.`},Ke={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:I,tags:[`autodocs`],argTypes:{withComparison:U},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:Ue,args:{withComparison:!1},decorators:[x]},G={render:Ue,args:{withComparison:!0},decorators:[x]},K={render:()=>z(`today`),decorators:[x]},q={render:()=>(0,B.jsx)(I,{attributes:{reportParams:d(!1,`last-30-days`),chartType:`bar`}}),decorators:[x]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`loading`),()=>S(V,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`error`),()=>S(V,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`error-retryable`),()=>S(V,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`empty`),()=>S(V,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,B.jsx)(he,{...t,widgetType:H,renderModule:Ge,renderComponent:We,attributes:{reportParams:d(e)}}),args:{...pe,withComparison:!0},argTypes:{...me,withComparison:U}},$=[`Default`,`WithComparison`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderRequestsBySource,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas]
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderRequestsBySource,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`With the comparison on, each total shows its change against the comparison period.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('today'),
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`A single day is drawn by the hour, the only bucket it allows.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <RequestsBySourceRender attributes={{
    reportParams: getDefaultQueryParams(false, 'last-30-days'),
    chartType: 'bar'
  }} />,
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`The chart type setting swaps the stacked areas for stacked bars.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
  render: ({
    withComparison,
    ...args
  }) => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: getDefaultQueryParams(withComparison)
  }} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: WITH_COMPARISON_ARG_TYPE
  }
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,W as Default,Z as Empty,Y as Error,X as ErrorRetryable,K as Hourly,J as Loading,Q as WidgetDashboardWithWidget,G as WithComparison,$ as __namedExportsOrder,Ke as default};