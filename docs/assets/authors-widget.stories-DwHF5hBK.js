import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{$n as s,nr as c,t as l,tn as u}from"./src-DtBjSftY.js";import{H as d,W as f,et as p,t as m}from"./src-QCeeSCM2.js";import"./constants-CmtwiNBy.js";import{D as h,R as g,m as _,o as ee,q as v,yn as te}from"./charts-provider-Bzpi3hN8.js";import{t as ne}from"./widget-state-BJhOeubK.js";import{r as re,t as ie}from"./leaderboard-skeleton-mseEsAtl.js";import{l as ae}from"./locations-W8ILqOAn.js";import{n as oe,r as se,s as y}from"./register-report-mocks-D2m15YuU.js";import{n as ce,r as b}from"./with-story-router-Ca4waw1W.js";import{c as le,d as ue,i as x,l as de,o as S,r as fe,s as pe,u as me}from"./with-widget-canvas-BKXr7QB5.js";import{n as C,t as he}from"./use-no-views-empty-state-Zf1Frmb4.js";function ge(e){let t=typeof e.label==`string`?e.label:``;return!t||t===w?i(`Untracked authors`,`jetpack-premium-analytics-pkg`):t}function _e(e){return e.map((e,t)=>({id:e.id==null?e.link??`post-${t}`:String(e.id),postId:e.id??void 0,title:typeof e.label==`string`?e.label:String(e.label??``),link:e.link??null,currentValue:e.views,previousValue:e.previousViews}))}function ve(e=[]){return e.length===0?[]:e.map(e=>({id:e.key,authorId:s(e.id??void 0),label:ge(e),avatarUrl:e.icon??null,currentValue:e.views,previousValue:e.previousViews,posts:_e(e.children??[])}))}var w,ye=e((()=>{l(),a(),w=`Untracked Authors`})),T,E,D,be=e((()=>{T=`_root_19tfr_1`,E=`_content_19tfr_9`,D={root:T,content:E}}));function xe({rows:e=[],isLoading:t=!1,isFetching:n=!1,isError:a=!1,refetch:o,withComparison:s=!1,legendLabels:c,empty:l}){let{drillDownItem:u,drillDown:m,resetDrillDown:h}=ee(),g=(0,k.useMemo)(()=>u?e.find(e=>e.id===u)??null:null,[e,u]);(0,k.useEffect)(()=>{u&&!g&&!t&&!n&&h()},[u,g,t,n,h]);let _=(0,k.useMemo)(()=>g?g.posts.map(e=>({id:e.id,label:(0,A.jsx)(d,{id:e.postId,label:e.title,link:e.link,origin:{report:`authors`}}),currentValue:e.currentValue,previousValue:e.previousValue})):e.map(e=>{let t=e.authorId?f(e.authorId):void 0;return{id:e.id,...ae({label:e.label,media:{kind:`avatar`,url:e.avatarUrl??void 0,name:e.label},action:e.posts.length>0?{kind:`drillDown`,onClick:()=>m(e.id),link:t,ariaLabel:r(i(`View posts by %s`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`,link:t}}),currentValue:e.currentValue,previousValue:e.previousValue}}),[e,g,m]),v=!!g;return(0,A.jsxs)(`div`,{className:D.content,children:[g&&(0,A.jsx)(p,{label:i(`All authors`,`jetpack-premium-analytics-pkg`),onClick:h}),(0,A.jsx)(ne,{isLoading:t,isFetching:n,isError:a,isEmpty:_.length===0,error:{description:i(`We couldn't load authors. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:o?[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:o}]:void 0},empty:v?{description:i(`This author has no posts with views for the selected period.`,`jetpack-premium-analytics-pkg`)}:l,renderLoading:(0,A.jsx)(ie,{rows:10}),children:(0,A.jsx)(re,{data:_,withComparison:s,withOverlayLabel:!0,showLegend:!1,legendLabels:c,dataFormat:{type:`number`,options:{useMultipliers:!0,decimals:0}},columns:{label:i(v?`Posts`:`Authors`,`jetpack-premium-analytics-pkg`),metric:`views`}})})]})}function Se(){let{reportParams:e}=v(),{primary:t,comparisonRows:n,hasComparison:r,isLoading:a,isFetching:o,isError:s,refetch:c}=u((0,k.useMemo)(()=>({...e,max:10}),[e]),{maxRows:10}),l=a||t.isPending,d=(0,k.useMemo)(()=>ve(n?.rows??[]),[n]),f=C({isLoading:l,isError:s,isEmpty:d.length===0},i(`You don’t have authors recorded yet.`,`jetpack-premium-analytics-pkg`)),p=(0,k.useMemo)(()=>te(e),[e]);return _({csv:{exporter:h,status:{isLoading:l,isError:t.isError},rowCount:d.length}}),(0,A.jsx)(xe,{rows:d,isLoading:f.isLoading,isFetching:o,isError:d.length===0&&s,refetch:c,withComparison:r,legendLabels:p,empty:f.empty})}function O({attributes:e={}}){return(0,A.jsx)(g,{attributes:e,children:(0,A.jsx)(`div`,{className:D.root,children:(0,A.jsx)(Se,{})})})}var k,A,Ce=e((()=>{l(),m(),a(),k=t(n(),1),ye(),he(),be(),A=o()})),j,M,N,P,F,I,L,R,z,we=e((()=>{j=`jpa/authors`,M=`jpa/post-author`,N=`Popular authors`,P=`Top authors by views, with their most viewed posts.`,F={content:`The authors whose content received the most views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},I=`stats`,L=`framed`,R=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fauthors`}],z={name:j,icon:M,title:N,description:P,help:F,category:I,presentation:L,actions:R}}));function B({withComparison:e}){return(0,U.jsx)(O,{attributes:{reportParams:c(e)}})}function V(e){return(0,U.jsx)(O,{attributes:{reportParams:c(!1,e)}})}function Te(e){return(0,U.jsx)(O,{...e})}function H({withComparison:e,...t}){return(0,U.jsx)(de,{...t,widgetType:G,renderModule:W,renderComponent:Te,attributes:{reportParams:c(e)}})}var U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{l(),me(),pe(),ce(),fe(),oe(),Ce(),we(),U=o(),se(),W=`storybook/authors`,G=S(z),K={title:`Packages/Premium Analytics/Widgets/Authors`,component:O,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`}},parameters:{docs:{description:{component:`The "Authors" widget. Displays top authors by views from the Jetpack Stats top-authors endpoint. Rows show author avatars and drill down into linked post rows; comparison mode carries period-over-period deltas into both author and post views.`}}}},q={render:B,args:{withComparison:!1},decorators:[x,b]},J={render:B,args:{withComparison:!0},decorators:[x,b]},Y={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(y(`stats/top-authors`,`loading`),()=>y(`stats/top-authors`,null))},X={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(y(`stats/top-authors`,`error`),()=>y(`stats/top-authors`,null))},Z={render:()=>V(`last-365-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(y(`stats/top-authors`,`empty`),()=>y(`stats/top-authors`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(H,{...e}),args:{...le,withComparison:!0},argTypes:{...ue,withComparison:{control:`boolean`}}},$=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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