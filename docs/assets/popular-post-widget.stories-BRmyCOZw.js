import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a}from"./utils-QS1zDkCV.js";import{d as o,n as s,o as c,r as l,u}from"./register-report-mocks-n8QjDvuQ.js";import{c as d,d as f,i as p,o as m,p as h,r as g,s as ee,u as _}from"./with-widget-canvas-CGTYtz0V.js";import{n as te,r as v}from"./with-story-router-DrAgq60O.js";import{S as ne,s as re}from"./types-C8iVp6yk.js";import{_ as ie,h as ae,lt as oe,st as y}from"./report-params-CK38_Zv7.js";import{n as se,t as ce}from"./use-stats-post-CrHcIH4Y.js";import{n as le,r as ue}from"./use-stats-query-Byoced9S.js";import{n as de,t as fe}from"./use-stats-top-posts-CnGzcCVx.js";import{n as pe,t as me}from"./use-stats-top-authors-DmABeuPj.js";import{i as he,r as ge,t as _e}from"./latest-post-query-C0Rer8HN.js";import{n as ve,t as ye}from"./use-widget-navigation-search-DEJAmgzE.js";import{n as be,t as xe}from"./describe-error-ZQKJoaQ-.js";import{n as Se,t as b}from"./widget-state-D6px43Jg.js";import{n as Ce,r as x}from"./context-CCSOLDMa.js";import{n as we,t as Te}from"./post-highlight-card-DNOoPI2r.js";import{n as Ee,t as De}from"./post-highlight-card-skeleton-Gy45gbWt.js";import{n as Oe,t as ke}from"./register-stats-mocks-THtiHKyb.js";import{n as Ae,t as S}from"./force-stats-mock-state-DV2tedLm.js";import{n as je,t as Me}from"./use-no-published-posts-XE9lzFjF.js";function Ne(e,t){let n=(0,C.useMemo)(()=>({...e,max:T}),[e]),r=de(n,{maxRows:1,postTypes:w,enabled:t}),i=t?r.comparisonRows?.rows[0]:void 0,a=Number(i?.id??0)||0,o=ue(ge(a));return{topRow:i,content:o.data??null,isLoading:r.isLoading||a>0&&o.isLoading,isFetching:r.isFetching||o.isFetching,isError:r.isError,error:r.error,refetch:()=>{r.refetch(),a>0&&o.refetch()}}}function Pe(e,t,n){let r=(0,C.useMemo)(()=>({...t,max:0}),[t]),i=pe(r,{enabled:n}),a=(0,C.useMemo)(()=>n?ae(i.comparisonRows?.rows,e)?.children??[]:[],[n,i.comparisonRows,e]),o=(0,C.useMemo)(()=>a.map(e=>Number(e.id)||0).filter(Boolean),[a]),s=ue(he(o)),c=(0,C.useMemo)(()=>{let e=new Set((s.data??[]).map(e=>e.id));return a.find(t=>e.has(Number(t.id)))},[a,s.data]),l=Number(c?.id??0)||0,u=o.length>0,d=u&&s.isError;return{topRow:c,content:s.data?.find(e=>e.id===l)??null,isLoading:i.isLoading||u&&s.isLoading,isFetching:i.isFetching||s.isFetching,isError:i.isError||d,error:i.error??(d?s.error:null),refetch:()=>{i.refetch(),u&&s.refetch()}}}var C,w,T;function E(){return(E=e((()=>{_e(),le(),me(),fe(),C=t(),w=[`post`],T=20})))()}function Fe(e){let t=!!e&&e.authorId>0,{from:n,to:r,interval:i}=t?e.reportParams:y(!1,O),a=(0,D.useMemo)(()=>({from:n,to:r,interval:i}),[n,r,i]),o=Ne(a,!t),s=Pe(e?.authorId??0,a,t),c=t?s:o,{topRow:l,content:u}=c,d=Number(l?.id??0)||0,f=se({postId:d,fields:[`views`,`like_count`,`post`]}),p=f.data,m=p?.post?.ID,h=p&&(m===void 0||m===d)?p:void 0,g=d>0&&!h&&!f.isError,ee=c.isLoading||d>0&&(f.isLoading||g),_=c.isFetching||f.isFetching;return{post:l?{id:d,title:u?.title||String(l.label??``),url:u?.url||l.link||``,date:u?.date||(typeof l.date==`string`?l.date:``),imageUrl:u?.imageUrl??``,imageAlt:u?.imageAlt??``,views:h?.views,likeCount:h?.like_count,commentCount:h?.post?.comment_count}:null,isLoading:ee,isFetching:_,isError:c.isError,error:c.error,refetch:()=>{c.refetch(),d>0&&f.refetch()}}}var D,O;function k(){return(k=e((()=>{oe(),ce(),ne(),D=t(),E(),O=re})))()}function Ie({authorScoped:e}){let{reportParams:t}=x(),r=e?ie(t.author_id):0;return e&&!r?(0,j.jsx)(b,{isLoading:!1,isError:!1,isEmpty:!0,empty:{description:n(`Open an author to see their most viewed post here.`,`jetpack-premium-analytics-pkg`)},children:null}):(0,j.jsx)(Le,{authorId:r})}function Le({authorId:e}){let{reportParams:t}=x(),{post:r,isLoading:i,isFetching:o,isError:s,error:c,refetch:l}=Fe(e?{authorId:e,reportParams:t}:void 0),{noPublishedPosts:u,isChecking:d}=je(!e&&!i&&!s&&!r),f=r?[{key:`views`,label:n(`Views`,`jetpack-premium-analytics-pkg`),value:r.views},{key:`likes`,label:n(`Likes`,`jetpack-premium-analytics-pkg`),value:r.likeCount},{key:`comments`,label:n(`Comments`,`jetpack-premium-analytics-pkg`),value:r.commentCount}]:[],p=ve({origin:e?{report:`authors`}:{report:`posts`,section:`posts-pages`}});return(0,j.jsx)(b,{isLoading:i||d,isFetching:o,isError:s,isEmpty:!r,error:xe(c,{retryDescription:n(`We couldn't load your most popular post. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:e?void 0:{description:n(u?`Your most-read post will show here once you've published one.`:`No post views in the last 12 months.`,`jetpack-premium-analytics-pkg`),action:u?{label:n(`Create post`,`jetpack-premium-analytics-pkg`),href:a(`post-new.php`)}:void 0},renderLoading:(0,j.jsx)(De,{}),children:r&&(0,j.jsx)(Te,{title:r.title,url:r.url,postId:r.id,detailSearch:p,date:r.date,imageUrl:r.imageUrl,imageAlt:r.imageAlt,metrics:f})})}function A({attributes:e={}}){return(0,j.jsx)(u,{attributes:e,children:(0,j.jsx)(Ie,{authorScoped:e.authorScoped===!0})})}var j;function M(){return(M=e((()=>{we(),Ee(),o(),Se(),be(),ye(),Ce(),r(),k(),Me(),j=i()})))()}var N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{N=`jpa/popular-post`,P=`jpa/trending-up`,F=`Most popular in the last year`,I=`Your most-viewed post of the last 12 months, with its all-time stats.`,L={content:`Your most-viewed post of the last 12 months, with its all-time views, likes, and comments.`},R=`stats`,z=`framed`,B={name:N,icon:P,title:F,description:I,help:L,category:R,presentation:z}})))()}function H(){return(0,U.jsx)(A,{attributes:{reportParams:y()}})}function Re(e){return(0,U.jsx)(_,{...e,widgetType:m(B),renderModule:W,renderComponent:A,attributes:{reportParams:y(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q,ze;function $(){return($=e((()=>{oe(),s(),ke(),ee(),Ae(),f(),te(),g(),M(),V(),U=i(),l(),Oe(),W=`storybook/popular-post`,G={title:`Packages/Premium Analytics/Widgets/PopularPost`,component:A,tags:[`autodocs`],parameters:{docs:{description:{component:"The \"Most popular in the last year\" widget shows the site's most-viewed post of the last 12 months, with its publish date and its all-time views, likes, and comments. The window is the widget's own — the dashboard date range does not change which post wins — and it only picks the winner: every tile comes from the all-time `stats/post` response, so the three cannot measure different periods. There is no `WithComparison` story: the card shows no period-over-period delta, so the dashboard story below carries the comparison report params instead."}}}},K={render:H,decorators:[p,v]},q={render:H,tags:[`!autodocs`],decorators:[p,v],beforeEach:()=>(S(`stats/top-posts`,`loading`),()=>S(`stats/top-posts`,null))},J={render:H,tags:[`!autodocs`],decorators:[p,v],beforeEach:()=>(S(`stats/top-posts`,`error`),()=>S(`stats/top-posts`,null))},Y={render:H,tags:[`!autodocs`],decorators:[p,v],beforeEach:()=>(S(`stats/top-posts`,`error-retryable`),()=>S(`stats/top-posts`,null))},X={render:H,tags:[`!autodocs`],decorators:[p,v],beforeEach:()=>(S(`stats/top-posts`,`empty`),c(`/wp/v2/posts`,[{id:1}]),()=>{S(`stats/top-posts`,null),c(`/wp/v2/posts`,null)})},Z={render:H,tags:[`!autodocs`],decorators:[p,v],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},S(`stats/top-posts`,`empty`),S(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,S(`stats/top-posts`,null),S(`/wp/v2/posts`,null)}}},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Re,{...e}),args:{...d,widgetWidth:2,widgetHeight:2},argTypes:{...h}},ze=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderPopularPost,
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source},description:{story:`Default — the last 12 months' most-viewed post with its all-time views, likes, and comments.

The shared close-up canvas is the width of a width-1 dashboard cell, which is
below the card's 520px wide breakpoint: the featured image is dropped and the
metric row wraps. \`WidgetDashboardWithWidget\` below shows the default width-2
placement, where the image sits in a trailing column.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderPopularPost,
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'loading');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...q.parameters?.docs?.source},description:{story:`First load: the ranking request is in flight, so the widget shows its loading
state. The mock is forced to never resolve for the duration of this story.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: renderPopularPost,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'error');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...J.parameters?.docs?.source},description:{story:"A permission-gated 403: `describeError` maps it to neutral copy with no Retry\naction, because the failure is deterministic.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderPopularPost,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'error-retryable');
    return () => forceStatsMockState('stats/top-posts', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:"The proxy's `no_connection` 403: a broken Jetpack connection can heal, so\n`describeError` keeps this one retryable.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: renderPopularPost,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/top-posts', 'empty');
    setReportMockResponse('/wp/v2/posts', [{
      id: 1
    }]);
    return () => {
      forceStatsMockState('stats/top-posts', null);
      setReportMockResponse('/wp/v2/posts', null);
    };
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows its empty state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: renderPopularPost,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    const scriptData = window.JetpackScriptData;
    window.JetpackScriptData = {
      ...scriptData,
      site: {
        ...scriptData?.site,
        admin_url: 'https://example.com/blog/wp-admin/'
      }
    } as typeof window.JetpackScriptData;
    forceStatsMockState('stats/top-posts', 'empty');
    forceStatsMockState('/wp/v2/posts', 'empty');
    return () => {
      window.JetpackScriptData = scriptData;
      forceStatsMockState('stats/top-posts', null);
      forceStatsMockState('/wp/v2/posts', null);
    };
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <PopularPostDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    // Popular post is a landscape widget: content left, featured image right.
    widgetWidth: 2,
    widgetHeight: 2
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Z as EmptyNoPosts,J as Error,Y as ErrorRetryable,q as Loading,Q as WidgetDashboardWithWidget,ze as __namedExportsOrder,G as default};