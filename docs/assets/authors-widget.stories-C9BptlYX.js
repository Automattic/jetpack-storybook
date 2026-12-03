import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Qn as s,en as c,t as l,tr as u}from"./src-B7Fail6V.js";import{V as d,Z as f,t as p,z as m}from"./src-CR0BIMwJ.js";import"./constants-D9A2Jqz-.js";import{D as h,R as g,m as _,o as ee,q as v,vn as te}from"./charts-provider-DZR4Jea7.js";import{t as ne}from"./widget-state-CEA9pfob.js";import{r as re,t as y}from"./leaderboard-skeleton-CkPaqqVm.js";import{s as b}from"./locations-geo-chart-5_bppu1s.js";import{n as ie,r as ae,s as x}from"./register-report-mocks-DNjGCshv.js";import{n as oe,r as S}from"./with-story-router-BZwuqiNk.js";import{c as se,d as ce,i as C,l as w,o as le,r as ue,s as de,u as fe}from"./with-widget-canvas-D9qcLFGf.js";import{n as pe,t as me}from"./use-no-views-empty-state-CWmfLKMm.js";function he(e){let t=typeof e.label==`string`?e.label:``;return!t||t===T?i(`Untracked authors`,`jetpack-premium-analytics-pkg`):t}function ge(e){return e.map((e,t)=>({id:e.id==null?e.link??`post-${t}`:String(e.id),postId:e.id??void 0,title:typeof e.label==`string`?e.label:String(e.label??``),link:e.link??null,currentValue:e.views,previousValue:e.previousViews}))}function _e(e=[]){return e.length===0?[]:e.map(e=>({id:e.key,authorId:s(e.id??void 0),label:he(e),avatarUrl:e.icon??null,currentValue:e.views,previousValue:e.previousViews,posts:ge(e.children??[])}))}var T,ve=e((()=>{l(),a(),T=`Untracked Authors`})),E,D,O,ye=e((()=>{E=`_root_19tfr_1`,D=`_content_19tfr_9`,O={root:E,content:D}}));function be({rows:e=[],isLoading:t=!1,isFetching:n=!1,isError:a=!1,refetch:o,withComparison:s=!1,legendLabels:c,empty:l}){let{drillDownItem:u,drillDown:p,resetDrillDown:h}=ee(),g=(0,A.useMemo)(()=>u?e.find(e=>e.id===u)??null:null,[e,u]);(0,A.useEffect)(()=>{u&&!g&&!t&&!n&&h()},[u,g,t,n,h]);let _=(0,A.useMemo)(()=>g?g.posts.map(e=>({id:e.id,label:(0,j.jsx)(m,{id:e.postId,label:e.title,link:e.link,origin:{report:`authors`}}),currentValue:e.currentValue,previousValue:e.previousValue})):e.map(e=>{let t=e.authorId?d(e.authorId):void 0;return{id:e.id,...b({label:e.label,media:{kind:`avatar`,url:e.avatarUrl??void 0,name:e.label},action:e.posts.length>0?{kind:`drillDown`,onClick:()=>p(e.id),link:t,ariaLabel:r(i(`View posts by %s`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`,link:t}}),currentValue:e.currentValue,previousValue:e.previousValue}}),[e,g,p]),v=!!g;return(0,j.jsxs)(`div`,{className:O.content,children:[g&&(0,j.jsx)(f,{label:i(`All authors`,`jetpack-premium-analytics-pkg`),onClick:h}),(0,j.jsx)(ne,{isLoading:t,isFetching:n,isError:a,isEmpty:_.length===0,error:{description:i(`We couldn't load authors. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:o?[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:o}]:void 0},empty:v?{description:i(`This author has no posts with views for the selected period.`,`jetpack-premium-analytics-pkg`)}:l,renderLoading:(0,j.jsx)(y,{rows:10}),children:(0,j.jsx)(re,{data:_,withComparison:s,withOverlayLabel:!0,showLegend:!1,legendLabels:c,dataFormat:{type:`number`,options:{useMultipliers:!0,decimals:0}},columns:{label:i(v?`Posts`:`Authors`,`jetpack-premium-analytics-pkg`),metric:`views`}})})]})}function xe(){let{reportParams:e}=v(),{primary:t,comparisonRows:n,hasComparison:r,isLoading:a,isFetching:o,isError:s,refetch:l}=c((0,A.useMemo)(()=>({...e,max:10}),[e]),{maxRows:10}),u=a||t.isPending,d=(0,A.useMemo)(()=>_e(n?.rows??[]),[n]),f=pe({isLoading:u,isError:s,isEmpty:d.length===0},i(`You don’t have authors recorded yet.`,`jetpack-premium-analytics-pkg`)),p=(0,A.useMemo)(()=>te(e),[e]);return _({csv:{exporter:h,status:{isLoading:u,isError:t.isError},rowCount:d.length}}),(0,j.jsx)(be,{rows:d,isLoading:f.isLoading,isFetching:o,isError:d.length===0&&s,refetch:l,withComparison:r,legendLabels:p,empty:f.empty})}function k({attributes:e={}}){return(0,j.jsx)(g,{attributes:e,children:(0,j.jsx)(`div`,{className:O.root,children:(0,j.jsx)(xe,{})})})}var A,j,Se=e((()=>{l(),p(),a(),A=t(n(),1),ve(),me(),ye(),j=o()})),M,N,P,F,I,L,R,z,B,Ce=e((()=>{M=`jpa/authors`,N=`jpa/post-author`,P=`Popular authors`,F=`Top authors by views, with their most viewed posts.`,I={content:`The authors whose content received the most views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},L=`stats`,R=`framed`,z=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fauthors`}],B={name:M,icon:N,title:P,description:F,help:I,category:L,presentation:R,actions:z}}));function V({withComparison:e}){return(0,U.jsx)(k,{attributes:{reportParams:u(e)}})}function H(e){return(0,U.jsx)(k,{attributes:{reportParams:u(!1,e)}})}function we(e){return(0,U.jsx)(k,{...e})}function Te({withComparison:e,...t}){return(0,U.jsx)(w,{...t,widgetType:G,renderModule:W,renderComponent:we,attributes:{reportParams:u(e)}})}var U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),fe(),de(),oe(),ue(),ie(),Se(),Ce(),U=o(),ae(),W=`storybook/authors`,G=le(B),K={title:`Packages/Premium Analytics/Widgets/Authors`,component:k,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`}},parameters:{docs:{description:{component:`The "Authors" widget. Displays top authors by views from the Jetpack Stats top-authors endpoint. Rows show author avatars and drill down into linked post rows; comparison mode carries period-over-period deltas into both author and post views.`}}}},q={render:V,args:{withComparison:!1},decorators:[C,S]},J={render:V,args:{withComparison:!0},decorators:[C,S]},Y={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(x(`stats/top-authors`,`loading`),()=>x(`stats/top-authors`,null))},X={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(x(`stats/top-authors`,`error`),()=>x(`stats/top-authors`,null))},Z={render:()=>H(`last-365-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(x(`stats/top-authors`,`empty`),()=>x(`stats/top-authors`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Te,{...e}),args:{...se,withComparison:!0},argTypes:{...ce,withComparison:{control:`boolean`}}},$=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderAuthors,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderAuthors,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderAuthorsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/top-authors', 'loading');
    return () => setReportMockState('stats/top-authors', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderAuthorsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/top-authors', 'error');
    return () => setReportMockState('stats/top-authors', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderAuthorsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/top-authors', 'empty');
    return () => setReportMockState('stats/top-authors', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <AuthorsDashboardStory {...args} />,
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
}`,...Q.parameters?.docs?.source}}}}))();export{q as Default,Z as Empty,X as Error,Y as Loading,Q as WidgetDashboardWithWidget,J as WithComparison,$ as __namedExportsOrder,K as default};