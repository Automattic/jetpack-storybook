import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-CKCoB65E.js";import{a as o,c as s,d as c,i as l,l as u,o as d}from"./with-widget-canvas-GYfvcJZz.js";import{t as f}from"./describe-error-DsDtHj2-.js";import{t as ee}from"./donut-DYQIOu9H.js";import{r as p}from"./context-CCSOLDMa.js";import{B as m,E as te,F as h,I as g,R as _,U as v,t as y,z as b}from"./reports-CVkmSp3L.js";function x(){let{reportParams:e}=p(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=te(e),d=t.data?.summary,m=r.data?.summary,h=(0,C.useMemo)(()=>d?[{label:n(`Returning`,`jetpack-woocommerce-stats-pkg`),value:d.returning_customers,previousValue:m?.returning_customers},{label:n(`New`,`jetpack-woocommerce-stats-pkg`),value:d.new_customers,previousValue:m?.new_customers}]:[],[d,m]);return(0,w.jsx)(ee,{segments:h,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:f(l,{retryDescription:n(`We couldn't load customer data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u})})}function S({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w;function T(){return(T=e((()=>{h(),r(),C=t(),y(),w=i()})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/new-vs-returning-customer`,D=`jpa/chart-bar`,O=`New vs returning customer`,k=`Unique customer counts broken down by new vs returning customers over the selected time period.`,A={content:`Unique customer counts broken down by new vs returning customers over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(S,{attributes:{reportParams:_({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(u,{...t,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:_({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,v(),B=`storybook/new-vs-returning-customer`,V=b.customersByDate,H=d(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/NewVsReturningCustomer`,component:S,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "New vs returning customer" widget. Draws the unique customers of the period as a donut, returning against new, from the summary of the customers-by-date report, with an optional previous-period comparison.`}}}},G={render:I,args:{withComparison:!1},decorators:[l],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`1.8K`)).toBeVisible(),await z(await t.findByText(`1.1K`)).toBeVisible(),await z(await t.findByText(`719`)).toBeVisible()}},K={render:I,args:{withComparison:!0},decorators:[l]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...c,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error-retryable')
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};