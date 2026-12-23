import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as i}from"./register-report-mocks-Bh31N8fC.js";import{a,c as o,i as s,o as c,p as l,u}from"./with-widget-canvas-BQjMREwU.js";import{G as d,K as f,W as p,X as m,Z as h,et as g,o as ee,q as _,t as v,y as te}from"./reports-qs4MBwJE.js";import{r as ne}from"./context-CCSOLDMa.js";import{n as y,t as b}from"./report-metric-chart-B8jB0I3Y.js";function x({chartType:e}){let{reportParams:n}=ne();return(0,C.jsx)(b,{report:te(n,ee),chartType:e,field:`avg_items`,label:t(`Average items per order`,`jetpack-woocommerce-stats-pkg`),dataFormat:{type:`average`},noDataLabel:t(`No orders in this period.`,`jetpack-woocommerce-stats-pkg`),errorText:t(`We couldn't load average items per order. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function S({attributes:e={}}){return(0,C.jsx)(i,{attributes:e,children:(0,C.jsx)(x,{chartType:e.chartType})})}var C;function w(){return(w=e((()=>{p(),n(),y(),v(),C=r()})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=`woocommerce-analytics/average-items-per-order`,E=`jpa/chart-bar`,D=`Average items per order`,O=`Show the average number of products per order over a set period of time.`,k={content:`Show the average number of products per order over a set period of time.`},A=`orders`,j=`framed`,M=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],N=`jetpack-woocommerce-stats-pkg`,P={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,attributes:M,textdomain:N}})))()}function I({withComparison:e,chartType:t}){return(0,L.jsx)(S,{attributes:{reportParams:g({withComparison:e}),chartType:t}})}function re({withComparison:e,chartType:t,...n}){return(0,L.jsx)(u,{...n,widgetType:V,renderModule:z,renderComponent:S,attributes:{reportParams:g({withComparison:e}),chartType:t}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{d(),w(),F(),L=r(),{expect:R}=__STORYBOOK_MODULE_TEST__,m(),z=`storybook/average-items-per-order`,B=f.ordersByDate,V=c(P),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},U={title:`Packages/WooCommerce Stats/Widgets/AverageItemsPerOrder`,component:S,tags:[`autodocs`,`mocked-site`],beforeEach:h,argTypes:H,parameters:{docs:{description:{component:`The "Average items per order" widget. Charts the average number of products per order for each interval from the store orders report, with an optional previous-period comparison.`}}}},W={render:I,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=a(e);await R(await t.findByText(`2.30`)).toBeVisible()}},G={render:I,args:{withComparison:!0,chartType:`line`},decorators:[s]},K={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],..._(B,`loading`)},q={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],..._(B,`empty`)},J={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],..._(B,`error`)},Y={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],..._(B,`error-retryable`)},X={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],..._(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(re,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...l,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'needs-connection')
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};