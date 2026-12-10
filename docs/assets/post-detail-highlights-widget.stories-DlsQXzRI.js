import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-DGkGpeFC.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{Rt as o,Sn as s,n as c,tc as l}from"./build-module-YjFvM1Br.js";import{d as u,n as d,r as f,s as p,u as m}from"./register-report-mocks-CKCoB65E.js";import{c as h,d as g,i as _,l as ee,o as te,r as ne,s as re,u as ie}from"./with-widget-canvas-GYfvcJZz.js";import{n as ae,t as oe}from"./metric-tile-grid-CV75gA3M.js";import{n as se,t as ce}from"./metric-tile-grid-skeleton-B87LQ0-4.js";import{Q as le,et as ue,l as de}from"./use-site-day-06k3MTkH.js";import{n as fe,t as pe}from"./use-stats-post-Dvk2DmYe.js";import{n as v,t as me}from"./to-day-BXbIWAtr.js";import{n as he,t as ge}from"./headline-count-format-C3cqMzyU.js";import{n as _e,t as ve}from"./widget-state-CfL6jLCV.js";import{n as ye,r as be}from"./context-CCSOLDMa.js";var y,b;function x(){return(x=e((()=>{y=`_root_owpvf_1`,b={root:y}})))()}function S(e,t,n){let r=0;for(let i of e)i.date>=t&&i.date<=n&&(r+=i.views);return r}function xe(e,t){let{data:n,isLoading:r,isFetching:i,isError:o,refetch:s}=fe({postId:e,fields:[`data`,`like_count`,`post`]});return{...(0,a.useMemo)(()=>{let e=n?.data??[],r=v(t.from),i=v(t.to),a=v(t.compare_from),o=v(t.compare_to),s=t.comp===`1`,c=r&&i?S(e,r,i):e.reduce((e,t)=>e+t.views,0),l;return s&&(l=a&&o?S(e,a,o):null),{views:c,viewsPrevious:l,comments:n?.post?.comment_count??0,likes:n?.like_count??0,hasComparison:s}},[n,t.comp,t.from,t.to,t.compare_from,t.compare_to]),isLoading:r,isFetching:i,isError:o,hasData:!!n,refetch:s}}function C(){return(C=e((()=>{pe(),me(),i()})))()}function w(){let{reportParams:e}=be(),n=de(e.post_id),{views:r,viewsPrevious:i,comments:c,likes:u,hasComparison:d,isLoading:f,isFetching:p,isError:m,hasData:h,refetch:g}=xe(n,e),_=(0,a.useMemo)(()=>[{key:`views`,label:t(`Views`,`jetpack-premium-analytics-pkg`),icon:s,value:r,previousValue:i,note:t(`Views in the selected date range.`,`jetpack-premium-analytics-pkg`)},{key:`likes`,label:t(`Likes`,`jetpack-premium-analytics-pkg`),icon:o,value:u,previousValue:d?null:void 0,note:D()},{key:`comments`,label:t(`Comments`,`jetpack-premium-analytics-pkg`),icon:l,value:c,previousValue:d?null:void 0,note:D()}],[r,i,c,u,d]);return(0,E.jsx)(`div`,{className:b.root,children:(0,E.jsx)(ve,{isLoading:f,isFetching:p,isError:!h&&m,isEmpty:n<=0,error:{description:t(`We couldn't load this post's highlights. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},empty:{description:t(`Open a post or page report to see its highlights here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,E.jsx)(ce,{tiles:_.length}),children:(0,E.jsx)(oe,{tiles:_,dataFormat:ge})})})}function T({attributes:e={}}){return(0,E.jsx)(m,{attributes:e,children:(0,E.jsx)(w,{})})}var E,D;function O(){return(O=e((()=>{he(),ae(),se(),u(),_e(),ye(),i(),n(),c(),x(),C(),E=r(),D=()=>t(`All-time total — this metric has no per-post history.`,`jetpack-premium-analytics-pkg`)})))()}var k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{k=`jpa/post-detail-highlights`,A=`jpa/chart-bar`,j=`Post highlights`,M=`Views, comments, and likes for the post or page being viewed.`,N={content:`Views, comments, and likes for the post or page being viewed.`},P=`stats`,F=`framed`,I={name:k,icon:A,title:j,description:M,help:N,category:P,presentation:F}})))()}function R({withComparison:e,hasPostScope:t}){return{reportParams:{...le(e),...t?{post_id:V}:{}}}}function z(e){return(0,B.jsx)(T,{attributes:R(e)})}function Se({withComparison:e,hasPostScope:t,...n}){return(0,B.jsx)(ee,{...n,widgetType:te(I),renderModule:H,renderComponent:T,attributes:R({withComparison:e,hasPostScope:t})})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ue(),d(),ie(),re(),ne(),O(),L(),B=r(),f(),V=779,H=`storybook/post-detail-highlights`,U=`stats/post/${V}`,W={title:`Packages/Premium Analytics/Widgets/PostDetailHighlights`,component:T,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}},parameters:{docs:{description:{component:`The "Post highlights" widget: the scoped post's views, comments, and likes as metric tiles — the post detail Traffic view's highlights card. Views is period-scoped and carries a delta when comparison is on; comments and likes are lifetime totals with no per-post history, so their tiles show a note instead of a delta. Without a post scope the widget renders a scopeless empty state.`}}}},G={render:z,args:{withComparison:!1,hasPostScope:!0},decorators:[_]},K={render:z,args:{withComparison:!0,hasPostScope:!0},decorators:[_]},q={render:z,args:{withComparison:!1,hasPostScope:!1},decorators:[_]},J={render:z,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(p(U,`loading`),()=>p(U,null))},Y={render:z,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(p(U,`error`),()=>p(U,null))},X={render:z,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(p(U,`empty`),()=>p(U,null))},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Se,{...e}),args:{...h,widgetWidth:3,widgetHeight:1,withComparison:!0,hasPostScope:!0},argTypes:{...g,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}}},Q=[`Default`,`WithComparison`,`NoPostScope`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: false,
    hasPostScope: true
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`Default — the scoped post's highlights for the primary period only; the
Views tile shows no delta.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPostDetailHighlights,
  args: {
    withComparison: true,
    hasPostScope: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`WithComparison — the previous-period comparison from the date range picker;
the Views tile carries a delta while comments and likes keep the comparison
layout without a fabricated delta.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`Error — the fetch failed with a 403 and there is nothing cached to keep on
screen, so the widget shows its error copy with a Retry action.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`Empty — a scoped post with no recorded activity: every tile reads 0. The
widget's empty state covers only a missing post scope (see NoPostScope), so
this is what a data-free post actually looks like.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,X as Empty,Y as Error,J as Loading,q as NoPostScope,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};