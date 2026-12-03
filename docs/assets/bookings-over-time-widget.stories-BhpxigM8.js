import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,r as n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{R as a,q as o}from"./charts-provider-DjC-AzsJ.js";import{a as s,c,d as l,i as u,l as d,o as ee}from"./with-widget-canvas-CMNpeMT_.js";import{E as f,O as p,S as m,T as h,d as g,m as _,t as te,w as v,x as y}from"./reports-B3jE89Wu.js";import{n as b,t as x}from"./report-metric-chart-DkgEI7Rd.js";function S({chartType:e}){let{reportParams:n}=o();return(0,w.jsx)(x,{report:g({...n,filters:[_]}),chartType:e,field:`orders_no`,label:t(`Bookings`,`jetpack-woocommerce-stats-pkg`),countLabel:T,dataFormat:{type:`number`},errorText:t(`We couldn't load bookings. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function C({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(S,{chartType:e.chartType})})}var w,T,ne=e((()=>{y(),r(),b(),te(),w=i(),T=e=>n(`%s Booking`,`%s Bookings`,e,`jetpack-woocommerce-stats-pkg`)})),E,D,O,k,A,j,M,N,P,F,I=e((()=>{E=`woocommerce-analytics/bookings-over-time`,D=`jpa/chart-bar`,O=`Bookings over time`,k=`See a breakdown of when bookings are placed to identify peak selling periods.`,A={content:`See a breakdown of when bookings are placed to identify peak selling periods.`},j=`bookings`,M=`framed`,N=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],P=`jetpack-woocommerce-stats-pkg`,F={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,attributes:N,textdomain:P}}));function L({withComparison:e,chartType:t}){return(0,z.jsx)(C,{attributes:{reportParams:v({withComparison:e}),chartType:t}})}function R({withComparison:e,chartType:t,...n}){return(0,z.jsx)(d,{...n,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:v({withComparison:e}),chartType:t}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{m(),ne(),I(),z=i(),{expect:B}=__STORYBOOK_MODULE_TEST__,p(),V=`storybook/bookings-over-time`,H=h.ordersByProductType,U=ee(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},G={title:`Packages/WooCommerce Stats/Widgets/BookingsOverTime`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Bookings over time" widget. Charts the number of bookings placed per interval from the store orders report filtered to bookings, to show peak selling periods, with an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1,chartType:`line`},decorators:[u],play:async({canvasElement:e})=>{let t=s(e);await B(await t.findByText(`616`)).toBeVisible()}},q={render:L,args:{withComparison:!0,chartType:`line`},decorators:[u]},J={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[u],...f(H,`loading`)},Y={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[u],...f(H,`empty`)},X={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[u],...f(H,`error`)},Z={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[u],...f(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...c,withComparison:!0,chartType:`line`},argTypes:{...l,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('616')).toBeVisible();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <BookingsOverTimeDashboardStory {...args} />,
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