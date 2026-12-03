import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{b as t,n,t as r}from"./build-module-BXs6jvWf.js";import{t as i}from"./jsx-runtime-CFwixLRt.js";import{j as a,t as o}from"./build-module-Dxhc9xxH.js";import{er as s,sn as ee,t as c}from"./src-B4gWgLS3.js";import{B as te,V as l,q as ne,t as re}from"./src-DFtpSTCV.js";import"./constants-B9z0yYlV.js";import{R as ie,m as ae,o as oe,q as se,x as ce,y as u}from"./charts-provider-IWSGhe4A.js";import{a as d}from"./src-BrLON_w-.js";import{t as le}from"./widget-state-CEA9pfob.js";import{r as f,t as ue}from"./leaderboard-skeleton-UDxTFJub.js";import{l as p,s as m}from"./locations-geo-chart-DXM05Lz5.js";import{n as h,r as g}from"./register-report-mocks-BzZxXJdo.js";import{n as _,r as v}from"./with-story-router-Bn6PUeft.js";import{c as y,d as b,i as x,l as S,o as de,r as C,s as fe,u as pe}from"./with-widget-canvas-DjIyrMM_.js";import{n as me,t as he}from"./use-no-views-empty-state-4u15jmQf.js";import{n as ge,t as _e}from"./register-stats-mocks-DHYX95th.js";import{n as ve,t as w}from"./force-stats-mock-state-BNPH2wuQ.js";var T,E,D,O,ye=e((()=>{T=`_placeholder_1oate_1`,E=`_root_1oate_9`,D=`_content_1oate_18`,O={placeholder:T,root:E,content:D}}));function k(e){return{label:e.label,value:e.views,previousValue:e.previousValue,href:d(e.link)??void 0,icon:e.icon,spamDomain:u(e),children:e.children?.map(k),...e.childrenHaveComparison?{childrenHaveComparison:!0}:{}}}function be(e,r,i){return e.map((e,a)=>{let o=!!e.children?.length;return{id:`${a}-${e.href??e.label}`,...m({label:e.label,media:{kind:`favicon`,url:e.icon??void 0},action:p({href:e.href,hrefAs:`viewLink`,hasChildren:o,drillDown:r?{onClick:()=>r(e),ariaLabel:t(n(`View referrers for %s`,`jetpack-premium-analytics-pkg`),e.label)}:void 0}),trailingAction:e.spamDomain&&i?(0,j.jsx)(l,{domain:e.spamDomain,onConfirm:i}):void 0}),currentValue:e.value,previousValue:e.previousValue}})}function xe({rows:e=[],withComparison:t=!1,onDrillDown:r,onMarkAsSpam:i}){return(0,j.jsx)(f,{data:be(e,r,i),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:M,columns:{label:n(`Referrers`,`jetpack-premium-analytics-pkg`),metric:`views`}})}function Se(){let{reportParams:e}=se(),{primary:r,comparisonRows:i,hasComparison:o,isLoading:s,isFetching:c,isError:l,refetch:re}=ee({...e,max:10},{maxRows:10}),{markAsSpam:ie,spammedDomains:u}=te(),d=(0,a.useMemo)(()=>(i?.rows??[]).map(k).filter(e=>!e.spamDomain||!u.has(e.spamDomain)),[i,u]),{drillDownItem:f,drillDown:p,resetDrillDown:m}=oe(),h=(0,a.useMemo)(()=>{let e=[],t=d;for(let n of f??[]){let r=t.find(e=>e.label===n);if(!r?.children?.length)break;e.push(r),t=r.children}return e},[d,f]);(0,a.useEffect)(()=>{!f?.length||s||c||l||h.length===f.length||(h.length?p(h.map(e=>e.label)):m())},[f,h,s,c,l,p,m]);let g=h.length?h[h.length-1]:null,_=g?g.children??[]:d,v=g?!!g.childrenHaveComparison:o,y=me({isLoading:s,isError:l,isEmpty:d.length===0},n(`You don’t have referrers recorded yet.`,`jetpack-premium-analytics-pkg`)),b=(0,a.useCallback)(e=>{p([...f??[],e.label])},[f,p]),x=(0,a.useCallback)(()=>{let e=h.slice(0,-1).map(e=>e.label);e.length?p(e):m()},[h,p,m]),S=h.length>1?h[h.length-2].label:null,de=S??n(`All referrers`,`jetpack-premium-analytics-pkg`),C=S?t(n(`Back to %s`,`jetpack-premium-analytics-pkg`),S):n(`View all referrers`,`jetpack-premium-analytics-pkg`);return ae({csv:{exporter:ce,status:{isLoading:s,isError:r.isError},rowCount:d.length}}),(0,j.jsxs)(`div`,{className:O.content,children:[h.length>0&&(0,j.jsx)(ne,{label:de,ariaLabel:C,onClick:x}),(0,j.jsx)(le,{isLoading:y.isLoading,isFetching:c,isError:d.length===0&&l,isEmpty:d.length===0,error:{description:n(`We couldn't load referrers. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:re}]},empty:y.empty,renderLoading:(0,j.jsx)(ue,{rows:10}),children:(0,j.jsx)(xe,{rows:_,withComparison:v,onDrillDown:b,onMarkAsSpam:ie})})]})}function A({attributes:e={}}){return(0,j.jsx)(ie,{attributes:e,children:(0,j.jsx)(`div`,{className:O.root,children:(0,j.jsx)(Se,{})})})}var j,M,Ce=e((()=>{c(),re(),o(),r(),he(),ye(),j=i(),M={type:`number`,options:{useMultipliers:!0,decimals:0}}})),N,P,F,I,L,R,z,B,V,we=e((()=>{N=`jpa/referrers`,P=`jpa/globe`,F=`Top referrers`,I=`Websites and search engines referring visitors to your site.`,L={content:`The sources that sent the most visitors to your site, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},R=`traffic`,z=`framed`,B=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Freferrers`}],V={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z,actions:B}}));function H({withComparison:e}){return(0,W.jsx)(A,{attributes:{reportParams:s(e)}})}function U(e){return(0,W.jsx)(A,{attributes:{reportParams:s(!1,e)}})}function Te({withComparison:e,...t}){return(0,W.jsx)(S,{...t,widgetType:K,renderModule:G,renderComponent:A,attributes:{reportParams:s(e)}})}var W,G,K,q,J,Y,X,Z,Q,$,Ee;e((()=>{c(),h(),_e(),ve(),pe(),_(),fe(),C(),Ce(),we(),W=i(),g(),ge(),G=`storybook/referrers`,K=de(V),q={title:`Packages/Premium Analytics/Widgets/Referrers`,component:A,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}},parameters:{docs:{description:{component:`The "Referrers" widget. Shows the websites and search engines referring visitors to the site as a ranked leaderboard, using the global dashboard date range. Referrer groups drill down into their sources and domains; URL-backed leaf rows (no children) list the domain with a "View in new tab" action beside it, and rows named after a domain also offer "Mark as spam"; rows that drill down remain buttons.`}}}},J={render:H,args:{withComparison:!1},decorators:[x,v]},Y={render:H,args:{withComparison:!0},decorators:[x,v]},X={render:()=>U(`last-90-days`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(w(`stats/referrers`,`loading`),()=>w(`stats/referrers`,null))},Z={render:()=>U(`last-7-days`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(w(`stats/referrers`,`error`),()=>w(`stats/referrers`,null))},Q={render:()=>U(`last-365-days`),tags:[`!autodocs`],decorators:[x,v],beforeEach:()=>(w(`stats/referrers`,`empty`),()=>w(`stats/referrers`,null))},$={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(Te,{...e}),args:{...y,withComparison:!0},argTypes:{...b,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`}}},Ee=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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