import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{i as n,n as r,r as i,t as a}from"./subscriber-list-skeleton-diXQfiCp.js";import{n as o,t as s}from"./widget-card-CeAjXGoh.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{o(),n(),r(),c=t(),l={title:`Packages/Premium Analytics/Widgets Toolkit/Components/SubscriberList`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:`A roster of people — avatar, name, and an optional relative-time secondary line per row. Used by list-style Stats widgets (latest subscribers, post likes, post comments) where rows are ordered by recency rather than ranked by a metric.`}}}},u=[{id:1,name:`Amelia Hart`,href:`https://example.com/amelia`,secondaryText:`2 hours ago`},{id:2,name:`Benedict Okonkwo`,secondaryText:`5 hours ago`},{id:3,name:`Chiara Rossi`,href:`https://example.com/chiara`,secondaryText:`Yesterday`},{id:4,name:`Daniel Nguyen`,secondaryText:`3 days ago`},{id:5,name:`Eve`,href:`https://example.com/eve`,secondaryText:`Last week`},{id:6,name:`Farrah Al-Amin`,secondaryText:`2 weeks ago`}],d={args:{items:u,moreCount:128}},f={render:e=>(0,c.jsx)(s,{height:`320px`,children:(0,c.jsx)(a,{...e})}),args:{rows:6}},p={render:e=>(0,c.jsx)(s,{height:`140px`,children:(0,c.jsx)(a,{...e})}),args:{rows:10}},m=[`Default`,`Skeleton`,`SkeletonShortTile`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: mockItems,
    moreCount: 128
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <WidgetCard height="320px">
            <SubscriberListSkeleton {...args} />
        </WidgetCard>,
  args: {
    rows: 6
  }
}`,...f.parameters?.docs?.source},description:{story:'The loading shape the roster widgets pass through `WidgetState`\'s\n`renderLoading`: an avatar, a name line, and the trailing "since" line per\nrow, centred in the body.',...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <WidgetCard height="140px">
            <SubscriberListSkeleton {...args} />
        </WidgetCard>,
  args: {
    rows: 10
  }
}`,...p.parameters?.docs?.source},description:{story:`A height-1 dashboard tile. Too short to centre ten rows, so they pack from the
top and the tail is clipped rather than pushed past the widget body.`,...p.parameters?.docs?.description}}}})))()}h();export{d as Default,f as Skeleton,p as SkeletonShortTile,m as __namedExportsOrder,l as default};