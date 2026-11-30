import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Cn as s,ct as c,er as l,p as ee,pn as u,t as d,ut as f,zn as p}from"./src-DDEHhgu4.js";import{_ as m,t as h}from"./src-CFLkDNMV.js";import{i as g,t as _}from"./src-DZw8xHjI.js";import{Jt as v,R as te,W as ne,u as re,wt as y}from"./charts-provider-CVss4EgU.js";import{t as ie}from"./widget-state-BGoKJb7V.js";import{i as ae}from"./with-story-router-BEHyRtd6.js";import{t as oe}from"./metric-value-RuqiqIOv.js";import{n as se}from"./chart-tooltip-8FxON8Rs.js";import{t as ce}from"./stacked-area-chart-C5zNMelg.js";import{n as le,r as ue}from"./register-report-mocks-DxaP8zj9.js";import{o as de}from"./metric-tabs-chart-skeleton-uLC-oD-c.js";import{a as fe,c as pe,i as b,l as me,o as he,r as ge,s as _e,u as ve}from"./with-widget-canvas-DK1qIjSN.js";import{n as ye,t as be}from"./register-stats-mocks-CbEhjLWk.js";import{n as xe,t as x}from"./force-stats-mock-state-CmvWKrZb.js";var S,C,w,T,E,D,O,k,Se=e((()=>{S=`_root_mppgz_1`,C=`_body_mppgz_9`,w=`_totals_mppgz_17`,T=`_total_mppgz_17`,E=`_label_mppgz_38`,D=`_share_mppgz_45`,O=`_chart_mppgz_50`,k={root:S,body:C,totals:w,total:T,label:E,share:D,chart:O}}));function Ce(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function we(e){let t=l(e.from,e.to)<=j?`hour`:ee(e.interval,s),n=(0,A.useMemo)(()=>({...e,period:t}),[e,t]),r=f(n),{primary:i,timezone:a,isLoading:o,isFetching:d,isError:p,error:h,refetch:g}=c(n),_=i.data,v=(0,A.useMemo)(()=>{let e=Ce(),t=_?.summary,n=u.reduce((e,n)=>e+(t?.[n]??0),0);return u.map(r=>{let i=t?.[r]??0,o=(_?.data??[]).flatMap(e=>{let t=m(e.date_start,a),n=m(e.date_end,a);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:o,options:r===`blocked`?{stroke:M}:{}}}})},[_,a]),te=v.some(e=>e.total>0);return{sources:v,period:t,isLoading:o,isFetching:d,isError:p&&!_?.data.length,isEmpty:r||!o&&!te,isRangeTooLong:r,error:h,refetch:g}}var A,j,M,Te=e((()=>{d(),h(),a(),A=t(n(),1),j=2,M=`var(--a8c-charts-color-trend-down)`}));function Ee({chartType:e}){let{reportParams:t}=ne(),{sources:n,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:ee,error:u,refetch:d}=we(t),f=(0,P.useMemo)(()=>n.map(e=>e.series),[n]),p=re(f);return(0,F.jsx)(`div`,{className:k.root,children:(0,F.jsx)(ie,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:v(u,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:ee?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,F.jsxs)(`div`,{className:k.body,children:[(0,F.jsx)(`ul`,{className:k.totals,children:n.map((t,n)=>(0,F.jsxs)(`li`,{className:k.total,children:[(0,F.jsxs)(`span`,{className:k.label,children:[(0,F.jsx)(se,{indicatorType:e===`bar`?`rect`:`line`,style:p[n]}),t.label]}),(0,F.jsx)(oe,{value:t.total,dataFormat:y,fontSize:`2xl`}),t.share!==null&&(0,F.jsx)(`span`,{className:k.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),g(t.share,`percentage`,{decimals:1,signDisplay:`never`}))})]},t.key))}),e===`bar`?(0,F.jsx)(de,{className:k.chart,series:f,layout:`stacked`,dataFormat:y,tickResolution:a,showLegend:!1}):(0,F.jsx)(ce,{className:k.chart,series:f,dataFormat:y,tickResolution:a})]})})})}function N({attributes:e={},setError:t}){return(0,F.jsx)(te,{attributes:e,setError:t,children:(0,F.jsx)(Ee,{chartType:e?.chartType===`bar`?`bar`:`area`})})}var P,F,De=e((()=>{_(),ae(),a(),P=t(n(),1),Se(),Te(),F=o()})),I,L,R,z,B,V,Oe,ke,Ae,je=e((()=>{I=`ai-traffic/requests-by-source`,L=`jpa/people`,R=`Requests by source`,z=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,B={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab.`},V=`traffic`,Oe=`framed`,ke=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ae={name:I,icon:L,title:R,description:z,help:B,category:V,presentation:Oe,attributes:ke}}));function H(e){return(0,U.jsx)(N,{attributes:{reportParams:p(!1,e)}})}function Me(e){return(0,U.jsx)(N,{...e})}var U,Ne,W,Pe,Fe,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),me(),he(),ge(),le(),be(),xe(),De(),je(),U=o(),ue(),ye(),Ne=`storybook/requests-by-source`,W=`stats/ua-queries`,Pe=fe(Ae),Fe={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:N,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},G={render:()=>H(`last-30-days`),decorators:[b]},K={render:()=>H(`today`),decorators:[b]},q={render:()=>(0,U.jsx)(N,{attributes:{reportParams:p(!1,`last-30-days`),chartType:`bar`}}),decorators:[b]},J={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(W,`loading`),()=>x(W,null))},Y={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(W,`error`),()=>x(W,null))},X={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(W,`error-retryable`),()=>x(W,null))},Z={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(W,`empty`),()=>x(W,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(pe,{...e,widgetType:Pe,renderModule:Ne,renderComponent:Me,attributes:{reportParams:p(!1)}}),args:_e,argTypes:ve},$=[`Default`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: getDefaultQueryParams(false)
  }} />,
  args: DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
  argTypes: widgetDashboardWithWidgetArgTypes
}`,...Q.parameters?.docs?.source}}}}))();export{q as Bars,G as Default,Z as Empty,Y as Error,X as ErrorRetryable,K as Hourly,J as Loading,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,Fe as default};