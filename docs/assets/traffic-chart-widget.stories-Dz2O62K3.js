import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{n as o,t as s}from"./react-CkfAI8i4.js";import{a as c,n as l}from"./utils-QS1zDkCV.js";import{ir as u,rr as d}from"./dataviews-uYgr1loG.js";import{Sn as f,n as p,wr as m}from"./build-module-DLMgLuxO.js";import{d as h,n as g,o as _,r as v,s as y,u as b}from"./register-report-mocks-MSNl4DMW.js";import{g as x,m as S}from"./field-types-Bh44jUDP.js";import{n as C,t as w}from"./endOfDay-BMn4929C.js";import{c as T,ct as ee,d as te,i as E,lt as ne,o as re,p as ie,r as ae,s as oe,u as se}from"./with-widget-canvas-BVMha08k.js";import{n as ce,t as le}from"./isEqual-DQgR7JCL.js";import{n as ue,r as de}from"./with-story-router-ChlwVcj9.js";import{c as fe,d as pe,i as me,n as he,s as ge}from"./report-scope-afQdqNkX.js";import{n as _e,r as ve}from"./reporting-time-zone-BPnRIQT-.js";import{n as ye,t as be}from"./chart-empty-state-Bq4ao1kt.js";import{Q as D,et as xe}from"./use-site-day-B6PpAG5V.js";import{n as Se,t as Ce}from"./use-report-actions-CZxDEATL.js";import{n as we,t as Te}from"./use-stats-visits-Yy6ksNwF.js";import{i as Ee,n as De,r as Oe,t as ke}from"./build-metric-tab-14PShMrb.js";import{n as Ae,t as je}from"./metric-tabs-csv-BMVS2hxD.js";import{n as Me,t as Ne}from"./headline-count-format-C3cqMzyU.js";import{n as Pe,t as Fe}from"./widget-state-9HW65w3Y.js";import{n as Ie,r as Le}from"./context-CCSOLDMa.js";import{n as Re,t as ze}from"./use-open-chart-bucket-Cqw1nZiD.js";import{i as Be,n as Ve,r as He,t as Ue}from"./metric-tabs-chart-skeleton-BMLls6pp.js";import{n as We,r as Ge,t as Ke}from"./chart-interval-field-DCMlJBHN.js";import{n as qe,t as Je}from"./force-stats-mock-state-CHEVXftm.js";import{n as Ye,t as Xe}from"./use-previous-period-shown-CdlyMASH.js";import{n as Ze,r as Qe,t as $e}from"./with-site-time-zone-XLV6M8j9.js";import{n as et,t as tt}from"./use-no-published-posts-Cm6TCjd_.js";import{n as nt,t as rt}from"./with-story-period-host-CDyWs5Hv.js";function it(e,t){let r=e.from??``,i=e.to??``;return ge(e.preset,r,i).includes(`hour`)||fe(r,i)>at?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:n(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var at;function O(){return(O=e((()=>{pe(),i(),at=366})))()}var ot,st;function ct(){return(ct=e((()=>{ot=`_root_sp1nf_1`,st={root:ot}})))()}function lt(e,t){let n=e[t];return typeof n==`number`?n:void 0}function k(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>ne(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=ne(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function ut(e){let t=lt(e,`views`),n=lt(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function dt(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function ft(e,t,n,r){if(!r)return n;let i=[];return Ee(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function pt(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function mt(e,t,r,i){return[{label:n(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:f,dataFormat:ht,currentReport:e.views,current:k(e.views,t,ut),comparisonReport:r?.views,valueOf:ut,isCount:!1},{label:n(`Posts published`,`jetpack-premium-analytics-pkg`),icon:m,countLabel:gt,currentReport:e.posts,current:k(e.posts,t,dt),comparisonReport:r?.posts,valueOf:dt,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?k(c,t,l,ft(o,c,s.dates,i)).points:[],f=u?pt(s.points,d):s.points,p=u?pt(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var ht,gt;function _t(){return(_t=e((()=>{ee(),Oe(),i(),p(),ht={type:`average`},gt=e=>r(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)})))()}function vt(){let e=c()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function yt(){let e=vt();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function bt(e){let t=vt();if(t)try{window.localStorage.setItem(t,e)}catch{}}function xt(){return(xt=e((()=>{})))()}function A(){return yt()??`bar`}var j,St,Ct,wt;function M(){return(M=e((()=>{i(),Ge(),O(),xt(),j=[`hour`,`day`,`week`,`month`,`quarter`,`year`],St=[{id:`views`,label:n(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:n(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:n(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:n(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],Ct={...Ke((e,t)=>it(e,t.chartType??A())),elements:We(j)},wt={attributes:[Ct,{id:`chartType`,getValue:({item:e})=>e.chartType??A(),setValue:({value:e})=>(bt(e),{chartType:e})}],example:{attributes:{}}}})))()}function Tt(e){let t=ve(e.from),n=ve(e.to);return ce(t,u(t))&&ce(n,w(n))}function N(e,t,n){return{...e,stat_fields:t,period:n}}function Et(e,t){let r=t===`hour`,i=r&&Tt(e),a=(0,s.useCallback)(e=>!r||Dt.has(e),[r]),o=(0,s.useMemo)(()=>N(e,r?`views`:`views,visitors`,t),[e,t,r]),c=(0,s.useMemo)(()=>r?N(e,`visitors,likes,comments`,`day`):N(e,`likes,comments,post_titles`,t),[e,t,r]),l=we(o),u=we(c,{enabled:!r||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:y}=l,b=l.isError&&!d?.data?.length,x=u.isError&&!h?.data?.length,S=i&&!x,C=(0,s.useMemo)(()=>mt({views:d,posts:r?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,y),[d,m,f,p,h,g,_,r,y]),w=(0,s.useMemo)(()=>St.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!r,i=e.id===`views`||e.id===`visitors`,o={...ke({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:y}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&C.length?C:void 0};if(a(e.id))return o;let s=n(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return S?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,r,S,C,d,f,p,m,h,g,_,v,y]),{refetch:T}=l,{refetch:ee}=u,te=(0,s.useCallback)(()=>{T(),ee()},[T,ee]),E=b||x&&!r;return{metrics:w,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:E,csvIsError:l.primary.isError||!r&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!r&&u.primary.isPlaceholderData,timezone:m,refetch:te}}var Dt;function Ot(){return(Ot=e((()=>{Te(),_e(),o(),i(),C(),le(),d(),_t(),M(),De(),Dt=new Set([`views`])})))()}function kt({chartType:e,interval:t}){let{reportParams:r}=Le(),i=me(),[a,o]=Ye(`trafficChartPreviousPeriod`),s=S({...r,interval:t},j,i,it(r,e)),c=Re(s),{metrics:u,isLoading:d,isFetching:f,isError:p,csvIsError:m,csvIsPlaceholderData:h,timezone:g,refetch:_}=Et(r,s),v=n(`Traffic metric`,`jetpack-premium-analytics-pkg`),y=u.find(e=>e.key===`views`),b=(0,At.useMemo)(()=>y?.current.some(e=>(e.value??0)>0)?Ae(u,{zone:g,withTime:s===`hour`,dateLabel:n(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[u,y,g,s]);Se({csv:b&&{...b,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:d,isError:m,isPlaceholderData:h}}});let x=!d&&!p&&y?.value===0&&y.current.every(e=>e.value===0||e.value===null)&&(y.previous?.every(e=>e.value===0||e.value===null)??!0),{noPublishedPosts:C,isChecking:w}=et(x);return(0,F.jsx)(`div`,{className:st.root,children:(0,F.jsx)(Fe,{isLoading:d||w,isFetching:f,isError:p,error:{description:n(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:_}]},renderLoading:(0,F.jsx)(Ue,{}),children:(0,F.jsx)(He,{metrics:u,dataFormat:Ne,chartType:e,groupLabel:v,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:C?(0,F.jsx)(be,{text:n(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:n(`Create post`,`jetpack-premium-analytics-pkg`),href:l(`post-new.php`)}}):(0,F.jsx)(be,{})})})})}function P({attributes:e={},setError:t}){return(0,F.jsx)(b,{attributes:e,setError:t,options:{from:`/`},children:(0,F.jsx)(kt,{chartType:e.chartType??A(),interval:e.chartInterval})})}var At,F;function jt(){return(jt=e((()=>{x(),he(),Me(),ye(),Be(),Ve(),h(),Pe(),je(),Ce(),ze(),Ie(),i(),At=t(),tt(),Xe(),O(),ct(),Ot(),M(),F=a()})))()}var Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt;function Vt(){return(Vt=e((()=>{Mt=`jpa/traffic-chart`,Nt=`jpa/trending-up`,Pt=`Traffic summary`,Ft=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,It={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},Lt=`traffic`,Rt=`framed`,zt=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Bt={name:Mt,icon:Nt,title:Pt,description:Ft,help:It,category:Lt,presentation:Rt,attributes:zt}})))()}function I({withComparison:e,chartType:t}){return(0,R.jsx)(P,{attributes:{reportParams:D(e),chartType:t}})}function L(e){return(0,R.jsx)(P,{attributes:{reportParams:D(!1,e)}})}function Ht({withComparison:e,chartType:t,...n}){return(0,R.jsx)(se,{...n,widgetType:B,renderModule:z,renderComponent:P,attributes:{reportParams:D(e),chartType:t}})}var R,z,B,V,H,U,Ut,W,G,K,q,J,Y,X,Z,Q,$,Wt;function Gt(){return(Gt=e((()=>{xe(),te(),oe(),rt(),ue(),ae(),$e(),g(),qe(),jt(),M(),Vt(),R=a(),v(),z=`storybook/traffic-chart`,B=re(Bt,wt),V={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},H={chartType:`bar`},U={...T,widgetWidth:3},Ut={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:P,tags:[`autodocs`],decorators:[nt,de,Qe],argTypes:{...Ze,withComparison:{control:`boolean`},...V},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:I,args:{withComparison:!1,...H},decorators:[E]},G={render:I,args:{withComparison:!0,...H},decorators:[E]},K={render:I,args:{withComparison:!1,chartType:`line`},decorators:[E]},q={render:I,args:{withComparison:!0,chartType:`line`},decorators:[E]},J={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(se,{...e,widgetType:B,renderModule:z,renderComponent:P,attributes:{reportParams:D(!1,`last-24-hours`)}}),args:{...U},argTypes:{...ie}},Y={render:()=>L(`last-90-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>(y(`stats/visits`,`loading`),()=>y(`stats/visits`,null))},X={render:()=>L(`last-7-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>(y(`stats/visits`,`error`),()=>y(`stats/visits`,null))},Z={render:()=>L(`last-365-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>(y(`stats/visits`,`empty`),_(`/wp/v2/posts`,[{id:1}]),()=>{y(`stats/visits`,null),_(`/wp/v2/posts`,null)})},Q={render:()=>L(`last-365-days`),tags:[`!autodocs`],decorators:[E],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},y(`stats/visits`,`empty`),Je(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,y(`stats/visits`,null),Je(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(Ht,{...e}),args:{...U,withComparison:!0,...H},argTypes:{...ie,withComparison:{control:`boolean`},...V}},Wt=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Renders the real registered widget through the shared dashboard harness.`,...$.parameters?.docs?.description}}}})))()}Gt();export{W as Default,Z as Empty,Q as EmptyNoPosts,X as Error,J as Hourly,K as LineChart,q as LineChartWithComparison,Y as Loading,$ as WidgetDashboardWithWidget,G as WithComparison,Wt as __namedExportsOrder,Ut as default};