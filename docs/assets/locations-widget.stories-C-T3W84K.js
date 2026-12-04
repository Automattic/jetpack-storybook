import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{j as a,t as o}from"./build-module-Dxhc9xxH.js";import{It as s,t as c}from"./build-module-DBm93W08.js";import{Kn as ee}from"./build-module-BUE9R9_f.js";import{Qt as te,bn as ne,s as l,t as u,tr as d}from"./src-CL-NofoQ.js";import{t as f}from"./src-C4AGMyKC.js";import{F as p,Z as re,c as m,d as ie,l as ae,o as oe,s as h,t as g}from"./src-BmJr3piZ.js";import"./constants-BM8k7KxQ.js";import{R as _,hn as se,m as ce,o as le,q as ue}from"./charts-provider-Wn51EawJ.js";import{t as de}from"./widget-state-DzXvdAfB.js";import{r as fe}from"./leaderboard-skeleton-DvvIuEcc.js";import{n as pe,s as me}from"./locations-geo-chart-CF2qVDG_.js";import{n as v,r as he}from"./register-report-mocks-Bx8jkTyu.js";import{n as y,r as b}from"./with-story-router-CEq3hzir.js";import{c as ge,d as x,i as S,l as _e,o as C,r as ve,s as w,u as ye}from"./with-widget-canvas-AVQ47W-x.js";import{n as be,t as T}from"./use-no-views-empty-state-BPTIlYqb.js";import{n as E,t as xe}from"./register-stats-mocks-DHYX95th.js";import{n as Se,t as D}from"./force-stats-mock-state-BNUpwqWI.js";var O,k,A,j,M,N,P,F,I,L,Ce=e((()=>{O=`_root_33236_1`,k=`_trail_33236_9`,A=`_content_33236_13`,j=`_bodyHeader_33236_20`,M=`_stateArea_33236_27`,N=`_chartArea_33236_32`,P=`_leaderboardPanel_33236_42`,F=`_leaderboard_33236_42`,I=`_geoChart_33236_58`,L={root:O,trail:k,content:A,bodyHeader:j,stateArea:M,chartArea:N,leaderboardPanel:P,leaderboard:F,geoChart:I}}));function we({data:e,hasComparison:t,isLoading:n,drillDepth:r,reportParams:i}){let o=JSON.stringify(i),[s,c]=(0,a.useState)(null);return!n&&(s?.drillDepth!==r||s.paramsKey!==o||s.data!==e)&&c({drillDepth:r,paramsKey:o,data:e,hasComparison:t}),n&&s&&s.paramsKey===o&&r>s.drillDepth&&s.data.length>0?{data:s.data,hasComparison:s.hasComparison,isHeld:!0,drillDepth:s.drillDepth}:{data:e,hasComparison:t,isHeld:!1,drillDepth:r}}var Te=e((()=>{o()}));function Ee(e){let t=typeof e.label==`string`?e.label:String(e.label),n=e.countryCode??``,r=e.countryFull??n;return{key:`${n}:${t}`,label:t,countryCode:n,countryFull:r,value:e.views,previousValue:e.previousViews,region:e.region??``,coordinates:e.coordinates}}function De({reportParams:e,max:t,geoMode:n=`country`,filter:r}){let{comparisonRows:i,hasComparison:o,isLoading:s,isFetching:c,hasData:ee,isError:ne,refetch:l}=te({...e,geoMode:n,max:t,...m(r)},{maxRows:t}),u=(0,a.useMemo)(()=>(i?.rows??[]).map(Ee),[i]);return{data:u,hasComparison:o,isLoading:s,isFetching:c,hasData:ee,isError:u.length===0&&ne,refetch:l}}var Oe=e((()=>{u(),o(),g()}));function R(e,t){return e===0?t:[`region`,`city`][e-1]}function ke({geoGranularity:e}){ne();let{reportParams:r}=ue(),{drillDownItem:i,drillDown:o,resetDrillDown:c}=le(),te=i?.country,u=0;i&&(u=i.region?2:1);let d=R(u,e),f=(0,a.useMemo)(()=>i?{country:i.country.code,region:i.region}:void 0,[i]),p=De({reportParams:r,max:10,geoMode:d,filter:f}),{isLoading:m,isFetching:oe,isError:g,refetch:_}=p,{data:v,hasComparison:he,isHeld:y,drillDepth:b}=we({...p,drillDepth:u,reportParams:r}),ge=ae(h(R(b,e))),x=be({isLoading:m&&!y,isError:g,isEmpty:v.length===0},n(`You don’t have locations recorded yet.`,`jetpack-premium-analytics-pkg`)),S=(0,a.useMemo)(()=>ie(h(d),f),[d,f]),_e=(0,a.useMemo)(()=>(y?[]:v).filter(e=>e.countryCode).map(e=>({label:e.label,value:e.value,countryCode:e.countryCode,countryFull:e.countryFull,coordinates:e.coordinates})),[v,y]),C=l(`regions-cities`),ve=(0,a.useMemo)(()=>{let e=e=>{if(y||!e.countryCode||C)return{kind:`static`};let r={code:e.countryCode,name:e.countryFull};return d===`country`?{kind:`drillDown`,onClick:()=>o({country:r}),ariaLabel:t(n(`View regions in %s`,`jetpack-premium-analytics-pkg`),e.countryFull)}:d===`region`?{kind:`drillDown`,onClick:()=>o({country:r,region:e.label}),ariaLabel:t(n(`View cities in %s`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}};return v.map(t=>{let n=se(t.countryCode);return{id:t.key,...me({label:t.label,media:{kind:`flag`,url:n??void 0,country:t.countryFull},action:e(t)}),currentValue:t.value,previousValue:t.previousValue}})},[v,d,y,C,o]),w=i?.region&&e===`country`?i.country:null,ye=(0,a.useCallback)(()=>{w?o({country:w}):c()},[w,c,o]),T=i?(0,B.jsx)(re,{label:w?.name??n(`All locations`,`jetpack-premium-analytics-pkg`),ariaLabel:w?t(n(`View regions in %s`,`jetpack-premium-analytics-pkg`),w.name):n(`View all locations`,`jetpack-premium-analytics-pkg`),onClick:ye,current:i.region??i.country.name,className:L.trail}):null,E=T?(0,B.jsx)(ee,{direction:`row`,align:`center`,className:L.bodyHeader,children:T}):null;return ce({report:`locations`,section:h(e),csv:{exporter:S,status:{isLoading:m,isError:g},rowCount:v.length}}),(0,B.jsxs)(`div`,{className:L.content,children:[E,(0,B.jsx)(`div`,{className:L.stateArea,children:(0,B.jsx)(de,{isLoading:x.isLoading,isFetching:oe,isError:g,isEmpty:v.length===0,error:{description:n(`We couldn't load location data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:_}]},empty:x.empty,children:(0,B.jsxs)(`div`,{className:L.chartArea,children:[(0,B.jsx)(s,{isDisabled:y,className:L.leaderboardPanel,children:(0,B.jsx)(fe,{data:ve,loading:y,withOverlayLabel:!0,withComparison:he,showLegend:!1,columns:{label:ge,metric:`views`},dataFormat:{type:`number`,options:{useMultipliers:!0,decimals:0}},className:L.leaderboard})}),(0,B.jsx)(`div`,{className:L.geoChart,children:(0,B.jsx)(pe,{rows:_e,mode:d,focusCountry:te,resizeDebounceTime:100})})]})})})]})}function z({attributes:e={}}){let t=e?.geoGranularity??V,n=Object.values(oe).includes(t)?t:V;return n!==`country`&&l(`regions-cities`)?(0,B.jsx)(_,{attributes:e,children:(0,B.jsx)(p,{feature:`regions-cities`})}):(0,B.jsx)(_,{attributes:e,children:(0,B.jsx)(`div`,{className:L.root,children:(0,B.jsx)(ke,{geoGranularity:n},n)})})}var B,V,Ae=e((()=>{u(),g(),c(),o(),r(),f(),T(),Ce(),Te(),Oe(),B=i(),V=`country`})),H,je=e((()=>{H={example:{attributes:{geoGranularity:`country`}}}})),Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve=e((()=>{Me=`jpa/locations`,Ne=`jpa/map-marker`,Pe=`Top locations`,Fe=`Where your visitors are viewing from — by country, region, or city.`,Ie={content:`The countries, regions, and cities where your visitors came from, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Le=`stats`,Re=`framed`,ze=[{id:`geoGranularity`,type:`jpa/toggle-group`,label:`View by`,relevance:`high`,elements:[{value:`country`,label:`Countries`},{value:`region`,label:`Regions`},{value:`city`,label:`Cities`}]}],Be={name:Me,icon:Ne,title:Pe,description:Fe,help:Ie,category:Le,presentation:Re,attributes:ze}}));function He({withComparison:e,geoGranularity:t}){return{geoGranularity:t,reportParams:d(e)}}function U(e){return(0,G.jsx)(z,{attributes:He(e)})}function W(e){return(0,G.jsx)(z,{attributes:{geoGranularity:`country`,reportParams:d(!1,e)}})}function Ue(e){return(0,G.jsx)(z,{...e})}function We({withComparison:e,geoGranularity:t,...n}){return(0,G.jsx)(_e,{...n,widgetType:Ke,renderModule:Ge,renderComponent:Ue,attributes:He({withComparison:e,geoGranularity:t})})}var G,Ge,Ke,qe,K,q,J,Y,X,Z,Q,$,Je;e((()=>{u(),ye(),w(),y(),ve(),v(),xe(),Se(),Ae(),je(),Ve(),G=i(),he(),E(),Ge=`storybook/locations`,Ke=C(Be,H),qe={title:`Packages/Premium Analytics/Widgets/Locations`,component:z,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},geoGranularity:{control:`radio`,options:[`country`,`region`,`city`],description:`The "View by" toolbar attribute rendered by the widget host.`}},parameters:{docs:{description:{component:"The \"Locations\" widget. Shows visitor views by country, region, or city, with drill-down from a country into its regions and from a region into its cities, using the global dashboard date range. The Countries/Regions/Cities view is the `geoGranularity` attribute (`relevance: 'high'`), exposed as a control by the widget host."}}}},K={render:U,args:{withComparison:!1,geoGranularity:`country`},decorators:[S,b]},q={render:U,args:{withComparison:!0,geoGranularity:`country`},decorators:[S,b]},J={render:U,args:{withComparison:!1,geoGranularity:`region`},decorators:[S,b]},Y={render:U,args:{withComparison:!1,geoGranularity:`city`},decorators:[S,b]},X={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[S,b],beforeEach:()=>(D(`stats/location-views`,`loading`),()=>D(`stats/location-views`,null))},Z={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[S,b],beforeEach:()=>(D(`stats/location-views`,`error`),()=>D(`stats/location-views`,null))},Q={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[S,b],beforeEach:()=>(D(`stats/location-views`,`empty`),()=>D(`stats/location-views`,null))},$={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(We,{...e}),args:{...ge,widgetWidth:2,widgetHeight:1,withComparison:!0,geoGranularity:`country`},argTypes:{...x,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},geoGranularity:{control:`radio`,options:[`country`,`region`,`city`],description:`The "View by" toolbar attribute rendered by the widget host.`}}},Je=[`Default`,`WithComparison`,`RegionsMode`,`CitiesMode`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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