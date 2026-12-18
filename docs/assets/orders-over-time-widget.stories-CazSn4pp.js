import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as ee}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as i}from"./register-report-mocks-DdlGHo5n.js";import{a,c as o,i as s,o as c,p as l,u}from"./with-widget-canvas-BvTo_s7V.js";import{B as d,G as f,H as p,V as m,Y as h,o as g,t as te,y as ne,z as re}from"./reports-DWvFn44m.js";import{r as _}from"./context-CCSOLDMa.js";import{n as v,t as ie}from"./report-metric-chart-BUpP6AyF.js";function y({chartType:e}){let{reportParams:n}=_();return(0,x.jsx)(ie,{report:ne(n,g),chartType:e,field:`orders_no`,label:t(`Orders`,`jetpack-woocommerce-stats-pkg`),countLabel:S,dataFormat:{type:`number`},errorText:t(`We couldn't load orders. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function b({attributes:e={}}){return(0,x.jsx)(i,{attributes:e,children:(0,x.jsx)(y,{chartType:e.chartType})})}var x,S;function C(){return(C=e((()=>{re(),ee(),v(),te(),x=r(),S=e=>n(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`)})))()}var w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{w=`woocommerce-analytics/orders-over-time`,T=`jpa/chart-bar`,E=`Orders over time`,D=`See a breakdown of when orders are placed to identify peak selling periods.`,O={content:`See a breakdown of when orders are placed to identify peak selling periods.`},k=`orders`,A=`framed`,j=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],M=`jetpack-woocommerce-stats-pkg`,N={name:w,icon:T,title:E,description:D,help:O,category:k,presentation:A,attributes:j,textdomain:M}})))()}function F({withComparison:e,chartType:t}){return(0,L.jsx)(b,{attributes:{reportParams:h({withComparison:e}),chartType:t}})}function I({withComparison:e,chartType:t,...n}){return(0,L.jsx)(u,{...n,widgetType:V,renderModule:z,renderComponent:b,attributes:{reportParams:h({withComparison:e}),chartType:t}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{d(),C(),P(),L=r(),{expect:R}=__STORYBOOK_MODULE_TEST__,f(),z=`storybook/orders-over-time`,B=m.ordersByDate,V=c(N),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},U={title:`Packages/WooCommerce Stats/Widgets/OrdersOverTime`,component:b,tags:[`autodocs`],argTypes:H,parameters:{docs:{description:{component:`The "Orders over time" widget. Charts the number of orders placed per interval from the store orders report, to show peak selling periods, with an optional previous-period comparison.`}}}},W={render:F,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=a(e);await R(await t.findByText(`2,201`)).toBeVisible()}},G={render:F,args:{withComparison:!0,chartType:`line`},decorators:[s]},K={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(B,`loading`)},q={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(B,`empty`)},J={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(B,`error`)},Y={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(B,`error-retryable`)},X={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(I,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...l,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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