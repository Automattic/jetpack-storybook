import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{n as r,r as i}from"./global-charts-provider-BPDtzl87.js";import{n as a,t as o}from"./tooltip-box-BO6dzyOS.js";var s=t({Default:()=>u,Positioned:()=>d,Unstyled:()=>f,__namedExportsOrder:()=>p,default:()=>l}),c,l,u,d,f,p;function m(){return(m=e((()=>{i(),a(),c=n(),l={title:`JS Packages/Charts Library/Components/TooltipBox`,component:o,parameters:{layout:`centered`,docs:{description:{component:"The chart tooltip box: the dark surface every chart tooltip draws. It does not position itself, so place it with `style` or a wrapper. Use it to draw a tooltip outside a visx `XYChart`; inside one, use `XYChartTooltip`. Set `unstyled` to drop the surface. Inside a chart's `renderTooltip`, return content only; the chart draws the box."}}},decorators:[e=>(0,c.jsx)(r,{children:(0,c.jsx)(e,{})})],args:{children:`Monthly Sales: 4,200`}},u={},d={render:e=>(0,c.jsx)(`div`,{style:{position:`relative`,width:300,height:200,border:`1px dashed #999`},children:(0,c.jsx)(o,{...e,style:{position:`absolute`,left:100,top:60}})}),parameters:{docs:{description:{story:"The box sets no position, so the caller places it with `style`."}}}},f={args:{unstyled:!0,style:{padding:`12px`,background:`#fff`,color:`#1e1e1e`,border:`1px solid #ddd`,borderRadius:`8px`}},parameters:{docs:{description:{story:"`unstyled` drops the surface, so the caller draws the whole box. Here it draws a light card."}}}},p=[`Default`,`Positioned`,`Unstyled`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    position: 'relative',
    width: 300,
    height: 200,
    border: '1px dashed #999'
  }}>
            <TooltipBox {...args} style={{
      position: 'absolute',
      left: 100,
      top: 60
    }} />
        </div>,
  parameters: {
    docs: {
      description: {
        story: 'The box sets no position, so the caller places it with \`style\`.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    unstyled: true,
    style: {
      padding: '12px',
      background: '#fff',
      color: '#1e1e1e',
      border: '1px solid #ddd',
      borderRadius: '8px'
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`unstyled\` drops the surface, so the caller draws the whole box. Here it draws a light card.'
      }
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}export{s as a,m as i,d as n,f as r,u as t};