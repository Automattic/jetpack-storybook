import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{u as i}from"./register-report-mocks-Bh31N8fC.js";import{a,c as o,i as s,o as ee,p as c,u as l}from"./with-widget-canvas-BQjMREwU.js";import{r as u}from"./with-story-router-WqRf0S0m.js";import{G as te,K as d,S as f,W as p,X as m,Z as h,et as g,q as _,t as v}from"./reports-R1XFhLto.js";import{n as y,t as b}from"./product-leaderboard-tV7f_mZ7.js";function x({attributes:e={}}){return(0,S.jsx)(i,{attributes:e,children:(0,S.jsx)(b,{filter:f,errorText:t(`We couldn't load bookings data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})})}var S;function C(){return(C=e((()=>{p(),n(),y(),v(),S=r()})))()}var w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{w=`woocommerce-analytics/top-performing-bookings`,T=`jpa/chart-bar`,E=`Top performing bookings`,D=`Shows the top booking products by net revenue over the selected time period.`,O={content:`Your best-selling bookings by revenue over the selected time period.`},k=`bookings`,A=`framed`,j=`jetpack-woocommerce-stats-pkg`,M={name:w,icon:T,title:E,description:D,help:O,category:k,presentation:A,textdomain:j}})))()}function P({withComparison:e}){return(0,I.jsx)(x,{attributes:{reportParams:g({withComparison:e})}})}function F({withComparison:e,...t}){return(0,I.jsx)(l,{...t,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:g({withComparison:e})}})}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),C(),N(),I=r(),{expect:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,m(),B=`storybook/top-performing-bookings`,V=d.products,H=ee(M),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/TopPerformingBookings`,component:x,tags:[`autodocs`,`mocked-site`],beforeEach:h,argTypes:U,parameters:{docs:{description:{component:`The "Top performing bookings" widget. Ranks the top bookable products of the period by net revenue, with thumbnails and links to each product, and an optional previous-period comparison.`}}}},G={render:P,args:{withComparison:!1},decorators:[s,u],play:async({canvasElement:e})=>{let t=a(e);await t.findByText(`Sourdough Baking Workshop`),await t.findByText(`Saturday Pottery Class`),await t.findByText(`Private Tasting Session`),L(t.queryByText(`Cast Iron Skillet`)).toBeNull(),await R(()=>L(t.getAllByRole(`listitem`).filter(e=>z(e).queryAllByRole(`link`).length===0)).toHaveLength(1))}},K={render:P,args:{withComparison:!0},decorators:[s,u]},q={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[s],..._(V,`loading`)},J={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[s],..._(V,`empty`)},Y={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[s],..._(V,`error`)},X={render:P,args:{withComparison:!1},tags:[`!autodocs`],decorators:[s],..._(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,I.jsx)(F,{...e}),args:{...o,withComparison:!0},argTypes:{...c,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`The details mock answers one product fewer than the report ranks, so one row has no
thumbnail and no link, as a product the store deleted does.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingBookingsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};