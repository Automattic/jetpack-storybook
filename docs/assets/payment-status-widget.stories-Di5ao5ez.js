import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{G as f,K as p,W as m,X as h,Z as g,et as _,q as v,r as ee,t as te,y as ne}from"./reports-DS09IyVU.js";import{t as re}from"./describe-error-D1TehpJo.js";import{t as ie}from"./donut-V4VWoHpi.js";import{r as ae}from"./context-CCSOLDMa.js";import{n as oe,t as y}from"./report-availability-BJjRItVr.js";function se(){let{reportParams:e}=ae(),t=ne({...e,date_type:`created`,filters:ee},w),{primary:r,comparison:i,hasComparison:a,isLoading:o,isFetching:s,hasData:c,isError:l,error:u,refetch:d}=t,{isRefused:f,unavailable:p}=y(t,w.reportFields),m=!!p,h=r.data?.summary,g=i.data?.summary,_=(0,x.useMemo)(()=>h&&!m?[{label:n(`Paid`,`jetpack-woocommerce-stats-pkg`),value:h.paid_net_sales??0,previousValue:g?.paid_net_sales},{label:n(`Unpaid`,`jetpack-woocommerce-stats-pkg`),value:h.unpaid_net_sales??0,previousValue:g?.unpaid_net_sales}]:[],[h,g,m]);return(0,S.jsx)(ie,{segments:_,status:{isLoading:o,isFetching:s,isError:l&&!c&&!f,hasComparison:a,refetch:d},error:re(u,{retryDescription:n(`We couldn't load payment data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:d}),empty:p,format:C})}function b({attributes:e={}}){return(0,S.jsx)(a,{attributes:e,children:(0,S.jsx)(se,{})})}var x,S,C,w;function T(){return(T=e((()=>{m(),r(),x=t(),oe(),te(),S=i(),C={type:`currency`,options:{useMultipliers:!0}},w={provider:`auto`,reportFields:[`paid_net_sales`,`unpaid_net_sales`]}})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/payment-status`,D=`jpa/chart-bar`,O=`Payment status`,k=`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`,A={content:`Shows the breakdown of paid vs unpaid order revenue over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,L.jsx)(b,{attributes:{reportParams:_({withComparison:e})}})}function ce({withComparison:e,...t}){return(0,L.jsx)(d,{...t,widgetType:V,renderModule:z,renderComponent:b,attributes:{reportParams:_({withComparison:e})}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),T(),F(),L=i(),{expect:R}=__STORYBOOK_MODULE_TEST__,h(),z=`storybook/payment-status`,B=p.ordersByDate,V=l(P),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},U={title:`Packages/WooCommerce Stats/Widgets/PaymentStatus`,component:b,tags:[`autodocs`,`mocked-site`],beforeEach:g,argTypes:H,parameters:{docs:{description:{component:`The "Payment status" widget. Splits net sales between paid and unpaid orders as a donut, with an optional previous-period delta per segment. It reads the store orders report with a status filter that names pending orders, which the report leaves out by default.`}}}},W={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await R(await t.findByText(`Paid`)).toBeVisible(),await R(await t.findByText(`Unpaid`)).toBeVisible(),await R(await t.findByText(`$19.9K`)).toBeVisible()}},G={render:I,args:{withComparison:!0},decorators:[c]},K={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`loading`)},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`empty`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`error`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`error-retryable`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(ce,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPaymentStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'needs-connection')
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};