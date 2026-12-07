import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Kn as o}from"./build-module-BUE9R9_f.js";import{R as s,q as c,tn as l}from"./charts-provider-QfYJWcn6.js";import{t as u}from"./locations-D3-n8Ra6.js";import{r as d}from"./with-story-router-B5mfxMhf.js";import{a as f,c as p,d as ee,i as m,l as te,o as ne}from"./with-widget-canvas-BuRV9z-6.js";import{B as h,F as re,I as ie,R as g,U as ae,l as _,t as oe,z as v}from"./reports-DbPTqOd0.js";var y,b,x,se=e((()=>{y=`_root_1o3bg_1`,b=`_locations_1o3bg_6`,x={root:y,locations:b}}));function S(e){let{primary:t,comparison:n,hasComparison:r,isLoading:i,isFetching:a,hasData:o,isError:s,error:c,refetch:l}=_(e,{groupBy:`country`,limit:15});return{rows:(0,C.useMemo)(()=>{let e=new Map(w(n.data?.data??[]).map(e=>[e.id,e.value]));return w(t.data?.data??[]).map(t=>({...t,previousValue:e.get(t.id)}))},[t.data,n.data]),hasComparison:r,isLoading:i,isFetching:a,hasData:o,isError:s,error:c,refetch:l}}var C,w,ce=e((()=>{C=t(n(),1),oe(),w=e=>e.map(e=>({id:e.country_code.toLowerCase(),label:e.country_name||e.label,value:e.visitors}))}));function le(){let{reportParams:e}=c(),{rows:t,hasComparison:n,isLoading:i,isFetching:a,hasData:s,isError:d,error:f,refetch:p}=S(e);return(0,E.jsx)(o,{className:x.root,direction:`column`,children:(0,E.jsx)(`div`,{className:x.locations,children:(0,E.jsx)(u,{valueLabel:r(`Store visitors`,`jetpack-woocommerce-stats-pkg`),rows:t,status:{isLoading:i,isFetching:a,isError:d&&!s,hasComparison:n,refetch:p},error:l(f,{retryDescription:r(`We couldn't load location data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p})})})})}function T({attributes:e={}}){return(0,E.jsx)(s,{attributes:e,children:(0,E.jsx)(le,{})})}var E,D=e((()=>{re(),i(),se(),ce(),E=a()})),O,k,A,j,M,N,P,F,I,ue=e((()=>{O=`woocommerce-analytics/visitors-by-location`,k=`jpa/map-marker`,A=`Store visitors by location`,j=`See where your store visitors are located geographically.`,M={content:`See where your store visitors are located geographically.`},N=`visitors`,P=`framed`,F=`jetpack-woocommerce-stats-pkg`,I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,textdomain:F}}));function L({withComparison:e}){return(0,z.jsx)(T,{attributes:{reportParams:g({withComparison:e})}})}function R({withComparison:e,...t}){return(0,z.jsx)(te,{...t,widgetType:U,renderModule:V,renderComponent:T,attributes:{reportParams:g({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{ie(),D(),ue(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,ae(),V=`storybook/visitors-by-location`,H=v.sessionsByLocation,U=ne(I),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/VisitorsByLocation`,component:T,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Store visitors by location" widget. Ranks the countries the store visitors of the period came from, read from the sessions by location report, beside a world map that places them, with an optional previous-period comparison.`}}}},K={render:L,args:{withComparison:!1},decorators:[m,d],play:async({canvasElement:e})=>{let t=f(e);await B(await t.findByText(`United States`)).toBeVisible(),await B(t.getByText(`15.5K`)).toBeVisible(),await B(t.getByText(`15,494`)).toBeInTheDocument(),await B(t.getByText(`XK`)).toBeVisible(),await B(t.getByText(`Netherlands`)).toBeInTheDocument(),await B(t.queryByText(`Brazil`)).not.toBeInTheDocument(),await B(t.queryByText(`+13%`)).not.toBeInTheDocument()}},q={render:L,args:{withComparison:!0},decorators:[m,d],play:async({canvasElement:e})=>{let t=f(e);await B(await t.findByText(`+13%`)).toBeVisible(),await B(t.getByText(`No comparison data`)).toBeInTheDocument()}},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],...h(H,`loading`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],...h(H,`empty`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],...h(H,`error`)},Z={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],...h(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(R,{...e}),args:{...p,widgetWidth:2,withComparison:!0},argTypes:{...ee,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('United States')).toBeVisible();
    await expect(canvas.getByText('15.5K')).toBeVisible();
    await expect(canvas.getByText('15,494')).toBeInTheDocument();
    await expect(canvas.getByText('XK')).toBeVisible();
    await expect(canvas.getByText('Netherlands')).toBeInTheDocument();
    await expect(canvas.queryByText('Brazil')).not.toBeInTheDocument();
    await expect(canvas.queryByText('+13%')).not.toBeInTheDocument();
  }
}`,...K.parameters?.docs?.source},description:{story:`The report ranks more countries than the list shows. One has no name, so the widget labels it
with its code.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  play: async ({
    canvasElement
  }) => {
    const canvas = withinWidgetCanvas(canvasElement);
    await expect(await canvas.findByText('+13%')).toBeVisible();
    await expect(canvas.getByText('No comparison data')).toBeInTheDocument();
  }
}`,...q.parameters?.docs?.source},description:{story:`Japan has no row in the comparison window, so its row has no percentage change.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'loading')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'empty')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'error')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'error-retryable')
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <VisitorsByLocationDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 2,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    ...storyControlArgTypes
  }
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Y as Empty,Z as ErrorRetryable,X as ErrorState,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};