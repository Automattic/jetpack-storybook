import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Mt as o,Nt as s,Sr as c,_ as l,jt as u,lr as d,o as f}from"./src-DC1S54IL.js";import{t as p}from"./src-DA7v6rn9.js";import"./constants-1qk1bCDf.js";import{Bt as ee,Dt as te,Qt as m,R as ne,Vt as re,W as ie,en as h,f as g,m as ae,mn as oe,ut as se}from"./charts-provider-B0BbBOSN.js";import{o as ce}from"./metric-tabs-chart-skeleton-9AnzELKW.js";import{t as le}from"./widget-state-BOklvkR5.js";import{t as ue}from"./donut-sFBKrKUv.js";import{t as de}from"./bar-chart-skeleton-C1ydVcdx.js";import{n as _,r as fe}from"./register-report-mocks-BEKxog-Z.js";import{n as v,r as y,t as b}from"./src-Bv-8OtHb.js";import{c as pe,d as me,i as x,l as he,o as ge,r as _e,s as ve,u as ye}from"./with-widget-canvas-BTcXXmeB.js";import{n as be,t as xe}from"./register-stats-mocks-bkkvfmjA.js";import{n as Se,t as S}from"./force-stats-mock-state-B4ffND6w.js";import{n as Ce,t as we}from"./use-no-views-empty-state-zb9IFAW9.js";import{n as Te,t as Ee}from"./use-previous-period-shown-C2XUBcAB.js";function De(e){let t=typeof e.label==`string`?e.label:String(e.label);return{label:t,displayLabel:h(t,w),percentage:e.value,previousPercentage:e.previousValue}}function Oe({reportParams:e,max:t,deviceProperty:n=`screensize`}){let{primary:r,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:c,error:l,refetch:d}=u({...e,deviceProperty:n},{maxRows:t}),f=(0,C.useMemo)(()=>(i?.rows??[]).map(De),[i]),p=f.length===0&&c;return{data:f,hasComparison:a,isLoading:o,isFetching:s,isError:p,csvIsError:r.isError,csvIsPlaceholderData:r.isPlaceholderData,error:p?l:null,refetch:d}}var C,w,T=e((()=>{i(),C=t(n(),1),f(),p(),w={desktop:r(`Desktop`,`jetpack-premium-analytics-pkg`),mobile:r(`Mobile`,`jetpack-premium-analytics-pkg`),tablet:r(`Tablet`,`jetpack-premium-analytics-pkg`),phone:r(`Phone`,`jetpack-premium-analytics-pkg`),unknown:r(`Unknown`,`jetpack-premium-analytics-pkg`)}}));function E(e){let t=g();return(0,D.useMemo)(()=>{let n=e.filter(e=>!O.includes(e)).sort();return new Map(e.map(e=>{let r=O.indexOf(e);return[e,t(r===-1?O.length+n.indexOf(e):r)]}))},[e,t])}var D,O,ke=e((()=>{p(),D=t(n(),1),T(),O=Object.keys(w)}));function Ae(e){let t=new Map;for(let n of e)for(let[e,r]of Object.entries(n?.summary??{}))typeof r==`number`&&t.set(e,(t.get(e)??0)+r);let n=e=>{let t=A.indexOf(e);return t===-1?A.length:t};return[...t].sort(([e,t],[r,i])=>n(e)-n(r)||i-t).map(([e])=>e)}function je(e,t){let n=o((0,k.useMemo)(()=>({...e,period:t,deviceProperty:`screensize`}),[e,t])),r=n.primary.data,i=n.comparison.data,{hasComparison:a,timezone:s,periodStarts:c}=n,l=(0,k.useMemo)(()=>Ae([r,a?i:void 0]).map(e=>re({primary:r,comparison:i,hasComparison:a,field:e,label:h(e,w),zone:s,periodStarts:c})),[r,i,a,s,c]),u=n.isError&&!r?.data?.length;return{devices:l,isLoading:n.isLoading,isFetching:n.isFetching,isError:u,error:u?n.error:null,csvIsError:n.primary.isError,csvIsPlaceholderData:n.primary.isPlaceholderData,timezone:s,refetch:n.refetch}}var k,A,Me=e((()=>{f(),p(),k=t(n(),1),T(),A=[`desktop`,`mobile`,`tablet`]}));function j(e){return e/100}function Ne(){let{reportParams:e}=ie(),{data:t,hasComparison:n,isLoading:r,isFetching:i,isError:a,csvIsError:o,csvIsPlaceholderData:s,error:c,refetch:l}=Oe({reportParams:e,max:10,deviceProperty:`screensize`}),u=E((0,N.useMemo)(()=>t.map(e=>e.label),[t])),d=(0,N.useMemo)(()=>t.map(e=>({label:e.displayLabel,color:u.get(e.label),value:j(e.percentage),previousValue:e.previousPercentage===void 0?void 0:j(e.previousPercentage)})),[t,u]),f=d.every(e=>!e.value),p=Ce({isLoading:r,isError:a,isEmpty:f},F());return ae({csv:{rows:f?[]:t,columns:Ie,filenamePrefix:`devices`,hasDateRange:!0,status:{isLoading:r,isError:o,isPlaceholderData:s}}}),(0,P.jsx)(ue,{segments:d,status:{isLoading:p.isLoading,isFetching:i,isError:a,hasComparison:n,refetch:l},error:m(c,{retryDescription:I(),onRetry:l}),empty:p.empty,format:Fe,variant:`half-ring`,withTotal:!1})}function Pe({interval:e}){let{reportParams:t}=ie(),n=c(),[i,a]=Te(`devicesChartPreviousPeriod`),o=l({...t,interval:e},s,n),{devices:u,isLoading:d,isFetching:f,isError:p,error:ne,csvIsError:re,csvIsPlaceholderData:h,timezone:g,refetch:ue}=je(t,o),_=E((0,N.useMemo)(()=>u.map(e=>e.key),[u])),fe=(0,N.useMemo)(()=>u.flatMap(e=>[{label:e.label,group:e.key,data:e.current,options:{stroke:_.get(e.key)}},...e.previous?.length?[{label:se(e.label),group:e.key,data:e.previous,...e.previousAligned?{aligned:!0}:{},options:{type:`comparison`}}]:[]]),[u,_]),v=u.every(e=>!e.value&&!e.previousValue),y=Ce({isLoading:d,isError:p,isEmpty:v},F()),b=(0,N.useMemo)(()=>u.some(e=>e.value)?ee(u,{zone:g,withTime:!1,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[u,g]);return ae({csv:b&&{...b,filenamePrefix:`devices-over-time`,hasDateRange:!0,status:{isLoading:d,isError:re,isPlaceholderData:h}}}),(0,P.jsx)(le,{isLoading:y.isLoading,isFetching:f,isError:p,error:m(ne,{retryDescription:I(),onRetry:ue}),isEmpty:v,empty:y.empty,renderLoading:(0,P.jsx)(de,{}),children:(0,P.jsx)(ce,{series:fe,layout:`stacked`,dataFormat:te,tickResolution:o,comparisonLabel:oe(t),legendInteractive:!0,previousPeriodShown:i,onPreviousPeriodShownChange:a})})}function M({attributes:e={}}){return(0,P.jsx)(ne,{attributes:e,children:e.chartType===`bar`?(0,P.jsx)(Pe,{interval:e.chartInterval}):(0,P.jsx)(Ne,{})})}var N,P,Fe,F,I,Ie,Le=e((()=>{i(),f(),p(),N=t(n(),1),we(),Ee(),ke(),T(),Me(),P=a(),Fe={type:`percentage`,options:{decimals:1,signDisplay:`auto`}},F=()=>r(`You don’t have devices recorded yet.`,`jetpack-premium-analytics-pkg`),I=()=>r(`We couldn't load device data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),Ie=[{label:r(`Screen size`,`jetpack-premium-analytics-pkg`),getValue:e=>e.displayLabel},{label:r(`Share (%)`,`jetpack-premium-analytics-pkg`),getValue:e=>e.percentage}]})),L,R,Re,ze,Be=e((()=>{b(),L=t(n(),1),f(),R=v(),Re=R.Edit,ze={attributes:[{...R,elements:y(s),Edit:e=>e.data.chartType===`bar`?(0,L.createElement)(Re,e):null}],example:{attributes:{}}}})),Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe=e((()=>{Ve=`jpa/devices`,He=`jpa/mobile`,Ue=`Devices`,We=`Top device types and screen sizes for your visitors.`,Ge={content:`A breakdown of the device types your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Ke=`traffic`,qe=`framed`,Je=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`half-ring`,label:`Semi-circle chart`,icon:`jpa/chart-half-ring`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ye={name:Ve,icon:He,title:Ue,description:We,help:Ge,category:Ke,presentation:qe,attributes:Je}}));function Ze({withComparison:e}){return(0,B.jsx)(M,{attributes:{reportParams:d(e)}})}function z(e){return(0,B.jsx)(M,{attributes:{reportParams:d(!1,e)}})}function Qe(e){return(0,B.jsx)(M,{...e})}function $e({withComparison:e,...t}){return(0,B.jsx)(he,{...t,widgetType:tt,renderModule:et,renderComponent:Qe,attributes:{reportParams:d(e)}})}var B,et,tt,nt,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{f(),ye(),ve(),_e(),_(),xe(),Se(),Le(),Be(),Xe(),B=a(),fe(),be(),et=`storybook/devices`,tt=ge(Ye,ze),nt={title:`Packages/Premium Analytics/Widgets/Devices`,component:M,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Devices" widget. Shows screen size breakdown (Desktop / Mobile / Tablet) as a semi-circle chart, using the global dashboard date range.`}}}},V={render:Ze,args:{withComparison:!1},decorators:[x]},H={render:Ze,args:{withComparison:!0},decorators:[x]},U={render:({withComparison:e})=>(0,B.jsx)(M,{attributes:{chartType:`bar`,reportParams:d(e)}}),args:{withComparison:!0},decorators:[x]},W={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`loading`),()=>S(`stats/devices/screensize`,null))},G={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`error`),()=>S(`stats/devices/screensize`,null))},K={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`error-retryable`),()=>S(`stats/devices/screensize`,null))},q={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`empty`),()=>S(`stats/devices/screensize`,null))},J={tags:[`widget-dashboard`],render:e=>(0,B.jsx)($e,{...e}),args:{...pe,withComparison:!0},argTypes:{...me,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Y=e=>(0,B.jsx)(M,{attributes:{chartType:`bar`,reportParams:d(!1,e)}}),X={render:()=>Y(`last-90-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`loading`),()=>S(`stats/devices/screensize`,null))},Z={render:()=>Y(`last-7-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`error-retryable`),()=>S(`stats/devices/screensize`,null))},Q={render:()=>Y(`last-30-days`),tags:[`!autodocs`],decorators:[x],beforeEach:()=>(S(`stats/devices/screensize`,`empty`),()=>S(`stats/devices/screensize`,null))},$=[`Default`,`WithComparison`,`BarChart`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`,`BarChartLoading`,`BarChartError`,`BarChartEmpty`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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