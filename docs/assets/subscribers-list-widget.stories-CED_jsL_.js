import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,n as o,r as s,s as c,u as ee}from"./register-report-mocks-CKCoB65E.js";import{n as l,t as u}from"./relative-since-Dmzlhrlf.js";import{c as d,d as f,f as te,i as p,l as ne,o as re,p as ie,r as ae,s as oe,u as m}from"./with-widget-canvas-GYfvcJZz.js";import{a as h,o as se,u as ce}from"./utils-QS1zDkCV.js";import{P as le,k as ue}from"./use-site-day-06k3MTkH.js";import{n as de,r as g}from"./use-stats-query-BqCPXsZF.js";import{n as _,t as v}from"./use-widget-actions-DeTd2hUy.js";import{n as y,t as fe}from"./widget-state-CfL6jLCV.js";import{i as pe,n as me,r as he,t as ge}from"./subscriber-list-skeleton-diXQfiCp.js";var b;function x(){return(x=e((()=>{te(),b=(e={})=>ie({name:`followers`,version:`1.1`,endpoint:`stats/followers`,params:{type:e.type??`all`,filter_admin:e.filter_admin??!1,max:e.max??10},sanitizer:`followers`})})))()}function _e(e={},t){return g(b(e),t)}function S(){return(S=e((()=>{x(),de()})))()}var C,w,T;function E(){return(E=e((()=>{C=`_root_17ufc_2`,w=`_content_17ufc_9`,T={root:C,content:w}})))()}function D(){let e=se()?.suffix;return e?`${ce()?`https://wordpress.com`:`https://cloud.jetpack.com`}/subscribers/${e}`:null}function O(e,t){let n=new URL(e,window.location.href),[r,i=``]=(n.searchParams.get(`p`)??`/`).split(`?`),a=new URLSearchParams(i);return a.set(`subscriber`,String(t)),n.searchParams.set(`p`,`${r}?${a}`),n.toString()}function k(e){let t=ue(e),n=h()?.newsletter?.subscribersUrl,r=n?null:D(),i=e=>e?n?O(n,e):r?`${r}/${e}`:null:null;return t.map((e,t)=>({id:e.subscription_id??`row-${t}`,name:e.label,avatarUrl:e.icon,href:i(e.subscription_id),openInNewTab:!n,secondaryText:u(e.date_subscribed)}))}function A(){let{data:e,isLoading:t,isFetching:r,isError:i,refetch:a}=_e({type:`all`,max:10}),o=e,s=(0,M.useMemo)(()=>k(o),[o]);return(0,N.jsx)(fe,{isLoading:t,isFetching:r,isError:s.length===0&&i,isEmpty:s.length===0,renderLoading:(0,N.jsx)(ge,{rows:10}),error:{description:n(`We couldn't load subscribers. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:a}]},empty:{description:n(`You don’t have subscribers yet.`,`jetpack-premium-analytics-pkg`)},children:(0,N.jsx)(he,{items:s})})}function j({attributes:e={}}){let t=h()?.newsletter?.subscribersUrl;return _(t?[{id:`manage-subscribers`,label:n(`Manage subscribers`,`jetpack-premium-analytics-pkg`),relevance:`high`,href:t}]:[]),(0,N.jsx)(ee,{attributes:e,children:(0,N.jsx)(`div`,{className:T.root,children:(0,N.jsx)(`div`,{className:T.content,children:(0,N.jsx)(A,{})})})})}var M,N;function P(){return(P=e((()=>{le(),S(),l(),pe(),me(),a(),y(),r(),v(),M=t(),E(),N=i()})))()}var F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{F=`jpa/subscribers-list`,I=`jpa/people`,L=`Latest subscribers`,R=`Your most recent subscribers.`,z={content:`Your most recent subscribers.`},B=`subscribers`,V=`framed`,H={name:F,icon:I,title:L,description:R,help:z,category:B,presentation:V}})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),oe(),ae(),o(),P(),U(),W=i(),s(),window.JetpackScriptData={...window.JetpackScriptData,site:{...window.JetpackScriptData?.site,suffix:`example.com`},newsletter:{...window.JetpackScriptData?.newsletter,subscribersUrl:`https://example.com/wp-admin/admin.php?page=jetpack-newsletter&p=%2F%3Ftab%3Dsubscribers`}},G=`storybook/subscribers-list`,K={title:`Packages/Premium Analytics/Widgets/SubscribersList`,component:j,tags:[`autodocs`],parameters:{docs:{description:{component:'Dashboard widget listing the most recent subscribers (avatar + name + relative "since" time). Data comes from the designated `useStatsFollowers` hook; in Storybook it is served by `registerReportMocks`.'}}}},q={render:()=>(0,W.jsx)(j,{attributes:{}}),decorators:[p]},J={render:()=>(0,W.jsx)(j,{attributes:{}}),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(c(`stats/followers`,`loading`),()=>c(`stats/followers`,null))},Y={render:()=>(0,W.jsx)(j,{attributes:{}}),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(c(`stats/followers`,`error`),()=>c(`stats/followers`,null))},X={render:()=>(0,W.jsx)(j,{attributes:{}}),tags:[`!autodocs`],decorators:[p],beforeEach:()=>(c(`stats/followers`,`empty`),()=>c(`stats/followers`,null))},Z={tags:[`widget-dashboard`],render:e=>(0,W.jsx)(ne,{...e,widgetType:re(H),renderModule:G,renderComponent:j,attributes:{}}),args:{...d},argTypes:{...f}},Q=[`Default`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <SubscribersListRender attributes={{}} />,
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`The widget on its own, populated from mocked followers data.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <SubscribersListRender attributes={{}} />,
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/followers', 'loading');
    return () => setReportMockState('stats/followers', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <SubscribersListRender attributes={{}} />,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/followers', 'error');
    return () => setReportMockState('stats/followers', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <SubscribersListRender attributes={{}} />,
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/followers', 'empty');
    return () => setReportMockState('stats/followers', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows its empty state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={createStoryWidgetType(widgetManifest)} renderModule={SUBSCRIBERS_LIST_RENDER_MODULE} renderComponent={SubscribersListRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{}} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Z.parameters?.docs?.source},description:{story:`Renders the real registered widget through the shared dashboard harness.`,...Z.parameters?.docs?.description}}}})))()}$();export{q as Default,X as Empty,Y as Error,J as Loading,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,K as default};