import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,t as r}from"./device-CX4alKjv.js";import{n as i,t as a}from"./location-D6mWY0R3.js";import{n as o,t as s}from"./customer-CEEKGj_c.js";import{n as c,t as l}from"./payment-Ddz4kLGQ.js";import{n as u,t as d}from"./chart-empty-state-B6xyKoTP.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),a(),o(),l(),u(),f=t(),p={title:`Packages/Premium Analytics/Widgets Toolkit/Components/ChartEmptyState`,component:d,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`A reusable empty state component for charts. With no props it renders the generic "no results for this time period" state (the search magnifier from @jetpack-premium-analytics/icons), with support for other illustrated icons from the same package.`}}},argTypes:{icon:{control:!1,description:`Icon to display in the empty state. Defaults to the search magnifier from @jetpack-premium-analytics/icons. Can be overridden with custom icons.`},text:{control:`text`,description:`Text to display in the empty state.`}}},m=({title:e,children:t,width:n=`300px`,height:r=`280px`})=>(0,f.jsxs)(`div`,{style:{width:n,height:r,border:`1px solid var(--wpds-color-stroke-surface-neutral-weak)`,borderRadius:`var(--wpds-border-radius-md)`,background:`var(--wpds-color-background-surface-neutral)`,display:`flex`,flexDirection:`column`,overflow:`hidden`},children:[(0,f.jsx)(`div`,{style:{padding:`var(--wpds-dimension-gap-lg)`,borderBottom:`1px solid var(--wpds-color-stroke-surface-neutral-weak)`,fontWeight:600,fontSize:`var(--wpds-typography-font-size-sm)`,color:`var(--wpds-color-foreground-content-neutral)`},children:e}),(0,f.jsx)(`div`,{style:{flex:1,display:`flex`},children:t})]}),h={args:{},decorators:[e=>(0,f.jsx)(m,{title:`Widget Title`,children:(0,f.jsx)(e,{})})]},g={args:{text:`No payments found for this period.`,icon:c},decorators:[e=>(0,f.jsx)(m,{title:`Custom Empty State`,children:(0,f.jsx)(e,{})})]},_={render:()=>(0,f.jsxs)(`div`,{style:{display:`flex`,gap:`var(--wpds-dimension-gap-xl)`,alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,f.jsx)(m,{title:`Small (256px)`,width:`256px`,height:`200px`,children:(0,f.jsx)(d,{icon:s})}),(0,f.jsx)(m,{title:`Medium (350px)`,width:`350px`,height:`280px`,children:(0,f.jsx)(d,{icon:r})}),(0,f.jsx)(m,{title:`Large (450px)`,width:`450px`,height:`350px`,children:(0,f.jsx)(d,{icon:i})})]})},v={render:()=>(0,f.jsx)(`div`,{style:{width:`600px`,height:`26px`,outline:`1px dashed currentColor`},children:(0,f.jsx)(d,{})})},y=[`Default`,`Custom`,`ContainerSizes`,`ShortChartArea`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {},
  decorators: [Story => <WidgetCard title="Widget Title">
                <Story />
            </WidgetCard>]
}`,...h.parameters?.docs?.source},description:{story:`Default: the generic "no results for this time period" state`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'No payments found for this period.',
    icon: payment
  },
  decorators: [Story => <WidgetCard title="Custom Empty State">
                <Story />
            </WidgetCard>]
}`,...g.parameters?.docs?.source},description:{story:`Empty state with custom icon and text`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--wpds-dimension-gap-xl)',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  }}>
            <WidgetCard title="Small (256px)" width="256px" height="200px">
                <ChartEmptyState icon={customer} />
            </WidgetCard>
            <WidgetCard title="Medium (350px)" width="350px" height="280px">
                <ChartEmptyState icon={device} />
            </WidgetCard>
            <WidgetCard title="Large (450px)" width="450px" height="350px">
                <ChartEmptyState icon={location} />
            </WidgetCard>
        </div>
}`,..._.parameters?.docs?.source},description:{story:`Different Container Sizes

Shows how the empty state adapts to different widget sizes,
featuring different domain icons (customer, device, location).`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    width: '600px',
    height: '26px',
    outline: '1px dashed currentColor'
  }}>
            <ChartEmptyState />
        </div>
}`,...v.parameters?.docs?.source},description:{story:`A sparkline-high chart area, as a one-row metric chart leaves: the message
sheds its icon and block padding so it fits on one line without scrolling.`,...v.parameters?.docs?.description}}}})))()}b();export{_ as ContainerSizes,g as Custom,h as Default,v as ShortChartArea,y as __namedExportsOrder,p as default};