import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as ee}from"./build-module-DGkGpeFC.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as te}from"./register-report-mocks-CKCoB65E.js";import{a as i,c as a,d as o,i as s,l as c,o as ne}from"./with-widget-canvas-GYfvcJZz.js";import{r as l}from"./context-CCSOLDMa.js";import{B as u,F as d,I as f,R as p,U as m,s as h,t as g,z as _}from"./reports-CVkmSp3L.js";import{n as v,t as y}from"./report-metric-chart-BW-tyZL1.js";function b({chartType:e}){let{reportParams:n}=l();return(0,S.jsx)(y,{report:h(n),chartType:e,field:`visitors`,label:t(`Store visitors`,`jetpack-woocommerce-stats-pkg`),countLabel:C,dataFormat:{type:`number`,options:{useMultipliers:!0,decimals:0}},errorText:t(`We couldn't load store visitors. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function x({attributes:e={}}){return(0,S.jsx)(te,{attributes:e,children:(0,S.jsx)(b,{chartType:e.chartType})})}var S,C;function w(){return(w=e((()=>{d(),ee(),v(),g(),S=r(),C=e=>n(`%s Store visitor`,`%s Store visitors`,e,`jetpack-woocommerce-stats-pkg`)})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=`woocommerce-analytics/visitors-over-time`,E=`jpa/seen`,D=`Store visitors over time`,O=`Track how many people visit your store over time.`,k={content:`Store visitors recorded through WooCommerce sessions. Jetpack Stats measures visitors separately, so totals may differ.`},A=`visitors`,j=`framed`,M=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],N=`jetpack-woocommerce-stats-pkg`,P={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,attributes:M,textdomain:N}})))()}function I({withComparison:e,chartType:t}){return(0,R.jsx)(x,{attributes:{reportParams:p({withComparison:e}),chartType:t}})}function L({withComparison:e,chartType:t,...n}){return(0,R.jsx)(c,{...n,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:p({withComparison:e}),chartType:t}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),w(),F(),R=r(),{expect:z}=__STORYBOOK_MODULE_TEST__,m(),B=`storybook/visitors-over-time`,V=_.sessionsByDate,H=ne(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},W={title:`Packages/WooCommerce Stats/Widgets/VisitorsOverTime`,component:x,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Store visitors over time" widget. Track how many people visit your store over time, with an optional previous-period comparison.`}}}},G={render:I,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=i(e);await z(await t.findByText(`58.6K`)).toBeVisible()}},K={render:I,args:{withComparison:!0,chartType:`line`},decorators:[s]},q={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...u(V,`loading`)},J={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...u(V,`empty`)},Y={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...u(V,`error`)},X={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...u(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...a,withComparison:!0,chartType:`line`},argTypes:{...o,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('58.6K')).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsOverTimeWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(VISITORS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(VISITORS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(VISITORS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(VISITORS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <VisitorsOverTimeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true,
    chartType: 'line'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};