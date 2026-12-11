import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{a as n,n as r}from"./src-BZLesMDR.js";import{c as i,l as a,n as o,r as s,s as c,t as l}from"./chart-decorator-D0l9eRwT.js";import{n as u,r as d}from"./legend-config-BJNmPMX1.js";import{E as f,v as p}from"./sample-data-C7RpbLjn.js";import{n as m,t as h}from"./pie-semi-circle-chart-Dkrstwon.js";var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),o(),u(),p(),c(),m(),g=t(),_={Windows:`🪟`,MacOS:`🍎`,Linux:`🐧`,Other:`🖥️`},v=e=>_[e]||`📊`,y={title:`JS Packages/Charts Library/Charts/Pie Semi Circle Chart/Tooltips`,component:h,parameters:{layout:`centered`},decorators:[l],argTypes:{...s,...a,...d,width:{control:{type:`range`,min:100,max:1e3,step:10}},thickness:{control:{type:`range`,min:0,max:1,step:.01}}}},b=e=>(0,g.jsx)(h,{...e}),x={...i,data:f,withTooltips:!0,label:`OS Usage`,note:`Q4 2023`},S=b.bind({}),S.args={...x},S.parameters={docs:{description:{story:"Default semi-circle pie chart with tooltips enabled using the default `label: value` tooltip."}}},C=b.bind({}),C.args={...x,withTooltips:!1},C.parameters={docs:{description:{story:`Semi-circle pie chart with tooltips disabled.`}}},w=b.bind({}),w.args={...x,renderTooltip:({tooltipData:e})=>(0,g.jsxs)(`div`,{style:{minWidth:`150px`},children:[(0,g.jsx)(`div`,{style:{fontSize:`16px`,fontWeight:`bold`,marginBottom:`8px`,borderBottom:`1px solid color-mix(in srgb, currentColor 25%, transparent)`,paddingBottom:`8px`},children:e.label}),(0,g.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`4px`},children:[(0,g.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,g.jsx)(`span`,{style:{opacity:.75},children:`Value:`}),(0,g.jsx)(`span`,{style:{fontWeight:`bold`},children:r(e.value)})]}),(0,g.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`},children:[(0,g.jsx)(`span`,{style:{opacity:.75},children:`Percentage:`}),(0,g.jsxs)(`span`,{style:{fontWeight:`bold`},children:[e.percentage,`%`]})]})]})]})},w.parameters={docs:{description:{story:`Custom tooltip rendering using the \`renderTooltip\` prop. The content sets layout only and inherits the tooltip box's colors.

**Usage:**
\`\`\`tsx
<PieSemiCircleChart
  data={data}
  withTooltips={true}
  renderTooltip={({ tooltipData }) => (
    <div>
      <h3>{tooltipData.label}</h3>
      <p>Value: {tooltipData.value}</p>
      <p>Percentage: {tooltipData.percentage}%</p>
    </div>
  )}
/>
\`\`\``}}},T=b.bind({}),T.args={...x,renderTooltip:({tooltipData:e})=>(0,g.jsxs)(`div`,{style:{textAlign:`center`},children:[(0,g.jsx)(`div`,{style:{fontSize:`32px`,marginBottom:`4px`},children:v(e.label)}),(0,g.jsx)(`div`,{style:{fontWeight:`bold`,fontSize:`14px`},children:e.label}),(0,g.jsxs)(`div`,{style:{opacity:.75,fontSize:`12px`},children:[e.percentage,`% share`]})]})},T.parameters={docs:{description:{story:`Custom tooltip with emoji icons based on the data label. Demonstrates dynamic content rendering.`}}},E=b.bind({}),E.args={...x,renderTooltip:({tooltipData:e})=>(0,g.jsxs)(`table`,{style:{borderCollapse:`collapse`},children:[(0,g.jsx)(`thead`,{children:(0,g.jsx)(`tr`,{children:(0,g.jsx)(`th`,{colSpan:2,style:{padding:`8px 12px`,borderBottom:`1px solid color-mix(in srgb, currentColor 25%, transparent)`,fontWeight:`bold`},children:e.label})})}),(0,g.jsxs)(`tbody`,{children:[(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{style:{padding:`6px 12px`,borderBottom:`1px solid color-mix(in srgb, currentColor 25%, transparent)`,opacity:.75},children:`Value`}),(0,g.jsx)(`td`,{style:{padding:`6px 12px`,borderBottom:`1px solid color-mix(in srgb, currentColor 25%, transparent)`,textAlign:`right`,fontWeight:`bold`},children:r(e.value)})]}),(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{style:{padding:`6px 12px`,opacity:.75},children:`Share`}),(0,g.jsxs)(`td`,{style:{padding:`6px 12px`,textAlign:`right`,fontWeight:`bold`},children:[e.percentage,`%`]})]})]})]})},E.parameters={docs:{description:{story:`Custom tooltip rendered as an HTML table for a more structured data presentation.`}}},D={render:()=>(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`2rem`,gridTemplateColumns:`repeat(2, 1fr)`,alignItems:`start`},children:[(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h3`,{children:`Default Offset (0, -15)`}),(0,g.jsx)(h,{...x,width:350})]}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`h3`,{children:`Custom Offset (20, -30)`}),(0,g.jsx)(h,{...x,width:350,tooltipOffsetX:20,tooltipOffsetY:-30})]})]}),args:{containerWidth:`800px`,containerHeight:`300px`},parameters:{docs:{description:{story:"Demonstrates tooltip positioning with `tooltipOffsetX` and `tooltipOffsetY` props. The right chart has a custom offset applied."}}}},O=[`Default`,`NoTooltips`,`Custom`,`CustomWithEmoji`,`CustomTableTooltip`,`TooltipOffset`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`args => <PieSemiCircleChart {...args} />`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`args => <PieSemiCircleChart {...args} />`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => <PieSemiCircleChart {...args} />`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => <PieSemiCircleChart {...args} />`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => <PieSemiCircleChart {...args} />`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '2rem',
    gridTemplateColumns: 'repeat(2, 1fr)',
    alignItems: 'start'
  }}>
            <div>
                <h3>Default Offset (0, -15)</h3>
                <PieSemiCircleChart {...tooltipStoryArgs} width={350} />
            </div>
            <div>
                <h3>Custom Offset (20, -30)</h3>
                <PieSemiCircleChart {...tooltipStoryArgs} width={350} tooltipOffsetX={20} tooltipOffsetY={-30} />
            </div>
        </div>,
  args: {
    containerWidth: '800px',
    containerHeight: '300px'
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates tooltip positioning with \`tooltipOffsetX\` and \`tooltipOffsetY\` props. The right chart has a custom offset applied.'
      }
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{w as Custom,E as CustomTableTooltip,T as CustomWithEmoji,S as Default,C as NoTooltips,D as TooltipOffset,O as __namedExportsOrder,y as default};