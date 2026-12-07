import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{R as o,q as s,tn as ee}from"./charts-provider-wYOXbHcO.js";import{t as te}from"./columns-BeR-7kcD.js";import{a as c,c as l,d as u,i as d,l as f,o as p}from"./with-widget-canvas-BLFy-QNe.js";import{F as m,I as h,M as g,P as _,R as ne,j as v,t as y,w as b}from"./reports-fbVlEtq-.js";function re(e,t,n,i){if(!e?.length)return[];let a=new Map((t??[]).map(e=>[e.coupon_code,e.total_sales])),o=e.slice(0,n).map(e=>({label:e.coupon_code,value:e.total_sales,previousValue:t?a.get(e.coupon_code)??0:void 0}));return e.length>n&&i&&o.push({label:r(`Other`,`jetpack-woocommerce-stats-pkg`),value:i.value,previousValue:t?i.previousValue:void 0}),o}var ie=e((()=>{i()}));function ae(){let{reportParams:e}=s(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:o,hasData:c,isError:l,error:u,refetch:d}=b(e),f=(0,S.useMemo)(()=>(t.data?.data??[]).slice(0,T).map(e=>e.coupon_code),[t.data]),p=(t.data?.data?.length??0)>T,m=b((0,S.useMemo)(()=>({...e,filters:[...e.filters??[],{key:`coupon_code`,value:f,compare:`NOT IN`}]}),[e,f]),{enabled:p});return(0,C.jsx)(te,{columns:(0,S.useMemo)(()=>re(t.data?.data,n.data?.data,T,m.primary.data?{value:m.primary.data.summary.total_sales,previousValue:m.comparison.data?.summary.total_sales}:void 0),[t.data,n.data,m.primary.data,m.comparison.data]),status:{isLoading:a||p&&m.isLoading,isFetching:o||m.isFetching,isError:l&&!c,hasComparison:i,refetch:d},error:ee(u,{retryDescription:r(`We couldn't load coupon sales data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:d}),format:w})}function x({attributes:e={}}){return(0,C.jsx)(o,{attributes:e,children:(0,C.jsx)(ae,{})})}var S,C,w,T,E=e((()=>{v(),i(),S=t(n(),1),y(),ie(),C=a(),w={type:`currency`,options:{useMultipliers:!0}},T=3})),D,O,k,A,j,M,N,P,F,I=e((()=>{D=`woocommerce-analytics/sales-by-coupon`,O=`jpa/chart-bar`,k=`Sales by coupon`,A=`Shows the top coupon codes by order revenue over the selected time period.`,j={content:`Revenue from physical product sales using coupons over the selected time period.`},M=`store`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}}));function L({withComparison:e}){return(0,z.jsx)(x,{attributes:{reportParams:_({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(f,{...t,widgetType:U,renderModule:V,renderComponent:x,attributes:{reportParams:_({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{g(),E(),I(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,ne(),V=`storybook/sales-by-coupon`,H=m.coupons,U=p(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/SalesByCoupon`,component:x,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Sales by coupon" widget. Charts the sales of the top three coupons of the period as one column each, sums the remaining coupons into an "Other" column, and draws an optional previous-period column beside each.`}}}},K={render:L,args:{withComparison:!1},decorators:[d],play:async({canvasElement:e})=>{let t=c(e);await B(await t.findByText(`welcome10`)).toBeVisible(),await B(await t.findByText(`autumn20`)).toBeVisible(),await B(await t.findByText(`freeship`)).toBeVisible(),await B(await t.findByText(`Other`)).toBeVisible(),B(t.queryByText(`vip15`)).toBeNull()}},q={render:L,args:{withComparison:!0},decorators:[d]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[d],...h(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[d],...h(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[d],...h(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[d],...h(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...l,withComparison:!0},argTypes:{...u,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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