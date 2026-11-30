import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Gn as s,_n as c,ct as l,kn as ee,or as te,p as ne,t as u,ut as re}from"./src-B00lE8UV.js";import{_ as ie,t as ae}from"./src-CFLkDNMV.js";import{i as oe,t as d}from"./src-DZw8xHjI.js";import{Jt as f,R as p,W as m,u as h,wt as g}from"./charts-provider-C7kmJzUI.js";import{t as se}from"./widget-state-CZ3hQTxN.js";import{i as ce}from"./with-story-router-CtcS8Ecs.js";import{n as le}from"./chart-tooltip-BwYYSsCm.js";import{t as ue}from"./metric-with-comparison-Bw59mB6R.js";import{t as de}from"./stacked-area-chart-CnUE2B3z.js";import{n as fe,r as pe}from"./register-report-mocks-BvthMGI1.js";import{o as me}from"./metric-tabs-chart-skeleton-PvX4A7bP.js";import{a as he,c as ge,i as _,l as _e,o as ve,r as ye,s as be,u as xe}from"./with-widget-canvas-Dasxgbww.js";import{n as Se,t as Ce}from"./register-stats-mocks-BAB5wtHi.js";import{n as we,t as v}from"./force-stats-mock-state-dGIjAb2q.js";var y,b,x,S,C,w,T,E,Te=e((()=>{y=`_root_mppgz_1`,b=`_body_mppgz_9`,x=`_totals_mppgz_17`,S=`_total_mppgz_17`,C=`_label_mppgz_38`,w=`_share_mppgz_45`,T=`_chart_mppgz_50`,E={root:y,body:b,totals:x,total:S,label:C,share:w,chart:T}}));function Ee(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function De(e){let t=te(e.from,e.to)<=O?`hour`:ne(e.interval,ee),n=(0,D.useMemo)(()=>({...e,period:t}),[e,t]),r=re(n),{primary:i,comparison:a,timezone:o,isLoading:s,isFetching:u,isError:ae,error:oe,refetch:d}=l(n),f=i.data,p=a.data,m=(0,D.useMemo)(()=>{let e=Ee(),t=f?.summary,n=c.reduce((e,n)=>e+(t?.[n]??0),0);return c.map(r=>{let i=t?.[r]??0,a=(f?.data??[]).flatMap(e=>{let t=ie(e.date_start,o),n=ie(e.date_end,o);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:k}:{}},previousTotal:p?p.summary[r]??0:null}})},[f,p,o]),h=m.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:m,period:t,isLoading:s,isFetching:u,isError:ae&&!f?.data.length,isEmpty:r||!s&&!h,isRangeTooLong:r,error:oe,refetch:d}}var D,O,k,Oe=e((()=>{u(),ae(),a(),D=t(n(),1),O=2,k=`var(--a8c-charts-color-trend-down)`}));function ke({chartType:e}){let{reportParams:t}=m(),{sources:n,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:ee,error:te,refetch:ne}=De(t),u=(0,j.useMemo)(()=>n.map(e=>e.series),[n]),re=h(u);return(0,M.jsx)(`div`,{className:E.root,children:(0,M.jsx)(se,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:f(te,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:ne}),empty:ee?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,M.jsxs)(`div`,{className:E.body,children:[(0,M.jsx)(`ul`,{className:E.totals,children:n.map((t,n)=>(0,M.jsxs)(`li`,{className:E.total,children:[(0,M.jsxs)(`span`,{className:E.label,children:[(0,M.jsx)(le,{indicatorType:e===`bar`?`rect`:`line`,style:re[n]}),t.label]}),(0,M.jsx)(ue,{value:t.total,previousValue:t.previousTotal,dataFormat:g,fontSize:`2xl`,wrap:`wrap`}),t.share!==null&&(0,M.jsx)(`span`,{className:E.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),oe(t.share,`percentage`,{decimals:1,signDisplay:`never`}))})]},t.key))}),e===`bar`?(0,M.jsx)(me,{className:E.chart,series:u,layout:`stacked`,dataFormat:g,tickResolution:a,showLegend:!1}):(0,M.jsx)(de,{className:E.chart,series:u,dataFormat:g,tickResolution:a})]})})})}function A({attributes:e={},setError:t}){return(0,M.jsx)(p,{attributes:e,setError:t,children:(0,M.jsx)(ke,{chartType:e?.chartType===`bar`?`bar`:`area`})})}var j,M,Ae=e((()=>{d(),ce(),a(),j=t(n(),1),Te(),Oe(),M=o()})),N,P,F,I,L,R,je,Me,Ne,Pe=e((()=>{N=`ai-traffic/requests-by-source`,P=`jpa/people`,F=`Requests by source`,I=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,L={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab.`},R=`traffic`,je=`framed`,Me=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ne={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:je,attributes:Me}}));function Fe({withComparison:e}){return(0,B.jsx)(A,{attributes:{reportParams:s(e,`last-30-days`)}})}function z(e){return(0,B.jsx)(A,{attributes:{reportParams:s(!1,e)}})}function Ie(e){return(0,B.jsx)(A,{...e})}var B,Le,V,Re,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{u(),_e(),ve(),ye(),fe(),Ce(),we(),Ae(),Pe(),B=o(),pe(),Se(),Le=`storybook/requests-by-source`,V=`stats/ua-queries`,Re=he(Ne),H={control:`boolean`,description:`Include previous-period comparison report params.`},U={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:A,tags:[`autodocs`],argTypes:{withComparison:H},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:Fe,args:{withComparison:!1},decorators:[_]},G={render:Fe,args:{withComparison:!0},decorators:[_]},K={render:()=>z(`today`),decorators:[_]},q={render:()=>(0,B.jsx)(A,{attributes:{reportParams:s(!1,`last-30-days`),chartType:`bar`}}),decorators:[_]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(v(V,`loading`),()=>v(V,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(v(V,`error`),()=>v(V,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(v(V,`error-retryable`),()=>v(V,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[_],beforeEach:()=>(v(V,`empty`),()=>v(V,null))},Q={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,B.jsx)(ge,{...t,widgetType:Re,renderModule:Le,renderComponent:Ie,attributes:{reportParams:s(e)}}),args:{...be,withComparison:!0},argTypes:{...xe,withComparison:H}},$=[`Default`,`WithComparison`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,W as Default,Z as Empty,Y as Error,X as ErrorRetryable,K as Hourly,J as Loading,Q as WidgetDashboardWithWidget,G as WithComparison,$ as __namedExportsOrder,U as default};