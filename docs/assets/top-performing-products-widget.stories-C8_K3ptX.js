import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as ee}from"./build-module-7XocEGT8.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{u as r}from"./register-report-mocks-CBeqJz1t.js";import{a as i,c as a,i as o,o as te,p as ne,u as s}from"./with-widget-canvas-N90kxocT.js";import{r as c}from"./with-story-router-C2RgwSV0.js";import{C as l,G as u,K as d,W as f,X as p,Z as m,et as h,q as g,t as _}from"./reports-C_wgLezx.js";import{n as v,t as re}from"./product-leaderboard-DyZOj93u.js";function y({attributes:e={}}){return(0,b.jsx)(r,{attributes:e,children:(0,b.jsx)(re,{filter:l,request:x,errorText:t(`We couldn't load product data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})})}var b,x;function S(){return(S=e((()=>{f(),ee(),v(),_(),b=n(),x={provider:`auto`,reportFields:[`product_id`,`product_name`,`product_net_revenue`]}})))()}var C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{C=`woocommerce-analytics/top-performing-products`,w=`jpa/chart-bar`,T=`Top performing products`,E=`Shows the top products by net revenue over the selected time period.`,D={content:`Your best-selling products by revenue over the selected time period.`},O=`store`,k=`framed`,A=`jetpack-woocommerce-stats-pkg`,j={name:C,icon:w,title:T,description:E,help:D,category:O,presentation:k,textdomain:A}})))()}function N({withComparison:e}){return(0,F.jsx)(y,{attributes:{reportParams:h({withComparison:e})}})}function P({withComparison:e,...t}){return(0,F.jsx)(s,{...t,widgetType:V,renderModule:z,renderComponent:y,attributes:{reportParams:h({withComparison:e})}})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{u(),S(),M(),F=n(),{expect:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,p(),z=`storybook/top-performing-products`,B=d.products,V=te(j),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},U={title:`Packages/WooCommerce Stats/Widgets/TopPerformingProducts`,component:y,tags:[`autodocs`,`mocked-site`],beforeEach:m,argTypes:H,parameters:{docs:{description:{component:`The "Top performing products" widget. Ranks the top physical products of the period by net revenue, with thumbnails and links to each product, and an optional previous-period comparison.`}}}},W={render:N,args:{withComparison:!1},decorators:[o,c],play:async({canvasElement:e})=>{let t=i(e);await t.findAllByRole(`listitem`),await L(()=>I(t.getAllByRole(`listitem`).filter(e=>R(e).queryAllByRole(`link`).length===0)).toHaveLength(1))}},G={render:N,args:{withComparison:!0},decorators:[o,c]},K={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...g(B,`loading`)},q={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...g(B,`empty`)},J={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...g(B,`error`)},Y={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...g(B,`error-retryable`)},X={render:N,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...g(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,F.jsx)(P,{...e}),args:{...a,withComparison:!0},argTypes:{...ne,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await canvas.findAllByRole('listitem');
    await waitFor(() => expect(canvas.getAllByRole('listitem').filter(row => within(row).queryAllByRole('link').length === 0)).toHaveLength(1));
  }
}`,...W.parameters?.docs?.source},description:{story:`The details mock answers one product fewer than the report ranks, so one row has no
thumbnail and no link, as a product the store deleted does.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderTopPerformingProductsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(PRODUCTS_REPORT_PATH, 'needs-connection')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <TopPerformingProductsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};