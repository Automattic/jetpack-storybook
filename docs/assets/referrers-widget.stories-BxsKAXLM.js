import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{j as a,t as o}from"./build-module-Dxhc9xxH.js";import{cn as ee,t as s,tr as c}from"./src-DX_rIljB.js";import{G as l,W as te,Z as ne,t as re}from"./src-DVmYh9I0.js";import"./constants-DxAPaM6-.js";import{R as u,m as ie,o as ae,q as oe,x as se,y as d}from"./charts-provider-FrVh7CDx.js";import{a as f}from"./src-DBbS8I2q.js";import{t as ce}from"./widget-state-DzXvdAfB.js";import{r as p,t as le}from"./leaderboard-skeleton-CD2ex9Wp.js";import{l as m,s as h}from"./locations-geo-chart-BeiMitA7.js";import{n as g,r as _}from"./register-report-mocks-BRabQnwg.js";import{n as v,r as y}from"./with-story-router-D_t9yoxx.js";import{c as b,d as x,i as S,l as C,o as ue,r as w,s as de,u as fe}from"./with-widget-canvas-Blf0XNQ2.js";import{n as pe,t as me}from"./use-no-views-empty-state--ReqEohM.js";import{n as he,t as ge}from"./register-stats-mocks-C8VpqrqL.js";import{n as _e,t as T}from"./force-stats-mock-state-L6eEyhDr.js";var E,D,O,k,ve=e((()=>{E=`_placeholder_1oate_1`,D=`_root_1oate_9`,O=`_content_1oate_18`,k={placeholder:E,root:D,content:O}}));function A(e){return{label:e.label,value:e.views,previousValue:e.previousValue,href:f(e.link)??void 0,icon:e.icon,spamDomain:d(e),children:e.children?.map(A),...e.childrenHaveComparison?{childrenHaveComparison:!0}:{}}}function ye(e,r,i){return e.map((e,a)=>{let o=!!e.children?.length;return{id:`${a}-${e.href??e.label}`,...h({label:e.label,media:{kind:`favicon`,url:e.icon??void 0},action:m({href:e.href,hrefAs:`viewLink`,hasChildren:o,drillDown:r?{onClick:()=>r(e),ariaLabel:t(n(`View referrers for %s`,`jetpack-premium-analytics-pkg`),e.label)}:void 0}),trailingAction:e.spamDomain&&i?(0,M.jsx)(l,{domain:e.spamDomain,onConfirm:i}):void 0}),currentValue:e.value,previousValue:e.previousValue}})}function be({rows:e=[],withComparison:t=!1,onDrillDown:r,onMarkAsSpam:i}){return(0,M.jsx)(p,{data:ye(e,r,i),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:N,columns:{label:n(`Referrers`,`jetpack-premium-analytics-pkg`),metric:`views`}})}function xe(){let{reportParams:e}=oe(),{primary:r,comparisonRows:i,hasComparison:o,isLoading:s,isFetching:c,isError:l,refetch:re}=ee({...e,max:10},{maxRows:10}),{markAsSpam:u,spammedDomains:d}=te(),f=(0,a.useMemo)(()=>(i?.rows??[]).map(A).filter(e=>!e.spamDomain||!d.has(e.spamDomain)),[i,d]),{drillDownItem:p,drillDown:m,resetDrillDown:h}=ae(),g=(0,a.useMemo)(()=>{let e=[],t=f;for(let n of p??[]){let r=t.find(e=>e.label===n);if(!r?.children?.length)break;e.push(r),t=r.children}return e},[f,p]);(0,a.useEffect)(()=>{!p?.length||s||c||l||g.length===p.length||(g.length?m(g.map(e=>e.label)):h())},[p,g,s,c,l,m,h]);let _=g.length?g[g.length-1]:null,v=_?_.children??[]:f,y=_?!!_.childrenHaveComparison:o,b=pe({isLoading:s,isError:l,isEmpty:f.length===0},n(`You don’t have referrers recorded yet.`,`jetpack-premium-analytics-pkg`)),x=(0,a.useCallback)(e=>{m([...p??[],e.label])},[p,m]),S=(0,a.useCallback)(()=>{let e=g.slice(0,-1).map(e=>e.label);e.length?m(e):h()},[g,m,h]),C=g.length>1?g[g.length-2].label:null,ue=C??n(`All referrers`,`jetpack-premium-analytics-pkg`),w=C?t(n(`Back to %s`,`jetpack-premium-analytics-pkg`),C):n(`View all referrers`,`jetpack-premium-analytics-pkg`);return ie({csv:{exporter:se,status:{isLoading:s,isError:r.isError},rowCount:f.length}}),(0,M.jsxs)(`div`,{className:k.content,children:[g.length>0&&(0,M.jsx)(ne,{label:ue,ariaLabel:w,onClick:S}),(0,M.jsx)(ce,{isLoading:b.isLoading,isFetching:c,isError:f.length===0&&l,isEmpty:f.length===0,error:{description:n(`We couldn't load referrers. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:re}]},empty:b.empty,renderLoading:(0,M.jsx)(le,{rows:10}),children:(0,M.jsx)(be,{rows:v,withComparison:y,onDrillDown:x,onMarkAsSpam:u})})]})}function j({attributes:e={}}){return(0,M.jsx)(u,{attributes:e,children:(0,M.jsx)(`div`,{className:k.root,children:(0,M.jsx)(xe,{})})})}var M,N,Se=e((()=>{s(),re(),o(),r(),me(),ve(),M=i(),N={type:`number`,options:{useMultipliers:!0,decimals:0}}})),P,F,I,L,R,z,B,V,H,Ce=e((()=>{P=`jpa/referrers`,F=`jpa/globe`,I=`Top referrers`,L=`Websites and search engines referring visitors to your site.`,R={content:`The sources that sent the most visitors to your site, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},z=`traffic`,B=`framed`,V=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Freferrers`}],H={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:B,actions:V}}));function U({withComparison:e}){return(0,G.jsx)(j,{attributes:{reportParams:c(e)}})}function W(e){return(0,G.jsx)(j,{attributes:{reportParams:c(!1,e)}})}function we({withComparison:e,...t}){return(0,G.jsx)(C,{...t,widgetType:q,renderModule:K,renderComponent:j,attributes:{reportParams:c(e)}})}var G,K,q,Te,J,Y,X,Z,Q,$,Ee;e((()=>{s(),g(),ge(),_e(),fe(),v(),de(),w(),Se(),Ce(),G=i(),_(),he(),K=`storybook/referrers`,q=ue(H),Te={title:`Packages/Premium Analytics/Widgets/Referrers`,component:j,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Referrers" widget. Shows the websites and search engines referring visitors to the site as a ranked leaderboard, using the global dashboard date range. Referrer groups drill down into their sources and domains; URL-backed leaf rows (no children) list the domain with a "View in new tab" action beside it, and rows named after a domain also offer "Mark as spam"; rows that drill down remain buttons.`}}}},J={render:U,args:{withComparison:!1},decorators:[S,y]},Y={render:U,args:{withComparison:!0},decorators:[S,y]},X={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(T(`stats/referrers`,`loading`),()=>T(`stats/referrers`,null))},Z={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(T(`stats/referrers`,`error`),()=>T(`stats/referrers`,null))},Q={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[S,y],beforeEach:()=>(T(`stats/referrers`,`empty`),()=>T(`stats/referrers`,null))},$={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(we,{...e}),args:{...b,withComparison:!0},argTypes:{...x,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Ee=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderReferrersWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderReferrersWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderReferrersOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/referrers', 'loading');
    return () => forceStatsMockState('stats/referrers', null);
  }
}`,...X.parameters?.docs?.source},description:{story:"First load: the fetch is in flight, so the widget shows its loading state. The\nmock is forced to never resolve for the duration of this story.\n\nUses `forceStatsMockState`: the legacy stats mocks answer `stats/referrers`\nbefore `setReportMockState` can intercept it.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderReferrersOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/referrers', 'error');
    return () => forceStatsMockState('stats/referrers', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderReferrersOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/referrers', 'empty');
    return () => forceStatsMockState('stats/referrers', null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <ReferrersDashboardStory {...args} />,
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
}`,...$.parameters?.docs?.source}}}}))();export{J as Default,Q as Empty,Z as Error,X as Loading,$ as WidgetDashboardWithWidget,Y as WithComparison,Ee as __namedExportsOrder,Te as default};