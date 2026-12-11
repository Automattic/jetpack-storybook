import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{G as o,K as s}from"./component-y3dKleIi.js";import{d as c,n as l,r as u,s as d,u as f}from"./register-report-mocks-lQNpP5XF.js";import{M as p,c as m,d as h,i as g,j as ee,n as _,o as v,p as te,r as ne,s as re,t as ie,u as ae}from"./with-widget-canvas-Cq4J_blx.js";import{n as oe,t as se}from"./geo-chart-Dpcp-Qkt.js";import{Q as y,et as ce,l as le}from"./use-site-day-BzK_pneB.js";import{n as ue,t as de}from"./use-report-actions-B9yEz_lS.js";import{n as b,r as fe,t as pe}from"./use-stats-email-breakdown-C6ms1jpH.js";import{t as me}from"./flag-url-7Hi0_hrB.js";import{n as he}from"./safe-http-url-BRucu7rO.js";import{r as ge,t as _e}from"./use-chart-name-BhQs4yOo.js";import{n as ve,t as ye}from"./widget-state-BCW_zltT.js";import{n as be,r as xe}from"./context-CCSOLDMa.js";import{n as Se,t as Ce}from"./leaderboard-chart-BvVrMuHz.js";import{n as we,r as Te}from"./leaderboard-row-s2hZjmjA.js";import{n as Ee,t as De}from"./with-chart-theme-Cm2yfGp5.js";var x,S,Oe,ke,Ae,C;function je(){return(je=e((()=>{x=`_root_g10fy_1`,S=`_content_g10fy_10`,Oe=`_locationContent_g10fy_20`,ke=`_leaderboard_g10fy_29`,Ae=`_map_g10fy_36`,C={root:x,content:S,locationContent:Oe,leaderboard:ke,map:Ae}})))()}function w(e){return(e?.data?.[0]?.items??[]).map(e=>({label:String(e.label??``),value:e.value,countryCode:e.countryCode,countryFull:e.countryFull?String(e.countryFull):void 0,link:e.link,isOther:e.isOther}))}function Me({postId:e,view:t,metric:n,max:r}){let i=t===`links`,o=i?`country`:T[t],s=fe(e,o,{enabled:!i&&n===`opens`}),c=b(e,o,{enabled:!i&&n===`clicks`}),l=b(e,`link`,{enabled:i}),u=b(e,`user-content-link`,{enabled:i}),d=n===`clicks`?c:s,f=i?[l,u]:[d],p=l.data,m=u.data,h=d.data,g=(0,a.useMemo)(()=>(i?[...w(p).filter(e=>!e.link),...w(m).filter(e=>!!e.link)].sort(ee):w(h)).map((e,t)=>({...e,id:t})),[i,p,m,h]);return{allRows:g,rows:(0,a.useMemo)(()=>g.slice(0,r>0?r:void 0),[g,r]),isLoading:f.some(e=>e.isLoading),isFetching:f.some(e=>e.isFetching),isError:f.some(e=>e.isError&&e.data===void 0),csvIsError:f.some(e=>e.isError),csvIsPlaceholderData:f.some(e=>e.isPlaceholderData),refetch:()=>f.forEach(e=>e.refetch())}}var T;function E(){return(E=e((()=>{p(),pe(),i(),T={countries:`country`,devices:`device`,clients:`client`}})))()}function Ne(e,n){return[[t(`Country`,`jetpack-premium-analytics-pkg`),t(n===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`)],...e.filter(e=>!!e.countryCode).map(e=>[e.countryCode,e.value])]}function Pe(e,t){return e.map(e=>{let n=t===`countries`?{kind:`flag`,url:e.countryCode?me(e.countryCode)??void 0:void 0,country:e.countryFull??e.label}:{kind:`none`},r=t===`links`?he(e.link):null;return{id:String(e.id),...we({label:e.label,media:n,action:r?{kind:`link`,href:r}:{kind:`static`}}),currentValue:e.value}})}function Fe(e){switch(e){case`devices`:return t(`Devices`,`jetpack-premium-analytics-pkg`);case`clients`:return t(`Email clients`,`jetpack-premium-analytics-pkg`);case`links`:return t(`Links`,`jetpack-premium-analytics-pkg`);default:return t(`Countries`,`jetpack-premium-analytics-pkg`)}}function Ie(e){switch(e){case`devices`:return t(`No device data for this email yet.`,`jetpack-premium-analytics-pkg`);case`clients`:return t(`No email client data for this email yet.`,`jetpack-premium-analytics-pkg`);case`links`:return t(`No link clicks for this email yet.`,`jetpack-premium-analytics-pkg`);default:return t(`No country data for this email yet.`,`jetpack-premium-analytics-pkg`)}}function Le(e,n){let r={countries:t(`Country`,`jetpack-premium-analytics-pkg`),devices:t(`Device`,`jetpack-premium-analytics-pkg`),clients:t(`Email client`,`jetpack-premium-analytics-pkg`),links:t(`Link`,`jetpack-premium-analytics-pkg`)},i=[{label:r[e]??r.countries,getValue:e=>e.label},{label:t(e===`links`||n===`clicks`?`Clicks`:`Opens`,`jetpack-premium-analytics-pkg`),getValue:e=>e.value}];return e===`links`?[...i,{label:t(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.link??``}]:i}function Re({view:e,metric:t,showMap:n}){let{reportParams:r}=xe(),i=le(r.post_id),{allRows:o,rows:s,isLoading:c,isFetching:l,isError:u,csvIsError:d,csvIsPlaceholderData:f,refetch:p}=Me({postId:i,view:e,metric:t,max:10}),m=(0,a.useMemo)(()=>Le(e,t),[e,t]);return ue({csv:{rows:o,columns:m,filenamePrefix:`email-${i}-${e}-${e===`links`?`clicks`:t}`,hasDateRange:!1,status:{isLoading:c,isError:d,isPlaceholderData:f}}}),(0,O.jsx)(A,{rows:s,mapRows:o,view:e,showMap:n,metric:t,isLoading:c,isFetching:l,isError:u,hasEmail:i>0,onRetry:p})}function D({attributes:e={}}){let t=e.view??`countries`,n=e.metric??`opens`,r=e.showMap??!1;return(0,O.jsx)(f,{attributes:e,children:(0,O.jsx)(Re,{view:t,metric:n,showMap:r})})}var O,k,A;function j(){return(j=e((()=>{oe(),Se(),c(),ve(),Te(),_e(),de(),be(),o(),i(),n(),je(),E(),O=r(),k={type:`number`,options:{useMultipliers:!0,decimals:0}},A=({rows:e=[],mapRows:n=e,view:r=`countries`,showMap:i=!1,metric:o=`opens`,isLoading:c=!1,isFetching:l=!1,isError:u=!1,hasEmail:d=!0,onRetry:f})=>{let p=ge(),m=(0,a.useMemo)(()=>Pe(e,r),[e,r]),h=(0,a.useMemo)(()=>Ne(n,o),[n,o]),[g,ee]=(0,a.useState)(),_=s(e=>{let t=e[0]?.contentRect;if(t){let e=Math.round(t.width);ee(t=>t===e?t:e)}}),v=i&&r===`countries`&&h.length>1&&(g??0)>=720;return(0,O.jsx)(`div`,{ref:_,className:C.root,children:(0,O.jsx)(ye,{isLoading:c,isFetching:l,isError:u,isEmpty:e.length===0,error:{description:t(`We couldn't load this email's breakdown. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:f?[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:f}]:void 0},empty:{description:d?Ie(r):t(`Select an email to see its breakdown.`,`jetpack-premium-analytics-pkg`)},children:(0,O.jsxs)(`div`,{className:v?C.locationContent:C.content,children:[(0,O.jsx)(Ce,{className:C.leaderboard,data:m,withComparison:!1,withOverlayLabel:!0,showLegend:!1,dataFormat:k,columns:{label:Fe(r),metric:r===`links`?`clicks`:o}}),v&&(0,O.jsx)(`div`,{className:C.map,"data-testid":`email-breakdown-map`,children:(0,O.jsx)(se,{data:h,ariaLabel:p})})]})})})}})))()}var M;function N(){return(N=e((()=>{M={attributes:[],example:{attributes:{view:`countries`,metric:`opens`}}}})))()}var P,F,I,L,R,z,ze,Be;function Ve(){return(Ve=e((()=>{P=`jpa/email-breakdown`,F=`jpa/envelope`,I=`Email breakdown`,L=`Breaks a sent email down by countries, devices, email clients, or clicked links.`,R={content:`Breaks a sent email down by countries, devices, email clients, or clicked links.`},z=`stats`,ze=`framed`,Be={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:ze}})))()}function He({view:e,metric:t,showMap:n}){return(0,V.jsx)(D,{attributes:{reportParams:{...y(),post_id:H},view:e,metric:t,showMap:n}})}function B(e){return(0,V.jsx)(D,{attributes:{reportParams:{...y(!1),post_id:e},view:`countries`,metric:`opens`}})}function Ue({view:e,metric:t,showMap:n,...r}){return(0,V.jsx)(ae,{...r,widgetType:v(Be,M),renderModule:We,renderComponent:D,attributes:{reportParams:{...y(!0),post_id:H},view:e,metric:t,showMap:n}})}var V,We,H,U,W,Ge,G,Ke,K,q,J,Y,X,Z,Q,qe;function $(){return($=e((()=>{ce(),l(),De(),h(),re(),ne(),j(),N(),Ve(),V=r(),u(),We=`storybook/email-breakdown`,H=1234,U=[`countries`,`devices`,`clients`,`links`],W=[`opens`,`clicks`],Ge=`802px`,G=(e,t)=>(0,V.jsx)(ie,{mode:_(t),width:t.args.showMap&&t.args.view===`countries`?Ge:void 0,children:(0,V.jsx)(e,{})}),Ke={title:`Packages/Premium Analytics/Widgets/EmailBreakdown`,component:D,tags:[`autodocs`],argTypes:{view:{control:`select`,options:U},metric:{control:`select`,options:W},showMap:{control:`boolean`}},parameters:{docs:{description:{component:'The "Email breakdown" widget. Breaks a single sent email down by countries, devices, email clients, or clicked links, rendered as a leaderboard. Neither `view` nor `metric` is user-editable — the post detail page pins both per card, so the host renders no settings affordance. The `metric` attribute picks the opens or clicks breakdown for the dimension views, while `links` always reads the clicks breakdown (merging internal link types with clicked user-content links, like the Calypso links module). Scoped to one email via a mocked `reportParams.post_id`. The email breakdown endpoints have no comparison period, so the widget renders without deltas.'}}},decorators:[Ee]},K={render:He,args:{view:`countries`,metric:`opens`,showMap:!1},decorators:[G]},q={render:He,args:{view:`countries`,metric:`clicks`,showMap:!0},decorators:[G]},J={render:()=>B(5601),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(d(`stats/opens/emails`,`loading`),()=>d(`stats/opens/emails`,null))},Y={render:()=>B(5602),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(d(`stats/opens/emails`,`error`),()=>d(`stats/opens/emails`,null))},X={render:()=>B(5603),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(d(`stats/opens/emails`,`empty`),()=>d(`stats/opens/emails`,null))},Z={render:()=>(0,V.jsx)(D,{attributes:{reportParams:y(!1),view:`countries`}}),decorators:[g]},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(Ue,{...e}),args:{...m,view:`countries`,metric:`opens`,showMap:!1},argTypes:{...te,view:{control:`select`,options:U},metric:{control:`select`,options:W},showMap:{control:`boolean`}}},qe=[`Default`,`LocationClicksWithMap`,`Loading`,`Error`,`Empty`,`NoEmailSelected`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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