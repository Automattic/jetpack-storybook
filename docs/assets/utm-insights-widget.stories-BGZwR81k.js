import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{Mt as ee,t as l,tr as u}from"./src-CL-NofoQ.js";import{m as d}from"./library-Dp7Y5LzD.js";import{t as f}from"./src-4RlqOjG6.js";import{A as p,M as te,O as m,Z as ne,a as re,n as ie,r as ae,t as h,z as oe}from"./src-BDP9pBp2.js";import"./constants-BM8k7KxQ.js";import{R as g,m as se,o as ce,q as le,tn as ue}from"./charts-provider-B0n0yPVA.js";import{t as de}from"./widget-state-BYomyMXb.js";import{r as fe,t as pe}from"./leaderboard-skeleton-D8vXQ4dL.js";import{l as me,s as he}from"./locations-geo-chart-D7NeViVy.js";import{n as _,r as v}from"./register-report-mocks-Bx8jkTyu.js";import{n as ge,r as y}from"./with-story-router-ClF3Mxym.js";import{c as b,d as x,i as S,l as C,o as w,r as T,s as E,u as _e}from"./with-widget-canvas--M7VDziZ.js";import{n as ve,t as ye}from"./register-stats-mocks-DHYX95th.js";import{n as be,t as D}from"./force-stats-mock-state-BNUpwqWI.js";var O,k,A,j,xe=e((()=>{O=`_root_xmjm2_1`,k=`_content_xmjm2_9`,A=`_backLink_xmjm2_16`,j={root:O,content:k,backLink:A}}));function M(e){return typeof e.label==`string`?e.label:String(e.label)}function Se(e){return{postId:e.id,label:M(e),value:e.value,previousValue:e.previousValue,href:e.href,urlBuilder:m(e.actions)}}function Ce(e){return{label:M(e),value:e.value,previousValue:e.previousValue,children:e.children?.map(Se),childrenHaveComparison:e.childrenHaveComparison}}function we({reportParams:e,utmParam:t,max:n}){let{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=ee({...e,utmParam:t,max:n},{maxRows:n}),u=(r?.rows??[]).map(Ce),d=u.length===0&&s;return{data:u,hasComparison:i,isLoading:a,isFetching:o,isError:d,error:d?c:null,refetch:l}}var Te=e((()=>{l(),h()}));function Ee({label:e,values:t,onOpen:n}){return(0,P.jsx)(p,{label:e,onClick:(0,s.useCallback)(()=>n(t),[n,t])})}function De({utmDimension:e,showReportLink:t}){let{reportParams:n}=le(),[a,o]=(0,s.useState)(null),c=(0,s.useCallback)(()=>o({}),[]),ee=(0,s.useCallback)(()=>o(null),[]),l=ae(e),{drillDownItem:u,drillDown:f,resetDrillDown:p}=ce();(0,s.useEffect)(()=>{p()},[p,e]);let{data:m,hasComparison:h,isLoading:g,isFetching:_,isError:v,error:ge,refetch:y}=we({reportParams:n,utmParam:e,max:10}),b=(0,s.useMemo)(()=>m.find(e=>e.label===u)??null,[m,u]),x=!!b?.children?.length,S=(0,s.useMemo)(()=>x?b?.children??[]:m,[m,x,b]),C=x?!!b?.childrenHaveComparison:h;(0,s.useEffect)(()=>{u&&!x&&!g&&!_&&!v&&p()},[u,x,g,_,v,p]);let w=(0,s.useMemo)(()=>S.map((e,t)=>{let n=`postId`in e?e:null,a=!x&&`children`in e&&!!e.children?.length;return{id:`${t}-${e.label}`,...n?{label:(0,P.jsx)(oe,{id:n.postId,label:n.label,link:n.href,origin:{report:`utm`,section:l},trailingAction:n.urlBuilder?(0,P.jsx)(Ee,{label:n.label,values:n.urlBuilder,onOpen:o}):void 0})}:he({label:e.label,media:{kind:`none`},action:me({hasChildren:a,drillDown:{onClick:()=>f(e.label),ariaLabel:r(i(`View posts for %s`,`jetpack-premium-analytics-pkg`),e.label)}})}),currentValue:e.value,previousValue:e.previousValue}}),[S,x,l,f]),T=x?(0,P.jsx)(ne,{label:i(`All UTM insights`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`View all UTM insights`,`jetpack-premium-analytics-pkg`),onClick:p,className:j.backLink}):null,E=!g&&(v||m.length>0);return se({...t&&{report:`utm`,section:l,csv:{exporter:re[l],status:{isLoading:g,isError:v},rowCount:m.length}},actions:E?[{id:`build-url`,label:i(`Build URL`,`jetpack-premium-analytics-pkg`),relevance:`medium`,callback:c}]:[]}),(0,P.jsxs)(P.Fragment,{children:[T,(0,P.jsx)(`div`,{className:j.content,children:(0,P.jsx)(de,{isLoading:g,isFetching:_,isError:v,isEmpty:m.length===0,empty:{icon:d,description:i(`You don’t have UTM visits for this period. Build a URL to start tracking a campaign.`,`jetpack-premium-analytics-pkg`),action:{label:i(`Build URL`,`jetpack-premium-analytics-pkg`),onClick:c}},error:ue(ge,{retryDescription:i(`We couldn't load UTM data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:y}),renderLoading:(0,P.jsx)(pe,{rows:10}),children:(0,P.jsx)(fe,{data:w,withComparison:C,withOverlayLabel:!0,showLegend:!1,dataFormat:F,columns:{label:x?i(`Posts`,`jetpack-premium-analytics-pkg`):ie(l),metric:`views`}})})}),a&&(0,P.jsx)(te,{initialValues:a,onClose:ee})]})}function N({attributes:e={}}){let t=e.utmDimension??I,n=e.showReportLink??!0;return(0,P.jsx)(g,{attributes:e,children:(0,P.jsx)(`div`,{className:j.root,children:(0,P.jsx)(De,{utmDimension:t,showReportLink:n})})})}var P,F,I,Oe=e((()=>{f(),c(),a(),h(),xe(),Te(),P=o(),F={type:`number`,options:{useMultipliers:!0,decimals:0}},I=`utm_source,utm_medium`})),L,ke=e((()=>{L={example:{attributes:{utmDimension:`utm_source,utm_medium`}}}})),R,z,B,V,Ae,je,Me,Ne,Pe,Fe=e((()=>{R=`jpa/utm-insights`,z=`jpa/megaphone`,B=`Top UTM`,V=`Traffic breakdown by UTM parameters — source, medium, campaign, and combinations.`,Ae={content:`Your top UTM campaigns, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},je=`traffic`,Me=`framed`,Ne=[{id:`utmDimension`,type:`jpa/select`,label:`UTM parameter`,relevance:`high`,elements:[{value:`utm_source,utm_medium`,label:`Source / Medium`},{value:`utm_campaign,utm_source,utm_medium`,label:`Campaign / Source / Medium`},{value:`utm_source`,label:`Source`},{value:`utm_medium`,label:`Medium`},{value:`utm_campaign`,label:`Campaign`}]}],Pe={name:R,icon:z,title:B,description:V,help:Ae,category:je,presentation:Me,attributes:Ne}}));function H(e){return(0,U.jsx)(N,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:u(!1,e)}})}function Ie({withComparison:e,dataState:t,...n}){return(0,Le.useEffect)(()=>{if(t!==`data`)return D(`stats/utm`,t),()=>D(`stats/utm`,null)},[t]),(0,U.jsx)(C,{...n,widgetType:ze,renderModule:Re,renderComponent:N,attributes:{utmDimension:`utm_source,utm_medium`,reportParams:u(e)}})}var Le,U,Re,ze,W,Be,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),_e(),ge(),E(),T(),_(),ye(),be(),Oe(),ke(),Fe(),Le=t(n(),1),U=o(),v(),ve(),Re=`storybook/utm-insights`,ze=w(Pe,L),W=[`data`,`loading`,`empty`,`error`,`error-retryable`],Be={title:`Packages/Premium Analytics/Widgets/UtmInsights`,component:N,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}},parameters:{docs:{description:{component:`The "UTM Insights" widget. Shows traffic breakdown by UTM parameter as a ranked leaderboard. The active dimension (Source/Medium, Campaign, etc.) is switched via a dropdown in the widget header and persisted per widget instance.`}}}},G={render:({withComparison:e})=>(0,U.jsx)(N,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:u(e)}}),args:{withComparison:!1},decorators:[S,y]},K={render:({withComparison:e})=>(0,U.jsx)(N,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:u(e)}}),args:{withComparison:!0},decorators:[S,y]},q={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`loading`),()=>D(`stats/utm`,null))},J={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`error`),()=>D(`stats/utm`,null))},Y={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`error-retryable`),()=>D(`stats/utm`,null))},X={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`empty`),()=>D(`stats/utm`,null))},Z={render:({withComparison:e})=>(0,U.jsx)(N,{attributes:{utmDimension:`utm_campaign`,reportParams:u(e)}}),args:{withComparison:!1},decorators:[S,y]},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Ie,{...e}),args:{...b,withComparison:!1,dataState:`data`},argTypes:{...x,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},dataState:{control:`radio`,options:W,description:"What the UTM report request does: serve rows, never settle, resolve with none, or fail with a permission (`error`) or connection (`error-retryable`) 403."}}},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`ByCampaign`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: ({
    withComparison
  }) => <UtmInsightsRender attributes={{
    utmDimension: 'utm_source,utm_medium',
    reportParams: getDefaultQueryParams(withComparison)
  }} />,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: ({
    withComparison
  }) => <UtmInsightsRender attributes={{
    utmDimension: 'utm_source,utm_medium',
    reportParams: getDefaultQueryParams(withComparison)
  }} />,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'loading');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...q.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'error');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`The fetch failed with a permission-gated 403: the widget shows the neutral
"You don't have access to this data." copy and no Retry action, since a
permission gate is deterministic and retrying cannot clear it.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'error-retryable');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'empty');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget offers Build URL and keeps View all available.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: ({
    withComparison
  }) => <UtmInsightsRender attributes={{
    utmDimension: 'utm_campaign',
    reportParams: getDefaultQueryParams(withComparison)
  }} />,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <UtmInsightsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: false,
    dataState: 'data'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params and deltas.'
    },
    dataState: {
      control: 'radio',
      options: UTM_DATA_STATES,
      description: 'What the UTM report request does: serve rows, never settle, resolve with none, or fail with a permission (\`error\`) or connection (\`error-retryable\`) 403.'
    }
  }
}`,...Q.parameters?.docs?.source}}}}))();export{Z as ByCampaign,G as Default,X as Empty,J as Error,Y as ErrorRetryable,q as Loading,Q as WidgetDashboardWithWidget,K as WithComparison,$ as __namedExportsOrder,Be as default};