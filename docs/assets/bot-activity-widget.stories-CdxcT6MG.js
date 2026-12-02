import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{b as r,n as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{St as ee,er as s,mt as te,t as c}from"./src-BpypvCut.js";import{B as l,K as ne,Xt as u}from"./charts-provider-DIgchldu.js";import{J as re,i as d}from"./with-story-router-DAKSYx7U.js";import{n as f,r as p}from"./register-report-mocks-QIWJoSRf.js";import{c as m,d as h,i as g,l as ie,o as ae,r as oe,s as se,u as ce}from"./with-widget-canvas-Dphyo2k7.js";import{n as _,t as v}from"./register-stats-mocks-DHYX95th.js";import{n as y,t as b}from"./force-stats-mock-state-B--aLOdy.js";function x(e){switch(e){case`ai_training`:return i(`AI training`,`jetpack-premium-analytics-pkg`);case`ai_search`:return i(`AI search`,`jetpack-premium-analytics-pkg`);case`ai_assistants_agents`:return i(`AI assistants & agents`,`jetpack-premium-analytics-pkg`);case`search_engines`:return i(`Search engines`,`jetpack-premium-analytics-pkg`);case`other_known`:return i(`Other known bots`,`jetpack-premium-analytics-pkg`);case`unidentified`:return i(`Unidentified bots`,`jetpack-premium-analytics-pkg`);default:return e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g,` `)}}function S(e){return e.map(e=>({id:e.key,label:x(e.key),value:e.requests,previousValue:e.previousValue,childrenHaveComparison:e.botsHaveComparison,children:e.bots.map(t=>({id:`${e.key}/${t.name}`,label:t.name===`Unknown`?i(`Unnamed bots`,`jetpack-premium-analytics-pkg`):t.name,value:t.requests,previousValue:t.previousValue}))}))}var C=e((()=>{c(),a()})),w,T,E=e((()=>{w=`_root_1lmof_1`,T={root:w}}));function le(e){return r(i(`View the bots in %s`,`jetpack-premium-analytics-pkg`),e.label)}function ue(){let{reportParams:e}=ne(),{comparisonRows:t,hasComparison:n,isLoading:r,isFetching:a,isError:o,error:s,refetch:c}=te(e),l=ee(e),d=l?void 0:t?.rows,f=(0,O.useMemo)(()=>S(d??[]),[d]),p=o&&!f.length,m=(0,O.useMemo)(()=>({label:i(`Bots`,`jetpack-premium-analytics-pkg`),metric:`crawl-requests`}),[]),h=(0,O.useMemo)(()=>({backLabel:i(`All groups`,`jetpack-premium-analytics-pkg`),rowAriaLabel:le}),[]);return(0,k.jsx)(`div`,{className:T.root,children:(0,k.jsx)(re,{rows:f,status:{isLoading:r,isFetching:a,isError:p,hasComparison:n,refetch:c},error:p?u(s,{retryDescription:i(`We couldn't load bot activity. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:c}):void 0,empty:l?{description:i(`Bot activity is available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}:void 0,columns:m,drillDown:h})})}function D({attributes:e={},setError:t}){return(0,k.jsx)(l,{attributes:e,setError:t,children:(0,k.jsx)(ue,{})})}var O,k,de=e((()=>{c(),d(),a(),O=t(n(),1),C(),E(),k=o()})),A,j,M,N,P,F,I,L,R=e((()=>{A=`ai-traffic/bot-activity`,j=`jpa/category`,M=`Bot activity`,N=`The bots that requested your site, in six groups from AI training to unidentified bots.`,P={content:`Bot requests by group: AI training, AI search, AI assistants and agents, search engines, other known bots, and unidentified bots. Open a group to see the bots in it.`},F=`traffic`,I=`framed`,L={name:A,icon:j,title:M,description:N,help:P,category:F,presentation:I}}));function z(e,t=!1){return(0,V.jsx)(D,{attributes:{reportParams:s(t,e)}})}function B(e){return(0,V.jsx)(D,{...e})}var V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{c(),ce(),se(),oe(),f(),v(),y(),de(),R(),V=o(),p(),_(),H=`storybook/bot-activity`,U=`stats/ua-queries`,W=ae(L),G={title:`Packages/Premium Analytics/Widgets/Bot activity`,component:D,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Bot activity" widget of the AI tab. Ranks the bots that requested the site in six groups, from AI training to unidentified bots, over the dashboard date range; a group opens onto its bots. The groups and their order come from the bot-activity template; the widget only labels them.`}}}},K={render:()=>z(`last-30-days`),decorators:[g]},q={render:()=>z(`last-7-days`,!0),decorators:[g]},J={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(b(U,`loading`),()=>b(U,null))},Y={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(b(U,`error`),()=>b(U,null))},X={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(b(U,`error-retryable`),()=>b(U,null))},Z={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(b(U,`empty`),()=>b(U,null))},Q={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(ie,{...e,widgetType:W,renderModule:H,renderComponent:B,attributes:{reportParams:s(!0)}}),args:m,argTypes:h},$=[`Default`,`WithComparison`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days', true),
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`Each group and bot with its change from the previous period.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'loading');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-12-months'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'error-retryable');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-year'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    forceStatsMockState(ENDPOINT, 'empty');
    return () => forceStatsMockState(ENDPOINT, null);
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: getDefaultQueryParams(true)
  }} />,
  args: DEFAULT_WIDGET_DASHBOARD_STORY_ARGS,
  argTypes: widgetDashboardWithWidgetArgTypes
}`,...Q.parameters?.docs?.source}}}}))();export{K as Default,Z as Empty,Y as Error,X as ErrorRetryable,J as Loading,Q as WidgetDashboardWithWidget,q as WithComparison,$ as __namedExportsOrder,G as default};