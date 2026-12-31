import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{t as a}from"./src-0D8xOub2.js";import{t as o}from"./stack-yGOB8b0K.js";import{d as s,n as c,r as l,u}from"./register-report-mocks-utRv4bWQ.js";import{g as d,h as f}from"./field-types-BQeEJqqZ.js";import{c as p,ct as m,d as h,i as g,lt as _,nt as ee,o as te,p as ne,r as re,rt as ie,s as ae,u as oe}from"./with-widget-canvas-BY9GXlxu.js";import{c as se,d as ce}from"./report-scope-Dle2snYc.js";import{lt as le,st as ue}from"./report-params-DdoMKHaS.js";import{i as de,n as fe,r as pe,t as me}from"./use-stats-edge-bot-requests-hhJnuw2P.js";import{n as he,t as ge}from"./describe-error-B-MjnTB8.js";import{n as _e,t as ve}from"./headline-count-format-C3cqMzyU.js";import{n as ye,t as be}from"./widget-state-DY3QiK4z.js";import{n as xe,r as Se}from"./context-CCSOLDMa.js";import{i as Ce,n as we,r as Te,t as Ee}from"./metric-tabs-chart-skeleton-ou4CfL4E.js";import{n as De,t as Oe}from"./register-stats-mocks-THtiHKyb.js";import{n as ke,t as v}from"./force-stats-mock-state-BCdvxKMW.js";var y,b;function x(){return(x=e((()=>{y=`_root_eyxqc_1`,b={root:y}})))()}function Ae(){return[{key:`crawl`,label:n(`Crawl requests`,`jetpack-premium-analytics-pkg`),read:e=>e.ai},{key:`blocked`,label:n(`Blocked`,`jetpack-premium-analytics-pkg`),read:e=>e.blocked},{key:`total`,label:n(`Total attempts`,`jetpack-premium-analytics-pkg`),read:e=>e.ai+e.blocked}]}function je(e){let t=se(e.from,e.to)<=C?`hour`:f(e.interval,ee),n=(0,S.useMemo)(()=>({...e,period:t}),[e,t]),r=de(n),i=!!e.company,{primary:a,timezone:o,isLoading:s,isFetching:c,isError:l,error:u,refetch:d}=fe(n,{enabled:i}),p=a.data,m=(0,S.useMemo)(()=>Ae().map(({key:e,label:t,read:n})=>({key:e,label:t,value:p?n(p.summary):null,current:(p?.data??[]).flatMap(e=>{let t=_(e.date_start,o),r=_(e.date_end,o);return t?[{date:t,endDate:r,value:n(e)}]:[]})})),[p,o]),h=l&&!p?.data.length,g=m.some(e=>(e.value??0)>0);return{metrics:m,period:t,isLoading:s,isFetching:c,isError:i&&h,isEmpty:!i||r||!s&&!g,hasCompany:i,isRangeTooLong:r,error:i&&h?u:null,refetch:d}}var S,C;function w(){return(w=e((()=>{ie(),d(),ce(),pe(),me(),m(),r(),S=t(),C=2})))()}function Me({chartType:e}){let{reportParams:t}=Se(),{metrics:r,period:i,isLoading:a,isFetching:s,isError:c,isEmpty:l,hasCompany:u,isRangeTooLong:d,error:f,refetch:p}=je(t),m;return u?d&&(m={description:n(`Requests are available for up to a year at a time. Choose a shorter period.`,`jetpack-premium-analytics-pkg`)}):m={description:n(`Open an AI company to see its requests here.`,`jetpack-premium-analytics-pkg`)},(0,E.jsx)(o,{direction:`column`,className:b.root,children:(0,E.jsx)(be,{isLoading:a,isFetching:s,isError:c,isEmpty:l,error:ge(f,{retryDescription:n(`We couldn't load this company's requests. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:p}),empty:m,renderLoading:(0,E.jsx)(Ee,{}),children:(0,E.jsx)(Te,{metrics:r,dataFormat:ve,chartType:e,groupLabel:n(`Request metric`,`jetpack-premium-analytics-pkg`),tickResolution:i})})})}function T({attributes:e={},setError:t}){return(0,E.jsx)(u,{attributes:e,setError:t,children:(0,E.jsx)(Me,{chartType:e.chartType??`line`})})}var E;function D(){return(D=e((()=>{a(),_e(),Ce(),we(),s(),ye(),he(),xe(),r(),x(),w(),E=i()})))()}var O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{O=`ai-traffic/ai-company-summary`,k=`jpa/chart-bar`,A=`Summary`,j=`One AI company's crawl requests, blocked requests and total attempts over the selected period.`,M={content:`The requests from this company's bots that your site served, the requests it blocked, and the two together as total attempts. Pick one to chart it over the selected period. The figures include requests from this company's search crawler, if it has one, because the same crawl supplies its AI.`},N=`traffic`,P=`framed`,F=[{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],I={name:O,icon:k,title:A,description:j,help:M,category:N,presentation:P,attributes:F}})))()}function R(e=`last-30-days`,t=!1){return{...ue(t,e),company:`openai`}}function z(e){return(0,B.jsx)(T,{attributes:{reportParams:R(e)}})}function Ne(e){return(0,B.jsx)(T,{...e})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{le(),h(),ae(),re(),c(),Oe(),ke(),D(),L(),B=i(),l(),De(),V=`storybook/ai-company-summary`,H=`stats/ua-queries`,U=te(I),W={title:`Packages/Premium Analytics/Widgets/AiCompanySummary`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`The "Summary" widget of the AI company page. Totals one company's served crawl requests, blocked requests and total attempts, and charts the one picked over the page date range.`}}}},G={render:()=>z(`last-30-days`),decorators:[g]},K={render:()=>(0,B.jsx)(T,{attributes:{reportParams:R(),chartType:`bar`}}),decorators:[g]},q={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(v(H,`loading`),()=>v(H,null))},J={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(v(H,`error`),()=>v(H,null))},Y={render:()=>z(`last-12-months`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(v(H,`error-retryable`),()=>v(H,null))},X={render:()=>z(`last-year`),tags:[`!autodocs`],decorators:[g],beforeEach:()=>(v(H,`empty`),()=>v(H,null))},Z={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(oe,{...e,widgetType:U,renderModule:V,renderComponent:Ne,attributes:{reportParams:R(`last-30-days`,!0)}}),args:{...p},argTypes:{...ne}},Q=[`Default`,`Bars`,`Loading`,`Error`,`ErrorRetryable`,`Empty`,`WidgetDashboardWithWidget`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => renderOnPreset('last-30-days'),
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <AiCompanySummaryRender attributes={{
    reportParams: companyParams(),
    chartType: 'bar'
  }} />,
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:`The chart type setting swaps the line for bars.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`A period in which the company sent no requests gets the shared "no results" state.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={RENDER_MODULE} renderComponent={DashboardRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: companyParams('last-30-days', true)
  }} />,
  args: {
    ...DEFAULT_WIDGET_DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Bars,G as Default,X as Empty,J as Error,Y as ErrorRetryable,q as Loading,Z as WidgetDashboardWithWidget,Q as __namedExportsOrder,W as default};