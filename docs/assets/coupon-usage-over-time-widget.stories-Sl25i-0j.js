import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-lQNpP5XF.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-Cq4J_blx.js";import{A as f,F as p,G as m,I as h,L as g,R as _,V as v,t as y}from"./reports-TAZrKGMQ.js";import{t as b}from"./describe-error-B09sPGBG.js";import{t as ee}from"./donut-C0CKLHdr.js";import{r as te}from"./context-CCSOLDMa.js";function ne(){let{reportParams:e}=te(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=f(e),d=t.data?.summary,p=r.data?.summary,m=(0,S.useMemo)(()=>d?[{label:n(`With coupons`,`jetpack-woocommerce-stats-pkg`),value:d.sales_with_coupon,previousValue:p?.sales_with_coupon},{label:n(`No coupons`,`jetpack-woocommerce-stats-pkg`),value:d.sales_without_coupon,previousValue:p?.sales_without_coupon}]:[],[d,p]);return(0,C.jsx)(ee,{segments:m,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:b(l,{retryDescription:n(`We couldn't load coupon data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:w})}function x({attributes:e={}}){return(0,C.jsx)(a,{attributes:e,children:(0,C.jsx)(ne,{})})}var S,C,w;function T(){return(T=e((()=>{p(),r(),S=t(),y(),C=i(),w={type:`currency`,options:{useMultipliers:!0}}})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/coupon-usage-over-time`,D=`jpa/chart-bar`,O=`Coupon usage over time`,k=`Coupon usage over the selected time period.`,A={content:`Track how effective your discounts and promotions have been over a set period of time.`},j=`coupons`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(x,{attributes:{reportParams:m({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:x,attributes:{reportParams:m({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,v(),B=`storybook/coupon-usage-over-time`,V=g.couponsByDate,H=l(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/CouponUsageOverTime`,component:x,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Coupon usage over time" widget. Splits the sales of the period between orders that used a coupon and orders that did not, as a ring with the total in its center, with an optional previous-period delta per segment.`}}}},G={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`With coupons`)).toBeVisible(),await z(await t.findByText(`No coupons`)).toBeVisible(),await z(await t.findByText(`$28.5K`)).toBeVisible(),await z(await t.findByText(`$45.3K`)).toBeVisible()}},K={render:I,args:{withComparison:!0},decorators:[c]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],..._(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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