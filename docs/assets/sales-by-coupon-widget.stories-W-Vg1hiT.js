import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{R as o,q as s,tn as ee}from"./charts-provider-QfYJWcn6.js";import{t as c}from"./columns-Dz_pIBfG.js";import{a as l,c as u,d,i as f,l as p,o as m}from"./with-widget-canvas-BuRV9z-6.js";import{B as h,F as g,I as te,O as _,R as v,U as y,t as b,z as ne}from"./reports-DbPTqOd0.js";function x(e,t,n,i){if(!e?.length)return[];let a=new Map((t??[]).map(e=>[e.coupon_code,e.total_sales])),o=e.slice(0,n).map(e=>({label:e.coupon_code,value:e.total_sales,previousValue:t?a.get(e.coupon_code)??0:void 0}));return e.length>n&&i&&o.push({label:r(`Other`,`jetpack-woocommerce-stats-pkg`),value:i.value,previousValue:t?i.previousValue:void 0}),o}var re=e((()=>{i()}));function ie(){let{reportParams:e}=s(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:o,hasData:l,isError:u,error:d,refetch:f}=_(e),p=(0,C.useMemo)(()=>(t.data?.data??[]).slice(0,E).map(e=>e.coupon_code),[t.data]),m=(t.data?.data?.length??0)>E,h=_((0,C.useMemo)(()=>({...e,filters:[...e.filters??[],{key:`coupon_code`,value:p,compare:`NOT IN`}]}),[e,p]),{enabled:m});return(0,w.jsx)(c,{columns:(0,C.useMemo)(()=>x(t.data?.data,n.data?.data,E,h.primary.data?{value:h.primary.data.summary.total_sales,previousValue:h.comparison.data?.summary.total_sales}:void 0),[t.data,n.data,h.primary.data,h.comparison.data]),status:{isLoading:a||m&&h.isLoading,isFetching:o||h.isFetching,isError:u&&!l,hasComparison:i,refetch:f},error:ee(d,{retryDescription:r(`We couldn't load coupon sales data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:f}),format:T})}function S({attributes:e={}}){return(0,w.jsx)(o,{attributes:e,children:(0,w.jsx)(ie,{})})}var C,w,T,E,D=e((()=>{g(),i(),C=t(n(),1),b(),re(),w=a(),T={type:`currency`,options:{useMultipliers:!0}},E=3})),O,k,A,j,M,N,P,F,I,L=e((()=>{O=`woocommerce-analytics/sales-by-coupon`,k=`jpa/chart-bar`,A=`Sales by coupon`,j=`Shows the top coupon codes by order revenue over the selected time period.`,M={content:`Revenue from physical product sales using coupons over the selected time period.`},N=`store`,P=`framed`,F=`jetpack-woocommerce-stats-pkg`,I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,textdomain:F}}));function R({withComparison:e}){return(0,z.jsx)(S,{attributes:{reportParams:v({withComparison:e})}})}function ae({withComparison:e,...t}){return(0,z.jsx)(p,{...t,widgetType:U,renderModule:V,renderComponent:S,attributes:{reportParams:v({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{te(),D(),L(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,y(),V=`storybook/sales-by-coupon`,H=ne.coupons,U=m(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/SalesByCoupon`,component:S,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Sales by coupon" widget. Charts the sales of the top three coupons of the period as one column each, sums the remaining coupons into an "Other" column, and draws an optional previous-period column beside each.`}}}},K={render:R,args:{withComparison:!1},decorators:[f],play:async({canvasElement:e})=>{let t=l(e);await B(await t.findByText(`welcome10`)).toBeVisible(),await B(await t.findByText(`autumn20`)).toBeVisible(),await B(await t.findByText(`freeship`)).toBeVisible(),await B(await t.findByText(`Other`)).toBeVisible(),B(t.queryByText(`vip15`)).toBeNull()}},q={render:R,args:{withComparison:!0},decorators:[f]},J={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`loading`)},Y={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`empty`)},X={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`error`)},Z={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...h(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(ae,{...e}),args:{...u,withComparison:!0},argTypes:{...d,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`The mock ranks six coupons, so the fourth and later ones are charted only as "Other".`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderSalesByCouponWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(COUPONS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};