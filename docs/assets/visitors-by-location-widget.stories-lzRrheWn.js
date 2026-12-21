import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{t as a}from"./stack-yGOB8b0K.js";import{u as o}from"./register-report-mocks-Bh31N8fC.js";import{a as s,c,i as l,o as u,p as ee,u as te}from"./with-widget-canvas-BQjMREwU.js";import{r as d}from"./with-story-router-WqRf0S0m.js";import{G as ne,K as re,W as ie,X as ae,Z as oe,d as se,et as f,q as p,t as ce}from"./reports-DoGV5bix.js";import{t as le}from"./describe-error-D0-2ObZQ.js";import{r as ue}from"./context-CCSOLDMa.js";import{t as m}from"./locations-8W3gFh-z.js";var h,g,_;function v(){return(v=e((()=>{h=`_root_1o3bg_1`,g=`_locations_1o3bg_6`,_={root:h,locations:g}})))()}function y(e){let{primary:t,comparison:n,hasComparison:r,isLoading:i,isFetching:a,hasData:o,isError:s,error:c,refetch:l}=se(e,{groupBy:`country`,limit:15});return{rows:(0,b.useMemo)(()=>{let e=new Map(x(n.data?.data??[]).map(e=>[e.id,e.value]));return x(t.data?.data??[]).map(t=>({...t,previousValue:e.get(t.id)}))},[t.data,n.data]),hasComparison:r,isLoading:i,isFetching:a,hasData:o,isError:s,error:c,refetch:l}}var b,x;function S(){return(S=e((()=>{b=t(),ce(),x=e=>e.map(e=>({id:e.country_code.toLowerCase(),label:e.country_name||e.label,value:e.visitors}))})))()}function C(){let{reportParams:e}=ue(),{rows:t,hasComparison:r,isLoading:i,isFetching:o,hasData:s,isError:c,error:l,refetch:u}=y(e);return(0,T.jsx)(a,{className:_.root,direction:`column`,children:(0,T.jsx)(`div`,{className:_.locations,children:(0,T.jsx)(m,{valueLabel:n(`Store visitors`,`jetpack-woocommerce-stats-pkg`),rows:t,status:{isLoading:i,isFetching:o,isError:c&&!s,hasComparison:r,refetch:u},error:le(l,{retryDescription:n(`We couldn't load location data. Please try again in a moment.`,`jetpack-woocommerce-stats-pkg`),onRetry:u})})})})}function w({attributes:e={}}){return(0,T.jsx)(o,{attributes:e,children:(0,T.jsx)(C,{})})}var T;function E(){return(E=e((()=>{ie(),r(),v(),S(),T=i()})))()}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{D=`woocommerce-analytics/visitors-by-location`,O=`jpa/map-marker`,k=`Store visitors by location`,A=`See where your store visitors are located geographically.`,j={content:`See where your store visitors are located geographically.`},M=`visitors`,N=`framed`,P=`jetpack-woocommerce-stats-pkg`,F={name:D,icon:O,title:k,description:A,help:j,category:M,presentation:N,textdomain:P}})))()}function L({withComparison:e}){return(0,R.jsx)(w,{attributes:{reportParams:f({withComparison:e})}})}function de({withComparison:e,...t}){return(0,R.jsx)(te,{...t,widgetType:H,renderModule:B,renderComponent:w,attributes:{reportParams:f({withComparison:e})}})}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),E(),I(),R=i(),{expect:z}=__STORYBOOK_MODULE_TEST__,ae(),B=`storybook/visitors-by-location`,V=re.sessionsByLocation,H=u(F),U={withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},W={title:`Packages/WooCommerce Stats/Widgets/VisitorsByLocation`,component:w,tags:[`autodocs`,`mocked-site`],beforeEach:oe,argTypes:U,parameters:{docs:{description:{component:`The "Store visitors by location" widget. Ranks the countries the store visitors of the period came from, read from the sessions by location report, beside a world map that places them, with an optional previous-period comparison.`}}}},G={render:L,args:{withComparison:!1},decorators:[l,d],play:async({canvasElement:e})=>{let t=s(e);await z(await t.findByText(`United States`)).toBeVisible(),await z(t.getByText(`15.5K`)).toBeVisible(),await z(t.getByText(`15,494`)).toBeInTheDocument(),await z(t.getByText(`XK`)).toBeVisible(),await z(t.getByText(`Netherlands`)).toBeInTheDocument(),await z(t.queryByText(`Brazil`)).not.toBeInTheDocument(),await z(t.queryByText(`+13%`)).not.toBeInTheDocument()}},K={render:L,args:{withComparison:!0},decorators:[l,d],play:async({canvasElement:e})=>{let t=s(e);await z(await t.findByText(`+13%`)).toBeVisible(),await z(t.getByText(`No comparison data`)).toBeInTheDocument()}},q={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l,d],...p(V,`loading`)},J={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l,d],...p(V,`empty`)},Y={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l,d],...p(V,`error`)},X={render:L,args:{withComparison:!1},tags:[`!autodocs`],decorators:[l,d],...p(V,`error-retryable`)},Z={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(de,{...e}),args:{...c,widgetWidth:2,withComparison:!0},argTypes:{...ee,...U}},Q=[`Default`,`WithComparison`,`Loading`,`Empty`,`ErrorState`,`ErrorRetryable`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`The report ranks more countries than the list shows. One has no name, so the widget labels it
with its code.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`Japan has no row in the comparison window, so its row has no percentage change.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'loading')
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'empty')
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'error')
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderVisitorsByLocationWidget,
  args: {
    withComparison: false
  },
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  ...forceWooReportState(LOCATION_REPORT_PATH, 'error-retryable')
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,J as Empty,X as ErrorRetryable,Y as ErrorState,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};