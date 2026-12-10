import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,r as n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-CKCoB65E.js";import{c as o,d as s,i as c,l,o as u}from"./with-widget-canvas-GYfvcJZz.js";import{r as d}from"./context-CCSOLDMa.js";import{B as f,F as p,I as m,R as h,U as g,_,t as v,z as y}from"./reports-CVkmSp3L.js";import{n as b,t as x}from"./report-metric-chart-BW-tyZL1.js";function S({chartType:e}){let{reportParams:n}=d();return(0,w.jsx)(x,{report:_(n),chartType:e,field:`total_items`,label:t(`Items sold`,`jetpack-woocommerce-stats-pkg`),countLabel:T,dataFormat:{type:`number`},errorText:t(`We couldn't load items sold. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`)})}function C({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(S,{chartType:e.chartType})})}var w,T;function E(){return(E=e((()=>{p(),r(),b(),v(),w=i(),T=e=>n(`%s Item`,`%s Items`,e,`jetpack-woocommerce-stats-pkg`)})))()}var D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{D=`woocommerce-analytics/items-sold`,O=`jpa/chart-line`,k=`Items sold`,A=`Track how many items your store sells over time, to see which periods move the most stock.`,j={content:`Track how many items your store sells over time, to see which periods move the most stock.`},M=`orders`,N=`framed`,P=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],F=`jetpack-woocommerce-stats-pkg`,I={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,attributes:P,textdomain:F}})))()}function R({withComparison:e,chartType:t}){return(0,z.jsx)(C,{attributes:{reportParams:h({withComparison:e}),chartType:t}})}function ee({withComparison:e,chartType:t,...n}){return(0,z.jsx)(l,{...n,widgetType:H,renderModule:B,renderComponent:C,attributes:{reportParams:h({withComparison:e}),chartType:t}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),E(),L(),z=i(),g(),B=`storybook/items-sold`,V=y.ordersByDate,H=u(I),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the series is drawn.`}},W={title:`Packages/WooCommerce Stats/Widgets/ItemsSold`,component:C,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Items sold" widget. Charts the number of items sold per interval from the store orders report, with an optional previous-period comparison.`}}}},G={render:R,args:{withComparison:!1,chartType:`line`},decorators:[c]},K={render:R,args:{withComparison:!0,chartType:`line`},decorators:[c]},q={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],...f(V,`loading`)},J={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],...f(V,`empty`)},Y={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],...f(V,`error`)},X={render:R,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[c],...f(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(ee,{...e}),args:{...o,withComparison:!0,chartType:`line`},argTypes:{...s,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderItemsSoldWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};