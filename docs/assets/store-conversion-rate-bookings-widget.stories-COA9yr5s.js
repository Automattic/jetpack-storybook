import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{u as n}from"./register-report-mocks-Bh31N8fC.js";import{a as r,c as i,i as a,o,p as s,u as c}from"./with-widget-canvas-BQjMREwU.js";import{G as l,K as u,S as d,W as f,X as p,Z as m,et as h,q as g,t as _}from"./reports-DoGV5bix.js";import{n as v,t as y}from"./conversion-funnel-BQ6MCBz4.js";function b({attributes:e={}}){return(0,x.jsx)(n,{attributes:e,children:(0,x.jsx)(y,{filters:S})})}var x,S;function C(){return(C=e((()=>{f(),v(),_(),x=t(),S=[d]})))()}var w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{w=`woocommerce-analytics/store-conversion-rate-bookings`,T=`jpa/chart-bar`,E=`Store conversion rate - Bookings`,D=`Store conversion rate for booking products over the selected time period.`,O={content:`Track your booking conversion funnel from sessions to completed bookings over the selected time period.`},k=`bookings`,A=`framed`,j=`jetpack-woocommerce-stats-pkg`,M={name:w,icon:T,title:E,description:D,help:O,category:k,presentation:A,textdomain:j}})))()}function P({withComparison:e}){return(0,I.jsx)(b,{attributes:{reportParams:h({withComparison:e})}})}function F({withComparison:e,...t}){return(0,I.jsx)(c,{...t,widgetType:B,renderModule:R,renderComponent:b,attributes:{reportParams:h({withComparison:e})}})}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{l(),C(),N(),I=t(),{expect:L}=__STORYBOOK_MODULE_TEST__,p(),R=`storybook/store-conversion-rate-bookings`,z=u.sessionsByConversionRate,B=o(M),V={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},H={title:`Packages/WooCommerce Stats/Widgets/StoreConversionRateBookings`,component:b,tags:[`autodocs`,`mocked-site`],beforeEach:m,argTypes:V,parameters:{docs:{description:{component:`The "Store conversion rate - Bookings" widget. Draws the funnel of booking products from sessions through cart and checkout to purchase, each step as a share of sessions, with an optional previous-period delta on the rate. It reads the same report as the store funnel, with the bookings filter on the request.`}}}},U={render:P,args:{withComparison:!1},decorators:[a],play:async({canvasElement:e})=>{let t=r(e);await L(await t.findByText(`Sessions`)).toBeVisible(),await L(await t.findByText(`Purchase`)).toBeVisible(),await L(await t.findByText(`9.87%`)).toBeVisible()}},W={render:P,args:{withComparison:!0},decorators:[a]},G={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(z,`loading`)},K={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(z,`empty`)},q={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(z,`error`)},J={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(z,`error-retryable`)},Y={tags:[`widget-dashboard`],render:e=>(0,I.jsx)(F,{...e}),args:{...i,withComparison:!0},argTypes:{...s,...V}},X=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderStoreConversionRateBookingsWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Sessions')).toBeVisible();
    await expect(await canvas.findByText('Purchase')).toBeVisible();
    // The bookings cart rate: the unfiltered report reads 12.87% here.
    await expect(await canvas.findByText('9.87%')).toBeVisible();
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderStoreConversionRateBookingsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderStoreConversionRateBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CONVERSION_REPORT_PATH, 'loading')
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderStoreConversionRateBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CONVERSION_REPORT_PATH, 'empty')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderStoreConversionRateBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CONVERSION_REPORT_PATH, 'error')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderStoreConversionRateBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CONVERSION_REPORT_PATH, 'error-retryable')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <StoreConversionRateBookingsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Y.parameters?.docs?.source}}}})))()}Z();export{U as Default,K as Empty,J as ErrorRetryable,q as ErrorState,G as Loading,Y as WidgetDashboardWithWidget,W as WithComparison,X as __namedExportsOrder,H as default};