import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-DdlGHo5n.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-BvTo_s7V.js";import{B as f,G as p,H as m,M as ee,V as h,Y as g,t as te,z as _}from"./reports-CKjCpF1_.js";import{t as v}from"./describe-error-PDNJ_O5D.js";import{t as y}from"./donut-Bu9h-d3L.js";import{r as b}from"./context-CCSOLDMa.js";function x(){let{reportParams:e}=b(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=ee(e),d=t.data?.summary,f=r.data?.summary,p=(0,C.useMemo)(()=>d?[{label:n(`With coupons`,`jetpack-woocommerce-stats-pkg`),value:d.sales_with_coupon,previousValue:f?.sales_with_coupon},{label:n(`No coupons`,`jetpack-woocommerce-stats-pkg`),value:d.sales_without_coupon,previousValue:f?.sales_without_coupon}]:[],[d,f]);return(0,w.jsx)(y,{segments:p,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:v(l,{retryDescription:n(`We couldn't load coupon data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:T})}function S({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w,T;function E(){return(E=e((()=>{_(),r(),C=t(),te(),w=i(),T={type:`currency`,options:{useMultipliers:!0}}})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=`woocommerce-analytics/coupon-usage-over-time`,O=`jpa/chart-bar`,k=`Coupon usage over time`,A=`Coupon usage over the selected time period.`,j={content:`Track how effective your discounts and promotions have been over a set period of time.`},M=`coupons`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}})))()}function L({withComparison:e}){return(0,R.jsx)(S,{attributes:{reportParams:g({withComparison:e})}})}function ne({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:g({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),E(),I(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,p(),B=`storybook/coupon-usage-over-time`,V=h.couponsByDate,H=l(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/CouponUsageOverTime`,component:S,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Coupon usage over time" widget. Splits the sales of the period between orders that used a coupon and orders that did not, as a ring with the total in its center, with an optional previous-period delta per segment.`}}}},G={render:L,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`With coupons`)).toBeVisible(),await z(await t.findByText(`No coupons`)).toBeVisible(),await z(await t.findByText(`$28.5K`)).toBeVisible(),await z(await t.findByText(`$45.3K`)).toBeVisible()}},K={render:L,args:{withComparison:!0},decorators:[c]},q={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`loading`)},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`empty`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`error`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...m(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(ne,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('With coupons')).toBeVisible();
    await expect(await canvas.findByText('No coupons')).toBeVisible();
    await expect(await canvas.findByText('$28.5K')).toBeVisible();
    await expect(await canvas.findByText('$45.3K')).toBeVisible();
  }
}`,...G.parameters?.docs?.source},description:{story:`The legend is drawn only once the report has sales: the skeleton and the empty state carry none.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <CouponUsageOverTimeDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};