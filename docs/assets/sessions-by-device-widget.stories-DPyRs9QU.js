import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{u as a}from"./register-report-mocks-Bq4rtkb5.js";import{a as o,c as s,i as c,o as l,p as u,u as d}from"./with-widget-canvas-06E5Bg7l.js";import{B as f,G as ee,H as p,K as te,V as ne,Y as m,p as re,t as ie,z as h}from"./reports-C0wva_ZV.js";import{t as ae}from"./describe-error-PDNJ_O5D.js";import{t as g}from"./donut-DODHcLHL.js";import{r as oe}from"./context-CCSOLDMa.js";function _(e){let t=new Map;for(let n of e?.data??[]){let e=t.get(b(n));t.set(b(n),{device_type:e?.device_type??n.device_type,active_sessions:(e?.active_sessions??0)+n.active_sessions})}return t}function se(e,t){let n=_(e),r=_(t),i=[...n].map(([e,n])=>({label:y(n.device_type),value:n.active_sessions,previousValue:t?r.get(e)?.active_sessions??0:void 0}));for(let[e,t]of r)n.has(e)||i.push({label:y(t.device_type),value:0,previousValue:t.active_sessions});return i}var v,y,b;function x(){return(x=e((()=>{r(),v={mobile:n(`Mobile`,`jetpack-woocommerce-stats-pkg`),desktop:n(`Desktop`,`jetpack-woocommerce-stats-pkg`),tablet:n(`Tablet`,`jetpack-woocommerce-stats-pkg`)},y=e=>v[e.toLowerCase()]||e||n(`Unknown`,`jetpack-woocommerce-stats-pkg`),b=e=>e.device_type.toLowerCase()})))()}function ce(){let{reportParams:e}=oe(),{primary:t,comparison:r,hasComparison:i,isLoading:a,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=re(e),d=(0,C.useMemo)(()=>se(t.data,r.data),[t.data,r.data]);return(0,w.jsx)(g,{segments:d,status:{isLoading:a,isFetching:o,isError:c&&!s,hasComparison:i,refetch:u},error:ae(l,{retryDescription:n(`We couldn't load sessions data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u}),variant:`half-ring`,total:t.data?.summary.total_sessions,previousTotal:r.data?.summary.total_sessions})}function S({attributes:e={}}){return(0,w.jsx)(a,{attributes:e,children:(0,w.jsx)(ce,{})})}var C,w;function T(){return(T=e((()=>{h(),r(),C=t(),ie(),x(),w=i()})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{E=`woocommerce-analytics/sessions-by-device`,D=`jpa/chart-bar`,O=`Sessions by device`,k=`Shows the sessions breakdown by device type over the selected time period.`,A={content:`See how store sessions are split by device type.`},j=`store`,M=`framed`,N=`jetpack-woocommerce-stats-pkg`,P={name:E,icon:D,title:O,description:k,help:A,category:j,presentation:M,textdomain:N}})))()}function I({withComparison:e}){return(0,R.jsx)(S,{attributes:{reportParams:m({withComparison:e})}})}function L({withComparison:e,...t}){return(0,R.jsx)(d,{...t,widgetType:H,renderModule:B,renderComponent:S,attributes:{reportParams:m({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),T(),F(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,ee(),B=`storybook/sessions-by-device`,V=ne.sessionsByDevice,H=l(P),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/SessionsByDevice`,component:S,tags:[`autodocs`,`mocked-site`],beforeEach:te,argTypes:U,parameters:{docs:{description:{component:`The "Sessions by device" widget. Splits the sessions of the period by device category as a half ring, with the total the report states under the arc and an optional previous-period comparison.`}}}},G={render:I,args:{withComparison:!1},decorators:[c],play:async({canvasElement:e})=>{let t=o(e);await z(await t.findByText(`Mobile`)).toBeVisible(),await z(await t.findByText(`Unknown`)).toBeVisible()}},K={render:I,args:{withComparison:!0},decorators:[c]},q={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...p(V,`loading`)},J={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...p(V,`empty`)},Y={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...p(V,`error`)},X={render:I,args:{withComparison:!1},tags:[`!autodocs`],decorators:[c],...p(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(L,{...e}),args:{...s,withComparison:!0},argTypes:{...u,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`The report includes sessions with no device type, which the legend names "Unknown", and states
a total above the sum of its rows, as the real report can.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderSessionsByDeviceWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  ...forceWooReportState(SESSIONS_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};