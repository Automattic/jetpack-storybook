import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qt as o,R as s,W as c}from"./charts-provider-B0BbBOSN.js";import{t as l}from"./donut-sFBKrKUv.js";import{a as u,c as d,d as f,i as p,l as m,o as h}from"./with-widget-canvas-BTcXXmeB.js";import{B as g,F as ee,I as _,R as v,U as te,_ as y,r as b,t as x,z as S}from"./reports-CKsSKzs_.js";function ne(){let{reportParams:e}=c(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:s,hasData:u,isError:d,error:f,refetch:p}=y({...e,date_type:`created`,filters:b}),m=t.data?.summary,h=n.data?.summary;return(0,T.jsx)(l,{segments:(0,w.useMemo)(()=>m?[{label:r(`Paid`,`jetpack-woocommerce-stats-pkg`),value:m.paid_net_sales,previousValue:h?.paid_net_sales},{label:r(`Unpaid`,`jetpack-woocommerce-stats-pkg`),value:m.unpaid_net_sales,previousValue:h?.unpaid_net_sales}]:[],[m,h]),status:{isLoading:a,isFetching:s,isError:d&&!u,hasComparison:i,refetch:p},error:o(f,{retryDescription:r(`We couldn't load payment data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p}),format:E})}function C({attributes:e={}}){return(0,T.jsx)(s,{attributes:e,children:(0,T.jsx)(ne,{})})}var w,T,E,D=e((()=>{ee(),i(),w=t(n(),1),x(),T=a(),E={type:`currency`,options:{useMultipliers:!0}}})),O,k,A,j,M,N,P,F,I,L=e((()=>{O=`woocommerce-analytics/payment-status`,k=`jpa/chart-bar`,A=`Payment status`,j=`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`,M={content:`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`},N=`store`,P=`framed`,F=`jetpack-woocommerce-stats-pkg`,I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,textdomain:F}}));function R({withComparison:e}){return(0,z.jsx)(C,{attributes:{reportParams:v({withComparison:e})}})}function re({withComparison:e,...t}){return(0,z.jsx)(m,{...t,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:v({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{_(),D(),L(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,te(),V=`storybook/payment-status`,H=S.ordersByDate,U=h(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/PaymentStatus`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Payment status" widget. Splits net sales between paid and unpaid orders as a donut, with an optional previous-period delta per segment. It reads the store orders report with a status filter that names pending orders, which the report leaves out by default.`}}}},K={render:R,args:{withComparison:!1},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await B(await t.findByText(`Paid`)).toBeVisible(),await B(await t.findByText(`Unpaid`)).toBeVisible(),await B(await t.findByText(`$19.9K`)).toBeVisible()}},q={render:R,args:{withComparison:!0},decorators:[p]},J={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`loading`)},Y={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`empty`)},X={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error`)},Z={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(re,{...e}),args:{...d,withComparison:!0},argTypes:{...f,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Paid')).toBeVisible();
    await expect(await canvas.findByText('Unpaid')).toBeVisible();
    // Only the status filter counts pending orders: the unfiltered report reads $10.7K unpaid.
    await expect(await canvas.findByText('$19.9K')).toBeVisible();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <PaymentStatusDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};