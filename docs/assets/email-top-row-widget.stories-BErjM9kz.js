import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-DGkGpeFC.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{Sn as o,bn as s,ei as c,n as l,na as u,ni as d}from"./build-module-YjFvM1Br.js";import{t as f}from"./src-Dd44eSgx.js";import{t as p}from"./stack-yGOB8b0K.js";import{d as ee,n as te,r as ne,s as m,u as re}from"./register-report-mocks-CKCoB65E.js";import{c as ie,d as ae,i as h,l as oe,o as se,r as ce,s as le,u as ue}from"./with-widget-canvas-GYfvcJZz.js";import{n as de,t as fe}from"./metric-tile-grid-CV75gA3M.js";import{n as pe,t as me}from"./metric-tile-grid-skeleton-B87LQ0-4.js";import{Q as g,et as he,l as ge}from"./use-site-day-06k3MTkH.js";import{n as _e,r as ve,t as ye}from"./use-stats-email-breakdown-Dkx25-1G.js";import{a as be,o as xe}from"./format-email-rate-zI-DZWL3.js";import{n as Se,t as Ce}from"./headline-count-format-C3cqMzyU.js";import{n as we,t as Te}from"./widget-state-CfL6jLCV.js";import{n as Ee,r as De}from"./context-CCSOLDMa.js";var _,v,y;function b(){return(b=e((()=>{_=`_root_cqnu4_2`,v=`_content_cqnu4_14`,y={root:_,content:v}})))()}function x(e,t){let n=e[t];return typeof n==`number`&&Number.isFinite(n)?n:null}function Oe(e,t,n){return xe({total:x(e,n.total)??0,unique:x(e,n.unique)??0,sends:x(e,`total_sends`)??0})?x(e,t):null}function ke(e,t,n){return!((x(e,t)??0)>0||x(e,n)===0)}function Ae(e,t){if(e.kind===`rate`)return Oe(t,e.key,e.signals);let n=x(t,e.key);return e.zeroIsUnknown?n||null:n}function je(e){return!!e&&T.some(t=>{let n=e[t.key];return n!=null&&Number.isFinite(Number(n))})}function Me(e,t){return T.filter(n=>n.views.includes(t)&&!(n.kind===`count`&&n.uniqueOf&&ke(e,n.key,n.uniqueOf))).map(t=>({key:t.key,icon:t.icon,label:t.label(),value:Ae(t,e),dataFormat:t.kind===`rate`?w:Ce}))}function Ne(e){return T.filter(t=>t.views.includes(e)).length}function Pe({metric:e}){let{reportParams:t}=De(),n=ge(t.post_id),r=n>0,i=ve(n,`rate`,{enabled:r}),o=i.data?.summary,s=e===`clicks`||i.isSuccess&&!((x(o??{},`total_sends`)??0)>0),c=_e(n,`rate`,{enabled:r&&s}),l=c.data?.summary,u=s?[i,c]:[i],d=u.every(e=>e.data!==void 0),f=(0,a.useMemo)(()=>{if(!d)return;let t=e===`clicks`?{...o,...l}:{...l,...o};return je(t)?Me(t,e):void 0},[d,o,l,e]),p=(0,a.useCallback)(()=>{i.refetch(),s&&c.refetch()},[c,s,i]);return(0,C.jsx)(E,{metrics:f,tileCount:Ne(e),hasSelection:r,isLoading:u.some(e=>e.isLoading),isFetching:u.some(e=>e.isFetching),isError:u.some(e=>e.isError&&e.data===void 0),onRetry:p})}function S({attributes:e={}}){let t=e.metric===`clicks`?`clicks`:`opens`;return(0,C.jsx)(re,{attributes:e,children:(0,C.jsx)(Pe,{metric:t})})}var C,w,T,E;function D(){return(D=e((()=>{ye(),Se(),de(),pe(),ee(),we(),be(),Ee(),i(),n(),l(),f(),b(),C=r(),w={type:`percentage`,options:{decimals:1,signDisplay:`never`}},T=[{key:`total_sends`,icon:s,label:()=>t(`Emails sent`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`opens`],zeroIsUnknown:!0},{key:`unique_opens`,icon:d,label:()=>t(`Unique opens`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`opens`],uniqueOf:`total_opens`},{key:`total_opens`,icon:o,label:()=>t(`Total opens`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`opens`,`clicks`]},{key:`opens_rate`,icon:c,label:()=>t(`Open rate`,`jetpack-premium-analytics-pkg`),kind:`rate`,views:[`opens`],signals:{total:`total_opens`,unique:`unique_opens`}},{key:`total_clicks`,icon:u,label:()=>t(`Total clicks`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`clicks`]},{key:`clicks_rate`,icon:c,label:()=>t(`Click rate`,`jetpack-premium-analytics-pkg`),kind:`rate`,views:[`clicks`],signals:{total:`total_clicks`,unique:`unique_clicks`}}],E=({metrics:e,tileCount:n,hasSelection:r=!1,isLoading:i=!1,isFetching:a=!1,isError:o=!1,onRetry:s})=>(0,C.jsx)(p,{className:y.root,children:(0,C.jsx)(`div`,{className:y.content,children:(0,C.jsx)(Te,{isLoading:i,isFetching:a,isError:o,isEmpty:!e||e.length===0,error:{description:t(`We couldn't load this email's stats. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:s?[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:s}]:void 0},empty:{description:t(r?`No stats are available for this email yet.`:`Select an email to see its stats.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,C.jsx)(me,{tiles:n}),children:(0,C.jsx)(fe,{tiles:e??[]})})})})})))()}var O;function k(){return(k=e((()=>{O={attributes:[],example:{attributes:{metric:`opens`}}}})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`jpa/email-top-row`,j=`jpa/envelope`,M=`Email highlights`,N=`Headline open and click totals for a single email, split into Opens and Clicks views.`,P={content:`Headline stats for a single email. The Opens view shows total sends, unique opens, total opens, and open rate; the Clicks view shows total opens, total clicks, and click rate. Rates are measured against total sends, and show a dash when those went unrecorded. Figures are all-time and are not affected by the dashboard date range.`},F=`stats`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z({metric:e},t=H){return(0,B.jsx)(S,{attributes:{metric:e,reportParams:{...g(),post_id:t}}})}function Fe({metric:e,...t}){return(0,B.jsx)(oe,{...t,widgetType:se(L,O),renderModule:V,renderComponent:S,attributes:{metric:e,reportParams:{...g(!0),post_id:H}}})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{he(),ue(),te(),le(),ce(),D(),k(),R(),B=r(),ne(),V=`storybook/email-top-row`,H=2e3,U=e=>`emails/${e}/rate`,W={title:`Packages/Premium Analytics/Widgets/EmailTopRow`,component:S,tags:[`autodocs`],argTypes:{metric:{control:`inline-radio`,options:[`opens`,`clicks`]}},parameters:{docs:{description:{component:'The "Email top row" widget. Shows a single email\'s all-time headline totals as a row of metric tiles, switching between the Opens view (total sends, unique opens, total opens, open rate) and the Clicks view (total opens, total clicks, click rate) via the `metric` attribute. The email is selected by the host through `reportParams.post_id`. The Clicks view combines the per-post opens and clicks rate summaries, and the Opens view reads the clicks one only for a legacy send with no recorded sends; both endpoints are all-time and return no comparison rows, so the widget ignores the dashboard date range and never shows period-over-period deltas.'}}}},G={render:e=>z(e),args:{metric:`opens`},decorators:[h]},K={render:e=>z(e),args:{metric:`clicks`},decorators:[h]},q={render:e=>z(e,2001),tags:[`!autodocs`],args:{metric:`opens`},decorators:[h],beforeEach:()=>(m(U(2001),`loading`),()=>m(U(2001),null))},J={render:e=>z(e,2002),tags:[`!autodocs`],args:{metric:`opens`},decorators:[h],beforeEach:()=>(m(U(2002),`error`),()=>m(U(2002),null))},Y={render:e=>z(e,2003),tags:[`!autodocs`],args:{metric:`opens`},decorators:[h],beforeEach:()=>(m(U(2003),`empty`),()=>m(U(2003),null))},X={render:({metric:e})=>(0,B.jsx)(S,{attributes:{metric:e,reportParams:g()}}),args:{metric:`opens`},decorators:[h]},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Fe,{...e}),args:{...ie,metric:`opens`},argTypes:{...ae,metric:{control:`inline-radio`,options:[`opens`,`clicks`]}}},Q=[`Default`,`ClicksView`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => renderEmailTopRow(args),
  args: {
    metric: 'opens'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`Default populated state — the selected email's Opens totals.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => renderEmailTopRow(args),
  args: {
    metric: 'clicks'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`The Clicks view — total opens, total clicks, and click rate for the same email.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => renderEmailTopRow(args, 2001),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  args: {
    metric: 'opens'
  },
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(rateMockFragment(2001), 'loading');
    return () => setReportMockState(rateMockFragment(2001), null);
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => renderEmailTopRow(args, 2002),
  tags: ['!autodocs'],
  args: {
    metric: 'opens'
  },
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(rateMockFragment(2002), 'error');
    return () => setReportMockState(rateMockFragment(2002), null);
  }
}`,...J.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: args => renderEmailTopRow(args, 2003),
  tags: ['!autodocs'],
  args: {
    metric: 'opens'
  },
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(rateMockFragment(2003), 'empty');
    return () => setReportMockState(rateMockFragment(2003), null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`Resolved with no stats for the email: the widget shows its empty state.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: ({
    metric
  }: EmailTopRowStoryControls) => <EmailTopRowRender attributes={{
    metric,
    reportParams: getDefaultQueryParams()
  }} />,
  args: {
    metric: 'opens'
  },
  decorators: [withWidgetCanvas]
}`,...X.parameters?.docs?.source},description:{story:"No email selected (no `post_id`): the widget prompts to pick an email instead of\nfetching. This is how the widget renders on a report page before a row is chosen.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <EmailTopRowDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    metric: 'opens'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    metric: {
      control: 'inline-radio',
      options: ['opens', 'clicks']
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as ClicksView,G as Default,Y as Empty,J as Error,q as Loading,X as NoEmailSelected,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,W as default};