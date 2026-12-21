import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bh31N8fC.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BQjMREwU.js";import{A as f,G as p,K as m,W as h,X as g,Z as ee,et as _,q as v,t as te}from"./reports-HoTFEp92.js";import{t as ne}from"./describe-error-D1TehpJo.js";import{r as re}from"./context-CCSOLDMa.js";import{t as y}from"./columns-q1s22_lt.js";function ie(e,t,r,i){if(!e?.length)return[];let a=new Map((t??[]).map(e=>[e.coupon_code,e.total_sales])),o=e.slice(0,r).map(e=>({label:e.coupon_code,value:e.total_sales,previousValue:t?a.get(e.coupon_code)??0:void 0}));return e.length>r&&i&&o.push({label:n(`Other`,`jetpack-woocommerce-stats-pkg`),value:i.value,previousValue:t?i.previousValue:void 0}),o}function b(){return(b=e((()=>{r()})))()}function ae(){let{reportParams:e}=re(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=f(e),d=(0,S.useMemo)(()=>(t.data?.data??[]).slice(0,T).map(e=>e.coupon_code),[t.data]),p=(t.data?.data?.length??0)>T,m=(0,S.useMemo)(()=>({...e,filters:[...e.filters??[],{key:`coupon_code`,value:d,compare:`NOT IN`}]}),[e,d]),h=f(m,{enabled:p}),g=(0,S.useMemo)(()=>ie(t.data?.data,r.data?.data,T,h.primary.data?{value:h.primary.data.summary.total_sales,previousValue:h.comparison.data?.summary.total_sales}:void 0),[t.data,r.data,h.primary.data,h.comparison.data]);return(0,C.jsx)(y,{columns:g,status:{isLoading:a||p&&h.isLoading,isFetching:o||h.isFetching,isError:c&&!s,hasComparison:i,refetch:u},error:ne(l,{retryDescription:n(`We couldn't load coupon sales data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:w})}function x({attributes:e={}}){return(0,C.jsx)(a,{attributes:e,children:(0,C.jsx)(ae,{})})}var S,C,w,T;function E(){return(E=e((()=>{h(),r(),S=t(),te(),b(),C=i(),w={type:`currency`,options:{useMultipliers:!0}},T=3})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=`woocommerce-analytics/sales-by-coupon`,O=`jpa/chart-bar`,k=`Sales by coupon`,A=`Shows the top coupon codes by order revenue over the selected time period.`,j={content:`Revenue from physical product sales using coupons over the selected time period.`},M=`store`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}})))()}function L({withComparison:e}){return(0,R.jsx)(x,{attributes:{reportParams:_({withComparison:e})}})}function oe({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:_({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),E(),I(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,g(),B=`storybook/sales-by-coupon`,V=m.coupons,H=l(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/SalesByCoupon`,component:x,tags:[`autodocs`,`mocked-site`],beforeEach:ee,argTypes:U,parameters:{docs:{description:{component:`The "Sales by coupon" widget. Charts the sales of the top three coupons of the period as one column each, sums the remaining coupons into an "Other" column, and draws an optional previous-period column beside each.`}}}},G={render:L,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`welcome10`)).toBeVisible(),await z(await t.findByText(`autumn20`)).toBeVisible(),await z(await t.findByText(`freeship`)).toBeVisible(),await z(await t.findByText(`Other`)).toBeVisible(),z(t.queryByText(`vip15`)).toBeNull()}},K={render:L,args:{withComparison:!0},decorators:[c]},q={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`loading`)},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`empty`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`error`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...v(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(oe,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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