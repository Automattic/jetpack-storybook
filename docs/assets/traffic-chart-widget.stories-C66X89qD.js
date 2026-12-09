import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,r as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{Sn as l,n as u,wr as d}from"./build-module-fGJdxLaO.js";import{Cn as f,Q as p,j as m,t as h}from"./date-fns-BUjRnB2M.js";import{o as g,r as _,t as v}from"./src-jkoQq6DQ.js";import{Cr as y,Sr as ee,Wt as b,_ as te,lr as x,o as S,wr as ne}from"./src-DRtjFtRx.js";import{g as C,t as w,y as T}from"./src-DKu2-hms.js";import{t as E}from"./src-CjukizjR.js";import{t as re}from"./chart-empty-state-KcyZojCz.js";import{Bt as ie,Dt as ae,R as oe,V as se,Vt as ce,W as le,Wt as ue,m as de}from"./charts-provider-DanXAtIU.js";import{r as fe,t as pe}from"./metric-tabs-chart-skeleton-2qWhmNJx.js";import{t as me}from"./widget-state-Ye9balSa.js";import{n as he,o as ge,r as _e,s as D}from"./register-report-mocks-AMb2y25o.js";import{n as ve,r as ye}from"./with-story-router-gEk_lCXk.js";import{n as be,r as xe,t as Se}from"./src-C9H4YS67.js";import{c as Ce,d as we,i as O,l as Te,o as Ee,r as De,s as Oe,u as ke}from"./with-widget-canvas-DVK8V4Bn.js";import{n as Ae,t as je}from"./force-stats-mock-state-DheRiUnk.js";import{n as Me,t as Ne}from"./use-previous-period-shown-Czr8uBNn.js";import{n as Pe,r as Fe,t as Ie}from"./with-site-time-zone-Bh39N5LR.js";import{n as Le,t as Re}from"./use-no-published-posts-CCgt6MDi.js";import{n as ze,t as Be}from"./with-story-period-host-Dy53r5AQ.js";function Ve(e,t){let n=e.from??``,i=e.to??``;return y(e.preset,n,i).includes(`hour`)||ne(n,i)>He?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:r(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var He,Ue=e((()=>{S(),a(),He=366})),We,Ge,Ke=e((()=>{We=`_root_sp1nf_1`,Ge={root:We}}));function qe(e,t){let n=e[t];return typeof n==`number`?n:void 0}function k(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>T(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=T(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function Je(e){let t=qe(e,`views`),n=qe(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function Ye(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function Xe(e,t,n,r){if(!r)return n;let i=[];return ue(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function Ze(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function Qe(e,t,n,i){return[{label:r(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:l,dataFormat:$e,currentReport:e.views,current:k(e.views,t,Je),comparisonReport:n?.views,valueOf:Je,isCount:!1},{label:r(`Posts published`,`jetpack-premium-analytics-pkg`),icon:d,countLabel:et,currentReport:e.posts,current:k(e.posts,t,Ye),comparisonReport:n?.posts,valueOf:Ye,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?k(c,t,l,Xe(o,c,s.dates,i)).points:[],f=u?Ze(s.points,d):s.points,p=u?Ze(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var $e,et,tt=e((()=>{w(),E(),a(),u(),$e={type:`average`},et=e=>i(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)}));function nt(){let e=g()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function rt(){let e=nt();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function it(e){let t=nt();if(t)try{window.localStorage.setItem(t,e)}catch{}}var at=e((()=>{v()}));function A(){return rt()??`bar`}var j,ot,st,ct,M=e((()=>{a(),Se(),Ue(),at(),j=[`hour`,`day`,`week`,`month`,`quarter`,`year`],ot=[{id:`views`,label:r(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:r(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:r(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:r(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],st={...be((e,t)=>Ve(e,t.chartType??A())),elements:xe(j)},ct={attributes:[st,{id:`chartType`,getValue:({item:e})=>e.chartType??A(),setValue:({value:e})=>(it(e),{chartType:e})}],example:{attributes:{}}}}));function lt(e){let t=C(e.from),n=C(e.to);return m(t,f(t))&&m(n,p(n))}function N(e,t,n){return{...e,stat_fields:t,period:n}}function ut(e,t){let n=t===`hour`,i=n&&lt(e),a=(0,s.useCallback)(e=>!n||dt.has(e),[n]),o=(0,s.useMemo)(()=>N(e,n?`views`:`views,visitors`,t),[e,t,n]),c=(0,s.useMemo)(()=>n?N(e,`visitors,likes,comments`,`day`):N(e,`likes,comments,post_titles`,t),[e,t,n]),l=b(o),u=b(c,{enabled:!n||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:y}=l,ee=l.isError&&!d?.data?.length,te=u.isError&&!h?.data?.length,x=i&&!te,S=(0,s.useMemo)(()=>Qe({views:d,posts:n?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,y),[d,m,f,p,h,g,_,n,y]),ne=(0,s.useMemo)(()=>ot.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!n,i=e.id===`views`||e.id===`visitors`,o={...ce({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:y}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&S.length?S:void 0};if(a(e.id))return o;let s=r(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return x?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,n,x,S,d,f,p,m,h,g,_,v,y]),{refetch:C}=l,{refetch:w}=u,T=(0,s.useCallback)(()=>{C(),w()},[C,w]),E=ee||te&&!n;return{metrics:ne,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:E,csvIsError:l.primary.isError||!n&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!n&&u.primary.isPlaceholderData,timezone:m,refetch:T}}var dt,ft=e((()=>{S(),w(),c(),a(),h(),tt(),M(),E(),dt=new Set([`views`])}));function pt({chartType:e,interval:t}){let{reportParams:n}=le(),i=ee(),[a,o]=Me(`trafficChartPreviousPeriod`),s=te({...n,interval:t},j,i,Ve(n,e)),c=se(s),{metrics:l,isLoading:u,isFetching:d,isError:f,csvIsError:p,csvIsPlaceholderData:m,timezone:h,refetch:g}=ut(n,s),v=r(`Traffic metric`,`jetpack-premium-analytics-pkg`),y=l.find(e=>e.key===`views`),b=(0,mt.useMemo)(()=>y?.current.some(e=>(e.value??0)>0)?ie(l,{zone:h,withTime:s===`hour`,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[l,y,h,s]);de({csv:b&&{...b,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:u,isError:p,isPlaceholderData:m}}});let{noPublishedPosts:x,isChecking:S}=Le(!u&&!f&&y?.value===0&&y.current.every(e=>e.value===0||e.value===null)&&(y.previous?.every(e=>e.value===0||e.value===null)??!0));return(0,F.jsx)(`div`,{className:Ge.root,children:(0,F.jsx)(me,{isLoading:u||S,isFetching:d,isError:f,error:{description:r(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:r(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},renderLoading:(0,F.jsx)(pe,{}),children:(0,F.jsx)(fe,{metrics:l,dataFormat:ae,chartType:e,groupLabel:v,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:x?(0,F.jsx)(re,{text:r(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:r(`Create post`,`jetpack-premium-analytics-pkg`),href:_(`post-new.php`)}}):(0,F.jsx)(re,{})})})})}function P({attributes:e={},setError:t}){return(0,F.jsx)(oe,{attributes:e,setError:t,options:{from:`/`},children:(0,F.jsx)(pt,{chartType:e.chartType??A(),interval:e.chartInterval})})}var mt,F,ht=e((()=>{v(),S(),E(),a(),mt=t(n(),1),Re(),Ne(),Ue(),Ke(),ft(),M(),F=o()})),gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt=e((()=>{gt=`jpa/traffic-chart`,_t=`jpa/trending-up`,vt=`Traffic summary`,yt=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,bt={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},xt=`traffic`,St=`framed`,Ct=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],wt={name:gt,icon:_t,title:vt,description:yt,help:bt,category:xt,presentation:St,attributes:Ct}}));function I({withComparison:e,chartType:t}){return(0,R.jsx)(P,{attributes:{reportParams:x(e),chartType:t}})}function L(e){return(0,R.jsx)(P,{attributes:{reportParams:x(!1,e)}})}function Et({withComparison:e,chartType:t,...n}){return(0,R.jsx)(Te,{...n,widgetType:B,renderModule:z,renderComponent:P,attributes:{reportParams:x(e),chartType:t}})}var R,z,B,V,H,U,Dt,W,G,K,q,J,Y,X,Z,Q,$,Ot;e((()=>{S(),ke(),Oe(),Be(),ve(),De(),Ie(),he(),Ae(),ht(),M(),Tt(),R=o(),_e(),z=`storybook/traffic-chart`,B=Ee(wt,ct),V={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},H={chartType:`bar`},U={...Ce,widgetWidth:3},Dt={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:P,tags:[`autodocs`],decorators:[ze,ye,Fe],argTypes:{...Pe,withComparison:{control:`boolean`},...V},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:I,args:{withComparison:!1,...H},decorators:[O]},G={render:I,args:{withComparison:!0,...H},decorators:[O]},K={render:I,args:{withComparison:!1,chartType:`line`},decorators:[O]},q={render:I,args:{withComparison:!0,chartType:`line`},decorators:[O]},J={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(Te,{...e,widgetType:B,renderModule:z,renderComponent:P,attributes:{reportParams:x(!1,`last-24-hours`)}}),args:{...U},argTypes:{...we}},Y={render:()=>L(`last-90-days`),tags:[`!autodocs`],decorators:[O],beforeEach:()=>(D(`stats/visits`,`loading`),()=>D(`stats/visits`,null))},X={render:()=>L(`last-7-days`),tags:[`!autodocs`],decorators:[O],beforeEach:()=>(D(`stats/visits`,`error`),()=>D(`stats/visits`,null))},Z={render:()=>L(`last-365-days`),tags:[`!autodocs`],decorators:[O],beforeEach:()=>(D(`stats/visits`,`empty`),ge(`/wp/v2/posts`,[{id:1}]),()=>{D(`stats/visits`,null),ge(`/wp/v2/posts`,null)})},Q={render:()=>L(`last-365-days`),tags:[`!autodocs`],decorators:[O],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},D(`stats/visits`,`empty`),je(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,D(`stats/visits`,null),je(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(Et,{...e}),args:{...U,withComparison:!0,...H},argTypes:{...we,withComparison:{control:`boolean`},...V}},Ot=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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