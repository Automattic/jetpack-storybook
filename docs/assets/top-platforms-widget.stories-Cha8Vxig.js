import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,n as o,r as s,u as c}from"./register-report-mocks-utRv4bWQ.js";import{c as l,d as u,i as d,o as f,p,r as ee,s as te,u as ne}from"./with-widget-canvas-BY9GXlxu.js";import{lt as re,st as m}from"./report-params-DdoMKHaS.js";import{n as ie,t as ae}from"./use-report-actions-CL7RYkMv.js";import{i as oe,r as se,t as ce}from"./format-display-label-CdQI14MM.js";import{n as le,t as ue}from"./describe-error-B-MjnTB8.js";import{n as de,t as fe}from"./widget-state-DY3QiK4z.js";import{n as pe,r as me}from"./context-CCSOLDMa.js";import{n as he,t as ge}from"./leaderboard-chart-CGWCUOLe.js";import{n as _e,t as ve}from"./leaderboard-skeleton-BaChyxE6.js";import{n as ye,r as be}from"./leaderboard-row-TerWTKB_.js";import{n as xe,t as Se}from"./register-stats-mocks-THtiHKyb.js";import{n as Ce,t as h}from"./force-stats-mock-state-BCdvxKMW.js";import{n as we,t as Te}from"./use-no-views-empty-state-D_8AwFn1.js";var g,_,v;function y(){return(y=e((()=>{g=`_root_19tfr_1`,_=`_content_19tfr_9`,v={root:g,content:_}})))()}function Ee(e,t){let n=String(e.label??``);return{key:n,label:ce(n,t===`browser`?b:x),views:e.value,previousViews:e.previousValue}}function De({reportParams:e,max:t,deviceProperty:n}){let r={...e,deviceProperty:n},{primary:i,comparisonRows:a,hasComparison:o,isLoading:s,isFetching:c,isError:l,error:u,refetch:d}=oe(r,{maxRows:t}),f=(a?.rows??[]).map(e=>Ee(e,n)),p=f.length===0&&l;return{data:f,hasComparison:o,isLoading:s,isFetching:c,isError:p,csvIsError:i.isError,csvIsPlaceholderData:i.isPlaceholderData,error:p?u:null,refetch:d}}var b,x;function S(){return(S=e((()=>{r(),se(),b={chrome:n(`Chrome`,`jetpack-premium-analytics-pkg`),safari:n(`Safari`,`jetpack-premium-analytics-pkg`),firefox:n(`Firefox`,`jetpack-premium-analytics-pkg`),edge:n(`Edge`,`jetpack-premium-analytics-pkg`),opera:n(`Opera`,`jetpack-premium-analytics-pkg`),samsung:n(`Samsung Internet`,`jetpack-premium-analytics-pkg`),ie:n(`IE`,`jetpack-premium-analytics-pkg`),yandex:n(`Yandex`,`jetpack-premium-analytics-pkg`),miui:n(`Mi Browser`,`jetpack-premium-analytics-pkg`),other:n(`Other`,`jetpack-premium-analytics-pkg`)},x={windows:n(`Windows`,`jetpack-premium-analytics-pkg`),mac:n(`macOS`,`jetpack-premium-analytics-pkg`),android:n(`Android`,`jetpack-premium-analytics-pkg`),linux:n(`Linux`,`jetpack-premium-analytics-pkg`),ios:n(`iOS`,`jetpack-premium-analytics-pkg`),ipad:n(`iPad`,`jetpack-premium-analytics-pkg`),iphone:n(`iPhone`,`jetpack-premium-analytics-pkg`),ipados:n(`iPadOS`,`jetpack-premium-analytics-pkg`),macos:n(`macOS`,`jetpack-premium-analytics-pkg`),chrome:n(`Chrome OS`,`jetpack-premium-analytics-pkg`),android_tablet:n(`Android Tablet`,`jetpack-premium-analytics-pkg`),other:n(`Other`,`jetpack-premium-analytics-pkg`)}})))()}function Oe({platformDimension:e}){let{reportParams:t}=me(),{data:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,csvIsError:c,csvIsPlaceholderData:l,error:u,refetch:d}=De({reportParams:t,max:10,deviceProperty:e}),f=we({isLoading:a,isError:s,isEmpty:r.length===0},n(`You don’t have platforms recorded yet.`,`jetpack-premium-analytics-pkg`)),p=e===`platform`,ee=(0,w.useMemo)(()=>[{label:n(p?`Operating system`:`Browser`,`jetpack-premium-analytics-pkg`),getValue:e=>e.label},{label:n(`Views`,`jetpack-premium-analytics-pkg`),getValue:e=>e.views}],[p]);ie({csv:{rows:r,columns:ee,filenamePrefix:p?`top-operating-systems`:`top-browsers`,hasDateRange:!0,status:{isLoading:a,isError:c,isPlaceholderData:l}}});let te=r.map((e,t)=>({id:`${t}-${e.key}`,...ye({label:e.label,media:{kind:`none`},action:{kind:`static`}}),currentValue:e.views,previousValue:e.previousViews}));return(0,T.jsx)(`div`,{className:v.content,children:(0,T.jsx)(fe,{isLoading:f.isLoading,isFetching:o,isError:s,isEmpty:r.length===0,error:ue(u,{retryDescription:n(`We couldn't load platform data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:f.empty,renderLoading:(0,T.jsx)(ve,{rows:10}),children:(0,T.jsx)(ge,{data:te,withComparison:i,withOverlayLabel:!0,showLegend:!1,dataFormat:E,columns:{label:n(e===`platform`?`Operating systems`:`Browsers`,`jetpack-premium-analytics-pkg`),metric:`views`}})})})}function C({attributes:e}){let t=e?.platformDimension??`browser`;return(0,T.jsx)(c,{attributes:e,locksBeforeHistoryWindow:!0,children:(0,T.jsx)(`div`,{className:v.root,children:(0,T.jsx)(Oe,{platformDimension:t})})})}var w,T,E;function D(){return(D=e((()=>{r(),le(),he(),_e(),be(),a(),de(),ae(),pe(),w=t(),Te(),y(),S(),T=i(),E={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var O;function k(){return(k=e((()=>{O={example:{attributes:{platformDimension:`browser`}}}})))()}var A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{A=`jpa/top-platforms`,j=`jpa/desktop`,M=`Top platforms`,N=`Top browsers and operating systems your visitors use.`,P={content:`A breakdown of the operating systems and browsers your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},F=`traffic`,I=`framed`,L=[{id:`platformDimension`,type:`jpa/toggle-group`,label:`View by`,relevance:`high`,elements:[{value:`browser`,label:`Browser`},{value:`platform`,label:`OS`}]}],R={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I,attributes:L}})))()}function B({withComparison:e,platformDimension:t}){return{platformDimension:t,reportParams:m(e)}}function V(e){return(0,U.jsx)(C,{attributes:B(e)})}function H(e){return(0,U.jsx)(C,{attributes:{platformDimension:`browser`,reportParams:m(!1,e)}})}function ke(e){return(0,U.jsx)(C,{...e})}function Ae({withComparison:e,platformDimension:t,...n}){return(0,U.jsx)(ne,{...n,widgetType:je,renderModule:W,renderComponent:ke,attributes:B({withComparison:e,platformDimension:t})})}var U,W,je,Me,G,K,q,J,Y,X,Z,Q,Ne;function $(){return($=e((()=>{re(),u(),te(),ee(),o(),Se(),Ce(),D(),k(),z(),U=i(),s(),xe(),W=`storybook/top-platforms`,je=f(R,O),Me={title:`Packages/Premium Analytics/Widgets/TopPlatforms`,component:C,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},platformDimension:{control:`radio`,options:[`browser`,`platform`],description:`The "View by" toolbar attribute rendered by the widget host.`}},parameters:{docs:{description:{component:"The \"Top Platforms\" widget. Shows browser and OS breakdown as a ranked leaderboard. The active dimension is the `platformDimension` attribute (`relevance: 'high'`), exposed as a control by the widget host."}}}},G={render:V,args:{withComparison:!1,platformDimension:`browser`},decorators:[d]},K={render:V,args:{withComparison:!0,platformDimension:`browser`},decorators:[d]},q={render:V,args:{withComparison:!1,platformDimension:`platform`},decorators:[d]},J={render:()=>H(`last-90-days`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(h(`stats/devices`,`loading`),()=>h(`stats/devices`,null))},Y={render:()=>H(`last-7-days`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(h(`stats/devices`,`error`),()=>h(`stats/devices`,null))},X={render:()=>H(`last-12-months`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(h(`stats/devices`,`error-retryable`),()=>h(`stats/devices`,null))},Z={render:()=>H(`last-year`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(h(`stats/devices`,`empty`),()=>h(`stats/devices`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,U.jsx)(Ae,{...e}),args:{...l,withComparison:!0,platformDimension:`browser`},argTypes:{...p,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},platformDimension:{control:`radio`,options:[`browser`,`platform`],description:`The "View by" toolbar attribute rendered by the widget host.`}}},Ne=[`Default`,`WithComparison`,`ByOS`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderTopPlatformsWidget,
  args: {
    withComparison: false,
    platformDimension: 'browser'
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTopPlatformsWidget,
  args: {
    withComparison: true,
    platformDimension: 'browser'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTopPlatformsWidget,
  args: {
    withComparison: false,
    platformDimension: 'platform'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPlatformsOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices', 'loading');
    return () => forceStatsMockState('stats/devices', null);
  }
}`,...J.parameters?.docs?.source},description:{story:`First load: the fetch is in flight, so the widget shows its loading state. The
mock is forced to never resolve for the duration of this story.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPlatformsOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices', 'error');
    return () => forceStatsMockState('stats/devices', null);
  }
}`,...Y.parameters?.docs?.source},description:{story:`The fetch failed with a permission-gated 403: the widget shows the neutral
"You don't have access to this data." copy and no Retry action, since a
permission gate is deterministic and retrying cannot clear it.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPlatformsOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices', 'error-retryable');
    return () => forceStatsMockState('stats/devices', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed in a way that can heal — the proxy's \`no_connection\` 403: the
widget shows its retryable copy with a Retry action, which re-runs the query
(still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderTopPlatformsOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState('stats/devices', 'empty');
    return () => forceStatsMockState('stats/devices', null);
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no rows: the widget shows the generic empty state.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <TopPlatformsDashboardStory {...args} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
    withComparison: true,
    platformDimension: 'browser'
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean',
      description: 'Include previous-period comparison report params.'
    },
    platformDimension: {
      control: 'radio',
      options: ['browser', 'platform'],
      description: 'The "View by" toolbar attribute rendered by the widget host.'
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{q as ByOS,G as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,K as WithComparison,Ne as __namedExportsOrder,Me as default};