import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{a as t,n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{t as s}from"./src-0D8xOub2.js";import{Qr as c,Sn as l,bn as u,ea as d,ei as f,n as p}from"./build-module-DmK5qQio.js";import{t as ee}from"./stack-yGOB8b0K.js";import{d as te,n as ne,r as re,s as m,u as ie}from"./register-report-mocks-utRv4bWQ.js";import{c as ae,d as oe,i as h,o as se,p as ce,r as le,s as ue,u as de}from"./with-widget-canvas-BY9GXlxu.js";import{n as fe,t as pe}from"./metric-tile-grid-BsvUr_MQ.js";import{n as me,t as he}from"./metric-tile-grid-skeleton-Cmqw58Sj.js";import{lt as ge,st as g,v as _e}from"./report-params-DdoMKHaS.js";import{n as ve,r as ye,t as be}from"./use-stats-email-breakdown-CXtxlqp5.js";import{a as xe,o as Se}from"./format-email-rate-D3DebH7Q.js";import{n as Ce,t as we}from"./headline-count-format-C3cqMzyU.js";import{n as Te,t as Ee}from"./widget-state-DY3QiK4z.js";import{n as De,r as Oe}from"./context-CCSOLDMa.js";var _,v,y;function b(){return(b=e((()=>{_=`_root_cqnu4_2`,v=`_content_cqnu4_14`,y={root:_,content:v}})))()}function x(e,t){let n=e[t];return typeof n==`number`&&Number.isFinite(n)?n:null}function ke(e,t,n){return Se({total:x(e,n.total)??0,unique:x(e,n.unique)??0,sends:x(e,`total_sends`)??0})?x(e,t):null}function Ae(e,t,n){return!((x(e,t)??0)>0||x(e,n)===0)}function je(e,t){if(e.kind===`rate`)return ke(t,e.key,e.signals);let n=x(t,e.key);return e.zeroIsUnknown?n||null:n}function Me(e){return!!e&&(!!e.tracking_disabled||T.some(t=>{let n=e[t.key];return n!=null&&Number.isFinite(Number(n))}))}function Ne(e,r){let i=!!e.tracking_disabled,a={title:t(`Tracking off`,`Email tracking disabled status in stats`,`jetpack-premium-analytics-pkg`),description:n(`Open and click tracking was off when this email was sent.`,`jetpack-premium-analytics-pkg`)};return T.filter(t=>t.views.includes(r)&&!(!i&&t.kind===`count`&&t.uniqueOf&&Ae(e,t.key,t.uniqueOf))).map(t=>{let n=i&&t.key!==`total_sends`;return{key:t.key,icon:t.icon,label:t.label(),value:n?null:je(t,e),dataFormat:t.kind===`rate`?w:we,...n&&t.kind===`rate`?{message:a}:{}}})}function Pe(e){return T.filter(t=>t.views.includes(e)).length}function Fe({metric:e}){let{reportParams:t}=Oe(),n=_e(t.post_id),r=n>0,i=ye(n,`rate`,{enabled:r}),a=i.data?.summary,s=e===`clicks`||i.isSuccess&&!((x(a??{},`total_sends`)??0)>0),c=ve(n,`rate`,{enabled:r&&s}),l=c.data?.summary,u=s?[i,c]:[i],d=u.every(e=>e.data!==void 0),f=(0,o.useMemo)(()=>{if(!d)return;let t=e===`clicks`?{...a,...l}:{...l,...a};return Me(t)?Ne(t,e):void 0},[d,a,l,e]),p=(0,o.useCallback)(()=>{i.refetch(),s&&c.refetch()},[c,s,i]);return(0,C.jsx)(E,{metrics:f,tileCount:Pe(e),hasSelection:r,isLoading:u.some(e=>e.isLoading),isFetching:u.some(e=>e.isFetching),isError:u.some(e=>e.isError&&e.data===void 0),onRetry:p})}function S({attributes:e={}}){let t=e.metric===`clicks`?`clicks`:`opens`;return(0,C.jsx)(ie,{attributes:e,children:(0,C.jsx)(Fe,{metric:t})})}var C,w,T,E;function D(){return(D=e((()=>{be(),Ce(),fe(),me(),te(),Te(),xe(),De(),a(),r(),p(),s(),b(),C=i(),w={type:`percentage`,options:{decimals:1,signDisplay:`never`}},T=[{key:`total_sends`,icon:u,label:()=>n(`Emails sent`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`opens`],zeroIsUnknown:!0},{key:`unique_opens`,icon:f,label:()=>n(`Unique opens`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`opens`],uniqueOf:`total_opens`},{key:`total_opens`,icon:l,label:()=>n(`Total opens`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`opens`,`clicks`]},{key:`opens_rate`,icon:c,label:()=>n(`Open rate`,`jetpack-premium-analytics-pkg`),kind:`rate`,views:[`opens`],signals:{total:`total_opens`,unique:`unique_opens`}},{key:`total_clicks`,icon:d,label:()=>n(`Total clicks`,`jetpack-premium-analytics-pkg`),kind:`count`,views:[`clicks`]},{key:`clicks_rate`,icon:c,label:()=>n(`Click rate`,`jetpack-premium-analytics-pkg`),kind:`rate`,views:[`clicks`],signals:{total:`total_clicks`,unique:`unique_clicks`}}],E=({metrics:e,tileCount:t,hasSelection:r=!1,isLoading:i=!1,isFetching:a=!1,isError:o=!1,onRetry:s})=>(0,C.jsx)(ee,{className:y.root,children:(0,C.jsx)(`div`,{className:y.content,children:(0,C.jsx)(Ee,{isLoading:i,isFetching:a,isError:o,isEmpty:!e||e.length===0,error:{description:n(`We couldn't load this email's stats. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:s?[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:s}]:void 0},empty:{description:n(r?`No stats are available for this email yet.`:`Select an email to see its stats.`,`jetpack-premium-analytics-pkg`)},renderLoading:(0,C.jsx)(he,{tiles:t}),children:(0,C.jsx)(pe,{tiles:e??[]})})})})})))()}var O;function k(){return(k=e((()=>{O={attributes:[],example:{attributes:{metric:`opens`}}}})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`jpa/email-top-row`,j=`jpa/envelope`,M=`Email highlights`,N=`Headline open and click totals for a single email, split into Opens and Clicks views.`,P={content:`Headline stats for a single email. The Opens view shows total sends, unique opens, total opens, and open rate; the Clicks view shows total opens, total clicks, and click rate. Rates are measured against total sends, and show a dash when those went unrecorded. Figures are all-time and are not affected by the dashboard date range.`},F=`stats`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z({metric:e},t=H){return(0,B.jsx)(S,{attributes:{metric:e,reportParams:{...g(),post_id:t}}})}function Ie({metric:e,...t}){return(0,B.jsx)(de,{...t,widgetType:se(L,O),renderModule:V,renderComponent:S,attributes:{metric:e,reportParams:{...g(!0),post_id:H}}})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ge(),oe(),ne(),ue(),le(),D(),k(),R(),B=i(),re(),V=`storybook/email-top-row`,H=2e3,U=e=>`emails/${e}/rate`,W={title:`Packages/Premium Analytics/Widgets/EmailTopRow`,component:S,tags:[`autodocs`],argTypes:{metric:{control:`inline-radio`,options:[`opens`,`clicks`]}},parameters:{docs:{description:{component:'The "Email top row" widget. Shows a single email\'s all-time headline totals as a row of metric tiles, switching between the Opens view (total sends, unique opens, total opens, open rate) and the Clicks view (total opens, total clicks, click rate) via the `metric` attribute. The email is selected by the host through `reportParams.post_id`. The Clicks view combines the per-post opens and clicks rate summaries, and the Opens view reads the clicks one only for a legacy send with no recorded sends; both endpoints are all-time and return no comparison rows, so the widget ignores the dashboard date range and never shows period-over-period deltas.'}}}},G={render:e=>z(e),args:{metric:`opens`},decorators:[h]},K={render:e=>z(e),args:{metric:`clicks`},decorators:[h]},q={render:e=>z(e,2001),tags:[`!autodocs`],args:{metric:`opens`},decorators:[h],beforeEach:()=>(m(U(2001),`loading`),()=>m(U(2001),null))},J={render:e=>z(e,2002),tags:[`!autodocs`],args:{metric:`opens`},decorators:[h],beforeEach:()=>(m(U(2002),`error`),()=>m(U(2002),null))},Y={render:e=>z(e,2003),tags:[`!autodocs`],args:{metric:`opens`},decorators:[h],beforeEach:()=>(m(U(2003),`empty`),()=>m(U(2003),null))},X={render:({metric:e})=>(0,B.jsx)(S,{attributes:{metric:e,reportParams:g()}}),args:{metric:`opens`},decorators:[h]},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Ie,{...e}),args:{...ae,metric:`opens`},argTypes:{...ce,metric:{control:`inline-radio`,options:[`opens`,`clicks`]}}},Q=[`Default`,`ClicksView`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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