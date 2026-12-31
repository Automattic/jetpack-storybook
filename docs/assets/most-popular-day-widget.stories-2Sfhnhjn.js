import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{d as t,n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{t as a}from"./src-TOsWjapC.js";import{t as ee}from"./stack-yGOB8b0K.js";import{d as o,h as s,m as c,n as l,r as u,s as d,u as f}from"./register-report-mocks-n8QjDvuQ.js";import{c as te,d as p,i as m,o as ne,p as re,r as ie,s as ae,u as oe}from"./with-widget-canvas-CGTYtz0V.js";import{n as se,t as ce}from"./site-datetime-MkaZ0Dce.js";import{a as h,t as g}from"./format-date-DL75wXbI.js";import{n as _,t as le}from"./format-metric-value-CbEnjV-S.js";import{n as ue,t as de}from"./abbreviated-value-BMbcjgf2.js";import{lt as fe,st as v}from"./report-params-CK38_Zv7.js";import{i as pe,n as me,r as he,t as ge}from"./use-stats-site-CEsh0y-P.js";import{n as _e,t as ve}from"./describe-error-ZQKJoaQ-.js";import{n as y}from"./summary-count-2BoX3-6r.js";import{n as ye,t as be}from"./headline-count-format-C3cqMzyU.js";import{n as xe,t as Se}from"./widget-state-D6px43Jg.js";import{n as Ce,r as we,t as b}from"./highlight-group-CyNhBYff.js";var x,S,C;function w(){return(w=e((()=>{x=`_root_cmi9g_3`,S=`_content_cmi9g_9`,C={root:x,content:S}})))()}function T(e){return se(e?.views_best_day)}function E(){let{data:e,isLoading:t,isFetching:r,isError:i,error:a,refetch:o}=me({stat_fields:he}),s=e?.stats,c=T(s),l=y(s,`views_best_day_total`),u=y(s,`views`),d=c===void 0||!l;return(0,O.jsx)(ee,{className:C.root,direction:`column`,children:(0,O.jsx)(`div`,{className:C.content,children:(0,O.jsx)(Se,{isLoading:t,isFetching:r,isError:i&&d,isEmpty:d,error:ve(a,{retryDescription:n(`We couldn't load your most popular day. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:()=>void o()}),empty:{description:n(`Your best day for traffic will show here once visitors start arriving.`,`jetpack-premium-analytics-pkg`)},children:c!==void 0&&l!==void 0&&(0,O.jsx)(k,{date:c,views:l,share:u?l/u:void 0})})})})}function D({attributes:e={}}){return(0,O.jsx)(f,{attributes:e,children:(0,O.jsx)(E,{})})}var O,k;function A(){return(A=e((()=>{pe(),ge(),ce(),h(),_(),ye(),ue(),_e(),we(),o(),xe(),r(),a(),w(),O=i(),k=({date:e,views:r,share:i})=>(0,O.jsxs)(Ce,{children:[(0,O.jsx)(b,{label:n(`Day`,`jetpack-premium-analytics-pkg`),value:g(e,`short`),caption:g(e,`year`)}),(0,O.jsx)(b,{label:n(`Views`,`jetpack-premium-analytics-pkg`),value:(0,O.jsx)(de,{value:r,dataFormat:be}),caption:i===void 0?void 0:t(n(`%s of views`,`jetpack-premium-analytics-pkg`),le(i,`percentage`,{decimals:2,signDisplay:`never`}))})]})})))()}var j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{j=`jpa/most-popular-day`,M=`jpa/calendar`,N=`Most popular day`,P=`The day your site received the most views.`,F={content:`The single day your site drew the most views since you started tracking, and how much of your all-time views it accounts for.`,links:[{label:`Learn more`,href:`https://wordpress.com/support/stats/learn-insights-about-your-website/`}]},I=`stats`,L=`framed`,R={name:j,icon:M,title:N,description:P,help:F,category:I,presentation:L}})))()}function B(e){return s.removeQueries({queryKey:[`stats`,`site`]}),d(W,e),()=>{d(W,null),s.removeQueries({queryKey:[`stats`,`site`]})}}function V(){return(0,H.jsx)(D,{attributes:{reportParams:v()}})}function Te(e){return(0,H.jsx)(oe,{...e,widgetType:ne(R),renderModule:U,renderComponent:D,attributes:{reportParams:v(!0)}})}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{fe(),c(),p(),ae(),ie(),l(),A(),z(),H=i(),u(),U=`storybook/most-popular-day`,W=`proxy/v1.1/stats`,G={title:`Packages/Premium Analytics/Widgets/MostPopularDay`,component:D,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Most popular day" widget ports the Jetpack Stats all-time highlight: the single day your site drew the most views, with that day's view count and its share of all views. The value comes from a site-wide summary that does not depend on the dashboard date range.`}}}},K={render:V,decorators:[m]},q={render:V,tags:[`!autodocs`],decorators:[m],beforeEach:()=>B(`loading`)},J={render:V,tags:[`!autodocs`],decorators:[m],beforeEach:()=>B(`error`)},Y={render:V,tags:[`!autodocs`],decorators:[m],beforeEach:()=>B(`error-retryable`)},X={render:V,tags:[`!autodocs`],decorators:[m],beforeEach:()=>B(`empty`)},Z={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(Te,{...e}),args:{...te},argTypes:{...re}},Q=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`Default state — the best day for views and its share of all views.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('loading')
}`,...q.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('error')
}`,...J.parameters?.docs?.source},description:{story:`The reader cannot see this site's stats — a permission-gated 403. The widget
states that neutrally and offers no Retry, which could not help.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('error-retryable')
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularDay,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceSiteSummaryState('empty')
}`,...X.parameters?.docs?.source},description:{story:"Resolved without a usable `views_best_day`: the widget shows its empty state.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <MostPopularDayDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,J as Error,Y as ErrorRetryable,q as Loading,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,G as default};