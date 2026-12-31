import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{G as o,K as s}from"./component-B3Z1zRUE.js";import{d as c,n as l,r as u,s as d,u as f}from"./register-report-mocks-utRv4bWQ.js";import{M as p,c as m,d as h,i as g,j as _,n as v,o as y,p as ee,r as te,s as ne,t as re,u as ie}from"./with-widget-canvas-BY9GXlxu.js";import{n as ae,t as oe}from"./geo-chart-DbEBMwKn.js";import{lt as se,st as b,v as ce}from"./report-params-DdoMKHaS.js";import{n as le,t as ue}from"./use-report-actions-CL7RYkMv.js";import{n as x,r as de,t as fe}from"./use-stats-email-breakdown-CXtxlqp5.js";import{t as pe}from"./flag-url-7Hi0_hrB.js";import{n as me}from"./safe-http-url-BRucu7rO.js";import{r as he,t as ge}from"./use-chart-name-BhQs4yOo.js";import{n as _e,t as ve}from"./widget-state-DY3QiK4z.js";import{n as ye,r as be}from"./context-CCSOLDMa.js";import{n as xe,t as Se}from"./leaderboard-chart-CGWCUOLe.js";import{n as Ce,r as we}from"./leaderboard-row-TerWTKB_.js";import{n as Te,t as Ee}from"./with-chart-theme-DWeBDFPS.js";var S,C,w,T,E,D;function O(){return(O=e((()=>{S=`_root_g10fy_1`,C=`_content_g10fy_10`,w=`_locationContent_g10fy_20`,T=`_leaderboard_g10fy_29`,E=`_map_g10fy_36`,D={root:S,content:C,locationContent:w,leaderboard:T,map:E}})))()}function k(e){return(e?.data?.[0]?.items??[]).map(e=>({label:String(e.label??``),value:e.value,countryCode:e.countryCode,countryFull:e.countryFull?String(e.countryFull):void 0,link:e.link,isOther:e.isOther}))}function De({postId:e,view:t,metric:n,max:r}){let i=t===`links`,o=i?`country`:A[t],s=de(e,o,{enabled:!i&&n===`opens`}),c=x(e,o,{enabled:!i&&n===`clicks`}),l=x(e,`link`,{enabled:i}),u=x(e,`user-content-link`,{enabled:i}),d=n===`clicks`?c:s,f=i?[l,u]:[d],p=l.data,m=u.data,h=d.data,g=(0,a.useMemo)(()=>(i?[...k(p).filter(e=>!e.link),...k(m).filter(e=>!!e.link)].sort(_):k(h)).map((e,t)=>({...e,id:t})),[i,p,m,h]);return{allRows:g,rows:(0,a.useMemo)(()=>g.slice(0,r>0?r:void 0),[g,r]),isLoading:f.some(e=>e.isLoading),isFetching:f.some(e=>e.isFetching),isError:f.some(e=>e.isError&&e.data===void 0),csvIsError:f.some(e=>e.isError),csvIsPlaceholderData:f.some(e=>e.isPlaceholderData),refetch:()=>f.forEach(e=>e.refetch())}}var A;function j(){return(j=e((()=>{p(),fe(),i(),A={countries:`country`,devices:`device`,clients:`client`}})))()}function Oe(e,n){return[[t(`Country`,`jetpack-premium-analytics-pkg`),t(n===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`)],...e.filter(e=>!!e.countryCode).map(e=>[e.countryCode,e.value])]}function ke(e,t){return e.map(e=>{let n=t===`countries`?{kind:`flag`,url:e.countryCode?pe(e.countryCode)??void 0:void 0,country:e.countryFull??e.label}:{kind:`none`},r=t===`links`?me(e.link):null;return{id:String(e.id),...Ce({label:e.label,media:n,action:r?{kind:`link`,href:r}:{kind:`static`}}),currentValue:e.value}})}function Ae(e){switch(e){case`devices`:return t(`Devices`,`jetpack-premium-analytics-pkg`);case`clients`:return t(`Email clients`,`jetpack-premium-analytics-pkg`);case`links`:return t(`Links`,`jetpack-premium-analytics-pkg`);default:return t(`Countries`,`jetpack-premium-analytics-pkg`)}}function je(e){switch(e){case`devices`:return t(`No device data for this email yet.`,`jetpack-premium-analytics-pkg`);case`clients`:return t(`No email client data for this email yet.`,`jetpack-premium-analytics-pkg`);case`links`:return t(`No link clicks for this email yet.`,`jetpack-premium-analytics-pkg`);default:return t(`No country data for this email yet.`,`jetpack-premium-analytics-pkg`)}}function Me(e,n){let r={countries:t(`Country`,`jetpack-premium-analytics-pkg`),devices:t(`Device`,`jetpack-premium-analytics-pkg`),clients:t(`Email client`,`jetpack-premium-analytics-pkg`),links:t(`Link`,`jetpack-premium-analytics-pkg`)},i=[{label:r[e]??r.countries,getValue:e=>e.label},{label:t(e===`links`||n===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`),getValue:e=>e.value}];return e===`links`?[...i,{label:t(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.link??``}]:i}function Ne({view:e,metric:t,showMap:n}){let{reportParams:r}=be(),i=ce(r.post_id),{allRows:o,rows:s,isLoading:c,isFetching:l,isError:u,csvIsError:d,csvIsPlaceholderData:f,refetch:p}=De({postId:i,view:e,metric:t,max:10}),m=(0,a.useMemo)(()=>Me(e,t),[e,t]);return le({csv:{rows:o,columns:m,filenamePrefix:`email-${i}-${e}-${e===`links`?`clicks`:t}`,hasDateRange:!1,status:{isLoading:c,isError:d,isPlaceholderData:f}}}),(0,N.jsx)(F,{rows:s,mapRows:o,view:e,showMap:n,metric:t,isLoading:c,isFetching:l,isError:u,hasEmail:i>0,onRetry:p})}function M({attributes:e={}}){let t=e.view??`countries`,n=e.metric??`opens`,r=e.showMap??!1;return(0,N.jsx)(f,{attributes:e,children:(0,N.jsx)(Ne,{view:t,metric:n,showMap:r})})}var N,P,F;function I(){return(I=e((()=>{ae(),xe(),c(),_e(),we(),ge(),ue(),ye(),o(),i(),n(),O(),j(),N=r(),P={type:`number`,options:{useMultipliers:!0,decimals:0}},F=({rows:e=[],mapRows:n=e,view:r=`countries`,showMap:i=!1,metric:o=`opens`,isLoading:c=!1,isFetching:l=!1,isError:u=!1,hasEmail:d=!0,onRetry:f})=>{let p=he(),m=(0,a.useMemo)(()=>ke(e,r),[e,r]),h=(0,a.useMemo)(()=>Oe(n,o),[n,o]),[g,_]=(0,a.useState)(),v=s(e=>{let t=e[0]?.contentRect;if(t){let e=Math.round(t.width);_(t=>t===e?t:e)}}),y=i&&r===`countries`&&h.length>1&&(g??0)>=720;return(0,N.jsx)(`div`,{ref:v,className:D.root,children:(0,N.jsx)(ve,{isLoading:c,isFetching:l,isError:u,isEmpty:e.length===0,error:{description:t(`We couldn't load this email's breakdown. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:f?[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:f}]:void 0},empty:{description:d?je(r):t(`Select an email to see its breakdown.`,`jetpack-premium-analytics-pkg`)},children:(0,N.jsxs)(`div`,{className:y?D.locationContent:D.content,children:[(0,N.jsx)(Se,{className:D.leaderboard,data:m,withComparison:!1,withOverlayLabel:!0,showLegend:!1,dataFormat:P,columns:{label:Ae(r),metric:r===`links`?`clicks`:o}}),y&&(0,N.jsx)(`div`,{className:D.map,"data-testid":`email-breakdown-map`,children:(0,N.jsx)(oe,{data:h,ariaLabel:p})})]})})})}})))()}var L;function R(){return(R=e((()=>{L={attributes:[],example:{attributes:{view:`countries`,metric:`opens`}}}})))()}var z,Pe,Fe,Ie,Le,Re,ze,Be;function Ve(){return(Ve=e((()=>{z=`jpa/email-breakdown`,Pe=`jpa/envelope`,Fe=`Email breakdown`,Ie=`Breaks a sent email down by countries, devices, email clients, or clicked links.`,Le={content:`Breaks a sent email down by countries, devices, email clients, or clicked links.`},Re=`stats`,ze=`framed`,Be={name:z,icon:Pe,title:Fe,description:Ie,help:Le,category:Re,presentation:ze}})))()}function He({view:e,metric:t,showMap:n}){return(0,V.jsx)(M,{attributes:{reportParams:{...b(),post_id:H},view:e,metric:t,showMap:n}})}function B(e){return(0,V.jsx)(M,{attributes:{reportParams:{...b(!1),post_id:e},view:`countries`,metric:`opens`}})}function Ue({view:e,metric:t,showMap:n,...r}){return(0,V.jsx)(ie,{...r,widgetType:y(Be,L),renderModule:We,renderComponent:M,attributes:{reportParams:{...b(!0),post_id:H},view:e,metric:t,showMap:n}})}var V,We,H,U,W,Ge,G,Ke,K,q,J,Y,X,Z,Q,qe;function $(){return($=e((()=>{se(),l(),Ee(),h(),ne(),te(),I(),R(),Ve(),V=r(),u(),We=`storybook/email-breakdown`,H=1234,U=[`countries`,`devices`,`clients`,`links`],W=[`opens`,`clicks`],Ge=`802px`,G=(e,t)=>(0,V.jsx)(re,{mode:v(t),width:t.args.showMap&&t.args.view===`countries`?Ge:void 0,children:(0,V.jsx)(e,{})}),Ke={title:`Packages/Premium Analytics/Widgets/EmailBreakdown`,component:M,tags:[`autodocs`],argTypes:{view:{control:`select`,options:U},metric:{control:`select`,options:W},showMap:{control:`boolean`}},parameters:{docs:{description:{component:'The "Email breakdown" widget. Breaks a single sent email down by countries, devices, email clients, or clicked links, rendered as a leaderboard. Neither `view` nor `metric` is user-editable — the post detail page pins both per card, so the host renders no settings affordance. The `metric` attribute picks the opens or clicks breakdown for the dimension views, while `links` always reads the clicks breakdown (merging internal link types with clicked user-content links, like the Calypso links module). Scoped to one email via a mocked `reportParams.post_id`. The email breakdown endpoints have no comparison period, so the widget renders without deltas.'}}},decorators:[Te]},K={render:He,args:{view:`countries`,metric:`opens`,showMap:!1},decorators:[G]},q={render:He,args:{view:`countries`,metric:`clicks`,showMap:!0},decorators:[G]},J={render:()=>B(5601),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(d(`stats/opens/emails`,`loading`),()=>d(`stats/opens/emails`,null))},Y={render:()=>B(5602),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(d(`stats/opens/emails`,`error`),()=>d(`stats/opens/emails`,null))},X={render:()=>B(5603),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(d(`stats/opens/emails`,`empty`),()=>d(`stats/opens/emails`,null))},Z={render:()=>(0,V.jsx)(M,{attributes:{reportParams:b(!1),view:`countries`}}),decorators:[g]},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(Ue,{...e}),args:{...m,view:`countries`,metric:`opens`,showMap:!1},argTypes:{...ee,view:{control:`select`,options:U},metric:{control:`select`,options:W},showMap:{control:`boolean`}}},qe=[`Default`,`LocationClicksWithMap`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderEmailBreakdown,
  args: {
    view: 'countries',
    metric: 'opens',
    showMap: false
  },
  decorators: [withMapAwareWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`Default populated state — the selected email broken down by country.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderEmailBreakdown,
  args: {
    view: 'countries',
    metric: 'clicks',
    showMap: true
  },
  decorators: [withMapAwareWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`The country map beside the countries leaderboard, as the two-column
"Locations" card on the post detail Email clicks tab renders it. The
widget only mounts the map at container widths of 720px and up, so the canvas
widens to a two-column card while \`showMap\` is on for the countries view.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailBreakdownForState(5601),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'loading');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailBreakdownForState(5602),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'error');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderEmailBreakdownForState(5603),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/opens/emails', 'empty');
    return () => setReportMockState('stats/opens/emails', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows its empty state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <EmailBreakdownRender attributes={{
    reportParams: getDefaultQueryParams(false),
    view: 'countries'
  }} />,
  decorators: [withWidgetCanvas]
}`,...Z.parameters?.docs?.source},description:{story:'No email selected: `reportParams.post_id` is unset, so no request is made and\nthe empty state prompts to select an email instead of "no data yet".',...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <EmailBreakdownDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    view: 'countries',
    metric: 'opens',
    showMap: false
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    view: {
      control: 'select',
      options: VIEW_OPTIONS
    },
    metric: {
      control: 'select',
      options: METRIC_OPTIONS
    },
    showMap: {
      control: 'boolean'
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Y as Error,J as Loading,q as LocationClicksWithMap,Z as NoEmailSelected,Q as WidgetDashboardWithWidget,qe as __namedExportsOrder,Ke as default};