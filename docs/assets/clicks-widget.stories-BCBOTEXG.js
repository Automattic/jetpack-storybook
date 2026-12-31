import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{d as t,n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{d as ee,n as s,r as c,u as l}from"./register-report-mocks-n8QjDvuQ.js";import{J as u,Y as d,c as te,d as f,i as p,o as m,p as h,r as g,s as _,u as v}from"./with-widget-canvas-CGTYtz0V.js";import{n as y,r as b}from"./with-story-router-DrAgq60O.js";import{lt as ne,st as x}from"./report-params-CK38_Zv7.js";import{d as re,n as ie,t as ae,u as oe}from"./use-report-actions-D0LZ2EPC.js";import{n as se,r as ce,t as le}from"./use-stats-report-DaWo7KvX.js";import{B as ue,V as de}from"./fetch-stats-report-rows-B7qg9b3H.js";import{n as fe}from"./safe-http-url-BRucu7rO.js";import{n as pe,t as me}from"./describe-error-ZQKJoaQ-.js";import{n as he,t as ge}from"./widget-state-D6px43Jg.js";import{n as _e,r as ve}from"./context-CCSOLDMa.js";import{i as ye,n as be,r as xe,t as Se}from"./widget-back-link-CyRb4Tw_.js";import{n as Ce,t as we}from"./leaderboard-chart-D0D2Srvt.js";import{n as Te,t as Ee}from"./leaderboard-skeleton-DFVAeo8d.js";import{i as De,n as Oe,r as ke}from"./leaderboard-row-5aa46wvG.js";import{n as Ae,t as je}from"./register-stats-mocks-THtiHKyb.js";import{n as Me,t as S}from"./force-stats-mock-state-DV2tedLm.js";import{n as Ne,t as Pe}from"./use-no-views-empty-state-CM5uomTK.js";var C;function w(){return(w=e((()=>{u(),ue(),se(),C=le({queryFactory:de,reportSlug:`clicks`,mergeComparisonRows:d,getOptions:ce})})))()}var T,E,D,O;function k(){return(k=e((()=>{T=`_placeholder_1oate_1`,E=`_root_1oate_9`,D=`_content_1oate_18`,O={placeholder:T,root:E,content:D}})))()}function Fe(e){return typeof e.label==`string`&&e.label?e.label:e.link??``}function A(e){let t=fe(e.link);return{label:Fe(e),value:e.views,previousValue:e.previousValue,...t?{href:t}:{},icon:e.icon,children:e.children?.map(A),...e.childrenHaveComparison?{childrenHaveComparison:!0}:{}}}function Ie(e,r){return e.map((e,i)=>{let a=!!e.children?.length;return{id:`${i}-${e.href??e.label}`,...Oe({label:e.label,media:{kind:`favicon`,url:e.icon??void 0},action:De({href:e.href,hasChildren:a,drillDown:r?{onClick:()=>r(e),ariaLabel:t(n(`View clicked links for %s`,`jetpack-premium-analytics-pkg`),e.label)}:void 0})}),currentValue:e.value,previousValue:e.previousValue}})}function Le({rows:e=[],withComparison:t=!1,onDrillDown:r}){return(0,M.jsx)(we,{data:Ie(e,r),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:N,columns:{label:n(`Links`,`jetpack-premium-analytics-pkg`),metric:`clicks`}})}function Re(){let{reportParams:e}=ve(),{drillDownItem:t,drillDown:r,resetDrillDown:i}=ye(),a={...e,max:10},{primary:ee,comparisonRows:s,hasComparison:c,isLoading:l,isFetching:u,isError:d,error:te,refetch:f}=C(a,{maxRows:10}),p=(0,o.useMemo)(()=>(s?.rows??[]).map(A),[s]),m=(0,o.useMemo)(()=>p.find(e=>e.label===t)??null,[p,t]),h=!!m?.children?.length,g=h?m.children??[]:p,_=h?!!m?.childrenHaveComparison:c;(0,o.useEffect)(()=>{!t||h||l||u||d||i()},[t,h,l,u,d,i]);let v=Ne({isLoading:l,isError:d,isEmpty:p.length===0},n(`You don’t have clicked links recorded yet.`,`jetpack-premium-analytics-pkg`)),y=(0,o.useCallback)(e=>{r(e.label)},[r]),b=h?(0,M.jsx)(Se,{label:n(`All clicks`,`jetpack-premium-analytics-pkg`),ariaLabel:n(`View all clicks`,`jetpack-premium-analytics-pkg`),onClick:i}):null;return ie({csv:{exporter:oe,status:{isLoading:l,isError:ee.isError},rowCount:p.length}}),(0,M.jsxs)(`div`,{className:O.content,children:[b,(0,M.jsx)(ge,{isLoading:v.isLoading,isFetching:u,isError:p.length===0&&d,isEmpty:g.length===0,error:me(te,{retryDescription:n(`We couldn't load clicks. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:f}),empty:v.empty,renderLoading:(0,M.jsx)(Ee,{rows:10}),children:(0,M.jsx)(Le,{rows:g,withComparison:_,onDrillDown:h?void 0:y})})]})}function j({attributes:e={}}){return(0,M.jsx)(l,{attributes:e,locksBeforeHistoryWindow:!0,children:(0,M.jsx)(`div`,{className:O.root,children:(0,M.jsx)(Re,{})})})}var M,N;function P(){return(P=e((()=>{w(),Ce(),Te(),be(),ee(),he(),ke(),pe(),xe(),_e(),re(),ae(),a(),r(),Pe(),k(),M=i(),N={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var F,I,L,R,z,B,V,H,U;function ze(){return(ze=e((()=>{F=`jpa/clicks`,I=`jpa/link`,L=`Top links clicked`,R=`Most clicked external links on your site.`,z={content:`The external links your visitors clicked most often, sorted by clicks.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},B=`traffic`,V=`framed`,H=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fclicks`}],U={name:F,icon:I,title:L,description:R,help:z,category:B,presentation:V,actions:H}})))()}function Be({withComparison:e}){return(0,G.jsx)(j,{attributes:{reportParams:x(e)}})}function W(e){return(0,G.jsx)(j,{attributes:{reportParams:x(!1,e)}})}function Ve({withComparison:e,...t}){return(0,G.jsx)(v,{...t,widgetType:He,renderModule:K,renderComponent:j,attributes:{reportParams:x(e)}})}var G,K,He,Ue,q,J,Y,X,Z,Q,We;function $(){return($=e((()=>{ne(),s(),je(),Me(),f(),y(),_(),g(),P(),ze(),G=i(),c(),Ae(),K=`storybook/clicks`,He=m(U),Ue={title:`Packages/Premium Analytics/Widgets/Clicks`,component:j,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Clicks" widget. Shows the most-clicked external domains as a ranked leaderboard, using the global dashboard date range. Top-level rows drill down into clicked destination URLs when available.`}}}},q={render:Be,args:{withComparison:!1},decorators:[p,b]},J={render:Be,args:{withComparison:!0},decorators:[p,b]},Y={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(S(`stats/clicks`,`loading`),()=>S(`stats/clicks`,null))},X={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(S(`stats/clicks`,`error`),()=>S(`stats/clicks`,null))},Z={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(S(`stats/clicks`,`empty`),()=>S(`stats/clicks`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(Ve,{...e}),args:{...te,withComparison:!0},argTypes:{...h,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},We=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{q as Default,Z as Empty,X as Error,Y as Loading,Q as WidgetDashboardWithWidget,J as WithComparison,We as __namedExportsOrder,Ue as default};