import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{n as o,t as s}from"./clsx-DtTNkXd0.js";import{t as c}from"./jsx-runtime-CFwixLRt.js";import{Tn as l,er as u,f as d,ft as ee,pr as f,t as p,ut as te}from"./src-BpypvCut.js";import{_ as m,t as h}from"./src-CFLkDNMV.js";import{i as g,t as _}from"./src-DZw8xHjI.js";import{B as v,Et as y,K as b,Xt as ne,u as re}from"./charts-provider-DIgchldu.js";import{t as ie}from"./widget-state-DEgElCwn.js";import{i as ae}from"./with-story-router-DAKSYx7U.js";import{n as oe}from"./chart-tooltip-COeLLNyS.js";import{t as se}from"./metric-with-comparison-NXQt68SP.js";import{t as ce}from"./chart-emphasis-DodH8vir.js";import{t as le}from"./stacked-area-chart-TrFXIfNF.js";import{n as ue,r as de}from"./register-report-mocks-QIWJoSRf.js";import{o as fe}from"./metric-tabs-chart-skeleton-oY9tvLzR.js";import{n as pe,r as me,t as he}from"./src-DfEcytjD.js";import{c as ge,d as _e,i as x,l as ve,o as ye,r as be,s as xe,u as Se}from"./with-widget-canvas-Dphyo2k7.js";import{n as Ce,t as we}from"./register-stats-mocks-DHYX95th.js";import{n as Te,t as S}from"./force-stats-mock-state-B--aLOdy.js";var C,w,T,E,Ee,De,Oe,ke,D,O,k,Ae=e((()=>{C=`_root_y9x5l_1`,w=`_body_y9x5l_9`,T=`_totals_y9x5l_17`,E=`_totalItem_y9x5l_27`,Ee=`_total_y9x5l_17`,De=`_marker_y9x5l_59`,Oe=`_isDimmed_y9x5l_63`,ke=`_label_y9x5l_76`,D=`_share_y9x5l_83`,O=`_chart_y9x5l_88`,k={root:C,body:w,totals:T,totalItem:E,total:Ee,marker:De,isDimmed:Oe,label:ke,share:D,chart:O}})),A,j,M=e((()=>{he(),A=[`hour`,`day`,`week`,`month`],j={attributes:[{...pe(),elements:me(A)}],example:{attributes:{}}}}));function je(){return{human:i(`Human`,`jetpack-premium-analytics-pkg`),ai:i(`AI bots`,`jetpack-premium-analytics-pkg`),other:i(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:i(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Me(e,t){let n=f(),r=d({...e,interval:t},A,n),i=(0,N.useMemo)(()=>({...e,period:r}),[e,r]),a=ee(i),{primary:o,comparison:s,timezone:c,isLoading:u,isFetching:p,isError:h,error:g,refetch:_}=te(i),v=o.data,y=s.data,b=(0,N.useMemo)(()=>{let e=je(),t=v?.summary,n=l.reduce((e,n)=>e+(t?.[n]??0),0);return l.map(r=>{let i=t?.[r]??0,a=(v?.data??[]).flatMap(e=>{let t=m(e.date_start,c),n=m(e.date_end,c);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:P}:{}},previousTotal:y?y.summary[r]??0:null}})},[v,y,c]),ne=b.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:b,period:r,isLoading:u,isFetching:p,isError:h&&!v?.data.length,isEmpty:a||!u&&!ne,isRangeTooLong:a,error:g,refetch:_}}var N,P,Ne=e((()=>{p(),h(),a(),N=t(n(),1),M(),P=`var(--a8c-charts-color-trend-down)`}));function Pe({source:e,indicatorStyle:t,chartType:n,isPressed:a,isDimmed:o,onToggle:c}){let l=(0,I.useCallback)(()=>c(e.key),[c,e.key]);return(0,L.jsx)(`li`,{className:k.totalItem,children:(0,L.jsxs)(`button`,{type:`button`,className:k.total,"aria-pressed":a,onClick:l,children:[(0,L.jsxs)(`span`,{className:k.label,children:[(0,L.jsx)(`span`,{className:s(k.marker,{[k.isDimmed]:o}),children:(0,L.jsx)(oe,{indicatorType:n===`bar`?`rect`:`line`,style:t})}),e.label]}),(0,L.jsx)(se,{value:e.total,previousValue:e.previousTotal,dataFormat:y,fontSize:`2xl`,wrap:`wrap`}),e.share!==null&&(0,L.jsx)(`span`,{className:k.share,children:r(i(`%s of requests`,`jetpack-premium-analytics-pkg`),g(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function Fe({chartType:e,interval:t}){let{reportParams:n}=b(),{sources:r,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:u,error:d,refetch:ee}=Me(n,t),f=(0,I.useMemo)(()=>r.map(e=>e.series),[r]),p=re(f),[te,m]=(0,I.useState)(null),h=(0,I.useCallback)(e=>m(t=>t===e?null:e),[]),g=r.findIndex(e=>e.key===te);return(0,L.jsx)(`div`,{className:k.root,children:(0,L.jsx)(ie,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:ne(d,{retryDescription:i(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:ee}),empty:u?{description:i(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,L.jsxs)(`div`,{className:k.body,children:[(0,L.jsx)(`ul`,{className:k.totals,style:R,children:r.map((t,n)=>(0,L.jsx)(Pe,{source:t,indicatorStyle:p[n],chartType:e,isPressed:n===g,isDimmed:g!==-1&&n!==g,onToggle:h},t.key))}),e===`bar`?(0,L.jsx)(fe,{className:k.chart,series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:r[g]?.label??null,dataFormat:y,tickResolution:a}):(0,L.jsx)(le,{className:k.chart,series:f,dataFormat:y,tickResolution:a,emphasizedIndex:g===-1?null:g})]})})})}function F({attributes:e={},setError:t}){return(0,L.jsx)(v,{attributes:e,setError:t,children:(0,L.jsx)(Fe,{chartType:e?.chartType===`bar`?`bar`:`area`,interval:e.chartInterval})})}var I,L,R,Ie=e((()=>{_(),ae(),a(),o(),I=t(n(),1),Ae(),Ne(),L=c(),R={"--dimmed-series-opacity":ce}})),z,Le,Re,ze,Be,Ve,He,Ue,We,Ge=e((()=>{z=`ai-traffic/requests-by-source`,Le=`jpa/people`,Re=`Requests by source`,ze=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Be={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab.`},Ve=`traffic`,He=`framed`,Ue=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],We={name:z,icon:Le,title:Re,description:ze,help:Be,category:Ve,presentation:He,attributes:Ue}}));function Ke({withComparison:e}){return(0,V.jsx)(F,{attributes:{reportParams:u(e,`last-30-days`)}})}function B(e){return(0,V.jsx)(F,{attributes:{reportParams:u(!1,e)}})}function qe(e){return(0,V.jsx)(F,{...e})}var V,H,U,Je,W,Ye,G,K,q,J,Y,X,Z,Q,$,Xe;e((()=>{p(),Se(),xe(),be(),ue(),we(),Te(),Ie(),M(),Ge(),V=c(),de(),Ce(),H=`storybook/requests-by-source`,U=`stats/ua-queries`,Je=ye(We,j),W={control:`boolean`,description:`Include previous-period comparison report params.`},Ye={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:F,tags:[`autodocs`],argTypes:{withComparison:W},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},G={render:Ke,args:{withComparison:!1},decorators:[x]},K={render:Ke,args:{withComparison:!0},decorators:[x]},q={render:()=>B(`today`),decorators:[x]},J={render:()=>(0,V.jsx)(F,{attributes:{reportParams:u(!1,`last-30-days`),chartType:`bar`}}),decorators:[x]},Y={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(U,`loading`),()=>S(U,null))},X={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(U,`error`),()=>S(U,null))},Z={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(U,`error-retryable`),()=>S(U,null))},Q={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(U,`empty`),()=>S(U,null))},$={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,V.jsx)(ve,{...t,widgetType:Je,renderModule:H,renderComponent:qe,attributes:{reportParams:u(e)}}),args:{...ge,withComparison:!0},argTypes:{..._e,withComparison:W}},Xe=[`Default`,`WithComparison`,`Hourly`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderRequestsBySource,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderRequestsBySource,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`With the comparison on, each total shows its change against the comparison period.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('today'),
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`A single day is drawn by the hour, the only bucket it allows.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}}))();export{J as Bars,G as Default,Q as Empty,X as Error,Z as ErrorRetryable,q as Hourly,Y as Loading,$ as WidgetDashboardWithWidget,K as WithComparison,Xe as __namedExportsOrder,Ye as default};