import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{er as l,jt as u,t as d}from"./src-B4gWgLS3.js";import{m as f}from"./library-Dp7Y5LzD.js";import{t as p}from"./src-4RlqOjG6.js";import{E as m,F as ee,O as te,a as ne,n as re,q as ie,r as ae,t as h,w as g}from"./src-DFtpSTCV.js";import"./constants-B9z0yYlV.js";import{R as _,en as oe,m as se,o as ce,q as le}from"./charts-provider-IWSGhe4A.js";import{t as ue}from"./widget-state-CEA9pfob.js";import{r as de,t as fe}from"./leaderboard-skeleton-UDxTFJub.js";import{l as pe,s as me}from"./locations-geo-chart-DXM05Lz5.js";import{n as v,r as y}from"./register-report-mocks-BzZxXJdo.js";import{n as he,r as b}from"./with-story-router-Bn6PUeft.js";import{c as x,d as S,i as C,l as w,o as T,r as E,s as D,u as ge}from"./with-widget-canvas-DjIyrMM_.js";import{n as _e,t as ve}from"./register-stats-mocks-DHYX95th.js";import{n as ye,t as O}from"./force-stats-mock-state-BNPH2wuQ.js";var k,A,j,M,be=e((()=>{k=`_root_xmjm2_1`,A=`_content_xmjm2_9`,j=`_backLink_xmjm2_16`,M={root:k,content:A,backLink:j}}));function N(e){return typeof e.label==`string`?e.label:String(e.label)}function xe(e){return{postId:e.id,label:N(e),value:e.value,previousValue:e.previousValue,href:e.href,urlBuilder:g(e.actions)}}function Se(e){return{label:N(e),value:e.value,previousValue:e.previousValue,children:e.children?.map(xe),childrenHaveComparison:e.childrenHaveComparison}}function Ce({reportParams:e,utmParam:t,max:n}){let{comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=u({...e,utmParam:t,max:n},{maxRows:n}),d=(r?.rows??[]).map(Se),f=d.length===0&&s;return{data:d,hasComparison:i,isLoading:a,isFetching:o,isError:f,error:f?c:null,refetch:l}}var we=e((()=>{d(),h()}));function Te({label:e,values:t,onOpen:n}){return(0,F.jsx)(m,{label:e,onClick:(0,s.useCallback)(()=>n(t),[n,t])})}function Ee({utmDimension:e,showReportLink:t}){let{reportParams:n}=le(),[a,o]=(0,s.useState)(null),c=(0,s.useCallback)(()=>o({}),[]),l=(0,s.useCallback)(()=>o(null),[]),u=ae(e),{drillDownItem:d,drillDown:p,resetDrillDown:m}=ce();(0,s.useEffect)(()=>{m()},[m,e]);let{data:h,hasComparison:g,isLoading:_,isFetching:v,isError:y,error:he,refetch:b}=Ce({reportParams:n,utmParam:e,max:10}),x=(0,s.useMemo)(()=>h.find(e=>e.label===d)??null,[h,d]),S=!!x?.children?.length,C=(0,s.useMemo)(()=>S?x?.children??[]:h,[h,S,x]),w=S?!!x?.childrenHaveComparison:g;(0,s.useEffect)(()=>{d&&!S&&!_&&!v&&!y&&m()},[d,S,_,v,y,m]);let T=(0,s.useMemo)(()=>C.map((e,t)=>{let n=`postId`in e?e:null,a=!S&&`children`in e&&!!e.children?.length;return{id:`${t}-${e.label}`,...n?{label:(0,F.jsx)(ee,{id:n.postId,label:n.label,link:n.href,origin:{report:`utm`,section:u},trailingAction:n.urlBuilder?(0,F.jsx)(Te,{label:n.label,values:n.urlBuilder,onOpen:o}):void 0})}:me({label:e.label,media:{kind:`none`},action:pe({hasChildren:a,drillDown:{onClick:()=>p(e.label),ariaLabel:r(i(`View posts for %s`,`jetpack-premium-analytics-pkg`),e.label)}})}),currentValue:e.value,previousValue:e.previousValue}}),[C,S,u,p]),E=S?(0,F.jsx)(ie,{label:i(`All UTM insights`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`View all UTM insights`,`jetpack-premium-analytics-pkg`),onClick:m,className:M.backLink}):null,D=!_&&(y||h.length>0);return se({...t&&{report:`utm`,section:u,csv:{exporter:ne[u],status:{isLoading:_,isError:y},rowCount:h.length}},actions:D?[{id:`build-url`,label:i(`Build URL`,`jetpack-premium-analytics-pkg`),relevance:`medium`,callback:c}]:[]}),(0,F.jsxs)(F.Fragment,{children:[E,(0,F.jsx)(`div`,{className:M.content,children:(0,F.jsx)(ue,{isLoading:_,isFetching:v,isError:y,isEmpty:h.length===0,empty:{icon:f,description:i(`You don’t have UTM visits for this period. Build a URL to start tracking a campaign.`,`jetpack-premium-analytics-pkg`),action:{label:i(`Build URL`,`jetpack-premium-analytics-pkg`),onClick:c}},error:oe(he,{retryDescription:i(`We couldn't load UTM data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:b}),renderLoading:(0,F.jsx)(fe,{rows:10}),children:(0,F.jsx)(de,{data:T,withComparison:w,withOverlayLabel:!0,showLegend:!1,dataFormat:I,columns:{label:S?i(`Posts`,`jetpack-premium-analytics-pkg`):re(u),metric:`views`}})})}),a&&(0,F.jsx)(te,{initialValues:a,onClose:l})]})}function P({attributes:e={}}){let t=e.utmDimension??L,n=e.showReportLink??!0;return(0,F.jsx)(_,{attributes:e,children:(0,F.jsx)(`div`,{className:M.root,children:(0,F.jsx)(Ee,{utmDimension:t,showReportLink:n})})})}var F,I,L,De=e((()=>{p(),c(),a(),h(),be(),we(),F=o(),I={type:`number`,options:{useMultipliers:!0,decimals:0}},L=`utm_source,utm_medium`})),R,Oe=e((()=>{R={example:{attributes:{utmDimension:`utm_source,utm_medium`}}}})),z,B,V,ke,Ae,je,Me,Ne,Pe,Fe=e((()=>{z=`jpa/utm-insights`,B=`jpa/megaphone`,V=`Top UTM`,ke=`Traffic breakdown by UTM parameters — source, medium, campaign, and combinations.`,Ae={content:`Your top UTM campaigns, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},je=`traffic`,Me=`framed`,Ne=[{id:`utmDimension`,type:`jpa/select`,label:`UTM parameter`,relevance:`high`,elements:[{value:`utm_source,utm_medium`,label:`Source / Medium`},{value:`utm_campaign,utm_source,utm_medium`,label:`Campaign / Source / Medium`},{value:`utm_source`,label:`Source`},{value:`utm_medium`,label:`Medium`},{value:`utm_campaign`,label:`Campaign`}]}],Pe={name:z,icon:B,title:V,description:ke,help:Ae,category:je,presentation:Me,attributes:Ne}}));function H(e){return(0,U.jsx)(P,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(!1,e)}})}function Ie({withComparison:e,dataState:t,...n}){return(0,Le.useEffect)(()=>{if(t!==`data`)return O(`stats/utm`,t),()=>O(`stats/utm`,null)},[t]),(0,U.jsx)(w,{...n,widgetType:ze,renderModule:Re,renderComponent:P,attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(e)}})}var Le,U,Re,ze,W,Be,G,K,q,J,Y,X,Z,Q,$;e((()=>{d(),ge(),he(),D(),E(),v(),ve(),ye(),De(),Oe(),Fe(),Le=t(n(),1),U=o(),y(),_e(),Re=`storybook/utm-insights`,ze=T(Pe,R),W=[`data`,`loading`,`empty`,`error`,`error-retryable`],Be={title:`Packages/Premium Analytics/Widgets/UtmInsights`,component:P,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}},parameters:{docs:{description:{component:`The "UTM Insights" widget. Shows traffic breakdown by UTM parameter as a ranked leaderboard. The active dimension (Source/Medium, Campaign, etc.) is switched via a dropdown in the widget header and persisted per widget instance.`}}}},G={render:({withComparison:e})=>(0,U.jsx)(P,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(e)}}),args:{withComparison:!1},decorators:[C,b]},K={render:({withComparison:e})=>(0,U.jsx)(P,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:l(e)}}),args:{withComparison:!0},decorators:[C,b]},q={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[C,b],beforeEach:()=>(O(`stats/utm`,`loading`),()=>O(`stats/utm`,null))},J={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[C,b],beforeEach:()=>(O(`stats/utm`,`error`),()=>O(`stats/utm`,null))},Y={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[C,b],beforeEach:()=>(O(`stats/utm`,`error-retryable`),()=>O(`stats/utm`,null))},X={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[C,b],beforeEach:()=>(O(`stats/utm`,`empty`),()=>O(`stats/utm`,null))},Z={render:({withComparison:e})=>(0,U.jsx)(P,{attributes:{utmDimension:`utm_campaign`,reportParams:l(e)}}),args:{withComparison:!1},decorators:[C,b]},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Ie,{...e}),args:{...x,withComparison:!1,dataState:`data`},argTypes:{...S,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},dataState:{control:`radio`,options:W,description:"What the UTM report request does: serve rows, never settle, resolve with none, or fail with a permission (`error`) or connection (`error-retryable`) 403."}}},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`ByCampaign`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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