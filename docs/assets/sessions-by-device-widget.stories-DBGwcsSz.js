import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{R as o,q as s,tn as c}from"./charts-provider-FrVh7CDx.js";import{t as l}from"./donut-Bprshn0t.js";import{a as u,c as d,d as f,i as p,l as ee,o as te}from"./with-widget-canvas-Blf0XNQ2.js";import{E as m,O as ne,S as re,T as h,a as g,t as _,w as v,x as y}from"./reports-JBNow8qh.js";function b(e){let t=new Map;for(let n of e?.data??[]){let e=t.get(C(n));t.set(C(n),{device_type:e?.device_type??n.device_type,active_sessions:(e?.active_sessions??0)+n.active_sessions})}return t}function ie(e,t){let n=b(e),r=b(t),i=[...n].map(([e,n])=>({label:S(n.device_type),value:n.active_sessions,previousValue:t?r.get(e)?.active_sessions??0:void 0}));for(let[e,t]of r)n.has(e)||i.push({label:S(t.device_type),value:0,previousValue:t.active_sessions});return i}var x,S,C,ae=e((()=>{i(),x={mobile:r(`Mobile`,`jetpack-woocommerce-stats-pkg`),desktop:r(`Desktop`,`jetpack-woocommerce-stats-pkg`),tablet:r(`Tablet`,`jetpack-woocommerce-stats-pkg`)},S=e=>x[e.toLowerCase()]||e||r(`Unknown`,`jetpack-woocommerce-stats-pkg`),C=e=>e.device_type.toLowerCase()}));function w(){let{reportParams:e}=s(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:o,hasData:u,isError:d,error:f,refetch:p}=g(e);return(0,D.jsx)(l,{segments:(0,E.useMemo)(()=>ie(t.data,n.data),[t.data,n.data]),status:{isLoading:a,isFetching:o,isError:d&&!u,hasComparison:i,refetch:p},error:c(f,{retryDescription:r(`We couldn't load sessions data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p}),variant:`half-ring`,total:t.data?.summary.total_sessions,previousTotal:n.data?.summary.total_sessions})}function T({attributes:e={}}){return(0,D.jsx)(o,{attributes:e,children:(0,D.jsx)(w,{})})}var E,D,oe=e((()=>{y(),i(),E=t(n(),1),_(),ae(),D=a()})),O,k,A,j,M,N,P,F,I,se=e((()=>{O=`woocommerce-analytics/sessions-by-device`,k=`jpa/chart-bar`,A=`Sessions by device`,j=`Shows the sessions breakdown by device type over the selected time period.`,M={content:`See how store sessions are split by device type.`},N=`store`,P=`framed`,F=`jetpack-woocommerce-stats-pkg`,I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,textdomain:F}}));function L({withComparison:e}){return(0,z.jsx)(T,{attributes:{reportParams:v({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(ee,{...t,widgetType:U,renderModule:V,renderComponent:T,attributes:{reportParams:v({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{re(),oe(),se(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,ne(),V=`storybook/sessions-by-device`,H=h.sessionsByDevice,U=te(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/SessionsByDevice`,component:T,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Sessions by device" widget. Splits the sessions of the period by device category as a half ring, with the total the report states under the arc and an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1},decorators:[p],play:async({canvasElement:e})=>{let t=u(e);await B(await t.findByText(`Mobile`)).toBeVisible(),await B(await t.findByText(`Unknown`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[p]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...m(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...m(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...m(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[p],...m(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...d,withComparison:!0},argTypes:{...f,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('Mobile')).toBeVisible();
    await expect(await canvas.findByText('Unknown')).toBeVisible();
  }
}`,...K.parameters?.docs?.source},description:{story:`The report includes sessions with no device type, which the legend names "Unknown", and states
a total above the sum of its rows, as the real report can.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <SessionsByDeviceDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};