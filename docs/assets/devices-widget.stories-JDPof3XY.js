import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{t as a}from"./src-0D8xOub2.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-utRv4bWQ.js";import{g as u,m as d}from"./field-types-BQeEJqqZ.js";import{c as f,d as p,i as m,o as h,p as g,r as _,s as ee,u as v}from"./with-widget-canvas-BY9GXlxu.js";import{n as y}from"./use-global-charts-context-dVOmL33d.js";import{i as te,n as b}from"./report-scope-Dle2snYc.js";import{lt as ne,st as x}from"./report-params-DdoMKHaS.js";import{n as re,t as ie}from"./use-report-actions-CL7RYkMv.js";import{a as ae,i as oe,o as se,r as ce,s as le,t as ue}from"./format-display-label-CdQI14MM.js";import{a as de,n as fe,o as pe,t as me}from"./format-comparison-series-label-DsdvkXRb.js";import{n as he,t as ge}from"./describe-error-B-MjnTB8.js";import{n as _e,t as ve}from"./build-metric-tab-DRYxlkjt.js";import{n as ye,t as be}from"./metric-tabs-csv-DWTbVyKY.js";import{n as xe,t as Se}from"./headline-count-format-C3cqMzyU.js";import{n as Ce,t as we}from"./comparative-bar-chart-CI4iSS6i.js";import{n as Te,t as Ee}from"./donut-DLNDdWiL.js";import{n as De,t as Oe}from"./widget-state-DY3QiK4z.js";import{n as ke,r as S}from"./context-CCSOLDMa.js";import{n as Ae,t as je}from"./bar-chart-skeleton-DERKq9fi.js";import{n as Me,r as Ne,t as Pe}from"./chart-interval-field-DAJpfBP6.js";import{n as Fe,t as Ie}from"./register-stats-mocks-THtiHKyb.js";import{n as Le,t as C}from"./force-stats-mock-state-BCdvxKMW.js";import{n as w,t as Re}from"./use-no-views-empty-state-D_8AwFn1.js";import{n as ze,t as Be}from"./use-previous-period-shown-DSEP2Bm1.js";function Ve(){let{getElementStyles:e}=y();return(0,T.useCallback)(t=>e({index:t}).color,[e])}var T;function E(){return(E=e((()=>{a(),T=t()})))()}function He(e){let t=typeof e.label==`string`?e.label:String(e.label);return{label:t,displayLabel:ue(t,O),percentage:e.value,previousPercentage:e.previousValue}}function Ue({reportParams:e,max:t,deviceProperty:n=`screensize`}){let r={...e,deviceProperty:n},{primary:i,comparisonRows:a,hasComparison:o,isLoading:s,isFetching:c,isError:l,error:u,refetch:d}=oe(r,{maxRows:t}),f=(0,D.useMemo)(()=>(a?.rows??[]).map(He),[a]),p=f.length===0&&l;return{data:f,hasComparison:o,isLoading:s,isFetching:c,isError:p,csvIsError:i.isError,csvIsPlaceholderData:i.isPlaceholderData,error:p?u:null,refetch:d}}var D,O;function k(){return(k=e((()=>{r(),D=t(),ce(),O={desktop:n(`Desktop`,`jetpack-premium-analytics-pkg`),mobile:n(`Mobile`,`jetpack-premium-analytics-pkg`),tablet:n(`Tablet`,`jetpack-premium-analytics-pkg`),phone:n(`Phone`,`jetpack-premium-analytics-pkg`),unknown:n(`Unknown`,`jetpack-premium-analytics-pkg`)}})))()}function A(e){let t=Ve();return(0,We.useMemo)(()=>{let n=e.filter(e=>!j.includes(e)).sort();return new Map(e.map(e=>{let r=j.indexOf(e);return[e,t(r===-1?j.length+n.indexOf(e):r)]}))},[e,t])}var We,j;function Ge(){return(Ge=e((()=>{E(),We=t(),k(),j=Object.keys(O)})))()}function Ke(e){let t=new Map;for(let n of e)for(let[e,r]of Object.entries(n?.summary??{}))typeof r==`number`&&t.set(e,(t.get(e)??0)+r);let n=e=>{let t=N.indexOf(e);return t===-1?N.length:t};return[...t].sort(([e,t],[r,i])=>n(e)-n(r)||i-t).map(([e])=>e)}function qe(e,t){let n=(0,M.useMemo)(()=>({...e,period:t,deviceProperty:`screensize`}),[e,t]),r=ae(n),i=r.primary.data,a=r.comparison.data,{hasComparison:o,timezone:s,periodStarts:c}=r,l=(0,M.useMemo)(()=>Ke([i,o?a:void 0]).map(e=>ve({primary:i,comparison:a,hasComparison:o,field:e,label:ue(e,O),zone:s,periodStarts:c})),[i,a,o,s,c]),u=r.isError&&!i?.data?.length;return{devices:l,isLoading:r.isLoading,isFetching:r.isFetching,isError:u,error:u?r.error:null,csvIsError:r.primary.isError,csvIsPlaceholderData:r.primary.isPlaceholderData,timezone:s,refetch:r.refetch}}var M,N;function Je(){return(Je=e((()=>{ce(),_e(),M=t(),k(),N=[`desktop`,`mobile`,`tablet`]})))()}function Ye(e){return e/100}function Xe(){let{reportParams:e}=S(),{data:t,hasComparison:n,isLoading:r,isFetching:i,isError:a,csvIsError:o,csvIsPlaceholderData:s,error:c,refetch:l}=Ue({reportParams:e,max:10,deviceProperty:`screensize`}),u=A((0,F.useMemo)(()=>t.map(e=>e.label),[t])),d=(0,F.useMemo)(()=>t.map(e=>({label:e.displayLabel,color:u.get(e.label),value:Ye(e.percentage),previousValue:e.previousPercentage===void 0?void 0:Ye(e.previousPercentage)})),[t,u]),f=d.every(e=>!e.value),p=w({isLoading:r,isError:a,isEmpty:f},L());return re({csv:{rows:f?[]:t,columns:$e,filenamePrefix:`devices`,hasDateRange:!0,status:{isLoading:r,isError:o,isPlaceholderData:s}}}),(0,I.jsx)(Ee,{segments:d,status:{isLoading:p.isLoading,isFetching:i,isError:a,hasComparison:n,refetch:l},error:ge(c,{retryDescription:R(),onRetry:l}),empty:p.empty,format:Qe,variant:`half-ring`,withTotal:!1})}function Ze({interval:e}){let{reportParams:t}=S(),r=te(),[i,a]=ze(`devicesChartPreviousPeriod`),o=d({...t,interval:e},se,r),{devices:s,isLoading:c,isFetching:l,isError:u,error:f,csvIsError:p,csvIsPlaceholderData:m,timezone:h,refetch:g}=qe(t,o),_=A((0,F.useMemo)(()=>s.map(e=>e.key),[s])),ee=(0,F.useMemo)(()=>s.flatMap(e=>[{label:e.label,group:e.key,data:e.current,options:{stroke:_.get(e.key)}},...e.previous?.length?[{label:me(e.label),group:e.key,data:e.previous,...e.previousAligned?{aligned:!0}:{},options:{type:`comparison`}}]:[]]),[s,_]),v=s.every(e=>!e.value&&!e.previousValue),y=w({isLoading:c,isError:u,isEmpty:v},L()),b=(0,F.useMemo)(()=>s.some(e=>e.value)?ye(s,{zone:h,withTime:!1,dateLabel:n(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[s,h]);return re({csv:b&&{...b,filenamePrefix:`devices-over-time`,hasDateRange:!0,status:{isLoading:c,isError:p,isPlaceholderData:m}}}),(0,I.jsx)(Oe,{isLoading:y.isLoading,isFetching:l,isError:u,error:ge(f,{retryDescription:R(),onRetry:g}),isEmpty:v,empty:y.empty,renderLoading:(0,I.jsx)(je,{}),children:(0,I.jsx)(we,{series:ee,layout:`stacked`,dataFormat:Se,tickResolution:o,comparisonLabel:de(t),legendInteractive:!0,previousPeriodShown:i,onPreviousPeriodShownChange:a})})}function P({attributes:e={}}){return(0,I.jsx)(l,{attributes:e,locksBeforeHistoryWindow:!0,children:e.chartType===`bar`?(0,I.jsx)(Ze,{interval:e.chartInterval}):(0,I.jsx)(Xe,{})})}var F,I,Qe,L,R,$e;function et(){return(et=e((()=>{r(),le(),u(),b(),Ae(),Ce(),Te(),xe(),De(),he(),fe(),pe(),be(),o(),ie(),ke(),F=t(),Re(),Be(),Ge(),k(),Je(),I=i(),Qe={type:`percentage`,options:{decimals:1,signDisplay:`auto`}},L=()=>n(`You don’t have devices recorded yet.`,`jetpack-premium-analytics-pkg`),R=()=>n(`We couldn't load device data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),$e=[{label:n(`Screen size`,`jetpack-premium-analytics-pkg`),getValue:e=>e.displayLabel},{label:n(`Share (%)`,`jetpack-premium-analytics-pkg`),getValue:e=>e.percentage}]})))()}var tt,z,nt,rt;function it(){return(it=e((()=>{Ne(),tt=t(),le(),z=Pe(),nt=z.Edit,rt={attributes:[{...z,elements:Me(se),Edit:e=>e.data.chartType===`bar`?(0,tt.createElement)(nt,e):null}],example:{attributes:{}}}})))()}var at,ot,st,ct,lt,ut,dt,ft,pt;function mt(){return(mt=e((()=>{at=`jpa/devices`,ot=`jpa/mobile`,st=`Devices`,ct=`Top device types and screen sizes for your visitors.`,lt={content:`A breakdown of the device types your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},ut=`traffic`,dt=`framed`,ft=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`half-ring`,label:`Semi-circle chart`,icon:`jpa/chart-half-ring`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],pt={name:at,icon:ot,title:st,description:ct,help:lt,category:ut,presentation:dt,attributes:ft}})))()}function ht({withComparison:e}){return(0,V.jsx)(P,{attributes:{reportParams:x(e)}})}function B(e){return(0,V.jsx)(P,{attributes:{reportParams:x(!1,e)}})}function gt(e){return(0,V.jsx)(P,{...e})}function _t({withComparison:e,...t}){return(0,V.jsx)(v,{...t,widgetType:yt,renderModule:vt,renderComponent:gt,attributes:{reportParams:x(e)}})}var V,vt,yt,bt,H,U,W,G,K,q,J,Y,X,Z,Q,$,xt;function St(){return(St=e((()=>{ne(),p(),ee(),_(),s(),Ie(),Le(),et(),it(),mt(),V=i(),c(),Fe(),vt=`storybook/devices`,yt=h(pt,rt),bt={title:`Packages/Premium Analytics/Widgets/Devices`,component:P,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Devices" widget. Shows screen size breakdown (Desktop / Mobile / Tablet) as a semi-circle chart, using the global dashboard date range.`}}}},H={render:ht,args:{withComparison:!1},decorators:[m]},U={render:ht,args:{withComparison:!0},decorators:[m]},W={render:({withComparison:e})=>(0,V.jsx)(P,{attributes:{chartType:`bar`,reportParams:x(e)}}),args:{withComparison:!0},decorators:[m]},G={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`loading`),()=>C(`stats/devices/screensize`,null))},K={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`error`),()=>C(`stats/devices/screensize`,null))},q={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`error-retryable`),()=>C(`stats/devices/screensize`,null))},J={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`empty`),()=>C(`stats/devices/screensize`,null))},Y={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(_t,{...e}),args:{...f,withComparison:!0},argTypes:{...g,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},X=e=>(0,V.jsx)(P,{attributes:{chartType:`bar`,reportParams:x(!1,e)}}),Z={render:()=>X(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`loading`),()=>C(`stats/devices/screensize`,null))},Q={render:()=>X(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`error-retryable`),()=>C(`stats/devices/screensize`,null))},$={render:()=>X(`last-30-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(C(`stats/devices/screensize`,`empty`),()=>C(`stats/devices/screensize`,null))},xt=[`Default`,`WithComparison`,`BarChart`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`,`BarChartLoading`,`BarChartError`,`BarChartEmpty`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderDevicesWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas]
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderDevicesWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`The bar view: views by screen size in each bucket of the range, stacked. Its legend can show the
previous period's total beside each stack.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'loading');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...G.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'error');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...K.parameters?.docs?.source},description:{story:`The fetch failed with a permission-gated 403: the widget shows the neutral
"You don't have access to this data." copy and no Retry action, since a
permission gate is deterministic and retrying cannot clear it.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'error-retryable');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...q.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderDevicesOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'empty');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderBarOnPreset('last-90-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'loading');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`The bar view's first load.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderBarOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'error-retryable');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`The bar view's request failed: its error state offers a Retry.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => renderBarOnPreset('last-30-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices/screensize', 'empty');
    return () => forceStatsMockState('stats/devices/screensize', null);
  }
}`,...$.parameters?.docs?.source},description:{story:`No device views in the range: the bar view's empty state.`,...$.parameters?.docs?.description}}}})))()}St();export{W as BarChart,$ as BarChartEmpty,Q as BarChartError,Z as BarChartLoading,H as Default,J as Empty,K as Error,q as ErrorRetryable,G as Loading,Y as WidgetDashboardWithWidget,U as WithComparison,xt as __namedExportsOrder,bt as default};