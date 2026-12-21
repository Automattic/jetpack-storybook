import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{G as f,K as p,W as m,X as h,Z as g,et as _,o as ee,q as v,t as te,y as ne}from"./reports-DoGV5bix.js";import{t as re}from"./describe-error-D0-2ObZQ.js";import{r as ie}from"./context-CCSOLDMa.js";import{t as ae}from"./columns-q1s22_lt.js";import{n as oe,t as se}from"./report-availability-My0Oq2jK.js";function ce(){let{reportParams:e}=ie(),t=ne(e,ee),{primary:r,comparison:i,hasComparison:a,isLoading:o,isFetching:s,hasData:c,isError:l,error:u,refetch:d}=t,{isRefused:f,unavailable:p}=se(t,C),m=!!p,h=r.data?.summary,g=i.data?.summary,_=(0,b.useMemo)(()=>m||h&&!h.refunds&&!g?.refunds?[]:[{label:n(`Total sales`,`jetpack-woocommerce-stats-pkg`),value:h?w(h):0,previousValue:g?w(g):void 0},{label:n(`Refunds`,`jetpack-woocommerce-stats-pkg`),value:h?.refunds??0,previousValue:g?.refunds}],[m,h,g]);return(0,x.jsx)(ae,{columns:_,status:{isLoading:o,isFetching:s,isError:l&&!c&&!f,hasComparison:a,refetch:d},error:re(u,{retryDescription:n(`We couldn't load returns data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:d}),empty:p,format:S})}function y({attributes:e={}}){return(0,x.jsx)(a,{attributes:e,children:(0,x.jsx)(ce,{})})}var b,x,S,C,w;function T(){return(T=e((()=>{m(),r(),b=t(),oe(),te(),x=i(),S={type:`currency`,options:{useMultipliers:!0}},C=[`total_sales`,`refunds`],w=e=>Math.max(0,(e.total_sales??0)-(e.refunds??0))})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/total-returns`,D=`jpa/chart-bar`,O=`Total returns`,k=`Shows refunds and net sales over the selected time period.`,A={content:`Total value of returns issued for physical products over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,L.jsx)(y,{attributes:{reportParams:_({withComparison:e})}})}function le({withComparison:e,...t}){return(0,L.jsx)(d,{...t,widgetType:V,renderModule:z,renderComponent:y,attributes:{reportParams:_({withComparison:e})}})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),T(),F(),L=i(),{expect:R}=__STORYBOOK_MODULE_TEST__,h(),z=`storybook/total-returns`,B=p.ordersByDate,V=l(P),H={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},U={title:`Packages/WooCommerce Stats/Widgets/TotalReturns`,component:y,tags:[`autodocs`,`mocked-site`],beforeEach:g,argTypes:H,parameters:{docs:{description:{component:`The "Total returns" widget. Sets refunds beside the sales net of them, as one column each, with an optional previous-period column beside it. It reads the store orders report, and a period with no refunds shows the empty state.`}}}},W={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await R(await t.findByText(`Total sales`)).toBeVisible(),await R(await t.findByText(`Refunds`)).toBeVisible(),await R(await t.findByText(`80K`)).toBeVisible()}},G={render:I,args:{withComparison:!0},decorators:[c]},K={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`loading`)},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`empty`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`error`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`error-retryable`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(B,`needs-connection`)},Z={tags:[`widget-dashboard`],render:e=>(0,L.jsx)(le,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...H}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`NeedsConnection`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'loading')
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'empty')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'error-retryable')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderTotalReturnsWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(ORDERS_REPORT_PATH, 'needs-connection')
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{W as Default,q as Empty,Y as ErrorRetryable,J as ErrorState,K as Loading,X as NeedsConnection,Z as WidgetDashboardWithWidget,G as WithComparison,Q as __namedExportsOrder,U as default};