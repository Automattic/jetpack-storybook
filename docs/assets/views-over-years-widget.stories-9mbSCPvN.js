import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{a}from"./utils-QS1zDkCV.js";import{Ln as o,Rn as s}from"./dataviews-d3jCt-0a.js";import{a as c,n as l,o as u,t as d}from"./parseISO-BllLQ-t3.js";import{d as f,n as p,r as m,s as h,u as g}from"./register-report-mocks-utRv4bWQ.js";import{i as ee,n as _,r as v}from"./period-range-CU5wjdOy.js";import{c as te,d as ne,i as y,o as b,p as x,r as re,s as ie,u as ae}from"./with-widget-canvas-BY9GXlxu.js";import{n as oe,t as se}from"./report-data-policy-Cjl3JO8X.js";import{n as ce,r as le}from"./with-story-router-B8bpodkT.js";import{S as ue,o as de}from"./types-C8iVp6yk.js";import{n as fe,r as pe}from"./report-scope-Dle2snYc.js";import{i as S,n as C,r as me}from"./reporting-time-zone-DXB6k86W.js";import{n as he,t as ge}from"./site-datetime-MkaZ0Dce.js";import{n as _e,t as ve}from"./heatmap-skeleton-DNZGaCxt.js";import{_ as ye,lt as be,st as xe}from"./report-params-DdoMKHaS.js";import{i as Se,r as Ce}from"./date-period-dropdown-Di7Srwqv.js";import{n as we,t as Te}from"./use-report-actions-CL7RYkMv.js";import{n as w,t as Ee}from"./use-stats-visits-g3t1t3lv.js";import{r as De,t as Oe}from"./use-stats-author-DT-gOxRm.js";import{a as ke,i as T,r as Ae,s as je,t as Me}from"./stats-date-policy-CyjrKClZ.js";import{i as Ne,n as Pe,r as Fe,t as Ie}from"./use-staged-search-Bgf3iRlJ.js";import{n as Le,t as Re}from"./describe-error-B-MjnTB8.js";import{a as ze,c as Be,d as E,f as D,l as Ve,n as He,o as Ue,s as We,t as Ge,u as Ke}from"./monthly-heatmap-BBGybnq0.js";import{i as qe,n as Je,r as Ye,t as Xe}from"./monthly-heatmap-csv-BYfetma-.js";import{n as Ze,t as O}from"./widget-state-DY3QiK4z.js";import{n as Qe,r as $e}from"./context-CCSOLDMa.js";function et(e){let t=a()?.premium_analytics?.section_data_policies;return e?t?.[e]:void 0}function k(e){return e&&{description:e.description,linkUrl:e.link_url,action:e.action??void 0}}function tt({section:e,page:t}){let n=t?t.dashboard_section??void 0:e,r=t?.data_policy?t:et(n);return r?.data_policy?{datePolicy:se(r.data_policy,S()),upsell:{period:k(r.policy_message?.period),intervals:k(r.policy_message?.intervals)}}:{datePolicy:ke(n)?Ae():Me}}function nt(e){return tt({section:e}).datePolicy}function A(){return(A=e((()=>{C(),oe(),T()})))()}function rt(){let{effective:e,stage:t,commit:n}=Pe({}),r=Se();return(0,j.useCallback)((i,a,{opensSection:o=!1,lockedIntervals:s,withZoomOut:c=!1,earliestDate:l,step:u}={})=>{let d=Fe({nextRange:a,nextPresetId:de,exactRange:!0,withZoomOut:c,step:u,effective:e,lockedIntervals:s});je(a.from,{earliestDate:l})||r(i,a),t(o?{...d,section:i}:d),n({replace:!1})},[e,t,n,r])}var j;function M(){return(M=e((()=>{T(),Ce(),ue(),j=t(),Ne(),Ie()})))()}function it(){let e=rt();return(0,N.useCallback)((t,n,r)=>{let{lockedIntervals:i,earliestDate:a}=nt(t);e(t,n,{opensSection:!0,lockedIntervals:i,earliestDate:a,step:r?.step})},[e])}var N;function P(){return(P=e((()=>{A(),N=t(),M()})))()}function at(e,t,n,r){let i=new Map;for(let{month:t,views:n}of e){let e=E(t);i.set(e,(i.get(e)??0)+n)}let a=[...i.entries()].filter(([,e])=>e>0),o=Math.min(E(D(n)),...a.map(([e])=>e)),s=Math.max(E(D(n)),...a.map(([e])=>e)),c=Math.floor(o/12),l=Math.floor(s/12),u=r&&E(r)===o?r:void 0,d=[],f=[];for(let e=l;e>=c;e--){let r=0,a=0,c=Array.from({length:12},(c,l)=>{let d={year:e,month:l},p=E(d);if(p<o||p>s)return null;let m=i.get(p)??0,h=Be(d,n,u);return r+=m,a+=h,Ke(d,t,n,u)&&f.push(d),t===`average`?m/h:m});d.push({year:e,months:c,total:t===`average`?r/a:r})}return{rows:d,partialMonths:f}}function F(){return(F=e((()=>{Ve()})))()}function ot(e){let t=l(e);return u(t)?{year:t.getFullYear(),month:t.getMonth()}:null}function st(e,t,n,r){let i=r&&{year:r.getFullYear(),month:r.getMonth(),day:r.getDate()},{rows:a,partialMonths:o}=at(e,t,l(n),i);return{rows:a,partialMonths:o,lifeStartsAt:qe(a,r,S())}}function ct(){return o(me(),L)}function lt(e,t){let n=ct(),r=(0,I.useMemo)(()=>({from:ft,to:n,interval:`month`,period:`month`,stat_fields:`views`}),[n]),{primary:i,isLoading:a,isFetching:s,isError:c,error:l,refetch:u}=w(r,{enabled:t}),d=(0,I.useMemo)(()=>(i.data?.data??[]).flatMap(e=>{let t=ot(e.time_interval);return t?[{month:t,views:Number(e.views??0)}]:[]}),[i.data]),f=(0,I.useMemo)(()=>d.find(({views:e})=>e>0)?.month,[d]),p=(0,I.useMemo)(()=>{let e=f?new Date(f.year,f.month,1):void 0,t=f?new Date(f.year,f.month+1,0):void 0,r=t?o(t,L):n;return{from:e?o(e,L):n,to:r<n?r:n,interval:`day`,period:`day`,stat_fields:`views`}},[f,n]),m=w(p,{enabled:t&&!!f}),h=(0,I.useMemo)(()=>{let e=(m.primary.data?.data??[]).find(e=>Number(e.views??0)>0);return he(e?.time_interval)},[m.primary.data]),{rows:g,partialMonths:ee,lifeStartsAt:_}=(0,I.useMemo)(()=>i.data?st(d,e,n,h):R,[i.data,d,e,n,h]),v=e===`average`&&!!f&&m.isLoading&&!m.primary.isFetched;return{rows:g,partialMonths:ee,lifeStartsAt:_,isLoading:a||v,isFetching:s||m.isFetching,isError:c,csvIsError:c||e===`average`&&(m.isError||m.isFetching&&!m.primary.data),isPlaceholderData:i.isPlaceholderData,error:l,refetch:u}}function ut(e,t,n){let r=ct(),{data:i,isLoading:a,isFetching:o,isError:s,isPlaceholderData:c,error:l,refetch:u}=De(t,{enabled:n&&t>0}),{rows:d,partialMonths:f,lifeStartsAt:p}=(0,I.useMemo)(()=>i?st(i.data.flatMap(e=>{let t=ot(e.period);return t?[{month:t,views:e.views}]:[]}),e,r,he(i.startDate??void 0)):R,[i,e,r]);return{rows:d,partialMonths:f,lifeStartsAt:p,isLoading:a,isFetching:o,isError:s,csvIsError:s,isPlaceholderData:c,error:l,refetch:u}}function dt(e,t){let n=t!==void 0,r=lt(e,!n),i=ut(e,t??0,n);return n?i:r}var I,ft,L,R;function pt(){return(pt=e((()=>{Oe(),Ee(),C(),ge(),Ye(),s(),c(),d(),I=t(),F(),ft=`2005-01-01`,L=`yyyy-MM-dd`,R={rows:[],partialMonths:[],lifeStartsAt:void 0}})))()}function mt({metric:e,authorScoped:t}){let{reportParams:r}=$e(),i=t?ye(r.author_id):void 0,{rows:a,partialMonths:o,lifeStartsAt:s,isLoading:c,isFetching:l,isError:u,csvIsError:d,isPlaceholderData:f,error:p,refetch:m}=dt(e,i),h=it(),{openPeriod:g}=pe(),_=S(),te=(0,B.useCallback)(({year:e,month:n})=>{let r={lifeStartsAt:s,timeZone:_},i=n===void 0?ee(e,r):v({year:e,month:n},r);if(!i)return;let{range:a,step:o}=i;t?g?.(a,{step:o}):h(ht,a,{step:o})},[t,s,_,g,h]),ne=(0,B.useMemo)(()=>Je(a.some(e=>e.months.some(e=>(e??0)>0))?a:[]),[a]),y=(0,B.useMemo)(()=>a.map(e=>({...e,months:e.months.map(e=>typeof e==`number`?Math.round(e):e),total:typeof e.total==`number`?Math.round(e.total):e.total})),[a]),b=e===`average`?`daily-average-views-over-years`:`views-over-years`;if(we({csv:{...ne,filenamePrefix:i?`author-${i}-${b}`:b,hasDateRange:!1,status:{isLoading:c,isError:d,isPlaceholderData:f}}}),i!==void 0&&i<=0)return(0,V.jsx)(O,{isLoading:!1,isError:!1,isEmpty:!0,empty:{description:n(`Open an author to see their all-time traffic here.`,`jetpack-premium-analytics-pkg`)},children:null});let x=u&&a.length===0;return(0,V.jsx)(O,{isLoading:c,isFetching:l,isError:x,error:x?Re(p,{retryDescription:n(`We couldn't load your views. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:m}):null,renderLoading:(0,V.jsx)(ve,{}),children:(0,V.jsx)(Ge,{rows:y,partialMonths:o,...Ue(e),scale:`buckets`,onSelect:te})})}function z({attributes:e={}}){return(0,V.jsx)(g,{attributes:e,children:(0,V.jsx)(mt,{metric:We(e.metric),authorScoped:e.authorScoped===!0})})}var B,V,ht;function gt(){return(gt=e((()=>{fe(),C(),P(),_e(),He(),f(),Ze(),Le(),_(),ze(),Xe(),Te(),Qe(),r(),B=t(),pt(),V=i(),ht=`traffic`})))()}var _t;function vt(){return(vt=e((()=>{_t={example:{attributes:{metric:`total`}}}})))()}var yt,bt,xt,St,H,Ct,wt,Tt,Et;function Dt(){return(Dt=e((()=>{yt=`jpa/views-over-years`,bt=`jpa/seen`,xt=`Views over years`,St=`Every month of views across the whole site, one row per year.`,H={content:`Every month of your site's views, shaded by how it compares to the rest, with each year's total beside it. Always the full history: the year above doesn't narrow it. Pick a month to read the Traffic tab over it. Daily average divides a month's views by its days: the first month starts on its first day with views, and the current month stops at today.`},Ct=`stats`,wt=`framed`,Tt=[{id:`metric`,type:`jpa/toggle-group`,label:`Metric`,relevance:`high`,elements:[{value:`total`,label:`Total views`},{value:`average`,label:`Daily average`}]}],Et={name:yt,icon:bt,title:xt,description:St,help:H,category:Ct,presentation:wt,attributes:Tt}})))()}function Ot({metric:e},t=!1){return{metric:e,reportParams:xe(t)}}function U(e){return(0,W.jsx)(z,{attributes:Ot(e)})}function kt({metric:e,...t}){return(0,W.jsx)(ae,{...t,widgetType:b(Et,_t),renderModule:At,renderComponent:z,attributes:Ot({metric:e},!0)})}var W,At,G,K,jt,q,J,Y,X,Z,Q,$,Mt;function Nt(){return(Nt=e((()=>{be(),p(),ne(),ie(),ce(),re(),gt(),vt(),Dt(),W=i(),m(),At=`storybook/views-over-years`,G=`stats/visits`,K={control:`radio`,options:[`total`,`average`],description:"The `metric` attribute: the month's views, or its views per day."},jt={title:`Packages/Premium Analytics/Widgets/ViewsOverYears`,component:z,tags:[`autodocs`],decorators:[le],argTypes:{metric:K},parameters:{docs:{description:{component:"The \"Views over years\" widget: every month of the site's views, one row per year closed by a Totals column outside the colour scale, as total views or views per day. The `metric` attribute has `relevance: 'high'`, so the framed host renders its select in the header; the close-up stories set it as an arg. It always covers the site's whole history, whatever year the Insights tab shows, and picking a month opens the Traffic tab over that month."}}}},q={render:U,args:{metric:`total`},decorators:[y]},J={render:U,args:{metric:`average`},decorators:[y]},Y={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(h(G,`loading`),()=>h(G,null))},X={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(h(G,`error`),()=>h(G,null))},Z={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(h(G,`error-retryable`),()=>h(G,null))},Q={render:U,args:{metric:`total`},tags:[`!autodocs`],decorators:[y],beforeEach:()=>(h(G,`empty`),()=>h(G,null))},$={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(kt,{...e}),args:{...te,widgetWidth:3,widgetHeight:2,metric:`total`},argTypes:{...x,metric:K}},Mt=[`Default`,`DailyAverage`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Mirrors the production placement (full width × 2 rows).`,...$.parameters?.docs?.description}}}})))()}Nt();export{J as DailyAverage,q as Default,Q as Empty,X as Error,Z as ErrorRetryable,Y as Loading,$ as WidgetDashboardWithWidget,Mt as __namedExportsOrder,jt as default};