import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{Kn as ee}from"./build-module-vwO17YW3.js";import{dn as te,or as a,t as o,un as ne,zn as s}from"./src-DDEHhgu4.js";import{t as c}from"./src-C2gvhiyE.js";import{o as l,t as u}from"./src-CFLkDNMV.js";import{i as d,p as f,t as p}from"./src-DZw8xHjI.js";import{t as m}from"./abbreviated-value-CPX00UrL.js";import{Gt as h,Jt as re,R as ie,wt as ae}from"./charts-provider-CVss4EgU.js";import{t as oe}from"./widget-state-BGoKJb7V.js";import{i as se}from"./with-story-router-BGXCDA83.js";import{n as ce,r as le,s as g}from"./register-report-mocks-DxaP8zj9.js";import{n as _,t as v}from"./highlight-group-C_7hca-Y.js";import{a as y,c as b,i as x,l as ue,o as S,r as C,s as w,u as T}from"./with-widget-canvas-Bvh3CqtB.js";var E,D,O,de=e((()=>{E=`_root_cmi9g_3`,D=`_content_cmi9g_9`,O={root:E,content:D}}));function fe(e){return l(e?.views_best_day)}function pe(){let{data:e,isLoading:t,isFetching:r,isError:i,error:a,refetch:o}=ne({stat_fields:te}),s=e?.stats,c=fe(s),l=h(s,`views_best_day_total`),u=h(s,`views`),d=c===void 0||!l;return(0,A.jsx)(ee,{className:O.root,direction:`column`,children:(0,A.jsx)(`div`,{className:O.content,children:(0,A.jsx)(oe,{isLoading:t,isFetching:r,isError:i&&d,isEmpty:d,error:re(a,{retryDescription:n(`We couldn't load your most popular day. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:()=>void o()}),empty:{description:n(`Your best day for traffic will show here once visitors start arriving.`,`jetpack-premium-analytics-pkg`)},children:c!==void 0&&l!==void 0&&(0,A.jsx)(j,{date:c,views:l,share:u?l/u:void 0})})})})}function k({attributes:e={}}){return(0,A.jsx)(ie,{attributes:e,children:(0,A.jsx)(pe,{})})}var A,j,M=e((()=>{o(),u(),p(),se(),r(),c(),de(),A=i(),j=({date:e,views:r,share:i})=>(0,A.jsxs)(_,{children:[(0,A.jsx)(v,{label:n(`Day`,`jetpack-premium-analytics-pkg`),value:f(e,`short`),caption:f(e,`year`)}),(0,A.jsx)(v,{label:n(`Views`,`jetpack-premium-analytics-pkg`),value:(0,A.jsx)(m,{value:r,dataFormat:ae}),caption:i===void 0?void 0:t(n(`%s of views`,`jetpack-premium-analytics-pkg`),d(i,`percentage`,{decimals:2,signDisplay:`never`}))})]})})),N,P,F,I,L,R,z,B,me=e((()=>{N=`jpa/most-popular-day`,P=`jpa/calendar`,F=`Most popular day`,I=`The day your site received the most views.`,L={content:`The single day your site drew the most views since you started tracking, and how much of your all-time views it accounts for.`,links:[{label:`Learn more`,href:`https://wordpress.com/support/stats/learn-insights-about-your-website/`}]},R=`stats`,z=`framed`,B={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z}}));function V(e){return a.removeQueries({queryKey:[`stats`,`site`]}),g(G,e),()=>{g(G,null),a.removeQueries({queryKey:[`stats`,`site`]})}}function H(){return(0,U.jsx)(k,{attributes:{reportParams:s()}})}function he(e){return(0,U.jsx)(b,{...e,widgetType:y(B),renderModule:W,renderComponent:k,attributes:{reportParams:s(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{o(),ue(),S(),C(),ce(),M(),me(),U=i(),le(),W=`storybook/most-popular-day`,G=`proxy/v1.1/stats`,K={title:`Packages/Premium Analytics/Widgets/MostPopularDay`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Most popular day" widget ports the Jetpack Stats all-time highlight: the single day your site drew the most views, with that day's view count and its share of all views. The value comes from a site-wide summary that does not depend on the dashboard date range.`}}}},q={render:H,decorators:[x]},J={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`loading`)},Y={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`error`)},X={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`error-retryable`)},Z={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`empty`)},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(he,{...e}),args:{...w},argTypes:{...T}},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`Default state — the best day for views and its share of all views.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('loading')
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('error')
}`,...Y.parameters?.docs?.source},description:{story:`The reader cannot see this site's stats — a permission-gated 403. The widget
states that neutrally and offers no Retry, which could not help.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('error-retryable')
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('empty')
}`,...Z.parameters?.docs?.source},description:{story:"Resolved without a usable `views_best_day`: the widget shows its empty state.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <MostPopularDayDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{q as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,K as default};