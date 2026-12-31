import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-7XocEGT8.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as ee}from"./react-CkfAI8i4.js";import{d as a,n as o,r as s,u as c}from"./register-report-mocks-n8QjDvuQ.js";import{G as l,W as u,c as d,d as f,i as p,o as te,p as ne,r as re,s as m,u as ie}from"./with-widget-canvas-CGTYtz0V.js";import{n as ae,r as h}from"./with-story-router-DrAgq60O.js";import{lt as oe,st as g}from"./report-params-CK38_Zv7.js";import{c as se,l as ce,n as le,t as _}from"./use-report-actions-D0LZ2EPC.js";import{n as v,r as ue,t as de}from"./use-stats-report-DaWo7KvX.js";import{I as fe,L as pe}from"./fetch-stats-report-rows-B7qg9b3H.js";import{n as me}from"./safe-http-url-BRucu7rO.js";import{n as he,t as ge}from"./describe-error-ZQKJoaQ-.js";import{n as _e,t as ve}from"./widget-state-D6px43Jg.js";import{n as ye,r as be}from"./context-CCSOLDMa.js";import{n as xe,t as Se}from"./leaderboard-chart-D0D2Srvt.js";import{n as Ce,t as we}from"./leaderboard-skeleton-DFVAeo8d.js";import{i as Te,n as Ee,r as De}from"./leaderboard-row-5aa46wvG.js";import{n as Oe,t as ke}from"./register-stats-mocks-THtiHKyb.js";import{n as Ae,t as y}from"./force-stats-mock-state-DV2tedLm.js";import{n as je,t as Me}from"./use-no-views-empty-state-CM5uomTK.js";var b;function x(){return(x=e((()=>{u(),fe(),v(),b=de({queryFactory:pe,reportSlug:`file-downloads`,mergeComparisonRows:l,getOptions:ue})})))()}var S,C,w;function T(){return(T=e((()=>{S=`_root_19tfr_1`,C=`_content_19tfr_9`,w={root:S,content:C}})))()}function Ne(e){return e.map((e,t)=>({id:`${t}-${e.href??e.label}`,...Ee({label:e.label,media:{kind:`none`},action:Te({href:e.href,hasChildren:!1})}),currentValue:e.value,previousValue:e.previousValue}))}function Pe(e){return e.map(e=>({label:e.shortLabel??String(e.label??``),value:e.downloads,previousValue:e.previousDownloads,href:me(e.link,{allowRelative:!0})??void 0}))}function Fe({rows:e=[],withComparison:n=!1}){return(0,D.jsx)(Se,{data:Ne(e),withComparison:n,withOverlayLabel:!0,showLegend:!1,dataFormat:O,columns:{label:t(`Files`,`jetpack-premium-analytics-pkg`),metric:`downloads`}})}function Ie(){let{reportParams:e}=be(),{primary:n,comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,error:c,refetch:l}=b(e,{maxRows:10}),u=(0,ee.useMemo)(()=>Pe(r?.rows??[]),[r]),d=i,f=je({isLoading:a,isError:s,isEmpty:u.length===0},t(`You don’t have downloads recorded yet.`,`jetpack-premium-analytics-pkg`));return le({csv:{exporter:se,status:{isLoading:a,isError:n.isError},rowCount:u.length}}),(0,D.jsx)(`div`,{className:w.content,children:(0,D.jsx)(ve,{isLoading:f.isLoading,isFetching:o,isError:u.length===0&&s,isEmpty:u.length===0,error:ge(c,{retryDescription:t(`We couldn't load file downloads. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:l}),empty:f.empty,renderLoading:(0,D.jsx)(we,{rows:10}),children:(0,D.jsx)(Fe,{rows:u,withComparison:d})})})}function E({attributes:e={}}){return(0,D.jsx)(c,{attributes:e,locksBeforeHistoryWindow:!0,children:(0,D.jsx)(`div`,{className:w.root,children:(0,D.jsx)(Ie,{})})})}var D,O;function k(){return(k=e((()=>{x(),i(),n(),he(),ce(),xe(),Ce(),De(),a(),_e(),ye(),_(),Me(),T(),D=r(),O={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{A=`jpa/file-downloads`,j=`jpa/download`,M=`Top downloaded`,N=`Most downloaded files on your site.`,P={content:`The files your visitors downloaded most often, sorted by number of downloads.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},F=`stats`,I=`framed`,L=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fdownloads`}],R={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I,actions:L}})))()}function B({withComparison:e}){return(0,H.jsx)(E,{attributes:{reportParams:g(e)}})}function V(e){return(0,H.jsx)(E,{attributes:{reportParams:g(!1,e)}})}function Le({withComparison:e,...t}){return(0,H.jsx)(ie,{...t,widgetType:W,renderModule:U,renderComponent:E,attributes:{reportParams:g(e)}})}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{oe(),o(),ke(),Ae(),f(),ae(),m(),re(),k(),z(),H=r(),s(),Oe(),U=`storybook/file-downloads`,W=te(R),G={title:`Packages/Premium Analytics/Widgets/FileDownloads`,component:E,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}},parameters:{docs:{description:{component:`The "File downloads" widget. Shows the most-downloaded files as a ranked leaderboard, using the global dashboard date range. Each row links to the file URL when available.`}}}},K={render:B,args:{withComparison:!1},decorators:[p,h]},q={render:B,args:{withComparison:!0},decorators:[p,h]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[p,h],beforeEach:()=>(y(`stats/file-downloads`,`loading`),()=>y(`stats/file-downloads`,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[p,h],beforeEach:()=>(y(`stats/file-downloads`,`error`),()=>y(`stats/file-downloads`,null))},X={render:()=>V(`last-365-days`),tags:[`!autodocs`],decorators:[p,h],beforeEach:()=>(y(`stats/file-downloads`,`empty`),()=>y(`stats/file-downloads`,null))},Z={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(Le,{...e}),args:{...d,withComparison:!0},argTypes:{...ne,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},Q=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderFileDownloadsWidget,
  args: {
    withComparison: false
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderFileDownloadsWidget,
  args: {
    withComparison: true
  },
  decorators: [withWidgetCanvas, withStoryRouter]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderFileDownloadsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/file-downloads', 'loading');
    return () => forceStatsMockState('stats/file-downloads', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderFileDownloadsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/file-downloads', 'error');
    return () => forceStatsMockState('stats/file-downloads', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the query — still mocked as failing while this story is active).`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderFileDownloadsOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas, withStoryRouter],
  beforeEach: () => {
    forceStatsMockState('stats/file-downloads', 'empty');
    return () => forceStatsMockState('stats/file-downloads', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state (the magnifier
glyph and "We couldn’t find results for this time period.").`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <FileDownloadsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params and deltas.'
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Default,X as Empty,Y as Error,J as Loading,Z as WidgetDashboardWithWidget,q as WithComparison,Q as __namedExportsOrder,G as default};