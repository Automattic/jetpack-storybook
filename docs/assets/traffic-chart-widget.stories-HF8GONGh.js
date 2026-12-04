import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,r as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{Sn as l,n as u,wr as d}from"./build-module-fGJdxLaO.js";import{Cn as f,Q as p,j as m,t as h}from"./date-fns-BUjRnB2M.js";import{o as g,r as _,t as v}from"./src-BgnB_EuX.js";import{Rt as y,f as b,gr as x,hr as S,mr as C,t as w,tr as T}from"./src-BddXNTE8.js";import{_ as E,m as D,t as O}from"./src-CFLkDNMV.js";import{t as k}from"./src-BDW6pd6F.js";import{t as ee}from"./chart-empty-state-B3t4H6Dh.js";import{At as te,R as ne,Ut as re,W as ie,Wt as ae,m as oe,q as se,qt as ce}from"./charts-provider-kvxzLdfs.js";import{r as le,t as ue}from"./metric-tabs-chart-skeleton-DKOmZiY_.js";import{t as de}from"./widget-state-DzXvdAfB.js";import{n as fe,o as pe,r as me,s as A}from"./register-report-mocks-BesnyWXp.js";import{n as he,r as ge}from"./with-story-router-35Qg_Hju.js";import{n as _e,r as ve,t as ye}from"./src-BCLjPmCD.js";import{c as be,d as xe,i as j,l as Se,o as Ce,r as we,s as Te,u as Ee}from"./with-widget-canvas-BczGCF_X.js";import{n as De,t as Oe}from"./force-stats-mock-state-NkKOblu_.js";import{n as ke,t as Ae}from"./use-previous-period-shown-DU9VDtms.js";import{n as je,r as Me,t as Ne}from"./with-site-time-zone-Bh39N5LR.js";import{n as Pe,t as Fe}from"./use-no-published-posts-CMBT7b-M.js";import{n as Ie,t as Le}from"./with-story-period-host-Gz3T3CtF.js";function Re(e,t){let n=e.from??``,i=e.to??``;return S(e.preset,n,i).includes(`hour`)||x(n,i)>ze?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:r(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var ze,Be=e((()=>{w(),a(),ze=366})),Ve,He,Ue=e((()=>{Ve=`_root_sp1nf_1`,He={root:Ve}}));function We(e,t){let n=e[t];return typeof n==`number`?n:void 0}function M(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>E(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=E(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function Ge(e){let t=We(e,`views`),n=We(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function Ke(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function qe(e,t,n,r){if(!r)return n;let i=[];return ce(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function Je(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function Ye(e,t,n,i){return[{label:r(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:l,dataFormat:Xe,currentReport:e.views,current:M(e.views,t,Ge),comparisonReport:n?.views,valueOf:Ge,isCount:!1},{label:r(`Posts published`,`jetpack-premium-analytics-pkg`),icon:d,countLabel:Ze,currentReport:e.posts,current:M(e.posts,t,Ke),comparisonReport:n?.posts,valueOf:Ke,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?M(c,t,l,qe(o,c,s.dates,i)).points:[],f=u?Je(s.points,d):s.points,p=u?Je(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var Xe,Ze,Qe=e((()=>{O(),k(),a(),u(),Xe={type:`average`},Ze=e=>i(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)}));function $e(){let e=g()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function et(){let e=$e();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function tt(e){let t=$e();if(t)try{window.localStorage.setItem(t,e)}catch{}}var nt=e((()=>{v()}));function N(){return et()??`bar`}var P,rt,it,at,F=e((()=>{a(),ye(),Be(),nt(),P=[`hour`,`day`,`week`,`month`,`quarter`,`year`],rt=[{id:`views`,label:r(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:r(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:r(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:r(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],it={..._e((e,t)=>Re(e,t.chartType??N())),elements:ve(P)},at={attributes:[it,{id:`chartType`,getValue:({item:e})=>e.chartType??N(),setValue:({value:e})=>(tt(e),{chartType:e})}],example:{attributes:{}}}}));function ot(e){let t=D(e.from),n=D(e.to);return m(t,f(t))&&m(n,p(n))}function I(e,t,n){return{...e,stat_fields:t,period:n}}function st(e,t){let n=t===`hour`,i=n&&ot(e),a=(0,s.useCallback)(e=>!n||ct.has(e),[n]),o=(0,s.useMemo)(()=>I(e,n?`views`:`views,visitors`,t),[e,t,n]),c=(0,s.useMemo)(()=>n?I(e,`visitors,likes,comments`,`day`):I(e,`likes,comments,post_titles`,t),[e,t,n]),l=y(o),u=y(c,{enabled:!n||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:b}=l,x=l.isError&&!d?.data?.length,S=u.isError&&!h?.data?.length,C=i&&!S,w=(0,s.useMemo)(()=>Ye({views:d,posts:n?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,b),[d,m,f,p,h,g,_,n,b]),T=(0,s.useMemo)(()=>rt.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!n,i=e.id===`views`||e.id===`visitors`,o={...ae({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:b}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&w.length?w:void 0};if(a(e.id))return o;let s=r(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return C?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,n,C,w,d,f,p,m,h,g,_,v,b]),{refetch:E}=l,{refetch:D}=u,O=(0,s.useCallback)(()=>{E(),D()},[E,D]),k=x||S&&!n;return{metrics:T,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:k,csvIsError:l.primary.isError||!n&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!n&&u.primary.isPlaceholderData,timezone:m,refetch:O}}var ct,lt=e((()=>{w(),O(),c(),a(),h(),Qe(),F(),k(),ct=new Set([`views`])}));function ut({chartType:e,interval:t}){let{reportParams:n}=se(),i=C(),[a,o]=ke(`trafficChartPreviousPeriod`),s=b({...n,interval:t},P,i,Re(n,e)),c=ie(s),{metrics:l,isLoading:u,isFetching:d,isError:f,csvIsError:p,csvIsPlaceholderData:m,timezone:h,refetch:g}=st(n,s),v=r(`Traffic metric`,`jetpack-premium-analytics-pkg`),y=l.find(e=>e.key===`views`),x=(0,dt.useMemo)(()=>y?.current.some(e=>(e.value??0)>0)?re(l,{zone:h,withTime:s===`hour`,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[l,y,h,s]);oe({csv:x&&{...x,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:u,isError:p,isPlaceholderData:m}}});let{noPublishedPosts:S,isChecking:w}=Pe(!u&&!f&&y?.value===0&&y.current.every(e=>e.value===0||e.value===null)&&(y.previous?.every(e=>e.value===0||e.value===null)??!0));return(0,R.jsx)(`div`,{className:He.root,children:(0,R.jsx)(de,{isLoading:u||w,isFetching:d,isError:f,error:{description:r(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:r(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},renderLoading:(0,R.jsx)(ue,{}),children:(0,R.jsx)(le,{metrics:l,dataFormat:te,chartType:e,groupLabel:v,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:S?(0,R.jsx)(ee,{text:r(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:r(`Create post`,`jetpack-premium-analytics-pkg`),href:_(`post-new.php`)}}):(0,R.jsx)(ee,{})})})})}function L({attributes:e={},setError:t}){return(0,R.jsx)(ne,{attributes:e,setError:t,options:{from:`/`},children:(0,R.jsx)(ut,{chartType:e.chartType??N(),interval:e.chartInterval})})}var dt,R,ft=e((()=>{v(),w(),k(),a(),dt=t(n(),1),Fe(),Ae(),Be(),Ue(),lt(),F(),R=o()})),pt,mt,ht,gt,_t,vt,yt,bt,xt,St=e((()=>{pt=`jpa/traffic-chart`,mt=`jpa/trending-up`,ht=`Traffic summary`,gt=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,_t={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},vt=`traffic`,yt=`framed`,bt=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],xt={name:pt,icon:mt,title:ht,description:gt,help:_t,category:vt,presentation:yt,attributes:bt}}));function z({withComparison:e,chartType:t}){return(0,V.jsx)(L,{attributes:{reportParams:T(e),chartType:t}})}function B(e){return(0,V.jsx)(L,{attributes:{reportParams:T(!1,e)}})}function Ct({withComparison:e,chartType:t,...n}){return(0,V.jsx)(Se,{...n,widgetType:Tt,renderModule:wt,renderComponent:L,attributes:{reportParams:T(e),chartType:t}})}var V,wt,Tt,Et,H,U,Dt,W,G,K,q,J,Y,X,Z,Q,$,Ot;e((()=>{w(),Ee(),Te(),Le(),he(),we(),Ne(),fe(),De(),ft(),F(),St(),V=o(),me(),wt=`storybook/traffic-chart`,Tt=Ce(xt,at),Et={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},H={chartType:`bar`},U={...be,widgetWidth:3},Dt={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:L,tags:[`autodocs`],decorators:[Ie,ge,Me],argTypes:{...je,withComparison:{control:`boolean`},...Et},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:z,args:{withComparison:!1,...H},decorators:[j]},G={render:z,args:{withComparison:!0,...H},decorators:[j]},K={render:z,args:{withComparison:!1,chartType:`line`},decorators:[j]},q={render:z,args:{withComparison:!0,chartType:`line`},decorators:[j]},J={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(Se,{...e,widgetType:Tt,renderModule:wt,renderComponent:L,attributes:{reportParams:T(!1,`last-24-hours`)}}),args:{...U},argTypes:{...xe}},Y={render:()=>B(`last-90-days`),tags:[`!autodocs`],decorators:[j],beforeEach:()=>(A(`stats/visits`,`loading`),()=>A(`stats/visits`,null))},X={render:()=>B(`last-7-days`),tags:[`!autodocs`],decorators:[j],beforeEach:()=>(A(`stats/visits`,`error`),()=>A(`stats/visits`,null))},Z={render:()=>B(`last-365-days`),tags:[`!autodocs`],decorators:[j],beforeEach:()=>(A(`stats/visits`,`empty`),pe(`/wp/v2/posts`,[{id:1}]),()=>{A(`stats/visits`,null),pe(`/wp/v2/posts`,null)})},Q={render:()=>B(`last-365-days`),tags:[`!autodocs`],decorators:[j],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},A(`stats/visits`,`empty`),Oe(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,A(`stats/visits`,null),Oe(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,V.jsx)(Ct,{...e}),args:{...U,withComparison:!0,...H},argTypes:{...xe,withComparison:{control:`boolean`},...Et}},Ot=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: renderTrafficChart,
  args: {
    withComparison: false,
    ...DEFAULT_CHART_ARGS
  },
  decorators: [withWidgetCanvas]
}`,...W.parameters?.docs?.source},description:{story:`The widget on its own, current period only.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: renderTrafficChart,
  args: {
    withComparison: true,
    ...DEFAULT_CHART_ARGS
  },
  decorators: [withWidgetCanvas]
}`,...G.parameters?.docs?.source},description:{story:`Same close-up with comparison on: the previous period takes a gray slot beside the current one,
and on the Views and Visitors tabs visitors sits inside the views bar.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: renderTrafficChart,
  args: {
    withComparison: false,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...K.parameters?.docs?.source},description:{story:"The same widget drawn as lines — the `chartType` attribute set to `line`.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: renderTrafficChart,
  args: {
    withComparison: true,
    chartType: 'line'
  },
  decorators: [withWidgetCanvas]
}`,...q.parameters?.docs?.source},description:{story:`Lines with comparison on: the previous period is a dashed line in the same color.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <WidgetDashboardWithWidgetStory {...args} widgetType={storyWidgetType} renderModule={TRAFFIC_CHART_RENDER_MODULE} renderComponent={TrafficChartRender as ComponentType<WidgetRenderProps<unknown>>} attributes={{
    reportParams: getDefaultQueryParams(false, 'last-24-hours')
  }} />,
  args: {
    ...DASHBOARD_STORY_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes
  }
}`,...J.parameters?.docs?.source},description:{story:`An hourly range (\`Last 24 hours\`), where the chart draws hourly buckets.
\`stats/visits\` fills Views alone at that grain, so the other three tabs show
a placeholder and, when selected, the reason — rather than a \`0\` they cannot
back up. The likes and comments request is skipped entirely.

Mounted through the dashboard harness rather than the close-up canvas: hour
ticks are the point of the story, and the canvas is too narrow to draw an
axis at all.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => renderTrafficChartOnPreset('last-90-days'),
  // Off the shared autodocs page — path-keyed override; see forceStatsMockState.
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/visits', 'loading');
    return () => setReportMockState('stats/visits', null);
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => renderTrafficChartOnPreset('last-7-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/visits', 'error');
    return () => setReportMockState('stats/visits', null);
  }
}`,...X.parameters?.docs?.source},description:{story:`The fetch failed: the widget shows its error state with a Retry action (which
re-runs the queries — still mocked as failing while this story is active).`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => renderTrafficChartOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    setReportMockState('stats/visits', 'empty');
    setReportMockResponse('/wp/v2/posts', [{
      id: 1
    }]);
    return () => {
      setReportMockState('stats/visits', null);
      setReportMockResponse('/wp/v2/posts', null);
    };
  }
}`,...Z.parameters?.docs?.source},description:{story:`Resolved with no points: the tabs stay at zero and the plot shows the
no-results message in place of a flat line.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => renderTrafficChartOnPreset('last-365-days'),
  tags: ['!autodocs'],
  decorators: [withWidgetCanvas],
  beforeEach: () => {
    const scriptData = window.JetpackScriptData;
    window.JetpackScriptData = {
      ...scriptData,
      site: {
        ...scriptData?.site,
        admin_url: 'https://example.com/blog/wp-admin/'
      }
    } as typeof window.JetpackScriptData;
    setReportMockState('stats/visits', 'empty');
    forceStatsMockState('/wp/v2/posts', 'empty');
    return () => {
      window.JetpackScriptData = scriptData;
      setReportMockState('stats/visits', null);
      forceStatsMockState('/wp/v2/posts', null);
    };
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['widget-dashboard'],
  render: args => <TrafficChartDashboardStory {...args} />,
  args: {
    ...DASHBOARD_STORY_ARGS,
    withComparison: true,
    ...DEFAULT_CHART_ARGS
  },
  argTypes: {
    ...widgetDashboardWithWidgetArgTypes,
    withComparison: {
      control: 'boolean'
    },
    ...CHART_TYPE_ARG_TYPES
  }
}`,...$.parameters?.docs?.source},description:{story:`Renders the real registered widget through the shared dashboard harness.`,...$.parameters?.docs?.description}}}}))();export{W as Default,Z as Empty,Q as EmptyNoPosts,X as Error,J as Hourly,K as LineChart,q as LineChartWithComparison,Y as Loading,$ as WidgetDashboardWithWidget,G as WithComparison,Ot as __namedExportsOrder,Dt as default};