import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{u as n}from"./register-report-mocks-Bh31N8fC.js";import{a as r,c as i,i as a,o,p as s,u as c}from"./with-widget-canvas-BQjMREwU.js";import{G as l,K as u,W as d,X as f,Z as p,et as m,q as h}from"./reports-DS09IyVU.js";import{n as g,t as _}from"./revenue-by-customer-type-DOe6Lon3.js";function v({attributes:e={}}){return(0,y.jsx)(n,{attributes:e,children:(0,y.jsx)(_,{})})}var y;function b(){return(b=e((()=>{d(),g(),y=t()})))()}var x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{x=`woocommerce-analytics/revenue-by-customer-type`,S=`jpa/chart-bar`,C=`Revenue by customer type`,w=`Shows the breakdown of order revenue from new and returning customers over the selected time period.`,T={content:`Revenue breakdown from new customers vs returning customers over the selected time period.`},E=`store`,D=`framed`,O=`jetpack-woocommerce-stats-pkg`,k={name:x,icon:S,title:C,description:w,help:T,category:E,presentation:D,textdomain:O}})))()}function j({withComparison:e}){return(0,N.jsx)(v,{attributes:{reportParams:m({withComparison:e})}})}function M({withComparison:e,...t}){return(0,N.jsx)(c,{...t,widgetType:L,renderModule:F,renderComponent:v,attributes:{reportParams:m({withComparison:e})}})}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{l(),b(),A(),N=t(),{expect:P}=__STORYBOOK_MODULE_TEST__,f(),F=`storybook/revenue-by-customer-type`,I=u.customersNewReturning,L=o(k),R={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},z={title:`Packages/WooCommerce Stats/Widgets/RevenueByCustomerType`,component:v,tags:[`autodocs`,`mocked-site`],beforeEach:p,argTypes:R,parameters:{docs:{description:{component:`The "Revenue by customer type" widget. Splits the net sales of the period between returning and new customers, as one column each, with an optional previous-period column beside it.`}}}},B={render:j,args:{withComparison:!1},decorators:[a],play:async({canvasElement:e})=>{let t=r(e);await P(await t.findByText(`Returning`)).toBeVisible(),await P(await t.findByText(`New`)).toBeVisible()}},V={render:j,args:{withComparison:!0},decorators:[a]},H={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...h(I,`loading`)},U={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...h(I,`empty`)},W={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...h(I,`error`)},G={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...h(I,`error-retryable`)},K={tags:[`widget-dashboard`],render:e=>(0,N.jsx)(M,{...e}),args:{...i,withComparison:!0},argTypes:{...s,...R}},q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Returning')).toBeVisible();
    await expect(await canvas.findByText('New')).toBeVisible();
  }
}`,...B.parameters?.docs?.source},description:{story:`The column labels are drawn only once the report has revenue: the skeleton and the empty state carry none.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'loading')
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'empty')
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error')
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error-retryable')
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <RevenueByCustomerTypeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...K.parameters?.docs?.source}}}})))()}J();export{B as Default,U as Empty,G as ErrorRetryable,W as ErrorState,H as Loading,K as WidgetDashboardWithWidget,V as WithComparison,q as __namedExportsOrder,z as default};