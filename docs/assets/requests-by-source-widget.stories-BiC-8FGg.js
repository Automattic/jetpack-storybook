import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{n as o,t as s}from"./clsx-DtTNkXd0.js";import{t as c}from"./jsx-runtime-CFwixLRt.js";import{Gn as l,_n as u,ct as d,kn as f,or as ee,p,t as m,ut as h}from"./src-5RiygVm-.js";import{_ as g,t as te}from"./src-CFLkDNMV.js";import{i as _,t as v}from"./src-DZw8xHjI.js";import{Jt as y,R as ne,W as re,u as ie,wt as b}from"./charts-provider-B8DtV-x4.js";import{t as ae}from"./widget-state-CZ3hQTxN.js";import{i as oe}from"./with-story-router-DZSFp9TD.js";import{n as se}from"./chart-tooltip-BwYYSsCm.js";import{t as ce}from"./metric-with-comparison-Bw59mB6R.js";import{t as le}from"./chart-emphasis-DodH8vir.js";import{t as ue}from"./stacked-area-chart-D72irctv.js";import{n as de,r as fe}from"./register-report-mocks-C8vGiTw_.js";import{o as pe}from"./metric-tabs-chart-skeleton-ChnbqENI.js";import{a as me,c as he,i as x,l as ge,o as _e,r as ve,s as ye,u as be}from"./with-widget-canvas-Ch1zSwG9.js";import{n as xe,t as Se}from"./register-stats-mocks-BAB5wtHi.js";import{n as Ce,t as S}from"./force-stats-mock-state-Bf3zaL0m.js";var C,w,T,E,D,O,k,A,j,M,N,we=e((()=>{C=`_root_y9x5l_1`,w=`_body_y9x5l_9`,T=`_totals_y9x5l_17`,E=`_totalItem_y9x5l_27`,D=`_total_y9x5l_17`,O=`_marker_y9x5l_59`,k=`_isDimmed_y9x5l_63`,A=`_label_y9x5l_76`,j=`_share_y9x5l_83`,M=`_chart_y9x5l_88`,N={root:C,body:w,totals:T,totalItem:E,total:D,marker:O,isDimmed:k,label:A,share:j,chart:M}}));function Te(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Ee(e){let t=ee(e.from,e.to)<=F?`hour`:p(e.interval,f),n=(0,P.useMemo)(()=>({...e,period:t}),[e,t]),r=h(n),{primary:i,comparison:a,timezone:o,isLoading:s,isFetching:c,isError:l,error:m,refetch:te}=d(n),_=i.data,v=a.data,y=(0,P.useMemo)(()=>{let e=Te(),t=_?.summary,n=u.reduce((e,n)=>e+(t?.[n]??0),0);return u.map(r=>{let i=t?.[r]??0,a=(_?.data??[]).flatMap(e=>{let t=g(e.date_start,o),n=g(e.date_end,o);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:De}:{}},previousTotal:v?v.summary[r]??0:null}})},[_,v,o]),ne=y.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:y,period:t,isLoading:s,isFetching:c,isError:l&&!_?.data.length,isEmpty:r||!s&&!ne,isRangeTooLong:r,error:m,refetch:te}}var P,F,De,Oe=e((()=>{m(),te(),a(),P=t(n(),1),F=2,De=`var(--a8c-charts-color-trend-down)`}));function ke({source:e,indicatorStyle:t,chartType:n,isPressed:a,isDimmed:o,onToggle:c}){let l=(0,L.useCallback)(()=>c(e.key),[c,e.key]);return(0,R.jsx)(`li`,{className:N.totalItem,children:(0,R.jsxs)(`button`,{type:`button`,className:N.total,"aria-pressed":a,onClick:l,children:[(0,R.jsxs)(`span`,{className:N.label,children:[(0,R.jsx)(`span`,{className:s(N.marker,{[N.isDimmed]:o}),children:(0,R.jsx)(se,{indicatorType:n===`bar`?`rect`:`line`,style:t})}),e.label]}),(0,R.jsx)(ce,{value:e.total,previousValue:e.previousTotal,dataFormat:b,fontSize:`2xl`,wrap:`wrap`}),e.share!==null&&(0,R.jsx)(`span`,{className:N.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),_(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function Ae({chartType:e}){let{reportParams:t}=re(),{sources:n,period:r,isLoading:a,isFetching:o,isError:s,isEmpty:c,isRangeTooLong:l,error:u,refetch:d}=Ee(t),f=(0,L.useMemo)(()=>n.map(e=>e.series),[n]),ee=ie(f),[p,m]=(0,L.useState)(null),h=(0,L.useCallback)(e=>m(t=>t===e?null:e),[]),g=n.findIndex(e=>e.key===p);return(0,R.jsx)(`div`,{className:N.root,children:(0,R.jsx)(ae,{isLoading:a,isFetching:o,isError:s,isEmpty:c,error:y(u,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:l?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,R.jsxs)(`div`,{className:N.body,children:[(0,R.jsx)(`ul`,{className:N.totals,style:je,children:n.map((t,n)=>(0,R.jsx)(ke,{source:t,indicatorStyle:ee[n],chartType:e,isPressed:n===g,isDimmed:g!==-1&&n!==g,onToggle:h},t.key))}),e===`bar`?(0,R.jsx)(pe,{className:N.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:n[g]?.label??null,dataFormat:b,tickResolution:r}):(0,R.jsx)(ue,{className:N.chart,series:f,dataFormat:b,tickResolution:r,emphasizedIndex:g===-1?null:g})]})})})}function I({attributes:e={},setError:t}){return(0,R.jsx)(ne,{attributes:e,setError:t,children:(0,R.jsx)(Ae,{chartType:e?.chartType===`bar`?`bar`:`area`})})}var L,R,je,Me=e((()=>{v(),oe(),a(),o(),L=t(n(),1),we(),Oe(),R=c(),je={"--dimmed-series-opacity":le}})),Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He=e((()=>{Ne=`ai-traffic/requests-by-source`,Pe=`jpa/people`,Fe=`Requests by source`,Ie=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Le={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab.`},Re=`traffic`,ze=`framed`,Be=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ve={name:Ne,icon:Pe,title:Fe,description:Ie,help:Le,category:Re,presentation:ze,attributes:Be}}));function Ue({withComparison:e}){return(0,B.jsx)(I,{attributes:{reportParams:l(e,`last-30-days`)}})}function z(e){return(0,B.jsx)(I,{attributes:{reportParams:l(!1,e)}})}function We(e){return(0,B.jsx)(I,{...e})}var B,Ge,V,H,U,Ke,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{m(),ge(),_e(),ve(),de(),Se(),Ce(),Me(),He(),B=c(),fe(),xe(),Ge=`storybook/requests-by-source`,V=`stats/ua-queries`,H=me(Ve),U={control:`boolean`,description:`Include previous-period comparison report params.`},Ke={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:I,tags:[`autodocs`],argTypes:{withComparison:U},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:Ue,args:{withComparison:!1},decorators:[x]},G={render:Ue,args:{withComparison:!0},decorators:[x]},K={render:()=>z(`today`),decorators:[x]},q={render:()=>(0,B.jsx)(I,{attributes:{reportParams:l(!1,`last-30-days`),chartType:`bar`}}),decorators:[x]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`loading`),()=>S(V,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`error`),()=>S(V,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`error-retryable`),()=>S(V,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(V,`empty`),()=>S(V,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,B.jsx)(he,{...t,widgetType:H,renderModule:Ge,renderComponent:We,attributes:{reportParams:l(e)}}),args:{...ye,withComparison:!0},argTypes:{...be,withComparison:U}},$=[`Default`,`WithComparison`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`A window of two days or fewer is drawn by the hour.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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