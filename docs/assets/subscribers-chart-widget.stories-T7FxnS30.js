import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{d as s,n as c,r as l,s as u,u as d}from"./register-report-mocks-n8QjDvuQ.js";import{a as ee,g as te,i as f,m as ne,r as re}from"./field-types-C0ILdz4p.js";import{c as ie,ct as ae,d as oe,i as p,lt as se,o as ce,p as le,r as ue,s as de,u as fe}from"./with-widget-canvas-CGTYtz0V.js";import{a as pe,i as m,n as me,r as he,s as ge,t as _e}from"./with-paid-subscribers-H3yyiAfs.js";import{S as ve,f as ye,l as be,s as xe}from"./types-C8iVp6yk.js";import{n as Se,t as Ce}from"./report-scope-BALMdllK.js";import{lt as we,st as h}from"./report-params-CK38_Zv7.js";import{n as Te,t as Ee}from"./use-report-actions-D0LZ2EPC.js";import{n as De,t as Oe}from"./metric-tabs-csv-Czoo_t5Q.js";import{n as ke,t as Ae}from"./headline-count-format-C3cqMzyU.js";import{n as je,t as Me}from"./widget-state-D6px43Jg.js";import{n as Ne,r as Pe}from"./context-CCSOLDMa.js";import{i as Fe,n as Ie,r as Le,t as Re}from"./metric-tabs-chart-skeleton-DjgLkjJ9.js";import{n as ze,r as Be,t as Ve}from"./with-site-time-zone-XLV6M8j9.js";var g;function _(){return(_=e((()=>{ve(),g={presetIds:[ye,be,xe],periods:[`day`,`week`,`month`]}})))()}var v;function y(){return(y=e((()=>{f(),_(),v=()=>re(g)})))()}var b,x,S;function C(){return(C=e((()=>{b=`_root_79bqb_1`,x=`_emptyState_79bqb_9`,S={root:b,emptyState:x}})))()}function He(e,t){return(e?.data??[]).flatMap(e=>{let n=se(e.date_start,t),r=se(e.date_end,t);return n?[{date:n,...r?{endDate:r}:{},subscribers:e.subscribers===null?null:Number(e.subscribers??e.value??0),paid:e.subscribers_paid===null?null:Number(e.subscribers_paid??0)}]:[]})}function Ue(e,t){let n=(0,o.useMemo)(()=>({...e,period:t}),[e,t]),r=ge(n),i=r.timezone,a=(0,o.useMemo)(()=>He(r.primary.data,i),[r.primary.data,i]);return{current:a,hasPaid:a.some(e=>(e.paid??0)>0),isLoading:r.isLoading,isFetching:r.isFetching,isError:a.length===0&&r.isError,csvIsError:r.primary.isError,csvIsPlaceholderData:r.primary.isPlaceholderData,timezone:i,refetch:r.refetch}}function w(){return(w=e((()=>{m(),ae(),a()})))()}var T,E;function D(){return(D=e((()=>{r(),f(),y(),_(),T=[{id:`subscribers`,label:t(`Subscribers`,`jetpack-premium-analytics-pkg`),countLabel:e=>n(`%s Subscriber`,`%s Subscribers`,e,`jetpack-premium-analytics-pkg`)},{id:`paid`,label:t(`Paid subscribers`,`jetpack-premium-analytics-pkg`),countLabel:e=>n(`%s Paid subscriber`,`%s Paid subscribers`,e,`jetpack-premium-analytics-pkg`)}],E={attributes:[ee({grain:g,offersComparison:!1})],example:{get attributes(){return{reportParams:v(),chartType:`line`}}}}})))()}function We(e,t){return e.length?t(e[e.length-1])??0:0}function Ge(e){return T.filter(({id:t})=>t!==`paid`||e.hasPaid).map(({id:t,label:n,countLabel:r})=>{let i=A[t];return{key:t,label:n,countLabel:r,value:We(e.current,i),current:e.current.map(e=>({date:e.date,endDate:e.endDate,value:i(e)}))}})}function Ke({chartType:e}){let{reportParams:n}=Pe(),r=ne(n,g.periods),i=Ue(n,r),a=!i.isLoading&&!i.isError&&i.current.every(e=>!e.subscribers),s=pe(void 0,{enabled:a}),c=s.data?.total_subscribers===0,l=(0,o.useMemo)(()=>Ge(i),[i]),u=(0,o.useMemo)(()=>De(a?[]:l,{zone:i.timezone,withTime:!1,dateLabel:t(`Date`,`jetpack-premium-analytics-pkg`)}),[a,l,i.timezone]);Te({csv:{...u,filenamePrefix:`subscriber-summary`,hasDateRange:!0,status:{isLoading:i.isLoading,isError:i.csvIsError,isPlaceholderData:i.csvIsPlaceholderData}}});let d=t(`Subscriber metric`,`jetpack-premium-analytics-pkg`);return(0,k.jsx)(`div`,{className:S.root,children:(0,k.jsx)(Me,{isLoading:i.isLoading||a&&s.isLoading,isFetching:i.isFetching,isError:i.current.length===0&&i.isError,isEmpty:a,error:{description:t(`We couldn't load subscriber data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:i.refetch}]},empty:c?{description:t(`You don’t have subscribers yet. Newsletter can help you turn readers into an audience.`,`jetpack-premium-analytics-pkg`),action:{label:t(`Learn more`,`jetpack-premium-analytics-pkg`),href:`https://jetpack.com/support/newsletter/`,openInNewTab:!0}}:void 0,renderLoading:(0,k.jsx)(Re,{}),children:(0,k.jsx)(Le,{metrics:l,dataFormat:Ae,chartType:e,tickResolution:r,groupLabel:d,baseline:`padded`})})})}function O({attributes:e={},setError:t}){let n=e.reportParams??v();return(0,k.jsx)(Ce,{offersComparison:!1,children:(0,k.jsx)(d,{attributes:{...e,reportParams:n},setError:t,options:{from:`/`},children:(0,k.jsx)(Ke,{chartType:e.chartType})})})}var k,A;function j(){return(j=e((()=>{Se(),te(),m(),ke(),Fe(),Ie(),s(),je(),Oe(),Ee(),Ne(),a(),r(),y(),_(),C(),w(),D(),k=i(),A={subscribers:e=>e.subscribers,paid:e=>e.paid}})))()}var M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{M=`jpa/subscribers-chart`,N=`jpa/people`,P=`Subscriber summary`,F=`Track subscriber growth over the selected period.`,I={content:`A summary of your subscriber growth over time.`},L=`subscribers`,R=`framed`,z=[{id:`reportParams`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],B={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R,attributes:z}})))()}function H({chartType:e}){return(0,W.jsx)(O,{attributes:{reportParams:h(!1),chartType:e}})}function U(e){return(0,W.jsx)(O,{attributes:{reportParams:h(!1,e)}})}function qe({chartType:e,...t}){return(0,W.jsx)(fe,{...t,widgetType:Ye,renderModule:Je,renderComponent:O,attributes:{reportParams:h(!1),chartType:e}})}var W,Je,Ye,G,K,Xe,q,J,Y,X,Z,Q,Ze;function $(){return($=e((()=>{we(),oe(),de(),ue(),Ve(),_e(),c(),j(),D(),V(),W=i(),l(),Je=`storybook/subscribers-chart`,Ye=ce(B,E),G={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},K={chartType:`line`},Xe={title:`Packages/Premium Analytics/Widgets/SubscribersChart`,component:O,tags:[`autodocs`],decorators:[Be],beforeEach:he,argTypes:{...ze,...me,...G},args:{hasPaidSubscribers:!1},parameters:{docs:{description:{component:"Subscriber growth over time. The widget hosts its own date range control in its header, saved onto the widget instance; the bucket size follows the selected window, and the control offers no comparison, matching the Ads chart. The \"Chart type\" control is the `chartType` attribute (`relevance: 'high'`), exposed by the widget host; which metric is plotted is the chart's own tab selection. The Paid subscribers tab renders only when the site has paid subscribers. Data comes from `useStatsSubscribersReport`; in Storybook it is served by `registerReportMocks`."}}}},q={render:H,args:{...K},decorators:[p]},J={render:H,args:{chartType:`bar`},decorators:[p]},Y={render:()=>U(`last-90-days`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(u(`stats/subscribers`,`loading`),()=>u(`stats/subscribers`,null))},X={render:()=>U(`last-7-days`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(u(`stats/subscribers`,`error`),()=>u(`stats/subscribers`,null))},Z={render:()=>U(`last-365-days`),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(u(`stats/subscribers`,`empty`),()=>u(`stats/subscribers`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(qe,{...e}),args:{...ie,widgetWidth:3,...K},argTypes:{...le,...me,...G}},Ze=[`Default`,`BarChart`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderSubscribersChart,
  args: {
    ...DEFAULT_CHART_ARGS
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`The widget on its own, on the range its header control defaults to. Turn on
"Has paid subscribers" to add the Paid subscribers metric beside Subscribers.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderSubscribersChart,
  args: {
    chartType: 'bar'
  },
  decorators: [withWidgetCanvas]
}`,...J.parameters?.docs?.source},description:{story:"The same widget drawn as bars — the `chartType` attribute set to `bar`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderSubscribersChartOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/subscribers', 'loading');
    return () => setReportMockState('stats/subscribers', null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderSubscribersChartOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/subscribers', 'error');
    return () => setReportMockState('stats/subscribers', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderSubscribersChartOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/subscribers', 'empty');
    return () => setReportMockState('stats/subscribers', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no points: the widget shows the generic empty state.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <SubscribersChartDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 3,
    ...DEFAULT_CHART_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...paidSubscribersArgTypes,
    ...CHART_TYPE_ARG_TYPES
  }
}`,...Q.parameters?.docs?.source},description:{story:`Renders the real registered widget through the shared dashboard harness,
including the date control the widget declares in its own header.

Full width, as the Subscribers default layout places it: narrower than that and
the host collapses the header controls behind the settings icon.`,...Q.parameters?.docs?.description}}}})))()}$();export{J as BarChart,q as Default,Z as Empty,X as Error,Y as Loading,Q as WidgetDashboardWithWidget,Ze as __namedExportsOrder,Xe as default};