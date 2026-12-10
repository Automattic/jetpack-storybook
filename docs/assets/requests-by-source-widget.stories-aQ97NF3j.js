import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Fn as s,Tr as c,b as ee,bt as l,fr as u,o as d,vt as f}from"./src-OEhnwioi.js";import{t as p,y as m}from"./src-Bz8yvGUy.js";import{i as h,t as g}from"./src-DSaLFnUZ.js";import{t as _}from"./metric-with-comparison-C1EP7ZUE.js";import{t as te}from"./src-Dhn1QEsw.js";import{Dt as v,Qt as y,R as b,W as ne,tt as re}from"./charts-provider-D7Fo4OfY.js";import{n as ie}from"./chart-tooltip-DLAW6eYD.js";import{o as ae}from"./metric-tabs-chart-skeleton-CkbCumb4.js";import{t as oe}from"./stacked-area-chart-CZjcrWcQ.js";import{t as se}from"./widget-state-qT-pZ5T0.js";import{n as ce,r as le}from"./register-report-mocks-C-Lg8sPF.js";import{n as ue,r as de,t as fe}from"./src-BZR5_3ti.js";import{c as pe,d as me,i as x,l as he,o as ge,r as _e,s as ve,u as ye}from"./with-widget-canvas-BjnJRkIm.js";import{n as be,t as xe}from"./register-stats-mocks-DvpNEgnc.js";import{n as Se,t as S}from"./force-stats-mock-state-CYo-eVIX.js";var C,w,T,E,D,O,k,A,j,Ce,M,we=e((()=>{C=`_root_o9jwe_1`,w=`_body_o9jwe_9`,T=`_totals_o9jwe_17`,E=`_totalItem_o9jwe_27`,D=`_total_o9jwe_17`,O=`_label_o9jwe_58`,k=`_share_o9jwe_65`,A=`_chartArea_o9jwe_70`,j=`_figure_o9jwe_87`,Ce=`_chart_o9jwe_70`,M={root:C,body:w,totals:T,totalItem:E,total:D,label:O,share:k,chartArea:A,figure:j,chart:Ce}})),N,Te,Ee=e((()=>{fe(),N=[`hour`,`day`,`week`,`month`],Te={attributes:[{...ue(),elements:de(N)}],example:{attributes:{}}}}));function De(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Oe(e,t){let n=c(),r=ee({...e,interval:t},N,n),i=(0,P.useMemo)(()=>({...e,period:r}),[e,r]),a=l(i),{primary:o,comparison:u,timezone:d,isLoading:p,isFetching:h,isError:g,error:_,refetch:te}=f(i),v=o.data,y=u.data,b=(0,P.useMemo)(()=>{let e=De(),t=v?.summary,n=s.reduce((e,n)=>e+(t?.[n]??0),0);return s.map(r=>{let i=t?.[r]??0,a=(v?.data??[]).flatMap(e=>{let t=m(e.date_start,d),n=m(e.date_end,d);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:ke}:{}},previousTotal:y?y.summary[r]??0:null}})},[v,y,d]),ne=b.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:b,period:r,isLoading:p,isFetching:h,isError:g&&!v?.data.length,isEmpty:a||!p&&!ne,isRangeTooLong:a,error:_,refetch:te}}var P,ke,Ae=e((()=>{d(),p(),a(),P=t(n(),1),Ee(),ke=`var(--a8c-charts-color-trend-down)`}));function je({source:e,indicatorStyle:t,chartType:n,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,I.useCallback)(()=>s(e.key),[s,e.key]);return(0,L.jsx)(`li`,{className:M.totalItem,children:(0,L.jsxs)(`button`,{type:`button`,className:M.total,"aria-pressed":a,onClick:c,children:[(0,L.jsxs)(`span`,{className:M.label,children:[(0,L.jsx)(ie,{indicatorType:n===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,L.jsx)(_,{value:e.total,previousValue:e.previousTotal,dataFormat:v,fontSize:`2xl`,wrap:`wrap`,className:M.figure}),e.share!==null&&(0,L.jsx)(`span`,{className:M.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),h(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function Me({chartType:e,interval:t}){let{reportParams:n}=ne(),{sources:r,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:ee,isRangeTooLong:l,error:u,refetch:d}=Oe(n,t),f=(0,I.useMemo)(()=>r.map(e=>e.series),[r]),p=re(f),[m,h]=(0,I.useState)(null),g=(0,I.useCallback)(e=>h(t=>t===e?null:e),[]),_=r.find(e=>e.key===m)?.label??null;return(0,L.jsx)(`div`,{className:M.root,children:(0,L.jsx)(se,{isLoading:o,isFetching:s,isError:c,isEmpty:ee,error:y(u,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:l?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,L.jsxs)(`div`,{className:M.body,children:[(0,L.jsx)(`ul`,{className:M.totals,children:r.map((t,n)=>(0,L.jsx)(je,{source:t,indicatorStyle:p[n],chartType:e,isPressed:t.key===m,isDimmed:m!==null&&t.key!==m,onToggle:g},t.key))}),(0,L.jsx)(`div`,{className:M.chartArea,children:e===`bar`?(0,L.jsx)(ae,{className:M.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:_,dataFormat:v,tickResolution:a,compactWhenShort:!0}):(0,L.jsx)(oe,{className:M.chart,series:f,dataFormat:v,tickResolution:a,emphasizedSeries:_,compactWhenShort:!0})})]})})})}function F({attributes:e={},setError:t}){return(0,L.jsx)(b,{attributes:e,setError:t,children:(0,L.jsx)(Me,{chartType:e?.chartType===`bar`?`bar`:`area`,interval:e.chartInterval})})}var I,L,Ne=e((()=>{g(),te(),a(),I=t(n(),1),we(),Ae(),L=o()})),Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue=e((()=>{Pe=`ai-traffic/requests-by-source`,Fe=`jpa/people`,Ie=`Requests by source`,Le=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Re={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab. AI bots does not include search engine crawlers, such as Googlebot or Bingbot. They count as Other bots.`},ze=`traffic`,Be=`framed`,Ve=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],He={name:Pe,icon:Fe,title:Ie,description:Le,help:Re,category:ze,presentation:Be,attributes:Ve}}));function We({withComparison:e}){return(0,z.jsx)(F,{attributes:{reportParams:u(e,`last-30-days`)}})}function R(e){return(0,z.jsx)(F,{attributes:{reportParams:u(!1,e)}})}function Ge(e){return(0,z.jsx)(F,{...e})}var z,Ke,B,V,H,qe,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),ye(),ve(),_e(),ce(),xe(),Se(),Ne(),Ee(),Ue(),z=o(),le(),be(),Ke=`storybook/requests-by-source`,B=`stats/ua-queries`,V=ge(He,Te),H={control:`boolean`,description:`Include previous-period comparison report params.`},qe={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:F,tags:[`autodocs`],argTypes:{withComparison:H},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},U={render:We,args:{withComparison:!1},decorators:[x]},W={render:We,args:{withComparison:!0},decorators:[x]},G={render:()=>R(`today`),decorators:[x]},K={render:({withComparison:e})=>(0,z.jsx)(F,{attributes:{reportParams:{...u(e,`last-30-days`),post_id:779}}}),args:{withComparison:!1},decorators:[x]},q={render:()=>(0,z.jsx)(F,{attributes:{reportParams:u(!1,`last-30-days`),chartType:`bar`}}),decorators:[x]},J={render:()=>R(`last-90-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(B,`loading`),()=>S(B,null))},Y={render:()=>R(`last-7-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(B,`error`),()=>S(B,null))},X={render:()=>R(`last-12-months`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(B,`error-retryable`),()=>S(B,null))},Z={render:()=>R(`last-year`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(B,`empty`),()=>S(B,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,z.jsx)(he,{...t,widgetType:V,renderModule:Ke,renderComponent:Ge,attributes:{reportParams:u(e)}}),args:{...pe,withComparison:!0},argTypes:{...me,withComparison:H}},$=[`Default`,`WithComparison`,`Hourly`,`OnPostPage`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderRequestsBySource,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas]
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderRequestsBySource,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...W.parameters?.docs?.source},description:{story:`With the comparison on, each total shows its change against the comparison period.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('today'),
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`A single day is drawn by the hour, the only bucket it allows.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: ({
    withComparison
  }) => <RequestsBySourceRender attributes={{
    reportParams: {
      ...getDefaultQueryParams(withComparison, 'last-30-days'),
      post_id: 779
    }
  }} />,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`On a post's page, only the requests for the post's path, from its permalink.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,U as Default,Z as Empty,Y as Error,X as ErrorRetryable,G as Hourly,J as Loading,K as OnPostPage,Q as WidgetDashboardWithWidget,W as WithComparison,$ as __namedExportsOrder,qe as default};