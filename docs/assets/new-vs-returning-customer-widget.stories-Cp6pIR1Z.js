import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{G as f,K as p,O as ee,W as m,X as h,Z as g,et as _,q as v,t as te}from"./reports-HoTFEp92.js";import{t as y}from"./describe-error-D1TehpJo.js";import{t as ne}from"./donut-V4VWoHpi.js";import{r as b}from"./context-CCSOLDMa.js";import{n as re,t as ie}from"./report-availability-CJSd_dYY.js";function ae(){let{reportParams:e}=b(),t=ee(e,w),{primary:r,comparison:i,hasComparison:a,isLoading:o,isFetching:s,hasData:c,isError:l,error:u,refetch:d}=t,{isRefused:f,unavailable:p}=ie(t,w.reportFields),m=!!p,h=r.data?.summary,g=i.data?.summary,_=(0,S.useMemo)(()=>h&&!m?[{label:n(`Returning`,`jetpack-woocommerce-stats-pkg`),value:h.returning_customers??0,previousValue:g?.returning_customers},{label:n(`New`,`jetpack-woocommerce-stats-pkg`),value:h.new_customers??0,previousValue:g?.new_customers}]:[],[h,g,m]);return(0,C.jsx)(ne,{segments:_,status:{isLoading:o,isFetching:s,isError:l&&!c&&!f,hasComparison:a,refetch:d},error:y(u,{retryDescription:n(`We couldn't load customer data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:d}),empty:p})}function x({attributes:e={}}){return(0,C.jsx)(a,{attributes:e,children:(0,C.jsx)(ae,{})})}var S,C,w;function T(){return(T=e((()=>{m(),r(),S=t(),re(),te(),C=i(),w={provider:`auto`,reportFields:[`new_customers`,`returning_customers`]}})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/new-vs-returning-customer`,D=`jpa/chart-bar`,O=`New vs returning customer`,k=`Unique customer counts broken down by new vs returning customers over the selected time period.`,A={content:`Unique customer counts broken down by new vs returning customers over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,L.jsx)(x,{attributes:{reportParams:_({withComparison:e})}})}function oe({withComparison:e,...t}){return(0,L.jsx)(d,{...t,widgetType:V,renderModule:z,renderComponent:x,attributes:{reportParams:_({withComparison:e})}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),T(),F(),L=i(),{expect:R}=__STORYBOOK_MODULE_TEST__,h(),z=`storybook/new-vs-returning-customer`,B=p.customersByDate,V=l(P),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},U={title:`Packages/WooCommerce Stats/Widgets/NewVsReturningCustomer`,component:x,tags:[`autodocs`,`mocked-site`],beforeEach:g,argTypes:H,parameters:{docs:{description:{component:`The "New vs returning customer" widget. Draws the unique customers of the period as a donut, returning against new, from the summary of the customers-by-date report, with an optional previous-period comparison.`}}}},W={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await R(await t.findByText(`1.8K`)).toBeVisible(),await R(await t.findByText(`1.1K`)).toBeVisible(),await R(await t.findByText(`719`)).toBeVisible()}},G={render:I,args:{withComparison:!0},decorators:[c]},K={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`loading`)},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`empty`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`error`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`error-retryable`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(oe,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('1.8K')).toBeVisible();
    await expect(await canvas.findByText('1.1K')).toBeVisible();
    await expect(await canvas.findByText('719')).toBeVisible();
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'needs-connection')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <NewVsReturningCustomerDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};