import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{n as r,r as i,t as a}from"./build-module-BXs6jvWf.js";import{t as o}from"./jsx-runtime-CFwixLRt.js";import{j as s,t as c}from"./build-module-Dxhc9xxH.js";import{Sn as l,n as u,wr as d}from"./build-module-fGJdxLaO.js";import{N as f,Tn as p,et as m,t as h}from"./date-fns-BPRa5fdw.js";import{o as g,r as _,t as v}from"./src-jkoQq6DQ.js";import{Dr as y,Er as b,Tr as x,b as ee,fr as S,o as C,qt as te}from"./src-OEhnwioi.js";import{g as w,t as T,y as E}from"./src-Bz8yvGUy.js";import{t as D}from"./src-CO2NL2XJ.js";import{t as ne}from"./chart-empty-state-ZHeKrpAA.js";import{Bt as re,Dt as ie,R as ae,V as oe,Vt as se,W as ce,Wt as le,m as ue}from"./charts-provider-BabXC6Zk.js";import{r as de,t as fe}from"./metric-tabs-chart-skeleton-RiT5ZsNz.js";import{t as pe}from"./widget-state-uQoCENk0.js";import{n as me,o as he,r as ge,s as O}from"./register-report-mocks-C-Lg8sPF.js";import{n as _e,r as ve}from"./with-story-router-Dp2wdtrd.js";import{n as ye,r as be,t as xe}from"./src-JuBKw-jC.js";import{c as Se,d as Ce,i as k,l as we,o as Te,r as Ee,s as De,u as Oe}from"./with-widget-canvas-DOJ-yyjx.js";import{n as ke,t as Ae}from"./force-stats-mock-state-CYo-eVIX.js";import{n as je,t as Me}from"./use-previous-period-shown-kHAIo3R8.js";import{n as Ne,r as Pe,t as Fe}from"./with-site-time-zone-Bh39N5LR.js";import{n as Ie,t as Le}from"./use-no-published-posts-DgEQyGRx.js";import{n as Re,t as ze}from"./with-story-period-host-DW3BW3Ue.js";function Be(e,t){let n=e.from??``,i=e.to??``;return b(e.preset,n,i).includes(`hour`)||y(n,i)>Ve?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:r(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var Ve,He=e((()=>{C(),a(),Ve=366})),Ue,We,Ge=e((()=>{Ue=`_root_sp1nf_1`,We={root:Ue}}));function Ke(e,t){let n=e[t];return typeof n==`number`?n:void 0}function A(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>E(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=E(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function qe(e){let t=Ke(e,`views`),n=Ke(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function Je(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function Ye(e,t,n,r){if(!r)return n;let i=[];return le(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function Xe(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function Ze(e,t,n,i){return[{label:r(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:l,dataFormat:Qe,currentReport:e.views,current:A(e.views,t,qe),comparisonReport:n?.views,valueOf:qe,isCount:!1},{label:r(`Posts published`,`jetpack-premium-analytics-pkg`),icon:d,countLabel:$e,currentReport:e.posts,current:A(e.posts,t,Je),comparisonReport:n?.posts,valueOf:Je,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?A(c,t,l,Ye(o,c,s.dates,i)).points:[],f=u?Xe(s.points,d):s.points,p=u?Xe(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var Qe,$e,et=e((()=>{T(),D(),a(),u(),Qe={type:`average`},$e=e=>i(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)}));function tt(){let e=g()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function nt(){let e=tt();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function rt(e){let t=tt();if(t)try{window.localStorage.setItem(t,e)}catch{}}var it=e((()=>{v()}));function j(){return nt()??`bar`}var M,at,ot,st,N=e((()=>{a(),xe(),He(),it(),M=[`hour`,`day`,`week`,`month`,`quarter`,`year`],at=[{id:`views`,label:r(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:r(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:r(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:r(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>i(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],ot={...ye((e,t)=>Be(e,t.chartType??j())),elements:be(M)},st={attributes:[ot,{id:`chartType`,getValue:({item:e})=>e.chartType??j(),setValue:({value:e})=>(rt(e),{chartType:e})}],example:{attributes:{}}}}));function ct(e){let t=w(e.from),n=w(e.to);return f(t,p(t))&&f(n,m(n))}function P(e,t,n){return{...e,stat_fields:t,period:n}}function lt(e,t){let n=t===`hour`,i=n&&ct(e),a=(0,s.useCallback)(e=>!n||ut.has(e),[n]),o=(0,s.useMemo)(()=>P(e,n?`views`:`views,visitors`,t),[e,t,n]),c=(0,s.useMemo)(()=>n?P(e,`visitors,likes,comments`,`day`):P(e,`likes,comments,post_titles`,t),[e,t,n]),l=te(o),u=te(c,{enabled:!n||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:y}=l,b=l.isError&&!d?.data?.length,x=u.isError&&!h?.data?.length,ee=i&&!x,S=(0,s.useMemo)(()=>Ze({views:d,posts:n?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,y),[d,m,f,p,h,g,_,n,y]),C=(0,s.useMemo)(()=>at.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!n,i=e.id===`views`||e.id===`visitors`,o={...se({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:y}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&S.length?S:void 0};if(a(e.id))return o;let s=r(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return ee?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,n,ee,S,d,f,p,m,h,g,_,v,y]),{refetch:w}=l,{refetch:T}=u,E=(0,s.useCallback)(()=>{w(),T()},[w,T]),D=b||x&&!n;return{metrics:C,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:D,csvIsError:l.primary.isError||!n&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!n&&u.primary.isPlaceholderData,timezone:m,refetch:E}}var ut,dt=e((()=>{C(),T(),c(),a(),h(),et(),N(),D(),ut=new Set([`views`])}));function ft({chartType:e,interval:t}){let{reportParams:n}=ce(),i=x(),[a,o]=je(`trafficChartPreviousPeriod`),s=ee({...n,interval:t},M,i,Be(n,e)),c=oe(s),{metrics:l,isLoading:u,isFetching:d,isError:f,csvIsError:p,csvIsPlaceholderData:m,timezone:h,refetch:g}=lt(n,s),v=r(`Traffic metric`,`jetpack-premium-analytics-pkg`),y=l.find(e=>e.key===`views`),b=(0,pt.useMemo)(()=>y?.current.some(e=>(e.value??0)>0)?re(l,{zone:h,withTime:s===`hour`,dateLabel:r(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[l,y,h,s]);ue({csv:b&&{...b,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:u,isError:p,isPlaceholderData:m}}});let{noPublishedPosts:S,isChecking:C}=Ie(!u&&!f&&y?.value===0&&y.current.every(e=>e.value===0||e.value===null)&&(y.previous?.every(e=>e.value===0||e.value===null)??!0));return(0,I.jsx)(`div`,{className:We.root,children:(0,I.jsx)(pe,{isLoading:u||C,isFetching:d,isError:f,error:{description:r(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:r(`Retry`,`jetpack-premium-analytics-pkg`),onClick:g}]},renderLoading:(0,I.jsx)(fe,{}),children:(0,I.jsx)(de,{metrics:l,dataFormat:ie,chartType:e,groupLabel:v,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:S?(0,I.jsx)(ne,{text:r(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:r(`Create post`,`jetpack-premium-analytics-pkg`),href:_(`post-new.php`)}}):(0,I.jsx)(ne,{})})})})}function F({attributes:e={},setError:t}){return(0,I.jsx)(ae,{attributes:e,setError:t,options:{from:`/`},children:(0,I.jsx)(ft,{chartType:e.chartType??j(),interval:e.chartInterval})})}var pt,I,mt=e((()=>{v(),C(),D(),a(),pt=t(n(),1),Le(),Me(),He(),Ge(),dt(),N(),I=o()})),ht,gt,_t,vt,yt,bt,xt,St,Ct,wt=e((()=>{ht=`jpa/traffic-chart`,gt=`jpa/trending-up`,_t=`Traffic summary`,vt=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,yt={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},bt=`traffic`,xt=`framed`,St=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],Ct={name:ht,icon:gt,title:_t,description:vt,help:yt,category:bt,presentation:xt,attributes:St}}));function L({withComparison:e,chartType:t}){return(0,z.jsx)(F,{attributes:{reportParams:S(e),chartType:t}})}function R(e){return(0,z.jsx)(F,{attributes:{reportParams:S(!1,e)}})}function Tt({withComparison:e,chartType:t,...n}){return(0,z.jsx)(we,{...n,widgetType:V,renderModule:B,renderComponent:F,attributes:{reportParams:S(e),chartType:t}})}var z,B,V,H,U,Et,Dt,W,G,K,q,J,Y,X,Z,Q,$,Ot;e((()=>{C(),Oe(),De(),ze(),_e(),Ee(),Fe(),me(),ke(),mt(),N(),wt(),z=o(),ge(),B=`storybook/traffic-chart`,V=Te(Ct,st),H={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},U={chartType:`bar`},Et={...Se,widgetWidth:3},Dt={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:F,tags:[`autodocs`],decorators:[Re,ve,Pe],argTypes:{...Ne,withComparison:{control:`boolean`},...H},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:L,args:{withComparison:!1,...U},decorators:[k]},G={render:L,args:{withComparison:!0,...U},decorators:[k]},K={render:L,args:{withComparison:!1,chartType:`line`},decorators:[k]},q={render:L,args:{withComparison:!0,chartType:`line`},decorators:[k]},J={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(we,{...e,widgetType:V,renderModule:B,renderComponent:F,attributes:{reportParams:S(!1,`last-24-hours`)}}),args:{...Et},argTypes:{...Ce}},Y={render:()=>R(`last-90-days`),tags:[`!autodocs`],decorators:[k],beforeEach:()=>(O(`stats/visits`,`loading`),()=>O(`stats/visits`,null))},X={render:()=>R(`last-7-days`),tags:[`!autodocs`],decorators:[k],beforeEach:()=>(O(`stats/visits`,`error`),()=>O(`stats/visits`,null))},Z={render:()=>R(`last-365-days`),tags:[`!autodocs`],decorators:[k],beforeEach:()=>(O(`stats/visits`,`empty`),he(`/wp/v2/posts`,[{id:1}]),()=>{O(`stats/visits`,null),he(`/wp/v2/posts`,null)})},Q={render:()=>R(`last-365-days`),tags:[`!autodocs`],decorators:[k],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},O(`stats/visits`,`empty`),Ae(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,O(`stats/visits`,null),Ae(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(Tt,{...e}),args:{...Et,withComparison:!0,...U},argTypes:{...Ce,withComparison:{control:`boolean`},...H}},Ot=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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