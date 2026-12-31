import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{t as i}from"./src-TOsWjapC.js";import{t as ee}from"./stack-yGOB8b0K.js";import{d as a,n as o,r as s,s as c,u as l}from"./register-report-mocks-n8QjDvuQ.js";import{c as te,d as ne,i as u,o as re,p as ie,r as ae,s as oe,u as se}from"./with-widget-canvas-CGTYtz0V.js";import{n as ce,t as d}from"./chart-empty-state-B9NE--g9.js";import{lt as f,st as p,v as m}from"./report-params-CK38_Zv7.js";import{n as h,t as le}from"./use-report-actions-D0LZ2EPC.js";import{n as ue,t as de}from"./use-stats-single-video-CwCbYCAi.js";import{n as fe}from"./safe-http-url-BRucu7rO.js";import{n as pe,t as me}from"./widget-state-D6px43Jg.js";import{n as he,r as ge}from"./context-CCSOLDMa.js";import{n as g,t as _}from"./external-link-c_fmTqdn.js";var v,y,b,x,S,C;function w(){return(w=e((()=>{v=`_root_3xqdu_1`,y=`_content_3xqdu_11`,b=`_list_3xqdu_23`,x=`_item_3xqdu_31`,S=`_link_3xqdu_40`,C={root:v,content:y,list:b,item:x,link:S}})))()}function _e({pages:e}){return(0,D.jsx)(`ul`,{className:C.list,children:e.map((e,t)=>{let n=fe(e.link);return(0,D.jsx)(`li`,{className:C.item,children:n?(0,D.jsx)(_,{className:C.link,href:n,title:e.label,children:e.label}):(0,D.jsx)(`span`,{className:C.link,title:e.label,children:e.label})},`${t}-${e.link}`)})})}function T(){let{reportParams:e}=ge(),n=m(e.post_id),{data:r,isLoading:i,isFetching:a,isError:o,isPlaceholderData:s,refetch:c}=ue(n);h({csv:{rows:r?.pages??[],columns:O,filenamePrefix:`video-${n}-embeds`,hasDateRange:!1,status:{isLoading:i,isError:o,isPlaceholderData:s}}});let l;if(n<=0)l=(0,D.jsx)(d,{text:t(`Select a video to see where it is embedded across your site.`,`jetpack-premium-analytics-pkg`)});else{let e=r?.pages??[];l=(0,D.jsx)(me,{isLoading:i,isFetching:a,isError:e.length===0&&o,isEmpty:e.length===0,error:{description:t(`We couldn't load video embeds. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:()=>void c()}]},empty:{description:t(`This video has not been embedded on any pages yet.`,`jetpack-premium-analytics-pkg`)},children:(0,D.jsx)(_e,{pages:e})})}return(0,D.jsx)(ee,{className:C.root,children:(0,D.jsx)(`div`,{className:C.content,children:l})})}function E({attributes:e={}}){return(0,D.jsx)(l,{attributes:e,children:(0,D.jsx)(T,{})})}var D,O;function k(){return(k=e((()=>{de(),ce(),g(),a(),pe(),le(),he(),n(),i(),w(),D=r(),O=[{label:t(`URL`,`jetpack-premium-analytics-pkg`),getValue:e=>e.link}]})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`jpa/video-detail-embeds`,j=`jpa/pages`,M=`Used on posts & pages`,N=`Pages where the selected video is embedded, sourced from Jetpack Stats.`,P={content:`Lists every page on your site where the selected video is embedded, so you can see where it is being watched.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},F=`stats`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z(e,t=!1){return{...p(t,e),post_id:W}}function ve(){return(0,V.jsx)(E,{attributes:{reportParams:z()}})}function B(e){return(0,V.jsx)(E,{attributes:{reportParams:z(e)}})}function ye(e){return(0,V.jsx)(se,{...e,widgetType:re(L),renderModule:H,renderComponent:E,attributes:{reportParams:z(void 0,!0)}})}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),o(),ne(),oe(),ae(),k(),R(),V=r(),s(),H=`storybook/video-detail-embeds`,U=`stats/video/`,W=105,G={title:`Packages/Premium Analytics/Widgets/VideoDetailEmbeds`,component:E,tags:[`autodocs`],parameters:{docs:{description:{component:"Dashboard widget listing the pages where a single video is embedded, sourced from the Jetpack Stats `stats/video/%d` module via `useStatsSingleVideo`. The widget is scoped to one video through the host-composed `reportParams.post_id`; without one it prompts to select a video. In Storybook the data is served by `registerReportMocks`."}}}},K={render:ve,decorators:[u]},q={render:()=>(0,V.jsx)(E,{attributes:{reportParams:p(!1)}}),decorators:[u]},J={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[u],beforeEach:()=>(c(U,`loading`),()=>c(U,null))},Y={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[u],beforeEach:()=>(c(U,`error`),()=>c(U,null))},X={render:()=>B(`last-365-days`),tags:[`!autodocs`],decorators:[u],beforeEach:()=>(c(U,`empty`),()=>c(U,null))},Z={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(ye,{...e}),args:{...te},argTypes:{...ie}},Q=[`Default`,`NoVideoSelected`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderVideoDetailEmbeds,
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`The widget on its own, current period only.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <VideoDetailEmbedsRender attributes={{
    reportParams: getDefaultQueryParams(false)
  }} />,
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:"No video scoped through `reportParams.post_id`: the query stays disabled and\nthe widget prompts to select a video instead of fetching.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderVideoDetailEmbedsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(SINGLE_VIDEO_PATH_FRAGMENT, 'loading');
    return () => setReportMockState(SINGLE_VIDEO_PATH_FRAGMENT, null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderVideoDetailEmbedsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(SINGLE_VIDEO_PATH_FRAGMENT, 'error');
    return () => setReportMockState(SINGLE_VIDEO_PATH_FRAGMENT, null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderVideoDetailEmbedsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState(SINGLE_VIDEO_PATH_FRAGMENT, 'empty');
    return () => setReportMockState(SINGLE_VIDEO_PATH_FRAGMENT, null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows its empty state ("This video has not
been embedded on any pages yet.").`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <VideoDetailEmbedsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Y as Error,J as Loading,q as NoVideoSelected,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,G as default};