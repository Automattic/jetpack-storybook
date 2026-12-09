import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Mn as s,Sr as c,_ as ee,_t as l,ht as te,lr as u,o as d}from"./src-D0lX6i79.js";import{t as f,y as p}from"./src-DKu2-hms.js";import{i as m,t as h}from"./src-7qgthKn8.js";import{t as g}from"./metric-with-comparison-D89a9vJN.js";import{t as ne}from"./src-nWaqMZiK.js";import{Dt as _,Qt as v,R as y,W as re,tt as ie}from"./charts-provider-UY1ibN6T.js";import{n as ae}from"./chart-tooltip-BI3JJ6j7.js";import{o as oe}from"./metric-tabs-chart-skeleton-Jk_ho2j6.js";import{t as se}from"./stacked-area-chart-rLydGdRs.js";import{t as ce}from"./widget-state-Ye9balSa.js";import{n as le,r as ue}from"./register-report-mocks-BjcXn53Q.js";import{n as de,r as fe,t as pe}from"./src-jkdv4Tf5.js";import{c as me,d as he,i as b,l as ge,o as _e,r as ve,s as ye,u as be}from"./with-widget-canvas-Cp8puF8N.js";import{n as xe,t as Se}from"./register-stats-mocks-76sORB7X.js";import{n as Ce,t as x}from"./force-stats-mock-state-B7sthH26.js";var S,C,w,T,E,D,O,k,A,j,M,we=e((()=>{S=`_root_o9jwe_1`,C=`_body_o9jwe_9`,w=`_totals_o9jwe_17`,T=`_totalItem_o9jwe_27`,E=`_total_o9jwe_17`,D=`_label_o9jwe_58`,O=`_share_o9jwe_65`,k=`_chartArea_o9jwe_70`,A=`_figure_o9jwe_87`,j=`_chart_o9jwe_70`,M={root:S,body:C,totals:w,totalItem:T,total:E,label:D,share:O,chartArea:k,figure:A,chart:j}})),N,Te,Ee=e((()=>{pe(),N=[`hour`,`day`,`week`,`month`],Te={attributes:[{...de(),elements:fe(N)}],example:{attributes:{}}}}));function De(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Oe(e,t){let n=c(),r=ee({...e,interval:t},N,n),i=(0,P.useMemo)(()=>({...e,period:r}),[e,r]),a=l(i),{primary:o,comparison:u,timezone:d,isLoading:f,isFetching:m,isError:h,error:g,refetch:ne}=te(i),_=o.data,v=u.data,y=(0,P.useMemo)(()=>{let e=De(),t=_?.summary,n=s.reduce((e,n)=>e+(t?.[n]??0),0);return s.map(r=>{let i=t?.[r]??0,a=(_?.data??[]).flatMap(e=>{let t=p(e.date_start,d),n=p(e.date_end,d);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:ke}:{}},previousTotal:v?v.summary[r]??0:null}})},[_,v,d]),re=y.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:y,period:r,isLoading:f,isFetching:m,isError:h&&!_?.data.length,isEmpty:a||!f&&!re,isRangeTooLong:a,error:g,refetch:ne}}var P,ke,Ae=e((()=>{d(),f(),a(),P=t(n(),1),Ee(),ke=`var(--a8c-charts-color-trend-down)`}));function je({source:e,indicatorStyle:t,chartType:n,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,I.useCallback)(()=>s(e.key),[s,e.key]);return(0,L.jsx)(`li`,{className:M.totalItem,children:(0,L.jsxs)(`button`,{type:`button`,className:M.total,"aria-pressed":a,onClick:c,children:[(0,L.jsxs)(`span`,{className:M.label,children:[(0,L.jsx)(ae,{indicatorType:n===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,L.jsx)(g,{value:e.total,previousValue:e.previousTotal,dataFormat:_,fontSize:`2xl`,wrap:`wrap`,className:M.figure}),e.share!==null&&(0,L.jsx)(`span`,{className:M.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),m(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function Me({chartType:e,interval:t}){let{reportParams:n}=re(),{sources:r,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:ee,isRangeTooLong:l,error:te,refetch:u}=Oe(n,t),d=(0,I.useMemo)(()=>r.map(e=>e.series),[r]),f=ie(d),[p,m]=(0,I.useState)(null),h=(0,I.useCallback)(e=>m(t=>t===e?null:e),[]),g=r.find(e=>e.key===p)?.label??null;return(0,L.jsx)(`div`,{className:M.root,children:(0,L.jsx)(ce,{isLoading:o,isFetching:s,isError:c,isEmpty:ee,error:v(te,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:l?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,L.jsxs)(`div`,{className:M.body,children:[(0,L.jsx)(`ul`,{className:M.totals,children:r.map((t,n)=>(0,L.jsx)(je,{source:t,indicatorStyle:f[n],chartType:e,isPressed:t.key===p,isDimmed:p!==null&&t.key!==p,onToggle:h},t.key))}),(0,L.jsx)(`div`,{className:M.chartArea,children:e===`bar`?(0,L.jsx)(oe,{className:M.chart,series:d,layout:`stacked`,showLegend:!1,emphasizedSeries:g,dataFormat:_,tickResolution:a,compactWhenShort:!0}):(0,L.jsx)(se,{className:M.chart,series:d,dataFormat:_,tickResolution:a,emphasizedSeries:g,compactWhenShort:!0})})]})})})}function F({attributes:e={},setError:t}){return(0,L.jsx)(y,{attributes:e,setError:t,children:(0,L.jsx)(Me,{chartType:e?.chartType===`bar`?`bar`:`area`,interval:e.chartInterval})})}var I,L,Ne=e((()=>{h(),ne(),a(),I=t(n(),1),we(),Ae(),L=o()})),Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue=e((()=>{Pe=`ai-traffic/requests-by-source`,Fe=`jpa/people`,Ie=`Requests by source`,Le=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Re={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab. AI bots does not include search engine crawlers, such as Googlebot or Bingbot. They count as Other bots.`},ze=`traffic`,Be=`framed`,Ve=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],He={name:Pe,icon:Fe,title:Ie,description:Le,help:Re,category:ze,presentation:Be,attributes:Ve}}));function We({withComparison:e}){return(0,z.jsx)(F,{attributes:{reportParams:u(e,`last-30-days`)}})}function R(e){return(0,z.jsx)(F,{attributes:{reportParams:u(!1,e)}})}function Ge(e){return(0,z.jsx)(F,{...e})}var z,Ke,B,V,H,qe,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),be(),ye(),ve(),le(),Se(),Ce(),Ne(),Ee(),Ue(),z=o(),ue(),xe(),Ke=`storybook/requests-by-source`,B=`stats/ua-queries`,V=_e(He,Te),H={control:`boolean`,description:`Include previous-period comparison report params.`},qe={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:F,tags:[`autodocs`],argTypes:{withComparison:H},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},U={render:We,args:{withComparison:!1},decorators:[b]},W={render:We,args:{withComparison:!0},decorators:[b]},G={render:()=>R(`today`),decorators:[b]},K={render:({withComparison:e})=>(0,z.jsx)(F,{attributes:{reportParams:{...u(e,`last-30-days`),post_id:779}}}),args:{withComparison:!1},decorators:[b]},q={render:()=>(0,z.jsx)(F,{attributes:{reportParams:u(!1,`last-30-days`),chartType:`bar`}}),decorators:[b]},J={render:()=>R(`last-90-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(B,`loading`),()=>x(B,null))},Y={render:()=>R(`last-7-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(B,`error`),()=>x(B,null))},X={render:()=>R(`last-12-months`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(B,`error-retryable`),()=>x(B,null))},Z={render:()=>R(`last-year`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(B,`empty`),()=>x(B,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,z.jsx)(ge,{...t,widgetType:V,renderModule:Ke,renderComponent:Ge,attributes:{reportParams:u(e)}}),args:{...me,withComparison:!0},argTypes:{...he,withComparison:H}},$=[`Default`,`WithComparison`,`Hourly`,`OnPostPage`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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