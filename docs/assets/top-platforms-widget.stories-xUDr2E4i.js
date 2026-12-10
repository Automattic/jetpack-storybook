import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{d as a,n as o,r as s,u as c}from"./register-report-mocks-CKCoB65E.js";import{c as l,d as u,i as d,l as f,o as p,r as ee,s as te,u as ne}from"./with-widget-canvas-GYfvcJZz.js";import{Q as re,et as ie}from"./use-site-day-06k3MTkH.js";import{n as ae,t as oe}from"./use-report-actions-Czcr4lsk.js";import{i as se,r as ce,t as le}from"./format-display-label-BX9ETY-n.js";import{n as ue,t as de}from"./describe-error-DsDtHj2-.js";import{n as fe,t as pe}from"./widget-state-CfL6jLCV.js";import{n as me,r as he}from"./context-CCSOLDMa.js";import{n as ge,t as _e}from"./leaderboard-chart-CFO7R3jy.js";import{n as ve,t as ye}from"./leaderboard-skeleton-D9AEb03b.js";import{n as be,r as xe}from"./leaderboard-row-B3QLGf2D.js";import{n as Se,t as Ce}from"./register-stats-mocks-Cbq-wK99.js";import{n as we,t as m}from"./force-stats-mock-state-DPNKvRZ9.js";import{n as Te,t as Ee}from"./use-no-views-empty-state-DZheCoCH.js";var h,g,_;function v(){return(v=e((()=>{h=`_root_19tfr_1`,g=`_content_19tfr_9`,_={root:h,content:g}})))()}function De(e,t){let n=String(e.label??``);return{key:n,label:le(n,t===`browser`?y:b),views:e.value,previousViews:e.previousValue}}function Oe({reportParams:e,max:t,deviceProperty:n}){let r={...e,deviceProperty:n},{primary:i,comparisonRows:a,hasComparison:o,isLoading:s,isFetching:c,isError:l,error:u,refetch:d}=se(r,{maxRows:t}),f=(a?.rows??[]).map(e=>De(e,n)),p=f.length===0&&l;return{data:f,hasComparison:o,isLoading:s,isFetching:c,isError:p,csvIsError:i.isError,csvIsPlaceholderData:i.isPlaceholderData,error:p?u:null,refetch:d}}var y,b;function x(){return(x=e((()=>{r(),ce(),y={chrome:n(`Chrome`,`jetpack-premium-analytics-pkg`),safari:n(`Safari`,`jetpack-premium-analytics-pkg`),firefox:n(`Firefox`,`jetpack-premium-analytics-pkg`),edge:n(`Edge`,`jetpack-premium-analytics-pkg`),opera:n(`Opera`,`jetpack-premium-analytics-pkg`),samsung:n(`Samsung Internet`,`jetpack-premium-analytics-pkg`),ie:n(`IE`,`jetpack-premium-analytics-pkg`),yandex:n(`Yandex`,`jetpack-premium-analytics-pkg`),miui:n(`Mi Browser`,`jetpack-premium-analytics-pkg`),other:n(`Other`,`jetpack-premium-analytics-pkg`)},b={windows:n(`Windows`,`jetpack-premium-analytics-pkg`),mac:n(`macOS`,`jetpack-premium-analytics-pkg`),android:n(`Android`,`jetpack-premium-analytics-pkg`),linux:n(`Linux`,`jetpack-premium-analytics-pkg`),ios:n(`iOS`,`jetpack-premium-analytics-pkg`),ipad:n(`iPad`,`jetpack-premium-analytics-pkg`),iphone:n(`iPhone`,`jetpack-premium-analytics-pkg`),ipados:n(`iPadOS`,`jetpack-premium-analytics-pkg`),macos:n(`macOS`,`jetpack-premium-analytics-pkg`),chrome:n(`Chrome OS`,`jetpack-premium-analytics-pkg`),android_tablet:n(`Android Tablet`,`jetpack-premium-analytics-pkg`),other:n(`Other`,`jetpack-premium-analytics-pkg`)}})))()}function ke({platformDimension:e}){let{reportParams:t}=he(),{data:r,hasComparison:i,isLoading:a,isFetching:o,isError:s,csvIsError:c,csvIsPlaceholderData:l,error:u,refetch:d}=Oe({reportParams:t,max:10,deviceProperty:e}),f=Te({isLoading:a,isError:s,isEmpty:r.length===0},n(`You don’t have platforms recorded yet.`,`jetpack-premium-analytics-pkg`)),p=e===`platform`,ee=(0,C.useMemo)(()=>[{label:n(p?`Operating system`:`Browser`,`jetpack-premium-analytics-pkg`),getValue:e=>e.label},{label:n(`Views`,`jetpack-premium-analytics-pkg`),getValue:e=>e.views}],[p]);ae({csv:{rows:r,columns:ee,filenamePrefix:p?`top-operating-systems`:`top-browsers`,hasDateRange:!0,status:{isLoading:a,isError:c,isPlaceholderData:l}}});let te=r.map((e,t)=>({id:`${t}-${e.key}`,...be({label:e.label,media:{kind:`none`},action:{kind:`static`}}),currentValue:e.views,previousValue:e.previousViews}));return(0,w.jsx)(`div`,{className:_.content,children:(0,w.jsx)(pe,{isLoading:f.isLoading,isFetching:o,isError:s,isEmpty:r.length===0,error:de(u,{retryDescription:n(`We couldn't load platform data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:d}),empty:f.empty,renderLoading:(0,w.jsx)(ye,{rows:10}),children:(0,w.jsx)(_e,{data:te,withComparison:i,withOverlayLabel:!0,showLegend:!1,dataFormat:T,columns:{label:n(e===`platform`?`Operating systems`:`Browsers`,`jetpack-premium-analytics-pkg`),metric:`views`}})})})}function S({attributes:e}){let t=e?.platformDimension??`browser`;return(0,w.jsx)(c,{attributes:e,children:(0,w.jsx)(`div`,{className:_.root,children:(0,w.jsx)(ke,{platformDimension:t})})})}var C,w,T;function E(){return(E=e((()=>{r(),ue(),ge(),ve(),xe(),a(),fe(),oe(),me(),C=t(),Ee(),v(),x(),w=i(),T={type:`number`,options:{useMultipliers:!0,decimals:0}}})))()}var D;function O(){return(O=e((()=>{D={example:{attributes:{platformDimension:`browser`}}}})))()}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{k=`jpa/top-platforms`,A=`jpa/desktop`,j=`Top platforms`,M=`Top browsers and operating systems your visitors use.`,N={content:`A breakdown of the operating systems and browsers your visitors used, sorted by views.`,links:[{label:`Learn more`,href:`https://jetpack.com/support/jetpack-stats/`}]},P=`traffic`,F=`framed`,I=[{id:`platformDimension`,type:`jpa/toggle-group`,label:`View by`,relevance:`high`,elements:[{value:`browser`,label:`Browser`},{value:`platform`,label:`OS`}]}],L={name:k,icon:A,title:j,description:M,help:N,category:P,presentation:F,attributes:I}})))()}function z({withComparison:e,platformDimension:t}){return{platformDimension:t,reportParams:re(e)}}function B(e){return(0,H.jsx)(S,{attributes:z(e)})}function V(e){return(0,H.jsx)(S,{attributes:{platformDimension:`browser`,reportParams:re(!1,e)}})}function Ae(e){return(0,H.jsx)(S,{...e})}function je({withComparison:e,platformDimension:t,...n}){return(0,H.jsx)(f,{...n,widgetType:W,renderModule:U,renderComponent:Ae,attributes:z({withComparison:e,platformDimension:t})})}var H,U,W,Me,G,K,q,J,Y,X,Z,Q,Ne;function $(){return($=e((()=>{ie(),ne(),te(),ee(),o(),Ce(),we(),E(),O(),R(),H=i(),s(),Se(),U=`storybook/top-platforms`,W=p(L,D),Me={title:`Packages/Premium Analytics/Widgets/TopPlatforms`,component:S,tags:[`autodocs`],argTypes:{withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},platformDimension:{control:`radio`,options:[`browser`,`platform`],description:`The "View by" toolbar attribute rendered by the widget host.`}},parameters:{docs:{description:{component:"The \"Top Platforms\" widget. Shows browser and OS breakdown as a ranked leaderboard. The active dimension is the `platformDimension` attribute (`relevance: 'high'`), exposed as a control by the widget host."}}}},G={render:B,args:{withComparison:!1,platformDimension:`browser`},decorators:[d]},K={render:B,args:{withComparison:!0,platformDimension:`browser`},decorators:[d]},q={render:B,args:{withComparison:!1,platformDimension:`platform`},decorators:[d]},J={render:()=>V(`last-90-days`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(m(`stats/devices`,`loading`),()=>m(`stats/devices`,null))},Y={render:()=>V(`last-7-days`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(m(`stats/devices`,`error`),()=>m(`stats/devices`,null))},X={render:()=>V(`last-12-months`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(m(`stats/devices`,`error-retryable`),()=>m(`stats/devices`,null))},Z={render:()=>V(`last-year`),tags:[`!autodocs`],decorators:[d],beforeEach:()=>(m(`stats/devices`,`empty`),()=>m(`stats/devices`,null))},Q={tags:[`widget-dashboard`],render:e=>(0,H.jsx)(je,{...e}),args:{...l,withComparison:!0,platformDimension:`browser`},argTypes:{...u,withComparison:{control:`boolean`,description:`Include previous-period comparison report params.`},platformDimension:{control:`radio`,options:[`browser`,`platform`],description:`The "View by" toolbar attribute rendered by the widget host.`}}},Ne=[`Default`,`WithComparison`,`ByOS`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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