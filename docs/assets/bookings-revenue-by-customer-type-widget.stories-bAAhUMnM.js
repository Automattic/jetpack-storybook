import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{u as n}from"./register-report-mocks-CKCoB65E.js";import{a as r,c as i,d as a,i as o,l as s,o as c}from"./with-widget-canvas-GYfvcJZz.js";import{B as l,F as u,I as d,R as f,U as p,b as m,t as h,z as g}from"./reports-CVkmSp3L.js";import{n as _,t as v}from"./revenue-by-customer-type-DJdNepQF.js";function y({attributes:e={}}){return(0,b.jsx)(n,{attributes:e,children:(0,b.jsx)(v,{filters:x})})}var b,x;function S(){return(S=e((()=>{u(),_(),h(),b=t(),x=[m]})))()}var C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{C=`woocommerce-analytics/bookings-revenue-by-customer-type`,w=`jpa/chart-bar`,T=`Bookings revenue by customer type`,E=`Revenue breakdown from new customers vs returning customers for bookings over the selected time period.`,D={content:`Revenue breakdown from new customers vs returning customers for bookings over the selected time period.`},O=`bookings`,k=`framed`,A=`jetpack-woocommerce-stats-pkg`,j={name:C,icon:w,title:T,description:E,help:D,category:O,presentation:k,textdomain:A}})))()}function N({withComparison:e}){return(0,F.jsx)(y,{attributes:{reportParams:f({withComparison:e})}})}function P({withComparison:e,...t}){return(0,F.jsx)(s,{...t,widgetType:z,renderModule:L,renderComponent:y,attributes:{reportParams:f({withComparison:e})}})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{d(),S(),M(),F=t(),{expect:I}=__STORYBOOK_MODULE_TEST__,p(),L=`storybook/bookings-revenue-by-customer-type`,R=g.customersNewReturning,z=c(j),B={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},V={title:`Packages/WooCommerce Stats/Widgets/BookingsRevenueByCustomerType`,component:y,tags:[`autodocs`],argTypes:B,parameters:{docs:{description:{component:`The "Bookings revenue by customer type" widget. Splits the net sales of bookings between returning and new customers, as one column each, with an optional previous-period column beside it. It reads the same report as "Revenue by customer type", filtered to the booking product types.`}}}},H={render:N,args:{withComparison:!1},decorators:[o],play:async({canvasElement:e})=>{let t=r(e);await I(await t.findByText(`Returning`)).toBeVisible(),await I(await t.findByText(`New`)).toBeVisible(),await I(await t.findByText(`5K`)).toBeVisible()}},U={render:N,args:{withComparison:!0},decorators:[o]},W={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(R,`loading`)},G={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(R,`empty`)},K={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(R,`error`)},q={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(R,`error-retryable`)},J={tags:[`widget-dashboard`],render:e=>(0,F.jsx)(P,{...e}),args:{...i,withComparison:!0},argTypes:{...a,...B}},Y=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderBookingsRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Returning')).toBeVisible();
    await expect(await canvas.findByText('New')).toBeVisible();
    // Only the bookings scale has this tick: the unfiltered report's axis steps by 10K.
    await expect(await canvas.findByText('5K')).toBeVisible();
  }
}`,...H.parameters?.docs?.source},description:{story:`The column labels are drawn only once the report has revenue: the skeleton and the empty state carry none.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderBookingsRevenueByCustomerTypeWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderBookingsRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'loading')
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderBookingsRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'empty')
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderBookingsRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderBookingsRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error-retryable')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <BookingsRevenueByCustomerTypeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...J.parameters?.docs?.source}}}})))()}X();export{H as Default,G as Empty,q as ErrorRetryable,K as ErrorState,W as Loading,J as WidgetDashboardWithWidget,U as WithComparison,Y as __namedExportsOrder,V as default};