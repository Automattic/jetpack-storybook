import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-DGkGpeFC.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-CKCoB65E.js";import{f as ee,m as u}from"./field-types-CGPgM4Zh.js";import{c as d,d as f,g as p,h as m,i as h,l as g,o as _,ot as v,r as te,s as ne,st as y,u as re}from"./with-widget-canvas-GYfvcJZz.js";import{i as ie,n as ae}from"./report-scope-aX-omBOW.js";import{n as oe,t as se}from"./format-metric-value-CwGS1iCe.js";import{n as ce,t as le}from"./metric-with-comparison-C3HcQcvz.js";import{Q as b,et as ue}from"./use-site-day-06k3MTkH.js";import{i as de,n as fe,r as pe,t as me}from"./use-stats-edge-bot-requests-BKtySMEM.js";import{n as he,t as ge}from"./describe-error-DsDtHj2-.js";import{n as _e,t as x}from"./headline-count-format-C3cqMzyU.js";import{n as ve,r as ye}from"./chart-tooltip-CkGt3SfN.js";import{n as be,t as xe}from"./use-series-styles-DvU9Utr8.js";import{n as Se,t as Ce}from"./stacked-area-chart-DkHot2X5.js";import{n as we,t as Te}from"./comparative-bar-chart-DFOiq3IO.js";import{n as Ee,t as De}from"./widget-state-CfL6jLCV.js";import{n as Oe,r as ke}from"./context-CCSOLDMa.js";import{n as Ae,r as je,t as Me}from"./chart-interval-field-BmYiasNB.js";import{n as Ne,t as Pe}from"./register-stats-mocks-Cbq-wK99.js";import{n as Fe,t as S}from"./force-stats-mock-state-DPNKvRZ9.js";var C,w,Ie,Le,Re,ze,T,E,D,O,k;function A(){return(A=e((()=>{C=`_root_o9jwe_1`,w=`_body_o9jwe_9`,Ie=`_totals_o9jwe_17`,Le=`_totalItem_o9jwe_27`,Re=`_total_o9jwe_17`,ze=`_label_o9jwe_58`,T=`_share_o9jwe_65`,E=`_chartArea_o9jwe_70`,D=`_figure_o9jwe_87`,O=`_chart_o9jwe_70`,k={root:C,body:w,totals:Ie,totalItem:Le,total:Re,label:ze,share:T,chartArea:E,figure:D,chart:O}})))()}var j,M;function N(){return(N=e((()=>{je(),j=[`hour`,`day`,`week`,`month`],M={attributes:[{...Me(),elements:Ae(j)}],example:{attributes:{}}}})))()}function Be(){return{human:r(`Human`,`jetpack-premium-analytics-pkg`),ai:r(`AI bots`,`jetpack-premium-analytics-pkg`),other:r(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:r(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Ve(e,t){let n=ie(),r=ee({...e,interval:t},j,n),i=(0,P.useMemo)(()=>({...e,period:r}),[e,r]),a=de(i),{primary:o,comparison:s,timezone:c,isLoading:l,isFetching:u,isError:d,error:f,refetch:p}=fe(i),h=o.data,g=s.data,_=(0,P.useMemo)(()=>{let e=Be(),t=h?.summary,n=m.reduce((e,n)=>e+(t?.[n]??0),0);return m.map(r=>{let i=t?.[r]??0,a=(h?.data??[]).flatMap(e=>{let t=y(e.date_start,c),n=y(e.date_end,c);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:F}:{}},previousTotal:g?g.summary[r]??0:null}})},[h,g,c]),v=_.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:_,period:r,isLoading:l,isFetching:u,isError:d&&!h?.data.length,isEmpty:a||!l&&!v,isRangeTooLong:a,error:f,refetch:p}}var P,F;function I(){return(I=e((()=>{p(),u(),pe(),ae(),me(),v(),i(),P=t(),N(),F=`var(--a8c-charts-color-trend-down)`})))()}function He({source:e,indicatorStyle:t,chartType:i,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,R.useCallback)(()=>s(e.key),[s,e.key]);return(0,z.jsx)(`li`,{className:k.totalItem,children:(0,z.jsxs)(`button`,{type:`button`,className:k.total,"aria-pressed":a,onClick:c,children:[(0,z.jsxs)(`span`,{className:k.label,children:[(0,z.jsx)(ve,{indicatorType:i===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,z.jsx)(le,{value:e.total,previousValue:e.previousTotal,dataFormat:x,fontSize:`2xl`,wrap:`wrap`,className:k.figure}),e.share!==null&&(0,z.jsx)(`span`,{className:k.share,children:n(r(`%s of requests`,`jetpack-premium-analytics-pkg`),se(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function Ue({chartType:e,interval:t}){let{reportParams:n}=ke(),{sources:i,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:ee,error:u,refetch:d}=Ve(n,t),f=(0,R.useMemo)(()=>i.map(e=>e.series),[i]),p=be(f),[m,h]=(0,R.useState)(null),g=(0,R.useCallback)(e=>h(t=>t===e?null:e),[]),_=i.find(e=>e.key===m)?.label??null;return(0,z.jsx)(`div`,{className:k.root,children:(0,z.jsx)(De,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:ge(u,{retryDescription:r(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:ee?{description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,z.jsxs)(`div`,{className:k.body,children:[(0,z.jsx)(`ul`,{className:k.totals,children:i.map((t,n)=>(0,z.jsx)(He,{source:t,indicatorStyle:p[n],chartType:e,isPressed:t.key===m,isDimmed:m!==null&&t.key!==m,onToggle:g},t.key))}),(0,z.jsx)(`div`,{className:k.chartArea,children:e===`bar`?(0,z.jsx)(Te,{className:k.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:_,dataFormat:x,tickResolution:a,compactWhenShort:!0}):(0,z.jsx)(Ce,{className:k.chart,series:f,dataFormat:x,tickResolution:a,emphasizedSeries:_,compactWhenShort:!0})})]})})})}function L({attributes:e={},setError:t}){let n=e?.chartType===`bar`?`bar`:`area`;return(0,z.jsx)(l,{attributes:e,setError:t,children:(0,z.jsx)(Ue,{chartType:n,interval:e.chartInterval})})}var R,z;function We(){return(We=e((()=>{oe(),we(),_e(),ce(),ye(),Se(),o(),Ee(),he(),xe(),Oe(),i(),R=t(),A(),I(),z=a()})))()}var Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e;function et(){return(et=e((()=>{Ge=`ai-traffic/requests-by-source`,Ke=`jpa/people`,qe=`Requests by source`,Je=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Ye={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab. AI bots does not include search engine crawlers, such as Googlebot or Bingbot. They count as Other bots.`},Xe=`traffic`,Ze=`framed`,Qe=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],$e={name:Ge,icon:Ke,title:qe,description:Je,help:Ye,category:Xe,presentation:Ze,attributes:Qe}})))()}function tt({withComparison:e}){return(0,V.jsx)(L,{attributes:{reportParams:b(e,`last-30-days`)}})}function B(e){return(0,V.jsx)(L,{attributes:{reportParams:b(!1,e)}})}function nt(e){return(0,V.jsx)(L,{...e})}var V,rt,H,it,U,at,W,G,K,q,J,Y,X,Z,Q,$,ot;function st(){return(st=e((()=>{ue(),re(),ne(),te(),s(),Pe(),Fe(),We(),N(),et(),V=a(),c(),Ne(),rt=`storybook/requests-by-source`,H=`stats/ua-queries`,it=_($e,M),U={control:`boolean`,description:`Include previous-period comparison report params.`},at={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:L,tags:[`autodocs`],argTypes:{withComparison:U},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:tt,args:{withComparison:!1},decorators:[h]},G={render:tt,args:{withComparison:!0},decorators:[h]},K={render:()=>B(`today`),decorators:[h]},q={render:({withComparison:e})=>(0,V.jsx)(L,{attributes:{reportParams:{...b(e,`last-30-days`),post_id:779}}}),args:{withComparison:!1},decorators:[h]},J={render:()=>(0,V.jsx)(L,{attributes:{reportParams:b(!1,`last-30-days`),chartType:`bar`}}),decorators:[h]},Y={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`loading`),()=>S(H,null))},X={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`error`),()=>S(H,null))},Z={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`error-retryable`),()=>S(H,null))},Q={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`empty`),()=>S(H,null))},$={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,V.jsx)(g,{...t,widgetType:it,renderModule:rt,renderComponent:nt,attributes:{reportParams:b(e)}}),args:{...d,withComparison:!0},argTypes:{...f,withComparison:U}},ot=[`Default`,`WithComparison`,`Hourly`,`OnPostPage`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`On a post's page, only the requests for the post's path, from its permalink.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <RequestsBySourceRender attributes={{
    reportParams: getDefaultQueryParams(false, 'last-30-days'),
    chartType: 'bar'
  }} />,
  decorators: [withWidgetCanvas]
}`,...J.parameters?.docs?.source},description:{story:`The chart type setting swaps the stacked areas for stacked bars.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'loading');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error-retryable');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'empty');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}st();export{J as Bars,W as Default,Q as Empty,X as Error,Z as ErrorRetryable,K as Hourly,Y as Loading,q as OnPostPage,$ as WidgetDashboardWithWidget,G as WithComparison,ot as __namedExportsOrder,at as default};