import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as ee}from"./react-CkfAI8i4.js";import{t as a}from"./src-0D8xOub2.js";import{t as te}from"./stack-yGOB8b0K.js";import{d as o,n as s,r as ne,t as c,u as re}from"./register-report-mocks-utRv4bWQ.js";import{c as ie,d as ae,i as l,o as u,p as d,r as oe,s as se,u as f}from"./with-widget-canvas-BY9GXlxu.js";import{n as p,r as m}from"./with-story-router-B8bpodkT.js";import{lt as ce,st as h}from"./report-params-DdoMKHaS.js";import{n as g,t as _}from"./use-report-actions-CL7RYkMv.js";import{a as v,i as y,n as b,r as x}from"./comments-wotiA0DA.js";import{n as S,t as le}from"./describe-error-B-MjnTB8.js";import{n as ue,t as de}from"./widget-state-DY3QiK4z.js";import{n as fe,t as pe}from"./leaderboard-chart-CGWCUOLe.js";import{n as me,t as he}from"./leaderboard-skeleton-BaChyxE6.js";import{n as ge,t as _e}from"./leaderboard-post-label-BF8z_-yt.js";var C,w,T;function E(){return(E=e((()=>{C=`_root_19tfr_1`,w=`_content_19tfr_9`,T={root:C,content:w}})))()}function D(){let{rows:e,isLoading:n,isFetching:r,isError:i,error:a,refetch:o}=v({group:`posts`,max:10}),s=(0,ee.useMemo)(()=>e.map(e=>({id:e.id,label:(0,k.jsx)(_e,{id:e.postId,label:e.label,link:e.link,origin:{report:`comments`,section:`posts`}}),currentValue:e.value})),[e]);return g({csv:{exporter:b,status:{isLoading:n,isError:i},rowCount:e.length}}),(0,k.jsx)(te,{className:T.root,children:(0,k.jsx)(`div`,{className:T.content,children:(0,k.jsx)(de,{isLoading:n,isFetching:r,isError:i,isEmpty:e.length===0,error:le(a,{retryDescription:t(`We couldn't load commented posts. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:o}),empty:{description:t(`You don’t have comments recorded yet.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,k.jsx)(he,{rows:10}),children:(0,k.jsx)(pe,{data:s,withOverlayLabel:!0,showLegend:!1,dataFormat:A,columns:{label:t(`Posts`,`jetpack-premium-analytics-pkg`),metric:`comments`}})})})})}function O({attributes:e={}}){return(0,k.jsx)(re,{attributes:e,children:(0,k.jsx)(D,{})})}var k,A;function j(){return(j=e((()=>{y(),fe(),me(),ge(),o(),ue(),S(),x(),_(),i(),n(),a(),E(),k=r(),A={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{M=`jpa/most-commented-posts`,N=`jpa/comment`,P=`All-time most commented posts`,F=`The posts and pages that receive the most comments.`,I={content:`The posts and pages that received the most comments.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},L=`stats`,R=`framed`,z=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fcomments%3Fsection%3Dposts`}],B={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R,actions:z}})))()}function H(){return(0,U.jsx)(O,{attributes:{reportParams:h()}})}function ve(e){return(0,U.jsx)(f,{...e,widgetType:u(B),renderModule:W,renderComponent:O,attributes:{reportParams:h(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ce(),ae(),se(),p(),oe(),s(),j(),V(),U=r(),ne(),W=`storybook/most-commented-posts`,G={title:`Packages/Premium Analytics/Widgets/MostCommentedPosts`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "All-time most commented posts" widget. Ranks the posts and pages that receive the most comments, linking each row to the published post. One half of the Jetpack Stats Comments module; "All-time most commented authors" covers the other.`}}}},K={render:H,decorators:[l,m]},q={render:H,tags:[`!autodocs`],decorators:[l,m],beforeEach:c(`loading`)},J={render:H,tags:[`!autodocs`],decorators:[l,m],beforeEach:c(`error`)},Y={render:H,tags:[`!autodocs`],decorators:[l,m],beforeEach:c(`error-retryable`)},X={render:H,tags:[`!autodocs`],decorators:[l,m],beforeEach:c(`empty`)},Z={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(ve,{...e}),args:{...ie},argTypes:{...d},decorators:[m]},Q=[`Default`,`Loading`,`ErrorState`,`RetryableErrorState`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedPosts,
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedPosts,
  // Kept off the shared autodocs page: the mock override is keyed by path, so it
  // would otherwise force the sibling stories on that page into the same state.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('loading')
}`,...q.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedPosts,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('error')
}`,...J.parameters?.docs?.source},description:{story:"A permission-gated 403: `describeError` maps it to neutral copy with no Retry\naction, because the failure is deterministic.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedPosts,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('error-retryable')
}`,...Y.parameters?.docs?.source},description:{story:`The proxy's \`no_connection\` 403: a broken Jetpack connection can heal, so this
one keeps its Retry action (which re-runs the query — still mocked as failing
while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedPosts,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('empty')
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows its empty state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <MostCommentedPostsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  },
  decorators: [withStoryRouter]
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,J as ErrorState,q as Loading,Y as RetryableErrorState,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,G as default};