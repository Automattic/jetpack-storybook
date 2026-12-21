import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{G as f,K as p,W as m,X as h,Z as g,et as _,i as ee,n as te,q as v,t as ne,y}from"./reports-DoGV5bix.js";import{t as b}from"./describe-error-D0-2ObZQ.js";import{t as x}from"./donut-V4VWoHpi.js";import{r as S}from"./context-CCSOLDMa.js";function re(){let{reportParams:e}=S(),t=y({...e,filters:[te]}),r=y({...e,filters:[ee]}),i=t.primary.data?.summary,a=r.primary.data?.summary,o=t.comparison.data&&r.comparison.data,s=o?t.comparison.data?.summary:void 0,c=o?r.comparison.data?.summary:void 0,l=(0,w.useMemo)(()=>[{label:n(`Fulfilled`,`jetpack-woocommerce-stats-pkg`),value:i?.orders_no??0,previousValue:s?.orders_no},{label:n(`Unfulfilled`,`jetpack-woocommerce-stats-pkg`),value:a?.orders_no??0,previousValue:c?.orders_no}],[i,a,s,c]),u=t.hasData&&r.hasData,d=t.isError||r.isError,f=t.refetch,p=r.refetch,m=(0,w.useCallback)(async()=>{await Promise.all([f(),p()])},[f,p]);return(0,T.jsx)(x,{segments:l,status:{isLoading:t.isLoading||r.isLoading,isFetching:t.isFetching||r.isFetching,isError:d&&!u,hasComparison:t.hasComparison,refetch:m},error:b(t.error??r.error,{retryDescription:n(`We couldn't load orders data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:m})})}function C({attributes:e={}}){return(0,T.jsx)(a,{attributes:e,children:(0,T.jsx)(re,{})})}var w,T;function E(){return(E=e((()=>{m(),r(),w=t(),ne(),T=i()})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=`woocommerce-analytics/orders-fulfillment`,O=`jpa/chart-bar`,k=`Orders fulfillment`,A=`Shows the breakdown of fulfilled vs unfulfilled order counts over the selected time period.`,j={content:`Shows the breakdown of fulfilled vs unfulfilled order counts over the selected time period.`},M=`store`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}})))()}function L({withComparison:e}){return(0,R.jsx)(C,{attributes:{reportParams:_({withComparison:e})}})}function ie({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:C,attributes:{reportParams:_({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),E(),I(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,h(),B=`storybook/orders-fulfillment`,V=p.ordersByDate,H=l(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/OrdersFulfillment`,component:C,tags:[`autodocs`,`mocked-site`],beforeEach:g,argTypes:U,parameters:{docs:{description:{component:`The "Orders fulfillment" widget. Splits the order count between fulfilled and unfulfilled orders as a donut, with an optional previous-period delta per segment. It reads the store orders report twice, once per fulfillment status filter.`}}}},G={render:L,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`Fulfilled`)).toBeVisible(),await z(await t.findByText(`Unfulfilled`)).toBeVisible(),await z(await t.findByText(`1.6K`)).toBeVisible(),await z(await t.findByText(`616`)).toBeVisible()}},K={render:L,args:{withComparison:!0},decorators:[c]},q={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`loading`)},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`empty`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`error`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(ie,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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