import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{n as o,t as s}from"./react-CkfAI8i4.js";import{Ln as c,Rn as l}from"./dataviews-7Qic1VJO.js";import{Sn as u,n as d,wr as f}from"./build-module-DLMgLuxO.js";import{d as p,n as m,o as h,r as g,s as _,u as v}from"./register-report-mocks-lQNpP5XF.js";import{g as y,m as ee}from"./field-types-Dw0Zoe7t.js";import{n as b,t as x}from"./endOfDay-BMn4929C.js";import{c as S,ct as te,d as C,i as w,lt as T,o as ne,p as re,r as ie,s as ae,u as oe}from"./with-widget-canvas-Cq4J_blx.js";import{n as se,t as ce}from"./isEqual-DQgR7JCL.js";import{a as le,n as ue}from"./utils-QS1zDkCV.js";import{n as de,r as fe}from"./with-story-router-E2qnH5ca.js";import{c as pe,d as me,i as he,n as ge,s as _e}from"./report-scope-FGmKxIsO.js";import{n as ve,r as ye}from"./reporting-time-zone-BGMcCQtY.js";import{n as be,t as xe}from"./chart-empty-state-B6xyKoTP.js";import{Q as E,et as Se}from"./use-site-day-BzK_pneB.js";import{n as Ce,t as we}from"./use-report-actions-B9yEz_lS.js";import{n as Te,t as Ee}from"./use-stats-visits-Boe-KHAs.js";import{i as De,n as Oe,r as ke,t as Ae}from"./build-metric-tab-BwjXfbJE.js";import{n as je,t as Me}from"./metric-tabs-csv-9HElffZY.js";import{n as Ne,t as Pe}from"./headline-count-format-C3cqMzyU.js";import{n as Fe,t as Ie}from"./widget-state-BCW_zltT.js";import{n as Le,r as Re}from"./context-CCSOLDMa.js";import{n as ze,t as Be}from"./use-open-chart-bucket-BxYrTKHq.js";import{i as Ve,n as He,r as Ue,t as We}from"./metric-tabs-chart-skeleton-DIlKUzdI.js";import{n as Ge,r as Ke,t as qe}from"./chart-interval-field-1LjQrlkb.js";import{n as Je,t as Ye}from"./force-stats-mock-state-BnvoOz4w.js";import{n as Xe,t as Ze}from"./use-previous-period-shown-CZmKr95O.js";import{n as Qe,r as $e,t as et}from"./with-site-time-zone-XLV6M8j9.js";import{n as tt,t as nt}from"./use-no-published-posts-kSjBLZFp.js";import{n as rt,t as it}from"./with-story-period-host-MWWqzYxh.js";function at(e,t){let r=e.from??``,i=e.to??``;return _e(e.preset,r,i).includes(`hour`)||pe(r,i)>ot?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:n(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var ot;function D(){return(D=e((()=>{me(),i(),ot=366})))()}var st,ct;function lt(){return(lt=e((()=>{st=`_root_sp1nf_1`,ct={root:st}})))()}function O(e,t){let n=e[t];return typeof n==`number`?n:void 0}function k(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>T(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=T(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function ut(e){let t=O(e,`views`),n=O(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function dt(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function ft(e,t,n,r){if(!r)return n;let i=[];return De(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function pt(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function mt(e,t,r,i){return[{label:n(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:u,dataFormat:ht,currentReport:e.views,current:k(e.views,t,ut),comparisonReport:r?.views,valueOf:ut,isCount:!1},{label:n(`Posts published`,`jetpack-premium-analytics-pkg`),icon:f,countLabel:gt,currentReport:e.posts,current:k(e.posts,t,dt),comparisonReport:r?.posts,valueOf:dt,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?k(c,t,l,ft(o,c,s.dates,i)).points:[],f=u?pt(s.points,d):s.points,p=u?pt(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var ht,gt;function _t(){return(_t=e((()=>{te(),ke(),i(),d(),ht={type:`average`},gt=e=>r(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)})))()}function vt(){let e=le()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function yt(){let e=vt();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function bt(e){let t=vt();if(t)try{window.localStorage.setItem(t,e)}catch{}}function xt(){return(xt=e((()=>{})))()}function A(){return yt()??`bar`}var j,St,Ct,wt;function M(){return(M=e((()=>{i(),Ke(),D(),xt(),j=[`hour`,`day`,`week`,`month`,`quarter`,`year`],St=[{id:`views`,label:n(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:n(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:n(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:n(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],Ct={...qe((e,t)=>at(e,t.chartType??A())),elements:Ge(j)},wt={attributes:[Ct,{id:`chartType`,getValue:({item:e})=>e.chartType??A(),setValue:({value:e})=>(bt(e),{chartType:e})}],example:{attributes:{}}}})))()}function Tt(e){let t=ye(e.from),n=ye(e.to);return se(t,l(t))&&se(n,x(n))}function N(e,t,n){return{...e,stat_fields:t,period:n}}function Et(e,t){let r=t===`hour`,i=r&&Tt(e),a=(0,s.useCallback)(e=>!r||Dt.has(e),[r]),o=(0,s.useMemo)(()=>N(e,r?`views`:`views,visitors`,t),[e,t,r]),c=(0,s.useMemo)(()=>r?N(e,`visitors,likes,comments`,`day`):N(e,`likes,comments,post_titles`,t),[e,t,r]),l=Te(o),u=Te(c,{enabled:!r||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:y}=l,ee=l.isError&&!d?.data?.length,b=u.isError&&!h?.data?.length,x=i&&!b,S=(0,s.useMemo)(()=>mt({views:d,posts:r?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,y),[d,m,f,p,h,g,_,r,y]),te=(0,s.useMemo)(()=>St.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!r,i=e.id===`views`||e.id===`visitors`,o={...Ae({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:y}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&S.length?S:void 0};if(a(e.id))return o;let s=n(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return x?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,r,x,S,d,f,p,m,h,g,_,v,y]),{refetch:C}=l,{refetch:w}=u,T=(0,s.useCallback)(()=>{C(),w()},[C,w]),ne=ee||b&&!r;return{metrics:te,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:ne,csvIsError:l.primary.isError||!r&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!r&&u.primary.isPlaceholderData,timezone:m,refetch:T}}var Dt;function Ot(){return(Ot=e((()=>{Ee(),ve(),o(),i(),b(),ce(),c(),_t(),M(),Oe(),Dt=new Set([`views`])})))()}function kt({chartType:e,interval:t}){let{reportParams:r}=Re(),i=he(),[a,o]=Xe(`trafficChartPreviousPeriod`),s=ee({...r,interval:t},j,i,at(r,e)),c=ze(s),{metrics:l,isLoading:u,isFetching:d,isError:f,csvIsError:p,csvIsPlaceholderData:m,timezone:h,refetch:g}=Et(r,s),_=n(`Traffic metric`,`jetpack-premium-analytics-pkg`),v=l.find(e=>e.key===`views`),y=(0,At.useMemo)(()=>v?.current.some(e=>(e.value??0)>0)?je(l,{zone:h,withTime:s===`hour`,dateLabel:n(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[l,v,h,s]);Ce({csv:y&&{...y,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:u,isError:p,isPlaceholderData:m}}});let b=!u&&!f&&v?.value===0&&v.current.every(e=>e.value===0||e.value===null)&&(v.previous?.every(e=>e.value===0||e.value===null)??!0),{noPublishedPosts:x,isChecking:S}=tt(b);return(0,F.jsx)(`div`,{className:ct.root,children:(0,F.jsx)(Ie,{isLoading:u||S,isFetching:d,isError:f,error:{description:n(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},renderLoading:(0,F.jsx)(We,{}),children:(0,F.jsx)(Ue,{metrics:l,dataFormat:Pe,chartType:e,groupLabel:_,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:x?(0,F.jsx)(xe,{text:n(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:n(`Create post`,`jetpack-premium-analytics-pkg`),href:ue(`post-new.php`)}}):(0,F.jsx)(xe,{})})})})}function P({attributes:e={},setError:t}){return(0,F.jsx)(v,{attributes:e,setError:t,options:{from:`/`},children:(0,F.jsx)(kt,{chartType:e.chartType??A(),interval:e.chartInterval})})}var At,F;function jt(){return(jt=e((()=>{y(),ge(),Ne(),be(),Ve(),He(),p(),Fe(),Me(),we(),Be(),Le(),i(),At=t(),nt(),Ze(),D(),lt(),Ot(),M(),F=a()})))()}var Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt;function Vt(){return(Vt=e((()=>{Mt=`jpa/traffic-chart`,Nt=`jpa/trending-up`,Pt=`Traffic summary`,Ft=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,It={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},Lt=`traffic`,Rt=`framed`,zt=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Bt={name:Mt,icon:Nt,title:Pt,description:Ft,help:It,category:Lt,presentation:Rt,attributes:zt}})))()}function I({withComparison:e,chartType:t}){return(0,R.jsx)(P,{attributes:{reportParams:E(e),chartType:t}})}function L(e){return(0,R.jsx)(P,{attributes:{reportParams:E(!1,e)}})}function Ht({withComparison:e,chartType:t,...n}){return(0,R.jsx)(oe,{...n,widgetType:B,renderModule:z,renderComponent:P,attributes:{reportParams:E(e),chartType:t}})}var R,z,B,V,H,U,Ut,W,G,K,q,J,Y,X,Z,Q,$,Wt;function Gt(){return(Gt=e((()=>{Se(),C(),ae(),it(),de(),ie(),et(),m(),Je(),jt(),M(),Vt(),R=a(),g(),z=`storybook/traffic-chart`,B=ne(Bt,wt),V={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},H={chartType:`bar`},U={...S,widgetWidth:3},Ut={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:P,tags:[`autodocs`],decorators:[rt,fe,$e],argTypes:{...Qe,withComparison:{control:`boolean`},...V},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:I,args:{withComparison:!1,...H},decorators:[w]},G={render:I,args:{withComparison:!0,...H},decorators:[w]},K={render:I,args:{withComparison:!1,chartType:`line`},decorators:[w]},q={render:I,args:{withComparison:!0,chartType:`line`},decorators:[w]},J={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(oe,{...e,widgetType:B,renderModule:z,renderComponent:P,attributes:{reportParams:E(!1,`last-24-hours`)}}),args:{...U},argTypes:{...re}},Y={render:()=>L(`last-90-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(_(`stats/visits`,`loading`),()=>_(`stats/visits`,null))},X={render:()=>L(`last-7-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(_(`stats/visits`,`error`),()=>_(`stats/visits`,null))},Z={render:()=>L(`last-365-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>(_(`stats/visits`,`empty`),h(`/wp/v2/posts`,[{id:1}]),()=>{_(`stats/visits`,null),h(`/wp/v2/posts`,null)})},Q={render:()=>L(`last-365-days`),tags:[`!autodocs`],decorators:[w],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},_(`stats/visits`,`empty`),Ye(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,_(`stats/visits`,null),Ye(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,R.jsx)(Ht,{...e}),args:{...U,withComparison:!0,...H},argTypes:{...re,withComparison:{control:`boolean`},...V}},Wt=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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