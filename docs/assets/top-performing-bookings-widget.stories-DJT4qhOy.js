import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./build-module-BXs6jvWf.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{R as i}from"./charts-provider-wYOXbHcO.js";import{r as a}from"./with-story-router-BAXikbgD.js";import{a as o,c as s,d as c,i as l,l as u,o as d}from"./with-widget-canvas-BLFy-QNe.js";import{F as f,I as p,M as m,P as h,R as g,j as _,t as v,v as y}from"./reports-fbVlEtq-.js";import{n as b,t as x}from"./product-leaderboard-CmzEyvrM.js";function S({attributes:e={}}){return(0,C.jsx)(i,{attributes:e,children:(0,C.jsx)(x,{filter:y,errorText:t(`We couldn't load bookings data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})})}var C,w=e((()=>{_(),n(),b(),v(),C=r()})),T,E,D,O,k,A,j,M,N,P=e((()=>{T=`woocommerce-analytics/top-performing-bookings`,E=`jpa/chart-bar`,D=`Top performing bookings`,O=`Shows the top booking products by net revenue over the selected time period.`,k={content:`Your best-selling bookings by revenue over the selected time period.`},A=`bookings`,j=`framed`,M=`jetpack-woocommerce-stats-pkg`,N={name:T,icon:E,title:D,description:O,help:k,category:A,presentation:j,textdomain:M}}));function F({withComparison:e}){return(0,L.jsx)(S,{attributes:{reportParams:h({withComparison:e})}})}function I({withComparison:e,...t}){return(0,L.jsx)(u,{...t,widgetType:U,renderModule:V,renderComponent:S,attributes:{reportParams:h({withComparison:e})}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{m(),w(),P(),L=r(),{expect:R,waitFor:z,within:B}=__STORYBOOK_MODULE_TEST__,g(),V=`storybook/top-performing-bookings`,H=f.products,U=d(N),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/TopPerformingBookings`,component:S,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Top performing bookings" widget. Ranks the top bookable products of the period by net revenue, with thumbnails and links to each product, and an optional previous-period comparison.`}}}},K={render:F,args:{withComparison:!1},decorators:[l,a],play:async({canvasElement:e})=>{let t=o(e);await t.findByText(`Sourdough Baking Workshop`),await t.findByText(`Saturday Pottery Class`),await t.findByText(`Private Tasting Session`),R(t.queryByText(`Cast Iron Skillet`)).toBeNull(),await z(()=>R(t.getAllByRole(`listitem`).filter(e=>B(e).queryAllByRole(`link`).length===0)).toHaveLength(1))}},q={render:F,args:{withComparison:!0},decorators:[l,a]},J={render:F,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...p(H,`loading`)},Y={render:F,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...p(H,`empty`)},X={render:F,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...p(H,`error`)},Z={render:F,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...p(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(I,{...e}),args:{...s,withComparison:!0},argTypes:{...c,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await canvas.findByText('Sourdough Baking Workshop');
    await canvas.findByText('Saturday Pottery Class');
    await canvas.findByText('Private Tasting Session');
    expect(canvas.queryByText('Cast Iron Skillet')).toBeNull();
    await waitFor(() => expect(canvas.getAllByRole('listitem').filter(row => within(row).queryAllByRole('link').length === 0)).toHaveLength(1));
  }
}`,...K.parameters?.docs?.source},description:{story:`The details mock answers one product fewer than the report ranks, so one row has no
thumbnail and no link, as a product the store deleted does.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <TopPerformingBookingsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};