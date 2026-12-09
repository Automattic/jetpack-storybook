import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{_ as r,f as i,n as a,r as o,t as s,u as c}from"./build-module-BXs6jvWf.js";import{t as l}from"./jsx-runtime-CFwixLRt.js";import{t as u}from"./chart-empty-state-SHrNc_wj.js";import{Qt as d,R as f,V as p,Vt as m,W as h}from"./charts-provider-BD19F2AC.js";import{r as g,t as ee}from"./metric-tabs-chart-skeleton-C6ifXyQr.js";import{t as te}from"./widget-state-DPxxEazV.js";import{a as _,c as v,d as ne,i as y,l as re,o as ie}from"./with-widget-canvas-dyuplXn-.js";import{E as ae,F as oe,I as se,M as ce,R as le,U as ue,V as b,_ as x,s as de,t as fe,z as S}from"./reports-CdpvWObR.js";var pe,C,me=e((()=>{pe=`_root_10isw_1`,C={root:pe}})),w,T=e((()=>{w=`jetpack.woocommerceStats.storePerformance.metrics`}));function he(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id!==``&&(t.order===void 0||typeof t.order==`number`)&&typeof t.label==`string`&&typeof t.description==`string`&&typeof t.field==`string`&&typeof t.dataFormat==`object`&&t.dataFormat!==null&&typeof t.useReport==`function`&&(t.countLabel===void 0||typeof t.countLabel==`function`)&&(t.noDataLabel===void 0||typeof t.noDataLabel==`string`)}function E(e){return e.order??2**53-1}function D(){let e=i(w,k);if(!Array.isArray(e))return k;let t=new Set;return e.filter(e=>!he(e)||t.has(e.id)?!1:(t.add(e.id),!0)).sort((e,t)=>E(e)-E(t))}var O,k,ge=e((()=>{r(),s(),fe(),T(),O={type:`number`,options:{useMultipliers:!0,decimals:0}},k=[{id:`net-sales`,order:10,label:a(`Net sales`,`jetpack-woocommerce-stats-pkg`),description:a(`Monitor your total revenue — after any discounts, returns, or adjustments — over a set period of time.`,`jetpack-woocommerce-stats-pkg`),field:`orders_value_net`,dataFormat:{type:`currency`,options:{useMultipliers:!0}},useReport:x},{id:`orders`,order:20,label:a(`Orders`,`jetpack-woocommerce-stats-pkg`),description:a(`See a breakdown of when orders are placed to identify peak selling periods.`,`jetpack-woocommerce-stats-pkg`),field:`orders_no`,dataFormat:O,countLabel:e=>o(`%s Order`,`%s Orders`,e,`jetpack-woocommerce-stats-pkg`),useReport:x},{id:`visitors`,order:30,label:a(`Store visitors`,`jetpack-woocommerce-stats-pkg`),description:a(`Store visitors recorded through WooCommerce sessions. Jetpack Stats measures visitors separately, so totals may differ.`,`jetpack-woocommerce-stats-pkg`),field:`visitors`,dataFormat:O,countLabel:e=>o(`%s Store visitor`,`%s Store visitors`,e,`jetpack-woocommerce-stats-pkg`),useReport:de},{id:`conversion-rate`,order:40,label:a(`Store conversion rate`,`jetpack-woocommerce-stats-pkg`),description:a(`Track your store's conversion funnel from sessions to completed orders.`,`jetpack-woocommerce-stats-pkg`),field:`conversion_rate`,dataFormat:{type:`percentage`,options:{decimals:1}},useReport:ce,noDataLabel:a(`No store sessions in this period.`,`jetpack-woocommerce-stats-pkg`)},{id:`customers`,order:50,label:a(`Customers`,`jetpack-woocommerce-stats-pkg`),description:a(`Track the total number of customers (new and returning) who placed orders during the selected time period.`,`jetpack-woocommerce-stats-pkg`),field:`customers`,dataFormat:O,countLabel:e=>o(`%s Customer`,`%s Customers`,e,`jetpack-woocommerce-stats-pkg`),useReport:ae},{id:`items-sold`,order:60,label:a(`Items sold`,`jetpack-woocommerce-stats-pkg`),description:a(`Track how many items your store sells over time, to see which periods move the most stock.`,`jetpack-woocommerce-stats-pkg`),field:`total_items`,dataFormat:O,countLabel:e=>o(`%s Item`,`%s Items`,e,`jetpack-woocommerce-stats-pkg`),useReport:x}]}));function A(e){e===`jetpack.woocommerceStats.storePerformance.metrics`&&(P=void 0,N.forEach(e=>e()))}function _e(e){return N.add(e),()=>{N.delete(e)}}function ve(){return P||=D(),P}function ye(){return(0,j.useSyncExternalStore)(_e,ve)}var j,M,N,P,be=e((()=>{r(),j=t(n(),1),T(),ge(),M=`jetpack-woocommerce-stats/store-performance`,N=new Set,c(`hookAdded`,M,A),c(`hookRemoved`,M,A)}));function xe({metric:e,params:t,onChange:n}){let{useReport:r}=e,i=r(t),{hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}=i,m=i.primary.data,h=i.comparison.data,g=(0,I.useMemo)(()=>({primary:m,comparison:h,hasComparison:a,periodStarts:o,timezone:s,isLoading:c,isFetching:l,isError:u,error:d,hasData:f,refetch:p}),[m,h,a,o,s,c,l,u,d,f,p]);return(0,I.useEffect)(()=>{n(e.id,g)},[e.id,n,g]),(0,I.useEffect)(()=>()=>n(e.id,null),[e.id,n]),null}function Se({hiddenMetricIds:e,chartType:t}){let{reportParams:n}=h(),r=ye(),i=p(n.interval),o=(0,I.useMemo)(()=>{let t=new Set(e);return r.filter(e=>!t.has(e.id))},[e,r]),[s,c]=(0,I.useState)({}),l=(0,I.useCallback)((e,t)=>{c(n=>{if(t===null){if(!(e in n))return n;let t={...n};return delete t[e],t}return n[e]===t?n:{...n,[e]:t}})},[]),f=(0,I.useMemo)(()=>o.map(e=>s[e.id]).filter(e=>e!==void 0),[o,s]),_=(0,I.useMemo)(()=>o.flatMap(e=>{let t=s[e.id];return t?[{...m({primary:t.primary,comparison:t.comparison,hasComparison:t.hasComparison,field:e.field,label:e.label,dataFormat:e.dataFormat,countLabel:e.countLabel,noDataLabel:e.noDataLabel,zone:t.timezone,periodStarts:t.periodStarts}),key:e.id,description:e.description}]:[]}),[o,s]),v=f.filter(e=>e.isError&&!e.hasData),ne=(0,I.useCallback)(()=>Promise.all(f.map(e=>e.refetch())),[f]),y=v.map(e=>d(e.error,{retryDescription:a(`We couldn't load store performance data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:ne})),re=y.find(e=>e.actions?.length)??y[0];return o.length===0?(0,L.jsx)(`div`,{className:C.root,children:(0,L.jsx)(u,{text:a(`Select at least one metric to display.`,`jetpack-woocommerce-stats-pkg`)})}):(0,L.jsxs)(`div`,{className:C.root,children:[o.map(e=>(0,L.jsx)(xe,{metric:e,params:n,onChange:l},e.id)),(0,L.jsx)(te,{isLoading:f.length<o.length||f.some(e=>e.isLoading),isFetching:f.some(e=>e.isFetching),isError:v.length>0,error:re,renderLoading:(0,L.jsx)(ee,{}),children:(0,L.jsx)(g,{metrics:_,chartType:t,dataFormat:R,groupLabel:a(`Store metric`,`jetpack-woocommerce-stats-pkg`),onDatumClick:i,empty:(0,L.jsx)(u,{})})})]})}function F({attributes:e={}}){return(0,L.jsx)(f,{attributes:e,children:(0,L.jsx)(Se,{hiddenMetricIds:e.hiddenMetrics,chartType:e.chartType})})}var I,L,R,Ce=e((()=>{oe(),s(),I=t(n(),1),me(),be(),L=l(),R={type:`number`,options:{useMultipliers:!0,decimals:0}}}));function z(e){return e.map(e=>({value:e.id,label:e.label}))}function B(){return D().map(e=>e.id)}function we({item:e}){let t=new Set(e.hiddenMetrics??[]);return B().filter(e=>!t.has(e))}function Te({item:e,value:t}){let n=B(),r=new Set(t);return{hiddenMetrics:[...(e.hiddenMetrics??[]).filter(e=>!n.includes(e)),...n.filter(e=>!r.has(e))]}}var V,Ee=e((()=>{s(),ge(),V={attributes:[{id:`hiddenMetrics`,label:a(`Metrics`,`jetpack-woocommerce-stats-pkg`),type:`jpa/array-checkbox`,relevance:`high`,elements:z(k),getElements:()=>Promise.resolve(z(D())),getValue:we,setValue:Te}]}})),De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le=e((()=>{De=`woocommerce-analytics/store-performance`,Oe=`jpa/store`,ke=`Store performance`,Ae=`Shows key store performance metrics at a glance.`,je={content:`Shows key store performance metrics at a glance.`},Me=`store`,Ne=`framed`,Pe=[{id:`hiddenMetrics`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Fe=`jetpack-woocommerce-stats-pkg`,Ie={name:De,icon:Oe,title:ke,description:Ae,help:je,category:Me,presentation:Ne,attributes:Pe,textdomain:Fe}}));function H({withComparison:e,chartType:t}){return(0,U.jsx)(F,{attributes:{reportParams:le({withComparison:e}),chartType:t}})}function Re({withComparison:e,chartType:t,...n}){return(0,U.jsx)(re,{...n,widgetType:Ve,renderModule:Be,renderComponent:F,attributes:{reportParams:le({withComparison:e}),chartType:t}})}var U,W,ze,Be,G,Ve,K,He,q,J,Y,X,Z,Q,$,Ue;e((()=>{se(),Ce(),Ee(),Le(),U=l(),{expect:W,within:ze}=__STORYBOOK_MODULE_TEST__,ue(),Be=`storybook/store-performance`,G=[S.customersByDate,S.ordersByDate,S.sessionsByConversionRate,S.sessionsByDate],Ve=ie(Ie,V),K={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},chartType:{control:`inline-radio`,options:[`line`,`bar`],description:`How the selected metric is drawn.`}},He={title:`Packages/WooCommerce Stats/Widgets/StorePerformance`,component:F,tags:[`autodocs`],argTypes:K,parameters:{docs:{description:{component:`The "Store performance" widget. Shows net sales, orders, store visitors, store conversion rate, customers and items sold as tabs over one chart of the selected metric per interval, from the orders-by-date, sessions-by-date, sessions-by-conversion-rate and customers-by-date reports, with an optional previous-period comparison.`}}}},q={render:H,args:{withComparison:!1,chartType:`line`},decorators:[y],play:async({canvasElement:e})=>{let t=_(e);await W(await t.findByText(`$76,657.87`)).toBeVisible()}},J={render:H,args:{withComparison:!0,chartType:`line`},decorators:[y]},Y={render:H,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[y],...b(G,`loading`)},X={render:H,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[y],...b(G,`empty`),play:async({canvasElement:e})=>{let t=_(e);await W(await t.findByText(/find results for this time period/)).toBeVisible()}},Z={render:H,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[y],...b(G,`error`)},Q={render:H,args:{withComparison:!1,chartType:`line`},tags:[`!autodocs`],decorators:[y],...b(G,`error-retryable`)},$={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Re,{...e}),args:{...v,widgetWidth:3,withComparison:!0,chartType:`line`},argTypes:{...ne,...K},play:async({canvasElement:e})=>{let t=ze(e);await W(await t.findByText(`1,804`)).toBeInTheDocument(),await W(t.getByText(`58,583`)).toBeInTheDocument(),await W(t.getByRole(`tab`,{name:/conversion rate/i})).toHaveTextContent(`2.2%`)}},Ue=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'loading')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'error')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: renderStorePerformanceWidget,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportStates(STORE_PERFORMANCE_REPORT_PATHS, 'error-retryable')
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}}))();export{q as Default,X as Empty,Q as ErrorRetryable,Z as ErrorState,Y as Loading,$ as WidgetDashboardWithWidget,J as WithComparison,Ue as __namedExportsOrder,He as default};