import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-CHIjCcwV.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-DGw1z9Xv.js";import{B as f,G as p,H as m,K as ee,V as te,Y as h,r as g,t as _,y as ne,z as v}from"./reports-48GDQCBr.js";import{t as y}from"./describe-error-Dz1K8xnj.js";import{t as b}from"./donut-UHvzL0p8.js";import{r as re}from"./context-CCSOLDMa.js";function x(){let{reportParams:e}=re(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=ne({...e,date_type:`created`,filters:g}),d=t.data?.summary,f=r.data?.summary,p=(0,C.useMemo)(()=>d?[{label:n(`Paid`,`jetpack-woocommerce-stats-pkg`),value:d.paid_net_sales,previousValue:f?.paid_net_sales},{label:n(`Unpaid`,`jetpack-woocommerce-stats-pkg`),value:d.unpaid_net_sales,previousValue:f?.unpaid_net_sales}]:[],[d,f]);return(0,w.jsx)(b,{segments:p,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:y(l,{retryDescription:n(`We couldn't load payment data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:T})}function S({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w,T;function E(){return(E=e((()=>{v(),r(),C=t(),_(),w=i(),T={type:`currency`,options:{useMultipliers:!0}}})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=`woocommerce-analytics/payment-status`,O=`jpa/chart-bar`,k=`Payment status`,A=`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`,j={content:`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`},M=`store`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}})))()}function L({withComparison:e}){return(0,R.jsx)(S,{attributes:{reportParams:h({withComparison:e})}})}function ie({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:h({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),E(),I(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,p(),B=`storybook/payment-status`,V=te.ordersByDate,H=l(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/PaymentStatus`,component:S,tags:[`autodocs`,`mocked-site`],beforeEach:ee,argTypes:U,parameters:{docs:{description:{component:`The "Payment status" widget. Splits net sales between paid and unpaid orders as a donut, with an optional previous-period delta per segment. It reads the store orders report with a status filter that names pending orders, which the report leaves out by default.`}}}},G={render:L,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`Paid`)).toBeVisible(),await z(await t.findByText(`Unpaid`)).toBeVisible(),await z(await t.findByText(`$19.9K`)).toBeVisible()}},K={render:L,args:{withComparison:!0},decorators:[c]},q={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`loading`)},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`empty`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`error`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(ie,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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