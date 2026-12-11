import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-7XocEGT8.js";import{c as a,d as o,l as s,n as c,r as l,t as u}from"./build-module-BZShq_PJ.js";import{t as d}from"./jsx-runtime-D5R6NvLm.js";import{u as f}from"./register-report-mocks-lQNpP5XF.js";import{a as p,c as m,i as h,o as g,p as ee,u as te,ut as ne}from"./with-widget-canvas-Cq4J_blx.js";import{a as re,c as ie}from"./build-module-yvmxnrBh.js";import{n as ae,t as oe}from"./add-query-args-PN6umue5.js";import{n as se,t as ce}from"./build-module-a9DWqZrZ.js";import{E as le,F as ue,G as de,H as fe,I as pe,K as me,L as _,M as he,U as ge,V as _e,_ as v,s as ve,t as ye,z as y}from"./reports-TAZrKGMQ.js";import{t as be}from"./chart-empty-state-B6xyKoTP.js";import{n as xe}from"./use-report-BjzGVXVK.js";import{t as Se}from"./describe-error-B09sPGBG.js";import{t as Ce}from"./build-metric-tab-BwjXfbJE.js";import{t as we}from"./widget-state-BCW_zltT.js";import{r as Te}from"./context-CCSOLDMa.js";import{n as Ee}from"./use-open-chart-bucket-BxYrTKHq.js";import{r as De,t as Oe}from"./metric-tabs-chart-skeleton-DIlKUzdI.js";function ke(e){return typeof e==`object`&&!!e&&`status`in e&&typeof e.status==`number`&&`json`in e&&typeof e.json==`function`}function Ae(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}async function je(e){try{return await e.json()}catch{throw{code:`invalid_json`,message:n(`The response is not a valid JSON response.`,`jetpack-woocommerce-stats-pkg`)}}}async function Me(e){let t;try{t=await je(e)}catch(e){t=e}return Ae(t)&&!(`status`in t)?{...t,status:e.status}:t}async function Ne(e){let t;try{t=await ce({path:e,parse:!1})}catch(t){if(!ke(t))throw t;let n=await Me(t);if(Ae(n)&&n.code===`rest_cookie_invalid_nonce`)return await ce({path:e});throw n}return ke(t)?t.status===204?null:await je(t):t}function Pe(){let{string:e,offset:t}=re().timezone;if(e)return e;let n=Number(t),r=n<0?`-`:`+`,i=Math.round(Math.abs(n)*60);return`${r}${String(Math.floor(i/60)).padStart(2,`0`)}:${String(i%60).padStart(2,`0`)}`}function Fe(e,t){let n=parseInt(e.orders_no,10);return{date_start:ne(e.date_start,t),date_end:ne(e.date_end,t),orders_no:isNaN(n)?0:n}}function Ie(e){let{from:t,to:n,interval:r,date_type:i}=e,a=Pe();return{queryKey:[`store-performance-bookings`,t,n,r,i,a],queryFn:async()=>{let e=await Ne(oe(Re,{from:t,to:n,interval:r,date_type:i,filters:b}));return{summary:Fe(e.summary,a),data:e.data.map(e=>Fe(e,a))}},enabled:!!(t&&n&&r),placeholderData:e=>e}}function Le(e){return xe(Ie,e,{disabledComparisonKey:[`store-performance-bookings`,`__comparison__`,`disabled`]})}var Re,b;function x(){return(x=e((()=>{ue(),se(),ie(),i(),ae(),Re=`/jetpack/v4/woocommerce-stats/proxy/v2/analytics/reports/orders-by-product-type/by-date`,b=[{key:`product_type`,value:[`booking`,`bookable-event`,`bookable-service`],compare:`IN`}]})))()}function ze(){return{id:`bookings`,order:25,label:n(`Bookings`,`jetpack-woocommerce-stats-pkg`),description:n(`See a breakdown of when bookings are placed to identify peak selling periods.`,`jetpack-woocommerce-stats-pkg`),field:`orders_no`,dataFormat:{type:`number`},countLabel:e=>r(`%s Booking`,`%s Bookings`,e,`jetpack-woocommerce-stats-pkg`),useReport:Le}}function Be(){return(Be=e((()=>{s(),i(),x()})))()}var S;function C(){return(C=e((()=>{S=`jetpack.woocommerceStats.storePerformance.metrics`})))()}var Ve,w;function He(){return(He=e((()=>{Ve=`_root_10isw_1`,w={root:Ve}})))()}function Ue(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id!==``&&(t.order===void 0||typeof t.order==`number`)&&typeof t.label==`string`&&typeof t.description==`string`&&typeof t.field==`string`&&typeof t.dataFormat==`object`&&t.dataFormat!==null&&typeof t.useReport==`function`&&(t.countLabel===void 0||typeof t.countLabel==`function`)&&(t.noDataLabel===void 0||typeof t.noDataLabel==`string`)}function We(e){return e.order??2**53-1}function T(){let e=l(S,D);if(!Array.isArray(e))return D;let t=new Set;return e.filter(e=>!Ue(e)||t.has(e.id)?!1:(t.add(e.id),!0)).sort((e,t)=>We(e)-We(t))}var E,D;function O(){return(O=e((()=>{s(),i(),ye(),C(),E={type:`number`,options:{useMultipliers:!0,decimals:0}},D=[{id:`net-sales`,order:10,label:n(`Net sales`,`jetpack-woocommerce-stats-pkg`),description:n(`Monitor your total revenue — after any discounts, returns, or adjustments — over a set period of time.`,`jetpack-woocommerce-stats-pkg`),field:`orders_value_net`,dataFormat:{type:`currency`,options:{useMultipliers:!0}},useReport:v},{id:`orders`,order:20,label:n(`Orders`,`jetpack-woocommerce-stats-pkg`),description:n(`See a breakdown of when orders are placed to identify peak selling periods.`,`jetpack-woocommerce-stats-pkg`),field:`orders_no`,dataFormat:E,countLabel:e=>r(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`),useReport:v},{id:`visitors`,order:30,label:n(`Store visitors`,`jetpack-woocommerce-stats-pkg`),description:n(`Store visitors recorded through WooCommerce sessions. Jetpack Stats measures visitors separately, so totals may differ.`,`jetpack-woocommerce-stats-pkg`),field:`visitors`,dataFormat:E,countLabel:e=>r(`%s Store visitor`,`%s Store visitors`,e,`jetpack-woocommerce-stats-pkg`),useReport:ve},{id:`conversion-rate`,order:40,label:n(`Store conversion rate`,`jetpack-woocommerce-stats-pkg`),description:n(`Track your store's conversion funnel from sessions to completed orders.`,`jetpack-woocommerce-stats-pkg`),field:`conversion_rate`,dataFormat:{type:`percentage`,options:{decimals:1}},useReport:he,noDataLabel:n(`No store sessions in this period.`,`jetpack-woocommerce-stats-pkg`)},{id:`customers`,order:50,label:n(`Customers`,`jetpack-woocommerce-stats-pkg`),description:n(`Track the total number of customers (new and returning) who placed orders during the selected time period.`,`jetpack-woocommerce-stats-pkg`),field:`customers`,dataFormat:E,countLabel:e=>r(`%s Customer`,`%s Customers`,e,`jetpack-woocommerce-stats-pkg`),useReport:le},{id:`items-sold`,order:60,label:n(`Items sold`,`jetpack-woocommerce-stats-pkg`),description:n(`Track how many items your store sells over time, to see which periods move the most stock.`,`jetpack-woocommerce-stats-pkg`),field:`total_items`,dataFormat:E,countLabel:e=>r(`%s Item`,`%s Items`,e,`jetpack-woocommerce-stats-pkg`),useReport:v}]})))()}function Ge(e){e===`jetpack.woocommerceStats.storePerformance.metrics`&&(j=void 0,A.forEach(e=>e()))}function Ke(e){return A.add(e),()=>{A.delete(e)}}function qe(){return j||=T()}function Je(){return(0,Ye.useSyncExternalStore)(Ke,qe)}var Ye,k,A,j;function M(){return(M=e((()=>{s(),Ye=t(),C(),O(),k=`jetpack-woocommerce-stats/store-performance`,A=new Set,u(`hookAdded`,k,Ge),u(`hookRemoved`,k,Ge)})))()}function Xe({metric:e,params:t,onChange:n}){let{useReport:r}=e,i=r(t),{hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}=i,m=i.primary.data,h=i.comparison.data,g=(0,P.useMemo)(()=>({primary:m,comparison:h,hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}),[m,h,a,o,s,c,l,u,d,f,p]);return(0,P.useEffect)(()=>{n(e.id,g)},[e.id,n,g]),(0,P.useEffect)(()=>()=>n(e.id,null),[e.id,n]),null}function Ze({hiddenMetricIds:e,chartType:t}){let{reportParams:r}=Te(),i=Je(),a=Ee(r.interval),o=(0,P.useMemo)(()=>{let t=new Set(e);return i.filter(e=>!t.has(e.id))},[e,i]),[s,c]=(0,P.useState)({}),l=(0,P.useCallback)((e,t)=>{c(n=>{if(t===null){if(!(e in n))return n;let t={...n};return delete t[e],t}return n[e]===t?n:{...n,[e]:t}})},[]),u=(0,P.useMemo)(()=>o.map(e=>s[e.id]).filter(e=>e!==void 0),[o,s]),d=(0,P.useMemo)(()=>o.flatMap(e=>{let t=s[e.id];return t?[{...Ce({primary:t.primary,comparison:t.comparison,hasComparison:t.hasComparison,field:e.field,label:e.label,dataFormat:e.dataFormat,countLabel:e.countLabel,noDataLabel:e.noDataLabel,zone:t.timezone,periodStarts:t.periodStarts}),key:e.id,description:e.description}]:[]}),[o,s]),f=u.filter(e=>e.isError&&!e.hasData),p=(0,P.useCallback)(()=>Promise.all(u.map(e=>e.refetch())),[u]),m=f.map(e=>Se(e.error,{retryDescription:n(`We couldn't load store performance data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p})),h=m.find(e=>e.actions?.length)??m[0];return o.length===0?(0,F.jsx)(`div`,{className:w.root,children:(0,F.jsx)(be,{text:n(`Select at least one metric to display.`,`jetpack-woocommerce-stats-pkg`)})}):(0,F.jsxs)(`div`,{className:w.root,children:[o.map(e=>(0,F.jsx)(Xe,{metric:e,params:r,onChange:l},e.id)),(0,F.jsx)(we,{isLoading:u.length<o.length||u.some(e=>e.isLoading),isFetching:u.some(e=>e.isFetching),isError:f.length>0,error:h,renderLoading:(0,F.jsx)(Oe,{}),children:(0,F.jsx)(De,{metrics:d,chartType:t,dataFormat:Qe,groupLabel:n(`Store metric`,`jetpack-woocommerce-stats-pkg`),onDatumClick:a,empty:(0,F.jsx)(be,{})})})]})}function N({attributes:e={}}){return(0,F.jsx)(f,{attributes:e,children:(0,F.jsx)(Ze,{hiddenMetricIds:e.hiddenMetrics,chartType:e.chartType})})}var P,F,Qe;function $e(){return($e=e((()=>{ue(),i(),P=t(),He(),M(),F=d(),Qe={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}function et(e){return e.map(e=>({value:e.id,label:e.label}))}function tt(){return T().map(e=>e.id)}function nt({item:e}){let t=new Set(e.hiddenMetrics??[]);return tt().filter(e=>!t.has(e))}function rt({item:e,value:t}){let n=tt(),r=new Set(t);return{hiddenMetrics:[...(e.hiddenMetrics??[]).filter(e=>!n.includes(e)),...n.filter(e=>!r.has(e))]}}var it;function I(){return(I=e((()=>{i(),O(),it={attributes:[{id:`hiddenMetrics`,label:n(`Metrics`,`jetpack-woocommerce-stats-pkg`),type:`jpa/array-checkbox`,relevance:`high`,elements:et(D),getElements:()=>Promise.resolve(et(T())),getValue:nt,setValue:rt}]}})))()}var at,ot,st,ct,lt,ut,dt,ft,pt,mt;function ht(){return(ht=e((()=>{at=`woocommerce-analytics/store-performance`,ot=`jpa/store`,st=`Store performance`,ct=`Shows key store performance metrics at a glance.`,lt={content:`Shows key store performance metrics at a glance.`},ut=`store`,dt=`framed`,ft=[{id:`hiddenMetrics`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],pt=`jetpack-woocommerce-stats-pkg`,mt={name:at,icon:ot,title:st,description:ct,help:lt,category:ut,presentation:dt,attributes:ft,textdomain:pt}})))()}function gt(){return a(`jetpack.woocommerceStats.storePerformance.metrics`,H)||c(S,H,yt),()=>{o(S,H)}}function L({withComparison:e,chartType:t,days:n}){return(0,R.jsx)(N,{attributes:{reportParams:de({withComparison:e,days:n}),chartType:t}})}function _t({withComparison:e,chartType:t,days:n,...r}){return(0,R.jsx)(te,{...r,widgetType:U,renderModule:B,renderComponent:N,attributes:{reportParams:de({withComparison:e,days:n}),chartType:t}})}var R,z,vt,B,V,H,yt,U,W,bt,G,K,q,J,Y,X,Z,Q,$,xt;function St(){return(St=e((()=>{s(),Be(),C(),pe(),$e(),I(),ht(),R=d(),{expect:z,within:vt}=__STORYBOOK_MODULE_TEST__,_e(),B=`storybook/store-performance`,V=[_.customersByDate,_.ordersByDate,_.sessionsByConversionRate,_.sessionsByDate],H=`storybook/store-performance-bookings`,yt=e=>[...e,ze()],U=g(mt,it),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the selected metric is drawn.`},days:{control:`inline-radio`,options:[30,90],description:`How many days the report params ask for.`}},bt={title:`Packages/WooCommerce Stats/Widgets/StorePerformance`,component:N,tags:[`autodocs`,`mocked-site`],args:{days:30},argTypes:W,beforeEach:fe,parameters:{docs:{description:{component:`The "Store performance" widget. Shows net sales, orders, store visitors, store conversion rate, customers and items sold as tabs over one chart of the selected metric per interval, from the orders-by-date, sessions-by-date, sessions-by-conversion-rate and customers-by-date reports, with an optional previous-period comparison.`}}}},G={render:L,args:{withComparison:!1,chartType:`line`},decorators:[h],play:async({canvasElement:e})=>{let t=p(e);await z(await t.findByText(`$76,657.87`)).toBeVisible()}},K={render:L,args:{withComparison:!0,chartType:`line`},decorators:[h]},q={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[h],...y(V,`loading`)},J={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[h],...y(V,`empty`),play:async({canvasElement:e})=>{let t=p(e);await z(await t.findByText(/find results for this time period/)).toBeVisible()}},Y={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[h],...y(V,`error`)},X={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[h],...y(V,`error-retryable`)},Z={render:L,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[h],beforeEach:gt},Q={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(_t,{...e}),args:{...m,widgetWidth:3,withComparison:!0,chartType:`line`},argTypes:{...ee,...W},play:async({canvasElement:e})=>{let t=vt(e);await z(await t.findByText(`1,804`)).toBeInTheDocument(),await z(t.getByText(`58,583`)).toBeInTheDocument(),await z(t.getByRole(`tab`,{name:/conversion rate/i})).toHaveTextContent(`2.2%`)}},$={tags:[`widget-dashboard`,`!autodocs`],render:()=>(0,R.jsx)(me,{widgetType:U,renderModule:B,renderComponent:N,section:{id:`woocommerce-analytics/woocommerce`,slug:`woocommerce`,label:`WooCommerce`,order:5},placement:{width:`full`,height:2,order:0}}),beforeEach:ge,parameters:{layout:`fullscreen`,controls:{disable:!0}}},xt=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WithRegisteredMetric`,`WidgetDashboardWithWidget`,`AppDashboard`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}St();export{$ as AppDashboard,G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Q as WidgetDashboardWithWidget,K as WithComparison,Z as WithRegisteredMetric,xt as __namedExportsOrder,bt as default};