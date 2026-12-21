import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,s as l,u}from"./register-report-mocks-Bh31N8fC.js";import{c as d,d as f,i as p,o as m,p as h,r as ee,s as te,u as ne}from"./with-widget-canvas-BQjMREwU.js";import{n as re,r as g}from"./with-story-router-WqRf0S0m.js";import{Q as _,c as ie,et as ae}from"./use-site-day-DJ1hfTBZ.js";import{h as oe,n as se,p as ce,t as le}from"./use-report-actions-DsJn9i9C.js";import{n as ue,t as de}from"./use-stats-top-authors-DhrwtxBt.js";import{n as fe,t as pe}from"./format-legend-labels-3yuaEed2.js";import{i as me,o as he}from"./report-params-CBsDMqht.js";import{n as ge,t as _e}from"./describe-error-D1TehpJo.js";import{n as ve,t as ye}from"./widget-state-Cwk7qe7B.js";import{n as be,r as xe}from"./context-CCSOLDMa.js";import{i as Se,n as Ce,r as we,t as Te}from"./widget-back-link-D7Ka5K_O.js";import{n as Ee,t as De}from"./leaderboard-chart-Sx00W5eT.js";import{n as Oe,t as ke}from"./leaderboard-skeleton-hbTZ1LKB.js";import{n as Ae,r as je}from"./leaderboard-row-CizqGbOC.js";import{n as Me,t as Ne}from"./leaderboard-post-label-B6L4gItu.js";import{n as Pe,t as Fe}from"./use-no-views-empty-state-Dr2lEW93.js";function Ie(e){return{to:`/report/$kind/$id`,params:{kind:`author`,id:String(e)},search:v}}var v;function y(){return(y=e((()=>{me(),a(),v=e=>he(e)})))()}function Le(e){let t=typeof e.label==`string`?e.label:``;return!t||t===b?r(`Untracked authors`,`jetpack-premium-analytics-pkg`):t}function Re(e){return e.map((e,t)=>({id:e.id==null?e.link??`post-${t}`:String(e.id),postId:e.id??void 0,title:typeof e.label==`string`?e.label:String(e.label??``),link:e.link??null,currentValue:e.views,previousValue:e.previousViews}))}function ze(e=[]){return e.length===0?[]:e.map(e=>({id:e.key,authorId:ie(e.id??void 0),label:Le(e),avatarUrl:e.icon??null,currentValue:e.views,previousValue:e.previousViews,posts:Re(e.children??[])}))}var b;function x(){return(x=e((()=>{i(),b=`Untracked Authors`})))()}var S,C,w;function T(){return(T=e((()=>{S=`_root_19tfr_1`,C=`_content_19tfr_9`,w={root:S,content:C}})))()}function Be({rows:e=[],isLoading:t=!1,isFetching:i=!1,isError:a=!1,error:o,withComparison:s=!1,legendLabels:c,empty:l}){let{drillDownItem:u,drillDown:d,resetDrillDown:f}=Se(),p=(0,D.useMemo)(()=>u?e.find(e=>e.id===u)??null:null,[e,u]);(0,D.useEffect)(()=>{u&&!p&&!t&&!i&&f()},[u,p,t,i,f]);let m=(0,D.useMemo)(()=>p?p.posts.map(e=>({id:e.id,label:(0,O.jsx)(Ne,{id:e.postId,label:e.title,link:e.link,origin:{report:`authors`}}),currentValue:e.currentValue,previousValue:e.previousValue})):e.map(e=>{let t=e.authorId?Ie(e.authorId):void 0;return{id:e.id,...Ae({label:e.label,media:{kind:`avatar`,url:e.avatarUrl??void 0,name:e.label},action:e.posts.length>0?{kind:`drillDown`,onClick:()=>d(e.id),link:t,ariaLabel:n(r(`View posts by %s`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`,link:t}}),currentValue:e.currentValue,previousValue:e.previousValue}}),[e,p,d]),h=!!p;return(0,O.jsxs)(`div`,{className:w.content,children:[p&&(0,O.jsx)(Te,{label:r(`All authors`,`jetpack-premium-analytics-pkg`),onClick:f}),(0,O.jsx)(ye,{isLoading:t,isFetching:i,isError:a,isEmpty:m.length===0,error:o,empty:h?{description:r(`This author has no posts with views for the selected period.`,`jetpack-premium-analytics-pkg`)}:l,renderLoading:(0,O.jsx)(ke,{rows:10}),children:(0,O.jsx)(De,{data:m,withComparison:s,withOverlayLabel:!0,showLegend:!1,legendLabels:c,dataFormat:{type:`number`,options:{useMultipliers:!0,decimals:0}},columns:{label:r(h?`Posts`:`Authors`,`jetpack-premium-analytics-pkg`),metric:`views`}})})]})}function Ve(){let{reportParams:e}=xe(),t=(0,D.useMemo)(()=>({...e,max:10}),[e]),{primary:n,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:c,error:l,refetch:u}=ue(t,{maxRows:10}),d=o||n.isPending,f=(0,D.useMemo)(()=>ze(i?.rows??[]),[i]),p=Pe({isLoading:d,isError:c,isEmpty:f.length===0},r(`You don’t have authors recorded yet.`,`jetpack-premium-analytics-pkg`)),m=(0,D.useMemo)(()=>pe(e),[e]);return se({csv:{exporter:ce,status:{isLoading:d,isError:n.isError},rowCount:f.length}}),(0,O.jsx)(Be,{rows:f,isLoading:p.isLoading,isFetching:s,isError:f.length===0&&c,error:_e(l,{retryDescription:r(`We couldn't load authors. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),withComparison:a,legendLabels:m,empty:p.empty})}function E({attributes:e={}}){return(0,O.jsx)(u,{attributes:e,children:(0,O.jsx)(`div`,{className:w.root,children:(0,O.jsx)(Ve,{})})})}var D,O;function k(){return(k=e((()=>{de(),Ee(),y(),Oe(),Me(),Ce(),o(),ve(),je(),ge(),fe(),we(),be(),oe(),le(),i(),D=t(),x(),Fe(),T(),O=a()})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{A=`jpa/authors`,j=`jpa/post-author`,M=`Popular authors`,N=`Top authors by views, with their most viewed posts.`,P={content:`The authors whose content received the most views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},F=`stats`,I=`framed`,L=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fauthors`}],R={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I,actions:L}})))()}function B({withComparison:e}){return(0,H.jsx)(E,{attributes:{reportParams:_(e)}})}function V(e){return(0,H.jsx)(E,{attributes:{reportParams:_(!1,e)}})}function He(e){return(0,H.jsx)(E,{...e})}function Ue({withComparison:e,...t}){return(0,H.jsx)(ne,{...t,widgetType:W,renderModule:U,renderComponent:He,attributes:{reportParams:_(e)}})}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ae(),f(),te(),re(),ee(),s(),k(),z(),H=a(),c(),U=`storybook/authors`,W=m(R),G={title:`Packages/Premium Analytics/Widgets/Authors`,component:E,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`}},parameters:{docs:{description:{component:`The "Authors" widget. Displays top authors by views from the Jetpack Stats top-authors endpoint. Rows show author avatars and drill down into linked post rows; comparison mode carries period-over-period deltas into both author and post views.`}}}},K={render:B,args:{withComparison:!1},decorators:[p,g]},q={render:B,args:{withComparison:!0},decorators:[p,g]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[p,g],beforeEach:()=>(l(`stats/top-authors`,`loading`),()=>l(`stats/top-authors`,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[p,g],beforeEach:()=>(l(`stats/top-authors`,`error`),()=>l(`stats/top-authors`,null))},X={render:()=>V(`last-365-days`),tags:[`!autodocs`],decorators:[p,g],beforeEach:()=>(l(`stats/top-authors`,`empty`),()=>l(`stats/top-authors`,null))},Z={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(Ue,{...e}),args:{...d,withComparison:!0},argTypes:{...h,withComparison:{control:`boolean`}}},Q=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderAuthors,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderAuthors,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderAuthorsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/top-authors', 'loading');
    return () => setReportMockState('stats/top-authors', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderAuthorsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/top-authors', 'error');
    return () => setReportMockState('stats/top-authors', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderAuthorsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    setReportMockState('stats/top-authors', 'empty');
    return () => setReportMockState('stats/top-authors', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Y as Error,J as Loading,Z as WidgetDashboardWithWidget,q as WithComparison,Q as __namedExportsOrder,G as default};