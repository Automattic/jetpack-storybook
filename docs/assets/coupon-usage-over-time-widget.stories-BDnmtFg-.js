import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{R as o,q as s,tn as c}from"./charts-provider-CtjYU75v.js";import{t as l}from"./donut-WOVqLDzM.js";import{a as u,c as d,d as f,i as p,l as m,o as h}from"./with-widget-canvas-Dlpyu1RH.js";import{A as ee,E as te,I as g,M as _,N as v,P as y,k as b,t as x}from"./reports-Cguc5Jcx.js";function S(){let{reportParams:e}=s(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:o,hasData:u,isError:d,error:f,refetch:p}=te(e),m=t.data?.summary,h=n.data?.summary;return(0,T.jsx)(l,{segments:(0,w.useMemo)(()=>m?[{label:r(`With coupons`,`jetpack-woocommerce-stats-pkg`),value:m.sales_with_coupon,previousValue:h?.sales_with_coupon},{label:r(`No coupons`,`jetpack-woocommerce-stats-pkg`),value:m.sales_without_coupon,previousValue:h?.sales_without_coupon}]:[],[m,h]),status:{isLoading:a,isFetching:o,isError:d&&!u,hasComparison:i,refetch:p},error:c(f,{retryDescription:r(`We couldn't load coupon data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p}),format:E})}function C({attributes:e={}}){return(0,T.jsx)(o,{attributes:e,children:(0,T.jsx)(S,{})})}var w,T,E,ne=e((()=>{b(),i(),w=t(n(),1),x(),T=a(),E={type:`currency`,options:{useMultipliers:!0}}})),D,O,k,A,j,M,N,P,F,I=e((()=>{D=`woocommerce-analytics/coupon-usage-over-time`,O=`jpa/chart-bar`,k=`Coupon usage over time`,A=`Coupon usage over the selected time period.`,j={content:`Track how effective your discounts and promotions have been over a set period of time.`},M=`coupons`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}}));function L({withComparison:e}){return(0,z.jsx)(C,{attributes:{reportParams:_({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(m,{...t,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:_({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{ee(),ne(),I(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,g(),V=`storybook/coupon-usage-over-time`,H=v.couponsByDate,U=h(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/CouponUsageOverTime`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Coupon usage over time" widget. Splits the sales of the period between orders that used a coupon and orders that did not, as a ring with the total in its center, with an optional previous-period delta per segment.`}}}},K={render:L,args:{withComparison:!1},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await B(await t.findByText(`With coupons`)).toBeVisible(),await B(await t.findByText(`No coupons`)).toBeVisible(),await B(await t.findByText(`$28.5K`)).toBeVisible(),await B(await t.findByText(`$45.3K`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[p]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...y(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...y(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...y(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...y(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...d,withComparison:!0},argTypes:{...f,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`The legend is drawn only once the report has sales: the skeleton and the empty state carry none.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderCouponUsageOverTimeWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPON_USAGE_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};