import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qt as o,R as s,W as c}from"./charts-provider-DFa5K7q9.js";import{t as l}from"./donut-BO8dib6y.js";import{a as u,c as d,d as f,i as p,l as m,o as h}from"./with-widget-canvas-CbqnxDLq.js";import{B as g,F as ee,I as _,P as te,R as v,U as y,t as b,z as x}from"./reports-tjlyJm0_.js";function S(){let{reportParams:e}=c(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:s,hasData:u,isError:d,error:f,refetch:p}=te(e),m=t.data?.summary,h=n.data?.summary;return(0,T.jsx)(l,{segments:(0,w.useMemo)(()=>m?[{key:`attendance_status_booked`,label:r(`Booked`,`jetpack-woocommerce-stats-pkg`)},{key:`attendance_status_checked_in`,label:r(`Checked In`,`jetpack-woocommerce-stats-pkg`)},{key:`attendance_status_no_show`,label:r(`No Show`,`jetpack-woocommerce-stats-pkg`)},{key:`status_cancelled`,label:r(`Cancelled`,`jetpack-woocommerce-stats-pkg`),muted:!0}].map(e=>({label:e.label,value:m[e.key]||0,previousValue:h?.[e.key],muted:e.muted})):[],[m,h]),status:{isLoading:a,isFetching:s,isError:d&&!u,hasComparison:i,refetch:p},error:o(f,{retryDescription:r(`We couldn't load bookings data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p}),format:E})}function C({attributes:e={}}){return(0,T.jsx)(s,{attributes:e,children:(0,T.jsx)(S,{})})}var w,T,E,ne=e((()=>{ee(),i(),w=t(n(),1),b(),T=a(),E={type:`number`,options:{useMultipliers:!1,decimals:0}}})),D,O,k,A,j,M,N,P,F,I=e((()=>{D=`woocommerce-analytics/bookings-by-status`,O=`jpa/chart-bar`,k=`Bookings by status`,A=`Number of bookings by status over the selected time period.`,j={content:`Number of bookings by status over the selected time period.`},M=`bookings`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}}));function L({withComparison:e}){return(0,z.jsx)(C,{attributes:{reportParams:v({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(m,{...t,widgetType:U,renderModule:V,renderComponent:C,attributes:{reportParams:v({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{_(),ne(),I(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,y(),V=`storybook/bookings-by-status`,H=x.bookingsByDate,U=h(F),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/BookingsByStatus`,component:C,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Bookings by status" widget. Breaks the bookings of the period down into Booked, Checked In, No Show and Cancelled from the summary of the store bookings report, with an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await B(await t.findByText(`1,256`)).toBeVisible(),await B(t.getByText(`2,290`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[p]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...g(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...d,withComparison:!0},argTypes:{...f,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderBookingsByStatusWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(BOOKINGS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};