import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as ee}from"./react-CkfAI8i4.js";import{d as a,n as o,r as s,s as c,u as l}from"./register-report-mocks-n8QjDvuQ.js";import{n as u,t as te}from"./relative-since-CYVYtUXV.js";import{c as ne,d as re,h as ie,i as d,m as ae,o as oe,p as se,r as ce,s as f,u as p}from"./with-widget-canvas-CGTYtz0V.js";import{lt as le,st as ue,v as de}from"./report-params-CK38_Zv7.js";import{n as fe,r as pe}from"./use-stats-query-Byoced9S.js";import{n as me,t as he}from"./widget-state-D6px43Jg.js";import{n as m,r as h}from"./context-CCSOLDMa.js";import{i as g,n as _,r as v,t as y}from"./subscriber-list-skeleton-DpXQt5CJ.js";var b;function x(){return(x=e((()=>{ae(),b=e=>{let t={...e.number?{number:e.number}:{}};return ie({name:`post-likes`,version:`1.2`,endpoint:`posts/${e.postId}/likes`,params:t,sanitizer:`postLikes`,enabled:Number.isInteger(e.postId)&&e.postId>0})}})))()}function ge(e,t){return pe(b(e),t)}function S(){return(S=e((()=>{x(),fe()})))()}var C,w;function T(){return(T=e((()=>{C=`_root_6wdsv_2`,w={root:C}})))()}function _e(){let{reportParams:e}=h(),n=de(e.post_id),{data:r,isLoading:i,isFetching:a,isError:o,refetch:s}=ge({postId:n,number:O}),c=(0,ee.useMemo)(()=>(r?.likes??[]).map(e=>({id:e.ID,name:e.name||e.login,avatarUrl:e.avatar_URL,href:e.login?`https://wordpress.com/reader/users/${e.login}`:void 0,secondaryText:te(e.date_liked)})),[r]),l=r?.found??0,u=n<=0||!!r&&c.length===0;return(0,D.jsx)(`div`,{className:w.root,children:(0,D.jsx)(he,{isLoading:i,isFetching:a,isError:!r&&o,isEmpty:u,renderLoading:(0,D.jsx)(y,{rows:O}),error:{description:t(`We couldn't load these likes. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:s}]},empty:{description:t(n<=0?`Open a post or page report to see its likes here.`:`There are no likes yet.`,`jetpack-premium-analytics-pkg`)},children:(0,D.jsx)(v,{items:c,moreCount:Math.max(0,l-c.length)})})})}function E({attributes:e={}}){return(0,D.jsx)(l,{attributes:e,children:(0,D.jsx)(_e,{})})}var D,O;function k(){return(k=e((()=>{S(),u(),g(),_(),a(),me(),m(),i(),n(),T(),D=r(),O=10})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`jpa/post-likes`,j=`jpa/star-empty`,M=`Latest likes`,N=`The people who liked the post or page being viewed.`,P={content:`The people who liked the post or page being viewed.`},F=`stats`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z({hasPostScope:e}){return{reportParams:{...ue(!1),...e?{post_id:H}:{}}}}function B(e){return(0,V.jsx)(E,{attributes:z(e)})}function ve({hasPostScope:e,...t}){return(0,V.jsx)(p,{...t,widgetType:oe(L),renderModule:U,renderComponent:E,attributes:z({hasPostScope:e})})}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{le(),o(),re(),f(),ce(),k(),R(),V=r(),s(),H=779,U=`storybook/post-likes`,W=`posts/${H}/likes`,G={title:`Packages/Premium Analytics/Widgets/PostLikes`,component:E,tags:[`autodocs`],argTypes:{hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}},parameters:{docs:{description:{component:`The "Latest likes" widget: the scoped post's likers as an avatar roster with an "N more" footer — the post detail Traffic view's likes card. Each row carries the like's relative time. Without a post scope the widget renders a scopeless empty state.`}}}},K={render:B,args:{hasPostScope:!0},decorators:[d]},q={render:B,args:{hasPostScope:!1},decorators:[d]},J={render:B,args:{hasPostScope:!0},tags:[`!autodocs`],decorators:[d],beforeEach:()=>(c(W,`loading`),()=>c(W,null))},Y={render:B,args:{hasPostScope:!0},tags:[`!autodocs`],decorators:[d],beforeEach:()=>(c(W,`error`),()=>c(W,null))},X={render:B,args:{hasPostScope:!0},tags:[`!autodocs`],decorators:[d],beforeEach:()=>(c(W,`empty`),()=>c(W,null))},Z={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(ve,{...e}),args:{...ne,widgetWidth:1,widgetHeight:2,hasPostScope:!0},argTypes:{...se,hasPostScope:{control:`boolean`,description:"Include the `post_id` report param the post detail page seeds from its URL."}}},Q=[`Default`,`NoPostScope`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPostLikes,
  args: {
    hasPostScope: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`Default — the scoped post's likers with the "N more" footer.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPostLikes,
  args: {
    hasPostScope: false
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`NoPostScope — the widget without a \`post_id\` report param, as when added
outside a post detail page. Renders the scopeless empty state without
firing a request.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPostLikes,
  args: {
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(LIKES_REQUEST_PATH, 'loading');
    return () => setReportMockState(LIKES_REQUEST_PATH, null);
  }
}`,...J.parameters?.docs?.source},description:{story:`Loading — the first fetch is still in flight, so the widget shows its
skeleton roster. The mock is forced to never resolve for this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPostLikes,
  args: {
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(LIKES_REQUEST_PATH, 'error');
    return () => setReportMockState(LIKES_REQUEST_PATH, null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Error — the fetch failed with a 403: the widget shows its error copy and a
Retry action, which re-runs the query (still mocked as failing here).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPostLikes,
  args: {
    hasPostScope: true
  },
  // Off the shared autodocs page — path-keyed override; see setReportMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(LIKES_REQUEST_PATH, 'empty');
    return () => setReportMockState(LIKES_REQUEST_PATH, null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Empty — a scoped post that resolved with no likes: "There are no likes yet."
This is the scoped empty state, distinct from the scopeless copy in
NoPostScope.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <PostLikesDashboardStory {...args} />,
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
      description: 'Include the \`post_id\` report param the post detail page seeds from its URL.'
    }
  }
}`,...Z.parameters?.docs?.source},description:{story:`Mirrors the production placement (1 column × 2 rows). The fixture's ten
rows exceed that tile height, so this story also demonstrates the roster
scrolling inside the widget frame's content viewport.`,...Z.parameters?.docs?.description}}}})))()}$();export{K as Default,X as Empty,Y as Error,J as Loading,q as NoPostScope,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,G as default};