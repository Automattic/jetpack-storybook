import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Dt as o,Et as s,Tt as c,f as l,mr as u,t as d,tr as f}from"./src-CektuzKb.js";import{t as p}from"./src-D6oTk1l8.js";import"./constants-08Syu6pl.js";import{At as ee,R as te,Ut as ne,Wt as m,_n as re,f as ie,m as ae,pt as oe,q as se,rn as h,tn as ce}from"./charts-provider-CwsReQnj.js";import{o as le}from"./metric-tabs-chart-skeleton-aGnUr8jp.js";import{t as ue}from"./widget-state-DzXvdAfB.js";import{t as de}from"./donut-C7XIrGqR.js";import{t as fe}from"./bar-chart-skeleton-DWzKPODb.js";import{n as g,r as pe}from"./register-report-mocks-BSv4JXC4.js";import{n as _,r as v,t as y}from"./src-7APK-LHx.js";import{c as me,d as he,i as b,l as ge,o as _e,r as ve,s as ye,u as be}from"./with-widget-canvas-XuurXyoI.js";import{n as xe,t as Se}from"./use-no-views-empty-state-BaX0R6vh.js";import{n as Ce,t as we}from"./register-stats-mocks-Dsxbrh6m.js";import{n as Te,t as x}from"./force-stats-mock-state-DvcLOeOR.js";import{n as Ee,t as De}from"./use-previous-period-shown-DtzHQIRF.js";function Oe(e){let t=typeof e.label==`string`?e.label:String(e.label);return{label:t,displayLabel:h(t,C),percentage:e.value,previousPercentage:e.previousValue}}function ke({reportParams:e,max:t,deviceProperty:n=`screensize`}){let{primary:r,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:l,error:u,refetch:d}=c({...e,deviceProperty:n},{maxRows:t}),f=(0,S.useMemo)(()=>(i?.rows??[]).map(Oe),[i]),p=f.length===0&&l;return{data:f,hasComparison:a,isLoading:o,isFetching:s,isError:p,csvIsError:r.isError,csvIsPlaceholderData:r.isPlaceholderData,error:p?u:null,refetch:d}}var S,C,w=e((()=>{i(),S=t(n(),1),d(),p(),C={desktop:r(`Desktop`,`jetpack-premium-analytics-pkg`),mobile:r(`Mobile`,`jetpack-premium-analytics-pkg`),tablet:r(`Tablet`,`jetpack-premium-analytics-pkg`),phone:r(`Phone`,`jetpack-premium-analytics-pkg`),unknown:r(`Unknown`,`jetpack-premium-analytics-pkg`)}}));function T(e){let t=ie();return(0,E.useMemo)(()=>{let n=e.filter(e=>!D.includes(e)).sort();return new Map(e.map(e=>{let r=D.indexOf(e);return[e,t(r===-1?D.length+n.indexOf(e):r)]}))},[e,t])}var E,D,Ae=e((()=>{p(),E=t(n(),1),w(),D=Object.keys(C)}));function je(e){let t=new Map;for(let n of e)for(let[e,r]of Object.entries(n?.summary??{}))typeof r==`number`&&t.set(e,(t.get(e)??0)+r);let n=e=>{let t=k.indexOf(e);return t===-1?k.length:t};return[...t].sort(([e,t],[r,i])=>n(e)-n(r)||i-t).map(([e])=>e)}function Me(e,t){let n=s((0,O.useMemo)(()=>({...e,period:t,deviceProperty:`screensize`}),[e,t])),r=n.primary.data,i=n.comparison.data,{hasComparison:a,timezone:o,periodStarts:c}=n,l=(0,O.useMemo)(()=>je([r,a?i:void 0]).map(e=>m({primary:r,comparison:i,hasComparison:a,field:e,label:h(e,C),zone:o,periodStarts:c})),[r,i,a,o,c]),u=n.isError&&!r?.data?.length;return{devices:l,isLoading:n.isLoading,isFetching:n.isFetching,isError:u,error:u?n.error:null,csvIsError:n.primary.isError,csvIsPlaceholderData:n.primary.isPlaceholderData,timezone:o,refetch:n.refetch}}var O,k,Ne=e((()=>{d(),p(),O=t(n(),1),w(),k=[`desktop`,`mobile`,`tablet`]}));function A(e){return e/100}function Pe(){let{reportParams:e}=se(),{data:t,hasComparison:n,isLoading:r,isFetching:i,isError:a,csvIsError:o,csvIsPlaceholderData:s,error:c,refetch:l}=ke({reportParams:e,max:10,deviceProperty:`screensize`}),u=T((0,M.useMemo)(()=>t.map(e=>e.label),[t])),d=(0,M.useMemo)(()=>t.map(e=>({label:e.displayLabel,color:u.get(e.label),value:A(e.percentage),previousValue:e.previousPercentage===void 0?void 0:A(e.previousPercentage)})),[t,u]),f=d.every(e=>!e.value),p=xe({isLoading:r,isError:a,isEmpty:f},F());return ae({csv:{rows:f?[]:t,columns:Ie,filenamePrefix:`devices`,hasDateRange:!0,status:{isLoading:r,isError:o,isPlaceholderData:s}}}),(0,N.jsx)(de,{segments:d,status:{isLoading:p.isLoading,isFetching:i,isError:a,hasComparison:n,refetch:l},error:ce(c,{retryDescription:I(),onRetry:l}),empty:p.empty,format:P,variant:`half-ring`,withTotal:!1})}function Fe({interval:e}){let{reportParams:t}=se(),n=u(),[i,a]=Ee(`devicesChartPreviousPeriod`),s=l({...t,interval:e},o,n),{devices:c,isLoading:d,isFetching:f,isError:p,error:te,csvIsError:m,csvIsPlaceholderData:ie,timezone:h,refetch:de}=Me(t,s),g=T((0,M.useMemo)(()=>c.map(e=>e.key),[c])),pe=(0,M.useMemo)(()=>c.flatMap(e=>[{label:e.label,group:e.key,data:e.current,options:{stroke:g.get(e.key)}},...e.previous?.length?[{label:oe(e.label),group:e.key,data:e.previous,...e.previousAligned?{aligned:!0}:{},options:{type:`comparison`}}]:[]]),[c,g]),_=c.every(e=>!e.value&&!e.previousValue),v=xe({isLoading:d,isError:p,isEmpty:_},F()),y=(0,M.useMemo)(()=>c.some(e=>e.value)?ne(c,{zone:h,withTime:!1,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[c,h]);return ae({csv:y&&{...y,filenamePrefix:`devices-over-time`,hasDateRange:!0,status:{isLoading:d,isError:m,isPlaceholderData:ie}}}),(0,N.jsx)(ue,{isLoading:v.isLoading,isFetching:f,isError:p,error:ce(te,{retryDescription:I(),onRetry:de}),isEmpty:_,empty:v.empty,renderLoading:(0,N.jsx)(fe,{}),children:(0,N.jsx)(le,{series:pe,layout:`stacked`,dataFormat:ee,tickResolution:s,comparisonLabel:re(t),legendInteractive:!0,previousPeriodShown:i,onPreviousPeriodShownChange:a})})}function j({attributes:e={}}){return(0,N.jsx)(te,{attributes:e,children:e.chartType===`bar`?(0,N.jsx)(Fe,{interval:e.chartInterval}):(0,N.jsx)(Pe,{})})}var M,N,P,F,I,Ie,Le=e((()=>{i(),d(),p(),M=t(n(),1),Se(),De(),Ae(),w(),Ne(),N=a(),P={type:`percentage`,options:{decimals:1,signDisplay:`auto`}},F=()=>r(`You don’t have devices recorded yet.`,`jetpack-premium-analytics-pkg`),I=()=>r(`We couldn't load device data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),Ie=[{label:r(`Screen size`,`jetpack-premium-analytics-pkg`),getValue:e=>e.displayLabel},{label:r(`Share (%)`,`jetpack-premium-analytics-pkg`),getValue:e=>e.percentage}]})),L,R,Re,ze,Be=e((()=>{y(),L=t(n(),1),d(),R=_(),Re=R.Edit,ze={attributes:[{...R,elements:v(o),Edit:e=>e.data.chartType===`bar`?(0,L.createElement)(Re,e):null}],example:{attributes:{}}}})),Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe=e((()=>{Ve=`jpa/devices`,He=`jpa/mobile`,Ue=`Devices`,We=`Top device types and screen sizes for your visitors.`,Ge={content:`A breakdown of the device types your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Ke=`traffic`,qe=`framed`,Je=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`half-ring`,label:`Semi-circle chart`,icon:`jpa/chart-half-ring`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ye={name:Ve,icon:He,title:Ue,description:We,help:Ge,category:Ke,presentation:qe,attributes:Je}}));function Ze({withComparison:e}){return(0,B.jsx)(j,{attributes:{reportParams:f(e)}})}function z(e){return(0,B.jsx)(j,{attributes:{reportParams:f(!1,e)}})}function Qe(e){return(0,B.jsx)(j,{...e})}function $e({withComparison:e,...t}){return(0,B.jsx)(ge,{...t,widgetType:tt,renderModule:et,renderComponent:Qe,attributes:{reportParams:f(e)}})}var B,et,tt,nt,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),be(),ye(),ve(),g(),we(),Te(),Le(),Be(),Xe(),B=a(),pe(),Ce(),et=`storybook/devices`,tt=_e(Ye,ze),nt={title:`Packages/Premium Analytics/Widgets/Devices`,component:j,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Devices" widget. Shows screen size breakdown (Desktop / Mobile / Tablet) as a semi-circle chart, using the global dashboard date range.`}}}},V={render:Ze,args:{withComparison:!1},decorators:[b]},H={render:Ze,args:{withComparison:!0},decorators:[b]},U={render:({withComparison:e})=>(0,B.jsx)(j,{attributes:{chartType:`bar`,reportParams:f(e)}}),args:{withComparison:!0},decorators:[b]},W={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`loading`),()=>x(`stats/devices/screensize`,null))},G={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`error`),()=>x(`stats/devices/screensize`,null))},K={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`error-retryable`),()=>x(`stats/devices/screensize`,null))},q={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`empty`),()=>x(`stats/devices/screensize`,null))},J={tags:[`widget-dashboard`],render:e=>(0,B.jsx)($e,{...e}),args:{...me,withComparison:!0},argTypes:{...he,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Y=e=>(0,B.jsx)(j,{attributes:{chartType:`bar`,reportParams:f(!1,e)}}),X={render:()=>Y(`last-90-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`loading`),()=>x(`stats/devices/screensize`,null))},Z={render:()=>Y(`last-7-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`error-retryable`),()=>x(`stats/devices/screensize`,null))},Q={render:()=>Y(`last-30-days`),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(x(`stats/devices/screensize`,`empty`),()=>x(`stats/devices/screensize`,null))},$=[`Default`,`WithComparison`,`BarChart`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`,`BarChartLoading`,`BarChartError`,`BarChartEmpty`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`No device views in the range: the bar view's empty state.`,...Q.parameters?.docs?.description}}}}))();export{U as BarChart,Q as BarChartEmpty,Z as BarChartError,X as BarChartLoading,V as Default,q as Empty,G as Error,K as ErrorRetryable,W as Loading,J as WidgetDashboardWithWidget,H as WithComparison,$ as __namedExportsOrder,nt as default};