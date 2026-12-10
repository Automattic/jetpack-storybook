import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qt as o,R as s,W as c}from"./charts-provider-D7Fo4OfY.js";import{t as l}from"./columns-BMO7vIzZ.js";import{a as u,c as d,d as f,i as p,l as m,o as h}from"./with-widget-canvas-BjnJRkIm.js";import{B as g,F as _,I as v,R as y,U as b,_ as ee,t as te,z as ne}from"./reports-DfDjJGGf.js";function x(){let{reportParams:e}=c(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:s,hasData:u,isError:d,error:f,refetch:p}=ee(e),m=t.data?.summary,h=n.data?.summary;return(0,w.jsx)(l,{columns:(0,C.useMemo)(()=>m&&!m.refunds&&!h?.refunds?[]:[{label:r(`Total sales`,`jetpack-woocommerce-stats-pkg`),value:m?E(m):0,previousValue:h?E(h):void 0},{label:r(`Refunds`,`jetpack-woocommerce-stats-pkg`),value:m?.refunds??0,previousValue:h?.refunds}],[m,h]),status:{isLoading:a,isFetching:s,isError:d&&!u,hasComparison:i,refetch:p},error:o(f,{retryDescription:r(`We couldn't load returns data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p}),format:T})}function S({attributes:e={}}){return(0,w.jsx)(s,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w,T,E,D=e((()=>{_(),i(),C=t(n(),1),te(),w=a(),T={type:`currency`,options:{useMultipliers:!0}},E=e=>Math.max(0,(e.total_sales??0)-(e.refunds??0))})),O,k,A,j,M,N,P,F,I,L=e((()=>{O=`woocommerce-analytics/total-returns`,k=`jpa/chart-bar`,A=`Total returns`,j=`Shows refunds and net sales over the selected time period.`,M={content:`Total value of returns issued for physical products over the selected time period.`},N=`store`,P=`framed`,F=`jetpack-woocommerce-stats-pkg`,I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,textdomain:F}}));function R({withComparison:e}){return(0,z.jsx)(S,{attributes:{reportParams:y({withComparison:e})}})}function re({withComparison:e,...t}){return(0,z.jsx)(m,{...t,widgetType:U,renderModule:V,renderComponent:S,attributes:{reportParams:y({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{v(),D(),L(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,b(),V=`storybook/total-returns`,H=ne.ordersByDate,U=h(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/TotalReturns`,component:S,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Total returns" widget. Sets refunds beside the sales net of them, as one column each, with an optional previous-period column beside it. It reads the store orders report, and a period with no refunds shows the empty state.`}}}},K={render:R,args:{withComparison:!1},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await B(await t.findByText(`Total sales`)).toBeVisible(),await B(await t.findByText(`Refunds`)).toBeVisible(),await B(await t.findByText(`80K`)).toBeVisible()}},q={render:R,args:{withComparison:!0},decorators:[p]},J={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`loading`)},Y={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`empty`)},X={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error`)},Z={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(re,{...e}),args:{...d,withComparison:!0},argTypes:{...f,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Total sales')).toBeVisible();
    await expect(await canvas.findByText('Refunds')).toBeVisible();
    // The axis reaches this tick only at the whole store's sales: a scaled or empty report stops short.
    await expect(await canvas.findByText('80K')).toBeVisible();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <TotalReturnsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};