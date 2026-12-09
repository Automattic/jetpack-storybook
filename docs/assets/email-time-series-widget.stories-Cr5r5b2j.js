import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,r as n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{j as a,t as o}from"./build-module-Dxhc9xxH.js";import{$ as ee,Z as te,et as ne,fr as s,o as c,rr as re,rt as l,tt as ie}from"./src-Cw-vJ0XH.js";import{_ as ae,t as u,y as d}from"./src-Bz8yvGUy.js";import{t as f}from"./src-BicbQ8Gn.js";import{t as oe}from"./chart-empty-state-ZHeKrpAA.js";import{Bt as se,Dt as ce,Qt as le,R as p,W as ue,m as de}from"./charts-provider-DFa5K7q9.js";import{r as fe,t as pe}from"./metric-tabs-chart-skeleton-DPOJMz6I.js";import{t as me}from"./widget-state-uQoCENk0.js";import{n as he,t as m}from"./with-chart-theme-TLqsZfCJ.js";import{n as h,r as g,s as _}from"./register-report-mocks-BSGiNtx7.js";import{c as v,d as y,i as b,l as ge,o as _e,r as ve,s as ye,u as be}from"./with-widget-canvas-CbqnxDLq.js";import{n as xe,r as Se,t as Ce}from"./with-site-time-zone-Bh39N5LR.js";var x,S,we=e((()=>{x=`_root_3q2cr_1`,S={root:x}}));function Te(e){return t(e===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`)}function Ee(e){return e===`clicks`?e=>n(`%s Click`,`%s Clicks`,e,`jetpack-premium-analytics-pkg`):e=>n(`%s Open`,`%s Opens`,e,`jetpack-premium-analytics-pkg`)}function De({metric:e,chartType:n,sendWindow:r,sentAt:i}){let{reportParams:o}=ue(),s=re(o.post_id),c=s>0,l=te(),u=(0,a.useMemo)(()=>ie(r,{day:o.from,sentAt:i},ae()),[r,o.from,i,l]),f=u?.interval??`day`,p=(0,a.useMemo)(()=>u?{...o,preset:void 0,...u}:{...o,interval:f},[o,u,f]),he=ne(s,p,{enabled:c&&e===`opens`}),m=ee(s,p,{enabled:c&&e===`clicks`}),h=e===`clicks`?m:he,g=(0,a.useCallback)(()=>{h.refetch()},[h]),_=h.data,v=T[e],y=(0,a.useMemo)(()=>{let t=(_?.data??[]).flatMap(e=>{let t=d(e.date_start,h.timezone),n=d(e.date_end,h.timezone),r=Number(e[v]??0);return t?[n?{date:t,endDate:n,value:r}:{date:t,value:r}]:[]});return[{key:v,label:Te(e),countLabel:Ee(e),value:t.reduce((e,t)=>e+t.value,0),current:t}]},[_,v,e,h.timezone]);return de({csv:{...(0,a.useMemo)(()=>se(y[0].current.some(e=>(e.value??0)>0)?y:[],{zone:h.timezone,withTime:f===`hour`,dateLabel:t(`Date`,`jetpack-premium-analytics-pkg`)}),[y,h.timezone,f]),filenamePrefix:`email-${s}-${e}`,...u?{range:{from:u.from,to:u.to}}:{hasDateRange:!0},status:{isLoading:h.isLoading,isError:h.isError,isPlaceholderData:h.isPlaceholderData}}}),(0,w.jsx)(`div`,{className:S.root,children:(0,w.jsx)(me,{isLoading:h.isLoading,isFetching:h.isFetching,isError:h.isError,isEmpty:!c,error:le(h.error,{retryDescription:t(`We couldn't load this email's timeline. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:g}),empty:{description:t(`Open an email report to see its timeline here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,w.jsx)(pe,{}),children:(0,w.jsx)(fe,{metrics:y,dataFormat:ce,chartType:n,tickResolution:f,empty:(0,w.jsx)(oe,{}),hideSingleMetricLabel:!0})})})}function C({attributes:e={}}){return(0,w.jsx)(p,{attributes:e,children:(0,w.jsx)(De,{metric:e.metric??`opens`,chartType:e.chartType===`bar`?`bar`:`line`,sendWindow:l(e.sendWindow),sentAt:e.reportParams?.sent_at})})}var w,T,Oe=e((()=>{c(),u(),f(),o(),r(),we(),w=i(),T={opens:`opens_count`,clicks:`clicks_count`}})),E,ke=e((()=>{c(),E={attributes:[{id:`sendWindow`,getValue:({item:e})=>l(e.sendWindow)}],example:{attributes:{metric:`opens`,chartType:`line`}}}})),D,O,k,A,j,M,N,P,F,Ae=e((()=>{D=`jpa/email-time-series`,O=`jpa/envelope`,k=`Email performance`,A=`A single email's opens or clicks over time since it was sent.`,j={content:`How a single email performed since it was sent: opens or clicks by the hour over the first 24 hours, by the day over the first week or the first 30 days, or by the month over all time.`},M=`stats`,N=`framed`,P=[{id:`sendWindow`,type:`jpa/select`,label:`Time since send`,relevance:`high`,elements:[{value:`first-24-hours`,label:`First 24 hours`},{value:`first-week`,label:`First week`},{value:`first-30-days`,label:`First 30 days`},{value:`all-time`,label:`All time`}]},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,attributes:P}}));function I({metric:e,sendWindow:t,chartType:n},r=!1){return{reportParams:{...s(r),post_id:V},metric:e,sendWindow:t,chartType:n}}function L(e){return(0,z.jsx)(C,{attributes:I(e)})}function R(e){return(0,z.jsx)(C,{attributes:{reportParams:{...s(!1),post_id:e},metric:`opens`}})}function je({metric:e,sendWindow:t,chartType:n,...r}){return(0,z.jsx)(ge,{...r,widgetType:_e(F,E),renderModule:B,renderComponent:C,attributes:I({metric:e,sendWindow:t,chartType:n},!0)})}var z,B,V,H,U,Me,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{c(),h(),m(),be(),ye(),ve(),Ce(),Oe(),ke(),Ae(),z=i(),g(),B=`storybook/email-time-series`,V=1234,H=[`opens`,`clicks`],U=F.attributes[0].elements.map(e=>e.value),Me={title:`Packages/Premium Analytics/Widgets/EmailTimeSeries`,component:C,tags:[`autodocs`],argTypes:{...xe,metric:{control:`select`,options:H},sendWindow:{control:`select`,options:U},chartType:{control:`radio`,options:[`line`,`bar`]}},parameters:{docs:{description:{component:`The "Email performance" widget. Draws a single sent email's opens or clicks since it was sent — the chart section of the legacy email detail page. Its own "Time since send" control picks the window and with it the bucket: the first 24 hours by the hour, the first week or first 30 days by the day, all time by the month, each as the endpoint returns it. The window is counted from the start of the host's range, which the post page pins to the send day. Scoped to one email via a mocked \`reportParams.post_id\`. The post detail page has no comparison control, so comparison report params are ignored.`}}},decorators:[he,Se]},W={render:L,args:{metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},G={render:L,args:{metric:`clicks`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},K={render:L,args:{metric:`opens`,sendWindow:`all-time`,chartType:`line`},decorators:[b]},q={render:L,args:{metric:`opens`,sendWindow:`first-24-hours`,chartType:`line`},decorators:[b]},J={render:()=>R(5701),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(_(`stats/opens/emails`,`loading`),()=>_(`stats/opens/emails`,null))},Y={render:()=>R(5702),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(_(`stats/opens/emails`,`error`),()=>_(`stats/opens/emails`,null))},X={render:()=>R(5703),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(_(`stats/opens/emails`,`empty`),()=>_(`stats/opens/emails`,null))},Z={render:()=>(0,z.jsx)(C,{attributes:{reportParams:s(!1),metric:`opens`}}),decorators:[b]},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(je,{...e}),args:{...v,metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},argTypes:{...y,metric:{control:`select`,options:H},sendWindow:{control:`select`,options:U},chartType:{control:`radio`,options:[`line`,`bar`]}}},$=[`Default`,`Clicks`,`AllTime`,`FirstTwentyFourHours`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'opens',
    sendWindow: 'first-30-days',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...W.parameters?.docs?.source},description:{story:`Default populated state — the selected email's opens per day over its first 30 days.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'clicks',
    sendWindow: 'first-30-days',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`The clicks timeline used by the fixed Email clicks composition.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'opens',
    sendWindow: 'all-time',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`All time: one bucket per calendar month, from the month of the send.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'opens',
    sendWindow: 'first-24-hours',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`The first 24 hours. The endpoint anchors its hourly buckets on the start
day's midnight, so the mock returns buckets from before the window opens and
the data layer trims them (WOOA7S-1840).`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailTimeSeriesForState(5701),
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'loading');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailTimeSeriesForState(5702),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'error');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailTimeSeriesForState(5703),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'empty');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no buckets: the widget shows its empty state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <EmailTimeSeriesRender attributes={{
    reportParams: getDefaultQueryParams(false),
    metric: 'opens'
  }} />,
  decorators: [withWidgetCanvas]
}`,...Z.parameters?.docs?.source},description:{story:'No email selected: `reportParams.post_id` is unset, so no request is made and\nthe empty state prompts to open an email report instead of "no activity".',...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <EmailTimeSeriesDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    metric: 'opens',
    sendWindow: 'first-30-days',
    chartType: 'line'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    metric: {
      control: 'select',
      options: METRIC_OPTIONS
    },
    sendWindow: {
      control: 'select',
      options: SEND_WINDOW_OPTIONS
    },
    chartType: {
      control: 'radio',
      options: ['line', 'bar']
    }
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as AllTime,G as Clicks,W as Default,X as Empty,Y as Error,q as FirstTwentyFourHours,J as Loading,Z as NoEmailSelected,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,Me as default};