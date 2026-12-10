import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{u as n}from"./register-report-mocks-CKCoB65E.js";import{a as r,c as i,d as a,i as o,l as s,o as c}from"./with-widget-canvas-GYfvcJZz.js";import{r as l}from"./with-story-router-BEY8i5wb.js";import{B as u,F as d,I as f,R as p,U as m,z as h}from"./reports-CVkmSp3L.js";import{n as g,t as _}from"./utm-leaderboard-JpHTto24.js";function v({attributes:e={}}){return(0,y.jsx)(n,{attributes:e,children:(0,y.jsx)(_,{view:`campaign`})})}var y;function b(){return(b=e((()=>{d(),g(),y=t()})))()}var x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{x=`woocommerce-analytics/sales-by-utm-campaign`,S=`jpa/chart-bar`,C=`Sales by UTM campaign`,w=`Shows the top UTM campaigns by order revenue over the selected time period.`,T={content:`See which marketing campaigns are driving sales in your store.`},E=`store`,D=`framed`,O=`jetpack-woocommerce-stats-pkg`,k={name:x,icon:S,title:C,description:w,help:T,category:E,presentation:D,textdomain:O}})))()}function j({withComparison:e}){return(0,N.jsx)(v,{attributes:{reportParams:p({withComparison:e})}})}function M({withComparison:e,...t}){return(0,N.jsx)(s,{...t,widgetType:L,renderModule:F,renderComponent:v,attributes:{reportParams:p({withComparison:e})}})}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{f(),b(),A(),N=t(),{expect:P}=__STORYBOOK_MODULE_TEST__,m(),F=`storybook/sales-by-utm-campaign`,I=h.orderAttributionCampaign,L=c(k),R={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},z={title:`Packages/WooCommerce Stats/Widgets/SalesByUtmCampaign`,component:v,tags:[`autodocs`],argTypes:R,parameters:{docs:{description:{component:`The "Sales by UTM campaign" widget. Ranks the top four UTM campaigns of the period by net sales, with an optional previous-period comparison.`}}}},B={render:j,args:{withComparison:!1},decorators:[o,l],play:async({canvasElement:e})=>{let t=r(e);await P(await t.findByText(`Unassigned`)).toBeVisible(),await P(t.queryByText(`spring-clearance`)).not.toBeInTheDocument()}},V={render:j,args:{withComparison:!0},decorators:[o,l],play:async({canvasElement:e})=>{let t=r(e);await P(await t.findByText(`Percentage change unavailable`)).toBeInTheDocument()}},H={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...u(I,`loading`)},U={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...u(I,`empty`)},W={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...u(I,`error`)},G={render:j,args:{withComparison:!1},tags:[`!autodocs`],decorators:[o],...u(I,`error-retryable`)},K={tags:[`widget-dashboard`],render:e=>(0,N.jsx)(M,{...e}),args:{...i,withComparison:!0},argTypes:{...a,...R}},q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmCampaignWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Unassigned')).toBeVisible();
    await expect(canvas.queryByText('spring-clearance')).not.toBeInTheDocument();
  }
}`,...B.parameters?.docs?.source},description:{story:`The report ranks six campaigns, one of them orders with no campaign, which the widget labels "Unassigned".`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmCampaignWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Percentage change unavailable')).toBeInTheDocument();
  }
}`,...V.parameters?.docs?.source},description:{story:`The top campaign has no orders in the comparison window, so its row has no percentage change.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmCampaignWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'loading')
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmCampaignWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'empty')
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmCampaignWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'error')
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmCampaignWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'error-retryable')
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <SalesByUtmCampaignDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...K.parameters?.docs?.source}}}})))()}J();export{B as Default,U as Empty,G as ErrorRetryable,W as ErrorState,H as Loading,K as WidgetDashboardWithWidget,V as WithComparison,q as __namedExportsOrder,z as default};