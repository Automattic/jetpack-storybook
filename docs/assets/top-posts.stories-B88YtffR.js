import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{Zt as s,dn as ee,ir as c,t as l}from"./src-BjzIOmRe.js";import{nt as te,t as u}from"./src-DKeDuVZT.js";import"./constants-CUIMsRpb.js";import{A as ne,M as re,P as d,R as f,Yt as p,g as m,j as h,m as ie,o as ae,q as g}from"./charts-provider-BJS7Gsrp.js";import{s as _}from"./src-BMrTUxdC.js";import{t as v}from"./widget-state-BJhOeubK.js";import{r as y,t as oe}from"./leaderboard-skeleton-f3ymaF2O.js";import{l as se}from"./locations-HTf-v1Ya.js";import{n as ce,r as le}from"./register-report-mocks-Sj4Sb4p_.js";import{n as ue,r as b}from"./with-story-router-Cd7uEXDd.js";import{c as de,d as fe,i as x,l as pe,o as me,r as he,s as ge,u as _e}from"./with-widget-canvas-DHwg01B7.js";import{n as ve,t as ye}from"./register-stats-mocks-bkkvfmjA.js";import{n as be,t as S}from"./force-stats-mock-state-D8dYuIqS.js";var C,w,T,xe=e((()=>{C=`_root_cb7tq_1`,w=`_content_cb7tq_10`,T={root:C,content:w}}));function Se(e,t,n){return e.children?.length?n?{kind:`drillDown`,onClick:()=>n(e),ariaLabel:r(i(`View %s archive pages`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}:{kind:`postLink`,id:e.postId,href:e.href,postType:e.type,search:t}}function Ce(e,t,n){return e.map((e,r)=>{let a={label:e.label,media:{kind:`none`}},o=Se(e,t,n);return{id:`${r}-${e.href??e.label}`,...se(o.kind===`postLink`&&e.publishedInPeriod?{...a,action:o,indicator:i(`Published in this period`,`jetpack-premium-analytics-pkg`)}:{...a,action:o}),currentValue:e.value,previousValue:e.previousValue}})}function we(e,{from:t,to:n}){let r=typeof e==`string`?p(e):void 0,i=p(t),a=p(n);return!!r&&!!i&&!!a&&r>=i&&r<=a}function Te(e,t){return e.map(e=>{let n=Number(e.id),r=_(e.link);return{label:String(e.label??``)||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.views,...e.previousViews===void 0?{}:{previousValue:e.previousViews},...r?{href:r}:{},...Number.isFinite(n)&&n>0?{postId:n}:{},type:String(e.type??``),...we(e.date,t)?{publishedInPeriod:!0}:{}}})}function Ee(){let{reportParams:e}=g(),{primary:t,comparisonRows:n,hasComparison:r,isLoading:a,isFetching:o,isError:s,refetch:c}=ee((0,O.useMemo)(()=>({...e,max:10}),[e]),{maxRows:10}),l=(0,O.useMemo)(()=>Te(n?.rows??[],e),[n,e]),te=m({origin:{report:`posts`,section:`posts-pages`}}),u=r;return ie({report:`posts`,section:`posts-pages`,csv:{exporter:d,status:{isLoading:a,isError:t.isError},rowCount:l.length}}),(0,k.jsx)(`div`,{className:T.content,children:(0,k.jsx)(v,{isLoading:a,isFetching:o,isError:l.length===0&&s,isEmpty:l.length===0,error:{description:i(`We couldn't load posts and pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:c}]},renderLoading:(0,k.jsx)(oe,{rows:10}),children:(0,k.jsx)(j,{rows:l,withComparison:u,detailSearch:te,rowsLabel:i(`Pages`,`jetpack-premium-analytics-pkg`)})})})}function E(e,t=!0){return e.map(e=>{let n=String(e.label??``),r=e.children?.length?E(e.children,!1):void 0,a=_(e.link),o=n;return t?o=re(n):r&&(o=h(n)),{label:o||i(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.value,type:`archive`,...e.previousValue===void 0?{}:{previousValue:e.previousValue},...a?{href:a}:{},...r?{children:r}:{}}})}function De(){let{reportParams:e}=g(),{drillDownItem:t,drillDown:n,resetDrillDown:r}=ae(),{primary:a,comparisonRows:o,hasComparison:ee,isLoading:c,isFetching:l,isError:u,refetch:re}=s(e,{maxRows:10}),d=(0,O.useMemo)(()=>E((o?.rows??[]).filter(e=>String(e.label)!==`home`)),[o]),f=ee,{activeRows:p,backLabel:m,isPathResolved:h}=(0,O.useMemo)(()=>{let e=d,n=null,r=null,a=!0;for(let o of t??[]){let t=e.find(e=>e.label===o);if(!t?.children?.length){a=!1;break}n=r??i(`All archives`,`jetpack-premium-analytics-pkg`),e=t.children,r=o}return{activeRows:e,backLabel:n,isPathResolved:a}},[d,t]);(0,O.useEffect)(()=>{t&&!h&&!c&&!l&&r()},[t,h,c,l,r]);let _=(0,O.useCallback)(e=>{n([...t??[],e.label])},[n,t]),y=(0,O.useCallback)(()=>{let e=t??[];if(e.length<=1){r();return}n(e.slice(0,-1))},[n,t,r]),se=p===d?null:(0,k.jsx)(te,{label:m??i(`All archives`,`jetpack-premium-analytics-pkg`),ariaLabel:i(`Back to the previous archive list`,`jetpack-premium-analytics-pkg`),onClick:y});return ie({report:`posts`,section:`archives`,csv:{exporter:ne,status:{isLoading:c,isError:a.isError},rowCount:d.length}}),(0,k.jsxs)(`div`,{className:T.content,children:[se,(0,k.jsx)(v,{isLoading:c,isFetching:l,isError:d.length===0&&u,isEmpty:p.length===0,error:{description:i(`We couldn't load archives. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:i(`Retry`,`jetpack-premium-analytics-pkg`),onClick:re}]},renderLoading:(0,k.jsx)(oe,{rows:10}),children:(0,k.jsx)(j,{rows:p,withComparison:f,onDrillDown:_,rowsLabel:i(`Archives`,`jetpack-premium-analytics-pkg`)})})]})}function D({attributes:e={}}){let t=e.contentView??`posts`;return(0,k.jsx)(f,{attributes:e,children:(0,k.jsx)(`div`,{className:T.root,children:t===`archives`?(0,k.jsx)(De,{}):(0,k.jsx)(Ee,{})})})}var O,k,A,j,Oe=e((()=>{l(),u(),a(),O=t(n(),1),xe(),k=o(),A={type:`number`,options:{useMultipliers:!0,decimals:0}},j=({rows:e=[],withComparison:t=!1,onDrillDown:n,detailSearch:r={},rowsLabel:i})=>(0,k.jsx)(y,{data:Ce(e,r,n),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:A,columns:{label:i,metric:`views`}})})),M,ke=e((()=>{M={example:{attributes:{contentView:`posts`}}}})),N,P,F,I,L,R,z,B,V,Ae=e((()=>{N=`jpa/stats-top-posts`,P=`jpa/page`,F=`Top pages`,I=`Your most viewed posts, pages, and archives.`,L={content:`Your most popular posts and pages, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},R=`stats`,z=`framed`,B=[{id:`contentView`,type:`jpa/toggle-group`,label:`View`,relevance:`high`,elements:[{value:`posts`,label:`Posts & pages`},{value:`archives`,label:`Archives`}]}],V={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z,attributes:B}}));function H({withComparison:e,contentView:t}){return(0,W.jsx)(D,{attributes:{contentView:t,reportParams:c(e)}})}function je({withComparison:e,contentView:t,...n}){return(0,W.jsx)(pe,{...n,widgetType:G,renderModule:Me,renderComponent:D,attributes:{contentView:t,reportParams:c(e)}})}function U(e){return(0,W.jsx)(D,{attributes:{contentView:`posts`,reportParams:c(!1,e)}})}var W,Me,G,Ne,K,q,J,Y,X,Z,Q,$;e((()=>{l(),ce(),ye(),_e(),be(),ue(),ge(),he(),Oe(),ke(),Ae(),W=o(),le(),ve(),Me=`storybook/top-posts`,G=me(V,M),Ne={title:`Packages/Premium Analytics/Widgets/TopPosts`,component:D,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},contentView:{control:`inline-radio`,options:[`posts`,`archives`],description:`Which report the widget shows: posts & pages, or aggregate archive-page views. Rendered as an inline control in the widget frame header by the host.`}},parameters:{docs:{description:{component:'The "Most viewed" widget. Shows the most-viewed posts and pages as a ranked leaderboard, using the global dashboard date range; each row links to the published content, and the homepage-as-latest-posts views from the archives report are folded into the list. The `contentView` attribute switches to aggregate archive-page views (taxonomy, post-type, search, and date archives).'}}}},K={render:H,args:{withComparison:!1,contentView:`posts`},decorators:[x,b]},q={render:H,args:{withComparison:!0,contentView:`posts`},decorators:[x,b]},J={render:H,args:{withComparison:!0,contentView:`archives`},decorators:[x,b],parameters:{docs:{description:{story:`The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.`}}}},Y={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(je,{...e}),args:{...de,withComparison:!0,contentView:`posts`},argTypes:{...fe,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},X={render:()=>U(`last-90-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(S(`stats/top-posts`,`loading`),()=>S(`stats/top-posts`,null))},Z={render:()=>U(`last-7-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(S(`stats/top-posts`,`error`),()=>S(`stats/top-posts`,null))},Q={render:()=>U(`last-365-days`),tags:[`!autodocs`],decorators:[x,b],beforeEach:()=>(S(`stats/top-posts`,`empty`),()=>S(`stats/top-posts`,null))},$=[`Default`,`WithComparison`,`Archives`,`WidgetDashboardWithWidget`,`Loading`,`Error`,`Empty`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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