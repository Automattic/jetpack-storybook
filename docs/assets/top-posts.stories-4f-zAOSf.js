import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Yt as ee,er as s,ln as c,t as l}from"./src-BpypvCut.js";import{B as u,I as te,K as ne,M as re,N as d,P as f,Wt as p,g as m,o as ie,v as h}from"./charts-provider-DIgchldu.js";import{a as g}from"./src-qCBMyaVo.js";import{t as _}from"./widget-state-DEgElCwn.js";import{X as ae,i as v,n as y,r as b}from"./with-story-router-DAKSYx7U.js";import"./constants-ygm3YjzB.js";import{r as oe,t as x}from"./leaderboard-skeleton-z5Oahl7q.js";import{n as se,r as ce}from"./register-report-mocks-QIWJoSRf.js";import{s as le}from"./locations-geo-chart-DtfKiSzx.js";import{c as ue,d as de,i as S,l as fe,o as pe,r as me,s as he,u as ge}from"./with-widget-canvas-Dphyo2k7.js";import{n as _e,t as ve}from"./register-stats-mocks-DHYX95th.js";import{n as ye,t as C}from"./force-stats-mock-state-B--aLOdy.js";var w,T,E,be=e((()=>{w=`_root_cb7tq_1`,T=`_content_cb7tq_10`,E={root:w,content:T}}));function xe(e,t,n){return e.children?.length?n?{kind:`drillDown`,onClick:()=>n(e),ariaLabel:r(i(`View %s archive pages`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}:{kind:`postLink`,id:e.postId,href:e.href,postType:e.type,search:t}}function Se(e,t,n){return e.map((e,r)=>{let a={label:e.label,media:{kind:`none`}},o=xe(e,t,n);return{id:`${r}-${e.href??e.label}`,...le(o.kind===`postLink`&&e.publishedInPeriod?{...a,action:o,indicator:i(`Published in this period`,`jetpack-premium-analytics-pkg`)}:{...a,action:o}),currentValue:e.value,previousValue:e.previousValue}})}function Ce(e,{from:t,to:n}){let r=typeof e==`string`?p(e):void 0,i=p(t),a=p(n);return!!r&&!!i&&!!a&&r>=i&&r<=a}function we(e,t){return e.map(e=>{let n=Number(e.id),r=g(e.link);return{label:String(e.label??``)||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.views,...e.previousViews===void 0?{}:{previousValue:e.previousViews},...r?{href:r}:{},...Number.isFinite(n)&&n>0?{postId:n}:{},type:String(e.type??``),...Ce(e.date,t)?{publishedInPeriod:!0}:{}}})}function Te(){let{reportParams:e}=ne(),{primary:t,comparisonRows:n,hasComparison:r,isLoading:a,isFetching:o,isError:ee,refetch:s}=c((0,k.useMemo)(()=>({...e,max:10}),[e]),{maxRows:10}),l=(0,k.useMemo)(()=>we(n?.rows??[],e),[n,e]),u=h({origin:{report:`posts`,section:`posts-pages`}}),re=r;return m({report:`posts`,section:`posts-pages`,csv:{exporter:te,status:{isLoading:a,isError:t.isError},rowCount:l.length}}),(0,A.jsx)(`div`,{className:E.content,children:(0,A.jsx)(_,{isLoading:a,isFetching:o,isError:l.length===0&&ee,isEmpty:l.length===0,error:{description:i(`We couldn't load posts and pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:s}]},renderLoading:(0,A.jsx)(x,{rows:10}),children:(0,A.jsx)(M,{rows:l,withComparison:re,detailSearch:u,rowsLabel:i(`Pages`,`jetpack-premium-analytics-pkg`)})})})}function D(e,t=!0){return e.map(e=>{let n=String(e.label??``),r=e.children?.length?D(e.children,!1):void 0,a=g(e.link),o=n;return t?o=f(n):r&&(o=d(n)),{label:o||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.value,type:`archive`,...e.previousValue===void 0?{}:{previousValue:e.previousValue},...a?{href:a}:{},...r?{children:r}:{}}})}function Ee(){let{reportParams:e}=ne(),{drillDownItem:t,drillDown:n,resetDrillDown:r}=ie(),{primary:a,comparisonRows:o,hasComparison:s,isLoading:c,isFetching:l,isError:u,refetch:te}=ee(e,{maxRows:10}),d=(0,k.useMemo)(()=>D((o?.rows??[]).filter(e=>String(e.label)!==`home`)),[o]),f=s,{activeRows:p,backLabel:h,isPathResolved:g}=(0,k.useMemo)(()=>{let e=d,n=null,r=null,a=!0;for(let o of t??[]){let t=e.find(e=>e.label===o);if(!t?.children?.length){a=!1;break}n=r??i(`All archives`,`jetpack-premium-analytics-pkg`),e=t.children,r=o}return{activeRows:e,backLabel:n,isPathResolved:a}},[d,t]);(0,k.useEffect)(()=>{t&&!g&&!c&&!l&&r()},[t,g,c,l,r]);let v=(0,k.useCallback)(e=>{n([...t??[],e.label])},[n,t]),y=(0,k.useCallback)(()=>{let e=t??[];if(e.length<=1){r();return}n(e.slice(0,-1))},[n,t,r]),b=p===d?null:(0,A.jsx)(ae,{label:h??i(`All archives`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`Back to the previous archive list`,`jetpack-premium-analytics-pkg`),onClick:y});return m({report:`posts`,section:`archives`,csv:{exporter:re,status:{isLoading:c,isError:a.isError},rowCount:d.length}}),(0,A.jsxs)(`div`,{className:E.content,children:[b,(0,A.jsx)(_,{isLoading:c,isFetching:l,isError:d.length===0&&u,isEmpty:p.length===0,error:{description:i(`We couldn't load archives. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:te}]},renderLoading:(0,A.jsx)(x,{rows:10}),children:(0,A.jsx)(M,{rows:p,withComparison:f,onDrillDown:v,rowsLabel:i(`Archives`,`jetpack-premium-analytics-pkg`)})})]})}function O({attributes:e={}}){let t=e.contentView??`posts`;return(0,A.jsx)(u,{attributes:e,children:(0,A.jsx)(`div`,{className:E.root,children:t===`archives`?(0,A.jsx)(Ee,{}):(0,A.jsx)(Te,{})})})}var k,A,j,M,De=e((()=>{l(),v(),a(),k=t(n(),1),be(),A=o(),j={type:`number`,options:{useMultipliers:!0,decimals:0}},M=({rows:e=[],withComparison:t=!1,onDrillDown:n,detailSearch:r={},rowsLabel:i})=>(0,A.jsx)(oe,{data:Se(e,r,n),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:j,columns:{label:i,metric:`views`}})})),N,Oe=e((()=>{N={example:{attributes:{contentView:`posts`}}}})),P,F,I,L,R,z,B,V,H,ke=e((()=>{P=`jpa/stats-top-posts`,F=`jpa/page`,I=`Top pages`,L=`Your most viewed posts, pages, and archives.`,R={content:`Your most popular posts and pages, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},z=`stats`,B=`framed`,V=[{id:`contentView`,type:`jpa/toggle-group`,label:`View`,relevance:`high`,elements:[{value:`posts`,label:`Posts & pages`},{value:`archives`,label:`Archives`}]}],H={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:B,attributes:V}}));function U({withComparison:e,contentView:t}){return(0,G.jsx)(O,{attributes:{contentView:t,reportParams:s(e)}})}function Ae({withComparison:e,contentView:t,...n}){return(0,G.jsx)(fe,{...n,widgetType:je,renderModule:K,renderComponent:O,attributes:{contentView:t,reportParams:s(e)}})}function W(e){return(0,G.jsx)(O,{attributes:{contentView:`posts`,reportParams:s(!1,e)}})}var G,K,je,Me,q,J,Y,X,Z,Q,$,Ne;e((()=>{l(),se(),ve(),ge(),ye(),y(),he(),me(),De(),Oe(),ke(),G=o(),ce(),_e(),K=`storybook/top-posts`,je=pe(H,N),Me={title:`Packages/Premium Analytics/Widgets/TopPosts`,component:O,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},contentView:{control:`inline-radio`,options:[`posts`,`archives`],description:`Which report the widget shows: posts & pages, or aggregate archive-page views. Rendered as an inline control in the widget frame header by the host.`}},parameters:{docs:{description:{component:'The "Most viewed" widget. Shows the most-viewed posts and pages as a ranked leaderboard, using the global dashboard date range; each row links to the published content, and the homepage-as-latest-posts views from the archives report are folded into the list. The `contentView` attribute switches to aggregate archive-page views (taxonomy, post-type, search, and date archives).'}}}},q={render:U,args:{withComparison:!1,contentView:`posts`},decorators:[S,b]},J={render:U,args:{withComparison:!0,contentView:`posts`},decorators:[S,b]},Y={render:U,args:{withComparison:!0,contentView:`archives`},decorators:[S,b],parameters:{docs:{description:{story:`The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.`}}}},X={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(Ae,{...e}),args:{...ue,withComparison:!0,contentView:`posts`},argTypes:{...de,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},Z={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[S,b],beforeEach:()=>(C(`stats/top-posts`,`loading`),()=>C(`stats/top-posts`,null))},Q={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[S,b],beforeEach:()=>(C(`stats/top-posts`,`error`),()=>C(`stats/top-posts`,null))},$={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[S,b],beforeEach:()=>(C(`stats/top-posts`,`empty`),()=>C(`stats/top-posts`,null))},Ne=[`Default`,`WithComparison`,`Archives`,`WidgetDashboardWithWidget`,`Loading`,`Error`,`Empty`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTopPostsWidget,
  args: {
    withComparison: false,
    contentView: 'posts'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderTopPostsWidget,
  args: {
    withComparison: true,
    contentView: 'posts'
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPostsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'loading');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPostsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'error');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...Q.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPostsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'empty');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...$.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...$.parameters?.docs?.description}}}}))();export{Y as Archives,q as Default,$ as Empty,Q as Error,Z as Loading,X as WidgetDashboardWithWidget,J as WithComparison,Ne as __namedExportsOrder,Me as default};