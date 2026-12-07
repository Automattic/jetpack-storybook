import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,r as n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{R as a,q as o}from"./charts-provider-BJS7Gsrp.js";import{c as s,d as c,i as l,l as u,o as d}from"./with-widget-canvas-DHwg01B7.js";import{B as f,I as p,L as m,N as h,P as g,R as _,_ as v,t as y}from"./reports-BX_9OSf3.js";import{n as b,t as x}from"./report-metric-chart-CnLCl_RW.js";function S({chartType:e}){let{reportParams:n}=o();return(0,w.jsx)(x,{report:v(n),chartType:e,field:`total_items`,label:t(`Items sold`,`jetpack-woocommerce-stats-pkg`),countLabel:T,dataFormat:{type:`number`},errorText:t(`We couldn't load items sold. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function C({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(S,{chartType:e.chartType})})}var w,T,E=e((()=>{h(),r(),b(),y(),w=i(),T=e=>n(`%s Item`,`%s Items`,e,`jetpack-woocommerce-stats-pkg`)})),D,O,k,A,j,M,N,P,F,I,L=e((()=>{D=`woocommerce-analytics/items-sold`,O=`jpa/chart-line`,k=`Items sold`,A=`Track how many items your store sells over time, to see which periods move the most stock.`,j={content:`Track how many items your store sells over time, to see which periods move the most stock.`},M=`orders`,N=`framed`,P=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],F=`jetpack-woocommerce-stats-pkg`,I={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,attributes:P,textdomain:F}}));function R({withComparison:e,chartType:t}){return(0,B.jsx)(C,{attributes:{reportParams:p({withComparison:e}),chartType:t}})}function z({withComparison:e,chartType:t,...n}){return(0,B.jsx)(u,{...n,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:p({withComparison:e}),chartType:t}})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{g(),E(),L(),B=i(),f(),V=`storybook/items-sold`,H=m.ordersByDate,U=d(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},G={title:`Packages/WooCommerce Stats/Widgets/ItemsSold`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Items sold" widget. Charts the number of items sold per interval from the store orders report, with an optional previous-period comparison.`}}}},K={render:R,args:{withComparison:!1,chartType:`line`},decorators:[l]},q={render:R,args:{withComparison:!0,chartType:`line`},decorators:[l]},J={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],..._(H,`loading`)},Y={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],..._(H,`empty`)},X={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],..._(H,`error`)},Z={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[l],..._(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(z,{...e}),args:{...s,withComparison:!0,chartType:`line`},argTypes:{...c,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <ItemsSoldDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true,
    chartType: 'line'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};