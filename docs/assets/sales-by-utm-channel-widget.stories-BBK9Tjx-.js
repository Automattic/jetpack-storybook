import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{u as n}from"./register-report-mocks-Bh31N8fC.js";import{a as r,c as i,i as a,o,p as s,u as c}from"./with-widget-canvas-BQjMREwU.js";import{r as l}from"./with-story-router-WqRf0S0m.js";import{G as u,K as d,W as f,X as p,Z as m,et as h,q as g}from"./reports-R1XFhLto.js";import{n as _,t as v}from"./utm-leaderboard-BQGZRY7U.js";function y({attributes:e={}}){return(0,b.jsx)(n,{attributes:e,children:(0,b.jsx)(v,{view:`channel`})})}var b;function x(){return(x=e((()=>{f(),_(),b=t()})))()}var S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{S=`woocommerce-analytics/sales-by-utm-channel`,C=`jpa/chart-bar`,w=`Sales by UTM channel`,T=`Shows the top UTM channels by order revenue over the selected time period.`,E={content:`See which marketing channels are driving sales in your store.`},D=`store`,O=`framed`,k=`jetpack-woocommerce-stats-pkg`,A={name:S,icon:C,title:w,description:T,help:E,category:D,presentation:O,textdomain:k}})))()}function M({withComparison:e}){return(0,P.jsx)(y,{attributes:{reportParams:h({withComparison:e})}})}function N({withComparison:e,...t}){return(0,P.jsx)(c,{...t,widgetType:R,renderModule:I,renderComponent:y,attributes:{reportParams:h({withComparison:e})}})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{u(),x(),j(),P=t(),{expect:F}=__STORYBOOK_MODULE_TEST__,p(),I=`storybook/sales-by-utm-channel`,L=d.orderAttributionChannel,R=o(A),z={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},B={title:`Packages/WooCommerce Stats/Widgets/SalesByUtmChannel`,component:y,tags:[`autodocs`,`mocked-site`],beforeEach:m,argTypes:z,parameters:{docs:{description:{component:`The "Sales by UTM channel" widget. Ranks the top four UTM channels of the period by net sales, with an optional previous-period comparison.`}}}},V={render:M,args:{withComparison:!1},decorators:[a,l],play:async({canvasElement:e})=>{let t=r(e);await F(await t.findByText(`Unassigned`)).toBeVisible(),await F(t.queryByText(`Email`)).not.toBeInTheDocument()}},H={render:M,args:{withComparison:!0},decorators:[a,l]},U={render:M,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(L,`loading`)},W={render:M,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(L,`empty`)},G={render:M,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(L,`error`)},K={render:M,args:{withComparison:!1},tags:[`!autodocs`],decorators:[a],...g(L,`error-retryable`)},q={tags:[`widget-dashboard`],render:e=>(0,P.jsx)(N,{...e}),args:{...i,withComparison:!0},argTypes:{...s,...z}},J=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmChannelWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Unassigned')).toBeVisible();
    await expect(canvas.queryByText('Email')).not.toBeInTheDocument();
  }
}`,...V.parameters?.docs?.source},description:{story:`The report ranks six channels, one of them orders with no channel, which the widget labels "Unassigned".`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmChannelWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmChannelWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'loading')
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmChannelWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'empty')
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmChannelWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'error')
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderSalesByUtmChannelWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ATTRIBUTION_REPORT_PATH, 'error-retryable')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <SalesByUtmChannelDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...q.parameters?.docs?.source}}}})))()}Y();export{V as Default,W as Empty,K as ErrorRetryable,G as ErrorState,U as Loading,q as WidgetDashboardWithWidget,H as WithComparison,J as __namedExportsOrder,B as default};