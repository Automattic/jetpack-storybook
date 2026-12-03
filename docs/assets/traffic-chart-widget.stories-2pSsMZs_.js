import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,r as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{Sn as l,n as u,wr as d}from"./build-module-fGJdxLaO.js";import{Cn as f,Q as p,j as m,t as h}from"./date-fns-BUjRnB2M.js";import{o as g,r as _,t as v}from"./src-BgnB_EuX.js";import{Lt as y,er as b,f as ee,hr as x,mr as S,pr as C,t as w}from"./src-B4gWgLS3.js";import{_ as T,m as E,t as D}from"./src-CFLkDNMV.js";import{t as O}from"./src-DFtpSTCV.js";import{t as te}from"./chart-empty-state-Bp2EriwE.js";import{At as ne,Ht as re,Kt as ie,R as ae,Ut as oe,W as se,m as ce,q as le}from"./charts-provider-IWSGhe4A.js";import{r as ue,t as de}from"./metric-tabs-chart-skeleton-0sJLjfPh.js";import{t as fe}from"./widget-state-CEA9pfob.js";import{n as pe,o as me,r as he,s as k}from"./register-report-mocks-BzZxXJdo.js";import{n as ge,r as _e}from"./with-story-router-Bn6PUeft.js";import{n as ve,r as ye,t as be}from"./src-TrMT9u-Z.js";import{c as xe,d as Se,i as A,l as Ce,o as we,r as Te,s as Ee,u as De}from"./with-widget-canvas-DjIyrMM_.js";import{n as Oe,t as ke}from"./force-stats-mock-state-BNPH2wuQ.js";import{n as Ae,t as je}from"./use-previous-period-shown-x8mWmrJj.js";import{n as Me,r as Ne,t as Pe}from"./with-site-time-zone-Bh39N5LR.js";import{n as Fe,t as Ie}from"./use-no-published-posts-DX_GVNL7.js";import{n as Le,t as Re}from"./with-story-period-host-CMiLCBQb.js";function ze(e,t){let n=e.from??``,i=e.to??``;return S(e.preset,n,i).includes(`hour`)||x(n,i)>Be?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:r(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var Be,Ve=e((()=>{w(),a(),Be=366})),He,Ue,We=e((()=>{He=`_root_sp1nf_1`,Ue={root:He}}));function Ge(e,t){let n=e[t];return typeof n==`number`?n:void 0}function j(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>T(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=T(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function Ke(e){let t=Ge(e,`views`),n=Ge(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function qe(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function Je(e,t,n,r){if(!r)return n;let i=[];return ie(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function Ye(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function Xe(e,t,n,i){return[{label:r(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:l,dataFormat:Ze,currentReport:e.views,current:j(e.views,t,Ke),comparisonReport:n?.views,valueOf:Ke,isCount:!1},{label:r(`Posts published`,`jetpack-premium-analytics-pkg`),icon:d,countLabel:Qe,currentReport:e.posts,current:j(e.posts,t,qe),comparisonReport:n?.posts,valueOf:qe,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?j(c,t,l,Je(o,c,s.dates,i)).points:[],f=u?Ye(s.points,d):s.points,p=u?Ye(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var Ze,Qe,$e=e((()=>{D(),O(),a(),u(),Ze={type:`average`},Qe=e=>i(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)}));function et(){let e=g()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function tt(){let e=et();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function nt(e){let t=et();if(t)try{window.localStorage.setItem(t,e)}catch{}}var rt=e((()=>{v()}));function M(){return tt()??`bar`}var N,it,at,ot,P=e((()=>{a(),be(),Ve(),rt(),N=[`hour`,`day`,`week`,`month`,`quarter`,`year`],it=[{id:`views`,label:r(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:r(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:r(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:r(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],at={...ve((e,t)=>ze(e,t.chartType??M())),elements:ye(N)},ot={attributes:[at,{id:`chartType`,getValue:({item:e})=>e.chartType??M(),setValue:({value:e})=>(nt(e),{chartType:e})}],example:{attributes:{}}}}));function st(e){let t=E(e.from),n=E(e.to);return m(t,f(t))&&m(n,p(n))}function F(e,t,n){return{...e,stat_fields:t,period:n}}function ct(e,t){let n=t===`hour`,i=n&&st(e),a=(0,s.useCallback)(e=>!n||lt.has(e),[n]),o=(0,s.useMemo)(()=>F(e,n?`views`:`views,visitors`,t),[e,t,n]),c=(0,s.useMemo)(()=>n?F(e,`visitors,likes,comments`,`day`):F(e,`likes,comments,post_titles`,t),[e,t,n]),l=y(o),u=y(c,{enabled:!n||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:b}=l,ee=l.isError&&!d?.data?.length,x=u.isError&&!h?.data?.length,S=i&&!x,C=(0,s.useMemo)(()=>Xe({views:d,posts:n?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,b),[d,m,f,p,h,g,_,n,b]),w=(0,s.useMemo)(()=>it.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!n,i=e.id===`views`||e.id===`visitors`,o={...oe({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:b}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&C.length?C:void 0};if(a(e.id))return o;let s=r(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return S?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,n,S,C,d,f,p,m,h,g,_,v,b]),{refetch:T}=l,{refetch:E}=u,D=(0,s.useCallback)(()=>{T(),E()},[T,E]),O=ee||x&&!n;return{metrics:w,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:O,csvIsError:l.primary.isError||!n&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!n&&u.primary.isPlaceholderData,timezone:m,refetch:D}}var lt,ut=e((()=>{w(),D(),c(),a(),h(),$e(),P(),O(),lt=new Set([`views`])}));function dt({chartType:e,interval:t}){let{reportParams:n}=le(),i=C(),[a,o]=Ae(`trafficChartPreviousPeriod`),s=ee({...n,interval:t},N,i,ze(n,e)),c=se(s),{metrics:l,isLoading:u,isFetching:d,isError:f,csvIsError:p,csvIsPlaceholderData:m,timezone:h,refetch:g}=ct(n,s),v=r(`Traffic metric`,`jetpack-premium-analytics-pkg`),y=l.find(e=>e.key===`views`),b=(0,ft.useMemo)(()=>y?.current.some(e=>(e.value??0)>0)?re(l,{zone:h,withTime:s===`hour`,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[l,y,h,s]);ce({csv:b&&{...b,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:u,isError:p,isPlaceholderData:m}}});let{noPublishedPosts:x,isChecking:S}=Fe(!u&&!f&&y?.value===0&&y.current.every(e=>e.value===0||e.value===null)&&(y.previous?.every(e=>e.value===0||e.value===null)??!0));return(0,L.jsx)(`div`,{className:Ue.root,children:(0,L.jsx)(fe,{isLoading:u||S,isFetching:d,isError:f,error:{description:r(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:r(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},renderLoading:(0,L.jsx)(de,{}),children:(0,L.jsx)(ue,{metrics:l,dataFormat:ne,chartType:e,groupLabel:v,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:x?(0,L.jsx)(te,{text:r(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:r(`Create post`,`jetpack-premium-analytics-pkg`),href:_(`post-new.php`)}}):(0,L.jsx)(te,{})})})})}function I({attributes:e={},setError:t}){return(0,L.jsx)(ae,{attributes:e,setError:t,options:{from:`/`},children:(0,L.jsx)(dt,{chartType:e.chartType??M(),interval:e.chartInterval})})}var ft,L,pt=e((()=>{v(),w(),O(),a(),ft=t(n(),1),Ie(),je(),Ve(),We(),ut(),P(),L=o()})),mt,ht,gt,_t,vt,yt,bt,xt,St,Ct=e((()=>{mt=`jpa/traffic-chart`,ht=`jpa/trending-up`,gt=`Traffic summary`,_t=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,vt={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},yt=`traffic`,bt=`framed`,xt=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],St={name:mt,icon:ht,title:gt,description:_t,help:vt,category:yt,presentation:bt,attributes:xt}}));function R({withComparison:e,chartType:t}){return(0,B.jsx)(I,{attributes:{reportParams:b(e),chartType:t}})}function z(e){return(0,B.jsx)(I,{attributes:{reportParams:b(!1,e)}})}function wt({withComparison:e,chartType:t,...n}){return(0,B.jsx)(Ce,{...n,widgetType:Tt,renderModule:V,renderComponent:I,attributes:{reportParams:b(e),chartType:t}})}var B,V,Tt,Et,H,U,Dt,W,G,K,q,J,Y,X,Z,Q,$,Ot;e((()=>{w(),De(),Ee(),Re(),ge(),Te(),Pe(),pe(),Oe(),pt(),P(),Ct(),B=o(),he(),V=`storybook/traffic-chart`,Tt=we(St,ot),Et={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},H={chartType:`bar`},U={...xe,widgetWidth:3},Dt={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:I,tags:[`autodocs`],decorators:[Le,_e,Ne],argTypes:{...Me,withComparison:{control:`boolean`},...Et},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:R,args:{withComparison:!1,...H},decorators:[A]},G={render:R,args:{withComparison:!0,...H},decorators:[A]},K={render:R,args:{withComparison:!1,chartType:`line`},decorators:[A]},q={render:R,args:{withComparison:!0,chartType:`line`},decorators:[A]},J={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Ce,{...e,widgetType:Tt,renderModule:V,renderComponent:I,attributes:{reportParams:b(!1,`last-24-hours`)}}),args:{...U},argTypes:{...Se}},Y={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[A],beforeEach:()=>(k(`stats/visits`,`loading`),()=>k(`stats/visits`,null))},X={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[A],beforeEach:()=>(k(`stats/visits`,`error`),()=>k(`stats/visits`,null))},Z={render:()=>z(`last-365-days`),tags:[`!autodocs`],decorators:[A],beforeEach:()=>(k(`stats/visits`,`empty`),me(`/wp/v2/posts`,[{id:1}]),()=>{k(`stats/visits`,null),me(`/wp/v2/posts`,null)})},Q={render:()=>z(`last-365-days`),tags:[`!autodocs`],decorators:[A],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},k(`stats/visits`,`empty`),ke(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,k(`stats/visits`,null),ke(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(wt,{...e}),args:{...U,withComparison:!0,...H},argTypes:{...Se,withComparison:{control:`boolean`},...Et}},Ot=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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