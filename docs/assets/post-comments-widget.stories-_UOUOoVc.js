import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as ee}from"./react-CkfAI8i4.js";import{d as a,n as o,r as s,s as c,u as l}from"./register-report-mocks-n8QjDvuQ.js";import{n as te,t as ne}from"./relative-since-CYVYtUXV.js";import{c as re,d as ie,h as ae,i as u,m as oe,o as se,p as ce,r as le,s as d,u as f}from"./with-widget-canvas-CGTYtz0V.js";import{lt as ue,st as de,v as fe}from"./report-params-CK38_Zv7.js";import{n as pe,r as me}from"./use-stats-query-Byoced9S.js";import{n as he,t as p}from"./widget-state-D6px43Jg.js";import{n as m,r as h}from"./context-CCSOLDMa.js";import{i as g,n as _,r as v,t as y}from"./subscriber-list-skeleton-DpXQt5CJ.js";var b;function x(){return(x=e((()=>{oe(),b=e=>{let t={...e.number?{number:e.number}:{},type:`comment`,status:`approved`,order:`DESC`};return ae({name:`post-comments`,version:`1.1`,endpoint:`posts/${e.postId}/replies`,params:t,sanitizer:`postComments`,enabled:Number.isInteger(e.postId)&&e.postId>0})}})))()}function ge(e,t){return me(b(e),t)}function S(){return(S=e((()=>{x(),pe()})))()}var C,w;function T(){return(T=e((()=>{C=`_root_6wdsv_2`,w={root:C}})))()}function _e(){let{reportParams:e}=h(),n=fe(e.post_id),{data:r,isLoading:i,isFetching:a,isError:o,refetch:s}=ge({postId:n,number:O}),c=(0,ee.useMemo)(()=>(r?.comments??[]).map(e=>({id:e.ID,name:e.name,avatarUrl:e.avatar_URL,href:e.URL,secondaryText:ne(e.date)})),[r]),l=n<=0||!!r&&c.length===0;return(0,D.jsx)(`div`,{className:w.root,children:(0,D.jsx)(p,{isLoading:i,isFetching:a,isError:!r&&o,isEmpty:l,renderLoading:(0,D.jsx)(y,{rows:O}),error:{description:t(`We couldn't load these comments. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:s}]},empty:{description:t(n<=0?`Open a post or page report to see its comments here.`:`This post has no comments yet.`,`jetpack-premium-analytics-pkg`)},children:(0,D.jsx)(v,{items:c,moreCount:r?.found===void 0?null:Math.max(0,r.found-c.length)})})})}function E({attributes:e={}}){return(0,D.jsx)(l,{attributes:e,children:(0,D.jsx)(_e,{})})}var D,O;function k(){return(k=e((()=>{S(),te(),g(),_(),a(),he(),m(),i(),n(),T(),D=r(),O=10})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`jpa/post-comments`,j=`jpa/comment`,M=`Latest comments`,N=`The latest comments on the post or page being viewed.`,P={content:`The latest comments on the post or page being viewed.`},F=`stats`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z({hasPostScope:e}){return{reportParams:{...de(!1),...e?{post_id:H}:{}}}}function B(e){return(0,V.jsx)(E,{attributes:z(e)})}function ve({hasPostScope:e,...t}){return(0,V.jsx)(f,{...t,widgetType:se(L),renderModule:U,renderComponent:E,attributes:z({hasPostScope:e})})}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ue(),o(),ie(),d(),le(),k(),R(),V=r(),s(),H=779,U=`storybook/post-comments`,W=`posts/${H}/replies`,G={title:`Packages/Premium Analytics/Widgets/PostComments`,component:E,tags:[`autodocs`],argTypes:{hasPostScope:{control:`boolean`,description:"Include the post detail page's `post_id` report parameter."}},parameters:{docs:{description:{component:`The "Latest comments" widget: recent commenters on the scoped post, with an avatar, relative time, comment link, and "N more" footer.`}}}},K={render:B,args:{hasPostScope:!0},decorators:[u]},q={render:B,args:{hasPostScope:!1},decorators:[u]},J={render:B,args:{hasPostScope:!0},tags:[`!autodocs`],decorators:[u],beforeEach:()=>(c(W,`loading`),()=>c(W,null))},Y={render:B,args:{hasPostScope:!0},tags:[`!autodocs`],decorators:[u],beforeEach:()=>(c(W,`error`),()=>c(W,null))},X={render:B,args:{hasPostScope:!0},tags:[`!autodocs`],decorators:[u],beforeEach:()=>(c(W,`empty`),()=>c(W,null))},Z={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(ve,{...e}),args:{...re,widgetWidth:1,widgetHeight:2,hasPostScope:!0},argTypes:{...ce,hasPostScope:{control:`boolean`,description:"Include the post detail page's `post_id` report parameter."}}},Q=[`Default`,`NoPostScope`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPostComments,
  args: {
    hasPostScope: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPostComments,
  args: {
    hasPostScope: false
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPostComments,
  args: {
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(COMMENTS_REQUEST_PATH, 'loading');
    return () => setReportMockState(COMMENTS_REQUEST_PATH, null);
  }
}`,...J.parameters?.docs?.source},description:{story:`Loading — the first fetch is still in flight, so the widget shows its
skeleton roster. The mock is forced to never resolve for this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPostComments,
  args: {
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(COMMENTS_REQUEST_PATH, 'error');
    return () => setReportMockState(COMMENTS_REQUEST_PATH, null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Error — the fetch failed with a 403: the widget shows its error copy and a
Retry action, which re-runs the query (still mocked as failing here).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPostComments,
  args: {
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(COMMENTS_REQUEST_PATH, 'empty');
    return () => setReportMockState(COMMENTS_REQUEST_PATH, null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Empty — a scoped post that resolved with no comments: "There are no comments
yet." This is the scoped empty state, distinct from the scopeless copy in
NoPostScope.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <PostCommentsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 1,
    widgetHeight: 2,
    hasPostScope: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    hasPostScope: {
      control: 'boolean',
      description: "Include the post detail page's \`post_id\` report parameter."
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Y as Error,J as Loading,q as NoPostScope,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,G as default};