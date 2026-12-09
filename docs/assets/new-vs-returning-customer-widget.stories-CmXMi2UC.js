import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qt as o,R as s,W as c}from"./charts-provider-BD19F2AC.js";import{t as l}from"./donut-CV_4NI3H.js";import{a as u,c as d,d as f,i as p,l as m,o as h}from"./with-widget-canvas-dyuplXn-.js";import{B as g,E as ee,F as _,I as v,R as y,U as b,t as te,z as x}from"./reports-CdpvWObR.js";function S(){let{reportParams:e}=c(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:s,hasData:u,isError:d,error:f,refetch:p}=ee(e),m=t.data?.summary,h=n.data?.summary;return(0,T.jsx)(l,{segments:(0,w.useMemo)(()=>m?[{label:r(`Returning`,`jetpack-woocommerce-stats-pkg`),value:m.returning_customers,previousValue:h?.returning_customers},{label:r(`New`,`jetpack-woocommerce-stats-pkg`),value:m.new_customers,previousValue:h?.new_customers}]:[],[m,h]),status:{isLoading:a,isFetching:s,isError:d&&!u,hasComparison:i,refetch:p},error:o(f,{retryDescription:r(`We couldn't load customer data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p})})}function C({attributes:e={}}){return(0,T.jsx)(s,{attributes:e,children:(0,T.jsx)(S,{})})}var w,T,E=e((()=>{_(),i(),w=t(n(),1),te(),T=a()})),D,O,k,A,j,M,N,P,F,I=e((()=>{D=`woocommerce-analytics/new-vs-returning-customer`,O=`jpa/chart-bar`,k=`New vs returning customer`,A=`Unique customer counts broken down by new vs returning customers over the selected time period.`,j={content:`Unique customer counts broken down by new vs returning customers over the selected time period.`},M=`store`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}}));function L({withComparison:e}){return(0,z.jsx)(C,{attributes:{reportParams:y({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(m,{...t,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:y({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{v(),E(),I(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,b(),V=`storybook/new-vs-returning-customer`,H=x.customersByDate,U=h(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/NewVsReturningCustomer`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "New vs returning customer" widget. Draws the unique customers of the period as a donut, returning against new, from the summary of the customers-by-date report, with an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await B(await t.findByText(`1.8K`)).toBeVisible(),await B(await t.findByText(`1.1K`)).toBeVisible(),await B(await t.findByText(`719`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[p]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...d,withComparison:!0},argTypes:{...f,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderNewVsReturningCustomerWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};