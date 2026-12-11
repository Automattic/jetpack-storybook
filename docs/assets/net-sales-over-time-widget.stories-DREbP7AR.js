import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as i}from"./register-report-mocks-lQNpP5XF.js";import{a,c as o,i as s,o as c,p as l,u}from"./with-widget-canvas-Cq4J_blx.js";import{F as d,G as f,I as p,L as m,R as h,V as g,_,t as v}from"./reports-TAZrKGMQ.js";import{r as y}from"./context-CCSOLDMa.js";import{n as b,t as x}from"./report-metric-chart-BeZf17yV.js";function S({chartType:e}){let{reportParams:n}=y();return(0,w.jsx)(x,{report:_(n),chartType:e,field:`orders_value_net`,label:t(`Net sales`,`jetpack-woocommerce-stats-pkg`),dataFormat:{type:`currency`},errorText:t(`We couldn't load net sales. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function C({attributes:e={}}){return(0,w.jsx)(i,{attributes:e,children:(0,w.jsx)(S,{chartType:e.chartType})})}var w;function T(){return(T=e((()=>{d(),n(),b(),v(),w=r()})))()}var E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{E=`woocommerce-analytics/net-sales-over-time`,D=`jpa/chart-bar`,O=`Net sales over time`,k=`Monitor your total revenue after discounts, returns, or adjustments over a set period of time.`,A={content:`Monitor your total revenue — after any discounts, returns, or adjustments — over a set period of time.`},j=`orders`,M=`framed`,N=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],P=`jetpack-woocommerce-stats-pkg`,F={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,attributes:N,textdomain:P}})))()}function L({withComparison:e,chartType:t}){return(0,R.jsx)(C,{attributes:{reportParams:f({withComparison:e}),chartType:t}})}function ee({withComparison:e,chartType:t,...n}){return(0,R.jsx)(u,{...n,widgetType:H,renderModule:B,renderComponent:C,attributes:{reportParams:f({withComparison:e}),chartType:t}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),T(),I(),R=r(),{expect:z}=__STORYBOOK_MODULE_TEST__,g(),B=`storybook/net-sales-over-time`,V=m.ordersByDate,H=c(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},W={title:`Packages/WooCommerce Stats/Widgets/NetSalesOverTime`,component:C,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Net sales over time" widget. Charts total revenue after discounts, returns and adjustments per interval from the store orders report, with an optional previous-period comparison.`}}}},G={render:L,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=a(e);await z(await t.findByText(`$76,657.87`)).toBeVisible()}},K={render:L,args:{withComparison:!0,chartType:`line`},decorators:[s]},q={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`loading`)},J={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`empty`)},Y={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`error`)},X={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(ee,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...l,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderNetSalesOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('$76,657.87')).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderNetSalesOverTimeWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderNetSalesOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderNetSalesOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderNetSalesOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderNetSalesOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <NetSalesOverTimeDashboardStory {...args} />,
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