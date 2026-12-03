import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,t as i}from"./build-module-BXs6jvWf.js";import{t as a}from"./jsx-runtime-CFwixLRt.js";import{r as o,t as s}from"./src-BgnB_EuX.js";import{$t as c,B as l,V as u,Yn as d,Zn as f,_n as p,er as m,hn as ee,ln as h,t as g}from"./src-B4gWgLS3.js";import{ot as _,t as v}from"./src-CFLkDNMV.js";import{N as y,t as te}from"./src-DFtpSTCV.js";import{R as ne,en as re,g as ie,q as b}from"./charts-provider-IWSGhe4A.js";import{t as x}from"./widget-state-CEA9pfob.js";import{t as ae}from"./post-highlight-card-skeleton-C9n-86Gd.js";import{n as oe,o as S,r as se}from"./register-report-mocks-BzZxXJdo.js";import{n as ce,r as C}from"./with-story-router-Bn6PUeft.js";import{c as le,d as ue,i as w,l as de,o as fe,r as pe,s as me,u as he}from"./with-widget-canvas-DjIyrMM_.js";import{n as ge,t as _e}from"./register-stats-mocks-DHYX95th.js";import{n as ve,t as T}from"./force-stats-mock-state-BNPH2wuQ.js";import{n as ye,t as be}from"./use-no-published-posts-DX_GVNL7.js";function xe(e,t){let n=h((0,E.useMemo)(()=>({...e,max:O}),[e]),{maxRows:1,postTypes:D,enabled:t}),r=t?n.comparisonRows?.rows[0]:void 0,i=Number(r?.id??0)||0,a=p(l(i));return{topRow:r,content:a.data??null,isLoading:n.isLoading||i>0&&a.isLoading,isFetching:n.isFetching||a.isFetching,isError:n.isError,error:n.error,refetch:()=>{n.refetch(),i>0&&a.refetch()}}}function Se(e,t,n){let r=c((0,E.useMemo)(()=>({...t,max:0}),[t]),{enabled:n}),i=(0,E.useMemo)(()=>n?d(r.comparisonRows?.rows,e)?.children??[]:[],[n,r.comparisonRows,e]),a=(0,E.useMemo)(()=>i.map(e=>Number(e.id)||0).filter(Boolean),[i]),o=p(u(a)),s=(0,E.useMemo)(()=>{let e=new Set((o.data??[]).map(e=>e.id));return i.find(t=>e.has(Number(t.id)))},[i,o.data]),l=Number(s?.id??0)||0,f=a.length>0,m=f&&o.isError;return{topRow:s,content:o.data?.find(e=>e.id===l)??null,isLoading:r.isLoading||f&&o.isLoading,isFetching:r.isFetching||o.isFetching,isError:r.isError||m,error:r.error??(m?o.error:null),refetch:()=>{r.refetch(),f&&o.refetch()}}}var E,D,O,Ce=e((()=>{g(),E=t(n(),1),D=[`post`],O=20}));function we(e){let t=!!e&&e.authorId>0,{from:n,to:r,interval:i}=t?e.reportParams:m(!1,A),a=(0,k.useMemo)(()=>({from:n,to:r,interval:i}),[n,r,i]),o=xe(a,!t),s=Se(e?.authorId??0,a,t),c=t?s:o,{topRow:l,content:u}=c,d=Number(l?.id??0)||0,f=ee({postId:d,fields:[`views`,`like_count`,`post`]}),p=f.data,h=p?.post?.ID,g=p&&(h===void 0||h===d)?p:void 0,_=d>0&&!g&&!f.isError,v=c.isLoading||d>0&&(f.isLoading||_),y=c.isFetching||f.isFetching;return{post:l?{id:d,title:u?.title||String(l.label??``),url:u?.url||l.link||``,date:u?.date||(typeof l.date==`string`?l.date:``),imageUrl:u?.imageUrl??``,imageAlt:u?.imageAlt??``,views:g?.views,likeCount:g?.like_count,commentCount:g?.post?.comment_count}:null,isLoading:v,isFetching:y,isError:c.isError,error:c.error,refetch:()=>{c.refetch(),d>0&&f.refetch()}}}var k,A,Te=e((()=>{g(),v(),k=t(n(),1),Ce(),A=_}));function j({authorScoped:e}){let{reportParams:t}=b(),n=e?f(t.author_id):0;return e&&!n?(0,N.jsx)(x,{isLoading:!1,isError:!1,isEmpty:!0,empty:{description:r(`Open an author to see their most viewed post here.`,`jetpack-premium-analytics-pkg`)},children:null}):(0,N.jsx)(Ee,{authorId:n})}function Ee({authorId:e}){let{reportParams:t}=b(),{post:n,isLoading:i,isFetching:a,isError:s,error:c,refetch:l}=we(e?{authorId:e,reportParams:t}:void 0),{noPublishedPosts:u,isChecking:d}=ye(!e&&!i&&!s&&!n),f=n?[{key:`views`,label:r(`Views`,`jetpack-premium-analytics-pkg`),value:n.views},{key:`likes`,label:r(`Likes`,`jetpack-premium-analytics-pkg`),value:n.likeCount},{key:`comments`,label:r(`Comments`,`jetpack-premium-analytics-pkg`),value:n.commentCount}]:[],p=ie({origin:e?{report:`authors`}:{report:`posts`,section:`posts-pages`}});return(0,N.jsx)(x,{isLoading:i||d,isFetching:a,isError:s,isEmpty:!n,error:re(c,{retryDescription:r(`We couldn't load your most popular post. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:e?void 0:{description:r(u?`Your most-read post will show here once you've published one.`:`No post views in the last 12 months.`,`jetpack-premium-analytics-pkg`),action:u?{label:r(`Create post`,`jetpack-premium-analytics-pkg`),href:o(`post-new.php`)}:void 0},renderLoading:(0,N.jsx)(ae,{}),children:n&&(0,N.jsx)(y,{title:n.title,url:n.url,postId:n.id,detailSearch:p,date:n.date,imageUrl:n.imageUrl,imageAlt:n.imageAlt,metrics:f})})}function M({attributes:e={}}){return(0,N.jsx)(ne,{attributes:e,children:(0,N.jsx)(j,{authorScoped:e.authorScoped===!0})})}var N,De=e((()=>{s(),g(),te(),i(),Te(),be(),N=a()})),P,F,I,L,R,z,B,V,Oe=e((()=>{P=`jpa/popular-post`,F=`jpa/trending-up`,I=`Most popular in the last year`,L=`Your most-viewed post of the last 12 months, with its all-time stats.`,R={content:`Your most-viewed post of the last 12 months, with its all-time views, likes, and comments.`},z=`stats`,B=`framed`,V={name:P,icon:F,title:I,description:L,help:R,category:z,presentation:B}}));function H(){return(0,U.jsx)(M,{attributes:{reportParams:m()}})}function ke(e){return(0,U.jsx)(de,{...e,widgetType:fe(V),renderModule:W,renderComponent:M,attributes:{reportParams:m(!0)}})}var U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{g(),oe(),_e(),me(),ve(),he(),ce(),pe(),De(),Oe(),U=a(),se(),ge(),W=`storybook/popular-post`,G={title:`Packages/Premium Analytics/Widgets/PopularPost`,component:M,tags:[`autodocs`],parameters:{docs:{description:{component:"The \"Most popular in the last year\" widget shows the site's most-viewed post of the last 12 months, with its publish date and its all-time views, likes, and comments. The window is the widget's own — the dashboard date range does not change which post wins — and it only picks the winner: every tile comes from the all-time `stats/post` response, so the three cannot measure different periods. There is no `WithComparison` story: the card shows no period-over-period delta, so the dashboard story below carries the comparison report params instead."}}}},K={render:H,decorators:[w,C]},q={render:H,tags:[`!autodocs`],decorators:[w,C],beforeEach:()=>(T(`stats/top-posts`,`loading`),()=>T(`stats/top-posts`,null))},J={render:H,tags:[`!autodocs`],decorators:[w,C],beforeEach:()=>(T(`stats/top-posts`,`error`),()=>T(`stats/top-posts`,null))},Y={render:H,tags:[`!autodocs`],decorators:[w,C],beforeEach:()=>(T(`stats/top-posts`,`error-retryable`),()=>T(`stats/top-posts`,null))},X={render:H,tags:[`!autodocs`],decorators:[w,C],beforeEach:()=>(T(`stats/top-posts`,`empty`),S(`/wp/v2/posts`,[{id:1}]),()=>{T(`stats/top-posts`,null),S(`/wp/v2/posts`,null)})},Z={render:H,tags:[`!autodocs`],decorators:[w,C],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},T(`stats/top-posts`,`empty`),T(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,T(`stats/top-posts`,null),T(`/wp/v2/posts`,null)}}},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(ke,{...e}),args:{...le,widgetWidth:2,widgetHeight:2},argTypes:{...ue}},$=[`Default`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,X as Empty,Z as EmptyNoPosts,J as Error,Y as ErrorRetryable,q as Loading,Q as WidgetDashboardWithWidget,$ as __namedExportsOrder,G as default};