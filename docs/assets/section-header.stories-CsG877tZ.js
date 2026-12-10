import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{fr as r,n as i}from"./build-module-YjFvM1Br.js";import{t as a}from"./icon-DjJFIAny.js";import{n as o,t as s}from"./src-Dd44eSgx.js";import{t as c}from"./stack-yGOB8b0K.js";import{a as l,t as u}from"./primary-DHywHJFP.js";import{a as d,c as f,u as p}from"./build-module-yvmxnrBh.js";import{S as m,a as h}from"./types-C8iVp6yk.js";import{r as g,t as _}from"./date-interval-dropdown-zB3tWk6l.js";import{n as v,t as y}from"./date-filters-panel-DlFlSkC0.js";import{n as b,t as x}from"./date-year-filter-CTrwNQ1e.js";import{n as S,t as C}from"./section-header-CtFkruSk.js";import{n as w,t as T}from"./story-interval-options-CyZr6thP.js";function E(){let e=u(`last-30-days`,P);return{presetId:`last-30-days`,range:{from:e?.from,to:e?.to}}}function D(e,t){return e.range.from!==t.range.from||e.range.to!==t.range.to||e.presetId!==t.presetId}function O(){let e=E(),[t,n]=(0,M.useState)(e),[r,i]=(0,M.useState)(e),a=(0,M.useRef)(r);a.current=r;let[o,s]=(0,M.useState)(void 0),[c,l]=(0,M.useState)(void 0),u=(0,M.useCallback)((e,t)=>{let n={range:e??a.current.range,presetId:t??a.current.presetId};a.current=n,i(n)},[]),d=(0,M.useCallback)(()=>{n(a.current)},[]),f=(0,M.useCallback)(()=>{a.current=t,i(t)},[t]),p=(0,M.useCallback)((e,t)=>{s(t)},[]),{options:m,interval:h}=T(r.presetId,r.range,P,c);return(0,N.jsx)(y,{range:r.range,appliedPresetId:t.presetId,appliedRange:t.range,comparisonPresetId:o,withIntervalControl:!0,interval:h,intervalOptions:m,onChange:u,onComparisonChange:p,onIntervalChange:l,onApply:d,onCancel:f,canApply:D(r,t),timeZone:P})}function k({containerElement:e}){let[t,n]=(0,M.useState)(h),[r,i]=(0,M.useState)(void 0),{options:a,interval:o}=T(t,u(t,P)??{},P,r);return(0,N.jsxs)(c,{direction:`row`,align:`center`,gap:`sm`,children:[(0,N.jsx)(x,{value:t,onSelect:(e,t)=>n(t),timeZone:P,containerElement:e}),(0,N.jsx)(_,{options:a,value:o,onChange:i})]})}function A({title:e,pinned:t}){return(0,N.jsx)(C,{title:e,pinned:t,children:(0,N.jsx)(O,{})})}function j({title:e}){let[t,n]=(0,M.useState)(null);return(0,N.jsx)(C,{ref:n,title:e,children:(0,N.jsx)(k,{containerElement:t})})}var M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{l(),m(),s(),f(),i(),M=t(),v(),g(),w(),b(),S(),N=n(),P=`America/New_York`,F={title:`Packages/Premium Analytics/UI/SectionHeader`,component:C,tags:[`autodocs`],parameters:{docs:{description:{component:`Header for an analytics surface: a **title** names the section, and the date controls sit beside it on the same row.

The controls are a slot: the consumer passes them as \`children\` and keeps the date state, so the header stays purely presentational.`}}},argTypes:{children:{control:!1}},beforeEach:()=>{let e=d();return p({...e,timezone:{...e.timezone,string:P}}),()=>p(e)}},I={args:{title:`Site traffic`},render:({title:e})=>(0,N.jsx)(A,{title:e})},L={args:{title:`Traffic for every site, network, and channel this account has ever measured`},render:({title:e})=>(0,N.jsx)(A,{title:e})},R={args:{title:`Insights`},render:({title:e})=>(0,N.jsx)(j,{title:e})},z={args:{title:`Site traffic`},render:({title:e})=>(0,N.jsx)(`div`,{style:{inlineSize:520},children:(0,N.jsx)(A,{title:e})})},B={args:{title:`Site traffic`},render:({title:e})=>(0,N.jsxs)(`div`,{style:{blockSize:320,overflowY:`auto`,timelineScope:`--section-header-pin`},children:[(0,N.jsx)(`div`,{style:{blockSize:48,paddingInline:24},children:`Something to scroll past, as the section tabs are.`}),(0,N.jsx)(A,{title:e,pinned:!0}),(0,N.jsx)(`div`,{style:{blockSize:900,paddingInline:24},children:`Content scrolling under the band.`})]})},V={args:{title:`Ten things I learned building a headless storefront`},render:({title:e})=>(0,N.jsxs)(`div`,{style:{blockSize:320,overflowY:`auto`,timelineScope:`--section-header-pin`},children:[(0,N.jsx)(`div`,{style:{blockSize:48,paddingInline:24},children:`Something to scroll past, as the section tabs are.`}),(0,N.jsx)(C,{pinned:!0,title:e,visual:(0,N.jsx)(a,{icon:r,size:28}),subTitle:`Post published on Feb 3, 2025. Performance from Feb 3, 2025 to Sep 2, 2026`,children:(0,N.jsx)(O,{})}),(0,N.jsx)(`div`,{style:{blockSize:900,paddingInline:24},children:`Content scrolling under the band.`})]})},H={args:{title:`Site traffic`},render:({title:e})=>(0,N.jsx)(C,{title:e})},U={args:{title:`Ten things I learned building a headless storefront`},render:({title:e})=>(0,N.jsx)(C,{title:e,visual:(0,N.jsx)(a,{icon:r,size:28}),subTitle:`Post published on Feb 3, 2025. Performance from Feb 3, 2025 to Sep 2, 2026`,children:(0,N.jsx)(O,{})})},W={render:()=>(0,N.jsx)(C,{busy:!0,title:(0,N.jsx)(o,{style:{display:`block`,blockSize:38,inlineSize:320}}),visual:(0,N.jsx)(a,{icon:r,size:28}),subTitle:(0,N.jsx)(o,{style:{display:`block`,blockSize:18,inlineSize:260}}),children:(0,N.jsx)(O,{})})},G=[`Default`,`LongTitle`,`YearSurface`,`Stacked`,`Pinned`,`PinnedWithVisual`,`WithoutControls`,`WithVisualAndSubtitle`,`LoadingResource`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Site traffic'
  },
  render: ({
    title
  }) => <RollingSectionHeaderStory title={title} />
}`,...I.parameters?.docs?.source},description:{story:`The **Traffic-like** instance: rolling presets, custom range, chart interval,
and comparison in the slot.

