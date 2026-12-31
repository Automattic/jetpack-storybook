import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{d as t,n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,h as o,m as s,n as c,r as l,s as u,u as d}from"./register-report-mocks-n8QjDvuQ.js";import{c as f,d as ee,i as p,o as m,p as h,r as te,s as ne,u as re}from"./with-widget-canvas-CGTYtz0V.js";import{a as ie,n as ae,r as oe}from"./format-date-DL75wXbI.js";import{n as g,t as _}from"./format-metric-value-CbEnjV-S.js";import{lt as v,st as y}from"./report-params-CK38_Zv7.js";import{n as b,t as x}from"./use-stats-insights-BgI-sEQY.js";import{n as S,t as se}from"./describe-error-ZQKJoaQ-.js";import{n as ce,t as le}from"./widget-state-D6px43Jg.js";import{n as ue,r as C,t as w}from"./highlight-group-CyNhBYff.js";var T,E;function D(){return(D=e((()=>{T=`_content_1c7kx_3`,E={content:T}})))()}function O(e){if(e!==void 0)return t(n(`%s of views`,`jetpack-premium-analytics-pkg`),_(e/100,`percentage`,{decimals:0,signDisplay:`never`}))}function de(){let{data:e,isLoading:t,isFetching:r,isError:i,error:a,refetch:o}=b(),{dayOfWeek:s,hourOfDay:c,percent:l,hourPercent:u}=e??{},d=s===void 0,f=i&&d;return(0,A.jsx)(`div`,{className:E.content,children:(0,A.jsx)(le,{isLoading:t,isFetching:r,isError:f,isEmpty:d,error:f?se(a,{retryDescription:n(`We couldn't load your most popular time. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:o}):null,empty:{description:n(`Your busiest day and hour will show here once visitors start arriving.`,`jetpack-premium-analytics-pkg`)},children:s!==void 0&&(0,A.jsxs)(ue,{children:[(0,A.jsx)(w,{label:n(`Best day`,`jetpack-premium-analytics-pkg`),value:oe(s),caption:O(l)}),c!==void 0&&(0,A.jsx)(w,{label:n(`Best hour`,`jetpack-premium-analytics-pkg`),value:ae(c),caption:O(u)})]})})})}function k({attributes:e={}}){return(0,A.jsx)(d,{attributes:e,children:(0,A.jsx)(de,{})})}var A;function j(){return(j=e((()=>{x(),ie(),g(),S(),C(),a(),ce(),r(),D(),A=i()})))()}var M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{M=`jpa/most-popular-time`,N=`jpa/scheduled`,P=`Most popular time`,F=`The day of week and hour of day when your site gets the most views.`,I={content:`The day of the week and the hour of the day when your site is viewed most, with each one's share of your views.`,links:[{label:`Learn more`,href:`https://wordpress.com/support/stats/learn-insights-about-your-website/`}]},L=`stats`,R=`framed`,z={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R}})))()}function V(e){return o.removeQueries({queryKey:[`stats`,`insights`]}),u(G,e),()=>{u(G,null),o.removeQueries({queryKey:[`stats`,`insights`]})}}function H(){return(0,U.jsx)(k,{attributes:{reportParams:y()}})}function fe(e){return(0,U.jsx)(re,{...e,widgetType:m(z),renderModule:W,renderComponent:k,attributes:{reportParams:y(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{v(),s(),c(),ee(),ne(),te(),j(),B(),U=i(),l(),W=`storybook/most-popular-time`,G=`stats/insights`,K={title:`Packages/Premium Analytics/Widgets/MostPopularTime`,component:k,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Most popular time" widget. Shows the day of week and hour of day that draw the most views, each with its share of the total. The insights endpoint reports over a fixed server-side window, so there is no date range or comparison period.`}}}},q={render:H,decorators:[p]},J={render:H,tags:[`!autodocs`],decorators:[p],beforeEach:()=>V(`loading`)},Y={render:H,tags:[`!autodocs`],decorators:[p],beforeEach:()=>V(`error`)},X={render:H,tags:[`!autodocs`],decorators:[p],beforeEach:()=>V(`empty`)},Z={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(fe,{...e}),args:{...f},argTypes:{...h}},Q=[`Default`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularTime,
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`Default state — the peak day and hour highlights.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularTime,
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceInsightsState('loading')
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularTime,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceInsightsState('error')
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderMostPopularTime,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => forceInsightsState('empty')
}`,...X.parameters?.docs?.source},description:{story:`Resolved without peak day/hour data: the widget shows its empty state, not
the error state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <MostPopularTimeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{q as Default,X as Empty,Y as Error,J as Loading,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,K as default};