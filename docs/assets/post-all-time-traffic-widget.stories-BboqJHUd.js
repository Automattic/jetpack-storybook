import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,n as o,r as s,s as c,u as l}from"./register-report-mocks-utRv4bWQ.js";import{i as u,n as d,r as f}from"./period-range-CU5wjdOy.js";import{c as p,d as ee,i as m,o as h,p as g,r as _,s as v,u as y}from"./with-widget-canvas-BY9GXlxu.js";import{n as te,r as ne}from"./with-story-router-B8bpodkT.js";import{n as re,r as ie}from"./report-scope-Dle2snYc.js";import{i as ae,n as oe,r as se}from"./reporting-time-zone-DXB6k86W.js";import{n as ce,t as le}from"./site-datetime-MkaZ0Dce.js";import{n as ue,t as de}from"./heatmap-skeleton-DNZGaCxt.js";import{lt as fe,st as pe,v as me}from"./report-params-DdoMKHaS.js";import{n as he,t as ge}from"./use-report-actions-CL7RYkMv.js";import{n as _e,t as ve}from"./use-stats-post-B2qpcRUm.js";import{n as ye,t as be}from"./describe-error-B-MjnTB8.js";import{a as xe,d as b,f as Se,l as Ce,n as we,o as Te,s as Ee,t as De,u as Oe}from"./monthly-heatmap-BBGybnq0.js";import{i as ke,n as Ae,r as je,t as Me}from"./monthly-heatmap-csv-BYfetma-.js";import{n as Ne,t as Pe}from"./widget-state-DY3QiK4z.js";import{n as Fe,r as Ie}from"./context-CCSOLDMa.js";import{n as Le,t as Re}from"./with-story-period-host-CCiU0QMR.js";function ze(e){return Object.entries(e).flatMap(([e,t])=>Object.keys(t.months).map(t=>b({year:Number(e),month:Number(t)-1})))}function Be(e,t,n,r){let i=e?.years??{},a=ze(i);if(a.length===0||t===`average`&&!e?.averages)return{rows:[],partialMonths:[]};let o=t===`average`?e.averages:i,s=Math.min(...a,r?b(r):1/0),c=Math.max(b(Se(n)),...a),l=Math.floor(s/12),u=Math.floor(c/12),d=r&&b(r)===s?r:void 0,f=[],p=[];for(let e=u;e>=l;e--){let r=o[String(e)],i=Array.from({length:12},(i,a)=>{let o={year:e,month:a},l=b(o);return l<s?`before`:l>c?`after`:(Oe(o,t,n,d)&&p.push(o),r?.months[String(a+1)]??0)}),a=(t===`average`?r?.overall:r?.total)??null;f.push({year:e,months:i,total:a})}return{rows:f,partialMonths:p}}function Ve(){return(Ve=e((()=>{Ce()})))()}function He(e,t){let{data:n,isLoading:r,isFetching:i,isError:a,isPlaceholderData:o,error:s,refetch:c}=_e({postId:e,fields:[`years`,`averages`,`post`]}),l=(0,x.useMemo)(()=>{let e=n?.post;return ce(e?.post_date??(e?.post_date_gmt?`${e.post_date_gmt}Z`:void 0))},[n]),{rows:u,partialMonths:d,lifeStartsAt:f}=(0,x.useMemo)(()=>{let e=se(),r=l?se(l):void 0,i=r&&{year:r.getFullYear(),month:r.getMonth(),day:r.getDate()},a=Be(n,t,e,i);return{rows:a.rows,partialMonths:a.partialMonths,lifeStartsAt:ke(a.rows,l,ae())}},[n,t,l]);return{rows:u,partialMonths:d,lifeStartsAt:f,isLoading:r,isFetching:i,isError:a,isPlaceholderData:o,error:s,refetch:c}}var x;function Ue(){return(Ue=e((()=>{ve(),oe(),le(),je(),x=t(),Ve()})))()}function We({metric:e}){let{reportParams:t}=Ie(),r=me(t.post_id),{rows:i,partialMonths:a,lifeStartsAt:o,isLoading:s,isFetching:c,isError:l,isPlaceholderData:d,error:p,refetch:ee}=He(r,e),{openPeriod:m}=ie(),h=ae(),g=(0,C.useMemo)(()=>i.map(e=>({year:e.year,months:e.months.map(e=>typeof e==`number`?e:null),total:e.total})),[i]),_=(0,C.useMemo)(()=>Ae(g.some(e=>e.months.some(e=>(e??0)>0))?g:[]),[g]);he({csv:{..._,filenamePrefix:e===`average`?`post-${r}-daily-average-all-time-traffic`:`post-${r}-all-time-traffic`,hasDateRange:!1,status:{isLoading:s,isError:l,isPlaceholderData:d}}});let v=(0,C.useMemo)(()=>{if(m)return({year:e,month:t})=>{let n={lifeStartsAt:o,timeZone:h},r=t===void 0?u(e,n):f({year:e,month:t},n);r&&m(r.range,{step:r.step})}},[o,h,m]),y=l&&i.length===0;return(0,w.jsx)(Pe,{isLoading:s,isFetching:c,isError:y,isEmpty:r<=0||i.length===0,error:y?be(p,{retryDescription:n(`We couldn't load this post's traffic. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:ee}):null,empty:{description:n(r>0?`No views yet.`:`Open a post or page report to see its all-time traffic here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,w.jsx)(de,{}),children:(0,w.jsx)(De,{rows:g,partialMonths:a,...Te(e),scale:`log`,onSelect:v})})}function S({attributes:e={}}){return(0,w.jsx)(l,{attributes:e,children:(0,w.jsx)(We,{metric:Ee(e.metric)})})}var C,w;function T(){return(T=e((()=>{re(),oe(),ue(),we(),a(),Ne(),ye(),d(),xe(),Me(),ge(),Fe(),r(),C=t(),Ue(),w=i()})))()}var E;function D(){return(D=e((()=>{E={example:{attributes:{metric:`total`}}}})))()}var O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{O=`jpa/post-all-time-traffic`,k=`jpa/calendar`,A=`All-time traffic`,j=`Every month of views for the post or page being viewed, across its whole life.`,M={content:`Every month of views for the post or page being viewed, shaded by how it compares to the rest. Always the full history: the period above doesn't narrow it. Pick a month to read the rest of the page over it. Daily average leaves the current day out, as the classic Stats table does.`},N=`stats`,P=`framed`,F=[{id:`metric`,type:`jpa/toggle-group`,label:`Metric`,relevance:`high`,elements:[{value:`total`,label:`Total views`},{value:`average`,label:`Daily average`}]}],I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,attributes:F}})))()}function R({hasPostScope:e,metric:t},n=!1){return{metric:t,reportParams:{...pe(n),...e?{post_id:V}:{}}}}function z(e){return(0,B.jsx)(S,{attributes:R(e)})}function Ge({hasPostScope:e,metric:t,...n}){return(0,B.jsx)(y,{...n,widgetType:h(I,E),renderModule:Ke,renderComponent:S,attributes:R({hasPostScope:e,metric:t},!0)})}var B,V,Ke,H,U,W,qe,G,K,q,J,Y,X,Z,Q,Je;function $(){return($=e((()=>{fe(),o(),ee(),v(),Re(),te(),_(),T(),D(),L(),B=i(),s(),V=779,Ke=`storybook/post-all-time-traffic`,H=`stats/post/${V}`,U={control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."},W={control:`radio`,options:[`total`,`average`],description:"The `metric` attribute: the month's views, or its views per day."},qe={title:`Packages/Premium Analytics/Widgets/PostAllTimeTraffic`,component:S,tags:[`autodocs`],decorators:[Le,ne],argTypes:{hasPostScope:U,metric:W},parameters:{docs:{description:{component:"The \"All-time traffic\" widget: every month of the scoped post's views, one row per year closed by a Totals column outside the colour scale, as total views or views per day. The `metric` attribute has `relevance: 'high'`, so the framed host renders its select in the header; the close-up stories set it as an arg. It always covers the post's whole life, whatever period the page shows, and picking a month applies that month to the page. Without a post scope the widget renders a scopeless empty state."}}}},G={render:z,args:{hasPostScope:!0,metric:`total`},decorators:[m]},K={render:z,args:{hasPostScope:!0,metric:`average`},decorators:[m]},q={render:z,args:{hasPostScope:!1,metric:`total`},decorators:[m]},J={render:z,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[m],beforeEach:()=>(c(H,`loading`),()=>c(H,null))},Y={render:z,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[m],beforeEach:()=>(c(H,`error`),()=>c(H,null))},X={render:z,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[m],beforeEach:()=>(c(H,`error-retryable`),()=>c(H,null))},Z={render:z,args:{hasPostScope:!0,metric:`total`},tags:[`!autodocs`],decorators:[m],beforeEach:()=>(c(H,`empty`),()=>c(H,null))},Q={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Ge,{...e}),args:{...p,widgetWidth:3,widgetHeight:2,hasPostScope:!0,metric:`total`},argTypes:{...g,hasPostScope:U,metric:W}},Je=[`Default`,`DailyAverage`,`NoPostScope`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`Mirrors the production placement (full width × 2 rows).`,...Q.parameters?.docs?.description}}}})))()}$();export{K as DailyAverage,G as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,q as NoPostScope,Q as WidgetDashboardWithWidget,Je as __namedExportsOrder,qe as default};