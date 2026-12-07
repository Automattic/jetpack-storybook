import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{Kn as o}from"./build-module-BUE9R9_f.js";import{R as s,q as c,tn as l}from"./charts-provider-Bzpi3hN8.js";import{t as u}from"./locations-W8ILqOAn.js";import{r as d}from"./with-story-router-Ca4waw1W.js";import{a as f,c as p,d as ee,i as m,l as te,o as ne}from"./with-widget-canvas-BKXr7QB5.js";import{B as re,I as h,L as ie,N as ae,P as g,R as _,l as v,t as y}from"./reports-CF43IgH1.js";var b,x,S,oe=e((()=>{b=`_root_1o3bg_1`,x=`_locations_1o3bg_6`,S={root:b,locations:x}}));function C(e){let{primary:t,comparison:n,hasComparison:r,isLoading:i,isFetching:a,hasData:o,isError:s,error:c,refetch:l}=v(e,{groupBy:`country`,limit:15});return{rows:(0,w.useMemo)(()=>{let e=new Map(T(n.data?.data??[]).map(e=>[e.id,e.value]));return T(t.data?.data??[]).map(t=>({...t,previousValue:e.get(t.id)}))},[t.data,n.data]),hasComparison:r,isLoading:i,isFetching:a,hasData:o,isError:s,error:c,refetch:l}}var w,T,se=e((()=>{w=t(n(),1),y(),T=e=>e.map(e=>({id:e.country_code.toLowerCase(),label:e.country_name||e.label,value:e.visitors}))}));function E(){let{reportParams:e}=c(),{rows:t,hasComparison:n,isLoading:i,isFetching:a,hasData:s,isError:d,error:f,refetch:p}=C(e);return(0,O.jsx)(o,{className:S.root,direction:`column`,children:(0,O.jsx)(`div`,{className:S.locations,children:(0,O.jsx)(u,{valueLabel:r(`Store visitors`,`jetpack-woocommerce-stats-pkg`),rows:t,status:{isLoading:i,isFetching:a,isError:d&&!s,hasComparison:n,refetch:p},error:l(f,{retryDescription:r(`We couldn't load location data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:p})})})})}function D({attributes:e={}}){return(0,O.jsx)(s,{attributes:e,children:(0,O.jsx)(E,{})})}var O,ce=e((()=>{ae(),i(),oe(),se(),O=a()})),k,A,j,M,N,P,F,I,L,le=e((()=>{k=`woocommerce-analytics/visitors-by-location`,A=`jpa/map-marker`,j=`Store visitors by location`,M=`See where your store visitors are located geographically.`,N={content:`See where your store visitors are located geographically.`},P=`visitors`,F=`framed`,I=`jetpack-woocommerce-stats-pkg`,L={name:k,icon:A,title:j,description:M,help:N,category:P,presentation:F,textdomain:I}}));function R({withComparison:e}){return(0,z.jsx)(D,{attributes:{reportParams:h({withComparison:e})}})}function ue({withComparison:e,...t}){return(0,z.jsx)(te,{...t,widgetType:U,renderModule:V,renderComponent:D,attributes:{reportParams:h({withComparison:e})}})}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{g(),ce(),le(),z=a(),{expect:B}=__STORYBOOK_MODULE_TEST__,re(),V=`storybook/visitors-by-location`,H=ie.sessionsByLocation,U=ne(L),W={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},G={title:`Packages/WooCommerce Stats/Widgets/VisitorsByLocation`,component:D,tags:[`autodocs`],argTypes:W,parameters:{docs:{description:{component:`The "Store visitors by location" widget. Ranks the countries the store visitors of the period came from, read from the sessions by location report, beside a world map that places them, with an optional previous-period comparison.`}}}},K={render:R,args:{withComparison:!1},decorators:[m,d],play:async({canvasElement:e})=>{let t=f(e);await B(await t.findByText(`United States`)).toBeVisible(),await B(t.getByText(`15.5K`)).toBeVisible(),await B(t.getByText(`15,494`)).toBeInTheDocument(),await B(t.getByText(`XK`)).toBeVisible(),await B(t.getByText(`Netherlands`)).toBeInTheDocument(),await B(t.queryByText(`Brazil`)).not.toBeInTheDocument(),await B(t.queryByText(`+13%`)).not.toBeInTheDocument()}},q={render:R,args:{withComparison:!0},decorators:[m,d],play:async({canvasElement:e})=>{let t=f(e);await B(await t.findByText(`+13%`)).toBeVisible(),await B(t.getByText(`No comparison data`)).toBeInTheDocument()}},J={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],..._(H,`loading`)},Y={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],..._(H,`empty`)},X={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],..._(H,`error`)},Z={render:R,args:{withComparison:!1},tags:[`!autodocs`],decorators:[m,d],..._(H,`error-retryable`)},Q={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(ue,{...e}),args:{...p,widgetWidth:2,withComparison:!0},argTypes:{...ee,...W}},$=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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