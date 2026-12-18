import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{t as n}from"./src-Bbk58yqE.js";import{t as r}from"./stack-yGOB8b0K.js";import{n as i,t as a}from"./search-DpX74qZc.js";import{n as o,t as s}from"./chart-empty-state-DyMe6VFj.js";import{i as c,n as l,r as u,t as d}from"./metric-tabs-chart-skeleton-C9_YG3pb.js";import{n as f,t as p}from"./with-chart-theme-DVeEU0uv.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),a(),p(),o(),c(),l(),m=t(),h={type:`number`,options:{useMultipliers:!0,decimals:0}},g=[new Date(`2026-06-01`),new Date(`2026-06-06`),new Date(`2026-06-11`),new Date(`2026-06-16`),new Date(`2026-06-21`),new Date(`2026-06-26`),new Date(`2026-06-29`)],_=[new Date(`2026-05-02`),new Date(`2026-05-07`),new Date(`2026-05-12`),new Date(`2026-05-17`),new Date(`2026-05-22`),new Date(`2026-05-27`),new Date(`2026-05-31`)],v=(e,t)=>e.map((e,n)=>({date:e,value:t[n]})),y=[{key:`subscribers`,label:`Subscribers`,value:2700,previousValue:2030,current:v(g,[2100,2200,2300,2450,2520,2640,2700]),previous:v(_,[1500,1620,1740,1810,1900,1980,2030])},{key:`paid`,label:`Paid subscribers`,value:820,previousValue:540,current:v(g,[520,560,610,660,710,780,820]),previous:v(_,[300,340,380,430,470,510,540])}],b=[{...y[0],counterpartKey:`paid`},{...y[1],counterpartKey:`subscribers`}],x=e=>(0,m.jsx)(`div`,{style:{width:`100%`,height:`300px`},children:(0,m.jsx)(e,{})}),S=({width:e,height:t,children:n})=>(0,m.jsx)(r,{direction:`column`,style:{width:e,height:t,border:`1px solid var(--wpds-color-stroke-surface-neutral-weak)`,borderRadius:`var(--wpds-border-radius-md)`,background:`var(--wpds-color-background-surface-neutral)`,overflow:`hidden`},children:(0,m.jsx)(`div`,{style:{position:`relative`,flex:1,minHeight:0},children:n})}),C={title:`Packages/Premium Analytics/Widgets Toolkit/Components/MetricTabsChart`,component:u,tags:[`autodocs`],parameters:{layout:`padded`,docs:{description:{component:"A metric switcher over a comparative chart: selectable cards (value + period-over-period delta), and the selected metric drawn with its previous-period overlay. `chartType` picks the mark: a current line with a dashed previous-period overlay, or bars with the previous period in gray in a slot beside the current one. A metric naming another through `counterpartKey` draws it alongside, visible from the start unless `counterpartHidden` is set. As bars, the smaller metric of the pair is drawn inside the larger one's bar. Shared by the subscribers and traffic charts."}}},decorators:[f,x]},w={args:{metrics:y,dataFormat:h}},T={args:{metrics:[{...y[0],previousValue:void 0,previous:void 0}],dataFormat:h}},E={args:{metrics:[{...y[0],previousValue:void 0,previous:void 0}],dataFormat:h,hideSingleMetricLabel:!0}},D={args:{metrics:y,dataFormat:h,chartType:`bar`}},O={args:{metrics:b,dataFormat:h}},k={args:{metrics:b,dataFormat:h,chartType:`bar`}},A={args:{metrics:y,dataFormat:h,tooltipMetrics:`all`}},j={args:{metrics:y.map(e=>({...e,value:0,previousValue:void 0,current:e.current.map(e=>({...e,value:0})),previous:void 0})),dataFormat:h,empty:(0,m.jsx)(s,{icon:i,text:`We couldn’t find results for this time period.`})}},M={args:{metrics:[y[0],{...y[1],value:null,previousValue:void 0,current:[],previous:void 0,message:{icon:`jpa/lock`,title:`Unavailable`,badge:`Preview`,description:`This metric is not available for the selected period.`,action:{label:`Learn more`,href:`https://example.com/learn-more`}}}],dataFormat:h,defaultMetricKey:`paid`}},N={render:()=>(0,m.jsx)(S,{width:`720px`,height:`320px`,children:(0,m.jsx)(d,{})})},P={render:()=>(0,m.jsx)(S,{width:`360px`,height:`140px`,children:(0,m.jsx)(d,{})})},F={args:{metrics:y,dataFormat:h},decorators:[e=>(0,m.jsx)(`div`,{style:{width:`320px`,height:`170px`},children:(0,m.jsx)(e,{})})]},I=[`Default`,`SingleMetric`,`SingleMetricWithoutLabel`,`Bars`,`PairedMetrics`,`PairedMetricsAsBars`,`AllMetricsInTooltip`,`Empty`,`MetricWithMessage`,`Skeleton`,`SkeletonShortTile`,`Compact`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: METRICS,
    dataFormat: DATA_FORMAT
  }
}`,...w.parameters?.docs?.source},description:{story:`Two metrics; selecting a card focuses the chart on that metric.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [{
      ...METRICS[0],
      previousValue: undefined,
      previous: undefined
    }],
    dataFormat: DATA_FORMAT
  }
}`,...T.parameters?.docs?.source},description:{story:`A single metric with no previous period — just the current line, no delta.
With nothing to switch to, the card drops its fill and pointer and reads as
the widget's headline figure.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [{
      ...METRICS[0],
      previousValue: undefined,
      previous: undefined
    }],
    dataFormat: DATA_FORMAT,
    hideSingleMetricLabel: true
  }
}`,...E.parameters?.docs?.source},description:{story:`A host title that already names the metric can hide the repeated visual
label while the chart and accessible headline keep the metric's name.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: METRICS,
    dataFormat: DATA_FORMAT,
    chartType: 'bar'
  }
}`,...D.parameters?.docs?.source},description:{story:`The same metrics drawn as bars, with the previous period as the translucent
shadow bar behind each current-period bar.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: PAIRED_METRICS,
    dataFormat: DATA_FORMAT
  }
}`,...O.parameters?.docs?.source},description:{story:`Metrics that name each other as \`counterpartKey\` are drawn together: the
selected one solid and the other beside it, both toggled from the legend.
Selecting the other card swaps the roles, and hiding a metric takes its
previous-period overlay with it.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: PAIRED_METRICS,
    dataFormat: DATA_FORMAT,
    chartType: 'bar'
  }
}`,...k.parameters?.docs?.source},description:{story:`The same pair as bars — four bars per interval once both metrics are shown.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: METRICS,
    dataFormat: DATA_FORMAT,
    tooltipMetrics: 'all'
  }
}`,...A.parameters?.docs?.source},description:{story:'`tooltipMetrics="all"`: hovering reads out every metric at that date, not only\nthe drawn one, as the WordAds chart does with ads served, CPM and revenue.',...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: METRICS.map(metric => ({
      ...metric,
      value: 0,
      previousValue: undefined,
      current: metric.current.map(point => ({
        ...point,
        value: 0
      })),
      previous: undefined
    })),
    dataFormat: DATA_FORMAT,
    empty: <ChartEmptyState icon={search} text="We couldn’t find results for this time period." />
  }
}`,...j.parameters?.docs?.source},description:{story:"A window with no readings: the cards keep their zeros and the plot shows the `empty` content instead of a flat zero line.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: [METRICS[0], {
      ...METRICS[1],
      value: null,
      previousValue: undefined,
      current: [],
      previous: undefined,
      message: {
        icon: 'jpa/lock',
        title: 'Unavailable',
        badge: 'Preview',
        description: 'This metric is not available for the selected period.',
        action: {
          label: 'Learn more',
          href: 'https://example.com/learn-more'
        }
      }
    }],
    dataFormat: DATA_FORMAT,
    defaultMetricKey: 'paid'
  }
}`,...M.parameters?.docs?.source},description:{story:`A metric that carries a message: its card shows the icon, the title and the badge where the value would be, and its chart area the description over the action in place of the chart.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <WidgetCard width="720px" height="320px">
            <MetricTabsChartSkeleton />
        </WidgetCard>
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <WidgetCard width="360px" height="140px">
            <MetricTabsChartSkeleton />
        </WidgetCard>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    metrics: METRICS,
    dataFormat: DATA_FORMAT
  },
  decorators: [Story => <div style={{
    width: '320px',
    height: '170px'
  }}>
                <Story />
            </div>]
}`,...F.parameters?.docs?.source},description:{story:`On a short tile the chart degrades to a sparkline — dropping its axes, grid,
and legend — instead of squashing its labels, while the metric cards stay.`,...F.parameters?.docs?.description}}}})))()}L();export{A as AllMetricsInTooltip,D as Bars,F as Compact,w as Default,j as Empty,M as MetricWithMessage,O as PairedMetrics,k as PairedMetricsAsBars,T as SingleMetric,E as SingleMetricWithoutLabel,N as Skeleton,P as SkeletonShortTile,I as __namedExportsOrder,C as default};