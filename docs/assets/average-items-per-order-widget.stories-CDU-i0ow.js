import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as i}from"./register-report-mocks-lQNpP5XF.js";import{a,c as o,i as s,o as c,p as l,u}from"./with-widget-canvas-Cq4J_blx.js";import{F as d,G as f,I as p,L as m,R as h,V as g,_ as ee,t as _}from"./reports-TAZrKGMQ.js";import{r as v}from"./context-CCSOLDMa.js";import{n as y,t as b}from"./report-metric-chart-BeZf17yV.js";function x({chartType:e}){let{reportParams:n}=v();return(0,C.jsx)(b,{report:ee(n),chartType:e,field:`avg_items`,label:t(`Average items per order`,`jetpack-woocommerce-stats-pkg`),dataFormat:{type:`average`},noDataLabel:t(`No orders in this period.`,`jetpack-woocommerce-stats-pkg`),errorText:t(`We couldn't load average items per order. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function S({attributes:e={}}){return(0,C.jsx)(i,{attributes:e,children:(0,C.jsx)(x,{chartType:e.chartType})})}var C;function w(){return(w=e((()=>{d(),n(),y(),_(),C=r()})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=`woocommerce-analytics/average-items-per-order`,E=`jpa/chart-bar`,D=`Average items per order`,O=`Show the average number of products per order over a set period of time.`,k={content:`Show the average number of products per order over a set period of time.`},A=`orders`,j=`framed`,M=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],N=`jetpack-woocommerce-stats-pkg`,P={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,attributes:M,textdomain:N}})))()}function I({withComparison:e,chartType:t}){return(0,R.jsx)(S,{attributes:{reportParams:f({withComparison:e}),chartType:t}})}function L({withComparison:e,chartType:t,...n}){return(0,R.jsx)(u,{...n,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:f({withComparison:e}),chartType:t}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),w(),F(),R=r(),{expect:z}=__STORYBOOK_MODULE_TEST__,g(),B=`storybook/average-items-per-order`,V=m.ordersByDate,H=c(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},W={title:`Packages/WooCommerce Stats/Widgets/AverageItemsPerOrder`,component:S,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Average items per order" widget. Charts the average number of products per order for each interval from the store orders report, with an optional previous-period comparison.`}}}},G={render:I,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=a(e);await z(await t.findByText(`2.30`)).toBeVisible()}},K={render:I,args:{withComparison:!0,chartType:`line`},decorators:[s]},q={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`loading`)},J={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`empty`)},Y={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`error`)},X={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...h(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...l,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('2.30')).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <AverageItemsPerOrderDashboardStory {...args} />,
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