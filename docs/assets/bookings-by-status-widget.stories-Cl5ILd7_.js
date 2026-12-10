import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-CKCoB65E.js";import{a as o,c as s,d as c,i as l,l as u,o as d}from"./with-widget-canvas-GYfvcJZz.js";import{t as ee}from"./describe-error-DsDtHj2-.js";import{t as f}from"./donut-DYQIOu9H.js";import{r as p}from"./context-CCSOLDMa.js";import{B as m,F as h,I as g,P as _,R as v,U as y,t as b,z as te}from"./reports-CVkmSp3L.js";function x(){let{reportParams:e}=p(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=_(e),d=t.data?.summary,m=r.data?.summary,h=(0,C.useMemo)(()=>d?[{key:`attendance_status_booked`,label:n(`Booked`,`jetpack-woocommerce-stats-pkg`)},{key:`attendance_status_checked_in`,label:n(`Checked In`,`jetpack-woocommerce-stats-pkg`)},{key:`attendance_status_no_show`,label:n(`No Show`,`jetpack-woocommerce-stats-pkg`)},{key:`status_cancelled`,label:n(`Cancelled`,`jetpack-woocommerce-stats-pkg`),muted:!0}].map(e=>({label:e.label,value:d[e.key]||0,previousValue:m?.[e.key],muted:e.muted})):[],[d,m]);return(0,w.jsx)(f,{segments:h,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:ee(l,{retryDescription:n(`We couldn't load bookings data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),format:T})}function S({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(x,{})})}var C,w,T;function E(){return(E=e((()=>{h(),r(),C=t(),b(),w=i(),T={type:`number`,options:{useMultipliers:!1,decimals:0}}})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=`woocommerce-analytics/bookings-by-status`,O=`jpa/chart-bar`,k=`Bookings by status`,A=`Number of bookings by status over the selected time period.`,j={content:`Number of bookings by status over the selected time period.`},M=`bookings`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}})))()}function L({withComparison:e}){return(0,R.jsx)(S,{attributes:{reportParams:v({withComparison:e})}})}function ne({withComparison:e,...t}){return(0,R.jsx)(u,{...t,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:v({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),E(),I(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,y(),B=`storybook/bookings-by-status`,V=te.bookingsByDate,H=d(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/BookingsByStatus`,component:S,tags:[`autodocs`],argTypes:U,parameters:{docs:{description:{component:`The "Bookings by status" widget. Breaks the bookings of the period down into Booked, Checked In, No Show and Cancelled from the summary of the store bookings report, with an optional previous-period comparison.`}}}},G={render:L,args:{withComparison:!1},decorators:[l],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`1,256`)).toBeVisible(),await z(t.getByText(`2,290`)).toBeVisible()}},K={render:L,args:{withComparison:!0},decorators:[l]},q={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`loading`)},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`empty`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`error`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l],...m(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(ne,{...e}),args:{...s,withComparison:!0},argTypes:{...c,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('1,256')).toBeVisible();
    await expect(canvas.getByText('2,290')).toBeVisible();
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <BookingsByStatusDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};