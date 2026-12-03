import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Xt as s,t as c,tr as l,un as u}from"./src-B7Fail6V.js";import{Z as ee,t as d}from"./src-CR0BIMwJ.js";import"./constants-D9A2Jqz-.js";import{A as te,Jt as f,M as p,P as m,R as h,g,j as _,m as ne,o as re,q as v}from"./charts-provider-DZR4Jea7.js";import{a as y}from"./src-Dv7Wq745.js";import{t as b}from"./widget-state-CEA9pfob.js";import{r as x,t as ie}from"./leaderboard-skeleton-CkPaqqVm.js";import{s as ae}from"./locations-geo-chart-5_bppu1s.js";import{n as oe,r as se}from"./register-report-mocks-DNjGCshv.js";import{n as ce,r as S}from"./with-story-router-BZwuqiNk.js";import{c as le,d as ue,i as C,l as de,o as fe,r as pe,s as me,u as he}from"./with-widget-canvas-D9qcLFGf.js";import{n as ge,t as _e}from"./register-stats-mocks-DHYX95th.js";import{n as ve,t as w}from"./force-stats-mock-state-BGOmNBdi.js";var T,E,D,ye=e((()=>{T=`_root_cb7tq_1`,E=`_content_cb7tq_10`,D={root:T,content:E}}));function be(e,t,n){return e.children?.length?n?{kind:`drillDown`,onClick:()=>n(e),ariaLabel:r(i(`View %s archive pages`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}:{kind:`postLink`,id:e.postId,href:e.href,postType:e.type,search:t}}function xe(e,t,n){return e.map((e,r)=>{let a={label:e.label,media:{kind:`none`}},o=be(e,t,n);return{id:`${r}-${e.href??e.label}`,...ae(o.kind===`postLink`&&e.publishedInPeriod?{...a,action:o,indicator:i(`Published in this period`,`jetpack-premium-analytics-pkg`)}:{...a,action:o}),currentValue:e.value,previousValue:e.previousValue}})}function Se(e,{from:t,to:n}){let r=typeof e==`string`?f(e):void 0,i=f(t),a=f(n);return!!r&&!!i&&!!a&&r>=i&&r<=a}function Ce(e,t){return e.map(e=>{let n=Number(e.id),r=y(e.link);return{label:String(e.label??``)||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.views,...e.previousViews===void 0?{}:{previousValue:e.previousViews},...r?{href:r}:{},...Number.isFinite(n)&&n>0?{postId:n}:{},type:String(e.type??``),...Se(e.date,t)?{publishedInPeriod:!0}:{}}})}function we(){let{reportParams:e}=v(),{primary:t,comparisonRows:n,hasComparison:r,isLoading:a,isFetching:o,isError:s,refetch:c}=u((0,A.useMemo)(()=>({...e,max:10}),[e]),{maxRows:10}),l=(0,A.useMemo)(()=>Ce(n?.rows??[],e),[n,e]),ee=g({origin:{report:`posts`,section:`posts-pages`}}),d=r;return ne({report:`posts`,section:`posts-pages`,csv:{exporter:m,status:{isLoading:a,isError:t.isError},rowCount:l.length}}),(0,j.jsx)(`div`,{className:D.content,children:(0,j.jsx)(b,{isLoading:a,isFetching:o,isError:l.length===0&&s,isEmpty:l.length===0,error:{description:i(`We couldn't load posts and pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:c}]},renderLoading:(0,j.jsx)(ie,{rows:10}),children:(0,j.jsx)(N,{rows:l,withComparison:d,detailSearch:ee,rowsLabel:i(`Pages`,`jetpack-premium-analytics-pkg`)})})})}function O(e,t=!0){return e.map(e=>{let n=String(e.label??``),r=e.children?.length?O(e.children,!1):void 0,a=y(e.link),o=n;return t?o=p(n):r&&(o=_(n)),{label:o||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.value,type:`archive`,...e.previousValue===void 0?{}:{previousValue:e.previousValue},...a?{href:a}:{},...r?{children:r}:{}}})}function Te(){let{reportParams:e}=v(),{drillDownItem:t,drillDown:n,resetDrillDown:r}=re(),{primary:a,comparisonRows:o,hasComparison:c,isLoading:l,isFetching:u,isError:d,refetch:f}=s(e,{maxRows:10}),p=(0,A.useMemo)(()=>O((o?.rows??[]).filter(e=>String(e.label)!==`home`)),[o]),m=c,{activeRows:h,backLabel:g,isPathResolved:_}=(0,A.useMemo)(()=>{let e=p,n=null,r=null,a=!0;for(let o of t??[]){let t=e.find(e=>e.label===o);if(!t?.children?.length){a=!1;break}n=r??i(`All archives`,`jetpack-premium-analytics-pkg`),e=t.children,r=o}return{activeRows:e,backLabel:n,isPathResolved:a}},[p,t]);(0,A.useEffect)(()=>{t&&!_&&!l&&!u&&r()},[t,_,l,u,r]);let y=(0,A.useCallback)(e=>{n([...t??[],e.label])},[n,t]),x=(0,A.useCallback)(()=>{let e=t??[];if(e.length<=1){r();return}n(e.slice(0,-1))},[n,t,r]),ae=h===p?null:(0,j.jsx)(ee,{label:g??i(`All archives`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`Back to the previous archive list`,`jetpack-premium-analytics-pkg`),onClick:x});return ne({report:`posts`,section:`archives`,csv:{exporter:te,status:{isLoading:l,isError:a.isError},rowCount:p.length}}),(0,j.jsxs)(`div`,{className:D.content,children:[ae,(0,j.jsx)(b,{isLoading:l,isFetching:u,isError:p.length===0&&d,isEmpty:h.length===0,error:{description:i(`We couldn't load archives. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:f}]},renderLoading:(0,j.jsx)(ie,{rows:10}),children:(0,j.jsx)(N,{rows:h,withComparison:m,onDrillDown:y,rowsLabel:i(`Archives`,`jetpack-premium-analytics-pkg`)})})]})}function k({attributes:e={}}){let t=e.contentView??`posts`;return(0,j.jsx)(h,{attributes:e,children:(0,j.jsx)(`div`,{className:D.root,children:t===`archives`?(0,j.jsx)(Te,{}):(0,j.jsx)(we,{})})})}var A,j,M,N,Ee=e((()=>{c(),d(),a(),A=t(n(),1),ye(),j=o(),M={type:`number`,options:{useMultipliers:!0,decimals:0}},N=({rows:e=[],withComparison:t=!1,onDrillDown:n,detailSearch:r={},rowsLabel:i})=>(0,j.jsx)(x,{data:xe(e,r,n),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:M,columns:{label:i,metric:`views`}})})),P,De=e((()=>{P={example:{attributes:{contentView:`posts`}}}})),F,I,L,R,z,B,V,H,Oe,ke=e((()=>{F=`jpa/stats-top-posts`,I=`jpa/page`,L=`Top pages`,R=`Your most viewed posts, pages, and archives.`,z={content:`Your most popular posts and pages, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},B=`stats`,V=`framed`,H=[{id:`contentView`,type:`jpa/toggle-group`,label:`View`,relevance:`high`,elements:[{value:`posts`,label:`Posts & pages`},{value:`archives`,label:`Archives`}]}],Oe={name:F,icon:I,title:L,description:R,help:z,category:B,presentation:V,attributes:H}}));function U({withComparison:e,contentView:t}){return(0,G.jsx)(k,{attributes:{contentView:t,reportParams:l(e)}})}function Ae({withComparison:e,contentView:t,...n}){return(0,G.jsx)(de,{...n,widgetType:Me,renderModule:je,renderComponent:k,attributes:{contentView:t,reportParams:l(e)}})}function W(e){return(0,G.jsx)(k,{attributes:{contentView:`posts`,reportParams:l(!1,e)}})}var G,je,Me,Ne,K,q,J,Y,X,Z,Q,$;e((()=>{c(),oe(),_e(),he(),ve(),ce(),me(),pe(),Ee(),De(),ke(),G=o(),se(),ge(),je=`storybook/top-posts`,Me=fe(Oe,P),Ne={title:`Packages/Premium Analytics/Widgets/TopPosts`,component:k,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},contentView:{control:`inline-radio`,options:[`posts`,`archives`],description:`Which report the widget shows: posts & pages, or aggregate archive-page views. Rendered as an inline control in the widget frame header by the host.`}},parameters:{docs:{description:{component:'The "Most viewed" widget. Shows the most-viewed posts and pages as a ranked leaderboard, using the global dashboard date range; each row links to the published content, and the homepage-as-latest-posts views from the archives report are folded into the list. The `contentView` attribute switches to aggregate archive-page views (taxonomy, post-type, search, and date archives).'}}}},K={render:U,args:{withComparison:!1,contentView:`posts`},decorators:[C,S]},q={render:U,args:{withComparison:!0,contentView:`posts`},decorators:[C,S]},J={render:U,args:{withComparison:!0,contentView:`archives`},decorators:[C,S],parameters:{docs:{description:{story:`The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.`}}}},Y={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(Ae,{...e}),args:{...le,withComparison:!0,contentView:`posts`},argTypes:{...ue,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},X={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(w(`stats/top-posts`,`loading`),()=>w(`stats/top-posts`,null))},Z={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(w(`stats/top-posts`,`error`),()=>w(`stats/top-posts`,null))},Q={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(w(`stats/top-posts`,`empty`),()=>w(`stats/top-posts`,null))},$=[`Default`,`WithComparison`,`Archives`,`WidgetDashboardWithWidget`,`Loading`,`Error`,`Empty`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTopPostsWidget,
  args: {
    withComparison: false,
    contentView: 'posts'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTopPostsWidget,
  args: {
    withComparison: true,
    contentView: 'posts'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTopPostsWidget,
  args: {
    withComparison: true,
    contentView: 'archives'
  },
  decorators: [withWidgetCanvas, withStoryRouter],
  parameters: {
    docs: {
      description: {
        story: 'The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.'
      }
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <TopPostsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true,
    contentView: 'posts'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params and deltas.'
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPostsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'loading');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPostsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'error');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPostsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'empty');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...Q.parameters?.docs?.description}}}}))();export{J as Archives,K as Default,Q as Empty,Z as Error,X as Loading,Y as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,Ne as default};