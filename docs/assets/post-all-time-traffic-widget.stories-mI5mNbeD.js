import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{$n as o,gn as s,pr as c,t as l,tr as u}from"./src-DX_rIljB.js";import{h as d,m as f,o as p,t as m}from"./src-CFLkDNMV.js";import{r as ee}from"./month-calendar-heatmap-skeleton-uFdPfCiR.js";import{J as te,t as h}from"./src-DVmYh9I0.js";import{Dt as g,Et as _,R as v,St as ne,Tt as y,_t as re,gt as ie,m as ae,q as oe,tn as se,xt as ce,yt as le}from"./charts-provider-FrVh7CDx.js";import{t as ue}from"./widget-state-DzXvdAfB.js";import{t as de}from"./monthly-heatmap-DSa93e5L.js";import{n as fe,r as pe,s as b}from"./register-report-mocks-BRabQnwg.js";import{n as me,r as he}from"./with-story-router-D_t9yoxx.js";import{c as ge,d as _e,i as x,l as ve,o as ye,r as be,s as xe,u as Se}from"./with-widget-canvas-Blf0XNQ2.js";import{n as Ce,t as we}from"./with-story-period-host-DAD6QT8T.js";function Te(e){return Object.entries(e).flatMap(([e,t])=>Object.keys(t.months).map(t=>_({year:Number(e),month:Number(t)-1})))}function Ee(e,t,n,r){let i=e?.years??{},a=Te(i);if(a.length===0||t===`average`&&!e?.averages)return{rows:[],partialMonths:[]};let o=t===`average`?e.averages:i,s=Math.min(...a,r?_(r):1/0),c=Math.max(_(g(n)),...a),l=Math.floor(s/12),u=Math.floor(c/12),d=r&&_(r)===s?r:void 0,f=[],p=[];for(let e=u;e>=l;e--){let r=o[String(e)],i=Array.from({length:12},(i,a)=>{let o={year:e,month:a},l=_(o);return l<s?`before`:l>c?`after`:(y(o,t,n,d)&&p.push(o),r?.months[String(a+1)]??0)}),a=(t===`average`?r?.overall:r?.total)??null;f.push({year:e,months:i,total:a})}return{rows:f,partialMonths:p}}var De=e((()=>{h()}));function Oe(e,t){let{data:n,isLoading:r,isFetching:i,isError:a,isPlaceholderData:o,error:c,refetch:l}=s({postId:e,fields:[`years`,`averages`,`post`]}),u=(0,S.useMemo)(()=>{let e=n?.post;return p(e?.post_date??(e?.post_date_gmt?`${e.post_date_gmt}Z`:void 0))},[n]),{rows:m,partialMonths:ee,lifeStartsAt:te}=(0,S.useMemo)(()=>{let e=f(),r=u?f(u):void 0,i=r&&{year:r.getFullYear(),month:r.getMonth(),day:r.getDate()},a=Ee(n,t,e,i);return{rows:a.rows,partialMonths:a.partialMonths,lifeStartsAt:le(a.rows,u,d())}},[n,t,u]);return{rows:m,partialMonths:ee,lifeStartsAt:te,isLoading:r,isFetching:i,isError:a,isPlaceholderData:o,error:c,refetch:l}}var S,ke=e((()=>{l(),m(),h(),S=t(n(),1),De()}));function Ae({metric:e}){let{reportParams:t}=oe(),n=o(t.post_id),{rows:i,partialMonths:a,lifeStartsAt:s,isLoading:l,isFetching:u,isError:f,isPlaceholderData:p,error:m,refetch:h}=Oe(n,e),{openPeriod:g}=c(),_=d(),v=(0,w.useMemo)(()=>i.map(e=>({year:e.year,months:e.months.map(e=>typeof e==`number`?e:null),total:e.total})),[i]);ae({csv:{...(0,w.useMemo)(()=>te(v.some(e=>e.months.some(e=>(e??0)>0))?v:[]),[v]),filenamePrefix:e===`average`?`post-${n}-daily-average-all-time-traffic`:`post-${n}-all-time-traffic`,hasDateRange:!1,status:{isLoading:l,isError:f,isPlaceholderData:p}}});let ne=(0,w.useMemo)(()=>{if(g)return({year:e,month:t})=>{let n={lifeStartsAt:s,timeZone:_},r=t===void 0?re(e,n):ie({year:e,month:t},n);r&&g(r.range,{step:r.step})}},[s,_,g]),y=f&&i.length===0;return(0,T.jsx)(ue,{isLoading:l,isFetching:u,isError:y,isEmpty:n<=0||i.length===0,error:y?se(m,{retryDescription:r(`We couldn't load this post's traffic. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:h}):null,empty:{description:r(n>0?`No views yet.`:`Open a post or page report to see its all-time traffic here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,T.jsx)(ee,{}),children:(0,T.jsx)(de,{rows:v,partialMonths:a,...ce(e),scale:`log`,onSelect:ne})})}function C({attributes:e={}}){return(0,T.jsx)(v,{attributes:e,children:(0,T.jsx)(Ae,{metric:ne(e.metric)})})}var w,T,je=e((()=>{l(),m(),h(),i(),w=t(n(),1),ke(),T=a()})),E,Me=e((()=>{E={example:{attributes:{metric:`total`}}}})),D,O,k,A,j,M,N,P,F,Ne=e((()=>{D=`jpa/post-all-time-traffic`,O=`jpa/calendar`,k=`All-time traffic`,A=`Every month of views for the post or page being viewed, across its whole life.`,j={content:`Every month of views for the post or page being viewed, shaded by how it compares to the rest. Always the full history: the period above doesn't narrow it. Pick a month to read the rest of the page over it. Daily average leaves the current day out, as the classic Stats table does.`},M=`stats`,N=`framed`,P=[{id:`metric`,type:`jpa/toggle-group`,label:`Metric`,relevance:`high`,elements:[{value:`total`,label:`Total views`},{value:`average`,label:`Daily average`}]}],F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,attributes:P}}));function I({hasPostScope:e,metric:t},n=!1){return{metric:t,reportParams:{...u(n),...e?{post_id:z}:{}}}}function L(e){return(0,R.jsx)(C,{attributes:I(e)})}function Pe({hasPostScope:e,metric:t,...n}){return(0,R.jsx)(ve,{...n,widgetType:ye(F,E),renderModule:B,renderComponent:C,attributes:I({hasPostScope:e,metric:t},!0)})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),fe(),Se(),xe(),we(),me(),be(),je(),Me(),Ne(),R=a(),pe(),z=779,B=`storybook/post-all-time-traffic`,V=`stats/post/${z}`,H={control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."},U={control:`radio`,options:[`total`,`average`],description:"The `metric` attribute: the month's views, or its views per day."},W={title:`Packages/Premium Analytics/Widgets/PostAllTimeTraffic`,component:C,tags:[`autodocs`],decorators:[Ce,he],argTypes:{hasPostScope:H,metric:U},parameters:{docs:{description:{component:"The \"All-time traffic\" widget: every month of the scoped post's views, one row per year closed by a Totals column outside the colour scale, as total views or views per day. The `metric` attribute has `relevance: 'high'`, so the framed host renders its select in the header; the close-up stories set it as an arg. It always covers the post's whole life, whatever period the page shows, and picking a month applies that month to the page. Without a post scope the widget renders a scopeless empty state."}}}},G={render:L,args:{hasPostScope:!0,metric:`total`},decorators:[x]},K={render:L,args:{hasPostScope:!0,metric:`average`},decorators:[x]},q={render:L,args:{hasPostScope:!1,metric:`total`},decorators:[x]},J={render:L,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[x],beforeEach:()=>(b(V,`loading`),()=>b(V,null))},Y={render:L,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[x],beforeEach:()=>(b(V,`error`),()=>b(V,null))},X={render:L,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[x],beforeEach:()=>(b(V,`error-retryable`),()=>b(V,null))},Z={render:L,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[x],beforeEach:()=>(b(V,`empty`),()=>b(V,null))},Q={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(Pe,{...e}),args:{...ge,widgetWidth:3,widgetHeight:2,hasPostScope:!0,metric:`total`},argTypes:{..._e,hasPostScope:H,metric:U}},$=[`Default`,`DailyAverage`,`NoPostScope`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'total'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`Default — the scoped post's monthly views across its life.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'average'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`DailyAverage — the same table under the Daily average metric: each cell is
the month's views per day, and the scale and tooltips say so.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: false,
    metric: 'total'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`NoPostScope — the widget without a \`post_id\` report param, as when added
outside a post detail page. Renders the scopeless empty state without
firing a stats request.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'total'
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'loading');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...J.parameters?.docs?.source},description:{story:`Loading — the first fetch is still in flight, so the widget shows its
heatmap skeleton. The mock is forced to never resolve for this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'total'
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'error');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Error — the fetch failed with a permission 403: neutral copy, no retry.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'total'
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'error-retryable');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...X.parameters?.docs?.source},description:{story:"ErrorRetryable — the proxy's `no_connection` 403, which can heal after\nreconnecting, so the widget offers a Retry action.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'total'
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'empty');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Empty — a scoped post the endpoint has no yearly stats for.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <PostAllTimeTrafficDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 3,
    widgetHeight: 2,
    hasPostScope: true,
    metric: 'total'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    hasPostScope: hasPostScopeArgType,
    metric: metricArgType
  }
}`,...Q.parameters?.docs?.source},description:{story:`Mirrors the production placement (full width × 2 rows).`,...Q.parameters?.docs?.description}}}}))();export{K as DailyAverage,G as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,q as NoPostScope,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,W as default};