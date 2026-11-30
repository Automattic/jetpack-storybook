import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{j as a,t as o}from"./build-module-Dxhc9xxH.js";import{Yt as ee,t as s,zn as c}from"./src-DDEHhgu4.js";import{R as l,W as te,m as ne,o as re,x as ie,y as u}from"./charts-provider-DTfjzoln.js";import{a as ae}from"./src-CwtIo5Py.js";import{t as oe}from"./widget-state-DKu6QOuq.js";import{H as se,U as d,Y as ce,i as f,n as p,r as m}from"./with-story-router-BTE6GDrY.js";import"./constants-Doh2bf4f.js";import{r as h,t as le}from"./leaderboard-skeleton-f1yVmW8G.js";import{n as g,r as _}from"./register-report-mocks-DxaP8zj9.js";import{l as v,s as y}from"./locations-geo-chart-DhVbBJVL.js";import{a as b,c as x,i as S,l as C,o as w,r as T,s as ue,u as de}from"./with-widget-canvas--0o-s2XH.js";import{n as fe,t as pe}from"./use-no-views-empty-state-ULZcC0UO.js";import{n as me,t as he}from"./register-stats-mocks-CbEhjLWk.js";import{n as ge,t as E}from"./force-stats-mock-state-CmvWKrZb.js";var _e,ve,D,O,ye=e((()=>{_e=`_placeholder_1oate_1`,ve=`_root_1oate_9`,D=`_content_1oate_18`,O={placeholder:_e,root:ve,content:D}}));function k(e){return{label:e.label,value:e.views,previousValue:e.previousValue,href:ae(e.link)??void 0,icon:e.icon,spamDomain:u(e),children:e.children?.map(k),...e.childrenHaveComparison?{childrenHaveComparison:!0}:{}}}function be(e,r,i){return e.map((e,a)=>{let o=!!e.children?.length;return{id:`${a}-${e.href??e.label}`,...y({label:e.label,media:{kind:`favicon`,url:e.icon??void 0},action:v({href:e.href,hrefAs:`viewLink`,hasChildren:o,drillDown:r?{onClick:()=>r(e),ariaLabel:t(n(`View referrers for %s`,`jetpack-premium-analytics-pkg`),e.label)}:void 0}),trailingAction:e.spamDomain&&i?(0,j.jsx)(d,{domain:e.spamDomain,onConfirm:i}):void 0}),currentValue:e.value,previousValue:e.previousValue}})}function xe({rows:e=[],withComparison:t=!1,onDrillDown:r,onMarkAsSpam:i}){return(0,j.jsx)(h,{data:be(e,r,i),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:M,columns:{label:n(`Referrers`,`jetpack-premium-analytics-pkg`),metric:`views`}})}function Se(){let{reportParams:e}=te(),{primary:r,comparisonRows:i,hasComparison:o,isLoading:s,isFetching:c,isError:l,refetch:u}=ee({...e,max:10},{maxRows:10}),{markAsSpam:ae,spammedDomains:d}=se(),f=(0,a.useMemo)(()=>(i?.rows??[]).map(k).filter(e=>!e.spamDomain||!d.has(e.spamDomain)),[i,d]),{drillDownItem:p,drillDown:m,resetDrillDown:h}=re(),g=(0,a.useMemo)(()=>{let e=[],t=f;for(let n of p??[]){let r=t.find(e=>e.label===n);if(!r?.children?.length)break;e.push(r),t=r.children}return e},[f,p]);(0,a.useEffect)(()=>{!p?.length||s||c||l||g.length===p.length||(g.length?m(g.map(e=>e.label)):h())},[p,g,s,c,l,m,h]);let _=g.length?g[g.length-1]:null,v=_?_.children??[]:f,y=_?!!_.childrenHaveComparison:o,b=fe({isLoading:s,isError:l,isEmpty:f.length===0},n(`You don’t have referrers recorded yet.`,`jetpack-premium-analytics-pkg`)),x=(0,a.useCallback)(e=>{m([...p??[],e.label])},[p,m]),S=(0,a.useCallback)(()=>{let e=g.slice(0,-1).map(e=>e.label);e.length?m(e):h()},[g,m,h]),C=g.length>1?g[g.length-2].label:null,w=C??n(`All referrers`,`jetpack-premium-analytics-pkg`),T=C?t(n(`Back to %s`,`jetpack-premium-analytics-pkg`),C):n(`View all referrers`,`jetpack-premium-analytics-pkg`);return ne({csv:{exporter:ie,status:{isLoading:s,isError:r.isError},rowCount:f.length}}),(0,j.jsxs)(`div`,{className:O.content,children:[g.length>0&&(0,j.jsx)(ce,{label:w,ariaLabel:T,onClick:S}),(0,j.jsx)(oe,{isLoading:b.isLoading,isFetching:c,isError:f.length===0&&l,isEmpty:f.length===0,error:{description:n(`We couldn't load referrers. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:u}]},empty:b.empty,renderLoading:(0,j.jsx)(le,{rows:10}),children:(0,j.jsx)(xe,{rows:v,withComparison:y,onDrillDown:x,onMarkAsSpam:ae})})]})}function A({attributes:e={}}){return(0,j.jsx)(l,{attributes:e,children:(0,j.jsx)(`div`,{className:O.root,children:(0,j.jsx)(Se,{})})})}var j,M,Ce=e((()=>{s(),f(),o(),r(),pe(),ye(),j=i(),M={type:`number`,options:{useMultipliers:!0,decimals:0}}})),N,P,F,I,L,R,z,B,V,we=e((()=>{N=`jpa/referrers`,P=`jpa/globe`,F=`Top referrers`,I=`Websites and search engines referring visitors to your site.`,L={content:`The sources that sent the most visitors to your site, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},R=`traffic`,z=`framed`,B=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Freferrers`}],V={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z,actions:B}}));function H({withComparison:e}){return(0,W.jsx)(A,{attributes:{reportParams:c(e)}})}function U(e){return(0,W.jsx)(A,{attributes:{reportParams:c(!1,e)}})}function Te({withComparison:e,...t}){return(0,W.jsx)(x,{...t,widgetType:K,renderModule:G,renderComponent:A,attributes:{reportParams:c(e)}})}var W,G,K,q,J,Y,X,Z,Q,$,Ee;e((()=>{s(),g(),he(),ge(),C(),p(),w(),T(),Ce(),we(),W=i(),_(),me(),G=`storybook/referrers`,K=b(V),q={title:`Packages/Premium Analytics/Widgets/Referrers`,component:A,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Referrers" widget. Shows the websites and search engines referring visitors to the site as a ranked leaderboard, using the global dashboard date range. Referrer groups drill down into their sources and domains; URL-backed leaf rows (no children) list the domain with a "View in new tab" action beside it, and rows named after a domain also offer "Mark as spam"; rows that drill down remain buttons.`}}}},J={render:H,args:{withComparison:!1},decorators:[S,m]},Y={render:H,args:{withComparison:!0},decorators:[S,m]},X={render:()=>U(`last-90-days`),tags:[`!autodocs`],decorators:[S,m],beforeEach:()=>(E(`stats/referrers`,`loading`),()=>E(`stats/referrers`,null))},Z={render:()=>U(`last-7-days`),tags:[`!autodocs`],decorators:[S,m],beforeEach:()=>(E(`stats/referrers`,`error`),()=>E(`stats/referrers`,null))},Q={render:()=>U(`last-365-days`),tags:[`!autodocs`],decorators:[S,m],beforeEach:()=>(E(`stats/referrers`,`empty`),()=>E(`stats/referrers`,null))},$={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(Te,{...e}),args:{...ue,withComparison:!0},argTypes:{...de,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Ee=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}}))();export{J as Default,Q as Empty,Z as Error,X as Loading,$ as WidgetDashboardWithWidget,Y as WithComparison,Ee as __namedExportsOrder,q as default};