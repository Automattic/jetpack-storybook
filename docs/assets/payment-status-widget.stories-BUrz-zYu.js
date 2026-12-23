import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{G as f,K as p,W as ee,X as te,Z as ne,et as m,q as h,r as g,t as _,y as re}from"./reports-qs4MBwJE.js";import{t as v}from"./describe-error-D1TehpJo.js";import{t as y}from"./donut-V4VWoHpi.js";import{r as ie}from"./context-CCSOLDMa.js";function b(){let{reportParams:e}=ie(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=re({...e,date_type:`created`,filters:g}),d=t.data?.summary,f=r.data?.summary,p=(0,S.useMemo)(()=>d?[{label:n(`Paid`,`jetpack-woocommerce-stats-pkg`),value:d.paid_net_sales,previousValue:f?.paid_net_sales},{label:n(`Unpaid`,`jetpack-woocommerce-stats-pkg`),value:d.unpaid_net_sales,previousValue:f?.unpaid_net_sales}]:[],[d,f]);return(0,C.jsx)(y,{segments:p,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:v(l,{retryDescription:n(`We couldn't load payment data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:w})}function x({attributes:e={}}){return(0,C.jsx)(a,{attributes:e,children:(0,C.jsx)(b,{})})}var S,C,w;function T(){return(T=e((()=>{ee(),r(),S=t(),_(),C=i(),w={type:`currency`,options:{useMultipliers:!0}}})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/payment-status`,D=`jpa/chart-bar`,O=`Payment status`,k=`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`,A={content:`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(x,{attributes:{reportParams:m({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:m({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,te(),B=`storybook/payment-status`,V=p.ordersByDate,H=l(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/PaymentStatus`,component:x,tags:[`autodocs`,`mocked-site`],beforeEach:ne,argTypes:U,parameters:{docs:{description:{component:`The "Payment status" widget. Splits net sales between paid and unpaid orders as a donut, with an optional previous-period delta per segment. It reads the store orders report with a status filter that names pending orders, which the report leaves out by default.`}}}},G={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`Paid`)).toBeVisible(),await z(await t.findByText(`Unpaid`)).toBeVisible(),await z(await t.findByText(`$19.9K`)).toBeVisible()}},K={render:I,args:{withComparison:!0},decorators:[c]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};