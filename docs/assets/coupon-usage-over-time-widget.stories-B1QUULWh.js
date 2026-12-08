import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qt as ee,R as o,W as s}from"./charts-provider-Dl9pLrO_.js";import{t as c}from"./donut-BBWVw4cc.js";import{a as l,c as u,d,i as f,l as p,o as m}from"./with-widget-canvas-DNoTGpym.js";import{A as te,B as h,F as g,I as _,R as v,U as ne,t as y,z as b}from"./reports-t6AgIBSa.js";function x(){let{reportParams:e}=s(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:o,hasData:l,isError:u,error:d,refetch:f}=te(e),p=t.data?.summary,m=n.data?.summary;return(0,w.jsx)(c,{segments:(0,C.useMemo)(()=>p?[{label:r(`With coupons`,`jetpack-woocommerce-stats-pkg`),value:p.sales_with_coupon,previousValue:m?.sales_with_coupon},{label:r(`No coupons`,`jetpack-woocommerce-stats-pkg`),value:p.sales_without_coupon,previousValue:m?.sales_without_coupon}]:[],[p,m]),status:{isLoading:a,isFetching:o,isError:u&&!l,hasComparison:i,refetch:f},error:ee(d,{retryDescription:r(`We couldn't load coupon data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:f}),format:T})}function S({attributes:e={}}){return(0,w.jsx)(o,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w,T,E=e((()=>{g(),i(),C=t(n(),1),y(),w=a(),T={type:`currency`,options:{useMultipliers:!0}}})),D,O,k,A,j,M,N,P,F,I=e((()=>{D=`woocommerce-analytics/coupon-usage-over-time`,O=`jpa/chart-bar`,k=`Coupon usage over time`,A=`Coupon usage over the selected time period.`,j={content:`Track how effective your discounts and promotions have been over a set period of time.`},M=`coupons`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}}));function L({withComparison:e}){return(0,z.jsx)(S,{attributes:{reportParams:v({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(p,{...t,widgetType:U,renderModule:V,renderComponent:S,attributes:{reportParams:v({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{_(),E(),I(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,ne(),V=`storybook/coupon-usage-over-time`,H=b.couponsByDate,U=m(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/CouponUsageOverTime`,component:S,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Coupon usage over time" widget. Splits the sales of the period between orders that used a coupon and orders that did not, as a ring with the total in its center, with an optional previous-period delta per segment.`}}}},K={render:L,args:{withComparison:!1},decorators:[f],play:async({canvasElement:e})=>{let t=l(e);await B(await t.findByText(`With coupons`)).toBeVisible(),await B(await t.findByText(`No coupons`)).toBeVisible(),await B(await t.findByText(`$28.5K`)).toBeVisible(),await B(await t.findByText(`$45.3K`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[f]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...u,withComparison:!0},argTypes:{...d,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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