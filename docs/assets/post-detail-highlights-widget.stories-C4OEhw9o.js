import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{d as i,l as a,n as o,r as s,t as c}from"./build-module-BZShq_PJ.js";import{t as l}from"./jsx-runtime-D5R6NvLm.js";import{n as u,t as d}from"./react-CkfAI8i4.js";import{$s as f,Rt as p,Sn as m,Yc as h,n as ee,xc as te}from"./build-module-DmK5qQio.js";import{d as ne,n as re,r as ie,s as g,u as ae}from"./register-report-mocks-utRv4bWQ.js";import{c as oe,d as se,i as _,o as ce,p as le,r as ue,s as de,u as fe}from"./with-widget-canvas-BY9GXlxu.js";import{c as pe,d as me}from"./report-scope-Dle2snYc.js";import{n as he,t as ge}from"./metric-tile-grid-BsvUr_MQ.js";import{n as _e,t as ve}from"./metric-tile-grid-skeleton-Cmqw58Sj.js";import{lt as ye,st as be,v as xe}from"./report-params-DdoMKHaS.js";import{n as Se,t as Ce}from"./use-stats-post-B2qpcRUm.js";import{i as we,n as Te,r as Ee,t as De}from"./use-stats-edge-bot-requests-hhJnuw2P.js";import{n as Oe,t as ke}from"./dashboard-sections-D1G1VzaO.js";import{n as Ae,t as je}from"./describe-error-B-MjnTB8.js";import{n as v,t as Me}from"./to-day-BXbIWAtr.js";import{n as Ne,t as Pe}from"./headline-count-format-C3cqMzyU.js";import{n as Fe,t as Ie}from"./widget-state-DY3QiK4z.js";import{n as Le,r as Re}from"./context-CCSOLDMa.js";import{n as ze,t as Be}from"./register-stats-mocks-THtiHKyb.js";var y;function b(){return(b=e((()=>{y=`jetpack.premiumAnalytics.postHighlights.metrics`})))()}function Ve(e,t){let r=pe(e.from,e.to)<=2?`hour`:`day`,i=(0,x.useMemo)(()=>({...e,period:r}),[e,r]),{primary:a,comparison:o,hasComparison:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}=Te(i),m=(0,x.useMemo)(()=>({title:n(`Available for up to a year at a time`,`jetpack-premium-analytics-pkg`),description:n(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}),[]);return we(i)?{value:null,isLoading:!1,isFetching:!1,isError:!1,hasData:!1,refetch:p,message:m}:{value:a.data?.summary[t]??null,previousValue:s?o.data?.summary[t]??null:void 0,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}}function He(e){return Ve(e,`ai`)}function Ue(e){return Ve(e,`other`)}function We(){return[{id:`ai-bots`,order:20,label:n(`AI bots`,`jetpack-premium-analytics-pkg`),icon:te,note:n(`Requests from AI bots in the selected date range. Search engine crawlers, such as Googlebot, count as Other bots.`,`jetpack-premium-analytics-pkg`),useValue:He},{id:`other-bots`,order:30,label:n(`Other bots`,`jetpack-premium-analytics-pkg`),icon:h,note:n(`Requests from bots that are not AI bots, such as search engine crawlers, in the selected date range.`,`jetpack-premium-analytics-pkg`),useValue:Ue}]}var x;function Ge(){return(Ge=e((()=>{me(),ke(),Ee(),De(),a(),r(),ee(),x=t(),b(),o(y,`jetpack-premium-analytics/post-highlights-ai`,e=>Array.isArray(e)&&Oe(`ai`)?[...e,...We()]:e)})))()}var Ke,qe;function Je(){return(Je=e((()=>{Ke=`_root_owpvf_1`,qe={root:Ke}})))()}function Ye(e,t,n){let r=0;for(let i of e)i.date>=t&&i.date<=n&&(r+=i.views);return r}function Xe(e,t){let{data:n,isLoading:r,isFetching:i,isError:a,error:o,refetch:s}=Se({postId:e,fields:[`data`,`like_count`,`post`]});return{...(0,d.useMemo)(()=>{let e=n?.data??[],r=v(t.from),i=v(t.to),a=v(t.compare_from),o=v(t.compare_to),s=t.comp===`1`,c=r&&i?Ye(e,r,i):e.reduce((e,t)=>e+t.views,0),l;return s&&(l=a&&o?Ye(e,a,o):null),{views:c,viewsPrevious:l,comments:n?.post?.comment_count??0,likes:n?.like_count??0,hasComparison:s}},[n,t.comp,t.from,t.to,t.compare_from,t.compare_to]),isLoading:r,isFetching:i,isError:a,error:o,hasData:!!n,refetch:s}}function Ze(){return(Ze=e((()=>{Ce(),Me(),u()})))()}function S(e,t){let n=Xe(xe(e.post_id),e);return{...n.hasData?t(n):{value:null},isLoading:n.isLoading,isFetching:n.isFetching,isError:n.isError,error:n.error,hasData:n.hasData,refetch:n.refetch}}function Qe(e){return S(e,e=>({value:e.views,previousValue:e.viewsPrevious}))}function $e(e){return S(e,e=>({value:e.likes,previousValue:e.hasComparison?null:void 0}))}function et(e){return S(e,e=>({value:e.comments,previousValue:e.hasComparison?null:void 0}))}function tt(){let e=n(`All-time total — this metric has no per-post history.`,`jetpack-premium-analytics-pkg`);return[{id:`views`,order:10,label:n(`Views`,`jetpack-premium-analytics-pkg`),icon:m,note:n(`Views in the selected date range.`,`jetpack-premium-analytics-pkg`),useValue:Qe},{id:`likes`,order:40,label:n(`Likes`,`jetpack-premium-analytics-pkg`),icon:p,note:e,useValue:$e},{id:`comments`,order:50,label:n(`Comments`,`jetpack-premium-analytics-pkg`),icon:f,note:e,useValue:et}]}function nt(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id!==``&&(t.order===void 0||typeof t.order==`number`)&&typeof t.label==`string`&&(t.note===void 0||typeof t.note==`string`)&&(t.dataFormat===void 0||typeof t.dataFormat==`object`&&t.dataFormat!==null)&&typeof t.useValue==`function`}function rt(e){return e.order??2**53-1}function it(){let e=tt(),t=s(y,e),n=Array.isArray(t)?t:e,r=new Set;return n.filter(e=>!nt(e)||r.has(e.id)?!1:(r.add(e.id),!0)).sort((e,t)=>rt(e)-rt(t))}function at(){return(at=e((()=>{a(),r(),ee(),b(),Ze()})))()}function ot(e){e===`jetpack.premiumAnalytics.postHighlights.metrics`&&(E=void 0,T.forEach(e=>e()))}function st(e){return T.add(e),()=>{T.delete(e)}}function ct(){return E||=it()}function lt(){return(0,C.useSyncExternalStore)(st,ct)}var C,w,T,E;function ut(){return(ut=e((()=>{a(),C=t(),b(),at(),w=`jetpack-premium-analytics/post-highlights`,T=new Set,c(`hookAdded`,w,ot),c(`hookRemoved`,w,ot)})))()}function dt(e){let t=A.get(e.useValue);return t===void 0&&(t=j++,A.set(e.useValue,t)),`${e.id}:${t}`}function ft({metric:e,reportParams:t,onChange:n}){let{useValue:r}=e,{value:i,previousValue:a,isLoading:o,isFetching:s,isError:c,error:l,hasData:u,refetch:d,message:f}=r(t),p=(0,O.useRef)(d);(0,O.useLayoutEffect)(()=>{p.current=d});let m=(0,O.useCallback)(()=>p.current(),[]),h=(0,O.useMemo)(()=>({value:i,previousValue:a,isLoading:o,isFetching:s,isError:c,error:l,hasData:u,refetch:m,message:f}),[i,a,o,s,c,l,u,m,f]);return(0,O.useLayoutEffect)(()=>{n(e.id,h)},[e.id,n,h]),(0,O.useLayoutEffect)(()=>()=>n(e.id,null),[e.id,n]),null}function pt(){let{reportParams:e}=Re(),t=xe(e.post_id),r=lt(),[i,a]=(0,O.useState)({}),o=(0,O.useCallback)((e,t)=>{a(n=>{if(t===null){if(!(e in n))return n;let t={...n};return delete t[e],t}return n[e]===t?n:{...n,[e]:t}})},[]),s=(0,O.useMemo)(()=>r.map(e=>i[e.id]).filter(e=>e!==void 0),[r,i]),c=(0,O.useMemo)(()=>r.map(e=>({key:e.id,label:e.label,icon:e.icon,note:e.note,dataFormat:e.dataFormat,value:i[e.id]?.value??null,previousValue:i[e.id]?.previousValue,message:i[e.id]?.message,isLoading:i[e.id]?.isLoading??!0})),[r,i]),l=(0,O.useCallback)(()=>Promise.all(s.map(e=>e.refetch())),[s]),u=s.filter(e=>e.isError),d=u.map(e=>je(e.error,{retryDescription:n(`We couldn't load this post's highlights. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l})),f=d.find(e=>e.actions?.length)??d[0];return(0,k.jsxs)(`div`,{className:qe.root,children:[t>0&&r.map(t=>(0,k.jsx)(ft,{metric:t,reportParams:e,onChange:o},dt(t))),(0,k.jsx)(Ie,{isLoading:t>0&&s.every(e=>e.isLoading),isFetching:s.some(e=>e.isFetching),isError:!s.some(e=>e.hasData)&&u.length>0,isEmpty:t<=0,error:f,empty:{description:n(`Open a post or page report to see its highlights here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,k.jsx)(ve,{tiles:r.length}),children:(0,k.jsx)(ge,{tiles:c,dataFormat:Pe})})]})}function D({attributes:e={}}){return(0,k.jsx)(ae,{attributes:e,children:(0,k.jsx)(pt,{})})}var O,k,A,j;function M(){return(M=e((()=>{Ae(),Ne(),he(),_e(),ne(),Fe(),Le(),r(),O=t(),Ge(),Je(),ut(),k=l(),A=new WeakMap,j=0})))()}var N,P,F,I,L,R,z,mt;function ht(){return(ht=e((()=>{N=`jpa/post-detail-highlights`,P=`jpa/chart-bar`,F=`Post highlights`,I=`Views, comments, and likes for the post or page being viewed.`,L={content:`Views, comments, and likes for the post or page being viewed.`},R=`stats`,z=`framed`,mt={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z}})))()}function gt({withComparison:e,hasPostScope:t}){return{reportParams:{...be(e),...t?{post_id:H}:{}}}}function B(e){return(0,V.jsx)(D,{attributes:gt(e)})}function _t(e){return()=>{let t=window.JetpackScriptData,n=`storybook/sections-${e.join(`-`)}`;return window.JetpackScriptData={...t,premium_analytics:{...t?.premium_analytics,sections:e}},o(y,n,e=>e),()=>{window.JetpackScriptData=t,i(y,n)}}}function vt({withComparison:e,hasPostScope:t,...n}){return(0,V.jsx)(fe,{...n,widgetType:ce(mt),renderModule:yt,renderComponent:D,attributes:gt({withComparison:e,hasPostScope:t})})}var V,H,yt,U,bt,W,G,K,q,J,Y,X,Z,Q,xt;function $(){return($=e((()=>{ye(),a(),re(),Be(),se(),de(),ue(),b(),M(),ht(),V=l(),ie(),ze(),H=779,yt=`storybook/post-detail-highlights`,U=`stats/post/${H}`,bt={title:`Packages/Premium Analytics/Widgets/PostDetailHighlights`,component:D,tags:[`autodocs`],beforeEach:_t([`traffic`]),argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}},parameters:{docs:{description:{component:`The "Post highlights" widget: the scoped post's views, comments, and likes as metric tiles — the post detail Traffic view's highlights card. Views is period-scoped and carries a delta when comparison is on; comments and likes are lifetime totals with no per-post history, so their tiles show a note instead of a delta. Without a post scope the widget renders a scopeless empty state.`}}}},W={render:B,args:{withComparison:!1,hasPostScope:!0},decorators:[_]},G={render:B,args:{withComparison:!0,hasPostScope:!0},decorators:[_]},K={render:B,args:{withComparison:!0,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:_t([`traffic`,`ai`])},q={render:B,args:{withComparison:!1,hasPostScope:!1},decorators:[_]},J={render:B,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(g(U,`loading`),()=>g(U,null))},Y={render:B,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(g(U,`error`),()=>g(U,null))},X={render:B,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(g(U,`error-retryable`),()=>g(U,null))},Z={render:B,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(g(U,`empty`),()=>g(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(vt,{...e}),args:{...oe,widgetWidth:3,widgetHeight:1,withComparison:!0,hasPostScope:!0},argTypes:{...le,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}}},xt=[`Default`,`WithComparison`,`WithAiTraffic`,`NoPostScope`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: true
  },
  decorators: [withWidgetCanvas]
}`,...W.parameters?.docs?.source},description:{story:`Default — the scoped post's highlights for the primary period only; the
Views tile shows no delta.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: true,
    hasPostScope: true
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`WithComparison — the previous-period comparison from the date range picker;
the Views tile carries a delta while comments and likes keep the comparison
layout without a fabricated delta.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: true,
    hasPostScope: true
  },
  // Off the shared autodocs page: it changes the script data every story reads.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: withSections(['traffic', 'ai'])
}`,...K.parameters?.docs?.source},description:{story:`WithAiTraffic — a site that gets the AI tab: the AI bots and Other bots
tiles sit between Views and Likes, counting the post's edge requests.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: false
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`NoPostScope — the widget without a \`post_id\` report param, as when added
outside a post detail page. Renders the scopeless empty state without
firing a stats request.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'loading');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...J.parameters?.docs?.source},description:{story:`Loading — the first fetch is still in flight, so the tiles show their
skeleton. The mock is forced to never resolve for this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'error');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Error — the fetch failed with a permission-gated 403 and there is nothing
cached to keep on screen, so the widget shows the "You don't have access to
this data." copy and no Retry action: retrying cannot clear the gate.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'error-retryable');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...X.parameters?.docs?.source},description:{story:`ErrorRetryable — the fetch failed in a way that can heal, the proxy's
\`no_connection\` 403, so the widget shows its retryable copy with a Retry
action.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(POST_STATS_REQUEST_PATH, 'empty');
    return () => setReportMockState(POST_STATS_REQUEST_PATH, null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Empty — a scoped post with no recorded activity: every tile reads 0. The
widget's empty state covers only a missing post scope (see NoPostScope), so
this is what a data-free post actually looks like.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <PostDetailHighlightsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 3,
    widgetHeight: 1,
    withComparison: true,
    hasPostScope: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params.'
    },
    hasPostScope: {
      control: 'boolean',
      description: 'Include the \`post_id\` report param the post detail page seeds from its URL.'
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{W as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,q as NoPostScope,Q as WidgetDashboardWithWidget,K as WithAiTraffic,G as WithComparison,xt as __namedExportsOrder,bt as default};