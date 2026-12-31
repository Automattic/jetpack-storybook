import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./react-CkfAI8i4.js";import{d as o,n as s,r as c,s as l,u}from"./register-report-mocks-utRv4bWQ.js";import{K as d,c as f,d as p,i as m,o as ee,p as te,q as ne,r as re,s as ie,u as ae}from"./with-widget-canvas-BY9GXlxu.js";import{n as oe,r as h}from"./with-story-router-B8bpodkT.js";import{lt as g,st as _}from"./report-params-DdoMKHaS.js";import{i as se,n as ce,r as le,t as ue}from"./use-report-actions-CL7RYkMv.js";import{n as v,r as de,t as fe}from"./use-stats-report-DkScn_-S.js";import{R as pe,z as me}from"./fetch-stats-report-rows-1gruaUvO.js";import{n as y,t as b}from"./describe-error-B-MjnTB8.js";import{n as x,r as S}from"./context-CCSOLDMa.js";import{n as he,t as ge}from"./leaderboard-CgUBBlMt.js";import{n as _e,t as ve}from"./use-no-views-empty-state-D_8AwFn1.js";var C;function w(){return(w=e((()=>{d(),pe(),v(),C=fe({queryFactory:me,reportSlug:`search-terms`,mergeComparisonRows:ne,getOptions:de})})))()}function ye({reportParams:e,max:t}){let{primary:n,comparisonRows:r,comparison:i,hasComparison:a,isLoading:o,isFetching:s,isError:c,error:l,refetch:u}=C(e,{maxRows:t}),d=a&&!i.isError,f=(r?.rows??[]).map(e=>({label:typeof e.label==`string`?e.label:String(e.label),views:e.views,previousViews:d?e.previousViews:void 0})),p=f.length===0&&c;return{data:f,isLoading:o,isFetching:s,isError:p,isPrimaryError:n.isError,error:p?l:null,hasComparison:d,refetch:u}}function T(){return(T=e((()=>{w()})))()}function be(){let{reportParams:e}=S(),{data:n,isLoading:r,isFetching:i,isError:o,isPrimaryError:s,error:c,hasComparison:l,refetch:u}=ye({reportParams:e,max:10}),d=(0,a.useMemo)(()=>n.map((e,t)=>({id:`${t}-${e.label}`,label:e.label,value:e.views,previousValue:e.previousViews})),[n]),f=_e({isLoading:r,isError:o,isEmpty:d.length===0},t(`You don’t have search terms recorded yet.`,`jetpack-premium-analytics-pkg`));return ce({csv:{exporter:se,status:{isLoading:r,isError:s},rowCount:d.length}}),(0,D.jsx)(ge,{rows:d,columns:{label:t(`Search terms`,`jetpack-premium-analytics-pkg`),metric:`views`},status:{isLoading:f.isLoading,isFetching:i,isError:o,hasComparison:l,refetch:u},error:b(c,{retryDescription:t(`We couldn't load search terms. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),empty:f.empty})}function E({attributes:e={}}){return(0,D.jsx)(u,{attributes:e,locksBeforeHistoryWindow:!0,children:(0,D.jsx)(be,{})})}var D;function O(){return(O=e((()=>{he(),o(),y(),le(),x(),ue(),i(),n(),ve(),T(),D=r()})))()}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{k=`jpa/search-terms`,A=`jpa/search`,j=`Top searched terms`,M=`The search terms visitors use to find your site.`,N={content:`The most popular search terms visitors used to find your site.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},P=`stats`,F=`framed`,I=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fsearch-terms`}],L={name:k,icon:A,title:j,description:M,help:N,category:P,presentation:F,actions:I}})))()}function z({withComparison:e}){return(0,V.jsx)(E,{attributes:{reportParams:_(e)}})}function B(e){return(0,V.jsx)(E,{attributes:{reportParams:_(!1,e)}})}function xe(e){return(0,V.jsx)(E,{...e})}function Se({withComparison:e,...t}){return(0,V.jsx)(ae,{...t,widgetType:U,renderModule:H,renderComponent:xe,attributes:{reportParams:_(e)}})}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),p(),oe(),ie(),re(),s(),O(),R(),V=r(),c(),H=`storybook/search-terms`,U=ee(L),W={title:`Packages/Premium Analytics/Widgets/SearchTerms`,component:E,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`}},parameters:{docs:{description:{component:`The "Search Terms" widget. Displays the top search queries visitors used to reach the site, ranked by view count. Ported from the Jetpack Stats Search Terms module.`}}}},G={render:z,args:{withComparison:!1},decorators:[m,h]},K={render:z,args:{withComparison:!0},decorators:[m,h]},q={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[m,h],beforeEach:()=>(l(`stats/search-terms`,`loading`),()=>l(`stats/search-terms`,null))},J={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[m,h],beforeEach:()=>(l(`stats/search-terms`,`error`),()=>l(`stats/search-terms`,null))},Y={render:()=>B(`last-12-months`),tags:[`!autodocs`],decorators:[m,h],beforeEach:()=>(l(`stats/search-terms`,`error-retryable`),()=>l(`stats/search-terms`,null))},X={render:()=>B(`last-year`),tags:[`!autodocs`],decorators:[m,h],beforeEach:()=>(l(`stats/search-terms`,`empty`),()=>l(`stats/search-terms`,null))},Z={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(Se,{...e}),args:{...f,withComparison:!0},argTypes:{...te,withComparison:{control:`boolean`}}},Q=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderSearchTerms,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderSearchTerms,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderSearchTermsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/search-terms', 'loading');
    return () => setReportMockState('stats/search-terms', null);
  }
}`,...q.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderSearchTermsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/search-terms', 'error');
    return () => setReportMockState('stats/search-terms', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`The fetch failed with a permission-gated 403: the widget shows the neutral
"You don't have access to this data." copy and no Retry action, since a
permission gate is deterministic and retrying cannot clear it.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderSearchTermsOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/search-terms', 'error-retryable');
    return () => setReportMockState('stats/search-terms', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderSearchTermsOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/search-terms', 'empty');
    return () => setReportMockState('stats/search-terms', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <SearchTermsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean'
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,X as Empty,J as Error,Y as ErrorRetryable,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};