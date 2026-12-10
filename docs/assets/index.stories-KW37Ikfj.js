import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,t as r}from"./tooltip-box-BO6dzyOS.js";import{n as i,t as a}from"./label-value-content-BCiWhQA0.js";var o,s;function c(){return(c=e((()=>{i(),n(),o=t(),s=({data:e,top:t,left:n,component:i=a,children:s,className:c,style:l,renderContainer:u=!0})=>{let d=s||e&&(0,o.jsx)(i,{data:e,className:c});return u?(0,o.jsx)(r,{style:{...t===void 0&&n===void 0?void 0:{position:`absolute`,top:t,left:n,transform:`translate(-50%, -100%)`},...l},children:d}):d}})))()}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{c(),l=t(),u=({data:e})=>(0,l.jsxs)(`div`,{style:{padding:`8px`},children:[(0,l.jsx)(`strong`,{style:{display:`block`,marginBottom:`4px`},children:e.label}),(0,l.jsxs)(`div`,{style:{color:`#888`},children:[`Value: `,e.value]})]}),d={title:`JS Packages/Charts Library/Components/Tooltip`,component:s,parameters:{layout:`centered`,docs:{description:{component:"A tooltip box with `label: value` content or children. Prefer `TooltipBox`; `data`, `component`, `top` and `left` are deprecated."}}},argTypes:{data:{description:`The data object containing label and value`,control:`object`},top:{description:"Deprecated: position the box with `style`, or use `TooltipBox`.",control:{type:`range`,min:0,max:200}},left:{description:"Deprecated: position the box with `style`, or use `TooltipBox`.",control:{type:`range`,min:0,max:200}},style:{description:`Additional CSS styles to apply`,control:`object`}}},f=e=>(0,l.jsx)(`div`,{style:{position:`relative`,padding:`2rem`,border:`1px dashed #ccc`,width:`300px`,height:`200px`,background:`#f5f5f5`},children:(0,l.jsx)(s,{...e})}),p=f.bind({}),p.args={top:100,left:100,data:{label:`Monthly Sales`,value:4200}},m=f.bind({}),m.args={...p.args,component:u,data:{label:`Q4 Performance`,value:27},style:{backgroundColor:`#fff`,color:`#333`,boxShadow:`0 2px 8px rgba(0,0,0,0.15)`}},h=[`Default`,`CustomComponent`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => <div style={{
  position: 'relative',
  padding: '2rem',
  border: '1px dashed #ccc',
  width: '300px',
  height: '200px',
  background: '#f5f5f5'
}}>
        <BaseTooltip {...args} />
    </div>`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => <div style={{
  position: 'relative',
  padding: '2rem',
  border: '1px dashed #ccc',
  width: '300px',
  height: '200px',
  background: '#f5f5f5'
}}>
        <BaseTooltip {...args} />
    </div>`,...m.parameters?.docs?.source}}}})))()}g();export{m as CustomComponent,p as Default,h as __namedExportsOrder,d as default};