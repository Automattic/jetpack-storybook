import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-lQNpP5XF.js";import{g as u,m as ee}from"./field-types-Dw0Zoe7t.js";import{_ as d,c as f,ct as p,d as m,i as h,lt as g,o as _,p as v,r as te,s as ne,u as re,v as ie}from"./with-widget-canvas-Cq4J_blx.js";import{i as ae,n as oe}from"./report-scope-FGmKxIsO.js";import{n as se,t as ce}from"./format-metric-value-DWpXXQZQ.js";import{n as le,t as ue}from"./metric-with-comparison-D26suhzc.js";import{Q as y,et as de}from"./use-site-day-BzK_pneB.js";import{i as fe,n as pe,r as me,t as he}from"./use-stats-edge-bot-requests-BERsmk6k.js";import{n as ge,t as _e}from"./describe-error-B09sPGBG.js";import{n as ve,t as b}from"./headline-count-format-C3cqMzyU.js";import{n as ye,r as be}from"./chart-tooltip-Bm58bg-R.js";import{n as xe,t as Se}from"./use-series-styles-B6zCUZTJ.js";import{n as Ce,t as we}from"./stacked-area-chart-BILxBxFP.js";import{n as Te,t as Ee}from"./comparative-bar-chart-Dtm753dE.js";import{n as De,t as Oe}from"./widget-state-BCW_zltT.js";import{n as ke,r as Ae}from"./context-CCSOLDMa.js";import{n as je,r as Me,t as Ne}from"./chart-interval-field-1LjQrlkb.js";import{n as Pe,t as Fe}from"./register-stats-mocks-pcHXdXp4.js";import{n as Ie,t as x}from"./force-stats-mock-state-BnvoOz4w.js";var S,C,w,T,Le,Re,ze,E,D,O,k;function A(){return(A=e((()=>{S=`_root_o9jwe_1`,C=`_body_o9jwe_9`,w=`_totals_o9jwe_17`,T=`_totalItem_o9jwe_27`,Le=`_total_o9jwe_17`,Re=`_label_o9jwe_58`,ze=`_share_o9jwe_65`,E=`_chartArea_o9jwe_70`,D=`_figure_o9jwe_87`,O=`_chart_o9jwe_70`,k={root:S,body:C,totals:w,totalItem:T,total:Le,label:Re,share:ze,chartArea:E,figure:D,chart:O}})))()}var j,M;function N(){return(N=e((()=>{Me(),j=[`hour`,`day`,`week`,`month`],M={attributes:[{...Ne(),elements:je(j)}],example:{attributes:{}}}})))()}function Be(){return{human:r(`Human`,`jetpack-premium-analytics-pkg`),ai:r(`AI bots`,`jetpack-premium-analytics-pkg`),other:r(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:r(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Ve(e,t){let n=ae(),r=ee({...e,interval:t},j,n),i=(0,P.useMemo)(()=>({...e,period:r}),[e,r]),a=fe(i),{primary:o,comparison:s,timezone:c,isLoading:l,isFetching:u,isError:f,error:p,refetch:m}=pe(i),h=o.data,_=s.data,v=(0,P.useMemo)(()=>{let e=Be(),t=h?.summary,n=d.reduce((e,n)=>e+(t?.[n]??0),0);return d.map(r=>{let i=t?.[r]??0,a=(h?.data??[]).flatMap(e=>{let t=g(e.date_start,c),n=g(e.date_end,c);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:F}:{}},previousTotal:_?_.summary[r]??0:null}})},[h,_,c]),te=v.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:v,period:r,isLoading:l,isFetching:u,isError:f&&!h?.data.length,isEmpty:a||!l&&!te,isRangeTooLong:a,error:p,refetch:m}}var P,F;function I(){return(I=e((()=>{ie(),u(),me(),oe(),he(),p(),i(),P=t(),N(),F=`var(--a8c-charts-color-trend-down)`})))()}function He({source:e,indicatorStyle:t,chartType:i,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,R.useCallback)(()=>s(e.key),[s,e.key]);return(0,z.jsx)(`li`,{className:k.totalItem,children:(0,z.jsxs)(`button`,{type:`button`,className:k.total,"aria-pressed":a,onClick:c,children:[(0,z.jsxs)(`span`,{className:k.label,children:[(0,z.jsx)(ye,{indicatorType:i===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,z.jsx)(ue,{value:e.total,previousValue:e.previousTotal,dataFormat:b,fontSize:`2xl`,wrap:`wrap`,className:k.figure}),e.share!==null&&(0,z.jsx)(`span`,{className:k.share,children:n(r(`%s of requests`,`jetpack-premium-analytics-pkg`),ce(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function Ue({chartType:e,interval:t}){let{reportParams:n}=Ae(),{sources:i,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:u,error:ee,refetch:d}=Ve(n,t),f=(0,R.useMemo)(()=>i.map(e=>e.series),[i]),p=xe(f),[m,h]=(0,R.useState)(null),g=(0,R.useCallback)(e=>h(t=>t===e?null:e),[]),_=i.find(e=>e.key===m)?.label??null;return(0,z.jsx)(`div`,{className:k.root,children:(0,z.jsx)(Oe,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:_e(ee,{retryDescription:r(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:u?{description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,z.jsxs)(`div`,{className:k.body,children:[(0,z.jsx)(`ul`,{className:k.totals,children:i.map((t,n)=>(0,z.jsx)(He,{source:t,indicatorStyle:p[n],chartType:e,isPressed:t.key===m,isDimmed:m!==null&&t.key!==m,onToggle:g},t.key))}),(0,z.jsx)(`div`,{className:k.chartArea,children:e===`bar`?(0,z.jsx)(Ee,{className:k.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:_,dataFormat:b,tickResolution:a,compactWhenShort:!0}):(0,z.jsx)(we,{className:k.chart,series:f,dataFormat:b,tickResolution:a,emphasizedSeries:_,compactWhenShort:!0})})]})})})}function L({attributes:e={},setError:t}){let n=e?.chartType===`bar`?`bar`:`area`;return(0,z.jsx)(l,{attributes:e,setError:t,children:(0,z.jsx)(Ue,{chartType:n,interval:e.chartInterval})})}var R,z;function We(){return(We=e((()=>{se(),Te(),ve(),le(),be(),Ce(),o(),De(),ge(),Se(),ke(),i(),R=t(),A(),I(),z=a()})))()}var Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e;function et(){return(et=e((()=>{Ge=`ai-traffic/requests-by-source`,Ke=`jpa/people`,qe=`Requests by source`,Je=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Ye={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab. AI bots does not include search engine crawlers, such as Googlebot or Bingbot. They count as Other bots.`},Xe=`traffic`,Ze=`framed`,Qe=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],$e={name:Ge,icon:Ke,title:qe,description:Je,help:Ye,category:Xe,presentation:Ze,attributes:Qe}})))()}function tt({withComparison:e}){return(0,V.jsx)(L,{attributes:{reportParams:y(e,`last-30-days`)}})}function B(e){return(0,V.jsx)(L,{attributes:{reportParams:y(!1,e)}})}function nt(e){return(0,V.jsx)(L,{...e})}var V,rt,H,it,U,at,W,G,K,q,J,Y,X,Z,Q,$,ot;function st(){return(st=e((()=>{de(),m(),ne(),te(),s(),Fe(),Ie(),We(),N(),et(),V=a(),c(),Pe(),rt=`storybook/requests-by-source`,H=`stats/ua-queries`,it=_($e,M),U={control:`boolean`,description:`Include previous-period comparison report params.`},at={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:L,tags:[`autodocs`],argTypes:{withComparison:U},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:tt,args:{withComparison:!1},decorators:[h]},G={render:tt,args:{withComparison:!0},decorators:[h]},K={render:()=>B(`today`),decorators:[h]},q={render:({withComparison:e})=>(0,V.jsx)(L,{attributes:{reportParams:{...y(e,`last-30-days`),post_id:779}}}),args:{withComparison:!1},decorators:[h]},J={render:()=>(0,V.jsx)(L,{attributes:{reportParams:y(!1,`last-30-days`),chartType:`bar`}}),decorators:[h]},Y={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(x(H,`loading`),()=>x(H,null))},X={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(x(H,`error`),()=>x(H,null))},Z={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(x(H,`error-retryable`),()=>x(H,null))},Q={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(x(H,`empty`),()=>x(H,null))},$={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,V.jsx)(re,{...t,widgetType:it,renderModule:rt,renderComponent:nt,attributes:{reportParams:y(e)}}),args:{...f,withComparison:!0},argTypes:{...v,withComparison:U}},ot=[`Default`,`WithComparison`,`Hourly`,`OnPostPage`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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