import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Cn as s,ct as c,er as ee,p as te,pn as l,t as u,ut as d,zn as f}from"./src-DDEHhgu4.js";import{_ as p,t as ne}from"./src-CFLkDNMV.js";import{i as m,t as h}from"./src-DZw8xHjI.js";import{Jt as g,R as _,W as v,u as re,wt as y}from"./charts-provider-CVss4EgU.js";import{t as ie}from"./widget-state-BGoKJb7V.js";import{i as ae}from"./with-story-router-BGXCDA83.js";import{n as oe}from"./chart-tooltip-8FxON8Rs.js";import{t as se}from"./metric-with-comparison-Cdmjpmhg.js";import{t as ce}from"./stacked-area-chart-C5zNMelg.js";import{n as le,r as ue}from"./register-report-mocks-DxaP8zj9.js";import{o as de}from"./metric-tabs-chart-skeleton-uLC-oD-c.js";import{a as fe,c as pe,i as b,l as me,o as he,r as ge,s as _e,u as ve}from"./with-widget-canvas-Bvh3CqtB.js";import{n as ye,t as be}from"./register-stats-mocks-CXKu5-lg.js";import{n as xe,t as x}from"./force-stats-mock-state-CmvWKrZb.js";var S,C,w,T,E,D,O,k,Se=e((()=>{S=`_root_mppgz_1`,C=`_body_mppgz_9`,w=`_totals_mppgz_17`,T=`_total_mppgz_17`,E=`_label_mppgz_38`,D=`_share_mppgz_45`,O=`_chart_mppgz_50`,k={root:S,body:C,totals:w,total:T,label:E,share:D,chart:O}}));function Ce(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function we(e){let t=ee(e.from,e.to)<=j?`hour`:te(e.interval,s),n=(0,A.useMemo)(()=>({...e,period:t}),[e,t]),r=d(n),{primary:i,comparison:a,timezone:o,isLoading:u,isFetching:f,isError:ne,error:m,refetch:h}=c(n),g=i.data,_=a.data,v=(0,A.useMemo)(()=>{let e=Ce(),t=g?.summary,n=l.reduce((e,n)=>e+(t?.[n]??0),0);return l.map(r=>{let i=t?.[r]??0,a=(g?.data??[]).flatMap(e=>{let t=p(e.date_start,o),n=p(e.date_end,o);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:M}:{}},previousTotal:_?_.summary[r]??0:null}})},[g,_,o]),re=v.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:v,period:t,isLoading:u,isFetching:f,isError:ne&&!g?.data.length,isEmpty:r||!u&&!re,isRangeTooLong:r,error:m,refetch:h}}var A,j,M,Te=e((()=>{u(),ne(),a(),A=t(n(),1),j=2,M=`var(--a8c-charts-color-trend-down)`}));function Ee({chartType:e}){let{reportParams:t}=v(),{sources:n,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:ee,isRangeTooLong:te,error:l,refetch:u}=we(t),d=(0,P.useMemo)(()=>n.map(e=>e.series),[n]),f=re(d);return(0,F.jsx)(`div`,{className:k.root,children:(0,F.jsx)(ie,{isLoading:o,isFetching:s,isError:c,isEmpty:ee,error:g(l,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:te?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,F.jsxs)(`div`,{className:k.body,children:[(0,F.jsx)(`ul`,{className:k.totals,children:n.map((t,n)=>(0,F.jsxs)(`li`,{className:k.total,children:[(0,F.jsxs)(`span`,{className:k.label,children:[(0,F.jsx)(oe,{indicatorType:e===`bar`?`rect`:`line`,style:f[n]}),t.label]}),(0,F.jsx)(se,{value:t.total,previousValue:t.previousTotal,dataFormat:y,fontSize:`2xl`,wrap:`wrap`}),t.share!==null&&(0,F.jsx)(`span`,{className:k.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),m(t.share,`percentage`,{decimals:1,signDisplay:`never`}))})]},t.key))}),e===`bar`?(0,F.jsx)(de,{className:k.chart,series:d,layout:`stacked`,dataFormat:y,tickResolution:a,showLegend:!1}):(0,F.jsx)(ce,{className:k.chart,series:d,dataFormat:y,tickResolution:a})]})})})}function N({attributes:e={},setError:t}){return(0,F.jsx)(_,{attributes:e,setError:t,children:(0,F.jsx)(Ee,{chartType:e?.chartType===`bar`?`bar`:`area`})})}var P,F,De=e((()=>{h(),ae(),a(),P=t(n(),1),Se(),Te(),F=o()})),I,L,R,z,Oe,ke,Ae,je,Me,Ne=e((()=>{I=`ai-traffic/requests-by-source`,L=`jpa/people`,R=`Requests by source`,z=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Oe={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab.`},ke=`traffic`,Ae=`framed`,je=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Me={name:I,icon:L,title:R,description:z,help:Oe,category:ke,presentation:Ae,attributes:je}}));function Pe({withComparison:e}){return(0,V.jsx)(N,{attributes:{reportParams:f(e,`last-30-days`)}})}function B(e){return(0,V.jsx)(N,{attributes:{reportParams:f(!1,e)}})}function Fe(e){return(0,V.jsx)(N,{...e})}var V,Ie,H,Le,U,Re,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{u(),me(),he(),ge(),le(),be(),xe(),De(),Ne(),V=o(),ue(),ye(),Ie=`storybook/requests-by-source`,H=`stats/ua-queries`,Le=fe(Me),U={control:`boolean`,description:`Include previous-period comparison report params.`},Re={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:N,tags:[`autodocs`],argTypes:{withComparison:U},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:Pe,args:{withComparison:!1},decorators:[b]},G={render:Pe,args:{withComparison:!0},decorators:[b]},K={render:()=>B(`today`),decorators:[b]},q={render:()=>(0,V.jsx)(N,{attributes:{reportParams:f(!1,`last-30-days`),chartType:`bar`}}),decorators:[b]},J={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(H,`loading`),()=>x(H,null))},Y={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(H,`error`),()=>x(H,null))},X={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(H,`error-retryable`),()=>x(H,null))},Z={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(H,`empty`),()=>x(H,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,V.jsx)(pe,{...t,widgetType:Le,renderModule:Ie,renderComponent:Fe,attributes:{reportParams:f(e)}}),args:{..._e,withComparison:!0},argTypes:{...ve,withComparison:U}},$=[`Default`,`WithComparison`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,W as Default,Z as Empty,Y as Error,X as ErrorRetryable,K as Hourly,J as Loading,Q as WidgetDashboardWithWidget,G as WithComparison,$ as __namedExportsOrder,Re as default};