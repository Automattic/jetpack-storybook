import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{Un as s,Wn as c,lr as l,ur as u}from"./dataviews-d3jCt-0a.js";import{N as d,P as f}from"./parseISO-BllLQ-t3.js";import{d as ee,o as p,s as m,u as h}from"./primary-CJ1yFmjh.js";import{d as g,n as _,r as v,s as y,u as te}from"./register-report-mocks-n8QjDvuQ.js";import{v as ne,x as re,y as ie}from"./field-types-C0ILdz4p.js";import{i as ae,r as oe}from"./date-AxyJK24a.js";import{F as se,I as ce,L as le,c as ue,ct as de,d as fe,h as pe,i as b,lt as me,m as he,o as ge,ot as _e,p as ve,r as ye,s as be,st as x,u as xe}from"./with-widget-canvas-CGTYtz0V.js";import{a as Se,r as S,s as C}from"./tz-CmfrAS0p.js";import{i as Ce,n as w,t as T}from"./reporting-time-zone-DXB6k86W.js";import{n as we,t as Te}from"./chart-empty-state-B9NE--g9.js";import{lt as Ee,st as E,v as De}from"./report-params-CK38_Zv7.js";import{n as Oe,t as ke}from"./use-report-actions-D0LZ2EPC.js";import{n as Ae,r as D}from"./use-stats-query-Byoced9S.js";import{n as je,t as Me}from"./use-site-day-BgWjwnmm.js";import{n as Ne,t as Pe}from"./describe-error-ZQKJoaQ-.js";import{n as Fe,t as Ie}from"./metric-tabs-csv-Czoo_t5Q.js";import{n as Le,t as Re}from"./headline-count-format-C3cqMzyU.js";import{n as ze,t as Be}from"./widget-state-D6px43Jg.js";import{n as Ve,r as He}from"./context-CCSOLDMa.js";import{i as Ue,n as We,r as Ge,t as Ke}from"./metric-tabs-chart-skeleton-DjgLkjJ9.js";import{n as qe,t as Je}from"./with-chart-theme-BB0fBqxH.js";import{n as Ye,r as Xe,t as Ze}from"./with-site-time-zone-XLV6M8j9.js";function O(e){return A.includes(e)?e:j}function k(e,t){if(typeof e!=`string`&&!(e instanceof Date))return;let n=C(e,t);return Number.isNaN(n.getTime())?void 0:n}function Qe(e,t,n,r=new Date){let i=k(t.day,n);if(!i)return;let a=i,o,c=`day`;switch(e){case`first-24-hours`:a=m(k(t.sentAt,n)??i),o=C(h(a,24).getTime()-1,n),c=`hour`;break;case`first-week`:o=S(d(i,6),n);break;case`all-time`:o=S(s(l(i,119)),n),c=`month`;break;default:o=S(d(i,29),n)}let u=S(r,n);return{from:a,to:o<u?o:u,interval:c}}function $e(e,t,n,r=new Date){let i=Qe(e,t,n,r);return i&&{from:T(i.from),to:T(i.to),interval:i.interval}}var A,j;function M(){return(M=e((()=>{w(),Se(),f(),ee(),u(),c(),p(),A=[`first-24-hours`,`first-week`,`first-30-days`,`all-time`],j=`first-30-days`})))()}function et(e){let t=F(e.period),n=e.days??(t===`hour`?1:30),r=oe(e.start_date),i=oe(e.end_date);return t===`month`&&r&&i?{period:t,quantity:rt(r,i),date:nt(r)}:{period:t===`hour`?t:`day`,quantity:t===`hour`?tt(n,e.end_date):n,...e.start_date?{date:e.start_date}:{}}}function N(e,t,n){let r=re(n),i=et(r),a={...i,stats_fields:`timeline`},o=ce(r),s=i.period===`month`?{...o,start_date:r.start_date,end_date:r.end_date}:o;return pe({name:`email-${e}-time-series`,version:`1.1`,endpoint:`stats/${e}/emails/${t}`,params:a,sanitizer:`emailTimeSeries`,windowEnd:r.end_date??null,...s?{sanitizerParams:s}:{},enabled:P(t)&&!!a.date})}var P,F,tt,nt,rt,it,at;function ot(){return(ot=e((()=>{ae(),se(),M(),ie(),he(),P=e=>Number.isInteger(e)&&e>0,F=e=>e===`hour`||e===`month`?e:`day`,tt=(e,t)=>Math.max(1,24*(e-1)+le(t)+1),nt=e=>`${e.slice(0,7)}-01`,rt=(e,t)=>Math.min(120,ne(`month`,e,t)),it=(e,t)=>N(`opens`,e,t),at=(e,t)=>N(`clicks`,e,t)})))()}function st(e,t,n){return{...D(it(e,t),n),timezone:x(t.timezone)}}function ct(e,t,n){return{...D(at(e,t),n),timezone:x(t.timezone)}}function lt(){return(lt=e((()=>{ot(),_e(),Ae()})))()}var ut,dt;function ft(){return(ft=e((()=>{ut=`_root_3q2cr_1`,dt={root:ut}})))()}function pt(e){return t(e===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`)}function mt(e){return e===`clicks`?e=>n(`%s Click`,`%s Clicks`,e,`jetpack-premium-analytics-pkg`):e=>n(`%s Open`,`%s Opens`,e,`jetpack-premium-analytics-pkg`)}function ht({metric:e,chartType:n,sendWindow:r,sentAt:i}){let{reportParams:a}=He(),s=De(a.post_id),c=s>0,l=je(),u=(0,o.useMemo)(()=>$e(r,{day:a.from,sentAt:i},Ce()),[r,a.from,i,l]),d=u?.interval??`day`,f=(0,o.useMemo)(()=>u?{...a,preset:void 0,...u}:{...a,interval:d},[a,u,d]),ee=st(s,f,{enabled:c&&e===`opens`}),p=ct(s,f,{enabled:c&&e===`clicks`}),m=e===`clicks`?p:ee,h=(0,o.useCallback)(()=>{m.refetch()},[m]),g=m.data,_=gt[e],v=(0,o.useMemo)(()=>{let t=(g?.data??[]).flatMap(e=>{let t=me(e.date_start,m.timezone),n=me(e.date_end,m.timezone),r=Number(e[_]??0);return t?[n?{date:t,endDate:n,value:r}:{date:t,value:r}]:[]});return[{key:_,label:pt(e),countLabel:mt(e),value:t.reduce((e,t)=>e+t.value,0),current:t}]},[g,_,e,m.timezone]),y=(0,o.useMemo)(()=>Fe(v[0].current.some(e=>(e.value??0)>0)?v:[],{zone:m.timezone,withTime:d===`hour`,dateLabel:t(`Date`,`jetpack-premium-analytics-pkg`)}),[v,m.timezone,d]);return Oe({csv:{...y,filenamePrefix:`email-${s}-${e}`,...u?{range:{from:u.from,to:u.to}}:{hasDateRange:!0},status:{isLoading:m.isLoading,isError:m.isError,isPlaceholderData:m.isPlaceholderData}}}),(0,L.jsx)(`div`,{className:dt.root,children:(0,L.jsx)(Be,{isLoading:m.isLoading,isFetching:m.isFetching,isError:m.isError,isEmpty:!c,error:Pe(m.error,{retryDescription:t(`We couldn't load this email's timeline. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:h}),empty:{description:t(`Open an email report to see its timeline here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,L.jsx)(Ke,{}),children:(0,L.jsx)(Ge,{metrics:v,dataFormat:Re,chartType:n,tickResolution:d,empty:(0,L.jsx)(Te,{}),hideSingleMetricLabel:!0})})})}function I({attributes:e={}}){let t=e.metric??`opens`,n=e.chartType===`bar`?`bar`:`line`;return(0,L.jsx)(te,{attributes:e,children:(0,L.jsx)(ht,{metric:t,chartType:n,sendWindow:O(e.sendWindow),sentAt:e.reportParams?.sent_at})})}var L,gt;function _t(){return(_t=e((()=>{M(),lt(),Me(),w(),de(),Le(),we(),Ue(),We(),g(),ze(),Ne(),Ie(),ke(),Ve(),a(),r(),ft(),L=i(),gt={opens:`opens_count`,clicks:`clicks_count`}})))()}var vt;function yt(){return(yt=e((()=>{M(),vt={attributes:[{id:`sendWindow`,getValue:({item:e})=>O(e.sendWindow)}],example:{attributes:{metric:`opens`,chartType:`line`}}}})))()}var bt,xt,St,Ct,wt,Tt,Et,Dt,R;function Ot(){return(Ot=e((()=>{bt=`jpa/email-time-series`,xt=`jpa/envelope`,St=`Email performance`,Ct=`A single email's opens or clicks over time since it was sent.`,wt={content:`How a single email performed since it was sent: opens or clicks by the hour over the first 24 hours, by the day over the first week or the first 30 days, or by the month over all time.`},Tt=`stats`,Et=`framed`,Dt=[{id:`sendWindow`,type:`jpa/select`,label:`Time since send`,relevance:`high`,elements:[{value:`first-24-hours`,label:`First 24 hours`},{value:`first-week`,label:`First week`},{value:`first-30-days`,label:`First 30 days`},{value:`all-time`,label:`All time`}]},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],R={name:bt,icon:xt,title:St,description:Ct,help:wt,category:Tt,presentation:Et,attributes:Dt}})))()}function kt({metric:e,sendWindow:t,chartType:n},r=!1){return{reportParams:{...E(r),post_id:jt},metric:e,sendWindow:t,chartType:n}}function z(e){return(0,V.jsx)(I,{attributes:kt(e)})}function B(e){return(0,V.jsx)(I,{attributes:{reportParams:{...E(!1),post_id:e},metric:`opens`}})}function At({metric:e,sendWindow:t,chartType:n,...r}){return(0,V.jsx)(xe,{...r,widgetType:ge(R,vt),renderModule:H,renderComponent:I,attributes:kt({metric:e,sendWindow:t,chartType:n},!0)})}var V,H,jt,U,W,Mt,G,K,q,J,Y,X,Z,Q,$,Nt;function Pt(){return(Pt=e((()=>{Ee(),_(),Je(),fe(),be(),ye(),Ze(),_t(),yt(),Ot(),V=i(),v(),H=`storybook/email-time-series`,jt=1234,U=[`opens`,`clicks`],W=R.attributes[0].elements.map(e=>e.value),Mt={title:`Packages/Premium Analytics/Widgets/EmailTimeSeries`,component:I,tags:[`autodocs`],argTypes:{...Ye,metric:{control:`select`,options:U},sendWindow:{control:`select`,options:W},chartType:{control:`radio`,options:[`line`,`bar`]}},parameters:{docs:{description:{component:`The "Email performance" widget. Draws a single sent email's opens or clicks since it was sent — the chart section of the legacy email detail page. Its own "Time since send" control picks the window and with it the bucket: the first 24 hours by the hour, the first week or first 30 days by the day, all time by the month, each as the endpoint returns it. The window is counted from the start of the host's range, which the post page pins to the send day. Scoped to one email via a mocked \`reportParams.post_id\`. The post detail page has no comparison control, so comparison report params are ignored.`}}},decorators:[qe,Xe]},G={render:z,args:{metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},K={render:z,args:{metric:`clicks`,sendWindow:`first-30-days`,chartType:`line`},decorators:[b]},q={render:z,args:{metric:`opens`,sendWindow:`all-time`,chartType:`line`},decorators:[b]},J={render:z,args:{metric:`opens`,sendWindow:`first-24-hours`,chartType:`line`},decorators:[b]},Y={render:()=>B(5701),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(y(`stats/opens/emails`,`loading`),()=>y(`stats/opens/emails`,null))},X={render:()=>B(5702),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(y(`stats/opens/emails`,`error`),()=>y(`stats/opens/emails`,null))},Z={render:()=>B(5703),tags:[`!autodocs`],decorators:[b],beforeEach:()=>(y(`stats/opens/emails`,`empty`),()=>y(`stats/opens/emails`,null))},Q={render:()=>(0,V.jsx)(I,{attributes:{reportParams:E(!1),metric:`opens`}}),decorators:[b]},$={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(At,{...e}),args:{...ue,metric:`opens`,sendWindow:`first-30-days`,chartType:`line`},argTypes:{...ve,metric:{control:`select`,options:U},sendWindow:{control:`select`,options:W},chartType:{control:`radio`,options:[`line`,`bar`]}}},Nt=[`Default`,`Clicks`,`AllTime`,`FirstTwentyFourHours`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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