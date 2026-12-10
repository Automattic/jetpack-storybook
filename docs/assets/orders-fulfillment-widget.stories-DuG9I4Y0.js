import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-CKCoB65E.js";import{a as o,c as s,d as c,i as l,l as u,o as d}from"./with-widget-canvas-GYfvcJZz.js";import{t as f}from"./describe-error-DsDtHj2-.js";import{t as p}from"./donut-DYQIOu9H.js";import{r as m}from"./context-CCSOLDMa.js";import{B as h,F as g,I as _,R as v,U as ee,_ as y,i as te,n as ne,t as re,z as b}from"./reports-CVkmSp3L.js";function x(){let{reportParams:e}=m(),t=y({...e,filters:[ne]}),r=y({...e,filters:[te]}),i=t.primary.data?.summary,a=r.primary.data?.summary,o=t.comparison.data&&r.comparison.data,s=o?t.comparison.data?.summary:void 0,c=o?r.comparison.data?.summary:void 0,l=(0,C.useMemo)(()=>[{label:n(`Fulfilled`,`jetpack-woocommerce-stats-pkg`),value:i?.orders_no??0,previousValue:s?.orders_no},{label:n(`Unfulfilled`,`jetpack-woocommerce-stats-pkg`),value:a?.orders_no??0,previousValue:c?.orders_no}],[i,a,s,c]),u=t.hasData&&r.hasData,d=t.isError||r.isError,h=t.refetch,g=r.refetch,_=(0,C.useCallback)(async()=>{await Promise.all([h(),g()])},[h,g]);return(0,w.jsx)(p,{segments:l,status:{isLoading:t.isLoading||r.isLoading,isFetching:t.isFetching||r.isFetching,isError:d&&!u,hasComparison:t.hasComparison,refetch:_},error:f(t.error??r.error,{retryDescription:n(`We couldn't load orders data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:_})})}function S({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w;function T(){return(T=e((()=>{g(),r(),C=t(),re(),w=i()})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/orders-fulfillment`,D=`jpa/chart-bar`,O=`Orders fulfillment`,k=`Shows the breakdown of fulfilled vs unfulfilled order counts over the selected time period.`,A={content:`Shows the breakdown of fulfilled vs unfulfilled order counts over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(S,{attributes:{reportParams:v({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(u,{...t,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:v({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{_(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,ee(),B=`storybook/orders-fulfillment`,V=b.ordersByDate,H=d(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/OrdersFulfillment`,component:S,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Orders fulfillment" widget. Splits the order count between fulfilled and unfulfilled orders as a donut, with an optional previous-period delta per segment. It reads the store orders report twice, once per fulfillment status filter.`}}}},G={render:I,args:{withComparison:!1},decorators:[l],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`Fulfilled`)).toBeVisible(),await z(await t.findByText(`Unfulfilled`)).toBeVisible(),await z(await t.findByText(`1.6K`)).toBeVisible(),await z(await t.findByText(`616`)).toBeVisible()}},K={render:I,args:{withComparison:!0},decorators:[l]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...h(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...h(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...h(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...h(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...c,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Fulfilled')).toBeVisible();
    await expect(await canvas.findByText('Unfulfilled')).toBeVisible();
    // Each count comes from its own filter: the unfiltered report reads 2.2K for both segments.
    await expect(await canvas.findByText('1.6K')).toBeVisible();
    await expect(await canvas.findByText('616')).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <OrdersFulfillmentDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};