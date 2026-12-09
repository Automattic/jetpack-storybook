import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Sn as o,er as s,lr as c,o as l,xr as u}from"./src-D0lX6i79.js";import{_ as d,c as f,g as p,t as m}from"./src-DKu2-hms.js";import{r as h}from"./month-calendar-heatmap-skeleton-Tqa5SjB5.js";import{$ as g,t as _}from"./src-nWaqMZiK.js";import{Ct as v,Qt as ee,R as y,St as b,W as te,gt as x,m as ne,mt as re,pt as ie,vt as ae,wt as S,yt as oe}from"./charts-provider-UY1ibN6T.js";import{t as se}from"./widget-state-Ye9balSa.js";import{t as ce}from"./monthly-heatmap-CMGUiJ6v.js";import{n as le,r as ue,s as C}from"./register-report-mocks-BjcXn53Q.js";import{n as de,r as fe}from"./with-story-router-DqhWKa8s.js";import{c as pe,d as me,i as w,l as he,o as ge,r as _e,s as ve,u as ye}from"./with-widget-canvas-Cp8puF8N.js";import{n as be,t as xe}from"./with-story-period-host-Ba5NS-hT.js";function Se(e){return Object.entries(e).flatMap(([e,t])=>Object.keys(t.months).map(t=>v({year:Number(e),month:Number(t)-1})))}function Ce(e,t,n,r){let i=e?.years??{},a=Se(i);if(a.length===0||t===`average`&&!e?.averages)return{rows:[],partialMonths:[]};let o=t===`average`?e.averages:i,s=Math.min(...a,r?v(r):1/0),c=Math.max(v(S(n)),...a),l=Math.floor(s/12),u=Math.floor(c/12),d=r&&v(r)===s?r:void 0,f=[],p=[];for(let e=u;e>=l;e--){let r=o[String(e)],i=Array.from({length:12},(i,a)=>{let o={year:e,month:a},l=v(o);return l<s?`before`:l>c?`after`:(b(o,t,n,d)&&p.push(o),r?.months[String(a+1)]??0)}),a=(t===`average`?r?.overall:r?.total)??null;f.push({year:e,months:i,total:a})}return{rows:f,partialMonths:p}}var we=e((()=>{_()}));function Te(e,t){let{data:n,isLoading:r,isFetching:i,isError:a,isPlaceholderData:s,error:c,refetch:l}=o({postId:e,fields:[`years`,`averages`,`post`]}),u=(0,T.useMemo)(()=>{let e=n?.post;return f(e?.post_date??(e?.post_date_gmt?`${e.post_date_gmt}Z`:void 0))},[n]),{rows:m,partialMonths:h,lifeStartsAt:g}=(0,T.useMemo)(()=>{let e=p(),r=u?p(u):void 0,i=r&&{year:r.getFullYear(),month:r.getMonth(),day:r.getDate()},a=Ce(n,t,e,i);return{rows:a.rows,partialMonths:a.partialMonths,lifeStartsAt:x(a.rows,u,d())}},[n,t,u]);return{rows:m,partialMonths:h,lifeStartsAt:g,isLoading:r,isFetching:i,isError:a,isPlaceholderData:s,error:c,refetch:l}}var T,Ee=e((()=>{l(),m(),_(),T=t(n(),1),we()}));function De({metric:e}){let{reportParams:t}=te(),n=s(t.post_id),{rows:i,partialMonths:a,lifeStartsAt:o,isLoading:c,isFetching:l,isError:f,isPlaceholderData:p,error:m,refetch:_}=Te(n,e),{openPeriod:v}=u(),y=d(),b=(0,D.useMemo)(()=>i.map(e=>({year:e.year,months:e.months.map(e=>typeof e==`number`?e:null),total:e.total})),[i]);ne({csv:{...(0,D.useMemo)(()=>g(b.some(e=>e.months.some(e=>(e??0)>0))?b:[]),[b]),filenamePrefix:e===`average`?`post-${n}-daily-average-all-time-traffic`:`post-${n}-all-time-traffic`,hasDateRange:!1,status:{isLoading:c,isError:f,isPlaceholderData:p}}});let x=(0,D.useMemo)(()=>{if(v)return({year:e,month:t})=>{let n={lifeStartsAt:o,timeZone:y},r=t===void 0?re(e,n):ie({year:e,month:t},n);r&&v(r.range,{step:r.step})}},[o,y,v]),S=f&&i.length===0;return(0,O.jsx)(se,{isLoading:c,isFetching:l,isError:S,isEmpty:n<=0||i.length===0,error:S?ee(m,{retryDescription:r(`We couldn't load this post's traffic. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:_}):null,empty:{description:r(n>0?`No views yet.`:`Open a post or page report to see its all-time traffic here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,O.jsx)(h,{}),children:(0,O.jsx)(ce,{rows:b,partialMonths:a,...ae(e),scale:`log`,onSelect:x})})}function E({attributes:e={}}){return(0,O.jsx)(y,{attributes:e,children:(0,O.jsx)(De,{metric:oe(e.metric)})})}var D,O,Oe=e((()=>{l(),m(),_(),i(),D=t(n(),1),Ee(),O=a()})),k,ke=e((()=>{k={example:{attributes:{metric:`total`}}}})),A,j,M,N,P,F,I,L,R,Ae=e((()=>{A=`jpa/post-all-time-traffic`,j=`jpa/calendar`,M=`All-time traffic`,N=`Every month of views for the post or page being viewed, across its whole life.`,P={content:`Every month of views for the post or page being viewed, shaded by how it compares to the rest. Always the full history: the period above doesn't narrow it. Pick a month to read the rest of the page over it. Daily average leaves the current day out, as the classic Stats table does.`},F=`stats`,I=`framed`,L=[{id:`metric`,type:`jpa/toggle-group`,label:`Metric`,relevance:`high`,elements:[{value:`total`,label:`Total views`},{value:`average`,label:`Daily average`}]}],R={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I,attributes:L}}));function z({hasPostScope:e,metric:t},n=!1){return{metric:t,reportParams:{...c(n),...e?{post_id:H}:{}}}}function B(e){return(0,V.jsx)(E,{attributes:z(e)})}function je({hasPostScope:e,metric:t,...n}){return(0,V.jsx)(he,{...n,widgetType:ge(R,k),renderModule:Me,renderComponent:E,attributes:z({hasPostScope:e,metric:t},!0)})}var V,H,Me,U,W,G,Ne,K,q,J,Y,X,Z,Q,$,Pe;e((()=>{l(),le(),ye(),ve(),xe(),de(),_e(),Oe(),ke(),Ae(),V=a(),ue(),H=779,Me=`storybook/post-all-time-traffic`,U=`stats/post/${H}`,W={control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."},G={control:`radio`,options:[`total`,`average`],description:"The `metric` attribute: the month's views, or its views per day."},Ne={title:`Packages/Premium Analytics/Widgets/PostAllTimeTraffic`,component:E,tags:[`autodocs`],decorators:[be,fe],argTypes:{hasPostScope:W,metric:G},parameters:{docs:{description:{component:"The \"All-time traffic\" widget: every month of the scoped post's views, one row per year closed by a Totals column outside the colour scale, as total views or views per day. The `metric` attribute has `relevance: 'high'`, so the framed host renders its select in the header; the close-up stories set it as an arg. It always covers the post's whole life, whatever period the page shows, and picking a month applies that month to the page. Without a post scope the widget renders a scopeless empty state."}}}},K={render:B,args:{hasPostScope:!0,metric:`total`},decorators:[w]},q={render:B,args:{hasPostScope:!0,metric:`average`},decorators:[w]},J={render:B,args:{hasPostScope:!1,metric:`total`},decorators:[w]},Y={render:B,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[w],beforeEach:()=>(C(U,`loading`),()=>C(U,null))},X={render:B,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[w],beforeEach:()=>(C(U,`error`),()=>C(U,null))},Z={render:B,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[w],beforeEach:()=>(C(U,`error-retryable`),()=>C(U,null))},Q={render:B,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[w],beforeEach:()=>(C(U,`empty`),()=>C(U,null))},$={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(je,{...e}),args:{...pe,widgetWidth:3,widgetHeight:2,hasPostScope:!0,metric:`total`},argTypes:{...me,hasPostScope:W,metric:G}},Pe=[`Default`,`DailyAverage`,`NoPostScope`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'total'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`Default — the scoped post's monthly views across its life.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: true,
    metric: 'average'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`DailyAverage — the same table under the Daily average metric: each cell is
the month's views per day, and the scale and tooltips say so.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPostAllTimeTraffic,
  args: {
    hasPostScope: false,
    metric: 'total'
  },
  decorators: [withWidgetCanvas]
}`,...J.parameters?.docs?.source},description:{story:`NoPostScope — the widget without a \`post_id\` report param, as when added
outside a post detail page. Renders the scopeless empty state without
firing a stats request.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`Loading — the first fetch is still in flight, so the widget shows its
heatmap skeleton. The mock is forced to never resolve for this story.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`Error — the fetch failed with a permission 403: neutral copy, no retry.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:"ErrorRetryable — the proxy's `no_connection` 403, which can heal after\nreconnecting, so the widget offers a Retry action.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`Empty — a scoped post the endpoint has no yearly stats for.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Mirrors the production placement (full width × 2 rows).`,...$.parameters?.docs?.description}}}}))();export{q as DailyAverage,K as Default,Q as Empty,X as Error,Z as ErrorRetryable,Y as Loading,J as NoPostScope,$ as WidgetDashboardWithWidget,Pe as __namedExportsOrder,Ne as default};