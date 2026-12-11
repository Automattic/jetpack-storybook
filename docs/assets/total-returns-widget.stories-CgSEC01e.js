import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-lQNpP5XF.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-Cq4J_blx.js";import{F as f,G as p,I as m,L as ee,R as h,V as te,_ as ne,t as re}from"./reports-TAZrKGMQ.js";import{t as g}from"./describe-error-B09sPGBG.js";import{r as _}from"./context-CCSOLDMa.js";import{t as v}from"./columns-By7jz_1z.js";function y(){let{reportParams:e}=_(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=ne(e),d=t.data?.summary,f=r.data?.summary,p=(0,x.useMemo)(()=>d&&!d.refunds&&!f?.refunds?[]:[{label:n(`Total sales`,`jetpack-woocommerce-stats-pkg`),value:d?w(d):0,previousValue:f?w(f):void 0},{label:n(`Refunds`,`jetpack-woocommerce-stats-pkg`),value:d?.refunds??0,previousValue:f?.refunds}],[d,f]);return(0,S.jsx)(v,{columns:p,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:g(l,{retryDescription:n(`We couldn't load returns data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:C})}function b({attributes:e={}}){return(0,S.jsx)(a,{attributes:e,children:(0,S.jsx)(y,{})})}var x,S,C,w;function T(){return(T=e((()=>{f(),r(),x=t(),re(),S=i(),C={type:`currency`,options:{useMultipliers:!0}},w=e=>Math.max(0,(e.total_sales??0)-(e.refunds??0))})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/total-returns`,D=`jpa/chart-bar`,O=`Total returns`,k=`Shows refunds and net sales over the selected time period.`,A={content:`Total value of returns issued for physical products over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(b,{attributes:{reportParams:p({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:b,attributes:{reportParams:p({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,te(),B=`storybook/total-returns`,V=ee.ordersByDate,H=l(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/TotalReturns`,component:b,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Total returns" widget. Sets refunds beside the sales net of them, as one column each, with an optional previous-period column beside it. It reads the store orders report, and a period with no refunds shows the empty state.`}}}},G={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`Total sales`)).toBeVisible(),await z(await t.findByText(`Refunds`)).toBeVisible(),await z(await t.findByText(`80K`)).toBeVisible()}},K={render:I,args:{withComparison:!0},decorators:[c]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...h(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};