import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{Kn as ee}from"./build-module-B2OSzUga.js";import{Cn as a,Sn as te,er as o,t as s,xr as c}from"./src-BpypvCut.js";import{t as l}from"./src-CSdUKLxI.js";import{o as u,t as d}from"./src-CFLkDNMV.js";import{i as f,p,t as ne}from"./src-DZw8xHjI.js";import{t as re}from"./abbreviated-value-RHHglQof.js";import{B as ie,Et as m,Xt as ae,qt as h}from"./charts-provider-DIgchldu.js";import{t as g}from"./widget-state-DEgElCwn.js";import{i as oe}from"./with-story-router-DAKSYx7U.js";import{n as se,r as ce,s as _}from"./register-report-mocks-QIWJoSRf.js";import{n as le,t as v}from"./highlight-group-DrwBVuIv.js";import{c as y,d as b,i as x,l as S,o as C,r as w,s as ue,u as de}from"./with-widget-canvas-Dphyo2k7.js";var T,E,D,fe=e((()=>{T=`_root_cmi9g_3`,E=`_content_cmi9g_9`,D={root:T,content:E}}));function pe(e){return u(e?.views_best_day)}function O(){let{data:e,isLoading:t,isFetching:r,isError:i,error:o,refetch:s}=te({stat_fields:a}),c=e?.stats,l=pe(c),u=h(c,`views_best_day_total`),d=h(c,`views`),f=l===void 0||!u;return(0,A.jsx)(ee,{className:D.root,direction:`column`,children:(0,A.jsx)(`div`,{className:D.content,children:(0,A.jsx)(g,{isLoading:t,isFetching:r,isError:i&&f,isEmpty:f,error:ae(o,{retryDescription:n(`We couldn't load your most popular day. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:()=>void s()}),empty:{description:n(`Your best day for traffic will show here once visitors start arriving.`,`jetpack-premium-analytics-pkg`)},children:l!==void 0&&u!==void 0&&(0,A.jsx)(j,{date:l,views:u,share:d?u/d:void 0})})})})}function k({attributes:e={}}){return(0,A.jsx)(ie,{attributes:e,children:(0,A.jsx)(O,{})})}var A,j,M=e((()=>{s(),d(),ne(),oe(),r(),l(),fe(),A=i(),j=({date:e,views:r,share:i})=>(0,A.jsxs)(le,{children:[(0,A.jsx)(v,{label:n(`Day`,`jetpack-premium-analytics-pkg`),value:p(e,`short`),caption:p(e,`year`)}),(0,A.jsx)(v,{label:n(`Views`,`jetpack-premium-analytics-pkg`),value:(0,A.jsx)(re,{value:r,dataFormat:m}),caption:i===void 0?void 0:t(n(`%s of views`,`jetpack-premium-analytics-pkg`),f(i,`percentage`,{decimals:2,signDisplay:`never`}))})]})})),N,P,F,I,L,R,z,B,me=e((()=>{N=`jpa/most-popular-day`,P=`jpa/calendar`,F=`Most popular day`,I=`The day your site received the most views.`,L={content:`The single day your site drew the most views since you started tracking, and how much of your all-time views it accounts for.`,links:[{label:`Learn more`,href:`https://wordpress.com/support/stats/learn-insights-about-your-website/`}]},R=`stats`,z=`framed`,B={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z}}));function V(e){return c.removeQueries({queryKey:[`stats`,`site`]}),_(G,e),()=>{_(G,null),c.removeQueries({queryKey:[`stats`,`site`]})}}function H(){return(0,U.jsx)(k,{attributes:{reportParams:o()}})}function he(e){return(0,U.jsx)(S,{...e,widgetType:C(B),renderModule:W,renderComponent:k,attributes:{reportParams:o(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{s(),de(),ue(),w(),se(),M(),me(),U=i(),ce(),W=`storybook/most-popular-day`,G=`proxy/v1.1/stats`,K={title:`Packages/Premium Analytics/Widgets/MostPopularDay`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Most popular day" widget ports the Jetpack Stats all-time highlight: the single day your site drew the most views, with that day's view count and its share of all views. The value comes from a site-wide summary that does not depend on the dashboard date range.`}}}},q={render:H,decorators:[x]},J={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`loading`)},Y={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`error`)},X={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`error-retryable`)},Z={render:H,tags:[`!autodocs`],decorators:[x],beforeEach:()=>V(`empty`)},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(he,{...e}),args:{...y},argTypes:{...b}},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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