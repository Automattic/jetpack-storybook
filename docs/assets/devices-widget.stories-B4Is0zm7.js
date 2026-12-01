import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Gn as o,_t as s,f as c,gt as l,ir as u,t as d,vt as f}from"./src-5RiygVm-.js";import{It as p,Jt as ee,Lt as m,R as h,W as g,Xt as _,m as te,st as ne,un as re,wt as ie}from"./charts-provider-B8DtV-x4.js";import{t as ae}from"./widget-state-CZ3hQTxN.js";import{i as v}from"./with-story-router-DZSFp9TD.js";import"./constants-GDx8OkWo.js";import{t as oe}from"./bar-chart-skeleton-CayUCJlE.js";import{n as y,r as b}from"./register-report-mocks-C8vGiTw_.js";import{t as se}from"./donut-B44I8fwI.js";import{o as ce}from"./metric-tabs-chart-skeleton-ChnbqENI.js";import{n as x,r as S,t as C}from"./src-DUtclAwz.js";import{a as le,c as ue,i as w,l as de,o as fe,r as pe,s as me,u as he}from"./with-widget-canvas-Ch1zSwG9.js";import{n as ge,t as _e}from"./use-no-views-empty-state-CaYD9T3U.js";import{n as ve,t as ye}from"./register-stats-mocks-BAB5wtHi.js";import{n as be,t as T}from"./force-stats-mock-state-Bf3zaL0m.js";import{n as xe,t as Se}from"./use-previous-period-shown-Bam5zOBz.js";function Ce(e){let t=typeof e.label==`string`?e.label:String(e.label);return{label:t,displayLabel:_(t,D),percentage:e.value,previousPercentage:e.previousValue}}function we({reportParams:e,max:t,deviceProperty:n=`screensize`}){let{primary:r,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:c,error:u,refetch:d}=l({...e,deviceProperty:n},{maxRows:t}),f=(0,E.useMemo)(()=>(i?.rows??[]).map(Ce),[i]),p=f.length===0&&c;return{data:f,hasComparison:a,isLoading:o,isFetching:s,isError:p,csvIsError:r.isError,csvIsPlaceholderData:r.isPlaceholderData,error:p?u:null,refetch:d}}var E,D,O=e((()=>{i(),E=t(n(),1),d(),v(),D={desktop:r(`Desktop`,`jetpack-premium-analytics-pkg`),mobile:r(`Mobile`,`jetpack-premium-analytics-pkg`),tablet:r(`Tablet`,`jetpack-premium-analytics-pkg`),phone:r(`Phone`,`jetpack-premium-analytics-pkg`),unknown:r(`Unknown`,`jetpack-premium-analytics-pkg`)}}));function Te(e){let t=new Map;for(let n of e)for(let[e,r]of Object.entries(n?.summary??{}))typeof r==`number`&&t.set(e,(t.get(e)??0)+r);let n=e=>{let t=A.indexOf(e);return t===-1?A.length:t};return[...t].sort(([e,t],[r,i])=>n(e)-n(r)||i-t).map(([e])=>e)}function Ee(e,t){let n=s((0,k.useMemo)(()=>({...e,period:t,deviceProperty:`screensize`}),[e,t])),r=n.primary.data,i=n.comparison.data,{hasComparison:a,timezone:o,periodStarts:c}=n,l=(0,k.useMemo)(()=>Te([r,a?i:void 0]).map(e=>m({primary:r,comparison:i,hasComparison:a,field:e,label:_(e,D),zone:o,periodStarts:c})),[r,i,a,o,c]),u=n.isError&&!r?.data?.length;return{devices:l,isLoading:n.isLoading,isFetching:n.isFetching,isError:u,error:u?n.error:null,csvIsError:n.primary.isError,csvIsPlaceholderData:n.primary.isPlaceholderData,timezone:o,refetch:n.refetch}}var k,A,De=e((()=>{d(),v(),k=t(n(),1),O(),A=[`desktop`,`mobile`,`tablet`]}));function j(e){return e/100}function Oe(){let{reportParams:e}=g(),{data:t,hasComparison:n,isLoading:r,isFetching:i,isError:a,csvIsError:o,csvIsPlaceholderData:s,error:c,refetch:l}=we({reportParams:e,max:10,deviceProperty:`screensize`}),u=(0,N.useMemo)(()=>t.map(e=>({label:e.displayLabel,value:j(e.percentage),previousValue:e.previousPercentage===void 0?void 0:j(e.previousPercentage)})),[t]),d=u.every(e=>!e.value),f=ge({isLoading:r,isError:a,isEmpty:d},I());return te({csv:{rows:d?[]:t,columns:Ae,filenamePrefix:`devices`,hasDateRange:!0,status:{isLoading:r,isError:o,isPlaceholderData:s}}}),(0,P.jsx)(se,{segments:u,status:{isLoading:f.isLoading,isFetching:i,isError:a,hasComparison:n,refetch:l},error:ee(c,{retryDescription:L(),onRetry:l}),empty:f.empty,format:F,variant:`half-ring`,withTotal:!1})}function ke({interval:e}){let{reportParams:t}=g(),n=u(),[i,a]=xe(`devicesChartPreviousPeriod`),o=c({...t,interval:e},f,n),{devices:s,isLoading:l,isFetching:d,isError:m,error:h,csvIsError:_,csvIsPlaceholderData:v,timezone:y,refetch:b}=Ee(t,o),se=(0,N.useMemo)(()=>s.flatMap(e=>[{label:e.label,group:e.key,data:e.current},...e.previous?.length?[{label:ne(e.label),group:e.key,data:e.previous,...e.previousAligned?{aligned:!0}:{},options:{type:`comparison`}}]:[]]),[s]),x=s.every(e=>!e.value&&!e.previousValue),S=ge({isLoading:l,isError:m,isEmpty:x},I()),C=(0,N.useMemo)(()=>s.some(e=>e.value)?p(s,{zone:y,withTime:!1,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[s,y]);return te({csv:C&&{...C,filenamePrefix:`devices-over-time`,hasDateRange:!0,status:{isLoading:l,isError:_,isPlaceholderData:v}}}),(0,P.jsx)(ae,{isLoading:S.isLoading,isFetching:d,isError:m,error:ee(h,{retryDescription:L(),onRetry:b}),isEmpty:x,empty:S.empty,renderLoading:(0,P.jsx)(oe,{}),children:(0,P.jsx)(ce,{series:se,layout:`stacked`,dataFormat:ie,tickResolution:o,comparisonLabel:re(t),legendInteractive:!0,previousPeriodShown:i,onPreviousPeriodShownChange:a})})}function M({attributes:e={}}){return(0,P.jsx)(h,{attributes:e,children:e.chartType===`bar`?(0,P.jsx)(ke,{interval:e.chartInterval}):(0,P.jsx)(Oe,{})})}var N,P,F,I,L,Ae,je=e((()=>{i(),d(),v(),N=t(n(),1),_e(),Se(),O(),De(),P=a(),F={type:`percentage`,options:{decimals:1,signDisplay:`auto`}},I=()=>r(`You don’t have devices recorded yet.`,`jetpack-premium-analytics-pkg`),L=()=>r(`We couldn't load device data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),Ae=[{label:r(`Screen size`,`jetpack-premium-analytics-pkg`),getValue:e=>e.displayLabel},{label:r(`Share (%)`,`jetpack-premium-analytics-pkg`),getValue:e=>e.percentage}]})),Me,R,Ne,Pe,Fe=e((()=>{C(),Me=t(n(),1),d(),R=x(),Ne=R.Edit,Pe={attributes:[{...R,elements:S(f),Edit:e=>e.data.chartType===`bar`?(0,Me.createElement)(Ne,e):null}],example:{attributes:{}}}})),Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge=e((()=>{Ie=`jpa/devices`,Le=`jpa/mobile`,Re=`Devices`,ze=`Top device types and screen sizes for your visitors.`,Be={content:`A breakdown of the device types your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Ve=`traffic`,He=`framed`,Ue=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`half-ring`,label:`Semi-circle chart`,icon:`jpa/chart-half-ring`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],We={name:Ie,icon:Le,title:Re,description:ze,help:Be,category:Ve,presentation:He,attributes:Ue}}));function Ke({withComparison:e}){return(0,B.jsx)(M,{attributes:{reportParams:o(e)}})}function z(e){return(0,B.jsx)(M,{attributes:{reportParams:o(!1,e)}})}function qe(e){return(0,B.jsx)(M,{...e})}function Je({withComparison:e,...t}){return(0,B.jsx)(ue,{...t,widgetType:Xe,renderModule:Ye,renderComponent:qe,attributes:{reportParams:o(e)}})}var B,Ye,Xe,Ze,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),de(),fe(),pe(),y(),ye(),be(),je(),Fe(),Ge(),B=a(),b(),ve(),Ye=`storybook/devices`,Xe=le(We,Pe),Ze={title:`Packages/Premium Analytics/Widgets/Devices`,component:M,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Devices" widget. Shows screen size breakdown (Desktop / Mobile / Tablet) as a semi-circle chart, using the global dashboard date range.`}}}},V={render:Ke,args:{withComparison:!1},decorators:[w]},H={render:Ke,args:{withComparison:!0},decorators:[w]},U={render:({withComparison:e})=>(0,B.jsx)(M,{attributes:{chartType:`bar`,reportParams:o(e)}}),args:{withComparison:!0},decorators:[w]},W={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`loading`),()=>T(`stats/devices/screensize`,null))},G={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`error`),()=>T(`stats/devices/screensize`,null))},K={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`error-retryable`),()=>T(`stats/devices/screensize`,null))},q={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`empty`),()=>T(`stats/devices/screensize`,null))},J={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Je,{...e}),args:{...me,withComparison:!0},argTypes:{...he,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Y=e=>(0,B.jsx)(M,{attributes:{chartType:`bar`,reportParams:o(!1,e)}}),X={render:()=>Y(`last-90-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`loading`),()=>T(`stats/devices/screensize`,null))},Z={render:()=>Y(`last-7-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`error-retryable`),()=>T(`stats/devices/screensize`,null))},Q={render:()=>Y(`last-30-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`empty`),()=>T(`stats/devices/screensize`,null))},$=[`Default`,`WithComparison`,`BarChart`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`,`BarChartLoading`,`BarChartError`,`BarChartEmpty`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: renderDevicesWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas]
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderDevicesWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: ({
    withComparison
  }) => <DevicesRender attributes={{
    chartType: 'bar',
    reportParams: getDefaultQueryParams(withComparison)
  }} />,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...U.parameters?.docs?.source},description:{story:`The bar view: views by screen size in each bucket of the range, stacked. Its legend can show the
previous period's total beside each stack.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'loading');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...W.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'error');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...G.parameters?.docs?.source},description:{story:`The fetch failed with a permission-gated 403: the widget shows the neutral
"You don't have access to this data." copy and no Retry action, since a
permission gate is deterministic and retrying cannot clear it.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'error-retryable');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...K.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'empty');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...q.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <DevicesDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params.'
    }
  }
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderBarOnPreset('last-90-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'loading');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The bar view's first load.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderBarOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'error-retryable');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`The bar view's request failed: its error state offers a Retry.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderBarOnPreset('last-30-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'empty');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`No device views in the range: the bar view's empty state.`,...Q.parameters?.docs?.description}}}}))();export{U as BarChart,Q as BarChartEmpty,Z as BarChartError,X as BarChartLoading,V as Default,q as Empty,G as Error,K as ErrorRetryable,W as Loading,J as WidgetDashboardWithWidget,H as WithComparison,$ as __namedExportsOrder,Ze as default};