import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,r,t as i}from"./highlight-group-6Wfozi-U.js";import{n as a,t as o}from"./widget-card-CeAjXGoh.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{a(),r(),s=t(),c={title:`Packages/Premium Analytics/Widgets Toolkit/Components/HighlightGroup`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Labelled highlights for a widget body, as in Most popular time and Most popular day. The fields sit side by side when two columns fit and stack when they do not, vertically centered either way; a tile too short for them scrolls rather than clips.`}}}},l=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{label:`Best day`,value:`Friday`,caption:`17% of views`}),(0,s.jsx)(i,{label:`Best hour`,value:`7:00 pm`,caption:`5% of views`})]}),u={render:()=>(0,s.jsx)(o,{width:`460px`,height:`400px`,children:(0,s.jsx)(n,{children:l})})},d={render:()=>(0,s.jsx)(o,{width:`340px`,height:`400px`,children:(0,s.jsx)(n,{children:l})})},f={render:()=>(0,s.jsx)(o,{width:`460px`,height:`140px`,children:(0,s.jsx)(n,{children:l})})},p={render:()=>(0,s.jsx)(o,{width:`340px`,height:`140px`,children:(0,s.jsx)(`div`,{style:{height:`100%`,overflowY:`auto`},children:(0,s.jsx)(n,{children:l})})})},m=[`Default`,`Narrow`,`Short`,`NarrowShort`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <WidgetCard width="460px" height="400px">
            <HighlightGroup>{fields}</HighlightGroup>
        </WidgetCard>
}`,...u.parameters?.docs?.source},description:{story:`A one-column tile on a desktop dashboard: two columns fit, so side by side.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <WidgetCard width="340px" height="400px">
            <HighlightGroup>{fields}</HighlightGroup>
        </WidgetCard>
}`,...d.parameters?.docs?.source},description:{story:`A phone-width tile: too narrow for two columns, so stacked.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <WidgetCard width="460px" height="140px">
            <HighlightGroup>{fields}</HighlightGroup>
        </WidgetCard>
}`,...f.parameters?.docs?.source},description:{story:`A height-1 tile: side by side, with the gaps inside each field shed so the
row fits without a scrollbar.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <WidgetCard width="340px" height="140px">
            <div style={{
      height: '100%',
      overflowY: 'auto'
    }}>
                <HighlightGroup>{fields}</HighlightGroup>
            </div>
        </WidgetCard>
}`,...p.parameters?.docs?.source},description:{story:`Phone width on a height-1 tile: the stack outgrows the body and top-anchors,
so the host can scroll to the second field instead of losing the first.`,...p.parameters?.docs?.description}}}})))()}h();export{u as Default,d as Narrow,p as NarrowShort,f as Short,m as __namedExportsOrder,c as default};