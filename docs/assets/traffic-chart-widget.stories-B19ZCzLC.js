import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{n as o,t as s}from"./react-CkfAI8i4.js";import{a as c,n as l}from"./utils-QS1zDkCV.js";import{ir as u,rr as d}from"./dataviews-d3jCt-0a.js";import{Sn as f,n as p,wr as m}from"./build-module-DmK5qQio.js";import{d as h,n as g,o as _,r as v,s as y,u as b}from"./register-report-mocks-utRv4bWQ.js";import{g as x,m as S}from"./field-types-BQeEJqqZ.js";import{n as C,t as w}from"./endOfDay-BMn4929C.js";import{c as T,ct as ee,d as te,i as E,lt as ne,o as re,p as ie,r as ae,s as oe,u as se}from"./with-widget-canvas-BY9GXlxu.js";import{n as ce,t as le}from"./isEqual-DQgR7JCL.js";import{n as ue,r as de}from"./with-story-router-B8bpodkT.js";import{c as fe,d as pe,i as me,n as he,s as ge}from"./report-scope-Dle2snYc.js";import{n as _e,r as ve}from"./reporting-time-zone-DXB6k86W.js";import{n as ye,t as be}from"./chart-empty-state-DzgGjdCx.js";import{lt as xe,st as D}from"./report-params-DdoMKHaS.js";import{n as Se,t as Ce}from"./use-report-actions-CL7RYkMv.js";import{n as we,t as Te}from"./use-stats-visits-g3t1t3lv.js";import{n as Ee,t as De}from"./describe-error-B-MjnTB8.js";import{i as Oe,n as ke,r as Ae,t as je}from"./build-metric-tab-DRYxlkjt.js";import{n as Me,t as Ne}from"./metric-tabs-csv-DWTbVyKY.js";import{n as Pe,t as Fe}from"./headline-count-format-C3cqMzyU.js";import{n as Ie,t as Le}from"./widget-state-DY3QiK4z.js";import{n as Re,r as ze}from"./context-CCSOLDMa.js";import{n as Be,t as Ve}from"./use-open-chart-bucket-BSxE-TAv.js";import{i as He,n as Ue,r as We,t as Ge}from"./metric-tabs-chart-skeleton-ou4CfL4E.js";import{n as Ke,r as qe,t as Je}from"./chart-interval-field-DAJpfBP6.js";import{n as Ye,t as Xe}from"./force-stats-mock-state-BCdvxKMW.js";import{n as Ze,t as Qe}from"./use-previous-period-shown-DSEP2Bm1.js";import{n as $e,r as et,t as tt}from"./with-site-time-zone-XLV6M8j9.js";import{n as nt,t as rt}from"./use-no-published-posts-Oh_9dTYK.js";import{n as it,t as at}from"./with-story-period-host-CCiU0QMR.js";function ot(e,t){let r=e.from??``,i=e.to??``;return ge(e.preset,r,i).includes(`hour`)||fe(r,i)>st?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:n(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var st;function O(){return(O=e((()=>{pe(),i(),st=366})))()}function ct(){let e=c()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function lt(){let e=ct();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function ut(e){let t=ct();if(t)try{window.localStorage.setItem(t,e),window.dispatchEvent(new CustomEvent(`jetpack-stats-chart-type-change`))}catch{}}function k(){return(k=e((()=>{})))()}var dt,ft;function pt(){return(pt=e((()=>{dt=`_root_sp1nf_1`,ft={root:dt}})))()}function mt(e,t){let n=e[t];return typeof n==`number`?n:void 0}function A(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>ne(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=ne(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function ht(e){let t=mt(e,`views`),n=mt(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function gt(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function _t(e,t,n,r){if(!r)return n;let i=[];return Oe(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function vt(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function yt(e,t,r,i){return[{label:n(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:f,dataFormat:bt,currentReport:e.views,current:A(e.views,t,ht),comparisonReport:r?.views,valueOf:ht,isCount:!1},{label:n(`Posts published`,`jetpack-premium-analytics-pkg`),icon:m,countLabel:xt,currentReport:e.posts,current:A(e.posts,t,gt),comparisonReport:r?.posts,valueOf:gt,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?A(c,t,l,_t(o,c,s.dates,i)).points:[],f=u?vt(s.points,d):s.points,p=u?vt(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var bt,xt;function St(){return(St=e((()=>{ee(),Ae(),i(),p(),bt={type:`average`},xt=e=>r(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)})))()}function j(){return lt()??`bar`}var M,Ct,wt,Tt;function N(){return(N=e((()=>{i(),qe(),O(),k(),M=[`hour`,`day`,`week`,`month`,`quarter`,`year`],Ct=[{id:`views`,label:n(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:n(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:n(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:n(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],wt={...Je((e,t)=>ot(e,t.chartType??j())),elements:Ke(M)},Tt={attributes:[wt,{id:`chartType`,getValue:({item:e})=>e.chartType??j(),setValue:({value:e})=>(ut(e),{chartType:e})}],example:{attributes:{}}}})))()}function Et(e){let t=ve(e.from),n=ve(e.to);return ce(t,u(t))&&ce(n,w(n))}function P(e,t,n){return{...e,stat_fields:t,period:n}}function Dt(e,t){let r=t===`hour`,i=r&&Et(e),a=(0,s.useCallback)(e=>!r||Ot.has(e),[r]),o=(0,s.useMemo)(()=>P(e,r?`views`:`views,visitors`,t),[e,t,r]),c=(0,s.useMemo)(()=>r?P(e,`visitors,likes,comments`,`day`):P(e,`likes,comments,post_titles`,t),[e,t,r]),l=we(o),u=we(c,{enabled:!r||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:y}=l,b=l.isError&&!d?.data?.length,x=u.isError&&!h?.data?.length,S=i&&!x,C=(0,s.useMemo)(()=>yt({views:d,posts:r?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,y),[d,m,f,p,h,g,_,r,y]),w=(0,s.useMemo)(()=>Ct.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!r,i=e.id===`views`||e.id===`visitors`,o={...je({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:y}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&C.length?C:void 0};if(a(e.id))return o;let s=n(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return S?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,r,S,C,d,f,p,m,h,g,_,v,y]),{refetch:T}=l,{refetch:ee}=u,te=(0,s.useCallback)(()=>{T(),ee()},[T,ee]),E=b||x&&!r;return{metrics:w,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:E,error:b?l.error:u.error,csvIsError:l.primary.isError||!r&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!r&&u.primary.isPlaceholderData,timezone:m,refetch:te}}var Ot;function kt(){return(kt=e((()=>{Te(),_e(),o(),i(),C(),le(),d(),St(),N(),ke(),Ot=new Set([`views`])})))()}function At({chartType:e,interval:t}){let{reportParams:r}=ze(),i=me(),[a,o]=Ze(`trafficChartPreviousPeriod`),s=S({...r,interval:t},M,i,ot(r,e)),c=Be(s),{metrics:u,isLoading:d,isFetching:f,isError:p,error:m,csvIsError:h,csvIsPlaceholderData:g,timezone:_,refetch:v}=Dt(r,s),y=n(`Traffic metric`,`jetpack-premium-analytics-pkg`),b=u.find(e=>e.key===`views`),x=(0,I.useMemo)(()=>b?.current.some(e=>(e.value??0)>0)?Me(u,{zone:_,withTime:s===`hour`,dateLabel:n(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[u,b,_,s]);Se({csv:x&&{...x,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:d,isError:h,isPlaceholderData:g}}});let C=!d&&!p&&b?.value===0&&b.current.every(e=>e.value===0||e.value===null)&&(b.previous?.every(e=>e.value===0||e.value===null)??!0),{noPublishedPosts:w,isChecking:T}=nt(C);return(0,L.jsx)(`div`,{className:ft.root,children:(0,L.jsx)(Le,{isLoading:d||T,isFetching:f,isError:p,error:De(m,{retryDescription:n(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),onRetry:v}),renderLoading:(0,L.jsx)(Ge,{}),children:(0,L.jsx)(We,{metrics:u,dataFormat:Fe,chartType:e,groupLabel:y,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:w?(0,L.jsx)(be,{text:n(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:n(`Create post`,`jetpack-premium-analytics-pkg`),href:l(`post-new.php`)}}):(0,L.jsx)(be,{})})})})}function F({attributes:e={},setError:t}){let n=e.chartType;return(0,I.useEffect)(()=>{n&&ut(n)},[n]),(0,L.jsx)(b,{attributes:e,setError:t,options:{from:`/`},children:(0,L.jsx)(At,{chartType:e.chartType??j(),interval:e.chartInterval})})}var I,L;function jt(){return(jt=e((()=>{x(),he(),Pe(),ye(),He(),Ue(),h(),Ie(),Ee(),Ne(),Ce(),Ve(),Re(),i(),I=t(),rt(),Qe(),O(),k(),pt(),kt(),N(),L=a()})))()}var Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt;function Vt(){return(Vt=e((()=>{Mt=`jpa/traffic-chart`,Nt=`jpa/trending-up`,Pt=`Traffic summary`,Ft=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,It={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},Lt=`traffic`,Rt=`framed`,zt=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Bt={name:Mt,icon:Nt,title:Pt,description:Ft,help:It,category:Lt,presentation:Rt,attributes:zt}})))()}function R({withComparison:e,chartType:t}){return(0,B.jsx)(F,{attributes:{reportParams:D(e),chartType:t}})}function z(e){return(0,B.jsx)(F,{attributes:{reportParams:D(!1,e)}})}function Ht({withComparison:e,chartType:t,...n}){return(0,B.jsx)(se,{...n,widgetType:H,renderModule:V,renderComponent:F,attributes:{reportParams:D(e),chartType:t}})}var B,V,H,Ut,U,Wt,Gt,W,G,K,q,J,Y,X,Z,Q,$,Kt;function qt(){return(qt=e((()=>{xe(),te(),oe(),at(),ue(),ae(),tt(),g(),Ye(),jt(),N(),Vt(),B=a(),v(),V=`storybook/traffic-chart`,H=re(Bt,Tt),Ut={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},U={chartType:`bar`},Wt={...T,widgetWidth:3},Gt={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:F,tags:[`autodocs`],decorators:[it,de,et],argTypes:{...$e,withComparison:{control:`boolean`},...Ut},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:R,args:{withComparison:!1,...U},decorators:[E]},G={render:R,args:{withComparison:!0,...U},decorators:[E]},K={render:R,args:{withComparison:!1,chartType:`line`},decorators:[E]},q={render:R,args:{withComparison:!0,chartType:`line`},decorators:[E]},J={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(se,{...e,widgetType:H,renderModule:V,renderComponent:F,attributes:{reportParams:D(!1,`last-24-hours`)}}),args:{...Wt},argTypes:{...ie}},Y={render:()=>z(`last-90-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>(y(`stats/visits`,`loading`),()=>y(`stats/visits`,null))},X={render:()=>z(`last-7-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>(y(`stats/visits`,`error`),()=>y(`stats/visits`,null))},Z={render:()=>z(`last-365-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>(y(`stats/visits`,`empty`),_(`/wp/v2/posts`,[{id:1}]),()=>{y(`stats/visits`,null),_(`/wp/v2/posts`,null)})},Q={render:()=>z(`last-365-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},y(`stats/visits`,`empty`),Xe(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,y(`stats/visits`,null),Xe(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,B.jsx)(Ht,{...e}),args:{...Wt,withComparison:!0,...U},argTypes:{...ie,withComparison:{control:`boolean`},...Ut}},Kt=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Renders the real registered widget through the shared dashboard harness.`,...$.parameters?.docs?.description}}}})))()}qt();export{W as Default,Z as Empty,Q as EmptyNoPosts,X as Error,J as Hourly,K as LineChart,q as LineChartWithComparison,Y as Loading,$ as WidgetDashboardWithWidget,G as WithComparison,Kt as __namedExportsOrder,Gt as default};