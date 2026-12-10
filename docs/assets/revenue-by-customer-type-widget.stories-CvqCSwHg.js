import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{u as n}from"./register-report-mocks-CKCoB65E.js";import{a as r,c as i,d as a,i as o,l as s,o as c}from"./with-widget-canvas-GYfvcJZz.js";import{B as l,F as u,I as d,R as f,U as p,z as m}from"./reports-CVkmSp3L.js";import{n as h,t as g}from"./revenue-by-customer-type-DJdNepQF.js";function _({attributes:e={}}){return(0,v.jsx)(n,{attributes:e,children:(0,v.jsx)(g,{})})}var v;function y(){return(y=e((()=>{u(),h(),v=t()})))()}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{b=`woocommerce-analytics/revenue-by-customer-type`,x=`jpa/chart-bar`,S=`Revenue by customer type`,C=`Shows the breakdown of order revenue from new and returning customers over the selected time period.`,w={content:`Revenue breakdown from new customers vs returning customers over the selected time period.`},T=`store`,E=`framed`,D=`jetpack-woocommerce-stats-pkg`,O={name:b,icon:x,title:S,description:C,help:w,category:T,presentation:E,textdomain:D}})))()}function A({withComparison:e}){return(0,M.jsx)(_,{attributes:{reportParams:f({withComparison:e})}})}function j({withComparison:e,...t}){return(0,M.jsx)(s,{...t,widgetType:I,renderModule:P,renderComponent:_,attributes:{reportParams:f({withComparison:e})}})}var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{d(),y(),k(),M=t(),{expect:N}=__STORYBOOK_MODULE_TEST__,p(),P=`storybook/revenue-by-customer-type`,F=m.customersNewReturning,I=c(O),L={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},R={title:`Packages/WooCommerce Stats/Widgets/RevenueByCustomerType`,component:_,tags:[`autodocs`],argTypes:L,parameters:{docs:{description:{component:`The "Revenue by customer type" widget. Splits the net sales of the period between returning and new customers, as one column each, with an optional previous-period column beside it.`}}}},z={render:A,args:{withComparison:!1},decorators:[o],play:async({canvasElement:e})=>{let t=r(e);await N(await t.findByText(`Returning`)).toBeVisible(),await N(await t.findByText(`New`)).toBeVisible()}},B={render:A,args:{withComparison:!0},decorators:[o]},V={render:A,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(F,`loading`)},H={render:A,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(F,`empty`)},U={render:A,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(F,`error`)},W={render:A,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...l(F,`error-retryable`)},G={tags:[`widget-dashboard`],render:e=>(0,M.jsx)(j,{...e}),args:{...i,withComparison:!0},argTypes:{...a,...L}},K=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source},description:{story:`The column labels are drawn only once the report has revenue: the skeleton and the empty state carry none.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'loading')
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'empty')
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error')
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderRevenueByCustomerTypeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(CUSTOMERS_REPORT_PATH, 'error-retryable')
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}}})))()}q();export{z as Default,H as Empty,W as ErrorRetryable,U as ErrorState,V as Loading,G as WidgetDashboardWithWidget,B as WithComparison,K as __namedExportsOrder,R as default};