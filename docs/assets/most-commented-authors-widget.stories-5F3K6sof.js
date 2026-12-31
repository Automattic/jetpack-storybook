import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{d as o,n as s,r as c,t as l,u as ee}from"./register-report-mocks-n8QjDvuQ.js";import{c as te,d as u,i as d,o as ne,p as f,r as re,s as ie,u as p}from"./with-widget-canvas-CGTYtz0V.js";import{n as m,r as h}from"./with-story-router-DrAgq60O.js";import{lt as ae,st as g}from"./report-params-CK38_Zv7.js";import{n as _,t as v}from"./use-report-actions-D0LZ2EPC.js";import{a as y,i as b,r as x,t as S}from"./comments-Dc8HpQlB.js";import{n as C,t as w}from"./describe-error-ZQKJoaQ-.js";import{n as T,t as E}from"./leaderboard-uFQnvcO2.js";function D(){let{rows:e,isLoading:n,isFetching:r,isError:i,error:o,refetch:s}=y({group:`authors`,max:10}),c=(0,a.useMemo)(()=>e.map(e=>({id:e.id,label:e.label,value:e.value,media:{kind:`avatar`,url:e.avatarUrl,name:e.label},action:e.link?{kind:`link`,href:e.link}:{kind:`static`}})),[e]);return _({csv:{exporter:S,status:{isLoading:n,isError:i},rowCount:e.length}}),(0,k.jsx)(E,{rows:c,columns:{label:t(`Authors`,`jetpack-premium-analytics-pkg`),metric:`comments`},status:{isLoading:n,isFetching:r,isError:i,refetch:s},error:w(o,{retryDescription:t(`We couldn't load comment authors. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:s}),empty:{description:t(`You don’t have comments recorded yet.`,`jetpack-premium-analytics-pkg`)}})}function O({attributes:e={}}){return(0,k.jsx)(ee,{attributes:e,children:(0,k.jsx)(D,{})})}var k;function A(){return(A=e((()=>{b(),T(),o(),C(),x(),v(),i(),n(),k=r()})))()}var j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{j=`jpa/most-commented-authors`,M=`jpa/post-author`,N=`All-time most commented authors`,P=`The people who comment the most on your site.`,F={content:`The people who left the most comments on your site.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},I=`stats`,L=`framed`,R=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fcomments%3Fsection%3Dauthors`}],z={name:j,icon:M,title:N,description:P,help:F,category:I,presentation:L,actions:R}})))()}function V(){return(0,U.jsx)(O,{attributes:{reportParams:g()}})}function H(e){return(0,U.jsx)(p,{...e,widgetType:ne(z),renderModule:W,renderComponent:O,attributes:{reportParams:g(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ae(),u(),ie(),m(),re(),s(),A(),B(),U=r(),c(),W=`storybook/most-commented-authors`,G={title:`Packages/Premium Analytics/Widgets/MostCommentedAuthors`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`The "All-time most commented authors" widget. Ranks the people who comment most on the site by comment count, linking each guest commenter to the comment management screen filtered to them. One half of the Jetpack Stats Comments module; "All-time most commented posts" covers the other.`}}}},K={render:V,decorators:[d,h]},q={render:V,tags:[`!autodocs`],decorators:[d,h],beforeEach:l(`loading`)},J={render:V,tags:[`!autodocs`],decorators:[d,h],beforeEach:l(`error`)},Y={render:V,tags:[`!autodocs`],decorators:[d,h],beforeEach:l(`error-retryable`)},X={render:V,tags:[`!autodocs`],decorators:[d,h],beforeEach:l(`empty`)},Z={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(H,{...e}),args:{...te},argTypes:{...f},decorators:[h]},Q=[`Default`,`Loading`,`ErrorState`,`RetryableErrorState`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedAuthors,
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedAuthors,
  // Kept off the shared autodocs page: the mock override is keyed by path, so it
  // would otherwise force the sibling stories on that page into the same state.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('loading')
}`,...q.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedAuthors,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('error')
}`,...J.parameters?.docs?.source},description:{story:"A permission-gated 403: `describeError` maps it to neutral copy with no Retry\naction, because the failure is deterministic.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedAuthors,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('error-retryable')
}`,...Y.parameters?.docs?.source},description:{story:`The proxy's \`no_connection\` 403: a broken Jetpack connection can heal, so this
one keeps its Retry action (which re-runs the query — still mocked as failing
while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderMostCommentedAuthors,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: forceStatsCommentsState('empty')
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows its empty state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <MostCommentedAuthorsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  },
  decorators: [withStoryRouter]
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,J as ErrorState,q as Loading,Y as RetryableErrorState,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,G as default};