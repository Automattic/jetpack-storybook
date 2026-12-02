import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Tn as s,er as c,f as l,ft as u,pr as ee,t as d,ut as f}from"./src-BpypvCut.js";import{_ as p,t as m}from"./src-CFLkDNMV.js";import{i as h,t as g}from"./src-DZw8xHjI.js";import{B as _,Et as v,K as y,Xt as b,u as x}from"./charts-provider-BUC5a8bk.js";import{t as S}from"./widget-state-wTybhETb.js";import{i as te}from"./with-story-router-DI9eTYe4.js";import{n as ne}from"./chart-tooltip-BxRR_To_.js";import{t as re}from"./metric-with-comparison-B5P7YNkY.js";import{t as ie}from"./stacked-area-chart-Cf8Hyey-.js";import{n as ae,r as oe}from"./register-report-mocks-QIWJoSRf.js";import{o as se}from"./metric-tabs-chart-skeleton-8eGRgoH_.js";import{n as ce,r as le,t as ue}from"./src-DR8G4nb0.js";import{c as de,d as fe,i as C,l as pe,o as me,r as he,s as ge,u as _e}from"./with-widget-canvas-DWh_q5pF.js";import{n as ve,t as ye}from"./register-stats-mocks-DHYX95th.js";import{n as be,t as w}from"./force-stats-mock-state-B--aLOdy.js";var T,E,D,O,k,A,j,M,N,xe=e((()=>{T=`_root_1kn5d_1`,E=`_body_1kn5d_9`,D=`_totals_1kn5d_17`,O=`_totalItem_1kn5d_27`,k=`_total_1kn5d_17`,A=`_label_1kn5d_58`,j=`_share_1kn5d_65`,M=`_chart_1kn5d_70`,N={root:T,body:E,totals:D,totalItem:O,total:k,label:A,share:j,chart:M}})),P,Se,Ce=e((()=>{ue(),P=[`hour`,`day`,`week`,`month`],Se={attributes:[{...ce(),elements:le(P)}],example:{attributes:{}}}}));function we(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Te(e,t){let n=ee(),r=l({...e,interval:t},P,n),i=(0,F.useMemo)(()=>({...e,period:r}),[e,r]),a=u(i),{primary:o,comparison:c,timezone:d,isLoading:m,isFetching:h,isError:g,error:_,refetch:v}=f(i),y=o.data,b=c.data,x=(0,F.useMemo)(()=>{let e=we(),t=y?.summary,n=s.reduce((e,n)=>e+(t?.[n]??0),0);return s.map(r=>{let i=t?.[r]??0,a=(y?.data??[]).flatMap(e=>{let t=p(e.date_start,d),n=p(e.date_end,d);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:Ee}:{}},previousTotal:b?b.summary[r]??0:null}})},[y,b,d]),S=x.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:x,period:r,isLoading:m,isFetching:h,isError:g&&!y?.data.length,isEmpty:a||!m&&!S,isRangeTooLong:a,error:_,refetch:v}}var F,Ee,De=e((()=>{d(),m(),a(),F=t(n(),1),Ce(),Ee=`var(--a8c-charts-color-trend-down)`}));function Oe({source:e,indicatorStyle:t,chartType:n,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,L.useCallback)(()=>s(e.key),[s,e.key]);return(0,R.jsx)(`li`,{className:N.totalItem,children:(0,R.jsxs)(`button`,{type:`button`,className:N.total,"aria-pressed":a,onClick:c,children:[(0,R.jsxs)(`span`,{className:N.label,children:[(0,R.jsx)(ne,{indicatorType:n===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,R.jsx)(re,{value:e.total,previousValue:e.previousTotal,dataFormat:v,fontSize:`2xl`,wrap:`wrap`}),e.share!==null&&(0,R.jsx)(`span`,{className:N.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),h(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function ke({chartType:e,interval:t}){let{reportParams:n}=y(),{sources:r,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:u,error:ee,refetch:d}=Te(n,t),f=(0,L.useMemo)(()=>r.map(e=>e.series),[r]),p=x(f),[m,h]=(0,L.useState)(null),g=(0,L.useCallback)(e=>h(t=>t===e?null:e),[]),_=r.find(e=>e.key===m)?.label??null;return(0,R.jsx)(`div`,{className:N.root,children:(0,R.jsx)(S,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:b(ee,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:u?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,R.jsxs)(`div`,{className:N.body,children:[(0,R.jsx)(`ul`,{className:N.totals,children:r.map((t,n)=>(0,R.jsx)(Oe,{source:t,indicatorStyle:p[n],chartType:e,isPressed:t.key===m,isDimmed:m!==null&&t.key!==m,onToggle:g},t.key))}),e===`bar`?(0,R.jsx)(se,{className:N.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:_,dataFormat:v,tickResolution:a}):(0,R.jsx)(ie,{className:N.chart,series:f,dataFormat:v,tickResolution:a,emphasizedSeries:_})]})})})}function I({attributes:e={},setError:t}){return(0,R.jsx)(_,{attributes:e,setError:t,children:(0,R.jsx)(ke,{chartType:e?.chartType===`bar`?`bar`:`area`,interval:e.chartInterval})})}var L,R,Ae=e((()=>{g(),te(),a(),L=t(n(),1),xe(),De(),R=o()})),je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be=e((()=>{je=`ai-traffic/requests-by-source`,Me=`jpa/people`,Ne=`Requests by source`,Pe=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Fe={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab.`},Ie=`traffic`,Le=`framed`,Re=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],ze={name:je,icon:Me,title:Ne,description:Pe,help:Fe,category:Ie,presentation:Le,attributes:Re}}));function Ve({withComparison:e}){return(0,B.jsx)(I,{attributes:{reportParams:c(e,`last-30-days`)}})}function z(e){return(0,B.jsx)(I,{attributes:{reportParams:c(!1,e)}})}function He(e){return(0,B.jsx)(I,{...e})}var B,Ue,V,We,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),_e(),ge(),he(),ae(),ye(),be(),Ae(),Ce(),Be(),B=o(),oe(),ve(),Ue=`storybook/requests-by-source`,V=`stats/ua-queries`,We=me(ze,Se),H={control:`boolean`,description:`Include previous-period comparison report params.`},U={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:I,tags:[`autodocs`],argTypes:{withComparison:H},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:Ve,args:{withComparison:!1},decorators:[C]},G={render:Ve,args:{withComparison:!0},decorators:[C]},K={render:()=>z(`today`),decorators:[C]},q={render:()=>(0,B.jsx)(I,{attributes:{reportParams:c(!1,`last-30-days`),chartType:`bar`}}),decorators:[C]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[C],beforeEach:()=>(w(V,`loading`),()=>w(V,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[C],beforeEach:()=>(w(V,`error`),()=>w(V,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[C],beforeEach:()=>(w(V,`error-retryable`),()=>w(V,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[C],beforeEach:()=>(w(V,`empty`),()=>w(V,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,B.jsx)(pe,{...t,widgetType:We,renderModule:Ue,renderComponent:He,attributes:{reportParams:c(e)}}),args:{...de,withComparison:!0},argTypes:{...fe,withComparison:H}},$=[`Default`,`WithComparison`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,W as Default,Z as Empty,Y as Error,X as ErrorRetryable,K as Hourly,J as Loading,Q as WidgetDashboardWithWidget,G as WithComparison,$ as __namedExportsOrder,U as default};