import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{d as t,n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{d as s,n as c,r as ee,u as l}from"./register-report-mocks-lQNpP5XF.js";import{J as u,Y as d,c as te,d as f,i as p,o as m,p as h,r as g,s as _,u as v}from"./with-widget-canvas-Cq4J_blx.js";import{n as y,r as b}from"./with-story-router-E2qnH5ca.js";import{Q as x,et as ne}from"./use-site-day-BzK_pneB.js";import{d as re,n as ie,t as ae,u as oe}from"./use-report-actions-B9yEz_lS.js";import{n as se,r as ce,t as le}from"./use-stats-report-jj49UODv.js";import{B as ue,V as de}from"./fetch-stats-report-rows-ZC34fc9e.js";import{n as fe}from"./safe-http-url-BRucu7rO.js";import{n as pe,t as me}from"./widget-state-BCW_zltT.js";import{n as he,r as ge}from"./context-CCSOLDMa.js";import{i as _e,n as ve,r as ye,t as be}from"./widget-back-link-C-PzE7E2.js";import{n as xe,t as Se}from"./leaderboard-chart-BvVrMuHz.js";import{n as Ce,t as we}from"./leaderboard-skeleton-D4sj7Liy.js";import{i as Te,n as Ee,r as De}from"./leaderboard-row-s2hZjmjA.js";import{n as Oe,t as ke}from"./register-stats-mocks-pcHXdXp4.js";import{n as Ae,t as S}from"./force-stats-mock-state-BnvoOz4w.js";import{n as je,t as Me}from"./use-no-views-empty-state-brGLzeLY.js";var C;function w(){return(w=e((()=>{u(),ue(),se(),C=le({queryFactory:de,reportSlug:`clicks`,mergeComparisonRows:d,getOptions:ce})})))()}var T,E,D,O;function k(){return(k=e((()=>{T=`_placeholder_1oate_1`,E=`_root_1oate_9`,D=`_content_1oate_18`,O={placeholder:T,root:E,content:D}})))()}function Ne(e){return typeof e.label==`string`&&e.label?e.label:e.link??``}function A(e){let t=fe(e.link);return{label:Ne(e),value:e.views,previousValue:e.previousValue,...t?{href:t}:{},icon:e.icon,children:e.children?.map(A),...e.childrenHaveComparison?{childrenHaveComparison:!0}:{}}}function Pe(e,r){return e.map((e,i)=>{let a=!!e.children?.length;return{id:`${i}-${e.href??e.label}`,...Ee({label:e.label,media:{kind:`favicon`,url:e.icon??void 0},action:Te({href:e.href,hasChildren:a,drillDown:r?{onClick:()=>r(e),ariaLabel:t(n(`View clicked links for %s`,`jetpack-premium-analytics-pkg`),e.label)}:void 0})}),currentValue:e.value,previousValue:e.previousValue}})}function Fe({rows:e=[],withComparison:t=!1,onDrillDown:r}){return(0,M.jsx)(Se,{data:Pe(e,r),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:N,columns:{label:n(`Links`,`jetpack-premium-analytics-pkg`),metric:`clicks`}})}function Ie(){let{reportParams:e}=ge(),{drillDownItem:t,drillDown:r,resetDrillDown:i}=_e(),a={...e,max:10},{primary:s,comparisonRows:c,hasComparison:ee,isLoading:l,isFetching:u,isError:d,refetch:te}=C(a,{maxRows:10}),f=(0,o.useMemo)(()=>(c?.rows??[]).map(A),[c]),p=(0,o.useMemo)(()=>f.find(e=>e.label===t)??null,[f,t]),m=!!p?.children?.length,h=m?p.children??[]:f,g=m?!!p?.childrenHaveComparison:ee;(0,o.useEffect)(()=>{!t||m||l||u||d||i()},[t,m,l,u,d,i]);let _=je({isLoading:l,isError:d,isEmpty:f.length===0},n(`You don’t have clicked links recorded yet.`,`jetpack-premium-analytics-pkg`)),v=(0,o.useCallback)(e=>{r(e.label)},[r]),y=m?(0,M.jsx)(be,{label:n(`All clicks`,`jetpack-premium-analytics-pkg`),ariaLabel:n(`View all clicks`,`jetpack-premium-analytics-pkg`),onClick:i}):null;return ie({csv:{exporter:oe,status:{isLoading:l,isError:s.isError},rowCount:f.length}}),(0,M.jsxs)(`div`,{className:O.content,children:[y,(0,M.jsx)(me,{isLoading:_.isLoading,isFetching:u,isError:f.length===0&&d,isEmpty:h.length===0,error:{description:n(`We couldn't load clicks. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:te}]},empty:_.empty,renderLoading:(0,M.jsx)(we,{rows:10}),children:(0,M.jsx)(Fe,{rows:h,withComparison:g,onDrillDown:m?void 0:v})})]})}function j({attributes:e={}}){return(0,M.jsx)(l,{attributes:e,children:(0,M.jsx)(`div`,{className:O.root,children:(0,M.jsx)(Ie,{})})})}var M,N;function P(){return(P=e((()=>{w(),xe(),Ce(),ve(),s(),pe(),De(),ye(),he(),re(),ae(),a(),r(),Me(),k(),M=i(),N={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var F,I,L,R,z,B,V,H,U;function Le(){return(Le=e((()=>{F=`jpa/clicks`,I=`jpa/link`,L=`Top links clicked`,R=`Most clicked external links on your site.`,z={content:`The external links your visitors clicked most often, sorted by clicks.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},B=`traffic`,V=`framed`,H=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fclicks`}],U={name:F,icon:I,title:L,description:R,help:z,category:B,presentation:V,actions:H}})))()}function Re({withComparison:e}){return(0,G.jsx)(j,{attributes:{reportParams:x(e)}})}function W(e){return(0,G.jsx)(j,{attributes:{reportParams:x(!1,e)}})}function ze({withComparison:e,...t}){return(0,G.jsx)(v,{...t,widgetType:Ve,renderModule:Be,renderComponent:j,attributes:{reportParams:x(e)}})}var G,Be,Ve,K,q,J,Y,X,Z,Q,He;function $(){return($=e((()=>{ne(),c(),ke(),Ae(),f(),y(),_(),g(),P(),Le(),G=i(),ee(),Oe(),Be=`storybook/clicks`,Ve=m(U),K={title:`Packages/Premium Analytics/Widgets/Clicks`,component:j,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Clicks" widget. Shows the most-clicked external domains as a ranked leaderboard, using the global dashboard date range. Top-level rows drill down into clicked destination URLs when available.`}}}},q={render:Re,args:{withComparison:!1},decorators:[p,b]},J={render:Re,args:{withComparison:!0},decorators:[p,b]},Y={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(S(`stats/clicks`,`loading`),()=>S(`stats/clicks`,null))},X={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(S(`stats/clicks`,`error`),()=>S(`stats/clicks`,null))},Z={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(S(`stats/clicks`,`empty`),()=>S(`stats/clicks`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(ze,{...e}),args:{...te,withComparison:!0},argTypes:{...h,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},He=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderClicksWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderClicksWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderClicksOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/clicks', 'loading');
    return () => forceStatsMockState('stats/clicks', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:"First load: the fetch is in flight, so the widget shows its loading state. The\nmock is forced to never resolve for the duration of this story.\n\nUses `forceStatsMockState`: the legacy stats mocks answer `stats/clicks`\nbefore `setReportMockState` can intercept it.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderClicksOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/clicks', 'error');
    return () => forceStatsMockState('stats/clicks', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderClicksOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/clicks', 'empty');
    return () => forceStatsMockState('stats/clicks', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <ClicksDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params.'
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{q as Default,Z as Empty,X as Error,Y as Loading,Q as WidgetDashboardWithWidget,J as WithComparison,He as __namedExportsOrder,K as default};