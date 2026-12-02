import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{er as l,jt as u,t as d}from"./src-BpypvCut.js";import{m as f}from"./library-CU9mRJJo.js";import{t as p}from"./src-WI4YeZCA.js";import{B as m,K as ee,Xt as te,g as ne,o as re}from"./charts-provider-DIgchldu.js";import{t as ie}from"./widget-state-DEgElCwn.js";import{D as h,R as ae,X as oe,a as se,c as ce,i as g,j as le,k as _,n as v,o as ue,r as y}from"./with-story-router-DAKSYx7U.js";import"./constants-ygm3YjzB.js";import{r as de,t as fe}from"./leaderboard-skeleton-z5Oahl7q.js";import{n as pe,r as me}from"./register-report-mocks-QIWJoSRf.js";import{l as he,s as ge}from"./locations-geo-chart-DtfKiSzx.js";import{c as b,d as x,i as S,l as C,o as w,r as T,s as E,u as _e}from"./with-widget-canvas-Dphyo2k7.js";import{n as ve,t as ye}from"./register-stats-mocks-DHYX95th.js";import{n as be,t as D}from"./force-stats-mock-state-B--aLOdy.js";var O,k,A,j,xe=e((()=>{O=`_root_xmjm2_1`,k=`_content_xmjm2_9`,A=`_backLink_xmjm2_16`,j={root:O,content:k,backLink:A}}));function M(e){return typeof e.label==`string`?e.label:String(e.label)}function Se(e){return{postId:e.id,label:M(e),value:e.value,previousValue:e.previousValue,href:e.href,urlBuilder:h(e.actions)}}function Ce(e){return{label:M(e),value:e.value,previousValue:e.previousValue,children:e.children?.map(Se),childrenHaveComparison:e.childrenHaveComparison}}function we({reportParams:e,utmParam:t,max:n}){let{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=u({...e,utmParam:t,max:n},{maxRows:n}),d=(r?.rows??[]).map(Ce),f=d.length===0&&s;return{data:d,hasComparison:i,isLoading:a,isFetching:o,isError:f,error:f?c:null,refetch:l}}var Te=e((()=>{d(),g()}));function Ee({label:e,values:t,onOpen:n}){return(0,P.jsx)(_,{label:e,onClick:(0,s.useCallback)(()=>n(t),[n,t])})}function De({utmDimension:e,showReportLink:t}){let{reportParams:n}=ee(),[a,o]=(0,s.useState)(null),c=(0,s.useCallback)(()=>o({}),[]),l=(0,s.useCallback)(()=>o(null),[]),u=ue(e),{drillDownItem:d,drillDown:p,resetDrillDown:m}=re();(0,s.useEffect)(()=>{m()},[m,e]);let{data:h,hasComparison:g,isLoading:_,isFetching:v,isError:y,error:pe,refetch:me}=we({reportParams:n,utmParam:e,max:10}),b=(0,s.useMemo)(()=>h.find(e=>e.label===d)??null,[h,d]),x=!!b?.children?.length,S=(0,s.useMemo)(()=>x?b?.children??[]:h,[h,x,b]),C=x?!!b?.childrenHaveComparison:g;(0,s.useEffect)(()=>{d&&!x&&!_&&!v&&!y&&m()},[d,x,_,v,y,m]);let w=(0,s.useMemo)(()=>S.map((e,t)=>{let n=`postId`in e?e:null,a=!x&&`children`in e&&!!e.children?.length;return{id:`${t}-${e.label}`,...n?{label:(0,P.jsx)(ae,{id:n.postId,label:n.label,link:n.href,origin:{report:`utm`,section:u},trailingAction:n.urlBuilder?(0,P.jsx)(Ee,{label:n.label,values:n.urlBuilder,onOpen:o}):void 0})}:ge({label:e.label,media:{kind:`none`},action:he({hasChildren:a,drillDown:{onClick:()=>p(e.label),ariaLabel:r(i(`View posts for %s`,`jetpack-premium-analytics-pkg`),e.label)}})}),currentValue:e.value,previousValue:e.previousValue}}),[S,x,u,p]),T=x?(0,P.jsx)(oe,{label:i(`All UTM insights`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`View all UTM insights`,`jetpack-premium-analytics-pkg`),onClick:m,className:j.backLink}):null,E=!_&&(y||h.length>0);return ne({...t&&{report:`utm`,section:u,csv:{exporter:ce[u],status:{isLoading:_,isError:y},rowCount:h.length}},actions:E?[{id:`build-url`,label:i(`Build URL`,`jetpack-premium-analytics-pkg`),relevance:`medium`,callback:c}]:[]}),(0,P.jsxs)(P.Fragment,{children:[T,(0,P.jsx)(`div`,{className:j.content,children:(0,P.jsx)(ie,{isLoading:_,isFetching:v,isError:y,isEmpty:h.length===0,empty:{icon:f,description:i(`You don’t have UTM visits for this period. Build a URL to start tracking a campaign.`,`jetpack-premium-analytics-pkg`),action:{label:i(`Build URL`,`jetpack-premium-analytics-pkg`),onClick:c}},error:te(pe,{retryDescription:i(`We couldn't load UTM data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:me}),renderLoading:(0,P.jsx)(fe,{rows:10}),children:(0,P.jsx)(de,{data:w,withComparison:C,withOverlayLabel:!0,showLegend:!1,dataFormat:F,columns:{label:x?i(`Posts`,`jetpack-premium-analytics-pkg`):se(u),metric:`views`}})})}),a&&(0,P.jsx)(le,{initialValues:a,onClose:l})]})}function N({attributes:e={}}){let t=e.utmDimension??I,n=e.showReportLink??!0;return(0,P.jsx)(m,{attributes:e,children:(0,P.jsx)(`div`,{className:j.root,children:(0,P.jsx)(De,{utmDimension:t,showReportLink:n})})})}var P,F,I,Oe=e((()=>{p(),c(),a(),g(),xe(),Te(),P=o(),F={type:`number`,options:{useMultipliers:!0,decimals:0}},I=`utm_source,utm_medium`})),L,ke=e((()=>{L={example:{attributes:{utmDimension:`utm_source,utm_medium`}}}})),R,z,B,V,H,Ae,je,Me,Ne,Pe=e((()=>{R=`jpa/utm-insights`,z=`jpa/megaphone`,B=`Top UTM`,V=`Traffic breakdown by UTM parameters — source, medium, campaign, and combinations.`,H={content:`Your top UTM campaigns, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Ae=`traffic`,je=`framed`,Me=[{id:`utmDimension`,type:`jpa/select`,label:`UTM parameter`,relevance:`high`,elements:[{value:`utm_source,utm_medium`,label:`Source / Medium`},{value:`utm_campaign,utm_source,utm_medium`,label:`Campaign / Source / Medium`},{value:`utm_source`,label:`Source`},{value:`utm_medium`,label:`Medium`},{value:`utm_campaign`,label:`Campaign`}]}],Ne={name:R,icon:z,title:B,description:V,help:H,category:Ae,presentation:je,attributes:Me}}));function U(e){return(0,W.jsx)(N,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(!1,e)}})}function Fe({withComparison:e,dataState:t,...n}){return(0,Ie.useEffect)(()=>{if(t!==`data`)return D(`stats/utm`,t),()=>D(`stats/utm`,null)},[t]),(0,W.jsx)(C,{...n,widgetType:Re,renderModule:Le,renderComponent:N,attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(e)}})}var Ie,W,Le,Re,G,ze,K,q,J,Y,X,Z,Q,$,Be;e((()=>{d(),_e(),v(),E(),T(),pe(),ye(),be(),Oe(),ke(),Pe(),Ie=t(n(),1),W=o(),me(),ve(),Le=`storybook/utm-insights`,Re=w(Ne,L),G=[`data`,`loading`,`empty`,`error`,`error-retryable`],ze={title:`Packages/Premium Analytics/Widgets/UtmInsights`,component:N,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}},parameters:{docs:{description:{component:`The "UTM Insights" widget. Shows traffic breakdown by UTM parameter as a ranked leaderboard. The active dimension (Source/Medium, Campaign, etc.) is switched via a dropdown in the widget header and persisted per widget instance.`}}}},K={render:({withComparison:e})=>(0,W.jsx)(N,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(e)}}),args:{withComparison:!1},decorators:[S,y]},q={render:({withComparison:e})=>(0,W.jsx)(N,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(e)}}),args:{withComparison:!0},decorators:[S,y]},J={render:()=>U(`last-90-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`loading`),()=>D(`stats/utm`,null))},Y={render:()=>U(`last-7-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`error`),()=>D(`stats/utm`,null))},X={render:()=>U(`last-12-months`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`error-retryable`),()=>D(`stats/utm`,null))},Z={render:()=>U(`last-year`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(D(`stats/utm`,`empty`),()=>D(`stats/utm`,null))},Q={render:({withComparison:e})=>(0,W.jsx)(N,{attributes:{utmDimension:`utm_campaign`,reportParams:l(e)}}),args:{withComparison:!1},decorators:[S,y]},$={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(Fe,{...e}),args:{...b,withComparison:!1,dataState:`data`},argTypes:{...x,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},dataState:{control:`radio`,options:G,description:"What the UTM report request does: serve rows, never settle, resolve with none, or fail with a permission (`error`) or connection (`error-retryable`) 403."}}},Be=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`ByCampaign`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'loading');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'error');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed with a permission-gated 403: the widget shows the neutral
"You don't have access to this data." copy and no Retry action, since a
permission gate is deterministic and retrying cannot clear it.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'error-retryable');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderUtmInsightsOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/utm', 'empty');
    return () => forceStatsMockState('stats/utm', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget offers Build URL and keeps View all available.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}}))();export{Q as ByCampaign,K as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,$ as WidgetDashboardWithWidget,q as WithComparison,Be as __namedExportsOrder,ze as default};