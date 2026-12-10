import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{n as r,t as i}from"./date-year-filter-CTrwNQ1e.js";function a({initialPreset:e=`all-time`,startYear:t,isCompact:n,containerElement:r,disabled:a}){let[o,l]=(0,s.useState)(e);return(0,c.jsx)(i,{value:o,onSelect:(e,t)=>l(t),timeZone:u,startYear:t,isCompact:n,containerElement:r,disabled:a})}function o(){let[e,t]=(0,s.useState)(null);return(0,c.jsx)(`div`,{ref:t,style:{width:`100%`,resize:`horizontal`,overflow:`auto`,border:`1px dotted violet`,padding:`10px`},children:(0,c.jsx)(a,{containerElement:e})})}var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{s=t(),r(),c=n(),l={title:`Packages/Premium Analytics/UI/DateYearFilter`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:"Whole-history date filter: all time, then one pill per calendar year. Selecting a year emits its full range; the current year and all time both end today. `startYear` sets the oldest year listed and where all time starts. The pills collapse to a select on their own once the measured container stops fitting them, unless a host sets `isCompact` itself."}}}},u=`America/New_York`,d={render:()=>(0,c.jsx)(a,{})},f={render:()=>(0,c.jsx)(a,{startYear:new Date().getFullYear()-9})},p={render:()=>(0,c.jsx)(a,{initialPreset:`last-30-days`})},m={render:()=>(0,c.jsx)(o,{}),decorators:[e=>(0,c.jsx)(`div`,{style:{width:`640px`},children:(0,c.jsx)(e,{})})]},h={render:()=>(0,c.jsx)(a,{initialPreset:`year-${new Date().getFullYear()}`,disabled:!0})},g={render:()=>(0,c.jsx)(`div`,{style:{width:`360px`},children:(0,c.jsx)(a,{isCompact:!0})})},_=[`Default`,`LongHistory`,`NoYearSelected`,`MeasuredContainer`,`Disabled`,`ForcedCompact`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <DateYearFilterWithState />
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <DateYearFilterWithState startYear={new Date().getFullYear() - 9} />
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <DateYearFilterWithState initialPreset="last-30-days" />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <MeasuredInContainer />,
  decorators: [Story => <div style={{
    width: '640px'
  }}>
                <Story />
            </div>]
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:"{\n  render: () => <DateYearFilterWithState initialPreset={`year-${new Date().getFullYear()}`} disabled />\n}",...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    width: '360px'
  }}>
            <DateYearFilterWithState isCompact />
        </div>
}`,...g.parameters?.docs?.source}}}})))()}v();export{d as Default,h as Disabled,g as ForcedCompact,f as LongHistory,m as MeasuredContainer,p as NoYearSelected,_ as __namedExportsOrder,l as default};