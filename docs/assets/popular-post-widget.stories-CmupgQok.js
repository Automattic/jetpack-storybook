import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,n as o,o as s,r as c,u as l}from"./register-report-mocks-CKCoB65E.js";import{c as u,d,i as f,l as p,o as m,r as h,s as g,u as _}from"./with-widget-canvas-GYfvcJZz.js";import{n as v}from"./utils-QS1zDkCV.js";import{n as ee,r as y}from"./with-story-router-BEY8i5wb.js";import{S as te,s as ne}from"./types-C8iVp6yk.js";import{Q as b,c as re,et as ie,o as ae}from"./use-site-day-06k3MTkH.js";import{n as oe,t as se}from"./use-stats-post-Dvk2DmYe.js";import{n as ce,r as le}from"./use-stats-query-BqCPXsZF.js";import{n as ue,t as de}from"./use-stats-top-posts-pSR93o0X.js";import{n as fe,t as pe}from"./use-stats-top-authors-kunbkbni.js";import{i as me,r as he,t as ge}from"./latest-post-query-LgoA1bU4.js";import{n as _e,t as ve}from"./use-widget-navigation-search-CadfQfpA.js";import{n as ye,t as be}from"./describe-error-DsDtHj2-.js";import{n as xe,t as x}from"./widget-state-CfL6jLCV.js";import{n as Se,r as S}from"./context-CCSOLDMa.js";import{n as Ce,t as we}from"./post-highlight-card-CxQW0sCy.js";import{n as Te,t as Ee}from"./post-highlight-card-skeleton-CoAWbM7x.js";import{n as De,t as Oe}from"./register-stats-mocks-Cbq-wK99.js";import{n as ke,t as C}from"./force-stats-mock-state-DPNKvRZ9.js";import{n as Ae,t as je}from"./use-no-published-posts-DkVe5AFt.js";function Me(e,t){let n=(0,w.useMemo)(()=>({...e,max:E}),[e]),r=ue(n,{maxRows:1,postTypes:T,enabled:t}),i=t?r.comparisonRows?.rows[0]:void 0,a=Number(i?.id??0)||0,o=le(he(a));return{topRow:i,content:o.data??null,isLoading:r.isLoading||a>0&&o.isLoading,isFetching:r.isFetching||o.isFetching,isError:r.isError,error:r.error,refetch:()=>{r.refetch(),a>0&&o.refetch()}}}function Ne(e,t,n){let r=(0,w.useMemo)(()=>({...t,max:0}),[t]),i=fe(r,{enabled:n}),a=(0,w.useMemo)(()=>n?ae(i.comparisonRows?.rows,e)?.children??[]:[],[n,i.comparisonRows,e]),o=(0,w.useMemo)(()=>a.map(e=>Number(e.id)||0).filter(Boolean),[a]),s=le(me(o)),c=(0,w.useMemo)(()=>{let e=new Set((s.data??[]).map(e=>e.id));return a.find(t=>e.has(Number(t.id)))},[a,s.data]),l=Number(c?.id??0)||0,u=o.length>0,d=u&&s.isError;return{topRow:c,content:s.data?.find(e=>e.id===l)??null,isLoading:i.isLoading||u&&s.isLoading,isFetching:i.isFetching||s.isFetching,isError:i.isError||d,error:i.error??(d?s.error:null),refetch:()=>{i.refetch(),u&&s.refetch()}}}var w,T,E;function D(){return(D=e((()=>{ge(),ce(),pe(),de(),w=t(),T=[`post`],E=20})))()}function Pe(e){let t=!!e&&e.authorId>0,{from:n,to:r,interval:i}=t?e.reportParams:b(!1,k),a=(0,O.useMemo)(()=>({from:n,to:r,interval:i}),[n,r,i]),o=Me(a,!t),s=Ne(e?.authorId??0,a,t),c=t?s:o,{topRow:l,content:u}=c,d=Number(l?.id??0)||0,f=oe({postId:d,fields:[`views`,`like_count`,`post`]}),p=f.data,m=p?.post?.ID,h=p&&(m===void 0||m===d)?p:void 0,g=d>0&&!h&&!f.isError,_=c.isLoading||d>0&&(f.isLoading||g),v=c.isFetching||f.isFetching;return{post:l?{id:d,title:u?.title||String(l.label??``),url:u?.url||l.link||``,date:u?.date||(typeof l.date==`string`?l.date:``),imageUrl:u?.imageUrl??``,imageAlt:u?.imageAlt??``,views:h?.views,likeCount:h?.like_count,commentCount:h?.post?.comment_count}:null,isLoading:_,isFetching:v,isError:c.isError,error:c.error,refetch:()=>{c.refetch(),d>0&&f.refetch()}}}var O,k;function A(){return(A=e((()=>{ie(),se(),te(),O=t(),D(),k=ne})))()}function Fe({authorScoped:e}){let{reportParams:t}=S(),r=e?re(t.author_id):0;return e&&!r?(0,M.jsx)(x,{isLoading:!1,isError:!1,isEmpty:!0,empty:{description:n(`Open an author to see their most viewed post here.`,`jetpack-premium-analytics-pkg`)},children:null}):(0,M.jsx)(Ie,{authorId:r})}function Ie({authorId:e}){let{reportParams:t}=S(),{post:r,isLoading:i,isFetching:a,isError:o,error:s,refetch:c}=Pe(e?{authorId:e,reportParams:t}:void 0),{noPublishedPosts:l,isChecking:u}=Ae(!e&&!i&&!o&&!r),d=r?[{key:`views`,label:n(`Views`,`jetpack-premium-analytics-pkg`),value:r.views},{key:`likes`,label:n(`Likes`,`jetpack-premium-analytics-pkg`),value:r.likeCount},{key:`comments`,label:n(`Comments`,`jetpack-premium-analytics-pkg`),value:r.commentCount}]:[],f=_e({origin:e?{report:`authors`}:{report:`posts`,section:`posts-pages`}});return(0,M.jsx)(x,{isLoading:i||u,isFetching:a,isError:o,isEmpty:!r,error:be(s,{retryDescription:n(`We couldn't load your most popular post. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:c}),empty:e?void 0:{description:n(l?`Your most-read post will show here once you've published one.`:`No post views in the last 12 months.`,`jetpack-premium-analytics-pkg`),action:l?{label:n(`Create post`,`jetpack-premium-analytics-pkg`),href:v(`post-new.php`)}:void 0},renderLoading:(0,M.jsx)(Ee,{}),children:r&&(0,M.jsx)(we,{title:r.title,url:r.url,postId:r.id,detailSearch:f,date:r.date,imageUrl:r.imageUrl,imageAlt:r.imageAlt,metrics:d})})}function j({attributes:e={}}){return(0,M.jsx)(l,{attributes:e,children:(0,M.jsx)(Fe,{authorScoped:e.authorScoped===!0})})}var M;function N(){return(N=e((()=>{Ce(),Te(),a(),xe(),ye(),ve(),Se(),r(),A(),je(),M=i()})))()}var P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{P=`jpa/popular-post`,F=`jpa/trending-up`,I=`Most popular in the last year`,L=`Your most-viewed post of the last 12 months, with its all-time stats.`,R={content:`Your most-viewed post of the last 12 months, with its all-time views, likes, and comments.`},z=`stats`,B=`framed`,V={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:B}})))()}function U(){return(0,W.jsx)(j,{attributes:{reportParams:b()}})}function Le(e){return(0,W.jsx)(p,{...e,widgetType:m(V),renderModule:G,renderComponent:j,attributes:{reportParams:b(!0)}})}var W,G,Re,K,q,J,Y,X,Z,Q,ze;function $(){return($=e((()=>{ie(),o(),Oe(),g(),ke(),_(),ee(),h(),N(),H(),W=i(),c(),De(),G=`storybook/popular-post`,Re={title:`Packages/Premium Analytics/Widgets/PopularPost`,component:j,tags:[`autodocs`],parameters:{docs:{description:{component:"The \"Most popular in the last year\" widget shows the site's most-viewed post of the last 12 months, with its publish date and its all-time views, likes, and comments. The window is the widget's own — the dashboard date range does not change which post wins — and it only picks the winner: every tile comes from the all-time `stats/post` response, so the three cannot measure different periods. There is no `WithComparison` story: the card shows no period-over-period delta, so the dashboard story below carries the comparison report params instead."}}}},K={render:U,decorators:[f,y]},q={render:U,tags:[`!autodocs`],decorators:[f,y],beforeEach:()=>(C(`stats/top-posts`,`loading`),()=>C(`stats/top-posts`,null))},J={render:U,tags:[`!autodocs`],decorators:[f,y],beforeEach:()=>(C(`stats/top-posts`,`error`),()=>C(`stats/top-posts`,null))},Y={render:U,tags:[`!autodocs`],decorators:[f,y],beforeEach:()=>(C(`stats/top-posts`,`error-retryable`),()=>C(`stats/top-posts`,null))},X={render:U,tags:[`!autodocs`],decorators:[f,y],beforeEach:()=>(C(`stats/top-posts`,`empty`),s(`/wp/v2/posts`,[{id:1}]),()=>{C(`stats/top-posts`,null),s(`/wp/v2/posts`,null)})},Z={render:U,tags:[`!autodocs`],decorators:[f,y],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},C(`stats/top-posts`,`empty`),C(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,C(`stats/top-posts`,null),C(`/wp/v2/posts`,null)}}},Q={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(Le,{...e}),args:{...u,widgetWidth:2,widgetHeight:2},argTypes:{...d}},ze=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Z as EmptyNoPosts,J as Error,Y as ErrorRetryable,q as Loading,Q as WidgetDashboardWithWidget,ze as __namedExportsOrder,Re as default};