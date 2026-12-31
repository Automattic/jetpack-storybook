import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-utRv4bWQ.js";import{A as u,c as d,d as f,i as p,k as ee,o as m,p as h,r as g,s as _,u as v}from"./with-widget-canvas-BY9GXlxu.js";import{n as y,r as b}from"./with-story-router-B8bpodkT.js";import{lt as te,st as x}from"./report-params-DdoMKHaS.js";import{_ as ne,b as re,g as ie,n as ae,t as oe,v as se,y as ce}from"./use-report-actions-CL7RYkMv.js";import{n as le,r as ue,t as de}from"./use-stats-report-DkScn_-S.js";import{n as fe,t as pe}from"./use-stats-top-posts-CYmv7zNC.js";import{M as me,N as he}from"./fetch-stats-report-rows-1gruaUvO.js";import{n as S}from"./safe-http-url-BRucu7rO.js";import{n as ge,t as _e}from"./use-widget-navigation-search-jmpeSn7A.js";import{n as ve,t as C}from"./describe-error-B-MjnTB8.js";import{n as w,t as ye}from"./to-day-BXbIWAtr.js";import{n as be,t as T}from"./widget-state-DY3QiK4z.js";import{n as xe,r as E}from"./context-CCSOLDMa.js";import{i as Se,n as Ce,r as we,t as Te}from"./widget-back-link-BbB9z9_l.js";import{n as Ee,t as De}from"./leaderboard-chart-CGWCUOLe.js";import{n as Oe,t as D}from"./leaderboard-skeleton-BaChyxE6.js";import{n as ke,r as Ae}from"./leaderboard-row-TerWTKB_.js";import{n as je,t as Me}from"./register-stats-mocks-THtiHKyb.js";import{n as Ne,t as O}from"./force-stats-mock-state-BCdvxKMW.js";var k;function A(){return(A=e((()=>{ee(),me(),le(),k=de({queryFactory:he,reportSlug:`archives`,mergeComparisonRows:u,getOptions:ue})})))()}var j,M,N;function P(){return(P=e((()=>{j=`_root_cb7tq_1`,M=`_content_cb7tq_10`,N={root:j,content:M}})))()}function Pe(e,t,i){return e.children?.length?i?{kind:`drillDown`,onClick:()=>i(e),ariaLabel:n(r(`View %s archive pages`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}:{kind:`postLink`,id:e.postId,href:e.href,postType:e.type,search:t}}function Fe(e,t,n){return e.map((e,i)=>{let a={label:e.label,media:{kind:`none`}},o=Pe(e,t,n);return{id:`${i}-${e.href??e.label}`,...ke(o.kind===`postLink`&&e.publishedInPeriod?{...a,action:o,indicator:r(`Published in this period`,`jetpack-premium-analytics-pkg`)}:{...a,action:o}),currentValue:e.value,previousValue:e.previousValue}})}function Ie(e,{from:t,to:n}){let r=typeof e==`string`?w(e):void 0,i=w(t),a=w(n);return!!r&&!!i&&!!a&&r>=i&&r<=a}function Le(e,t){return e.map(e=>{let n=Number(e.id),i=S(e.link);return{label:String(e.label??``)||r(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.views,...e.previousViews===void 0?{}:{previousValue:e.previousViews},...i?{href:i}:{},...Number.isFinite(n)&&n>0?{postId:n}:{},type:String(e.type??``),...Ie(e.date,t)?{publishedInPeriod:!0}:{}}})}function Re(){let{reportParams:e}=E(),t=(0,L.useMemo)(()=>({...e,max:10}),[e]),{primary:n,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:c,error:l,refetch:u}=fe(t,{maxRows:10}),d=(0,L.useMemo)(()=>Le(i?.rows??[],e),[i,e]),f=ge({origin:{report:`posts`,section:`posts-pages`}}),p=a;return ae({report:`posts`,section:`posts-pages`,csv:{exporter:re,status:{isLoading:o,isError:n.isError},rowCount:d.length}}),(0,R.jsx)(`div`,{className:N.content,children:(0,R.jsx)(T,{isLoading:o,isFetching:s,isError:d.length===0&&c,isEmpty:d.length===0,error:C(l,{retryDescription:r(`We couldn't load posts and pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:u}),renderLoading:(0,R.jsx)(D,{rows:10}),children:(0,R.jsx)(B,{rows:d,withComparison:p,detailSearch:f,rowsLabel:r(`Pages`,`jetpack-premium-analytics-pkg`)})})})}function F(e,t=!0){return e.map(e=>{let n=String(e.label??``),i=e.children?.length?F(e.children,!1):void 0,a=S(e.link),o=n;return t?o=se(n):i&&(o=ne(n)),{label:o||r(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.value,type:`archive`,...e.previousValue===void 0?{}:{previousValue:e.previousValue},...a?{href:a}:{},...i?{children:i}:{}}})}function ze(){let{reportParams:e}=E(),{drillDownItem:t,drillDown:n,resetDrillDown:i}=Se(),{primary:a,comparisonRows:o,hasComparison:s,isLoading:c,isFetching:l,isError:u,error:d,refetch:f}=k(e,{maxRows:10}),p=(0,L.useMemo)(()=>F((o?.rows??[]).filter(e=>String(e.label)!==`home`)),[o]),ee=s,{activeRows:m,backLabel:h,isPathResolved:g}=(0,L.useMemo)(()=>{let e=p,n=null,i=null,a=!0;for(let o of t??[]){let t=e.find(e=>e.label===o);if(!t?.children?.length){a=!1;break}n=i??r(`All archives`,`jetpack-premium-analytics-pkg`),e=t.children,i=o}return{activeRows:e,backLabel:n,isPathResolved:a}},[p,t]);(0,L.useEffect)(()=>{t&&!g&&!c&&!l&&i()},[t,g,c,l,i]);let _=(0,L.useCallback)(e=>{n([...t??[],e.label])},[n,t]),v=(0,L.useCallback)(()=>{let e=t??[];e.length<=1?i():n(e.slice(0,-1))},[n,t,i]),y=m===p?null:(0,R.jsx)(Te,{label:h??r(`All archives`,`jetpack-premium-analytics-pkg`),ariaLabel:r(`Back to the previous archive list`,`jetpack-premium-analytics-pkg`),onClick:v});return ae({report:`posts`,section:`archives`,csv:{exporter:ie,status:{isLoading:c,isError:a.isError},rowCount:p.length}}),(0,R.jsxs)(`div`,{className:N.content,children:[y,(0,R.jsx)(T,{isLoading:c,isFetching:l,isError:p.length===0&&u,isEmpty:m.length===0,error:C(d,{retryDescription:r(`We couldn't load archives. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:f}),renderLoading:(0,R.jsx)(D,{rows:10}),children:(0,R.jsx)(B,{rows:m,withComparison:ee,onDrillDown:_,rowsLabel:r(`Archives`,`jetpack-premium-analytics-pkg`)})})]})}function I({attributes:e={}}){let t=e.contentView??`posts`;return(0,R.jsx)(l,{attributes:e,locksBeforeHistoryWindow:!0,children:(0,R.jsx)(`div`,{className:N.root,children:t===`archives`?(0,R.jsx)(ze,{}):(0,R.jsx)(Re,{})})})}var L,R,z,B;function V(){return(V=e((()=>{A(),pe(),Ee(),Oe(),Ce(),o(),be(),ce(),Ae(),ve(),ye(),we(),_e(),xe(),oe(),i(),L=t(),P(),R=a(),z={type:`number`,options:{useMultipliers:!0,decimals:0}},B=({rows:e=[],withComparison:t=!1,onDrillDown:n,detailSearch:r={},rowsLabel:i})=>(0,R.jsx)(De,{data:Fe(e,r,n),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:z,columns:{label:i,metric:`views`}})})))()}var Be;function Ve(){return(Ve=e((()=>{Be={example:{attributes:{contentView:`posts`}}}})))()}var He,Ue,We,Ge,Ke,qe,Je,H,Ye;function Xe(){return(Xe=e((()=>{He=`jpa/stats-top-posts`,Ue=`jpa/page`,We=`Top pages`,Ge=`Your most viewed posts, pages, and archives.`,Ke={content:`Your most popular posts and pages, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},qe=`stats`,Je=`framed`,H=[{id:`contentView`,type:`jpa/toggle-group`,label:`View`,relevance:`high`,elements:[{value:`posts`,label:`Posts & pages`},{value:`archives`,label:`Archives`}]}],Ye={name:He,icon:Ue,title:We,description:Ge,help:Ke,category:qe,presentation:Je,attributes:H}})))()}function U({withComparison:e,contentView:t}){return(0,G.jsx)(I,{attributes:{contentView:t,reportParams:x(e)}})}function Ze({withComparison:e,contentView:t,...n}){return(0,G.jsx)(v,{...n,widgetType:$e,renderModule:Qe,renderComponent:I,attributes:{contentView:t,reportParams:x(e)}})}function W(e){return(0,G.jsx)(I,{attributes:{contentView:`posts`,reportParams:x(!1,e)}})}var G,Qe,$e,et,K,q,J,Y,X,Z,Q,tt;function $(){return($=e((()=>{te(),s(),Me(),f(),Ne(),y(),_(),g(),V(),Ve(),Xe(),G=a(),c(),je(),Qe=`storybook/top-posts`,$e=m(Ye,Be),et={title:`Packages/Premium Analytics/Widgets/TopPosts`,component:I,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},contentView:{control:`inline-radio`,options:[`posts`,`archives`],description:`Which report the widget shows: posts & pages, or aggregate archive-page views. Rendered as an inline control in the widget frame header by the host.`}},parameters:{docs:{description:{component:'The "Most viewed" widget. Shows the most-viewed posts and pages as a ranked leaderboard, using the global dashboard date range; each row links to the published content, and the homepage-as-latest-posts views from the archives report are folded into the list. The `contentView` attribute switches to aggregate archive-page views (taxonomy, post-type, search, and date archives).'}}}},K={render:U,args:{withComparison:!1,contentView:`posts`},decorators:[p,b]},q={render:U,args:{withComparison:!0,contentView:`posts`},decorators:[p,b]},J={render:U,args:{withComparison:!0,contentView:`archives`},decorators:[p,b],parameters:{docs:{description:{story:`The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.`}}}},Y={tags:[`widget-dashboard`],render:e=>(0,G.jsx)(Ze,{...e}),args:{...d,withComparison:!0,contentView:`posts`},argTypes:{...h,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},X={render:()=>W(`last-90-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(O(`stats/top-posts`,`loading`),()=>O(`stats/top-posts`,null))},Z={render:()=>W(`last-7-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(O(`stats/top-posts`,`error`),()=>O(`stats/top-posts`,null))},Q={render:()=>W(`last-365-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(O(`stats/top-posts`,`empty`),()=>O(`stats/top-posts`,null))},tt=[`Default`,`WithComparison`,`Archives`,`WidgetDashboardWithWidget`,`Loading`,`Error`,`Empty`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
glyph and "We couldn’t find results for this time period.").`,...Q.parameters?.docs?.description}}}})))()}$();export{J as Archives,K as Default,Q as Empty,Z as Error,X as Loading,Y as WidgetDashboardWithWidget,q as WithComparison,tt as __namedExportsOrder,et as default};