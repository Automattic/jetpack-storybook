import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,r,t as i}from"./build-module-7XocEGT8.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{n as o,t as s}from"./react-CkfAI8i4.js";import{a as c,n as l}from"./utils-QS1zDkCV.js";import{ir as u,rr as d}from"./dataviews-DD47NYlB.js";import{Sn as f,n as p,wr as m}from"./build-module-DmK5qQio.js";import{d as h,n as g,o as _,r as v,s as y,u as b}from"./register-report-mocks-DvCT7qUV.js";import{g as x,m as S}from"./field-types-CvjmtyM0.js";import{n as C,t as w}from"./endOfDay-BMn4929C.js";import{c as ee,ct as te,d as ne,i as T,lt as re,o as ie,p as ae,r as oe,s as se,u as ce}from"./with-widget-canvas-B6e6LkdJ.js";import{n as le,t as ue}from"./isEqual-DQgR7JCL.js";import{n as de,r as fe}from"./with-story-router-D6c-c7bc.js";import{c as pe,d as me,i as he,n as ge,s as _e}from"./report-scope-Cc1iXpqo.js";import{n as ve,r as ye}from"./reporting-time-zone-CzLc5n4D.js";import{n as be,t as xe}from"./chart-empty-state-DyMe6VFj.js";import{Q as E,et as Se}from"./use-site-day-01HX3uAd.js";import{n as Ce,t as we}from"./use-report-actions-BMJ4DwcP.js";import{n as Te,t as Ee}from"./use-stats-visits-BZHKL7mn.js";import{i as De,n as Oe,r as ke,t as Ae}from"./build-metric-tab-C1QSQ__g.js";import{n as je,t as Me}from"./metric-tabs-csv-BuwPBEkN.js";import{n as Ne,t as Pe}from"./headline-count-format-C3cqMzyU.js";import{n as Fe,t as Ie}from"./widget-state-BysSlh8j.js";import{n as Le,r as Re}from"./context-CCSOLDMa.js";import{n as ze,t as Be}from"./use-open-chart-bucket-CnLxY4uS.js";import{i as Ve,n as He,r as Ue,t as We}from"./metric-tabs-chart-skeleton-C9_YG3pb.js";import{n as Ge,r as Ke,t as qe}from"./chart-interval-field-KGtKCIei.js";import{n as Je,t as Ye}from"./force-stats-mock-state-BZ-tHvKi.js";import{n as Xe,t as Ze}from"./use-previous-period-shown-C44Np41t.js";import{n as Qe,r as $e,t as et}from"./with-site-time-zone-XLV6M8j9.js";import{n as tt,t as nt}from"./use-no-published-posts-7bYeDab9.js";import{n as rt,t as it}from"./with-story-period-host-CPYNmVAO.js";function at(e,t){let r=e.from??``,i=e.to??``;return _e(e.preset,r,i).includes(`hour`)||pe(r,i)>ot?{}:t===`line`?{extra:[`day`]}:{unavailable:{intervals:[`day`],hint:n(`Switch to the line chart to see each day.`,`jetpack-premium-analytics-pkg`)}}}var ot;function D(){return(D=e((()=>{me(),i(),ot=366})))()}function st(){let e=c()?.site?.wpcom?.blog_id;return e?`jetpack_stats_chart_type_${e}`:void 0}function ct(){let e=st();if(e)try{let t=window.localStorage.getItem(e);return t===`bar`||t===`line`?t:void 0}catch{return}}function lt(e){let t=st();if(t)try{window.localStorage.setItem(t,e),window.dispatchEvent(new CustomEvent(`jetpack-stats-chart-type-change`))}catch{}}function O(){return(O=e((()=>{})))()}var ut,dt;function ft(){return(ft=e((()=>{ut=`_root_sp1nf_1`,dt={root:ut}})))()}function pt(e,t){let n=e[t];return typeof n==`number`?n:void 0}function k(e,t,n,r){let i=[],a=(e?.data??[]).map(e=>re(e.date_start,t));return(e?.data??[]).forEach((e,o)=>{let s=a[o],c=r?r[o]:s,l=n(e);if(!c||!s||l===void 0)return;let u=re(e.date_end,t),d=u?{endDate:u}:{};i.push(r?{date:c,realDate:s,...d,value:l}:{date:c,...d,value:l})}),{points:i,dates:a}}function mt(e){let t=pt(e,`views`),n=pt(e,`visitors`);return t!==void 0&&n!==void 0&&n>0?t/n:void 0}function ht(e){return Array.isArray(e.post_titles)?e.post_titles.length:void 0}function gt(e,t,n,r){if(!r)return n;let i=[];return De(e?.data??[],t?.data??[],r).forEach((e,t)=>{e!==void 0&&(i[e]=n[t])}),i}function _t(e,t){return e.filter(e=>e.value!==0||t.some(t=>t.date.getTime()===e.date.getTime()&&t.value!==0))}function vt(e,t,r,i){return[{label:n(`Views per visitor`,`jetpack-premium-analytics-pkg`),icon:f,dataFormat:yt,currentReport:e.views,current:k(e.views,t,mt),comparisonReport:r?.views,valueOf:mt,isCount:!1},{label:n(`Posts published`,`jetpack-premium-analytics-pkg`),icon:m,countLabel:bt,currentReport:e.posts,current:k(e.posts,t,ht),comparisonReport:r?.posts,valueOf:ht,isCount:!0}].map(({label:e,icon:n,dataFormat:r,countLabel:a,currentReport:o,current:s,comparisonReport:c,valueOf:l,isCount:u})=>{let d=c?k(c,t,l,gt(o,c,s.dates,i)).points:[],f=u?_t(s.points,d):s.points,p=u?_t(d,s.points):d;return{label:e,icon:n,dataFormat:r,countLabel:a,data:f,previous:p.length?p:void 0}}).filter(e=>e.data.length||e.previous)}var yt,bt;function xt(){return(xt=e((()=>{te(),ke(),i(),p(),yt={type:`average`},bt=e=>r(`%s Post published`,`%s Posts published`,e,`jetpack-premium-analytics-pkg`)})))()}function A(){return ct()??`bar`}var j,St,Ct,wt;function M(){return(M=e((()=>{i(),Ke(),D(),O(),j=[`hour`,`day`,`week`,`month`,`quarter`,`year`],St=[{id:`views`,label:n(`Views`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s View`,`%s Views`,e,`jetpack-premium-analytics-pkg`),counterpartId:`visitors`},{id:`visitors`,label:n(`Visitors`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Visitor`,`%s Visitors`,e,`jetpack-premium-analytics-pkg`),counterpartId:`views`,counterpartHidden:!0},{id:`comments`,label:n(`Comments`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Comment`,`%s Comments`,e,`jetpack-premium-analytics-pkg`)},{id:`likes`,label:n(`Likes`,`jetpack-premium-analytics-pkg`),countLabel:e=>r(`%s Like`,`%s Likes`,e,`jetpack-premium-analytics-pkg`)}],Ct={...qe((e,t)=>at(e,t.chartType??A())),elements:Ge(j)},wt={attributes:[Ct,{id:`chartType`,getValue:({item:e})=>e.chartType??A(),setValue:({value:e})=>(lt(e),{chartType:e})}],example:{attributes:{}}}})))()}function Tt(e){let t=ye(e.from),n=ye(e.to);return le(t,u(t))&&le(n,w(n))}function N(e,t,n){return{...e,stat_fields:t,period:n}}function Et(e,t){let r=t===`hour`,i=r&&Tt(e),a=(0,s.useCallback)(e=>!r||Dt.has(e),[r]),o=(0,s.useMemo)(()=>N(e,r?`views`:`views,visitors`,t),[e,t,r]),c=(0,s.useMemo)(()=>r?N(e,`visitors,likes,comments`,`day`):N(e,`likes,comments,post_titles`,t),[e,t,r]),l=Te(o),u=Te(c,{enabled:!r||i}),d=l.primary.data,f=l.comparison.data,p=l.hasComparison,m=l.timezone,h=u.primary.data,g=u.comparison.data,_=u.hasComparison,v=u.timezone,{periodStarts:y}=l,b=l.isError&&!d?.data?.length,x=u.isError&&!h?.data?.length,S=i&&!x,C=(0,s.useMemo)(()=>vt({views:d,posts:r?void 0:h},m,p?{views:f,posts:_?g:void 0}:void 0,y),[d,m,f,p,h,g,_,r,y]),w=(0,s.useMemo)(()=>St.map(e=>{let t=e.id===`views`||e.id===`visitors`&&!r,i=e.id===`views`||e.id===`visitors`,o={...Ae({primary:t?d:h,comparison:t?f:g,hasComparison:t?p:_,field:e.id,label:e.label,countLabel:e.countLabel,zone:t?m:v,periodStarts:y}),counterpartKey:`counterpartId`in e?e.counterpartId:void 0,counterpartHidden:`counterpartHidden`in e?e.counterpartHidden:void 0,tooltipExtras:i&&C.length?C:void 0};if(a(e.id))return o;let s=n(`Hourly data isn't available for this metric.`,`jetpack-premium-analytics-pkg`);return S?{...o,current:[],previous:void 0,seriesUnavailable:s}:{...o,unavailable:s}}),[a,r,S,C,d,f,p,m,h,g,_,v,y]),{refetch:ee}=l,{refetch:te}=u,ne=(0,s.useCallback)(()=>{ee(),te()},[ee,te]),T=b||x&&!r;return{metrics:w,isLoading:l.isLoading||u.isLoading,isFetching:l.isFetching||u.isFetching,isError:T,csvIsError:l.primary.isError||!r&&u.primary.isError,csvIsPlaceholderData:l.primary.isPlaceholderData||!r&&u.primary.isPlaceholderData,timezone:m,refetch:ne}}var Dt;function Ot(){return(Ot=e((()=>{Ee(),ve(),o(),i(),C(),ue(),d(),xt(),M(),Oe(),Dt=new Set([`views`])})))()}function kt({chartType:e,interval:t}){let{reportParams:r}=Re(),i=he(),[a,o]=Xe(`trafficChartPreviousPeriod`),s=S({...r,interval:t},j,i,at(r,e)),c=ze(s),{metrics:u,isLoading:d,isFetching:f,isError:p,csvIsError:m,csvIsPlaceholderData:h,timezone:g,refetch:_}=Et(r,s),v=n(`Traffic metric`,`jetpack-premium-analytics-pkg`),y=u.find(e=>e.key===`views`),b=(0,F.useMemo)(()=>y?.current.some(e=>(e.value??0)>0)?je(u,{zone:g,withTime:s===`hour`,dateLabel:n(`Date`,`jetpack-premium-analytics-pkg`)}):void 0,[u,y,g,s]);Ce({csv:b&&{...b,filenamePrefix:`traffic-summary`,hasDateRange:!0,status:{isLoading:d,isError:m,isPlaceholderData:h}}});let x=!d&&!p&&y?.value===0&&y.current.every(e=>e.value===0||e.value===null)&&(y.previous?.every(e=>e.value===0||e.value===null)??!0),{noPublishedPosts:C,isChecking:w}=tt(x);return(0,I.jsx)(`div`,{className:dt.root,children:(0,I.jsx)(Ie,{isLoading:d||w,isFetching:f,isError:p,error:{description:n(`We couldn't load traffic data. Please try again in a moment.`,`jetpack-premium-analytics-pkg`),actions:[{label:n(`Retry`,`jetpack-premium-analytics-pkg`),onClick:_}]},renderLoading:(0,I.jsx)(We,{}),children:(0,I.jsx)(Ue,{metrics:u,dataFormat:Pe,chartType:e,groupLabel:v,tickResolution:s,onDatumClick:c,previousPeriodShown:a,onPreviousPeriodShownChange:o,empty:C?(0,I.jsx)(xe,{text:n(`You haven't published any posts yet. Get started by creating your first one.`,`jetpack-premium-analytics-pkg`),action:{label:n(`Create post`,`jetpack-premium-analytics-pkg`),href:l(`post-new.php`)}}):(0,I.jsx)(xe,{})})})})}function P({attributes:e={},setError:t}){let n=e.chartType;return(0,F.useEffect)(()=>{n&&lt(n)},[n]),(0,I.jsx)(b,{attributes:e,setError:t,options:{from:`/`},children:(0,I.jsx)(kt,{chartType:e.chartType??A(),interval:e.chartInterval})})}var F,I;function At(){return(At=e((()=>{x(),ge(),Ne(),be(),Ve(),He(),h(),Fe(),Me(),we(),Be(),Le(),i(),F=t(),nt(),Ze(),D(),O(),ft(),Ot(),M(),I=a()})))()}var jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt;function Bt(){return(Bt=e((()=>{jt=`jpa/traffic-chart`,Mt=`jpa/trending-up`,Nt=`Traffic summary`,Pt=`Compare views, visitors, likes, and comments over the selected period, with the previous period overlaid for comparison.`,Ft={content:`A summary of your site's views, visitors, likes, and comments. The Visitors total is a per-period sum, not a unique count.`},It=`traffic`,Lt=`framed`,Rt=[{id:`chartInterval`},{id:`chartType`,type:`jpa/toggle-group`,label:`Chart type`,relevance:`high`,elements:[{value:`line`,label:`Line chart`,icon:`jpa/chart-line`},{value:`bar`,label:`Bar chart`,icon:`jpa/chart-bar`}]}],zt={name:jt,icon:Mt,title:Nt,description:Pt,help:Ft,category:It,presentation:Lt,attributes:Rt}})))()}function L({withComparison:e,chartType:t}){return(0,z.jsx)(P,{attributes:{reportParams:E(e),chartType:t}})}function R(e){return(0,z.jsx)(P,{attributes:{reportParams:E(!1,e)}})}function Vt({withComparison:e,chartType:t,...n}){return(0,z.jsx)(ce,{...n,widgetType:V,renderModule:B,renderComponent:P,attributes:{reportParams:E(e),chartType:t}})}var z,B,V,H,U,Ht,Ut,W,G,K,q,J,Y,X,Z,Q,$,Wt;function Gt(){return(Gt=e((()=>{Se(),ne(),se(),it(),de(),oe(),et(),g(),Je(),At(),M(),Bt(),z=a(),v(),B=`storybook/traffic-chart`,V=ie(zt,wt),H={chartType:{control:`inline-radio`,options:[`line`,`bar`]}},U={chartType:`bar`},Ht={...ee,widgetWidth:3},Ut={title:`Packages/Premium Analytics/Widgets/TrafficChart`,component:P,tags:[`autodocs`],decorators:[rt,fe,$e],argTypes:{...Qe,withComparison:{control:`boolean`},...H},parameters:{docs:{description:{component:"Traffic over the selected period as selectable metric tabs (Views, Visitors, Likes, and Comments) over a comparative chart. The date range and comparison come from the dashboard controls. The bucket size is the widget's own `chartInterval` attribute, clamped to what the range allows. \"Chart type\" is the `chartType` attribute (`relevance: 'high'`, so the host renders it in the widget header). Which metric is plotted is the chart's own tab selection. When comparison is on, each tab shows its period-over-period delta and the previous period is drawn too: as a same-color dashed line for `line`, or in gray in a slot beside the current period for `bar`. On the Views and Visitors tabs, `bar` draws visitors inside the views bar, as Jetpack Stats v1 does. Views/visitors and likes/comments are fetched as two parallel requests (mirroring Calypso) to keep latency down; at the hourly grain the second request asks for visitors, likes, and comments in daily buckets, so their cards still show the day totals (skipped for a window that does not cover whole days, such as `Last 24 hours`). Data comes from the `useStatsVisits` hook; in Storybook it is served by `registerReportMocks`."}}}},W={render:L,args:{withComparison:!1,...U},decorators:[T]},G={render:L,args:{withComparison:!0,...U},decorators:[T]},K={render:L,args:{withComparison:!1,chartType:`line`},decorators:[T]},q={render:L,args:{withComparison:!0,chartType:`line`},decorators:[T]},J={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(ce,{...e,widgetType:V,renderModule:B,renderComponent:P,attributes:{reportParams:E(!1,`last-24-hours`)}}),args:{...Ht},argTypes:{...ae}},Y={render:()=>R(`last-90-days`),tags:[`!autodocs`],decorators:[T],beforeEach:()=>(y(`stats/visits`,`loading`),()=>y(`stats/visits`,null))},X={render:()=>R(`last-7-days`),tags:[`!autodocs`],decorators:[T],beforeEach:()=>(y(`stats/visits`,`error`),()=>y(`stats/visits`,null))},Z={render:()=>R(`last-365-days`),tags:[`!autodocs`],decorators:[T],beforeEach:()=>(y(`stats/visits`,`empty`),_(`/wp/v2/posts`,[{id:1}]),()=>{y(`stats/visits`,null),_(`/wp/v2/posts`,null)})},Q={render:()=>R(`last-365-days`),tags:[`!autodocs`],decorators:[T],beforeEach:()=>{let e=window.JetpackScriptData;return window.JetpackScriptData={...e,site:{...e?.site,admin_url:`https://example.com/blog/wp-admin/`}},y(`stats/visits`,`empty`),Ye(`/wp/v2/posts`,`empty`),()=>{window.JetpackScriptData=e,y(`stats/visits`,null),Ye(`/wp/v2/posts`,null)}}},$={tags:[`widget-dashboard`],render:e=>(0,z.jsx)(Vt,{...e}),args:{...Ht,withComparison:!0,...U},argTypes:{...ae,withComparison:{control:`boolean`},...H}},Wt=[`Default`,`WithComparison`,`LineChart`,`LineChartWithComparison`,`Hourly`,`Loading`,`Error`,`Empty`,`EmptyNoPosts`,`WidgetDashboardWithWidget`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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