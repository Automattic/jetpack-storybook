import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-DGkGpeFC.js";import{l as a,r as o,t as s}from"./build-module-cyZ0d0nQ.js";import{t as c}from"./jsx-runtime-D5R6NvLm.js";import{u as l}from"./register-report-mocks-CKCoB65E.js";import{a as u,c as d,d as f,i as p,l as m,o as h}from"./with-widget-canvas-GYfvcJZz.js";import{t as g}from"./chart-empty-state-lYAcHR0h.js";import{t as ee}from"./describe-error-DsDtHj2-.js";import{t as te}from"./build-metric-tab-CNmGjQwn.js";import{t as ne}from"./widget-state-CfL6jLCV.js";import{r as re}from"./context-CCSOLDMa.js";import{n as ie}from"./use-open-chart-bucket-BtuByCwq.js";import{r as ae,t as oe}from"./metric-tabs-chart-skeleton-B5wUiLJy.js";import{E as se,F as ce,I as le,M as ue,R as _,U as de,V as v,_ as y,s as fe,t as pe,z as b}from"./reports-CVkmSp3L.js";var me,x;function he(){return(he=e((()=>{me=`_root_10isw_1`,x={root:me}})))()}var ge;function S(){return(S=e((()=>{ge=`jetpack.woocommerceStats.storePerformance.metrics`})))()}function _e(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id!==``&&(t.order===void 0||typeof t.order==`number`)&&typeof t.label==`string`&&typeof t.description==`string`&&typeof t.field==`string`&&typeof t.dataFormat==`object`&&t.dataFormat!==null&&typeof t.useReport==`function`&&(t.countLabel===void 0||typeof t.countLabel==`function`)&&(t.noDataLabel===void 0||typeof t.noDataLabel==`string`)}function ve(e){return e.order??2**53-1}function C(){let e=o(ge,T);if(!Array.isArray(e))return T;let t=new Set;return e.filter(e=>!_e(e)||t.has(e.id)?!1:(t.add(e.id),!0)).sort((e,t)=>ve(e)-ve(t))}var w,T;function E(){return(E=e((()=>{a(),i(),pe(),S(),w={type:`number`,options:{useMultipliers:!0,decimals:0}},T=[{id:`net-sales`,order:10,label:n(`Net sales`,`jetpack-woocommerce-stats-pkg`),description:n(`Monitor your total revenue — after any discounts, returns, or adjustments — over a set period of time.`,`jetpack-woocommerce-stats-pkg`),field:`orders_value_net`,dataFormat:{type:`currency`,options:{useMultipliers:!0}},useReport:y},{id:`orders`,order:20,label:n(`Orders`,`jetpack-woocommerce-stats-pkg`),description:n(`See a breakdown of when orders are placed to identify peak selling periods.`,`jetpack-woocommerce-stats-pkg`),field:`orders_no`,dataFormat:w,countLabel:e=>r(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`),useReport:y},{id:`visitors`,order:30,label:n(`Store visitors`,`jetpack-woocommerce-stats-pkg`),description:n(`Store visitors recorded through WooCommerce sessions. Jetpack Stats measures visitors separately, so totals may differ.`,`jetpack-woocommerce-stats-pkg`),field:`visitors`,dataFormat:w,countLabel:e=>r(`%s Store visitor`,`%s Store visitors`,e,`jetpack-woocommerce-stats-pkg`),useReport:fe},{id:`conversion-rate`,order:40,label:n(`Store conversion rate`,`jetpack-woocommerce-stats-pkg`),description:n(`Track your store's conversion funnel from sessions to completed orders.`,`jetpack-woocommerce-stats-pkg`),field:`conversion_rate`,dataFormat:{type:`percentage`,options:{decimals:1}},useReport:ue,noDataLabel:n(`No store sessions in this period.`,`jetpack-woocommerce-stats-pkg`)},{id:`customers`,order:50,label:n(`Customers`,`jetpack-woocommerce-stats-pkg`),description:n(`Track the total number of customers (new and returning) who placed orders during the selected time period.`,`jetpack-woocommerce-stats-pkg`),field:`customers`,dataFormat:w,countLabel:e=>r(`%s Customer`,`%s Customers`,e,`jetpack-woocommerce-stats-pkg`),useReport:se},{id:`items-sold`,order:60,label:n(`Items sold`,`jetpack-woocommerce-stats-pkg`),description:n(`Track how many items your store sells over time, to see which periods move the most stock.`,`jetpack-woocommerce-stats-pkg`),field:`total_items`,dataFormat:w,countLabel:e=>r(`%s Item`,`%s Items`,e,`jetpack-woocommerce-stats-pkg`),useReport:y}]})))()}function D(e){e===`jetpack.woocommerceStats.storePerformance.metrics`&&(j=void 0,A.forEach(e=>e()))}function ye(e){return A.add(e),()=>{A.delete(e)}}function be(){return j||=C()}function xe(){return(0,O.useSyncExternalStore)(ye,be)}var O,k,A,j;function M(){return(M=e((()=>{a(),O=t(),S(),E(),k=`jetpack-woocommerce-stats/store-performance`,A=new Set,s(`hookAdded`,k,D),s(`hookRemoved`,k,D)})))()}function Se({metric:e,params:t,onChange:n}){let{useReport:r}=e,i=r(t),{hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}=i,m=i.primary.data,h=i.comparison.data,g=(0,P.useMemo)(()=>({primary:m,comparison:h,hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}),[m,h,a,o,s,c,l,u,d,f,p]);return(0,P.useEffect)(()=>{n(e.id,g)},[e.id,n,g]),(0,P.useEffect)(()=>()=>n(e.id,null),[e.id,n]),null}function Ce({hiddenMetricIds:e,chartType:t}){let{reportParams:r}=re(),i=xe(),a=ie(r.interval),o=(0,P.useMemo)(()=>{let t=new Set(e);return i.filter(e=>!t.has(e.id))},[e,i]),[s,c]=(0,P.useState)({}),l=(0,P.useCallback)((e,t)=>{c(n=>{if(t===null){if(!(e in n))return n;let t={...n};return delete t[e],t}return n[e]===t?n:{...n,[e]:t}})},[]),u=(0,P.useMemo)(()=>o.map(e=>s[e.id]).filter(e=>e!==void 0),[o,s]),d=(0,P.useMemo)(()=>o.flatMap(e=>{let t=s[e.id];return t?[{...te({primary:t.primary,comparison:t.comparison,hasComparison:t.hasComparison,field:e.field,label:e.label,dataFormat:e.dataFormat,countLabel:e.countLabel,noDataLabel:e.noDataLabel,zone:t.timezone,periodStarts:t.periodStarts}),key:e.id,description:e.description}]:[]}),[o,s]),f=u.filter(e=>e.isError&&!e.hasData),p=(0,P.useCallback)(()=>Promise.all(u.map(e=>e.refetch())),[u]),m=f.map(e=>ee(e.error,{retryDescription:n(`We couldn't load store performance data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p})),h=m.find(e=>e.actions?.length)??m[0];return o.length===0?(0,F.jsx)(`div`,{className:x.root,children:(0,F.jsx)(g,{text:n(`Select at least one metric to display.`,`jetpack-woocommerce-stats-pkg`)})}):(0,F.jsxs)(`div`,{className:x.root,children:[o.map(e=>(0,F.jsx)(Se,{metric:e,params:r,onChange:l},e.id)),(0,F.jsx)(ne,{isLoading:u.length<o.length||u.some(e=>e.isLoading),isFetching:u.some(e=>e.isFetching),isError:f.length>0,error:h,renderLoading:(0,F.jsx)(oe,{}),children:(0,F.jsx)(ae,{metrics:d,chartType:t,dataFormat:I,groupLabel:n(`Store metric`,`jetpack-woocommerce-stats-pkg`),onDatumClick:a,empty:(0,F.jsx)(g,{})})})]})}function N({attributes:e={}}){return(0,F.jsx)(l,{attributes:e,children:(0,F.jsx)(Ce,{hiddenMetricIds:e.hiddenMetrics,chartType:e.chartType})})}var P,F,I;function L(){return(L=e((()=>{ce(),i(),P=t(),he(),M(),F=c(),I={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}function R(e){return e.map(e=>({value:e.id,label:e.label}))}function z(){return C().map(e=>e.id)}function we({item:e}){let t=new Set(e.hiddenMetrics??[]);return z().filter(e=>!t.has(e))}function Te({item:e,value:t}){let n=z(),r=new Set(t);return{hiddenMetrics:[...(e.hiddenMetrics??[]).filter(e=>!n.includes(e)),...n.filter(e=>!r.has(e))]}}var Ee;function De(){return(De=e((()=>{i(),E(),Ee={attributes:[{id:`hiddenMetrics`,label:n(`Metrics`,`jetpack-woocommerce-stats-pkg`),type:`jpa/array-checkbox`,relevance:`high`,elements:R(T),getElements:()=>Promise.resolve(R(C())),getValue:we,setValue:Te}]}})))()}var Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le;function Re(){return(Re=e((()=>{Oe=`woocommerce-analytics/store-performance`,ke=`jpa/store`,Ae=`Store performance`,je=`Shows key store performance metrics at a glance.`,Me={content:`Shows key store performance metrics at a glance.`},Ne=`store`,Pe=`framed`,Fe=[{id:`hiddenMetrics`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ie=`jetpack-woocommerce-stats-pkg`,Le={name:Oe,icon:ke,title:Ae,description:je,help:Me,category:Ne,presentation:Pe,attributes:Fe,textdomain:Ie}})))()}function B({withComparison:e,chartType:t}){return(0,V.jsx)(N,{attributes:{reportParams:_({withComparison:e}),chartType:t}})}function ze({withComparison:e,chartType:t,...n}){return(0,V.jsx)(m,{...n,widgetType:He,renderModule:Ve,renderComponent:N,attributes:{reportParams:_({withComparison:e}),chartType:t}})}var V,H,Be,Ve,U,He,W,G,K,q,J,Y,X,Z,Q,Ue;function $(){return($=e((()=>{le(),L(),De(),Re(),V=c(),{expect:H,within:Be}=__STORYBOOK_MODULE_TEST__,de(),Ve=`storybook/store-performance`,U=[b.customersByDate,b.ordersByDate,b.sessionsByConversionRate,b.sessionsByDate],He=h(Le,Ee),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the selected metric is drawn.`}},G={title:`Packages/WooCommerce Stats/Widgets/StorePerformance`,component:N,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Store performance" widget. Shows net sales, orders, store visitors, store conversion rate, customers and items sold as tabs over one chart of the selected metric per interval, from the orders-by-date, sessions-by-date, sessions-by-conversion-rate and customers-by-date reports, with an optional previous-period comparison.`}}}},K={render:B,args:{withComparison:!1,chartType:`line`},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await H(await t.findByText(`$76,657.87`)).toBeVisible()}},q={render:B,args:{withComparison:!0,chartType:`line`},decorators:[p]},J={render:B,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[p],...v(U,`loading`)},Y={render:B,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[p],...v(U,`empty`),play:async({canvasElement:e})=>{let t=u(e);await H(await t.findByText(/find results for this time period/)).toBeVisible()}},X={render:B,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[p],...v(U,`error`)},Z={render:B,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[p],...v(U,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(ze,{...e}),args:{...d,widgetWidth:3,withComparison:!0,chartType:`line`},argTypes:{...f,...W},play:async({canvasElement:e})=>{let t=Be(e);await H(await t.findByText(`1,804`)).toBeInTheDocument(),await H(t.getByText(`58,583`)).toBeInTheDocument(),await H(t.getByRole(`tab`,{name:/conversion rate/i})).toHaveTextContent(`2.2%`)}},Ue=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('$76,657.87')).toBeVisible();
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'empty'),
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText(/find results for this time period/)).toBeVisible();
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <StorePerformanceDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    // The dashboard gives this widget the full row, the width at which its metrics are tabs.
    widgetWidth: 3,
    withComparison: true,
    chartType: 'line'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // One figure from each report other than orders, which \`Default\` covers.
    await expect(await canvas.findByText('1,804')).toBeInTheDocument();
    await expect(canvas.getByText('58,583')).toBeInTheDocument();
    await expect(canvas.getByRole('tab', {
      name: /conversion rate/i
    })).toHaveTextContent('2.2%');
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,Ue as __namedExportsOrder,G as default};