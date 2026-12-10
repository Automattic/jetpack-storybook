import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{n as r,r as i,t as a}from"./section-tabs-DGzeSpcD.js";function o({containerWidth:e}){let[t,n]=(0,s.useState)(l[0].id);return(0,c.jsx)(`div`,{style:{width:`${e}px`,border:`1px dashed #ccc`,padding:`16px`,resize:`horizontal`,overflow:`auto`},children:(0,c.jsx)(r,{tabs:l,value:t,onChange:n,children:l.map(e=>(0,c.jsxs)(a,{value:e.id,children:[e.label,` panel content`]},e.id))})})}var s,c,l,u,d,f,p;function m(){return(m=e((()=>{s=t(),i(),c=n(),l=[{id:`source-medium`,label:`Source / Medium`},{id:`campaign-source-medium`,label:`Campaign / Source / Medium`},{id:`source`,label:`Source`},{id:`medium`,label:`Medium`},{id:`campaign`,label:`Campaign`}],u={title:`Packages/Premium Analytics/UI/SectionTabs`,component:r,tags:[`autodocs`],argTypes:{containerWidth:{control:{type:`range`,min:240,max:900,step:10},description:`Width of the container, standing in for the viewport.`}},parameters:{layout:`padded`,docs:{description:{component:`The shared section tab bar. When the tab set is wider than its container, the tablist scrolls inline and shows fade masks at the clipped edge(s) instead of overflowing the page — drag the container handle or use the width control to see it.`}}}},d={render:e=>(0,c.jsx)(o,{...e}),args:{containerWidth:800}},f={render:e=>(0,c.jsx)(o,{...e}),args:{containerWidth:320}},p=[`Default`,`Overflowing`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <SectionTabsStory {...args} />,
  args: {
    containerWidth: 800
  }
}`,...d.parameters?.docs?.source},description:{story:`The full tab set with room to spare: the tab row is content-sized (it does
not stretch to fill the container) and nothing scrolls.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <SectionTabsStory {...args} />,
  args: {
    containerWidth: 320
  }
}`,...f.parameters?.docs?.source},description:{story:`The container is narrower than the tab set: the tab bar scrolls in place
with a fade hint at the clipped edge, and arrow-key navigation scrolls
offscreen tabs into view. The page itself must never scroll horizontally.`,...f.parameters?.docs?.description}}}})))()}m();export{d as Default,f as Overflowing,p as __namedExportsOrder,u as default};