import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-DGkGpeFC.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-CKCoB65E.js";import{_ as u,c as d,d as f,f as p,i as m,l as ee,o as te,p as ne,r as re,s as ie,u as ae,v as oe}from"./with-widget-canvas-GYfvcJZz.js";import{Q as h,et as se}from"./use-site-day-06k3MTkH.js";import{i as ce,n as le}from"./use-stats-report-0k3WGy17.js";import{a as g,i as _,n as ue,r as de,s as fe,t as pe}from"./edge-window-BXL7ULNt.js";import{n as me,r as he,t as ge}from"./use-edge-scope-C0r4XQ-t.js";import{n as _e,t as ve}from"./describe-error-DsDtHj2-.js";import{n as ye,r as be}from"./context-CCSOLDMa.js";import{n as xe,t as Se}from"./leaderboard-YDCz6VbD.js";import{i as Ce,n as we}from"./ai-companies-DyEmsL46.js";import{n as Te,t as Ee}from"./register-stats-mocks-Cbq-wK99.js";import{n as De,t as v}from"./force-stats-mock-state-DPNKvRZ9.js";var y;function b(){return(b=e((()=>{_(),p(),y=e=>{let{start:t,end:n}=de(e);return ne({name:`bot-activity`,version:`1.1`,endpoint:`stats/ua-queries`,params:{template:`bot-activity`,start:t,end:n,table:t&&n?ue(t,n):void 0,...e.url?{url:e.url}:{},...pe(e)},sanitizer:`botActivity`,enabled:!!(t&&n)&&!g(e),windowEnd:e.to||null})}})))()}function Oe(e,t){let n=me(e),r=ce(y,fe(n.params),`bot-activity`,{...t,enabled:t?.enabled!==!1&&n.isReady,mergeComparisonRows:oe});return he(r,n)}function x(){return(x=e((()=>{u(),_(),b(),ge(),le()})))()}function ke(e){switch(e){case`ai_training`:return r(`AI training`,`jetpack-premium-analytics-pkg`);case`ai_search`:return r(`AI search`,`jetpack-premium-analytics-pkg`);case`ai_assistants_agents`:return r(`AI assistants & agents`,`jetpack-premium-analytics-pkg`);case`search_engines`:return r(`Search engines`,`jetpack-premium-analytics-pkg`);case`other_known`:return r(`Other known bots`,`jetpack-premium-analytics-pkg`);case`unidentified`:return r(`Unidentified bots`,`jetpack-premium-analytics-pkg`);default:return e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g,` `)}}function Ae(e){return e.map(e=>({id:e.key,label:ke(e.key),value:e.requests,previousValue:e.previousValue,childrenHaveComparison:e.botsHaveComparison,children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:we(t),value:t.requests,previousValue:t.previousValue}))}))}function S(){return(S=e((()=>{Ce(),i()})))()}var C,w;function T(){return(T=e((()=>{C=`_root_1lmof_1`,w={root:C}})))()}function je(e){return n(r(`View the bots in %s`,`jetpack-premium-analytics-pkg`),e.label)}function Me(){let{reportParams:e}=be(),{comparisonRows:t,hasComparison:n,isLoading:i,isFetching:a,isError:o,error:s,refetch:c}=Oe(e),l=g(e),u=l?void 0:t?.rows,d=(0,D.useMemo)(()=>Ae(u??[]),[u]),f=o&&!d.length,p=(0,D.useMemo)(()=>({label:r(`Bots`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]),m=(0,D.useMemo)(()=>({backLabel:r(`All groups`,`jetpack-premium-analytics-pkg`),rowAriaLabel:je}),[]);return(0,O.jsx)(`div`,{className:w.root,children:(0,O.jsx)(Se,{rows:d,status:{isLoading:i,isFetching:a,isError:f,hasComparison:n,refetch:c},error:f?ve(s,{retryDescription:r(`We couldn't load bot activity. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:c}):void 0,empty:l?{description:r(`Bot activity is available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:p,drillDown:m})})}function E({attributes:e={},setError:t}){return(0,O.jsx)(l,{attributes:e,setError:t,children:(0,O.jsx)(Me,{})})}var D,O;function k(){return(k=e((()=>{_(),x(),xe(),_e(),o(),ye(),i(),D=t(),S(),T(),O=a()})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`ai-traffic/bot-activity`,j=`jpa/category`,M=`Bot activity`,N=`The bots that requested your site, in six groups from AI training to unidentified bots.`,P={content:`Bot requests by group: AI training, AI search, AI assistants and agents, search engines, other known bots, and unidentified bots. Open a group to see the bots in it.`},F=`traffic`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z(e,t=!1){return(0,B.jsx)(E,{attributes:{reportParams:h(t,e)}})}function Ne(e){return(0,B.jsx)(E,{...e})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{se(),ae(),ie(),re(),s(),Ee(),De(),k(),R(),B=a(),c(),Te(),V=`storybook/bot-activity`,H=`stats/ua-queries`,U=te(L),W={title:`Packages/Premium Analytics/Widgets/Bot activity`,component:E,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Bot activity" widget of the AI tab. Ranks the bots that requested the site in six groups, from AI training to unidentified bots, over the dashboard date range; a group opens onto its bots. The groups and their order come from the bot-activity template; the widget only labels them.`}}}},G={render:()=>z(`last-30-days`),decorators:[m]},K={render:()=>z(`last-7-days`,!0),decorators:[m]},q={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`loading`),()=>v(H,null))},J={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`error`),()=>v(H,null))},Y={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`error-retryable`),()=>v(H,null))},X={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`empty`),()=>v(H,null))},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(ee,{...e,widgetType:U,renderModule:V,renderComponent:Ne,attributes:{reportParams:h(!0)}}),args:d,argTypes:f},Q=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days', true),
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`Each group and bot with its change from the previous period.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'loading');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error-retryable');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'empty');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: getDefaultQueryParams(true)
  }} />,
  args: DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
  argTypes: widgetDashboardWithWidgetArgTypes
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as Default,X as Empty,J as Error,Y as ErrorRetryable,q as Loading,Z as WidgetDashboardWithWidget,K as WithComparison,Q as __namedExportsOrder,W as default};