import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{G as f,K as p,S as m,W as h,X as ee,Z as te,et as g,q as _,t as v,y}from"./reports-qs4MBwJE.js";import{r as b}from"./context-CCSOLDMa.js";import{n as ne,t as re}from"./report-metric-chart-B8jB0I3Y.js";function ie({chartType:e}){let{reportParams:n}=b();return(0,S.jsx)(re,{report:y({...n,filters:[m]}),chartType:e,field:`orders_no`,label:t(`Bookings`,`jetpack-woocommerce-stats-pkg`),countLabel:C,dataFormat:{type:`number`},errorText:t(`We couldn't load bookings. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function x({attributes:e={}}){return(0,S.jsx)(a,{attributes:e,children:(0,S.jsx)(ie,{chartType:e.chartType})})}var S,C;function w(){return(w=e((()=>{h(),r(),ne(),v(),S=i(),C=e=>n(`%s Booking`,`%s Bookings`,e,`jetpack-woocommerce-stats-pkg`)})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{T=`woocommerce-analytics/bookings-over-time`,E=`jpa/chart-bar`,D=`Bookings over time`,O=`See a breakdown of when bookings are placed to identify peak selling periods.`,k={content:`See a breakdown of when bookings are placed to identify peak selling periods.`},A=`bookings`,j=`framed`,M=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],N=`jetpack-woocommerce-stats-pkg`,P={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,attributes:M,textdomain:N}})))()}function I({withComparison:e,chartType:t}){return(0,R.jsx)(x,{attributes:{reportParams:g({withComparison:e}),chartType:t}})}function L({withComparison:e,chartType:t,...n}){return(0,R.jsx)(d,{...n,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:g({withComparison:e}),chartType:t}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),w(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,ee(),B=`storybook/bookings-over-time`,V=p.ordersByProductType,H=l(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},W={title:`Packages/WooCommerce Stats/Widgets/BookingsOverTime`,component:x,tags:[`autodocs`,`mocked-site`],beforeEach:te,argTypes:U,parameters:{docs:{description:{component:`The "Bookings over time" widget. Charts the number of bookings placed per interval from the store orders report filtered to bookings, to show peak selling periods, with an optional previous-period comparison.`}}}},G={render:I,args:{withComparison:!1,chartType:`line`},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`616`)).toBeVisible()}},K={render:I,args:{withComparison:!0,chartType:`line`},decorators:[c]},q={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],..._(V,`loading`)},J={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],..._(V,`empty`)},Y={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],..._(V,`error`)},X={render:I,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],..._(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0,chartType:`line`},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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