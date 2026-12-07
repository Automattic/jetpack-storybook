import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{R as o,q as ee,tn as s}from"./charts-provider-wYOXbHcO.js";import{t as c}from"./donut-B4etw46z.js";import{a as l,c as u,d,i as f,l as p,o as m}from"./with-widget-canvas-BLFy-QNe.js";import{A as h,I as g,M as _,N as v,P as y,h as b,i as te,k as x,n as S,t as ne}from"./reports-GuPQviPO.js";function re(){let{reportParams:e}=ee(),t=b({...e,filters:[S]}),n=b({...e,filters:[te]}),i=t.primary.data?.summary,a=n.primary.data?.summary,o=t.comparison.data&&n.comparison.data,l=o?t.comparison.data?.summary:void 0,u=o?n.comparison.data?.summary:void 0,d=(0,w.useMemo)(()=>[{label:r(`Fulfilled`,`jetpack-woocommerce-stats-pkg`),value:i?.orders_no??0,previousValue:l?.orders_no},{label:r(`Unfulfilled`,`jetpack-woocommerce-stats-pkg`),value:a?.orders_no??0,previousValue:u?.orders_no}],[i,a,l,u]),f=t.hasData&&n.hasData,p=t.isError||n.isError,m=t.refetch,h=n.refetch,g=(0,w.useCallback)(async()=>{await Promise.all([m(),h()])},[m,h]);return(0,T.jsx)(c,{segments:d,status:{isLoading:t.isLoading||n.isLoading,isFetching:t.isFetching||n.isFetching,isError:p&&!f,hasComparison:t.hasComparison,refetch:g},error:s(t.error??n.error,{retryDescription:r(`We couldn't load orders data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:g})})}function C({attributes:e={}}){return(0,T.jsx)(o,{attributes:e,children:(0,T.jsx)(re,{})})}var w,T,E=e((()=>{x(),i(),w=t(n(),1),ne(),T=a()})),D,O,k,A,j,M,N,P,F,I=e((()=>{D=`woocommerce-analytics/orders-fulfillment`,O=`jpa/chart-bar`,k=`Orders fulfillment`,A=`Shows the breakdown of fulfilled vs unfulfilled order counts over the selected time period.`,j={content:`Shows the breakdown of fulfilled vs unfulfilled order counts over the selected time period.`},M=`store`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}}));function L({withComparison:e}){return(0,z.jsx)(C,{attributes:{reportParams:_({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(p,{...t,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:_({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{h(),E(),I(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,g(),V=`storybook/orders-fulfillment`,H=v.ordersByDate,U=m(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/OrdersFulfillment`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Orders fulfillment" widget. Splits the order count between fulfilled and unfulfilled orders as a donut, with an optional previous-period delta per segment. It reads the store orders report twice, once per fulfillment status filter.`}}}},K={render:L,args:{withComparison:!1},decorators:[f],play:async({canvasElement:e})=>{let t=l(e);await B(await t.findByText(`Fulfilled`)).toBeVisible(),await B(await t.findByText(`Unfulfilled`)).toBeVisible(),await B(await t.findByText(`1.6K`)).toBeVisible(),await B(await t.findByText(`616`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[f]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...y(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...y(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...y(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...y(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...u,withComparison:!0},argTypes:{...d,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderOrdersFulfillmentWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};