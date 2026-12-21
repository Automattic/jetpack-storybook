import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as ee}from"./register-report-mocks-Bh31N8fC.js";import{a as te,c as a,i as o,o as s,p as c,u as l}from"./with-widget-canvas-BQjMREwU.js";import{G as u,K as d,W as f,X as p,Z as ne,et as m,o as re,q as h,t as ie,y as g}from"./reports-R1XFhLto.js";import{r as _}from"./context-CCSOLDMa.js";import{n as v,t as y}from"./report-metric-chart-6H4rKxKB.js";function ae({chartType:e}){let{reportParams:n}=_();return(0,x.jsx)(y,{report:g(n,re),chartType:e,field:`orders_no`,label:t(`Orders`,`jetpack-woocommerce-stats-pkg`),countLabel:S,dataFormat:{type:`number`},errorText:t(`We couldn't load orders. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function b({attributes:e={}}){return(0,x.jsx)(ee,{attributes:e,children:(0,x.jsx)(ae,{chartType:e.chartType})})}var x,S;function C(){return(C=e((()=>{f(),r(),v(),ie(),x=i(),S=e=>n(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`)})))()}var w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{w=`woocommerce-analytics/orders-over-time`,T=`jpa/chart-bar`,E=`Orders over time`,D=`See a breakdown of when orders are placed to identify peak selling periods.`,O={content:`See a breakdown of when orders are placed to identify peak selling periods.`},k=`orders`,A=`framed`,j=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],M=`jetpack-woocommerce-stats-pkg`,N={name:w,icon:T,title:E,description:D,help:O,category:k,presentation:A,attributes:j,textdomain:M}})))()}function F({withComparison:e,chartType:t}){return(0,L.jsx)(b,{attributes:{reportParams:m({withComparison:e}),chartType:t}})}function I({withComparison:e,chartType:t,...n}){return(0,L.jsx)(l,{...n,widgetType:V,renderModule:z,renderComponent:b,attributes:{reportParams:m({withComparison:e}),chartType:t}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{u(),C(),P(),L=i(),{expect:R}=__STORYBOOK_MODULE_TEST__,p(),z=`storybook/orders-over-time`,B=d.ordersByDate,V=s(N),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},U={title:`Packages/WooCommerce Stats/Widgets/OrdersOverTime`,component:b,tags:[`autodocs`,`mocked-site`],beforeEach:ne,argTypes:H,parameters:{docs:{description:{component:`The "Orders over time" widget. Charts the number of orders placed per interval from the store orders report, to show peak selling periods, with an optional previous-period comparison.`}}}},W={render:F,args:{withComparison:!1,chartType:`line`},decorators:[o],play:async({canvasElement:e})=>{let t=te(e);await R(await t.findByText(`2,201`)).toBeVisible()}},G={render:F,args:{withComparison:!0,chartType:`line`},decorators:[o]},K={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[o],...h(B,`loading`)},q={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[o],...h(B,`empty`)},J={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[o],...h(B,`error`)},Y={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[o],...h(B,`error-retryable`)},X={render:F,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[o],...h(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(I,{...e}),args:{...a,withComparison:!0,chartType:`line`},argTypes:{...c,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('2,201')).toBeVisible();
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderOrdersOverTimeWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'needs-connection')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <OrdersOverTimeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true,
    chartType: 'line'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};