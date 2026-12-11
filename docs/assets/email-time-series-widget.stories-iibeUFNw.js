import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{Cn as s,Un as c,Wn as l,wn as u}from"./dataviews-7Qic1VJO.js";import{N as d,P as f}from"./parseISO-BllLQ-t3.js";import{d as ee,o as p,s as m,u as h}from"./primary-DEa6LmYV.js";import{d as g,n as _,r as v,s as y,u as te}from"./register-report-mocks-lQNpP5XF.js";import{v as ne,x as re,y as ie}from"./field-types-Dw0Zoe7t.js";import{i as ae,r as oe}from"./date-DVk1nUXq.js";import{F as se,I as ce,L as le,c as ue,ct as de,d as fe,h as pe,i as b,lt as me,m as he,o as ge,ot as _e,p as ve,r as ye,s as be,st as x,u as xe}from"./with-widget-canvas-Cq4J_blx.js";import{a as Se,r as S,s as C}from"./tz-DvMxGJf4.js";import{i as Ce,n as w,t as T}from"./reporting-time-zone-BGMcCQtY.js";import{n as we,t as Te}from"./chart-empty-state-B6xyKoTP.js";import{Q as E,et as Ee,l as De,n as Oe,t as ke}from"./use-site-day-BzK_pneB.js";import{n as Ae,t as je}from"./use-report-actions-B9yEz_lS.js";import{n as Me,r as D}from"./use-stats-query-DyipDsoX.js";import{n as Ne,t as Pe}from"./describe-error-B09sPGBG.js";import{n as Fe,t as Ie}from"./metric-tabs-csv-9HElffZY.js";import{n as Le,t as Re}from"./headline-count-format-C3cqMzyU.js";import{n as ze,t as Be}from"./widget-state-BCW_zltT.js";import{n as Ve,r as He}from"./context-CCSOLDMa.js";import{i as Ue,n as We,r as Ge,t as Ke}from"./metric-tabs-chart-skeleton-DIlKUzdI.js";import{n as qe,t as Je}from"./with-chart-theme-Cm2yfGp5.js";import{n as Ye,r as Xe,t as Ze}from"./with-site-time-zone-XLV6M8j9.js";function O(e){return A.includes(e)?e:j}function k(e,t){if(typeof e!=`string`&&!(e instanceof Date))return;let n=C(e,t);return Number.isNaN(n.getTime())?void 0:n}function Qe(e,t,n,r=new Date){let i=k(t.day,n);if(!i)return;let a=i,o,l=`day`;switch(e){case`first-24-hours`:a=m(k(t.sentAt,n)??i),o=C(h(a,24).getTime()-1,n),l=`hour`;break;case`first-week`:o=S(d(i,6),n);break;case`all-time`:o=S(s(c(i,119)),n),l=`month`;break;default:o=S(d(i,29),n)}let u=S(r,n);return{from:a,to:o<u?o:u,interval:l}}function $e(e,t,n,r=new Date){let i=Qe(e,t,n,r);return i&&{from:T(i.from),to:T(i.to),interval:i.interval}}var A,j;function M(){return(M=e((()=>{w(),Se(),f(),ee(),l(),u(),p(),A=[`first-24-hours`,`first-week`,`first-30-days`,`all-time`],j=`first-30-days`})))()}function et(e){let t=tt(e.period),n=e.days??(t===`hour`?1:30),r=oe(e.start_date),i=oe(e.end_date);return t===`month`&&r&&i?{period:t,quantity:it(r,i),date:rt(r)}:{period:t===`hour`?t:`day`,quantity:t===`hour`?nt(n,e.end_date):n,...e.start_date?{date:e.start_date}:{}}}function N(e,t,n){let r=re(n),i=et(r),a={...i,stats_fields:`timeline`},o=ce(r),s=i.period===`month`?{...o,start_date:r.start_date,end_date:r.end_date}:o;return pe({name:`email-${e}-time-series`,version:`1.1`,endpoint:`stats/${e}/emails/${t}`,params:a,sanitizer:`emailTimeSeries`,windowEnd:r.end_date??null,...s?{sanitizerParams:s}:{},enabled:P(t)&&!!a.date})}var P,tt,nt,rt,it,at,ot;function st(){return(st=e((()=>{ae(),se(),M(),ie(),he(),P=e=>Number.isInteger(e)&&e>0,tt=e=>e===`hour`||e===`month`?e:`day`,nt=(e,t)=>Math.max(1,24*(e-1)+le(t)+1),rt=e=>`${e.slice(0,7)}-01`,it=(e,t)=>Math.min(120,ne(`month`,e,t)),at=(e,t)=>N(`opens`,e,t),ot=(e,t)=>N(`clicks`,e,t)})))()}function ct(e,t,n){return{...D(at(e,t),n),timezone:x(t.timezone)}}function lt(e,t,n){return{...D(ot(e,t),n),timezone:x(t.timezone)}}function ut(){return(ut=e((()=>{st(),_e(),Me()})))()}var dt,ft;function pt(){return(pt=e((()=>{dt=`_root_3q2cr_1`,ft={root:dt}})))()}function mt(e){return t(e===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`)}function ht(e){return e===`clicks`?e=>n(`%s Click`,`%s Clicks`,e,`jetpack-premium-analytics-pkg`):e=>n(`%s Open`,`%s Opens`,e,`jetpack-premium-analytics-pkg`)}function gt({metric:e,chartType:n,sendWindow:r,sentAt:i}){let{reportParams:a}=He(),s=De(a.post_id),c=s>0,l=Oe(),u=(0,o.useMemo)(()=>$e(r,{day:a.from,sentAt:i},Ce()),[r,a.from,i,l]),d=u?.interval??`day`,f=(0,o.useMemo)(()=>u?{...a,preset:void 0,...u}:{...a,interval:d},[a,u,d]),ee=ct(s,f,{enabled:c&&e===`opens`}),p=lt(s,f,{enabled:c&&e===`clicks`}),m=e===`clicks`?p:ee,h=(0,o.useCallback)(()=>{m.refetch()},[m]),g=m.data,_=_t[e],v=(0,o.useMemo)(()=>{let t=(g?.data??[]).flatMap(e=>{let t=me(e.date_start,m.timezone),n=me(e.date_end,m.timezone),r=Number(e[_]??0);return t?[n?{date:t,endDate:n,value:r}:{date:t,value:r}]:[]});return[{key:_,label:mt(e),countLabel:ht(e),value:t.reduce((e,t)=>e+t.value,0),current:t}]},[g,_,e,m.timezone]),y=(0,o.useMemo)(()=>Fe(v[0].current.some(e=>(e.value??0)>0)?v:[],{zone:m.timezone,withTime:d===`hour`,dateLabel:t(`Date`,`jetpack-premium-analytics-pkg`)}),[v,m.timezone,d]);return Ae({csv:{...y,filenamePrefix:`email-${s}-${e}`,...u?{range:{from:u.from,to:u.to}}:{hasDateRange:!0},status:{isLoading:m.isLoading,isError:m.isError,isPlaceholderData:m.isPlaceholderData}}}),(0,I.jsx)(`div`,{className:ft.root,children:(0,I.jsx)(Be,{isLoading:m.isLoading,isFetching:m.isFetching,isError:m.isError,isEmpty:!c,error:Pe(m.error,{retryDescription:t(`We couldn't load this email's timeline. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:h}),empty:{description:t(`Open an email report to see its timeline here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,I.jsx)(Ke,{}),children:(0,I.jsx)(Ge,{metrics:v,dataFormat:Re,chartType:n,tickResolution:d,empty:(0,I.jsx)(Te,{}),hideSingleMetricLabel:!0})})})}function F({attributes:e={}}){let t=e.metric??`opens`,n=e.chartType===`bar`?`bar`:`line`;return(0,I.jsx)(te,{attributes:e,children:(0,I.jsx)(gt,{metric:t,chartType:n,sendWindow:O(e.sendWindow),sentAt:e.reportParams?.sent_at})})}var I,_t;function vt(){return(vt=e((()=>{M(),ut(),ke(),w(),de(),Le(),we(),Ue(),We(),g(),ze(),Ne(),Ie(),je(),Ve(),a(),r(),pt(),I=i(),_t={opens:`opens_count`,clicks:`clicks_count`}})))()}var yt;function bt(){return(bt=e((()=>{M(),yt={attributes:[{id:`sendWindow`,getValue:({item:e})=>O(e.sendWindow)}],example:{attributes:{metric:`opens`,chartType:`line`}}}})))()}var xt,St,Ct,wt,Tt,Et,Dt,Ot,L;function kt(){return(kt=e((()=>{xt=`jpa/email-time-series`,St=`jpa/envelope`,Ct=`Email performance`,wt=`A single email's opens or clicks over time since it was sent.`,Tt={content:`How a single email performed since it was sent: opens or clicks by the hour over the first 24 hours, by the day over the first week or the first 30 days, or by the month over all time.`},Et=`stats`,Dt=`framed`,Ot=[{id:`sendWindow`,type:`jpa/select`,label:`Time since send`,relevance:`high`,elements:[{value:`first-24-hours`,label:`First 24 hours`},{value:`first-week`,label:`First week`},{value:`first-30-days`,label:`First 30 days`},{value:`all-time`,label:`All time`}]},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],L={name:xt,icon:St,title:Ct,description:wt,help:Tt,category:Et,presentation:Dt,attributes:Ot}})))()}function At({metric:e,sendWindow:t,chartType:n},r=!1){return{reportParams:{...E(r),post_id:Mt},metric:e,sendWindow:t,chartType:n}}function R(e){return(0,B.jsx)(F,{attributes:At(e)})}function z(e){return(0,B.jsx)(F,{attributes:{reportParams:{...E(!1),post_id:e},metric:`opens`}})}function jt({metric:e,sendWindow:t,chartType:n,...r}){return(0,B.jsx)(xe,{...r,widgetType:ge(L,yt),renderModule:V,renderComponent:F,attributes:At({metric:e,sendWindow:t,chartType:n},!0)})}var B,V,Mt,H,U,Nt,W,G,K,q,J,Y,X,Z,Q,Pt;function $(){return($=e((()=>{Ee(),_(),Je(),fe(),be(),ye(),Ze(),vt(),bt(),kt(),B=i(),v(),V=`storybook/email-time-series`,Mt=1234,H=[`opens`,`clicks`],U=L.attributes[0].elements.map(e=>e.value),Nt={title:`Packages/Premium Analytics/Widgets/EmailTimeSeries`,component:F,tags:[`autodocs`],argTypes:{...Ye,metric:{control:`select`,options:H},sendWindow:{control:`select`,options:U},chartType:{control:`radio`,options:[`line`,`bar`]}},parameters:{docs:{description:{component:`The "Email performance" widget. Draws a single sent email's opens or clicks since it was sent — the chart section of the legacy email detail page. Its own "Time since send" control picks the window and with it the bucket: the first 24 hours by the hour, the first week or first 30 days by the day, all time by the month, each as the endpoint returns it. The window is counted from the start of the host's range, which the post page pins to the send day. Scoped to one email via a mocked \`reportParams.post_id\`. The post detail page has no comparison control, so comparison report params are ignored.`}}},decorators:[qe,Xe]},W={render:R,args:{metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},G={render:R,args:{metric:`clicks`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},K={render:R,args:{metric:`opens`,sendWindow:`all-time`,chartType:`line`},decorators:[b]},q={render:R,args:{metric:`opens`,sendWindow:`first-24-hours`,chartType:`line`},decorators:[b]},J={render:()=>z(5701),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(y(`stats/opens/emails`,`loading`),()=>y(`stats/opens/emails`,null))},Y={render:()=>z(5702),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(y(`stats/opens/emails`,`error`),()=>y(`stats/opens/emails`,null))},X={render:()=>z(5703),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(y(`stats/opens/emails`,`empty`),()=>y(`stats/opens/emails`,null))},Z={render:()=>(0,B.jsx)(F,{attributes:{reportParams:E(!1),metric:`opens`}}),decorators:[b]},Q={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(jt,{...e}),args:{...ue,metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},argTypes:{...ve,metric:{control:`select`,options:H},sendWindow:{control:`select`,options:U},chartType:{control:`radio`,options:[`line`,`bar`]}}},Pt=[`Default`,`Clicks`,`AllTime`,`FirstTwentyFourHours`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as AllTime,G as Clicks,W as Default,X as Empty,Y as Error,q as FirstTwentyFourHours,J as Loading,Z as NoEmailSelected,Q as WidgetDashboardWithWidget,Pt as __namedExportsOrder,Nt as default};