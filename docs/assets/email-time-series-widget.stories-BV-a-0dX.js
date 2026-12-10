import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{Cn as s,Hn as c,Sn as l,Un as u}from"./dataviews-BRlCV1Af.js";import{N as d,P as f}from"./parseISO-BllLQ-t3.js";import{d as ee,o as te,s as p,u as m}from"./primary-DHywHJFP.js";import{d as h,n as g,r as _,s as v,u as ne}from"./register-report-mocks-CKCoB65E.js";import{_ as re,g as ie,y as ae}from"./field-types-CGPgM4Zh.js";import{a as oe,r as y,s as se}from"./tz-Bj9z7-pT.js";import{i as ce,r as le}from"./date-Copanrn3.js";import{F as ue,N as de,P as fe,at as pe,c as me,d as he,f as ge,i as b,it as _e,l as ve,o as ye,ot as be,p as xe,r as Se,s as Ce,st as x,u as we}from"./with-widget-canvas-GYfvcJZz.js";import{i as Te,n as S,t as C}from"./reporting-time-zone-DdETFPW6.js";import{n as Ee,t as De}from"./chart-empty-state-lYAcHR0h.js";import{Q as w,et as Oe,l as ke,n as Ae,t as je}from"./use-site-day-06k3MTkH.js";import{n as Me,t as Ne}from"./use-report-actions-Czcr4lsk.js";import{n as Pe,r as T}from"./use-stats-query-BqCPXsZF.js";import{n as Fe,t as Ie}from"./describe-error-DsDtHj2-.js";import{n as Le,t as Re}from"./metric-tabs-csv-Bh0P7MMy.js";import{n as ze,t as Be}from"./headline-count-format-C3cqMzyU.js";import{n as Ve,t as He}from"./widget-state-CfL6jLCV.js";import{n as Ue,r as We}from"./context-CCSOLDMa.js";import{i as Ge,n as Ke,r as qe,t as Je}from"./metric-tabs-chart-skeleton-B5wUiLJy.js";import{n as Ye,t as Xe}from"./with-chart-theme-Cq9_Amli.js";import{n as Ze,r as Qe,t as $e}from"./with-site-time-zone-XLV6M8j9.js";function E(e){return O.includes(e)?e:k}function D(e,t){if(typeof e!=`string`&&!(e instanceof Date))return;let n=se(e,t);return Number.isNaN(n.getTime())?void 0:n}function et(e,t,n,r=new Date){let i=D(t.day,n);if(!i)return;let a=i,o,s=`day`;switch(e){case`first-24-hours`:a=p(D(t.sentAt,n)??i),o=se(m(a,24).getTime()-1,n),s=`hour`;break;case`first-week`:o=y(d(i,6),n);break;case`all-time`:o=y(l(c(i,119)),n),s=`month`;break;default:o=y(d(i,29),n)}let u=y(r,n);return{from:a,to:o<u?o:u,interval:s}}function tt(e,t,n,r=new Date){let i=et(e,t,n,r);return i&&{from:C(i.from),to:C(i.to),interval:i.interval}}var O,k;function A(){return(A=e((()=>{S(),oe(),f(),ee(),u(),s(),te(),O=[`first-24-hours`,`first-week`,`first-30-days`,`all-time`],k=`first-30-days`})))()}function nt(e){let t=N(e.period),n=e.days??(t===`hour`?1:30),r=le(e.start_date),i=le(e.end_date);return t===`month`&&r&&i?{period:t,quantity:rt(r,i),date:F(r)}:{period:t===`hour`?t:`day`,quantity:t===`hour`?P(n,e.end_date):n,...e.start_date?{date:e.start_date}:{}}}function j(e,t,n){let r=ae(n),i=nt(r),a={...i,stats_fields:`timeline`},o=fe(r),s=i.period===`month`?{...o,start_date:r.start_date,end_date:r.end_date}:o;return xe({name:`email-${e}-time-series`,version:`1.1`,endpoint:`stats/${e}/emails/${t}`,params:a,sanitizer:`emailTimeSeries`,windowEnd:r.end_date??null,...s?{sanitizerParams:s}:{},enabled:M(t)&&!!a.date})}var M,N,P,F,rt,it,at;function ot(){return(ot=e((()=>{ce(),de(),A(),re(),ge(),M=e=>Number.isInteger(e)&&e>0,N=e=>e===`hour`||e===`month`?e:`day`,P=(e,t)=>Math.max(1,24*(e-1)+ue(t)+1),F=e=>`${e.slice(0,7)}-01`,rt=(e,t)=>Math.min(120,ie(`month`,e,t)),it=(e,t)=>j(`opens`,e,t),at=(e,t)=>j(`clicks`,e,t)})))()}function st(e,t,n){return{...T(it(e,t),n),timezone:pe(t.timezone)}}function ct(e,t,n){return{...T(at(e,t),n),timezone:pe(t.timezone)}}function lt(){return(lt=e((()=>{ot(),_e(),Pe()})))()}var ut,dt;function ft(){return(ft=e((()=>{ut=`_root_3q2cr_1`,dt={root:ut}})))()}function pt(e){return t(e===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`)}function mt(e){return e===`clicks`?e=>n(`%s Click`,`%s Clicks`,e,`jetpack-premium-analytics-pkg`):e=>n(`%s Open`,`%s Opens`,e,`jetpack-premium-analytics-pkg`)}function ht({metric:e,chartType:n,sendWindow:r,sentAt:i}){let{reportParams:a}=We(),s=ke(a.post_id),c=s>0,l=Ae(),u=(0,o.useMemo)(()=>tt(r,{day:a.from,sentAt:i},Te()),[r,a.from,i,l]),d=u?.interval??`day`,f=(0,o.useMemo)(()=>u?{...a,preset:void 0,...u}:{...a,interval:d},[a,u,d]),ee=st(s,f,{enabled:c&&e===`opens`}),te=ct(s,f,{enabled:c&&e===`clicks`}),p=e===`clicks`?te:ee,m=(0,o.useCallback)(()=>{p.refetch()},[p]),h=p.data,g=gt[e],_=(0,o.useMemo)(()=>{let t=(h?.data??[]).flatMap(e=>{let t=x(e.date_start,p.timezone),n=x(e.date_end,p.timezone),r=Number(e[g]??0);return t?[n?{date:t,endDate:n,value:r}:{date:t,value:r}]:[]});return[{key:g,label:pt(e),countLabel:mt(e),value:t.reduce((e,t)=>e+t.value,0),current:t}]},[h,g,e,p.timezone]),v=(0,o.useMemo)(()=>Le(_[0].current.some(e=>(e.value??0)>0)?_:[],{zone:p.timezone,withTime:d===`hour`,dateLabel:t(`Date`,`jetpack-premium-analytics-pkg`)}),[_,p.timezone,d]);return Me({csv:{...v,filenamePrefix:`email-${s}-${e}`,...u?{range:{from:u.from,to:u.to}}:{hasDateRange:!0},status:{isLoading:p.isLoading,isError:p.isError,isPlaceholderData:p.isPlaceholderData}}}),(0,L.jsx)(`div`,{className:dt.root,children:(0,L.jsx)(He,{isLoading:p.isLoading,isFetching:p.isFetching,isError:p.isError,isEmpty:!c,error:Ie(p.error,{retryDescription:t(`We couldn't load this email's timeline. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:m}),empty:{description:t(`Open an email report to see its timeline here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,L.jsx)(Je,{}),children:(0,L.jsx)(qe,{metrics:_,dataFormat:Be,chartType:n,tickResolution:d,empty:(0,L.jsx)(De,{}),hideSingleMetricLabel:!0})})})}function I({attributes:e={}}){let t=e.metric??`opens`,n=e.chartType===`bar`?`bar`:`line`;return(0,L.jsx)(ne,{attributes:e,children:(0,L.jsx)(ht,{metric:t,chartType:n,sendWindow:E(e.sendWindow),sentAt:e.reportParams?.sent_at})})}var L,gt;function _t(){return(_t=e((()=>{A(),lt(),je(),S(),be(),ze(),Ee(),Ge(),Ke(),h(),Ve(),Fe(),Re(),Ne(),Ue(),a(),r(),ft(),L=i(),gt={opens:`opens_count`,clicks:`clicks_count`}})))()}var vt;function yt(){return(yt=e((()=>{A(),vt={attributes:[{id:`sendWindow`,getValue:({item:e})=>E(e.sendWindow)}],example:{attributes:{metric:`opens`,chartType:`line`}}}})))()}var bt,xt,St,Ct,wt,Tt,Et,Dt,R;function Ot(){return(Ot=e((()=>{bt=`jpa/email-time-series`,xt=`jpa/envelope`,St=`Email performance`,Ct=`A single email's opens or clicks over time since it was sent.`,wt={content:`How a single email performed since it was sent: opens or clicks by the hour over the first 24 hours, by the day over the first week or the first 30 days, or by the month over all time.`},Tt=`stats`,Et=`framed`,Dt=[{id:`sendWindow`,type:`jpa/select`,label:`Time since send`,relevance:`high`,elements:[{value:`first-24-hours`,label:`First 24 hours`},{value:`first-week`,label:`First week`},{value:`first-30-days`,label:`First 30 days`},{value:`all-time`,label:`All time`}]},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],R={name:bt,icon:xt,title:St,description:Ct,help:wt,category:Tt,presentation:Et,attributes:Dt}})))()}function kt({metric:e,sendWindow:t,chartType:n},r=!1){return{reportParams:{...w(r),post_id:jt},metric:e,sendWindow:t,chartType:n}}function z(e){return(0,V.jsx)(I,{attributes:kt(e)})}function B(e){return(0,V.jsx)(I,{attributes:{reportParams:{...w(!1),post_id:e},metric:`opens`}})}function At({metric:e,sendWindow:t,chartType:n,...r}){return(0,V.jsx)(ve,{...r,widgetType:ye(R,vt),renderModule:H,renderComponent:I,attributes:kt({metric:e,sendWindow:t,chartType:n},!0)})}var V,H,jt,U,W,Mt,G,K,q,J,Y,X,Z,Q,$,Nt;function Pt(){return(Pt=e((()=>{Oe(),g(),Xe(),we(),Ce(),Se(),$e(),_t(),yt(),Ot(),V=i(),_(),H=`storybook/email-time-series`,jt=1234,U=[`opens`,`clicks`],W=R.attributes[0].elements.map(e=>e.value),Mt={title:`Packages/Premium Analytics/Widgets/EmailTimeSeries`,component:I,tags:[`autodocs`],argTypes:{...Ze,metric:{control:`select`,options:U},sendWindow:{control:`select`,options:W},chartType:{control:`radio`,options:[`line`,`bar`]}},parameters:{docs:{description:{component:`The "Email performance" widget. Draws a single sent email's opens or clicks since it was sent — the chart section of the legacy email detail page. Its own "Time since send" control picks the window and with it the bucket: the first 24 hours by the hour, the first week or first 30 days by the day, all time by the month, each as the endpoint returns it. The window is counted from the start of the host's range, which the post page pins to the send day. Scoped to one email via a mocked \`reportParams.post_id\`. The post detail page has no comparison control, so comparison report params are ignored.`}}},decorators:[Ye,Qe]},G={render:z,args:{metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},K={render:z,args:{metric:`clicks`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},q={render:z,args:{metric:`opens`,sendWindow:`all-time`,chartType:`line`},decorators:[b]},J={render:z,args:{metric:`opens`,sendWindow:`first-24-hours`,chartType:`line`},decorators:[b]},Y={render:()=>B(5701),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(v(`stats/opens/emails`,`loading`),()=>v(`stats/opens/emails`,null))},X={render:()=>B(5702),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(v(`stats/opens/emails`,`error`),()=>v(`stats/opens/emails`,null))},Z={render:()=>B(5703),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(v(`stats/opens/emails`,`empty`),()=>v(`stats/opens/emails`,null))},Q={render:()=>(0,V.jsx)(I,{attributes:{reportParams:w(!1),metric:`opens`}}),decorators:[b]},$={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(At,{...e}),args:{...me,metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},argTypes:{...he,metric:{control:`select`,options:U},sendWindow:{control:`select`,options:W},chartType:{control:`radio`,options:[`line`,`bar`]}}},Nt=[`Default`,`Clicks`,`AllTime`,`FirstTwentyFourHours`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'opens',
    sendWindow: 'first-30-days',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`Default populated state — the selected email's opens per day over its first 30 days.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'clicks',
    sendWindow: 'first-30-days',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`The clicks timeline used by the fixed Email clicks composition.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'opens',
    sendWindow: 'all-time',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`All time: one bucket per calendar month, from the month of the send.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderEmailTimeSeries,
  args: {
    metric: 'opens',
    sendWindow: 'first-24-hours',
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...J.parameters?.docs?.source},description:{story:`The first 24 hours. The endpoint anchors its hourly buckets on the start
day's midnight, so the mock returns buckets from before the window opens and
the data layer trims them (WOOA7S-1840).`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailTimeSeriesForState(5701),
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'loading');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailTimeSeriesForState(5702),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'error');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailTimeSeriesForState(5703),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'empty');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no buckets: the widget shows its empty state.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => <EmailTimeSeriesRender attributes={{
    reportParams: getDefaultQueryParams(false),
    metric: 'opens'
  }} />,
  decorators: [withWidgetCanvas]
}`,...Q.parameters?.docs?.source},description:{story:'No email selected: `reportParams.post_id` is unset, so no request is made and\nthe empty state prompts to open an email report instead of "no activity".',...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}Pt();export{q as AllTime,K as Clicks,G as Default,Z as Empty,X as Error,J as FirstTwentyFourHours,Y as Loading,Q as NoEmailSelected,$ as WidgetDashboardWithWidget,Nt as __namedExportsOrder,Mt as default};