import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Tn as o,fr as s,o as c,rr as l,wr as u}from"./src-OEhnwioi.js";import{_ as d,c as f,g as p,t as m}from"./src-Bz8yvGUy.js";import{r as h}from"./month-calendar-heatmap-skeleton-_wR845H_.js";import{$ as ee,t as g}from"./src-Dhn1QEsw.js";import{Ct as _,Qt as te,R as v,St as y,W as ne,gt as re,m as ie,mt as ae,pt as oe,vt as se,wt as b,yt as ce}from"./charts-provider-D7Fo4OfY.js";import{t as le}from"./widget-state-qT-pZ5T0.js";import{t as ue}from"./monthly-heatmap-Bu8xku-1.js";import{n as de,r as fe,s as x}from"./register-report-mocks-C-Lg8sPF.js";import{n as pe,r as me}from"./with-story-router-DxOh4rVj.js";import{c as he,d as ge,i as S,l as _e,o as ve,r as ye,s as be,u as xe}from"./with-widget-canvas-BjnJRkIm.js";import{n as Se,t as Ce}from"./with-story-period-host-DW3BW3Ue.js";function we(e){return Object.entries(e).flatMap(([e,t])=>Object.keys(t.months).map(t=>_({year:Number(e),month:Number(t)-1})))}function Te(e,t,n,r){let i=e?.years??{},a=we(i);if(a.length===0||t===`average`&&!e?.averages)return{rows:[],partialMonths:[]};let o=t===`average`?e.averages:i,s=Math.min(...a,r?_(r):1/0),c=Math.max(_(b(n)),...a),l=Math.floor(s/12),u=Math.floor(c/12),d=r&&_(r)===s?r:void 0,f=[],p=[];for(let e=u;e>=l;e--){let r=o[String(e)],i=Array.from({length:12},(i,a)=>{let o={year:e,month:a},l=_(o);return l<s?`before`:l>c?`after`:(y(o,t,n,d)&&p.push(o),r?.months[String(a+1)]??0)}),a=(t===`average`?r?.overall:r?.total)??null;f.push({year:e,months:i,total:a})}return{rows:f,partialMonths:p}}var Ee=e((()=>{g()}));function De(e,t){let{data:n,isLoading:r,isFetching:i,isError:a,isPlaceholderData:s,error:c,refetch:l}=o({postId:e,fields:[`years`,`averages`,`post`]}),u=(0,C.useMemo)(()=>{let e=n?.post;return f(e?.post_date??(e?.post_date_gmt?`${e.post_date_gmt}Z`:void 0))},[n]),{rows:m,partialMonths:h,lifeStartsAt:ee}=(0,C.useMemo)(()=>{let e=p(),r=u?p(u):void 0,i=r&&{year:r.getFullYear(),month:r.getMonth(),day:r.getDate()},a=Te(n,t,e,i);return{rows:a.rows,partialMonths:a.partialMonths,lifeStartsAt:re(a.rows,u,d())}},[n,t,u]);return{rows:m,partialMonths:h,lifeStartsAt:ee,isLoading:r,isFetching:i,isError:a,isPlaceholderData:s,error:c,refetch:l}}var C,Oe=e((()=>{c(),m(),g(),C=t(n(),1),Ee()}));function ke({metric:e}){let{reportParams:t}=ne(),n=l(t.post_id),{rows:i,partialMonths:a,lifeStartsAt:o,isLoading:s,isFetching:c,isError:f,isPlaceholderData:p,error:m,refetch:g}=De(n,e),{openPeriod:_}=u(),v=d(),y=(0,T.useMemo)(()=>i.map(e=>({year:e.year,months:e.months.map(e=>typeof e==`number`?e:null),total:e.total})),[i]);ie({csv:{...(0,T.useMemo)(()=>ee(y.some(e=>e.months.some(e=>(e??0)>0))?y:[]),[y]),filenamePrefix:e===`average`?`post-${n}-daily-average-all-time-traffic`:`post-${n}-all-time-traffic`,hasDateRange:!1,status:{isLoading:s,isError:f,isPlaceholderData:p}}});let re=(0,T.useMemo)(()=>{if(_)return({year:e,month:t})=>{let n={lifeStartsAt:o,timeZone:v},r=t===void 0?ae(e,n):oe({year:e,month:t},n);r&&_(r.range,{step:r.step})}},[o,v,_]),b=f&&i.length===0;return(0,E.jsx)(le,{isLoading:s,isFetching:c,isError:b,isEmpty:n<=0||i.length===0,error:b?te(m,{retryDescription:r(`We couldn't load this post's traffic. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:g}):null,empty:{description:r(n>0?`No views yet.`:`Open a post or page report to see its all-time traffic here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,E.jsx)(h,{}),children:(0,E.jsx)(ue,{rows:y,partialMonths:a,...se(e),scale:`log`,onSelect:re})})}function w({attributes:e={}}){return(0,E.jsx)(v,{attributes:e,children:(0,E.jsx)(ke,{metric:ce(e.metric)})})}var T,E,Ae=e((()=>{c(),m(),g(),i(),T=t(n(),1),Oe(),E=a()})),D,je=e((()=>{D={example:{attributes:{metric:`total`}}}})),O,k,A,j,M,N,P,F,I,Me=e((()=>{O=`jpa/post-all-time-traffic`,k=`jpa/calendar`,A=`All-time traffic`,j=`Every month of views for the post or page being viewed, across its whole life.`,M={content:`Every month of views for the post or page being viewed, shaded by how it compares to the rest. Always the full history: the period above doesn't narrow it. Pick a month to read the rest of the page over it. Daily average leaves the current day out, as the classic Stats table does.`},N=`stats`,P=`framed`,F=[{id:`metric`,type:`jpa/toggle-group`,label:`Metric`,relevance:`high`,elements:[{value:`total`,label:`Total views`},{value:`average`,label:`Daily average`}]}],I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,attributes:F}}));function L({hasPostScope:e,metric:t},n=!1){return{metric:t,reportParams:{...s(n),...e?{post_id:B}:{}}}}function R(e){return(0,z.jsx)(w,{attributes:L(e)})}function Ne({hasPostScope:e,metric:t,...n}){return(0,z.jsx)(_e,{...n,widgetType:ve(I,D),renderModule:V,renderComponent:w,attributes:L({hasPostScope:e,metric:t},!0)})}var z,B,V,H,U,W,Pe,G,K,q,J,Y,X,Z,Q,$;e((()=>{c(),de(),xe(),be(),Ce(),pe(),ye(),Ae(),je(),Me(),z=a(),fe(),B=779,V=`storybook/post-all-time-traffic`,H=`stats/post/${B}`,U={control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."},W={control:`radio`,options:[`total`,`average`],description:"The `metric` attribute: the month's views, or its views per day."},Pe={title:`Packages/Premium Analytics/Widgets/PostAllTimeTraffic`,component:w,tags:[`autodocs`],decorators:[Se,me],argTypes:{hasPostScope:U,metric:W},parameters:{docs:{description:{component:"The \"All-time traffic\" widget: every month of the scoped post's views, one row per year closed by a Totals column outside the colour scale, as total views or views per day. The `metric` attribute has `relevance: 'high'`, so the framed host renders its select in the header; the close-up stories set it as an arg. It always covers the post's whole life, whatever period the page shows, and picking a month applies that month to the page. Without a post scope the widget renders a scopeless empty state."}}}},G={render:R,args:{hasPostScope:!0,metric:`total`},decorators:[S]},K={render:R,args:{hasPostScope:!0,metric:`average`},decorators:[S]},q={render:R,args:{hasPostScope:!1,metric:`total`},decorators:[S]},J={render:R,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[S],beforeEach:()=>(x(H,`loading`),()=>x(H,null))},Y={render:R,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[S],beforeEach:()=>(x(H,`error`),()=>x(H,null))},X={render:R,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[S],beforeEach:()=>(x(H,`error-retryable`),()=>x(H,null))},Z={render:R,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[S],beforeEach:()=>(x(H,`empty`),()=>x(H,null))},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(Ne,{...e}),args:{...he,widgetWidth:3,widgetHeight:2,hasPostScope:!0,metric:`total`},argTypes:{...ge,hasPostScope:U,metric:W}},$=[`Default`,`DailyAverage`,`NoPostScope`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`Mirrors the production placement (full width × 2 rows).`,...Q.parameters?.docs?.description}}}}))();export{K as DailyAverage,G as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,q as NoPostScope,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,Pe as default};