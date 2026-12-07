import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./build-module-BXs6jvWf.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{R as i,q as a}from"./charts-provider-CtjYU75v.js";import{a as o,c as s,d as c,i as l,l as u,o as d}from"./with-widget-canvas-Dlpyu1RH.js";import{A as f,I as p,M as m,N as h,P as g,h as _,k as v,t as y}from"./reports-Cguc5Jcx.js";import{n as b,t as x}from"./report-metric-chart-CF5ratv3.js";function S({chartType:e}){let{reportParams:n}=a();return(0,w.jsx)(x,{report:_(n),chartType:e,field:`avg_items`,label:t(`Average items per order`,`jetpack-woocommerce-stats-pkg`),dataFormat:{type:`average`},noDataLabel:t(`No orders in this period.`,`jetpack-woocommerce-stats-pkg`),errorText:t(`We couldn't load average items per order. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function C({attributes:e={}}){return(0,w.jsx)(i,{attributes:e,children:(0,w.jsx)(S,{chartType:e.chartType})})}var w,T=e((()=>{v(),n(),b(),y(),w=r()})),E,D,O,k,A,j,M,N,P,F,I=e((()=>{E=`woocommerce-analytics/average-items-per-order`,D=`jpa/chart-bar`,O=`Average items per order`,k=`Show the average number of products per order over a set period of time.`,A={content:`Show the average number of products per order over a set period of time.`},j=`orders`,M=`framed`,N=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],P=`jetpack-woocommerce-stats-pkg`,F={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,attributes:N,textdomain:P}}));function L({withComparison:e,chartType:t}){return(0,z.jsx)(C,{attributes:{reportParams:m({withComparison:e}),chartType:t}})}function R({withComparison:e,chartType:t,...n}){return(0,z.jsx)(u,{...n,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:m({withComparison:e}),chartType:t}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{f(),T(),I(),z=r(),{expect:B}=__STORYBOOK_MODULE_TEST__,p(),V=`storybook/average-items-per-order`,H=h.ordersByDate,U=d(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},G={title:`Packages/WooCommerce Stats/Widgets/AverageItemsPerOrder`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Average items per order" widget. Charts the average number of products per order for each interval from the store orders report, with an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1,chartType:`line`},decorators:[l],play:async({canvasElement:e})=>{let t=o(e);await B(await t.findByText(`2.30`)).toBeVisible()}},q={render:L,args:{withComparison:!0,chartType:`line`},decorators:[l]},J={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],...g(H,`loading`)},Y={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],...g(H,`empty`)},X={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],...g(H,`error`)},Z={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],...g(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...s,withComparison:!0,chartType:`line`},argTypes:{...c,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderAverageItemsPerOrderWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};