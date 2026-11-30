import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qn as o,f as s,ft as c,mt as l,pt as u,t as d,zn as f}from"./src-DDEHhgu4.js";import{It as p,Jt as ee,Lt as m,R as h,W as g,Xt as _,m as te,st as ne,un as re,wt as ie}from"./charts-provider-CVss4EgU.js";import{t as ae}from"./widget-state-BGoKJb7V.js";import{i as v}from"./with-story-router-BEHyRtd6.js";import"./constants-Doh2bf4f.js";import{t as oe}from"./bar-chart-skeleton-BkuHfAyw.js";import{n as y,r as b}from"./register-report-mocks-DxaP8zj9.js";import{t as se}from"./donut-B6M92rhG.js";import{o as ce}from"./metric-tabs-chart-skeleton-uLC-oD-c.js";import{n as x,r as S,t as C}from"./src-aGRWBnsm.js";import{a as le,c as ue,i as w,l as de,o as fe,r as pe,s as me,u as he}from"./with-widget-canvas-DK1qIjSN.js";import{n as ge,t as _e}from"./use-no-views-empty-state-BAvvohcN.js";import{n as ve,t as ye}from"./register-stats-mocks-CbEhjLWk.js";import{n as be,t as T}from"./force-stats-mock-state-CmvWKrZb.js";import{n as xe,t as Se}from"./use-previous-period-shown-CuKje06W.js";function Ce(e){let t=typeof e.label==`string`?e.label:String(e.label);return{label:t,displayLabel:_(t,D),percentage:e.value,previousPercentage:e.previousValue}}function we({reportParams:e,max:t,deviceProperty:n=`screensize`}){let{primary:r,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:l,error:u,refetch:d}=c({...e,deviceProperty:n},{maxRows:t}),f=(0,E.useMemo)(()=>(i?.rows??[]).map(Ce),[i]),p=f.length===0&&l;return{data:f,hasComparison:a,isLoading:o,isFetching:s,isError:p,csvIsError:r.isError,csvIsPlaceholderData:r.isPlaceholderData,error:p?u:null,refetch:d}}var E,D,O=e((()=>{i(),E=t(n(),1),d(),v(),D={desktop:r(`Desktop`,`jetpack-premium-analytics-pkg`),mobile:r(`Mobile`,`jetpack-premium-analytics-pkg`),tablet:r(`Tablet`,`jetpack-premium-analytics-pkg`),phone:r(`Phone`,`jetpack-premium-analytics-pkg`),unknown:r(`Unknown`,`jetpack-premium-analytics-pkg`)}}));function Te(e){let t=new Map;for(let n of e)for(let[e,r]of Object.entries(n?.summary??{}))typeof r==`number`&&t.set(e,(t.get(e)??0)+r);let n=e=>{let t=A.indexOf(e);return t===-1?A.length:t};return[...t].sort(([e,t],[r,i])=>n(e)-n(r)||i-t).map(([e])=>e)}function Ee(e,t){let n=u((0,k.useMemo)(()=>({...e,period:t,deviceProperty:`screensize`}),[e,t])),r=n.primary.data,i=n.comparison.data,{hasComparison:a,timezone:o,periodStarts:s}=n,c=(0,k.useMemo)(()=>Te([r,a?i:void 0]).map(e=>m({primary:r,comparison:i,hasComparison:a,field:e,label:_(e,D),zone:o,periodStarts:s})),[r,i,a,o,s]),l=n.isError&&!r?.data?.length;return{devices:c,isLoading:n.isLoading,isFetching:n.isFetching,isError:l,error:l?n.error:null,csvIsError:n.primary.isError,csvIsPlaceholderData:n.primary.isPlaceholderData,timezone:o,refetch:n.refetch}}var k,A,De=e((()=>{d(),v(),k=t(n(),1),O(),A=[`desktop`,`mobile`,`tablet`]}));function j(e){return e/100}function Oe(){let{reportParams:e}=g(),{data:t,hasComparison:n,isLoading:r,isFetching:i,isError:a,csvIsError:o,csvIsPlaceholderData:s,error:c,refetch:l}=we({reportParams:e,max:10,deviceProperty:`screensize`}),u=(0,N.useMemo)(()=>t.map(e=>({label:e.displayLabel,value:j(e.percentage),previousValue:e.previousPercentage===void 0?void 0:j(e.previousPercentage)})),[t]),d=u.every(e=>!e.value),f=ge({isLoading:r,isError:a,isEmpty:d},I());return te({csv:{rows:d?[]:t,columns:Ae,filenamePrefix:`devices`,hasDateRange:!0,status:{isLoading:r,isError:o,isPlaceholderData:s}}}),(0,P.jsx)(se,{segments:u,status:{isLoading:f.isLoading,isFetching:i,isError:a,hasComparison:n,refetch:l},error:ee(c,{retryDescription:L(),onRetry:l}),empty:f.empty,format:F,variant:`half-ring`,withTotal:!1})}function ke({interval:e}){let{reportParams:t}=g(),n=o(),[i,a]=xe(`devicesChartPreviousPeriod`),c=s({...t,interval:e},l,n),{devices:u,isLoading:d,isFetching:f,isError:m,error:h,csvIsError:_,csvIsPlaceholderData:v,timezone:y,refetch:b}=Ee(t,c),se=(0,N.useMemo)(()=>u.flatMap(e=>[{label:e.label,group:e.key,data:e.current},...e.previous?.length?[{label:ne(e.label),group:e.key,data:e.previous,...e.previousAligned?{aligned:!0}:{},options:{type:`comparison`}}]:[]]),[u]),x=u.every(e=>!e.value&&!e.previousValue),S=ge({isLoading:d,isError:m,isEmpty:x},I()),C=(0,N.useMemo)(()=>u.some(e=>e.value)?p(u,{zone:y,withTime:!1,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[u,y]);return te({csv:C&&{...C,filenamePrefix:`devices-over-time`,hasDateRange:!0,status:{isLoading:d,isError:_,isPlaceholderData:v}}}),(0,P.jsx)(ae,{isLoading:S.isLoading,isFetching:f,isError:m,error:ee(h,{retryDescription:L(),onRetry:b}),isEmpty:x,empty:S.empty,renderLoading:(0,P.jsx)(oe,{}),children:(0,P.jsx)(ce,{series:se,layout:`stacked`,dataFormat:ie,tickResolution:c,comparisonLabel:re(t),legendInteractive:!0,previousPeriodShown:i,onPreviousPeriodShownChange:a})})}function M({attributes:e={}}){return(0,P.jsx)(h,{attributes:e,children:e.chartType===`bar`?(0,P.jsx)(ke,{interval:e.chartInterval}):(0,P.jsx)(Oe,{})})}var N,P,F,I,L,Ae,je=e((()=>{i(),d(),v(),N=t(n(),1),_e(),Se(),O(),De(),P=a(),F={type:`percentage`,options:{decimals:1,signDisplay:`auto`}},I=()=>r(`You don’t have devices recorded yet.`,`jetpack-premium-analytics-pkg`),L=()=>r(`We couldn't load device data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),Ae=[{label:r(`Screen size`,`jetpack-premium-analytics-pkg`),getValue:e=>e.displayLabel},{label:r(`Share (%)`,`jetpack-premium-analytics-pkg`),getValue:e=>e.percentage}]})),Me,R,Ne,Pe,Fe=e((()=>{C(),Me=t(n(),1),d(),R=x(),Ne=R.Edit,Pe={attributes:[{...R,elements:S(l),Edit:e=>e.data.chartType===`bar`?(0,Me.createElement)(Ne,e):null}],example:{attributes:{}}}})),Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge=e((()=>{Ie=`jpa/devices`,Le=`jpa/mobile`,Re=`Devices`,ze=`Top device types and screen sizes for your visitors.`,Be={content:`A breakdown of the device types your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Ve=`traffic`,He=`framed`,Ue=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`half-ring`,label:`Semi-circle chart`,icon:`jpa/chart-half-ring`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],We={name:Ie,icon:Le,title:Re,description:ze,help:Be,category:Ve,presentation:He,attributes:Ue}}));function Ke({withComparison:e}){return(0,B.jsx)(M,{attributes:{reportParams:f(e)}})}function z(e){return(0,B.jsx)(M,{attributes:{reportParams:f(!1,e)}})}function qe(e){return(0,B.jsx)(M,{...e})}function Je({withComparison:e,...t}){return(0,B.jsx)(ue,{...t,widgetType:Xe,renderModule:Ye,renderComponent:qe,attributes:{reportParams:f(e)}})}var B,Ye,Xe,Ze,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),de(),fe(),pe(),y(),ye(),be(),je(),Fe(),Ge(),B=a(),b(),ve(),Ye=`storybook/devices`,Xe=le(We,Pe),Ze={title:`Packages/Premium Analytics/Widgets/Devices`,component:M,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Devices" widget. Shows screen size breakdown (Desktop / Mobile / Tablet) as a semi-circle chart, using the global dashboard date range.`}}}},V={render:Ke,args:{withComparison:!1},decorators:[w]},H={render:Ke,args:{withComparison:!0},decorators:[w]},U={render:({withComparison:e})=>(0,B.jsx)(M,{attributes:{chartType:`bar`,reportParams:f(e)}}),args:{withComparison:!0},decorators:[w]},W={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`loading`),()=>T(`stats/devices/screensize`,null))},G={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`error`),()=>T(`stats/devices/screensize`,null))},K={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`error-retryable`),()=>T(`stats/devices/screensize`,null))},q={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`empty`),()=>T(`stats/devices/screensize`,null))},J={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Je,{...e}),args:{...me,withComparison:!0},argTypes:{...he,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Y=e=>(0,B.jsx)(M,{attributes:{chartType:`bar`,reportParams:f(!1,e)}}),X={render:()=>Y(`last-90-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`loading`),()=>T(`stats/devices/screensize`,null))},Z={render:()=>Y(`last-7-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`error-retryable`),()=>T(`stats/devices/screensize`,null))},Q={render:()=>Y(`last-30-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(T(`stats/devices/screensize`,`empty`),()=>T(`stats/devices/screensize`,null))},$=[`Default`,`WithComparison`,`BarChart`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`,`BarChartLoading`,`BarChartError`,`BarChartEmpty`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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