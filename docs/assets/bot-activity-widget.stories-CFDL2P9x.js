import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{d as n,n as r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{d as o,n as s,r as c,u as l}from"./register-report-mocks-n8QjDvuQ.js";import{b as u,c as d,d as f,h as p,i as m,m as ee,o as te,p as ne,r as re,s as ie,u as ae,y as oe}from"./with-widget-canvas-CGTYtz0V.js";import{lt as se,st as h}from"./report-params-CK38_Zv7.js";import{i as ce,n as le}from"./use-stats-report-DaWo7KvX.js";import{i as g,n as ue,r as _,t as de}from"./edge-window-DnMAMqok.js";import{n as fe,r as pe,t as me}from"./use-edge-scope-DBXRO35T.js";import{n as he,t as ge}from"./describe-error-ZQKJoaQ-.js";import{n as _e,r as ve}from"./context-CCSOLDMa.js";import{n as ye,t as be}from"./leaderboard-uFQnvcO2.js";import{i as xe,n as Se}from"./ai-companies-C_G2plv9.js";import{n as Ce,t as we}from"./register-stats-mocks-THtiHKyb.js";import{n as Te,t as v}from"./force-stats-mock-state-DV2tedLm.js";var y;function b(){return(b=e((()=>{_(),ee(),y=e=>{let{start:t,end:n}=ue(e);return p({name:`bot-activity`,version:`1.1`,endpoint:`stats/ua-queries`,params:{template:`bot-activity`,start:t,end:n,...e.url?{url:e.url}:{},...de(e)},sanitizer:`botActivity`,enabled:!!(t&&n)&&!g(e),windowEnd:e.to||null})}})))()}function Ee(e,t){let n=fe(e),r=ce(y,n.params,`bot-activity`,{...t,enabled:t?.enabled!==!1&&n.isReady,mergeComparisonRows:u});return pe(r,n)}function x(){return(x=e((()=>{oe(),b(),me(),le(),_()})))()}function De(e){switch(e){case`ai_training`:return r(`AI training`,`jetpack-premium-analytics-pkg`);case`ai_search`:return r(`AI search`,`jetpack-premium-analytics-pkg`);case`ai_assistants_agents`:return r(`AI assistants & agents`,`jetpack-premium-analytics-pkg`);case`search_engines`:return r(`Search engines`,`jetpack-premium-analytics-pkg`);case`other_known`:return r(`Identified bots`,`jetpack-premium-analytics-pkg`);case`unidentified`:return r(`Unidentified bots`,`jetpack-premium-analytics-pkg`);default:return e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g,` `)}}function Oe(e){return{id:e.key,label:De(e.key),value:e.requests,previousValue:e.previousValue,childrenHaveComparison:e.botsHaveComparison,children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:Se(t),value:t.requests,previousValue:t.previousValue}))}}function S(e,t,n){if(!n.length)return[];let r=e=>e.reduce((e,t)=>e+t,0),i=n.some(e=>e.previousValue!==void 0);return[{id:`section/${e}`,label:t,value:r(n.map(e=>e.requests)),previousValue:i?r(n.map(e=>e.previousValue??0)):void 0,heading:!0},...[...n].sort((e,t)=>t.requests-e.requests).map(Oe)]}function ke(e){let t=e=>e.key.startsWith(`ai_`);return[...S(`ai`,r(`AI`,`jetpack-premium-analytics-pkg`),e.filter(t)),...S(`other`,r(`Other`,`jetpack-premium-analytics-pkg`),e.filter(e=>!t(e)))]}function C(){return(C=e((()=>{xe(),i()})))()}var w,T;function Ae(){return(Ae=e((()=>{w=`_root_1lmof_1`,T={root:w}})))()}function je(e){return n(r(`View the bots in %s`,`jetpack-premium-analytics-pkg`),e.label)}function Me(){let{reportParams:e}=ve(),{comparisonRows:t,hasComparison:n,isLoading:i,isFetching:a,isError:o,error:s,refetch:c}=Ee(e),l=g(e),u=l?void 0:t?.rows,d=(0,D.useMemo)(()=>ke(u??[]),[u]),f=o&&!d.length,p=(0,D.useMemo)(()=>({label:r(`Bots`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]),m=(0,D.useMemo)(()=>({backLabel:r(`All groups`,`jetpack-premium-analytics-pkg`),rowAriaLabel:je}),[]);return(0,O.jsx)(`div`,{className:T.root,children:(0,O.jsx)(be,{rows:d,status:{isLoading:i,isFetching:a,isError:f,hasComparison:n,refetch:c},error:f?ge(s,{retryDescription:r(`We couldn't load bot activity. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:c}):void 0,empty:l?{description:r(`Bot activity is available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:p,drillDown:m})})}function E({attributes:e={},setError:t}){return(0,O.jsx)(l,{attributes:e,setError:t,children:(0,O.jsx)(Me,{})})}var D,O;function k(){return(k=e((()=>{_(),x(),ye(),he(),o(),_e(),i(),D=t(),C(),Ae(),O=a()})))()}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=`ai-traffic/bot-activity`,j=`jpa/category`,M=`Bot activity`,N=`The bots that requested your site, with AI bots in a section of their own.`,P={content:`Bot requests in two sections. AI covers AI search, AI assistants and agents, and AI training; Other covers identified bots, search engines and unidentified bots. Open a group to see the bots in it. Requests the edge couldn't classify as people or bots aren't counted.`},F=`traffic`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}})))()}function z(e,t=!1){return(0,B.jsx)(E,{attributes:{reportParams:h(t,e)}})}function Ne(e){return(0,B.jsx)(E,{...e})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{se(),f(),ie(),re(),s(),we(),Te(),k(),R(),B=a(),c(),Ce(),V=`storybook/bot-activity`,H=`stats/ua-queries`,U=te(L),W={title:`Packages/Premium Analytics/Widgets/Bot activity`,component:E,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Bot activity" widget of the AI tab. Ranks the bots that requested the site over the dashboard date range, in an AI section and an Other section, each headed by its total and listing its groups by requests; a group opens onto its bots. The groups come from the bot-activity template; the widget labels and sections them.`}}}},G={render:()=>z(`last-30-days`),decorators:[m]},K={render:()=>z(`last-7-days`,!0),decorators:[m]},q={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`loading`),()=>v(H,null))},J={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`error`),()=>v(H,null))},Y={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`error-retryable`),()=>v(H,null))},X={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[m],beforeEach:()=>(v(H,`empty`),()=>v(H,null))},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(ae,{...e,widgetType:U,renderModule:V,renderComponent:Ne,attributes:{reportParams:h(!0)}}),args:d,argTypes:ne},Q=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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