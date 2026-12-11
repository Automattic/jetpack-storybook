import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{_n as a,vn as o}from"./dataviews-7Qic1VJO.js";import{a as s,n as c,o as l,t as u}from"./parseISO-BllLQ-t3.js";import{d,n as f,r as p,s as m,u as h}from"./register-report-mocks-lQNpP5XF.js";import{i as ee,n as g,r as te}from"./period-range-CJHoYMuI.js";import{c as _,d as v,i as y,o as b,p as x,r as S,s as ne,u as re}from"./with-widget-canvas-Cq4J_blx.js";import{n as ie,r as ae}from"./with-story-router-E2qnH5ca.js";import{S as oe,o as se}from"./types-C8iVp6yk.js";import{n as ce,r as le}from"./report-scope-FGmKxIsO.js";import{i as ue,n as de,r as fe}from"./reporting-time-zone-BGMcCQtY.js";import{n as pe,t as me}from"./site-datetime-DQ77pGuz.js";import{n as he,t as ge}from"./heatmap-skeleton-CvGfbFXG.js";import{Q as _e,c as ve,et as ye}from"./use-site-day-BzK_pneB.js";import{i as be,r as xe}from"./date-period-dropdown-Do3SYYGQ.js";import{n as Se,t as Ce}from"./use-report-actions-B9yEz_lS.js";import{n as C,t as we}from"./use-stats-visits-Boe-KHAs.js";import{r as Te,t as Ee}from"./use-stats-author-CGw59qZg.js";import{a as De,n as Oe,r as w}from"./stats-date-policy-PEn4S3L_.js";import{i as ke,n as Ae,r as je,t as Me}from"./use-staged-search-Cc7HLzmS.js";import{n as Ne,t as Pe}from"./describe-error-B09sPGBG.js";import{a as Fe,c as Ie,d as T,f as E,l as Le,n as Re,o as ze,s as Be,t as Ve,u as He}from"./monthly-heatmap-CMPD5z91.js";import{i as Ue,n as We,r as Ge,t as Ke}from"./monthly-heatmap-csv-DWvu4zb-.js";import{n as qe,t as D}from"./widget-state-BCW_zltT.js";import{n as Je,r as Ye}from"./context-CCSOLDMa.js";function Xe(){let{effective:e,stage:t,commit:n}=Ae({}),r=be();return(0,O.useCallback)((i,a,{opensSection:o=!1,lockedIntervals:s,withZoomOut:c=!1,earliestDate:l,step:u}={})=>{let d=je({nextRange:a,nextPresetId:se,exactRange:!0,withZoomOut:c,step:u,effective:e,lockedIntervals:s});De(a.from,{earliestDate:l})||r(i,a),t(o?{...d,section:i}:d),n({replace:!1})},[e,t,n,r])}var O;function k(){return(k=e((()=>{w(),xe(),oe(),O=t(),ke(),Me()})))()}function Ze(){let e=Xe();return(0,A.useCallback)((t,n,r)=>{let{lockedIntervals:i,earliestDate:a}=Oe(t);e(t,n,{opensSection:!0,lockedIntervals:i,earliestDate:a,step:r?.step})},[e])}var A;function j(){return(j=e((()=>{w(),A=t(),k()})))()}function Qe(e,t,n,r){let i=new Map;for(let{month:t,views:n}of e){let e=T(t);i.set(e,(i.get(e)??0)+n)}let a=[...i.entries()].filter(([,e])=>e>0),o=Math.min(T(E(n)),...a.map(([e])=>e)),s=Math.max(T(E(n)),...a.map(([e])=>e)),c=Math.floor(o/12),l=Math.floor(s/12),u=r&&T(r)===o?r:void 0,d=[],f=[];for(let e=l;e>=c;e--){let r=0,a=0,c=Array.from({length:12},(c,l)=>{let d={year:e,month:l},p=T(d);if(p<o||p>s)return null;let m=i.get(p)??0,h=Ie(d,n,u);return r+=m,a+=h,He(d,t,n,u)&&f.push(d),t===`average`?m/h:m});d.push({year:e,months:c,total:t===`average`?r/a:r})}return{rows:d,partialMonths:f}}function M(){return(M=e((()=>{Le()})))()}function N(e){let t=c(e);return l(t)?{year:t.getFullYear(),month:t.getMonth()}:null}function P(e,t,n,r){let i=r&&{year:r.getFullYear(),month:r.getMonth(),day:r.getDate()},{rows:a,partialMonths:o}=Qe(e,t,c(n),i);return{rows:a,partialMonths:o,lifeStartsAt:Ue(a,r,ue())}}function F(){return a(fe(),L)}function $e(e,t){let n=F(),r=(0,I.useMemo)(()=>({from:nt,to:n,interval:`month`,period:`month`,stat_fields:`views`}),[n]),{primary:i,isLoading:o,isFetching:s,isError:c,error:l,refetch:u}=C(r,{enabled:t}),d=(0,I.useMemo)(()=>(i.data?.data??[]).flatMap(e=>{let t=N(e.time_interval);return t?[{month:t,views:Number(e.views??0)}]:[]}),[i.data]),f=(0,I.useMemo)(()=>d.find(({views:e})=>e>0)?.month,[d]),p=(0,I.useMemo)(()=>{let e=f?new Date(f.year,f.month,1):void 0,t=f?new Date(f.year,f.month+1,0):void 0,r=t?a(t,L):n;return{from:e?a(e,L):n,to:r<n?r:n,interval:`day`,period:`day`,stat_fields:`views`}},[f,n]),m=C(p,{enabled:t&&!!f}),h=(0,I.useMemo)(()=>{let e=(m.primary.data?.data??[]).find(e=>Number(e.views??0)>0);return pe(e?.time_interval)},[m.primary.data]),{rows:ee,partialMonths:g,lifeStartsAt:te}=(0,I.useMemo)(()=>i.data?P(d,e,n,h):R,[i.data,d,e,n,h]),_=e===`average`&&!!f&&m.isLoading&&!m.primary.isFetched;return{rows:ee,partialMonths:g,lifeStartsAt:te,isLoading:o||_,isFetching:s||m.isFetching,isError:c,csvIsError:c||e===`average`&&(m.isError||m.isFetching&&!m.primary.data),isPlaceholderData:i.isPlaceholderData,error:l,refetch:u}}function et(e,t,n){let r=F(),{data:i,isLoading:a,isFetching:o,isError:s,isPlaceholderData:c,error:l,refetch:u}=Te(t,{enabled:n&&t>0}),{rows:d,partialMonths:f,lifeStartsAt:p}=(0,I.useMemo)(()=>i?P(i.data.flatMap(e=>{let t=N(e.period);return t?[{month:t,views:e.views}]:[]}),e,r,pe(i.startDate??void 0)):R,[i,e,r]);return{rows:d,partialMonths:f,lifeStartsAt:p,isLoading:a,isFetching:o,isError:s,csvIsError:s,isPlaceholderData:c,error:l,refetch:u}}function tt(e,t){let n=t!==void 0,r=$e(e,!n),i=et(e,t??0,n);return n?i:r}var I,nt,L,R;function rt(){return(rt=e((()=>{Ee(),we(),de(),me(),Ge(),o(),s(),u(),I=t(),M(),nt=`2005-01-01`,L=`yyyy-MM-dd`,R={rows:[],partialMonths:[],lifeStartsAt:void 0}})))()}function it({metric:e,authorScoped:t}){let{reportParams:r}=Ye(),i=t?ve(r.author_id):void 0,{rows:a,partialMonths:o,lifeStartsAt:s,isLoading:c,isFetching:l,isError:u,csvIsError:d,isPlaceholderData:f,error:p,refetch:m}=tt(e,i),h=Ze(),{openPeriod:g}=le(),_=ue(),v=(0,B.useCallback)(({year:e,month:n})=>{let r={lifeStartsAt:s,timeZone:_},i=n===void 0?ee(e,r):te({year:e,month:n},r);if(!i)return;let{range:a,step:o}=i;t?g?.(a,{step:o}):h(at,a,{step:o})},[t,s,_,g,h]),y=(0,B.useMemo)(()=>We(a.some(e=>e.months.some(e=>(e??0)>0))?a:[]),[a]),b=(0,B.useMemo)(()=>a.map(e=>({...e,months:e.months.map(e=>typeof e==`number`?Math.round(e):e),total:typeof e.total==`number`?Math.round(e.total):e.total})),[a]),x=e===`average`?`daily-average-views-over-years`:`views-over-years`;if(Se({csv:{...y,filenamePrefix:i?`author-${i}-${x}`:x,hasDateRange:!1,status:{isLoading:c,isError:d,isPlaceholderData:f}}}),i!==void 0&&i<=0)return(0,V.jsx)(D,{isLoading:!1,isError:!1,isEmpty:!0,empty:{description:n(`Open an author to see their all-time traffic here.`,`jetpack-premium-analytics-pkg`)},children:null});let S=u&&a.length===0;return(0,V.jsx)(D,{isLoading:c,isFetching:l,isError:S,error:S?Pe(p,{retryDescription:n(`We couldn't load your views. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:m}):null,renderLoading:(0,V.jsx)(ge,{}),children:(0,V.jsx)(Ve,{rows:b,partialMonths:o,...ze(e),scale:`buckets`,onSelect:v})})}function z({attributes:e={}}){return(0,V.jsx)(h,{attributes:e,children:(0,V.jsx)(it,{metric:Be(e.metric),authorScoped:e.authorScoped===!0})})}var B,V,at;function ot(){return(ot=e((()=>{ce(),de(),j(),he(),Re(),d(),qe(),Ne(),g(),Fe(),Ke(),Ce(),Je(),r(),B=t(),rt(),V=i(),at=`traffic`})))()}var st;function ct(){return(ct=e((()=>{st={example:{attributes:{metric:`total`}}}})))()}var lt,ut,dt,ft,pt,mt,ht,gt,H;function _t(){return(_t=e((()=>{lt=`jpa/views-over-years`,ut=`jpa/seen`,dt=`Views over years`,ft=`Every month of views across the whole site, one row per year.`,pt={content:`Every month of your site's views, shaded by how it compares to the rest, with each year's total beside it. Always the full history: the year above doesn't narrow it. Pick a month to read the Traffic tab over it. Daily average divides a month's views by its days: the first month starts on its first day with views, and the current month stops at today.`},mt=`stats`,ht=`framed`,gt=[{id:`metric`,type:`jpa/toggle-group`,label:`Metric`,relevance:`high`,elements:[{value:`total`,label:`Total views`},{value:`average`,label:`Daily average`}]}],H={name:lt,icon:ut,title:dt,description:ft,help:pt,category:mt,presentation:ht,attributes:gt}})))()}function vt({metric:e},t=!1){return{metric:e,reportParams:_e(t)}}function U(e){return(0,W.jsx)(z,{attributes:vt(e)})}function yt({metric:e,...t}){return(0,W.jsx)(re,{...t,widgetType:b(H,st),renderModule:bt,renderComponent:z,attributes:vt({metric:e},!0)})}var W,bt,G,K,xt,q,J,Y,X,Z,Q,$,St;function Ct(){return(Ct=e((()=>{ye(),f(),v(),ne(),ie(),S(),ot(),ct(),_t(),W=i(),p(),bt=`storybook/views-over-years`,G=`stats/visits`,K={control:`radio`,options:[`total`,`average`],description:"The `metric` attribute: the month's views, or its views per day."},xt={title:`Packages/Premium Analytics/Widgets/ViewsOverYears`,component:z,tags:[`autodocs`],decorators:[ae],argTypes:{metric:K},parameters:{docs:{description:{component:"The \"Views over years\" widget: every month of the site's views, one row per year closed by a Totals column outside the colour scale, as total views or views per day. The `metric` attribute has `relevance: 'high'`, so the framed host renders its select in the header; the close-up stories set it as an arg. It always covers the site's whole history, whatever year the Insights tab shows, and picking a month opens the Traffic tab over that month."}}}},q={render:U,args:{metric:`total`},decorators:[y]},J={render:U,args:{metric:`average`},decorators:[y]},Y={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(m(G,`loading`),()=>m(G,null))},X={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(m(G,`error`),()=>m(G,null))},Z={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(m(G,`error-retryable`),()=>m(G,null))},Q={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(m(G,`empty`),()=>m(G,null))},$={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(yt,{...e}),args:{..._,widgetWidth:3,widgetHeight:2,metric:`total`},argTypes:{...x,metric:K}},St=[`Default`,`DailyAverage`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderViewsOverYears,
  args: {
    metric: 'total'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`Default — the site's monthly views across its history.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderViewsOverYears,
  args: {
    metric: 'average'
  },
  decorators: [withWidgetCanvas]
}`,...J.parameters?.docs?.source},description:{story:`DailyAverage — the same table under the Daily average metric: each cell is
the month's views per day, and the scale and tooltips say so.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderViewsOverYears,
  args: {
    metric: 'total'
  },
  // The forced states are off the shared autodocs page: setReportMockState is
  // path-keyed, so they would bleed into the sibling stories.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(VISITS_REQUEST_PATH, 'loading');
    return () => setReportMockState(VISITS_REQUEST_PATH, null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Loading — the first fetch is still in flight, so the widget shows its
heatmap skeleton. The mock is forced to never resolve for this story.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderViewsOverYears,
  args: {
    metric: 'total'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(VISITS_REQUEST_PATH, 'error');
    return () => setReportMockState(VISITS_REQUEST_PATH, null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Error — the fetch failed with a permission 403: neutral copy, no retry.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderViewsOverYears,
  args: {
    metric: 'total'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(VISITS_REQUEST_PATH, 'error-retryable');
    return () => setReportMockState(VISITS_REQUEST_PATH, null);
  }
}`,...Z.parameters?.docs?.source},description:{story:"ErrorRetryable — the proxy's `no_connection` 403, which can heal after\nreconnecting, so the widget offers a Retry action.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: renderViewsOverYears,
  args: {
    metric: 'total'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(VISITS_REQUEST_PATH, 'empty');
    return () => setReportMockState(VISITS_REQUEST_PATH, null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`Empty — a site the endpoint has no views for: the current month alone, at zero.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <ViewsOverYearsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 3,
    widgetHeight: 2,
    metric: 'total'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    metric: metricArgType
  }
}`,...$.parameters?.docs?.source},description:{story:`Mirrors the production placement (full width × 2 rows).`,...$.parameters?.docs?.description}}}})))()}Ct();export{J as DailyAverage,q as Default,Q as Empty,X as Error,Z as ErrorRetryable,Y as Loading,$ as WidgetDashboardWithWidget,St as __namedExportsOrder,xt as default};