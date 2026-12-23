import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-7XocEGT8.js";import{c as a,d as o,l as s,n as c,r as l,t as u}from"./build-module-BZShq_PJ.js";import{t as d}from"./jsx-runtime-D5R6NvLm.js";import{t as f}from"./stack-yGOB8b0K.js";import{u as p}from"./register-report-mocks-Bh31N8fC.js";import{a as m,c as h,i as g,o as _,p as ee,u as te,ut as ne}from"./with-widget-canvas-BQjMREwU.js";import{a as re,c as ie}from"./build-module-yvmxnrBh.js";import{n as ae,t as oe}from"./add-query-args-PN6umue5.js";import{n as se,t as v}from"./build-module-DN_e8SBK.js";import{G as ce,I as y,J as b,K as x,O as le,P as ue,Q as de,W as fe,X as pe,Z as me,et as he,l as ge,o as _e,t as ve,tt as ye,y as be}from"./reports-DS09IyVU.js";import{t as xe}from"./chart-empty-state-G4kodW1a.js";import{n as Se}from"./use-report-Yn36pbYj.js";import{t as Ce}from"./describe-error-D1TehpJo.js";import{t as we}from"./build-metric-tab-C39pyE8d.js";import{t as Te}from"./widget-state-Cwk7qe7B.js";import{r as Ee}from"./context-CCSOLDMa.js";import{n as De}from"./use-open-chart-bucket-xQamQjvV.js";import{r as Oe,t as ke}from"./metric-tabs-chart-skeleton-B0wg8FTs.js";function Ae(e){return typeof e==`object`&&!!e&&`status`in e&&typeof e.status==`number`&&`json`in e&&typeof e.json==`function`}function je(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}async function S(e){try{return await e.json()}catch{throw{code:`invalid_json`,message:n(`The response is not a valid JSON response.`,`jetpack-woocommerce-stats-pkg`)}}}async function Me(e){let t;try{t=await S(e)}catch(e){t=e}return je(t)&&!(`status`in t)?{...t,status:e.status}:t}async function Ne(e){let t;try{t=await v({path:e,parse:!1})}catch(t){if(!Ae(t))throw t;let n=await Me(t);if(je(n)&&n.code===`rest_cookie_invalid_nonce`)return await v({path:e});throw n}return Ae(t)?t.status===204?null:await S(t):t}function Pe(){let{string:e,offset:t}=re().timezone;if(e)return e;let n=Number(t),r=n<0?`-`:`+`,i=Math.round(Math.abs(n)*60);return`${r}${String(Math.floor(i/60)).padStart(2,`0`)}:${String(i%60).padStart(2,`0`)}`}function Fe(e,t){let n=parseInt(e.orders_no,10);return{date_start:ne(e.date_start,t),date_end:ne(e.date_end,t),orders_no:isNaN(n)?0:n}}function Ie(e){let{from:t,to:n,interval:r,date_type:i}=e,a=Pe();return{queryKey:[`store-performance-bookings`,t,n,r,i,a],queryFn:async()=>{let e=await Ne(oe(Re,{from:t,to:n,interval:r,date_type:i,filters:ze}));return{summary:Fe(e.summary,a),data:e.data.map(e=>Fe(e,a))}},enabled:!!(t&&n&&r),placeholderData:e=>e}}function Le(e){return Se(Ie,e,{disabledComparisonKey:[`store-performance-bookings`,`__comparison__`,`disabled`]})}var Re,ze;function Be(){return(Be=e((()=>{fe(),se(),ie(),i(),ae(),Re=`/jetpack/v4/woocommerce-stats/proxy/v2/analytics/reports/orders-by-product-type/by-date`,ze=[{key:`product_type`,value:[`booking`,`bookable-event`,`bookable-service`],compare:`IN`}]})))()}function Ve(){return{id:`bookings`,order:25,label:n(`Bookings`,`jetpack-woocommerce-stats-pkg`),description:n(`See a breakdown of when bookings are placed to identify peak selling periods.`,`jetpack-woocommerce-stats-pkg`),field:`orders_no`,dataFormat:{type:`number`},countLabel:e=>r(`%s Booking`,`%s Bookings`,e,`jetpack-woocommerce-stats-pkg`),useReport:Le}}function He(){return(He=e((()=>{s(),i(),Be()})))()}var C;function w(){return(w=e((()=>{C=`jetpack.woocommerceStats.storePerformance.metrics`})))()}var T,E;function Ue(){return(Ue=e((()=>{T=`_root_5idl1_1`,E={root:T}})))()}function We(e){return y(be(e,_e))}function Ge(e){return y(be(e,Ye))}function Ke(e){return y(le(e))}function qe(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id!==``&&(t.order===void 0||typeof t.order==`number`)&&typeof t.label==`string`&&typeof t.description==`string`&&typeof t.field==`string`&&typeof t.dataFormat==`object`&&t.dataFormat!==null&&typeof t.useReport==`function`&&(t.countLabel===void 0||typeof t.countLabel==`function`)&&(t.noDataLabel===void 0||typeof t.noDataLabel==`string`)}function Je(e){return e.order??2**53-1}function D(){let e=l(C,k);if(!Array.isArray(e))return k;let t=new Set;return e.filter(e=>!qe(e)||t.has(e.id)?!1:(t.add(e.id),!0)).sort((e,t)=>Je(e)-Je(t))}var O,Ye,k;function A(){return(A=e((()=>{s(),i(),ve(),w(),O={type:`number`,options:{useMultipliers:!0,decimals:0}},Ye={provider:`auto`,reportFields:[`total_items`]},k=[{id:`net-sales`,order:10,label:n(`Net sales`,`jetpack-woocommerce-stats-pkg`),description:n(`Monitor your total revenue — after any discounts, returns, or adjustments — over a set period of time.`,`jetpack-woocommerce-stats-pkg`),field:`orders_value_net`,dataFormat:{type:`currency`,options:{useMultipliers:!0}},useReport:We},{id:`orders`,order:20,label:n(`Orders`,`jetpack-woocommerce-stats-pkg`),description:n(`See a breakdown of when orders are placed to identify peak selling periods.`,`jetpack-woocommerce-stats-pkg`),field:`orders_no`,dataFormat:O,countLabel:e=>r(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`),useReport:We},{id:`visitors`,order:30,label:n(`Store visitors`,`jetpack-woocommerce-stats-pkg`),description:n(`Store visitors recorded through WooCommerce sessions. Jetpack Stats measures visitors separately, so totals may differ.`,`jetpack-woocommerce-stats-pkg`),field:`visitors`,dataFormat:O,countLabel:e=>r(`%s Store visitor`,`%s Store visitors`,e,`jetpack-woocommerce-stats-pkg`),useReport:ge},{id:`conversion-rate`,order:40,label:n(`Store conversion rate`,`jetpack-woocommerce-stats-pkg`),description:n(`Track your store's conversion funnel from sessions to completed orders.`,`jetpack-woocommerce-stats-pkg`),field:`conversion_rate`,dataFormat:{type:`percentage`,options:{decimals:1}},useReport:ue,noDataLabel:n(`No store sessions in this period.`,`jetpack-woocommerce-stats-pkg`)},{id:`customers`,order:50,label:n(`Customers`,`jetpack-woocommerce-stats-pkg`),description:n(`Track the total number of customers (new and returning) who placed orders during the selected time period.`,`jetpack-woocommerce-stats-pkg`),field:`customers`,dataFormat:O,countLabel:e=>r(`%s Customer`,`%s Customers`,e,`jetpack-woocommerce-stats-pkg`),useReport:Ke},{id:`items-sold`,order:60,label:n(`Items sold`,`jetpack-woocommerce-stats-pkg`),description:n(`Track how many items your store sells over time, to see which periods move the most stock.`,`jetpack-woocommerce-stats-pkg`),field:`total_items`,dataFormat:O,countLabel:e=>r(`%s Item`,`%s Items`,e,`jetpack-woocommerce-stats-pkg`),useReport:Ge}]})))()}function Xe(e){e===`jetpack.woocommerceStats.storePerformance.metrics`&&(tt=void 0,M.forEach(e=>e()))}function Ze(e){return M.add(e),()=>{M.delete(e)}}function Qe(){return tt||=D()}function $e(){return(0,et.useSyncExternalStore)(Ze,Qe)}var et,j,M,tt;function nt(){return(nt=e((()=>{s(),et=t(),w(),A(),j=`jetpack-woocommerce-stats/store-performance`,M=new Set,u(`hookAdded`,j,Xe),u(`hookRemoved`,j,Xe)})))()}function rt({metric:e,params:t,onChange:n}){let{useReport:r}=e,i=r(t),{hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p,message:m}=i,h=i.primary.data,g=i.comparison.data,_=(0,P.useMemo)(()=>({primary:h,comparison:g,hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p,message:m}),[h,g,a,o,s,c,l,u,d,f,p,m]);return(0,P.useEffect)(()=>{n(e.id,_)},[e.id,n,_]),(0,P.useEffect)(()=>()=>n(e.id,null),[e.id,n]),null}function it({hiddenMetricIds:e,chartType:t}){let{reportParams:r}=Ee(),i=$e(),a=De(r.interval),o=(0,P.useMemo)(()=>{let t=new Set(e);return i.filter(e=>!t.has(e.id))},[e,i]),[s,c]=(0,P.useState)({}),l=(0,P.useCallback)((e,t)=>{c(n=>{if(t===null){if(!(e in n))return n;let t={...n};return delete t[e],t}return n[e]===t?n:{...n,[e]:t}})},[]),u=(0,P.useMemo)(()=>o.map(e=>s[e.id]).filter(e=>e!==void 0),[o,s]),d=(0,P.useMemo)(()=>o.flatMap(e=>{let t=s[e.id];return t?t.message?[{key:e.id,label:e.label,description:e.description,value:null,current:[],message:t.message}]:[{...we({primary:t.primary,comparison:t.comparison,hasComparison:t.hasComparison,field:e.field,label:e.label,dataFormat:e.dataFormat,countLabel:e.countLabel,noDataLabel:e.noDataLabel,zone:t.timezone,periodStarts:t.periodStarts}),key:e.id,description:e.description}]:[]}),[o,s]),p=u.filter(e=>e.isError&&!e.hasData&&!e.message),m=(0,P.useCallback)(()=>Promise.all(u.map(e=>e.refetch())),[u]),h=p.map(e=>Ce(e.error,{retryDescription:n(`We couldn't load store performance data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:m})),g=h.find(e=>e.actions?.length)??h[0];return o.length===0?(0,F.jsx)(f,{direction:`column`,className:E.root,children:(0,F.jsx)(xe,{text:n(`Select at least one metric to display.`,`jetpack-woocommerce-stats-pkg`)})}):(0,F.jsxs)(f,{direction:`column`,className:E.root,children:[o.map(e=>(0,F.jsx)(rt,{metric:e,params:r,onChange:l},e.id)),(0,F.jsx)(Te,{isLoading:u.length<o.length||u.some(e=>e.isLoading),isFetching:u.some(e=>e.isFetching),isError:p.length>0,error:g,renderLoading:(0,F.jsx)(ke,{}),children:(0,F.jsx)(Oe,{metrics:d,chartType:t,dataFormat:I,groupLabel:n(`Store metric`,`jetpack-woocommerce-stats-pkg`),onDatumClick:a,empty:(0,F.jsx)(xe,{})})})]})}function N({attributes:e={}}){return(0,F.jsx)(p,{attributes:e,children:(0,F.jsx)(it,{hiddenMetricIds:e.hiddenMetrics,chartType:e.chartType})})}var P,F,I;function at(){return(at=e((()=>{fe(),i(),P=t(),Ue(),nt(),F=d(),I={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}function ot(e){return e.map(e=>({value:e.id,label:e.label}))}function st(){return D().map(e=>e.id)}function ct({item:e}){let t=new Set(e.hiddenMetrics??[]);return st().filter(e=>!t.has(e))}function lt({item:e,value:t}){let n=st(),r=new Set(t);return{hiddenMetrics:[...(e.hiddenMetrics??[]).filter(e=>!n.includes(e)),...n.filter(e=>!r.has(e))]}}var ut;function dt(){return(dt=e((()=>{i(),A(),ut={attributes:[{id:`hiddenMetrics`,label:n(`Metrics`,`jetpack-woocommerce-stats-pkg`),type:`jpa/array-checkbox`,relevance:`high`,elements:ot(k),getElements:()=>Promise.resolve(ot(D())),getValue:ct,setValue:lt}]}})))()}var ft,pt,mt,ht,gt,_t,vt,yt,bt,xt;function St(){return(St=e((()=>{ft=`woocommerce-analytics/store-performance`,pt=`jpa/store`,mt=`Store performance`,ht=`Shows key store performance metrics at a glance.`,gt={content:`Shows key store performance metrics at a glance.`},_t=`store`,vt=`framed`,yt=[{id:`hiddenMetrics`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],bt=`jetpack-woocommerce-stats-pkg`,xt={name:ft,icon:pt,title:mt,description:ht,help:gt,category:_t,presentation:vt,attributes:yt,textdomain:bt}})))()}function Ct(){return a(`jetpack.woocommerceStats.storePerformance.metrics`,H)||c(C,H,Et),()=>{o(C,H)}}function L({withComparison:e,chartType:t,days:n}){return(0,R.jsx)(N,{attributes:{reportParams:he({withComparison:e,days:n}),chartType:t}})}function wt({withComparison:e,chartType:t,days:n,...r}){return(0,R.jsx)(te,{...r,widgetType:U,renderModule:B,renderComponent:N,attributes:{reportParams:he({withComparison:e,days:n}),chartType:t}})}var R,z,Tt,B,V,H,Et,U,W,Dt,G,K,q,J,Y,X,Z,Q,$,Ot;function kt(){return(kt=e((()=>{s(),He(),w(),ce(),at(),dt(),St(),R=d(),{expect:z,within:Tt}=__STORYBOOK_MODULE_TEST__,pe(),B=`storybook/store-performance`,V=[x.customersByDate,x.ordersByDate,x.sessionsByConversionRate,x.sessionsByDate],H=`storybook/store-performance-bookings`,Et=e=>[...e,Ve()],U=_(xt,ut),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the selected metric is drawn.`},days:{control:`inline-radio`,options:[30,90],description:`How many days the report params ask for.`}},Dt={title:`Packages/WooCommerce Stats/Widgets/StorePerformance`,component:N,tags:[`autodocs`,`mocked-site`],args:{days:30},argTypes:W,beforeEach:me,parameters:{docs:{description:{component:`The "Store performance" widget. Shows net sales, orders, store visitors, store conversion rate, customers and items sold as tabs over one chart of the selected metric per interval, from the orders-by-date, sessions-by-date, sessions-by-conversion-rate and customers-by-date reports, with an optional previous-period comparison.`}}}},G={render:L,args:{withComparison:!1,chartType:`line`},decorators:[g],play:async({canvasElement:e})=>{let t=m(e);await z(await t.findByText(`$76,657.87`)).toBeVisible()}},K={render:L,args:{withComparison:!0,chartType:`line`},decorators:[g]},q={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[g],...b(V,`loading`)},J={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[g],...b(V,`empty`),play:async({canvasElement:e})=>{let t=m(e);await z(await t.findByText(/find results for this time period/)).toBeVisible()}},Y={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[g],...b(V,`error`)},X={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[g],...b(V,`error-retryable`)},Z={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[g],beforeEach:Ct},Q={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(wt,{...e}),args:{...h,widgetWidth:3,withComparison:!0,chartType:`line`},argTypes:{...ee,...W},play:async({canvasElement:e})=>{let t=Tt(e);await z(await t.findByText(`1,804`)).toBeInTheDocument(),await z(t.getByText(`58,583`)).toBeInTheDocument(),await z(t.getByRole(`tab`,{name:/conversion rate/i})).toHaveTextContent(`2.2%`)}},$={tags:[`widget-dashboard`,`!autodocs`],render:()=>(0,R.jsx)(ye,{widgetType:U,renderModule:B,renderComponent:N,section:{id:`woocommerce-analytics/woocommerce`,slug:`woocommerce`,label:`WooCommerce`,order:5},placement:{width:`full`,height:2,order:0}}),beforeEach:de,parameters:{layout:`fullscreen`,controls:{disable:!0}}},Ot=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WithRegisteredMetric`,`WidgetDashboardWithWidget`,`AppDashboard`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: withBookingsMetric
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard', '!autodocs'],
  render: () => <AppDashboardWithWidgetStory widgetType={storyWidgetType} renderModule={STORE_PERFORMANCE_RENDER_MODULE} renderComponent={StorePerformanceRender as ComponentType<WidgetRenderProps<unknown>>}
  // The section and the default instance \`Analytics_Dashboard\` registers.
  section={{
    id: 'woocommerce-analytics/woocommerce',
    slug: 'woocommerce',
    label: 'WooCommerce',
    order: 5
  }} placement={{
    width: 'full',
    height: 2,
    order: 0
  }} />,
  beforeEach: withRealToday,
  // The canvas owns every control: the window, edit mode, and the widget's size and settings.
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}kt();export{$ as AppDashboard,G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Q as WidgetDashboardWithWidget,K as WithComparison,Z as WithRegisteredMetric,Ot as __namedExportsOrder,Dt as default};