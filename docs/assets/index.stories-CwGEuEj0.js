import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{t as n}from"./react--9Fv05TL.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{n as i,t as a}from"./range-control-DYZEjjw6.js";import{n as o,t as s}from"./timestamp-control-BHiicEmZ.js";var c=t({ChangingValueExternally:()=>b,CustomTooltip:()=>v,DecimalPlaces:()=>m,Disabled:()=>h,ShowTooltip:()=>_,WithMarks:()=>g,__namedExportsOrder:()=>x,_default:()=>p,default:()=>d}),l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),l=n(),o(),u=r(),d={title:`Packages/VideoPress/Timestamp Control`,component:s},f=e=>(0,u.jsx)(s,{...e}),p=f.bind({}),p.args={label:`Video frame`,help:`Use the control to set timestamp of the video frame.`,max:72e5,value:236125,wait:100,decimalPlaces:void 0,fineAdjustment:50,disabled:!1,autoHideTimeInput:!0,onChange:e=>{console.log({newTime:e})},onDebounceChange:e=>{console.log({newDebouncedTime:e})}},p.storyName=`Timestamp Control`,m=f.bind({}),m.args={value:3500,max:5e3,decimalPlaces:2},h=f.bind({}),h.args={max:72e5,value:4543e3,disabled:!0},g=f.bind({}),g.args={value:3500,max:1e4,marksEvery:1e3,fineAdjustment:200},_=f.bind({}),_.args={value:8e4,max:1e5,renderTooltip:!0},v=f.bind({}),v.args={value:5e4,max:8e4,fineAdjustment:200,renderTooltip:e=>(0,u.jsxs)(`span`,{children:[e/1e3,` seconds`]})},y=e=>{let[t,n]=(0,l.useState)(e.value);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(s,{...e,label:`TimestampControl component`,help:`The value is handled internally by the component.`,value:t,onDebounceChange:n}),(0,u.jsx)(`br`,{}),(0,u.jsx)(a,{label:`RangeControl component`,help:`The value is handled externally, and passed to the <TimestampControl /> above component.`,value:t,onChange:n,max:e.max,__nextHasNoMarginBottom:!0,__next40pxDefaultSize:!0})]})},b=y.bind({}),b.args={value:3500,max:5e3,decimalPlaces:2,wait:100},x=[`_default`,`DecimalPlaces`,`Disabled`,`WithMarks`,`ShowTooltip`,`CustomTooltip`,`ChangingValueExternally`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => {
  return <TimestampControl {...args} />;
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => {
  return <TimestampControl {...args} />;
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`args => {
  return <TimestampControl {...args} />;
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`args => {
  return <TimestampControl {...args} />;
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`args => {
  return <TimestampControl {...args} />;
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`args => {
  return <TimestampControl {...args} />;
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value);
  return <>
            <TimestampControl {...args} label="TimestampControl component" help="The value is handled internally by the component." value={value} onDebounceChange={setValue} />
            <br />
            <RangeControl label="RangeControl component" help="The value is handled externally, and passed to the <TimestampControl /> above component." value={value} onChange={setValue} max={args.max} __nextHasNoMarginBottom={true} __next40pxDefaultSize={true} />
        </>;
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,c as t};