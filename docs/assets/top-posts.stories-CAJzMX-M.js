import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Yt as ee,er as s,ln as c,t as l}from"./src-B4gWgLS3.js";import{q as te,t as u}from"./src-DFtpSTCV.js";import"./constants-B9z0yYlV.js";import{A as ne,Jt as d,M as f,P as p,R as m,g as h,j as g,m as re,o as ie,q as _}from"./charts-provider-IWSGhe4A.js";import{a as v}from"./src-BrLON_w-.js";import{t as y}from"./widget-state-CEA9pfob.js";import{r as b,t as x}from"./leaderboard-skeleton-UDxTFJub.js";import{s as ae}from"./locations-geo-chart-DXM05Lz5.js";import{n as oe,r as se}from"./register-report-mocks-BzZxXJdo.js";import{n as ce,r as S}from"./with-story-router-Bn6PUeft.js";import{c as le,d as ue,i as C,l as de,o as fe,r as pe,s as me,u as he}from"./with-widget-canvas-DjIyrMM_.js";import{n as ge,t as _e}from"./register-stats-mocks-DHYX95th.js";import{n as ve,t as w}from"./force-stats-mock-state-BNPH2wuQ.js";var T,E,D,ye=e((()=>{T=`_root_cb7tq_1`,E=`_content_cb7tq_10`,D={root:T,content:E}}));function be(e,t,n){return e.children?.length?n?{kind:`drillDown`,onClick:()=>n(e),ariaLabel:r(i(`View %s archive pages`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}:{kind:`postLink`,id:e.postId,href:e.href,postType:e.type,search:t}}function xe(e,t,n){return e.map((e,r)=>{let a={label:e.label,media:{kind:`none`}},o=be(e,t,n);return{id:`${r}-${e.href??e.label}`,...ae(o.kind===`postLink`&&e.publishedInPeriod?{...a,action:o,indicator:i(`Published in this period`,`jetpack-premium-analytics-pkg`)}:{...a,action:o}),currentValue:e.value,previousValue:e.previousValue}})}function Se(e,{from:t,to:n}){let r=typeof e==`string`?d(e):void 0,i=d(t),a=d(n);return!!r&&!!i&&!!a&&r>=i&&r<=a}function Ce(e,t){return e.map(e=>{let n=Number(e.id),r=v(e.link);return{label:String(e.label??``)||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.views,...e.previousViews===void 0?{}:{previousValue:e.previousViews},...r?{href:r}:{},...Number.isFinite(n)&&n>0?{postId:n}:{},type:String(e.type??``),...Se(e.date,t)?{publishedInPeriod:!0}:{}}})}function we(){let{reportParams:e}=_(),{primary:t,comparisonRows:n,hasComparison:r,isLoading:a,isFetching:o,isError:ee,refetch:s}=c((0,A.useMemo)(()=>({...e,max:10}),[e]),{maxRows:10}),l=(0,A.useMemo)(()=>Ce(n?.rows??[],e),[n,e]),te=h({origin:{report:`posts`,section:`posts-pages`}}),u=r;return re({report:`posts`,section:`posts-pages`,csv:{exporter:p,status:{isLoading:a,isError:t.isError},rowCount:l.length}}),(0,j.jsx)(`div`,{className:D.content,children:(0,j.jsx)(y,{isLoading:a,isFetching:o,isError:l.length===0&&ee,isEmpty:l.length===0,error:{description:i(`We couldn't load posts and pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:s}]},renderLoading:(0,j.jsx)(x,{rows:10}),children:(0,j.jsx)(N,{rows:l,withComparison:u,detailSearch:te,rowsLabel:i(`Pages`,`jetpack-premium-analytics-pkg`)})})})}function O(e,t=!0){return e.map(e=>{let n=String(e.label??``),r=e.children?.length?O(e.children,!1):void 0,a=v(e.link),o=n;return t?o=f(n):r&&(o=g(n)),{label:o||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.value,type:`archive`,...e.previousValue===void 0?{}:{previousValue:e.previousValue},...a?{href:a}:{},...r?{children:r}:{}}})}function Te(){let{reportParams:e}=_(),{drillDownItem:t,drillDown:n,resetDrillDown:r}=ie(),{primary:a,comparisonRows:o,hasComparison:s,isLoading:c,isFetching:l,isError:u,refetch:d}=ee(e,{maxRows:10}),f=(0,A.useMemo)(()=>O((o?.rows??[]).filter(e=>String(e.label)!==`home`)),[o]),p=s,{activeRows:m,backLabel:h,isPathResolved:g}=(0,A.useMemo)(()=>{let e=f,n=null,r=null,a=!0;for(let o of t??[]){let t=e.find(e=>e.label===o);if(!t?.children?.length){a=!1;break}n=r??i(`All archives`,`jetpack-premium-analytics-pkg`),e=t.children,r=o}return{activeRows:e,backLabel:n,isPathResolved:a}},[f,t]);(0,A.useEffect)(()=>{t&&!g&&!c&&!l&&r()},[t,g,c,l,r]);let v=(0,A.useCallback)(e=>{n([...t??[],e.label])},[n,t]),b=(0,A.useCallback)(()=>{let e=t??[];if(e.length<=1){r();return}n(e.slice(0,-1))},[n,t,r]),ae=m===f?null:(0,j.jsx)(te,{label:h??i(`All archives`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`Back to the previous archive list`,`jetpack-premium-analytics-pkg`),onClick:b});return re({report:`posts`,section:`archives`,csv:{exporter:ne,status:{isLoading:c,isError:a.isError},rowCount:f.length}}),(0,j.jsxs)(`div`,{className:D.content,children:[ae,(0,j.jsx)(y,{isLoading:c,isFetching:l,isError:f.length===0&&u,isEmpty:m.length===0,error:{description:i(`We couldn't load archives. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:d}]},renderLoading:(0,j.jsx)(x,{rows:10}),children:(0,j.jsx)(N,{rows:m,withComparison:p,onDrillDown:v,rowsLabel:i(`Archives`,`jetpack-premium-analytics-pkg`)})})]})}function k({attributes:e={}}){let t=e.contentView??`posts`;return(0,j.jsx)(m,{attributes:e,children:(0,j.jsx)(`div`,{className:D.root,children:t===`archives`?(0,j.jsx)(Te,{}):(0,j.jsx)(we,{})})})}var A,j,M,N,Ee=e((()=>{l(),u(),a(),A=t(n(),1),ye(),j=o(),M={type:`number`,options:{useMultipliers:!0,decimals:0}},N=({rows:e=[],withComparison:t=!1,onDrillDown:n,detailSearch:r={},rowsLabel:i})=>(0,j.jsx)(b,{data:xe(e,r,n),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:M,columns:{label:i,metric:`views`}})})),P,De=e((()=>{P={example:{attributes:{contentView:`posts`}}}})),F,I,L,R,z,B,V,H,Oe,ke=e((()=>{F=`jpa/stats-top-posts`,I=`jpa/page`,L=`Top pages`,R=`Your most viewed posts, pages, and archives.`,z={content:`Your most popular posts and pages, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},B=`stats`,V=`framed`,H=[{id:`contentView`,type:`jpa/toggle-group`,label:`View`,relevance:`high`,elements:[{value:`posts`,label:`Posts & pages`},{value:`archives`,label:`Archives`}]}],Oe={name:F,icon:I,title:L,description:R,help:z,category:B,presentation:V,attributes:H}}));function U({withComparison:e,contentView:t}){return(0,G.jsx)(k,{attributes:{contentView:t,reportParams:s(e)}})}function Ae({withComparison:e,contentView:t,...n}){return(0,G.jsx)(de,{...n,widgetType:Me,renderModule:je,renderComponent:k,attributes:{contentView:t,reportParams:s(e)}})}function W(e){return(0,G.jsx)(k,{attributes:{contentView:`posts`,reportParams:s(!1,e)}})}var G,je,Me,Ne,K,q,J,Y,X,Z,Q,$;e((()=>{l(),oe(),_e(),he(),ve(),ce(),me(),pe(),Ee(),De(),ke(),G=o(),se(),ge(),je=`storybook/top-posts`,Me=fe(Oe,P),Ne={title:`Packages/Premium Analytics/Widgets/TopPosts`,component:k,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},contentView:{control:`inline-radio`,options:[`posts`,`archives`],description:`Which report the widget shows: posts & pages, or aggregate archive-page views. Rendered as an inline control in the widget frame header by the host.`}},parameters:{docs:{description:{component:'The "Most viewed" widget. Shows the most-viewed posts and pages as a ranked leaderboard, using the global dashboard date range; each row links to the published content, and the homepage-as-latest-posts views from the archives report are folded into the list. The `contentView` attribute switches to aggregate archive-page views (taxonomy, post-type, search, and date archives).'}}}},K={render:U,args:{withComparison:!1,contentView:`posts`},decorators:[C,S]},q={render:U,args:{withComparison:!0,contentView:`posts`},decorators:[C,S]},J={render:U,args:{withComparison:!0,contentView:`archives`},decorators:[C,S],parameters:{docs:{description:{story:`The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.`}}}},Y={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(Ae,{...e}),args:{...le,withComparison:!0,contentView:`posts`},argTypes:{...ue,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},X={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(w(`stats/top-posts`,`loading`),()=>w(`stats/top-posts`,null))},Z={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(w(`stats/top-posts`,`error`),()=>w(`stats/top-posts`,null))},Q={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[C,S],beforeEach:()=>(w(`stats/top-posts`,`empty`),()=>w(`stats/top-posts`,null))},$=[`Default`,`WithComparison`,`Archives`,`WidgetDashboardWithWidget`,`Loading`,`Error`,`Empty`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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