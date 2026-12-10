import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Qt as ee,R as o,W as s}from"./charts-provider-D7Fo4OfY.js";import{t as c}from"./donut-DNCCsEKN.js";import{a as l,c as u,d,i as f,l as te,o as ne}from"./with-widget-canvas-BjnJRkIm.js";import{B as p,F as re,I as ie,R as m,U as h,d as g,t as _,z as v}from"./reports-DfDjJGGf.js";function y(e){let t=new Map;for(let n of e?.data??[]){let e=t.get(S(n));t.set(S(n),{device_type:e?.device_type??n.device_type,active_sessions:(e?.active_sessions??0)+n.active_sessions})}return t}function ae(e,t){let n=y(e),r=y(t),i=[...n].map(([e,n])=>({label:x(n.device_type),value:n.active_sessions,previousValue:t?r.get(e)?.active_sessions??0:void 0}));for(let[e,t]of r)n.has(e)||i.push({label:x(t.device_type),value:0,previousValue:t.active_sessions});return i}var b,x,S,C=e((()=>{i(),b={mobile:r(`Mobile`,`jetpack-woocommerce-stats-pkg`),desktop:r(`Desktop`,`jetpack-woocommerce-stats-pkg`),tablet:r(`Tablet`,`jetpack-woocommerce-stats-pkg`)},x=e=>b[e.toLowerCase()]||e||r(`Unknown`,`jetpack-woocommerce-stats-pkg`),S=e=>e.device_type.toLowerCase()}));function oe(){let{reportParams:e}=s(),{primary:t,comparison:n,hasComparison:i,isLoading:a,isFetching:o,hasData:l,isError:u,error:d,refetch:f}=g(e);return(0,E.jsx)(c,{segments:(0,T.useMemo)(()=>ae(t.data,n.data),[t.data,n.data]),status:{isLoading:a,isFetching:o,isError:u&&!l,hasComparison:i,refetch:f},error:ee(d,{retryDescription:r(`We couldn't load sessions data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:f}),variant:`half-ring`,total:t.data?.summary.total_sessions,previousTotal:n.data?.summary.total_sessions})}function w({attributes:e={}}){return(0,E.jsx)(o,{attributes:e,children:(0,E.jsx)(oe,{})})}var T,E,D=e((()=>{re(),i(),T=t(n(),1),_(),C(),E=a()})),O,k,A,j,M,N,P,F,I,se=e((()=>{O=`woocommerce-analytics/sessions-by-device`,k=`jpa/chart-bar`,A=`Sessions by device`,j=`Shows the sessions breakdown by device type over the selected time period.`,M={content:`See how store sessions are split by device type.`},N=`store`,P=`framed`,F=`jetpack-woocommerce-stats-pkg`,I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,textdomain:F}}));function L({withComparison:e}){return(0,z.jsx)(w,{attributes:{reportParams:m({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(te,{...t,widgetType:U,renderModule:V,renderComponent:w,attributes:{reportParams:m({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{ie(),D(),se(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,h(),V=`storybook/sessions-by-device`,H=v.sessionsByDevice,U=ne(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/SessionsByDevice`,component:w,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Sessions by device" widget. Splits the sessions of the period by device category as a half ring, with the total the report states under the arc and an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1},decorators:[f],play:async({canvasElement:e})=>{let t=l(e);await B(await t.findByText(`Mobile`)).toBeVisible(),await B(await t.findByText(`Unknown`)).toBeVisible()}},q={render:L,args:{withComparison:!0},decorators:[f]},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...p(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...p(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...p(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[f],...p(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...u,withComparison:!0},argTypes:{...d,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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