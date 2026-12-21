import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as ee}from"./register-report-mocks-CjbSMabF.js";import{a,c as o,i as s,o as c,p as l,u}from"./with-widget-canvas-BumXYMEK.js";import{B as d,G as f,H as p,K as m,S as h,V as te,Y as g,t as ne,y as _,z as v}from"./reports-lZqBIPPm.js";import{r as y}from"./context-CCSOLDMa.js";import{n as b,t as re}from"./report-metric-chart-3uibkrvn.js";function ie({chartType:e}){let{reportParams:n}=y();return(0,S.jsx)(re,{report:_({...n,filters:[h]}),chartType:e,field:`orders_no`,label:t(`Bookings`,`jetpack-woocommerce-stats-pkg`),countLabel:C,dataFormat:{type:`number`},errorText:t(`We couldn't load bookings. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function x({attributes:e={}}){return(0,S.jsx)(ee,{attributes:e,children:(0,S.jsx)(ie,{chartType:e.chartType})})}var S,C;function w(){return(w=e((()=>{v(),r(),b(),ne(),S=i(),C=e=>n(`%s Booking`,`%s Bookings`,e,`jetpack-woocommerce-stats-pkg`)})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=`woocommerce-analytics/bookings-over-time`,E=`jpa/chart-bar`,D=`Bookings over time`,O=`See a breakdown of when bookings are placed to identify peak selling periods.`,k={content:`See a breakdown of when bookings are placed to identify peak selling periods.`},A=`bookings`,j=`framed`,M=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],N=`jetpack-woocommerce-stats-pkg`,P={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,attributes:M,textdomain:N}})))()}function I({withComparison:e,chartType:t}){return(0,R.jsx)(x,{attributes:{reportParams:g({withComparison:e}),chartType:t}})}function L({withComparison:e,chartType:t,...n}){return(0,R.jsx)(u,{...n,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:g({withComparison:e}),chartType:t}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{d(),w(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,f(),B=`storybook/bookings-over-time`,V=te.ordersByProductType,H=c(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},W={title:`Packages/WooCommerce Stats/Widgets/BookingsOverTime`,component:x,tags:[`autodocs`,`mocked-site`],beforeEach:m,argTypes:U,parameters:{docs:{description:{component:`The "Bookings over time" widget. Charts the number of bookings placed per interval from the store orders report filtered to bookings, to show peak selling periods, with an optional previous-period comparison.`}}}},G={render:I,args:{withComparison:!1,chartType:`line`},decorators:[s],play:async({canvasElement:e})=>{let t=a(e);await z(await t.findByText(`616`)).toBeVisible()}},K={render:I,args:{withComparison:!0,chartType:`line`},decorators:[s]},q={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(V,`loading`)},J={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(V,`empty`)},Y={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(V,`error`)},X={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[s],...p(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...l,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderBookingsOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};