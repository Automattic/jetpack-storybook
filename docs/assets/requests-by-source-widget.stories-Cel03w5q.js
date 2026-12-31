import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-utRv4bWQ.js";import{g as u,m as ee}from"./field-types-BQeEJqqZ.js";import{_ as d,c as f,ct as p,d as m,i as h,lt as g,o as _,p as v,r as y,s as te,u as ne,v as re}from"./with-widget-canvas-BY9GXlxu.js";import{i as ie,n as ae}from"./report-scope-Dle2snYc.js";import{n as oe,t as se}from"./format-metric-value-CbEnjV-S.js";import{n as ce,t as le}from"./metric-with-comparison-bagIYOW6.js";import{n as ue,t as de}from"./use-element-size-D6bdX4ug.js";import{lt as fe,st as b}from"./report-params-DdoMKHaS.js";import{i as pe,n as me,r as he,t as ge}from"./use-stats-edge-bot-requests-hhJnuw2P.js";import{n as _e,t as ve}from"./describe-error-B-MjnTB8.js";import{n as ye,t as x}from"./headline-count-format-C3cqMzyU.js";import{n as be,r as xe}from"./chart-tooltip-ChWBSzhi.js";import{n as Se,t as Ce}from"./use-series-styles-oZWFEKnd.js";import{n as we,t as Te}from"./stacked-area-chart-BeCDdpdg.js";import{n as Ee,t as De}from"./comparative-bar-chart-CI4iSS6i.js";import{n as Oe,t as ke}from"./widget-state-DY3QiK4z.js";import{n as Ae,r as je}from"./context-CCSOLDMa.js";import{n as Me,r as Ne,t as Pe}from"./chart-interval-field-DAJpfBP6.js";import{n as Fe,t as Ie}from"./register-stats-mocks-THtiHKyb.js";import{n as Le,t as S}from"./force-stats-mock-state-BCdvxKMW.js";var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{C=`_root_1ivs1_1`,w=`_body_1ivs1_9`,T=`_totals_1ivs1_21`,E=`_totalItem_1ivs1_31`,D=`_total_1ivs1_21`,O=`_label_1ivs1_62`,k=`_share_1ivs1_69`,A=`_chartArea_1ivs1_74`,j=`_figure_1ivs1_91`,M={root:C,body:w,totals:T,totalItem:E,total:D,label:O,share:k,chartArea:A,figure:j}})))()}var P,Re;function F(){return(F=e((()=>{Ne(),P=[`hour`,`day`,`week`,`month`],Re={attributes:[{...Pe(),elements:Me(P)}],example:{attributes:{}}}})))()}function ze(){return{human:r(`Human`,`jetpack-premium-analytics-pkg`),ai:r(`AI bots`,`jetpack-premium-analytics-pkg`),other:r(`Other bots`,`jetpack-premium-analytics-pkg`),blocked:r(`Blocked`,`jetpack-premium-analytics-pkg`)}}function Be(e,t){let n=ie(),r=ee({...e,interval:t},P,n),i=(0,I.useMemo)(()=>({...e,period:r}),[e,r]),a=pe(i),{primary:o,comparison:s,timezone:c,isLoading:l,isFetching:u,isError:f,error:p,refetch:m}=me(i),h=o.data,_=s.data,v=(0,I.useMemo)(()=>{let e=ze(),t=h?.summary,n=d.reduce((e,n)=>e+(t?.[n]??0),0);return d.map(r=>{let i=t?.[r]??0,a=(h?.data??[]).flatMap(e=>{let t=g(e.date_start,c),n=g(e.date_end,c);return t?[{date:t,endDate:n,value:e[r]}]:[]});return{key:r,label:e[r],total:i,share:n>0?i/n:null,series:{label:e[r],data:a,options:r===`blocked`?{stroke:Ve}:{}},previousTotal:_?_.summary[r]??0:null}})},[h,_,c]),y=v.some(e=>e.total>0||(e.previousTotal??0)>0);return{sources:v,period:r,isLoading:l,isFetching:u,isError:f&&!h?.data.length,isEmpty:a||!l&&!y,isRangeTooLong:a,error:p,refetch:m}}var I,Ve;function He(){return(He=e((()=>{re(),u(),he(),ae(),ge(),p(),i(),I=t(),F(),Ve=`var(--a8c-charts-color-trend-down)`})))()}function Ue({source:e,indicatorStyle:t,chartType:i,isPressed:a,isDimmed:o,onToggle:s}){let c=(0,R.useCallback)(()=>s(e.key),[s,e.key]);return(0,z.jsx)(`li`,{className:M.totalItem,children:(0,z.jsxs)(`button`,{type:`button`,className:M.total,"aria-pressed":a,onClick:c,children:[(0,z.jsxs)(`span`,{className:M.label,children:[(0,z.jsx)(be,{indicatorType:i===`bar`?`rect`:`line`,style:t,dimmed:o}),e.label]}),(0,z.jsx)(le,{value:e.total,previousValue:e.previousTotal,dataFormat:x,fontSize:`2xl`,wrap:`wrap`,className:M.figure}),e.share!==null&&(0,z.jsx)(`span`,{className:M.share,children:n(r(`%s of requests`,`jetpack-premium-analytics-pkg`),se(e.share,`percentage`,{decimals:1,signDisplay:`never`}))})]})})}function We({chartType:e,interval:t}){let{reportParams:n}=je(),{sources:i,period:a,isLoading:o,isFetching:s,isError:c,isEmpty:l,isRangeTooLong:u,error:ee,refetch:d}=Be(n,t),f=(0,R.useMemo)(()=>i.map(e=>e.series),[i]),p=Se(f),[m,h]=(0,R.useState)(null),g=(0,R.useCallback)(e=>h(t=>t===e?null:e),[]),_=i.find(e=>e.key===m)?.label??null,[v,{height:y}]=ue(),[te,{height:ne}]=ue(),re=y===0||y-ne>=Ge;return(0,z.jsx)(`div`,{className:M.root,children:(0,z.jsx)(ke,{isLoading:o,isFetching:s,isError:c,isEmpty:l,error:ve(ee,{retryDescription:r(`We couldn't load your requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:u?{description:r(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,children:(0,z.jsxs)(`div`,{ref:v,className:M.body,children:[(0,z.jsx)(`ul`,{ref:te,className:M.totals,children:i.map((t,n)=>(0,z.jsx)(Ue,{source:t,indicatorStyle:p[n],chartType:e,isPressed:t.key===m,isDimmed:m!==null&&t.key!==m,onToggle:g},t.key))}),re&&(0,z.jsx)(`div`,{className:M.chartArea,children:e===`bar`?(0,z.jsx)(De,{series:f,layout:`stacked`,showLegend:!1,emphasizedSeries:_,dataFormat:x,tickResolution:a,compactWhenShort:!0}):(0,z.jsx)(Te,{series:f,dataFormat:x,tickResolution:a,emphasizedSeries:_,compactWhenShort:!0})})]})})})}function L({attributes:e={},setError:t}){let n=e?.chartType===`bar`?`bar`:`area`;return(0,z.jsx)(l,{attributes:e,setError:t,children:(0,z.jsx)(We,{chartType:n,interval:e.chartInterval})})}var R,z,Ge;function Ke(){return(Ke=e((()=>{oe(),Ee(),ye(),ce(),xe(),we(),o(),Oe(),_e(),de(),Ce(),Ae(),i(),R=t(),N(),He(),z=a(),Ge=96})))()}var qe,Je,Ye,Xe,Ze,Qe,$e,et,tt;function nt(){return(nt=e((()=>{qe=`ai-traffic/requests-by-source`,Je=`jpa/people`,Ye=`Requests by source`,Xe=`See how many requests came from people, AI bots and other bots, and how many were blocked.`,Ze={content:`Every request your site received, split by who made it. These are requests, not views, so totals include bots and will be higher than the views in your Traffic tab. AI bots does not include search engine crawlers, such as Googlebot or Bingbot. They count as Other bots.`},Qe=`traffic`,$e=`framed`,et=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`area`,label:`Area chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],tt={name:qe,icon:Je,title:Ye,description:Xe,help:Ze,category:Qe,presentation:$e,attributes:et}})))()}function rt({withComparison:e}){return(0,V.jsx)(L,{attributes:{reportParams:b(e,`last-30-days`)}})}function B(e){return(0,V.jsx)(L,{attributes:{reportParams:b(!1,e)}})}function it(e){return(0,V.jsx)(L,{...e})}var V,at,H,ot,U,st,W,G,K,q,J,Y,X,Z,Q,$,ct;function lt(){return(lt=e((()=>{fe(),m(),te(),y(),s(),Ie(),Le(),Ke(),F(),nt(),V=a(),c(),Fe(),at=`storybook/requests-by-source`,H=`stats/ua-queries`,ot=_(tt,Re),U={control:`boolean`,description:`Include previous-period comparison report params.`},st={title:`Packages/Premium Analytics/Widgets/RequestsBySource`,component:L,tags:[`autodocs`],argTypes:{withComparison:U},parameters:{docs:{description:{component:`The "Requests by source" widget of the AI tab. Totals the requests the edge saw from people, AI bots and other bots, and those it blocked, and stacks them over the dashboard date range.`}}}},W={render:rt,args:{withComparison:!1},decorators:[h]},G={render:rt,args:{withComparison:!0},decorators:[h]},K={render:()=>B(`today`),decorators:[h]},q={render:({withComparison:e})=>(0,V.jsx)(L,{attributes:{reportParams:{...b(e,`last-30-days`),post_id:779}}}),args:{withComparison:!1},decorators:[h]},J={render:()=>(0,V.jsx)(L,{attributes:{reportParams:b(!1,`last-30-days`),chartType:`bar`}}),decorators:[h]},Y={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`loading`),()=>S(H,null))},X={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`error`),()=>S(H,null))},Z={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`error-retryable`),()=>S(H,null))},Q={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[h],beforeEach:()=>(S(H,`empty`),()=>S(H,null))},$={tags:[`widget-dashboard`],render:({withComparison:e,...t})=>(0,V.jsx)(ne,{...t,widgetType:ot,renderModule:at,renderComponent:it,attributes:{reportParams:b(e)}}),args:{...f,withComparison:!0},argTypes:{...v,withComparison:U}},ct=[`Default`,`WithComparison`,`Hourly`,`OnPostPage`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}lt();export{J as Bars,W as Default,Q as Empty,X as Error,Z as ErrorRetryable,K as Hourly,Y as Loading,q as OnPostPage,$ as WidgetDashboardWithWidget,G as WithComparison,ct as __namedExportsOrder,st as default};