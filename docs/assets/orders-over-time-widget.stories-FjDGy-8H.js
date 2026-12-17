import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as ee}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as i}from"./register-report-mocks-DdlGHo5n.js";import{a,c as o,i as s,o as c,p as l,u}from"./with-widget-canvas-BvTo_s7V.js";import{B as d,L as f,R as p,U as m,_ as h,q as g,t as te,z as ne}from"./reports-BnMO_xsh.js";import{r as re}from"./context-CCSOLDMa.js";import{n as _,t as v}from"./report-metric-chart-Dpq4fCRI.js";function ie({chartType:e}){let{reportParams:n}=re();return(0,b.jsx)(v,{report:h(n,S),chartType:e,field:x,label:t(`Orders`,`jetpack-woocommerce-stats-pkg`),countLabel:C,dataFormat:{type:`number`},errorText:t(`We couldn't load orders. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function y({attributes:e={}}){return(0,b.jsx)(i,{attributes:e,children:(0,b.jsx)(ie,{chartType:e.chartType})})}var b,x,S,C;function w(){return(w=e((()=>{f(),ee(),_(),te(),b=r(),x=`orders_no`,S={provider:`auto`,reportFields:[x]},C=e=>n(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`)})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=`woocommerce-analytics/orders-over-time`,E=`jpa/chart-bar`,D=`Orders over time`,O=`See a breakdown of when orders are placed to identify peak selling periods.`,k={content:`See a breakdown of when orders are placed to identify peak selling periods.`},A=`orders`,j=`framed`,M=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],N=`jetpack-woocommerce-stats-pkg`,P={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,attributes:M,textdomain:N}})))()}function I({withComparison:e,chartType:t}){return(0,L.jsx)(y,{attributes:{reportParams:g({withComparison:e}),chartType:t}})}function ae({withComparison:e,chartType:t,...n}){return(0,L.jsx)(u,{...n,widgetType:V,renderModule:z,renderComponent:y,attributes:{reportParams:g({withComparison:e}),chartType:t}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),w(),F(),L=r(),{expect:R}=__STORYBOOK_MODULE_TEST__,m(),z=`storybook/orders-over-time`,B=ne.ordersByDate,V=c(P),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},U={title:`Packages/WooCommerce Stats/Widgets/OrdersOverTime`,component:y,tags:[`autodocs`],argTypes:H,parameters:{docs:{description:{component:`The "Orders over time" widget. Charts the number of orders placed per interval from the store orders report, to show peak selling periods, with an optional previous-period comparison.`}}}},W={render:I,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=a(e);await R(await t.findByText(`2,201`)).toBeVisible()}},G={render:I,args:{withComparison:!0,chartType:`line`},decorators:[s]},K={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...d(B,`loading`)},q={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...d(B,`empty`)},J={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...d(B,`error`)},Y={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...d(B,`error-retryable`)},X={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...d(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(ae,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...l,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('2,201')).toBeVisible();
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'needs-connection')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <OrdersOverTimeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true,
    chartType: 'line'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};