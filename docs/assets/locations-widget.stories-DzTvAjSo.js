import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{j as a,t as o}from"./build-module-Dxhc9xxH.js";import{It as s,t as c}from"./build-module-Be0qZhbf.js";import{Kn as ee}from"./build-module-BDZBMoY3.js";import{fr as l,h as u,kn as d,o as f,sn as p}from"./src-Cw-vJ0XH.js";import{t as m}from"./src-DbGlynCh.js";import{R as h,c as g,d as te,l as ne,nt as re,o as ie,s as _,t as v}from"./src-BicbQ8Gn.js";import"./constants-wjHInbpH.js";import{R as y,W as ae,fn as oe,m as se,o as ce}from"./charts-provider-DFa5K7q9.js";import{t as le}from"./widget-state-uQoCENk0.js";import{r as ue}from"./leaderboard-skeleton-1k0qUDWZ.js";import{i as de,l as fe}from"./locations-D0-CwWl4.js";import{n as b,r as pe}from"./register-report-mocks-BSGiNtx7.js";import{n as x,r as S}from"./with-story-router-DZonVhWa.js";import{c as me,d as C,i as w,l as he,o as T,r as ge,s as E,u as _e}from"./with-widget-canvas-CbqnxDLq.js";import{n as D,t as O}from"./register-stats-mocks-DvpNEgnc.js";import{n as ve,t as k}from"./force-stats-mock-state-CXBoAXFC.js";import{n as ye,t as be}from"./use-no-views-empty-state-DDbij2L6.js";var A,j,M,N,P,F,I,L,R,z,xe=e((()=>{A=`_root_33236_1`,j=`_trail_33236_9`,M=`_content_33236_13`,N=`_bodyHeader_33236_20`,P=`_stateArea_33236_27`,F=`_chartArea_33236_32`,I=`_leaderboardPanel_33236_42`,L=`_leaderboard_33236_42`,R=`_geoChart_33236_58`,z={root:A,trail:j,content:M,bodyHeader:N,stateArea:P,chartArea:F,leaderboardPanel:I,leaderboard:L,geoChart:R}}));function Se({data:e,hasComparison:t,isLoading:n,drillDepth:r,reportParams:i}){let o=JSON.stringify(i),[s,c]=(0,a.useState)(null);return!n&&(s?.drillDepth!==r||s.paramsKey!==o||s.data!==e)&&c({drillDepth:r,paramsKey:o,data:e,hasComparison:t}),n&&s&&s.paramsKey===o&&r>s.drillDepth&&s.data.length>0?{data:s.data,hasComparison:s.hasComparison,isHeld:!0,drillDepth:s.drillDepth}:{data:e,hasComparison:t,isHeld:!1,drillDepth:r}}var Ce=e((()=>{o()}));function we(e){let t=typeof e.label==`string`?e.label:String(e.label),n=e.countryCode??``,r=e.countryFull??n;return{key:`${n}:${t}`,label:t,countryCode:n,countryFull:r,value:e.views,previousValue:e.previousViews,region:e.region??``,coordinates:e.coordinates}}function Te({reportParams:e,max:t,geoMode:n=`country`,filter:r}){let{comparisonRows:i,hasComparison:o,isLoading:s,isFetching:c,hasData:ee,isError:l,refetch:u}=p({...e,geoMode:n,max:t,...g(r)},{maxRows:t}),d=(0,a.useMemo)(()=>(i?.rows??[]).map(we),[i]);return{data:d,hasComparison:o,isLoading:s,isFetching:c,hasData:ee,isError:d.length===0&&l,refetch:u}}var Ee=e((()=>{f(),o(),v()}));function De(e,t){return e===0?t:[`region`,`city`][e-1]}function Oe({geoGranularity:e}){d();let{reportParams:r}=ae(),{drillDownItem:i,drillDown:o,resetDrillDown:c}=ce(),l=i?.country,f=0;i&&(f=i.region?2:1);let p=De(f,e),m=(0,a.useMemo)(()=>i?{country:i.country.code,region:i.region}:void 0,[i]),h=Te({reportParams:r,max:10,geoMode:p,filter:m}),{isLoading:g,isFetching:ie,isError:v,refetch:y}=h,{data:b,hasComparison:pe,isHeld:x,drillDepth:S}=Se({...h,drillDepth:f,reportParams:r}),me=ne(_(De(S,e))),C=ye({isLoading:g&&!x,isError:v,isEmpty:b.length===0},n(`You don’t have locations recorded yet.`,`jetpack-premium-analytics-pkg`)),w=(0,a.useMemo)(()=>te(_(p),m),[p,m]),he=(0,a.useMemo)(()=>(x?[]:b).filter(e=>e.countryCode).map(e=>({label:e.label,value:e.value,countryCode:e.countryCode,countryFull:e.countryFull,coordinates:e.coordinates})),[b,x]),T=u(`regions-cities`),ge=(0,a.useMemo)(()=>{let e=e=>{if(x||!e.countryCode||T)return{kind:`static`};let r={code:e.countryCode,name:e.countryFull};return p===`country`?{kind:`drillDown`,onClick:()=>o({country:r}),ariaLabel:t(n(`View regions in %s`,`jetpack-premium-analytics-pkg`),e.countryFull)}:p===`region`?{kind:`drillDown`,onClick:()=>o({country:r,region:e.label}),ariaLabel:t(n(`View cities in %s`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}};return b.map(t=>{let n=oe(t.countryCode);return{id:t.key,...fe({label:t.label,media:{kind:`flag`,url:n??void 0,country:t.countryFull},action:e(t)}),currentValue:t.value,previousValue:t.previousValue}})},[b,p,x,T,o]),E=i?.region&&e===`country`?i.country:null,_e=(0,a.useCallback)(()=>{E?o({country:E}):c()},[E,c,o]),D=i?(0,V.jsx)(re,{label:E?.name??n(`All locations`,`jetpack-premium-analytics-pkg`),ariaLabel:E?t(n(`View regions in %s`,`jetpack-premium-analytics-pkg`),E.name):n(`View all locations`,`jetpack-premium-analytics-pkg`),onClick:_e,current:i.region??i.country.name,className:z.trail}):null,O=D?(0,V.jsx)(ee,{direction:`row`,align:`center`,className:z.bodyHeader,children:D}):null;return se({report:`locations`,section:_(e),csv:{exporter:w,status:{isLoading:g,isError:v},rowCount:b.length}}),(0,V.jsxs)(`div`,{className:z.content,children:[O,(0,V.jsx)(`div`,{className:z.stateArea,children:(0,V.jsx)(le,{isLoading:C.isLoading,isFetching:ie,isError:v,isEmpty:b.length===0,error:{description:n(`We couldn't load location data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:y}]},empty:C.empty,children:(0,V.jsxs)(`div`,{className:z.chartArea,children:[(0,V.jsx)(s,{isDisabled:x,className:z.leaderboardPanel,children:(0,V.jsx)(ue,{data:ge,loading:x,withOverlayLabel:!0,withComparison:pe,showLegend:!1,columns:{label:me,metric:`views`},dataFormat:{type:`number`,options:{useMultipliers:!0,decimals:0}},className:z.leaderboard})}),(0,V.jsx)(`div`,{className:z.geoChart,children:(0,V.jsx)(de,{rows:he,mode:p,focusCountry:l,resizeDebounceTime:100})})]})})})]})}function B({attributes:e={}}){let t=e?.geoGranularity??H,n=Object.values(ie).includes(t)?t:H;return n!==`country`&&u(`regions-cities`)?(0,V.jsx)(y,{attributes:e,children:(0,V.jsx)(h,{feature:`regions-cities`})}):(0,V.jsx)(y,{attributes:e,children:(0,V.jsx)(`div`,{className:z.root,children:(0,V.jsx)(Oe,{geoGranularity:n},n)})})}var V,H,ke=e((()=>{f(),v(),c(),o(),r(),m(),be(),xe(),Ce(),Ee(),V=i(),H=`country`})),Ae,je=e((()=>{Ae={example:{attributes:{geoGranularity:`country`}}}})),Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve=e((()=>{Me=`jpa/locations`,Ne=`jpa/map-marker`,Pe=`Top locations`,Fe=`Where your visitors are viewing from — by country, region, or city.`,Ie={content:`The countries, regions, and cities where your visitors came from, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Le=`stats`,Re=`framed`,ze=[{id:`geoGranularity`,type:`jpa/toggle-group`,label:`View by`,relevance:`high`,elements:[{value:`country`,label:`Countries`},{value:`region`,label:`Regions`},{value:`city`,label:`Cities`}]}],Be={name:Me,icon:Ne,title:Pe,description:Fe,help:Ie,category:Le,presentation:Re,attributes:ze}}));function He({withComparison:e,geoGranularity:t}){return{geoGranularity:t,reportParams:l(e)}}function U(e){return(0,G.jsx)(B,{attributes:He(e)})}function W(e){return(0,G.jsx)(B,{attributes:{geoGranularity:`country`,reportParams:l(!1,e)}})}function Ue(e){return(0,G.jsx)(B,{...e})}function We({withComparison:e,geoGranularity:t,...n}){return(0,G.jsx)(he,{...n,widgetType:Ke,renderModule:Ge,renderComponent:Ue,attributes:He({withComparison:e,geoGranularity:t})})}var G,Ge,Ke,qe,K,q,J,Y,X,Z,Q,$,Je;e((()=>{f(),_e(),E(),x(),ge(),b(),O(),ve(),ke(),je(),Ve(),G=i(),pe(),D(),Ge=`storybook/locations`,Ke=T(Be,Ae),qe={title:`Packages/Premium Analytics/Widgets/Locations`,component:B,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},geoGranularity:{control:`radio`,options:[`country`,`region`,`city`],description:`The "View by" toolbar attribute rendered by the widget host.`}},parameters:{docs:{description:{component:"The \"Locations\" widget. Shows visitor views by country, region, or city, with drill-down from a country into its regions and from a region into its cities, using the global dashboard date range. The Countries/Regions/Cities view is the `geoGranularity` attribute (`relevance: 'high'`), exposed as a control by the widget host."}}}},K={render:U,args:{withComparison:!1,geoGranularity:`country`},decorators:[w,S]},q={render:U,args:{withComparison:!0,geoGranularity:`country`},decorators:[w,S]},J={render:U,args:{withComparison:!1,geoGranularity:`region`},decorators:[w,S]},Y={render:U,args:{withComparison:!1,geoGranularity:`city`},decorators:[w,S]},X={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[w,S],beforeEach:()=>(k(`stats/location-views`,`loading`),()=>k(`stats/location-views`,null))},Z={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[w,S],beforeEach:()=>(k(`stats/location-views`,`error`),()=>k(`stats/location-views`,null))},Q={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[w,S],beforeEach:()=>(k(`stats/location-views`,`empty`),()=>k(`stats/location-views`,null))},$={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(We,{...e}),args:{...me,widgetWidth:2,widgetHeight:1,withComparison:!0,geoGranularity:`country`},argTypes:{...C,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},geoGranularity:{control:`radio`,options:[`country`,`region`,`city`],description:`The "View by" toolbar attribute rendered by the widget host.`}}},Je=[`Default`,`WithComparison`,`RegionsMode`,`CitiesMode`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderLocationsWidget,
  args: {
    withComparison: false,
    geoGranularity: 'country'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderLocationsWidget,
  args: {
    withComparison: true,
    geoGranularity: 'country'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderLocationsWidget,
  args: {
    withComparison: false,
    geoGranularity: 'region'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderLocationsWidget,
  args: {
    withComparison: false,
    geoGranularity: 'city'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderLocationsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/location-views', 'loading');
    return () => forceStatsMockState('stats/location-views', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderLocationsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/location-views', 'error');
    return () => forceStatsMockState('stats/location-views', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderLocationsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/location-views', 'empty');
    return () => forceStatsMockState('stats/location-views', null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <LocationsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    widgetWidth: 2,
    widgetHeight: 1,
    withComparison: true,
    geoGranularity: 'country'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params.'
    },
    geoGranularity: {
      control: 'radio',
      options: ['country', 'region', 'city'],
      description: 'The "View by" toolbar attribute rendered by the widget host.'
    }
  }
}`,...$.parameters?.docs?.source}}}}))();export{Y as CitiesMode,K as Default,Q as Empty,Z as Error,X as Loading,J as RegionsMode,$ as WidgetDashboardWithWidget,q as WithComparison,Je as __namedExportsOrder,qe as default};