Range edits are staged and land on Apply; a comparison or interval pick
commits on its own, the way \`useReportDateFilters\` has it. Switching to a
preset that disallows the active bucket falls back to the finest one it
allows.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Traffic for every site, network, and channel this account has ever measured'
  },
  render: ({
    title
  }) => <RollingSectionHeaderStory title={title} />
}`,...L.parameters?.docs?.source},description:{story:`A title long enough to overflow its track: it truncates with an ellipsis
instead of wrapping or compressing the date controls, which keep their
natural width for as long as the title stays above its floor.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Insights'
  },
  render: ({
    title
  }) => <YearSectionHeaderStory title={title} />
}`,...R.parameters?.docs?.source},description:{story:`The **Insights-like** instance: the year surface (all time plus calendar
years) and the chart interval in the slot.

Per the design's instances table, this surface carries *no comparison
control* but does carry the interval one.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Site traffic'
  },
  render: ({
    title
  }) => <div style={{
    inlineSize: 520
  }}>
            <RollingSectionHeaderStory title={title} />
        </div>
}`,...z.parameters?.docs?.source},description:{story:`The same header in a box too narrow for two halves: the title and the
controls stack, and the controls read from the start edge.

The switch follows this wrapper's width, not the viewport's, so the story
shows it at any window size.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Site traffic'
  },
  render: ({
    title
  }) => <div style={{
    blockSize: 320,
    overflowY: 'auto',
    timelineScope: '--section-header-pin'
  }}>
            <div style={{
      blockSize: 48,
      paddingInline: 24
    }}>
                Something to scroll past, as the section tabs are.
            </div>
            <RollingSectionHeaderStory title={title} pinned />
            <div style={{
      blockSize: 900,
      paddingInline: 24
    }}>Content scrolling under the band.</div>
        </div>
}`,...B.parameters?.docs?.source},description:{story:`\`pinned\`: scroll the box below. The header clears the strip above it, pins at
the top, and condenses over the next 40px: the band's padding tightens and
the title drops a type-scale step. The effect follows the scroll in both
directions. Browsers without scroll-driven animations and readers who asked
for reduced motion keep the resting band; the pin itself needs neither.

The scroll box stands in for the surface: it declares the timeline scope the
band condenses on, and pads the content rather than itself, since the band
spans the page gutter on its own.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Ten things I learned building a headless storefront'
  },
  render: ({
    title
  }) => <div style={{
    blockSize: 320,
    overflowY: 'auto',
    timelineScope: '--section-header-pin'
  }}>
            <div style={{
      blockSize: 48,
      paddingInline: 24
    }}>
                Something to scroll past, as the section tabs are.
            </div>
            <SectionHeader pinned title={title} visual={<Icon icon={post} size={28} />} subTitle="Post published on Feb 3, 2025. Performance from Feb 3, 2025 to Sep 2, 2026">
                <RollingDateControls />
            </SectionHeader>
            <div style={{
      blockSize: 900,
      paddingInline: 24
    }}>Content scrolling under the band.</div>
        </div>
}`,...V.parameters?.docs?.source},description:{story:`The detail-page instance pinned: as the box scrolls, the subtitle folds away
and the visual shrinks to the title's row, so the band condenses to the same
height as a header without a visual.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Site traffic'
  },
  render: ({
    title
  }) => <SectionHeader title={title} />
}`,...H.parameters?.docs?.source},description:{story:`The left half on its own: nothing in the controls slot.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Ten things I learned building a headless storefront'
  },
  render: ({
    title
  }) => <SectionHeader title={title} visual={<Icon icon={post} size={28} />} subTitle="Post published on Feb 3, 2025. Performance from Feb 3, 2025 to Sep 2, 2026">
            <RollingDateControls />
        </SectionHeader>
}`,...U.parameters?.docs?.source},description:{story:`The **detail-page** instance: a resource's mark (here the type icon, a
thumbnail when the post has one) sits before the title, and a subtitle
states what the widgets below report on. The date controls sit on the
title's row.

The visual slot owns its box, so a consumer passes only the image or the
glyph. It is decorative by contract — the title already names the resource.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <SectionHeader busy title={<Skeleton style={{
    display: 'block',
    blockSize: 38,
    inlineSize: 320
  }} />} visual={<Icon icon={post} size={28} />} subTitle={<Skeleton style={{
    display: 'block',
    blockSize: 18,
    inlineSize: 260
  }} />}>
            <RollingDateControls />
        </SectionHeader>
}`,...W.parameters?.docs?.source},description:{story:`The same header before the resource resolves: the title and subtitle slots
hold skeletons, so the page does not read as blank while the grid draws.`,...W.parameters?.docs?.description}}}})))()}K();export{I as Default,W as LoadingResource,L as LongTitle,B as Pinned,V as PinnedWithVisual,z as Stacked,U as WithVisualAndSubtitle,H as WithoutControls,R as YearSurface,G as __namedExportsOrder,F as default};