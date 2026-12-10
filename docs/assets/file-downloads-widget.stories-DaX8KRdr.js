import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-DGkGpeFC.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as ee}from"./react-CkfAI8i4.js";import{d as a,n as o,r as s,u as c}from"./register-report-mocks-CKCoB65E.js";import{H as l,U as u,c as d,d as te,i as f,l as ne,o as re,r as ie,s as ae,u as oe}from"./with-widget-canvas-GYfvcJZz.js";import{n as se,r as p}from"./with-story-router-BEY8i5wb.js";import{Q as m,et as h}from"./use-site-day-06k3MTkH.js";import{c as ce,l as le,n as ue,t as de}from"./use-report-actions-Czcr4lsk.js";import{n as g,r as _,t as v}from"./use-stats-report-0k3WGy17.js";import{I as fe,L as pe}from"./fetch-stats-report-rows-CzIzPlWK.js";import{n as me}from"./safe-http-url-BRucu7rO.js";import{n as he,t as ge}from"./widget-state-CfL6jLCV.js";import{n as _e,r as ve}from"./context-CCSOLDMa.js";import{n as ye,t as be}from"./leaderboard-chart-CFO7R3jy.js";import{n as xe,t as Se}from"./leaderboard-skeleton-D9AEb03b.js";import{i as Ce,n as we,r as Te}from"./leaderboard-row-B3QLGf2D.js";import{n as Ee,t as De}from"./register-stats-mocks-Cbq-wK99.js";import{n as Oe,t as y}from"./force-stats-mock-state-DPNKvRZ9.js";import{n as ke,t as Ae}from"./use-no-views-empty-state-DZheCoCH.js";var b;function x(){return(x=e((()=>{l(),fe(),g(),b=v({queryFactory:pe,reportSlug:`file-downloads`,mergeComparisonRows:u,getOptions:_})})))()}var S,C,w;function T(){return(T=e((()=>{S=`_root_19tfr_1`,C=`_content_19tfr_9`,w={root:S,content:C}})))()}function je(e){return e.map((e,t)=>({id:`${t}-${e.href??e.label}`,...we({label:e.label,media:{kind:`none`},action:Ce({href:e.href,hasChildren:!1})}),currentValue:e.value,previousValue:e.previousValue}))}function Me(e){return e.map(e=>({label:e.shortLabel??String(e.label??``),value:e.downloads,previousValue:e.previousDownloads,href:me(e.link,{allowRelative:!0})??void 0}))}function Ne({rows:e=[],withComparison:n=!1}){return(0,D.jsx)(be,{data:je(e),withComparison:n,withOverlayLabel:!0,showLegend:!1,dataFormat:O,columns:{label:t(`Files`,`jetpack-premium-analytics-pkg`),metric:`downloads`}})}function Pe(){let{reportParams:e}=ve(),{primary:n,comparisonRows:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,refetch:c}=b(e,{maxRows:10}),l=(0,ee.useMemo)(()=>Me(r?.rows??[]),[r]),u=i,d=ke({isLoading:a,isError:s,isEmpty:l.length===0},t(`You don’t have downloads recorded yet.`,`jetpack-premium-analytics-pkg`));return ue({csv:{exporter:ce,status:{isLoading:a,isError:n.isError},rowCount:l.length}}),(0,D.jsx)(`div`,{className:w.content,children:(0,D.jsx)(ge,{isLoading:d.isLoading,isFetching:o,isError:l.length===0&&s,isEmpty:l.length===0,error:{description:t(`We couldn't load file downloads. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:t(`Retry`,`jetpack-premium-analytics-pkg`),onClick:c}]},empty:d.empty,renderLoading:(0,D.jsx)(Se,{rows:10}),children:(0,D.jsx)(Ne,{rows:l,withComparison:u})})})}function E({attributes:e={}}){return(0,D.jsx)(c,{attributes:e,children:(0,D.jsx)(`div`,{className:w.root,children:(0,D.jsx)(Pe,{})})})}var D,O;function k(){return(k=e((()=>{x(),i(),n(),le(),ye(),xe(),Te(),a(),he(),_e(),de(),Ae(),T(),D=r(),O={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{A=`jpa/file-downloads`,j=`jpa/download`,M=`Top downloaded`,N=`Most downloaded files on your site.`,P={content:`The files your visitors downloaded most often, sorted by number of downloads.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},F=`stats`,I=`framed`,L=[{id:`view-all`,label:`View all`,relevance:`high`,href:`admin.php?page=jetpack-premium-analytics-wp-admin&p=%2Freports%2Fdownloads`}],R={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I,actions:L}})))()}function B({withComparison:e}){return(0,H.jsx)(E,{attributes:{reportParams:m(e)}})}function V(e){return(0,H.jsx)(E,{attributes:{reportParams:m(!1,e)}})}function Fe({withComparison:e,...t}){return(0,H.jsx)(ne,{...t,widgetType:W,renderModule:U,renderComponent:E,attributes:{reportParams:m(e)}})}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),o(),De(),Oe(),oe(),se(),ae(),ie(),k(),z(),H=r(),s(),Ee(),U=`storybook/file-downloads`,W=re(R),G={title:`Packages/Premium Analytics/Widgets/FileDownloads`,component:E,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}},parameters:{docs:{description:{component:`The "File downloads" widget. Shows the most-downloaded files as a ranked leaderboard, using the global dashboard date range. Each row links to the file URL when available.`}}}},K={render:B,args:{withComparison:!1},decorators:[f,p]},q={render:B,args:{withComparison:!0},decorators:[f,p]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[f,p],beforeEach:()=>(y(`stats/file-downloads`,`loading`),()=>y(`stats/file-downloads`,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[f,p],beforeEach:()=>(y(`stats/file-downloads`,`error`),()=>y(`stats/file-downloads`,null))},X={render:()=>V(`last-365-days`),tags:[`!autodocs`],decorators:[f,p],beforeEach:()=>(y(`stats/file-downloads`,`empty`),()=>y(`stats/file-downloads`,null))},Z={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(Fe,{...e}),args:{...d,withComparison:!0},argTypes:{...te,withComparison:{control:`boolean`,description:`Include previous-period comparison report params and deltas.`}}},Q=[`Default`,`WithComparison`,`Loading`,`Error`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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