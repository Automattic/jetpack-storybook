import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-lQNpP5XF.js";import{A as u,c as d,d as f,i as p,k as m,o as h,p as g,r as _,s as v,u as y}from"./with-widget-canvas-Cq4J_blx.js";import{n as ee,r as b}from"./with-story-router-E2qnH5ca.js";import{Q as x,et as te}from"./use-site-day-BzK_pneB.js";import{_ as ne,b as re,g as ie,n as ae,t as oe,v as se,y as ce}from"./use-report-actions-B9yEz_lS.js";import{n as le,r as ue,t as de}from"./use-stats-report-jj49UODv.js";import{n as fe,t as pe}from"./use-stats-top-posts-lv9vhjT-.js";import{M as me,N as he}from"./fetch-stats-report-rows-ZC34fc9e.js";import{n as S}from"./safe-http-url-BRucu7rO.js";import{n as ge,t as _e}from"./use-widget-navigation-search-fdVw76d7.js";import{n as C,t as ve}from"./to-day-BXbIWAtr.js";import{n as ye,t as w}from"./widget-state-BCW_zltT.js";import{n as be,r as T}from"./context-CCSOLDMa.js";import{i as xe,n as Se,r as Ce,t as we}from"./widget-back-link-C-PzE7E2.js";import{n as Te,t as Ee}from"./leaderboard-chart-BvVrMuHz.js";import{n as De,t as E}from"./leaderboard-skeleton-D4sj7Liy.js";import{n as Oe,r as ke}from"./leaderboard-row-s2hZjmjA.js";import{n as Ae,t as je}from"./register-stats-mocks-pcHXdXp4.js";import{n as Me,t as D}from"./force-stats-mock-state-BnvoOz4w.js";var O;function k(){return(k=e((()=>{m(),me(),le(),O=de({queryFactory:he,reportSlug:`archives`,mergeComparisonRows:u,getOptions:ue})})))()}var A,j,M;function N(){return(N=e((()=>{A=`_root_cb7tq_1`,j=`_content_cb7tq_10`,M={root:A,content:j}})))()}function Ne(e,t,i){return e.children?.length?i?{kind:`drillDown`,onClick:()=>i(e),ariaLabel:n(r(`View %s archive pages`,`jetpack-premium-analytics-pkg`),e.label)}:{kind:`static`}:{kind:`postLink`,id:e.postId,href:e.href,postType:e.type,search:t}}function Pe(e,t,n){return e.map((e,i)=>{let a={label:e.label,media:{kind:`none`}},o=Ne(e,t,n);return{id:`${i}-${e.href??e.label}`,...Oe(o.kind===`postLink`&&e.publishedInPeriod?{...a,action:o,indicator:r(`Published in this period`,`jetpack-premium-analytics-pkg`)}:{...a,action:o}),currentValue:e.value,previousValue:e.previousValue}})}function Fe(e,{from:t,to:n}){let r=typeof e==`string`?C(e):void 0,i=C(t),a=C(n);return!!r&&!!i&&!!a&&r>=i&&r<=a}function Ie(e,t){return e.map(e=>{let n=Number(e.id),i=S(e.link);return{label:String(e.label??``)||r(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.views,...e.previousViews===void 0?{}:{previousValue:e.previousViews},...i?{href:i}:{},...Number.isFinite(n)&&n>0?{postId:n}:{},type:String(e.type??``),...Fe(e.date,t)?{publishedInPeriod:!0}:{}}})}function Le(){let{reportParams:e}=T(),t=(0,I.useMemo)(()=>({...e,max:10}),[e]),{primary:n,comparisonRows:i,hasComparison:a,isLoading:o,isFetching:s,isError:c,refetch:l}=fe(t,{maxRows:10}),u=(0,I.useMemo)(()=>Ie(i?.rows??[],e),[i,e]),d=ge({origin:{report:`posts`,section:`posts-pages`}}),f=a;return ae({report:`posts`,section:`posts-pages`,csv:{exporter:re,status:{isLoading:o,isError:n.isError},rowCount:u.length}}),(0,L.jsx)(`div`,{className:M.content,children:(0,L.jsx)(w,{isLoading:o,isFetching:s,isError:u.length===0&&c,isEmpty:u.length===0,error:{description:r(`We couldn't load posts and pages. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:r(`Retry`,`jetpack-premium-analytics-pkg`),onClick:l}]},renderLoading:(0,L.jsx)(E,{rows:10}),children:(0,L.jsx)(z,{rows:u,withComparison:f,detailSearch:d,rowsLabel:r(`Pages`,`jetpack-premium-analytics-pkg`)})})})}function P(e,t=!0){return e.map(e=>{let n=String(e.label??``),i=e.children?.length?P(e.children,!1):void 0,a=S(e.link),o=n;return t?o=se(n):i&&(o=ne(n)),{label:o||r(`Untitled`,`jetpack-premium-analytics-pkg`),value:e.value,type:`archive`,...e.previousValue===void 0?{}:{previousValue:e.previousValue},...a?{href:a}:{},...i?{children:i}:{}}})}function Re(){let{reportParams:e}=T(),{drillDownItem:t,drillDown:n,resetDrillDown:i}=xe(),{primary:a,comparisonRows:o,hasComparison:s,isLoading:c,isFetching:l,isError:u,refetch:d}=O(e,{maxRows:10}),f=(0,I.useMemo)(()=>P((o?.rows??[]).filter(e=>String(e.label)!==`home`)),[o]),p=s,{activeRows:m,backLabel:h,isPathResolved:g}=(0,I.useMemo)(()=>{let e=f,n=null,i=null,a=!0;for(let o of t??[]){let t=e.find(e=>e.label===o);if(!t?.children?.length){a=!1;break}n=i??r(`All archives`,`jetpack-premium-analytics-pkg`),e=t.children,i=o}return{activeRows:e,backLabel:n,isPathResolved:a}},[f,t]);(0,I.useEffect)(()=>{t&&!g&&!c&&!l&&i()},[t,g,c,l,i]);let _=(0,I.useCallback)(e=>{n([...t??[],e.label])},[n,t]),v=(0,I.useCallback)(()=>{let e=t??[];e.length<=1?i():n(e.slice(0,-1))},[n,t,i]),y=m===f?null:(0,L.jsx)(we,{label:h??r(`All archives`,`jetpack-premium-analytics-pkg`),ariaLabel:r(`Back to the previous archive list`,`jetpack-premium-analytics-pkg`),onClick:v});return ae({report:`posts`,section:`archives`,csv:{exporter:ie,status:{isLoading:c,isError:a.isError},rowCount:f.length}}),(0,L.jsxs)(`div`,{className:M.content,children:[y,(0,L.jsx)(w,{isLoading:c,isFetching:l,isError:f.length===0&&u,isEmpty:m.length===0,error:{description:r(`We couldn't load archives. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:r(`Retry`,`jetpack-premium-analytics-pkg`),onClick:d}]},renderLoading:(0,L.jsx)(E,{rows:10}),children:(0,L.jsx)(z,{rows:m,withComparison:p,onDrillDown:_,rowsLabel:r(`Archives`,`jetpack-premium-analytics-pkg`)})})]})}function F({attributes:e={}}){let t=e.contentView??`posts`;return(0,L.jsx)(l,{attributes:e,children:(0,L.jsx)(`div`,{className:M.root,children:t===`archives`?(0,L.jsx)(Re,{}):(0,L.jsx)(Le,{})})})}var I,L,R,z;function ze(){return(ze=e((()=>{k(),pe(),Te(),De(),Se(),o(),ye(),ce(),ke(),ve(),Ce(),_e(),be(),oe(),i(),I=t(),N(),L=a(),R={type:`number`,options:{useMultipliers:!0,decimals:0}},z=({rows:e=[],withComparison:t=!1,onDrillDown:n,detailSearch:r={},rowsLabel:i})=>(0,L.jsx)(Ee,{data:Pe(e,r,n),withComparison:t,withOverlayLabel:!0,showLegend:!1,dataFormat:R,columns:{label:i,metric:`views`}})})))()}var B;function V(){return(V=e((()=>{B={example:{attributes:{contentView:`posts`}}}})))()}var Be,Ve,He,Ue,We,Ge,Ke,qe,Je;function Ye(){return(Ye=e((()=>{Be=`jpa/stats-top-posts`,Ve=`jpa/page`,He=`Top pages`,Ue=`Your most viewed posts, pages, and archives.`,We={content:`Your most popular posts and pages, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},Ge=`stats`,Ke=`framed`,qe=[{id:`contentView`,type:`jpa/toggle-group`,label:`View`,relevance:`high`,elements:[{value:`posts`,label:`Posts & pages`},{value:`archives`,label:`Archives`}]}],Je={name:Be,icon:Ve,title:He,description:Ue,help:We,category:Ge,presentation:Ke,attributes:qe}})))()}function H({withComparison:e,contentView:t}){return(0,W.jsx)(F,{attributes:{contentView:t,reportParams:x(e)}})}function Xe({withComparison:e,contentView:t,...n}){return(0,W.jsx)(y,{...n,widgetType:Qe,renderModule:Ze,renderComponent:F,attributes:{contentView:t,reportParams:x(e)}})}function U(e){return(0,W.jsx)(F,{attributes:{contentView:`posts`,reportParams:x(!1,e)}})}var W,Ze,Qe,G,K,q,J,Y,X,Z,Q,$e;function $(){return($=e((()=>{te(),s(),je(),f(),Me(),ee(),v(),_(),ze(),V(),Ye(),W=a(),c(),Ae(),Ze=`storybook/top-posts`,Qe=h(Je,B),G={title:`Packages/Premium Analytics/Widgets/TopPosts`,component:F,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`},contentView:{control:`inline-radio`,options:[`posts`,`archives`],description:`Which report the widget shows: posts & pages, or aggregate archive-page views. Rendered as an inline control in the widget frame header by the host.`}},parameters:{docs:{description:{component:'The "Most viewed" widget. Shows the most-viewed posts and pages as a ranked leaderboard, using the global dashboard date range; each row links to the published content, and the homepage-as-latest-posts views from the archives report are folded into the list. The `contentView` attribute switches to aggregate archive-page views (taxonomy, post-type, search, and date archives).'}}}},K={render:H,args:{withComparison:!1,contentView:`posts`},decorators:[p,b]},q={render:H,args:{withComparison:!0,contentView:`posts`},decorators:[p,b]},J={render:H,args:{withComparison:!0,contentView:`archives`},decorators:[p,b],parameters:{docs:{description:{story:`The Archives view: one aggregate row per archive type (taxonomy, post-type, and search archives), with comparison deltas when the previous period overlaps. Grouped rows drill down into their individual archive pages (taxonomies drill twice: taxonomy → terms) with a back link, following the Locations/Clicks drill-down convention. The homepage entry is surfaced in the Posts & pages view instead, matching the Stats card.`}}}},Y={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(Xe,{...e}),args:{...d,withComparison:!0,contentView:`posts`},argTypes:{...g,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},X={render:()=>U(`last-90-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(D(`stats/top-posts`,`loading`),()=>D(`stats/top-posts`,null))},Z={render:()=>U(`last-7-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(D(`stats/top-posts`,`error`),()=>D(`stats/top-posts`,null))},Q={render:()=>U(`last-365-days`),tags:[`!autodocs`],decorators:[p,b],beforeEach:()=>(D(`stats/top-posts`,`empty`),()=>D(`stats/top-posts`,null))},$e=[`Default`,`WithComparison`,`Archives`,`WidgetDashboardWithWidget`,`Loading`,`Error`,`Empty`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
glyph and "We couldn’t find results for this time period.").`,...Q.parameters?.docs?.description}}}})))()}$();export{J as Archives,K as Default,Q as Empty,Z as Error,X as Loading,Y as WidgetDashboardWithWidget,q as WithComparison,$e as __namedExportsOrder,G as default};