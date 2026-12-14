import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{$s as o,Rt as s,Sn as c,n as l}from"./build-module-DmK5qQio.js";import{d as u,n as d,r as f,s as p,u as m}from"./register-report-mocks-DdlGHo5n.js";import{c as h,d as g,i as _,o as ee,p as te,r as ne,s as re,u as ie}from"./with-widget-canvas-CSjuO8xR.js";import{n as ae,t as oe}from"./metric-tile-grid-B5AmKNyC.js";import{n as se,t as ce}from"./metric-tile-grid-skeleton-C35fYFTO.js";import{Q as le,et as ue,l as de}from"./use-site-day-BitAU8Lh.js";import{n as v,t as fe}from"./use-stats-post-CKDacHZr.js";import{n as y,t as pe}from"./to-day-BXbIWAtr.js";import{n as me,t as he}from"./headline-count-format-C3cqMzyU.js";import{n as ge,t as _e}from"./widget-state-BTRzc903.js";import{n as ve,r as ye}from"./context-CCSOLDMa.js";var b,x;function S(){return(S=e((()=>{b=`_root_owpvf_1`,x={root:b}})))()}function C(e,t,n){let r=0;for(let i of e)i.date>=t&&i.date<=n&&(r+=i.views);return r}function be(e,t){let{data:n,isLoading:r,isFetching:i,isError:o,refetch:s}=v({postId:e,fields:[`data`,`like_count`,`post`]});return{...(0,a.useMemo)(()=>{let e=n?.data??[],r=y(t.from),i=y(t.to),a=y(t.compare_from),o=y(t.compare_to),s=t.comp===`1`,c=r&&i?C(e,r,i):e.reduce((e,t)=>e+t.views,0),l;return s&&(l=a&&o?C(e,a,o):null),{views:c,viewsPrevious:l,comments:n?.post?.comment_count??0,likes:n?.like_count??0,hasComparison:s}},[n,t.comp,t.from,t.to,t.compare_from,t.compare_to]),isLoading:r,isFetching:i,isError:o,hasData:!!n,refetch:s}}function w(){return(w=e((()=>{fe(),pe(),i()})))()}function xe(){let{reportParams:e}=ye(),n=de(e.post_id),{views:r,viewsPrevious:i,comments:l,likes:u,hasComparison:d,isLoading:f,isFetching:p,isError:m,hasData:h,refetch:g}=be(n,e),_=(0,a.useMemo)(()=>[{key:`views`,label:t(`Views`,`jetpack-premium-analytics-pkg`),icon:c,value:r,previousValue:i,note:t(`Views in the selected date range.`,`jetpack-premium-analytics-pkg`)},{key:`likes`,label:t(`Likes`,`jetpack-premium-analytics-pkg`),icon:s,value:u,previousValue:d?null:void 0,note:D()},{key:`comments`,label:t(`Comments`,`jetpack-premium-analytics-pkg`),icon:o,value:l,previousValue:d?null:void 0,note:D()}],[r,i,l,u,d]);return(0,E.jsx)(`div`,{className:x.root,children:(0,E.jsx)(_e,{isLoading:f,isFetching:p,isError:!h&&m,isEmpty:n<=0,error:{description:t(`We couldn't load this post's highlights. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},empty:{description:t(`Open a post or page report to see its highlights here.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,E.jsx)(ce,{tiles:_.length}),children:(0,E.jsx)(oe,{tiles:_,dataFormat:he})})})}function T({attributes:e={}}){return(0,E.jsx)(m,{attributes:e,children:(0,E.jsx)(xe,{})})}var E,D;function O(){return(O=e((()=>{me(),ae(),se(),u(),ge(),ve(),i(),n(),l(),S(),w(),E=r(),D=()=>t(`All-time total — this metric has no per-post history.`,`jetpack-premium-analytics-pkg`)})))()}var k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{k=`jpa/post-detail-highlights`,A=`jpa/chart-bar`,j=`Post highlights`,M=`Views, comments, and likes for the post or page being viewed.`,N={content:`Views, comments, and likes for the post or page being viewed.`},P=`stats`,F=`framed`,I={name:k,icon:A,title:j,description:M,help:N,category:P,presentation:F}})))()}function R({withComparison:e,hasPostScope:t}){return{reportParams:{...le(e),...t?{post_id:V}:{}}}}function z(e){return(0,B.jsx)(T,{attributes:R(e)})}function Se({withComparison:e,hasPostScope:t,...n}){return(0,B.jsx)(ie,{...n,widgetType:ee(I),renderModule:H,renderComponent:T,attributes:R({withComparison:e,hasPostScope:t})})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ue(),d(),g(),re(),ne(),O(),L(),B=r(),f(),V=779,H=`storybook/post-detail-highlights`,U=`stats/post/${V}`,W={title:`Packages/Premium Analytics/Widgets/PostDetailHighlights`,component:T,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}},parameters:{docs:{description:{component:`The "Post highlights" widget: the scoped post's views, comments, and likes as metric tiles — the post detail Traffic view's highlights card. Views is period-scoped and carries a delta when comparison is on; comments and likes are lifetime totals with no per-post history, so their tiles show a note instead of a delta. Without a post scope the widget renders a scopeless empty state.`}}}},G={render:z,args:{withComparison:!1,hasPostScope:!0},decorators:[_]},K={render:z,args:{withComparison:!0,hasPostScope:!0},decorators:[_]},q={render:z,args:{withComparison:!1,hasPostScope:!1},decorators:[_]},J={render:z,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(p(U,`loading`),()=>p(U,null))},Y={render:z,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(p(U,`error`),()=>p(U,null))},X={render:z,args:{withComparison:!1,hasPostScope:!0},tags:[`!autodocs`],decorators:[_],beforeEach:()=>(p(U,`empty`),()=>p(U,null))},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Se,{...e}),args:{...h,widgetWidth:3,widgetHeight:1,withComparison:!0,hasPostScope:!0},argTypes:{...te,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}}},Q=[`Default`,`WithComparison`,`NoPostScope`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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