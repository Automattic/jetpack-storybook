import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-lQNpP5XF.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-Cq4J_blx.js";import{F as f,G as p,I as m,L as h,O as g,R as _,V as v,t as ee}from"./reports-TAZrKGMQ.js";import{t as te}from"./describe-error-B09sPGBG.js";import{r as ne}from"./context-CCSOLDMa.js";import{t as re}from"./columns-By7jz_1z.js";function ie(e,t,r,i){if(!e?.length)return[];let a=new Map((t??[]).map(e=>[e.coupon_code,e.total_sales])),o=e.slice(0,r).map(e=>({label:e.coupon_code,value:e.total_sales,previousValue:t?a.get(e.coupon_code)??0:void 0}));return e.length>r&&i&&o.push({label:n(`Other`,`jetpack-woocommerce-stats-pkg`),value:i.value,previousValue:t?i.previousValue:void 0}),o}function y(){return(y=e((()=>{r()})))()}function ae(){let{reportParams:e}=ne(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=g(e),d=(0,x.useMemo)(()=>(t.data?.data??[]).slice(0,w).map(e=>e.coupon_code),[t.data]),f=(t.data?.data?.length??0)>w,p=(0,x.useMemo)(()=>({...e,filters:[...e.filters??[],{key:`coupon_code`,value:d,compare:`NOT IN`}]}),[e,d]),m=g(p,{enabled:f}),h=(0,x.useMemo)(()=>ie(t.data?.data,r.data?.data,w,m.primary.data?{value:m.primary.data.summary.total_sales,previousValue:m.comparison.data?.summary.total_sales}:void 0),[t.data,r.data,m.primary.data,m.comparison.data]);return(0,S.jsx)(re,{columns:h,status:{isLoading:a||f&&m.isLoading,isFetching:o||m.isFetching,isError:c&&!s,hasComparison:i,refetch:u},error:te(l,{retryDescription:n(`We couldn't load coupon sales data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:C})}function b({attributes:e={}}){return(0,S.jsx)(a,{attributes:e,children:(0,S.jsx)(ae,{})})}var x,S,C,w;function T(){return(T=e((()=>{f(),r(),x=t(),ee(),y(),S=i(),C={type:`currency`,options:{useMultipliers:!0}},w=3})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/sales-by-coupon`,D=`jpa/chart-bar`,O=`Sales by coupon`,k=`Shows the top coupon codes by order revenue over the selected time period.`,A={content:`Revenue from physical product sales using coupons over the selected time period.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(b,{attributes:{reportParams:p({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:b,attributes:{reportParams:p({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,v(),B=`storybook/sales-by-coupon`,V=h.coupons,H=l(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/SalesByCoupon`,component:b,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Sales by coupon" widget. Charts the sales of the top three coupons of the period as one column each, sums the remaining coupons into an "Other" column, and draws an optional previous-period column beside each.`}}}},G={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`welcome10`)).toBeVisible(),await z(await t.findByText(`autumn20`)).toBeVisible(),await z(await t.findByText(`freeship`)).toBeVisible(),await z(await t.findByText(`Other`)).toBeVisible(),z(t.queryByText(`vip15`)).toBeNull()}},K={render:I,args:{withComparison:!0},decorators:[c]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('welcome10')).toBeVisible();
    await expect(await canvas.findByText('autumn20')).toBeVisible();
    await expect(await canvas.findByText('freeship')).toBeVisible();
    await expect(await canvas.findByText('Other')).toBeVisible();
    expect(canvas.queryByText('vip15')).toBeNull();
  }
}`,...G.parameters?.docs?.source},description:{story:`The mock ranks six coupons, so the fourth and later ones are charted only as "Other".`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <SalesByCouponDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};