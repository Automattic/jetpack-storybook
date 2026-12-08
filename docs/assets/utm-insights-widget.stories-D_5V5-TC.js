import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as ee,n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{j as o,t as s}from"./build-module-Dxhc9xxH.js";import{Rt as te,lr as c,o as l}from"./src-Cj1awuXV.js";import{m as u}from"./library-Dp7Y5LzD.js";import{t as d}from"./src-4RlqOjG6.js";import{F as ne,H as re,N as f,a as ie,j as p,n as ae,nt as oe,r as se,t as m}from"./src-CTHOb1BR.js";import"./constants-B7ySBSlM.js";import{Qt as ce,R as h,W as le,m as ue,o as de}from"./charts-provider-BjwiaW_r.js";import{t as fe}from"./widget-state-qrWHKCaZ.js";import{r as pe,t as me}from"./leaderboard-skeleton-CA5J33pe.js";import{d as he,l as ge}from"./locations-CCLN7UYT.js";import{n as g,r as _}from"./register-report-mocks-ZOAiOgwA.js";import{n as _e,r as v}from"./with-story-router-n-vDdTdP.js";import{c as y,d as b,i as x,l as S,o as C,r as w,s as T,u as ve}from"./with-widget-canvas-BDLh25Wi.js";import{n as ye,t as be}from"./register-stats-mocks-bkkvfmjA.js";import{n as xe,t as E}from"./force-stats-mock-state-DTmTl8st.js";var D,O,k,A,Se=e((()=>{D=`_root_xmjm2_1`,O=`_content_xmjm2_9`,k=`_backLink_xmjm2_16`,A={root:D,content:O,backLink:k}}));function j(e){return typeof e.label==`string`?e.label:String(e.label)}function Ce(e){return{postId:e.id,label:j(e),value:e.value,previousValue:e.previousValue,href:e.href,urlBuilder:p(e.actions)}}function we(e){return{label:j(e),value:e.value,previousValue:e.previousValue,children:e.children?.map(Ce),childrenHaveComparison:e.childrenHaveComparison}}function Te({reportParams:e,utmParam:t,max:n}){let{comparisonRows:ee,hasComparison:r,isLoading:i,isFetching:a,isError:o,error:s,refetch:c}=te({...e,utmParam:t,max:n},{maxRows:n}),l=(ee?.rows??[]).map(we),u=l.length===0&&o;return{data:l,hasComparison:r,isLoading:i,isFetching:a,isError:u,error:u?s:null,refetch:c}}var Ee=e((()=>{l(),m()}));function De({label:e,values:t,onOpen:n}){return(0,N.jsx)(f,{label:e,onClick:(0,o.useCallback)(()=>n(t),[n,t])})}function Oe({utmDimension:e,showReportLink:t}){let{reportParams:n}=le(),[i,a]=(0,o.useState)(null),s=(0,o.useCallback)(()=>a({}),[]),te=(0,o.useCallback)(()=>a(null),[]),c=se(e),{drillDownItem:l,drillDown:d,resetDrillDown:f}=de();(0,o.useEffect)(()=>{f()},[f,e]);let{data:p,hasComparison:m,isLoading:h,isFetching:g,isError:_,error:_e,refetch:v}=Te({reportParams:n,utmParam:e,max:10}),y=(0,o.useMemo)(()=>p.find(e=>e.label===l)??null,[p,l]),b=!!y?.children?.length,x=(0,o.useMemo)(()=>b?y?.children??[]:p,[p,b,y]),S=b?!!y?.childrenHaveComparison:m;(0,o.useEffect)(()=>{l&&!b&&!h&&!g&&!_&&f()},[l,b,h,g,_,f]);let C=(0,o.useMemo)(()=>x.map((e,t)=>{let n=`postId`in e?e:null,i=!b&&`children`in e&&!!e.children?.length;return{id:`${t}-${e.label}`,...n?{label:(0,N.jsx)(re,{id:n.postId,label:n.label,link:n.href,origin:{report:`utm`,section:c},trailingAction:n.urlBuilder?(0,N.jsx)(De,{label:n.label,values:n.urlBuilder,onOpen:a}):void 0})}:ge({label:e.label,media:{kind:`none`},action:he({hasChildren:i,drillDown:{onClick:()=>d(e.label),ariaLabel:ee(r(`View posts for %s`,`jetpack-premium-analytics-pkg`),e.label)}})}),currentValue:e.value,previousValue:e.previousValue}}),[x,b,c,d]),w=b?(0,N.jsx)(oe,{label:r(`All UTM insights`,`jetpack-premium-analytics-pkg`),ariaLabel:r(`View all UTM insights`,`jetpack-premium-analytics-pkg`),onClick:f,className:A.backLink}):null,T=!h&&(_||p.length>0);return ue({...t&&{report:`utm`,section:c,csv:{exporter:ie[c],status:{isLoading:h,isError:_},rowCount:p.length}},actions:T?[{id:`build-url`,label:r(`Build URL`,`jetpack-premium-analytics-pkg`),relevance:`medium`,callback:s}]:[]}),(0,N.jsxs)(N.Fragment,{children:[w,(0,N.jsx)(`div`,{className:A.content,children:(0,N.jsx)(fe,{isLoading:h,isFetching:g,isError:_,isEmpty:p.length===0,empty:{icon:u,description:r(`You don’t have UTM visits for this period. Build a URL to start tracking a campaign.`,`jetpack-premium-analytics-pkg`),action:{label:r(`Build URL`,`jetpack-premium-analytics-pkg`),onClick:s}},error:ce(_e,{retryDescription:r(`We couldn't load UTM data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:v}),renderLoading:(0,N.jsx)(me,{rows:10}),children:(0,N.jsx)(pe,{data:C,withComparison:S,withOverlayLabel:!0,showLegend:!1,dataFormat:P,columns:{label:b?r(`Posts`,`jetpack-premium-analytics-pkg`):ae(c),metric:`views`}})})}),i&&(0,N.jsx)(ne,{initialValues:i,onClose:te})]})}function M({attributes:e={}}){let t=e.utmDimension??F,n=e.showReportLink??!0;return(0,N.jsx)(h,{attributes:e,children:(0,N.jsx)(`div`,{className:A.root,children:(0,N.jsx)(Oe,{utmDimension:t,showReportLink:n})})})}var N,P,F,ke=e((()=>{d(),s(),i(),m(),Se(),Ee(),N=a(),P={type:`number`,options:{useMultipliers:!0,decimals:0}},F=`utm_source,utm_medium`})),I,Ae=e((()=>{I={example:{attributes:{utmDimension:`utm_source,utm_medium`}}}})),L,R,z,B,V,je,Me,Ne,Pe,Fe=e((()=>{L=`jpa/utm-insights`,R=`jpa/megaphone`,z=`Top UTM`,B=`Traffic breakdown by UTM parameters — source, medium, campaign, and combinations.`,V={content:`Your top UTM campaigns, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},je=`traffic`,Me=`framed`,Ne=[{id:`utmDimension`,type:`jpa/select`,label:`UTM parameter`,relevance:`high`,elements:[{value:`utm_source,utm_medium`,label:`Source / Medium`},{value:`utm_campaign,utm_source,utm_medium`,label:`Campaign / Source / Medium`},{value:`utm_source`,label:`Source`},{value:`utm_medium`,label:`Medium`},{value:`utm_campaign`,label:`Campaign`}]}],Pe={name:L,icon:R,title:z,description:B,help:V,category:je,presentation:Me,attributes:Ne}}));function H(e){return(0,U.jsx)(M,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:c(!1,e)}})}function Ie({withComparison:e,dataState:t,...n}){return(0,Le.useEffect)(()=>{if(t!==`data`)return E(`stats/utm`,t),()=>E(`stats/utm`,null)},[t]),(0,U.jsx)(S,{...n,widgetType:ze,renderModule:Re,renderComponent:M,attributes:{utmDimension:`utm_source,utm_medium`,reportParams:c(e)}})}var Le,U,Re,ze,W,Be,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),ve(),_e(),T(),w(),g(),be(),xe(),ke(),Ae(),Fe(),Le=t(n(),1),U=a(),_(),ye(),Re=`storybook/utm-insights`,ze=C(Pe,I),W=[`data`,`loading`,`empty`,`error`,`error-retryable`],Be={title:`Packages/Premium Analytics/Widgets/UtmInsights`,component:M,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}},parameters:{docs:{description:{component:`The "UTM Insights" widget. Shows traffic breakdown by UTM parameter as a ranked leaderboard. The active dimension (Source/Medium, Campaign, etc.) is switched via a dropdown in the widget header and persisted per widget instance.`}}}},G={render:({withComparison:e})=>(0,U.jsx)(M,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:c(e)}}),args:{withComparison:!1},decorators:[x,v]},K={render:({withComparison:e})=>(0,U.jsx)(M,{attributes:{utmDimension:`utm_source,utm_medium`,reportParams:c(e)}}),args:{withComparison:!0},decorators:[x,v]},q={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(E(`stats/utm`,`loading`),()=>E(`stats/utm`,null))},J={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(E(`stats/utm`,`error`),()=>E(`stats/utm`,null))},Y={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(E(`stats/utm`,`error-retryable`),()=>E(`stats/utm`,null))},X={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(E(`stats/utm`,`empty`),()=>E(`stats/utm`,null))},Z={render:({withComparison:e})=>(0,U.jsx)(M,{attributes:{utmDimension:`utm_campaign`,reportParams:c(e)}}),args:{withComparison:!1},decorators:[x,v]},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Ie,{...e}),args:{...y,withComparison:!1,dataState:`data`},argTypes:{...b,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},dataState:{control:`radio`,options:W,description:"What the UTM report request does: serve rows, never settle, resolve with none, or fail with a permission (`error`) or connection (`error-retryable`) 403."}}},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`ByCampaign`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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