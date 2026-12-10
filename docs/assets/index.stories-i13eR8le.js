import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-DGkGpeFC.js";import{n as i,t as a}from"./clsx-C8siUMoS.js";import{t as o}from"./jsx-runtime-D5R6NvLm.js";import{n as s,t as c}from"./react-CkfAI8i4.js";import{i as l,n as u,r as d,t as f}from"./label-CXSOC07D.js";import{n as p,t as m}from"./checkbox-CJwIjRmu.js";import{n as h,t as g}from"./text-BtQr96OP.js";import{n as _,t as v}from"./link-BgAV5krq.js";import{i as y,n as b,r as x,t as S}from"./content-Brvw5KoB.js";import{n as C,t as w}from"./full-bleed-Do0woo78.js";import{n as T,t as E}from"./stack-yGOB8b0K.js";function D({children:e,className:t}){return(0,k.jsx)(`div`,{className:a(`jp-checkbox-card-grid`,t),children:e})}function O({id:e,name:t,title:r,illustration:i,checked:a,onChange:o,previewUrl:s,onPreviewClick:l,disabled:u}){let p=`${e}__title`,h=(0,c.useCallback)(e=>o(t,e),[t,o]),_=(0,c.useCallback)(()=>{l?.(t)},[t,l]);return(0,k.jsxs)(d,{disabled:u,children:[(0,k.jsx)(x,{className:`jp-checkbox-card`,"data-checked":a,children:(0,k.jsx)(S,{children:(0,k.jsxs)(w,{className:`jp-checkbox-card__surface`,children:[(0,k.jsx)(f,{className:`jp-checkbox-card__illustration`,children:i}),(0,k.jsx)(m,{id:e,className:`jp-checkbox-card__checkbox`,checked:a,onCheckedChange:h,"aria-labelledby":p})]})})}),(0,k.jsxs)(E,{gap:`xs`,direction:`column`,children:[(0,k.jsx)(g,{id:p,variant:`body-sm`,children:r}),s&&(0,k.jsx)(v,{href:s,onClick:_,children:n(`Preview and edit`,`jetpack-components`)})]})]})}var k;function A(){return(A=e((()=>{s(),r(),y(),b(),C(),p(),l(),u(),_(),T(),h(),i(),k=o()})))()}var j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{j=t(),A(),M=o(),N={title:`JS Packages/Components/Checkbox Card`,component:O,argTypes:{illustration:{table:{disable:!0}},onChange:{table:{disable:!0}},onPreviewClick:{table:{disable:!0}}}},P=({before:e})=>{let t=e?56:24;return(0,M.jsxs)(`svg`,{viewBox:`0 0 294 192`,"aria-hidden":`true`,children:[(0,M.jsx)(`rect`,{x:`40`,y:t,width:`214`,height:`12`,rx:`2`,fill:`#dcdcde`}),(0,M.jsx)(`rect`,{x:`40`,y:t+24,width:`214`,height:`80`,rx:`2`,fill:`#f0f0f1`}),(0,M.jsx)(`rect`,{x:`40`,y:e?24:140,width:`120`,height:`20`,rx:`4`,fill:`#3858e9`})]})},F=e=>{let[t,n]=(0,j.useState)(e.checked),r=(0,j.useCallback)((e,t)=>n(t),[]);return(0,M.jsx)(`div`,{style:{maxWidth:360},children:(0,M.jsx)(O,{...e,checked:t,onChange:r})})},I=F.bind({}),I.args={id:`placement-after-content`,name:`after_content`,title:`After the post content`,illustration:(0,M.jsx)(P,{}),checked:!1},L=F.bind({}),L.args={...I.args,checked:!0,previewUrl:`#`},R=F.bind({}),R.args={...I.args,disabled:!0},z=()=>{let[e,t]=(0,j.useState)({before_content:!0}),n=(0,j.useCallback)((e,n)=>t(t=>({...t,[e]:n})),[]);return(0,M.jsxs)(D,{children:[(0,M.jsx)(O,{id:`placement-before-content`,name:`before_content`,title:`Before the post content`,illustration:(0,M.jsx)(P,{before:!0}),checked:!!e.before_content,onChange:n}),(0,M.jsx)(O,{id:`placement-after-content`,name:`after_content`,title:`After the post content`,illustration:(0,M.jsx)(P,{}),checked:!!e.after_content,onChange:n})]})},B=[`_default`,`WithPreviewLink`,`Disabled`,`Grid`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = useCallback((_name: string, next: boolean) => setChecked(next), []);
  return <div style={{
    maxWidth: 360
  }}>
            <CheckboxCard {...args} checked={checked} onChange={handleChange} />
        </div>;
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = useCallback((_name: string, next: boolean) => setChecked(next), []);
  return <div style={{
    maxWidth: 360
  }}>
            <CheckboxCard {...args} checked={checked} onChange={handleChange} />
        </div>;
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = useCallback((_name: string, next: boolean) => setChecked(next), []);
  return <div style={{
    maxWidth: 360
  }}>
            <CheckboxCard {...args} checked={checked} onChange={handleChange} />
        </div>;
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    before_content: true
  });
  const handleChange = useCallback((name: string, next: boolean) => setSelected(prev => ({
    ...prev,
    [name]: next
  })), []);
  return <CheckboxCardGrid>
            <CheckboxCard id="placement-before-content" name="before_content" title="Before the post content" illustration={<Wireframe before />} checked={Boolean(selected.before_content)} onChange={handleChange} />
            <CheckboxCard id="placement-after-content" name="after_content" title="After the post content" illustration={<Wireframe />} checked={Boolean(selected.after_content)} onChange={handleChange} />
        </CheckboxCardGrid>;
}`,...z.parameters?.docs?.source}}}})))()}V();export{R as Disabled,z as Grid,L as WithPreviewLink,B as __namedExportsOrder,I as _default,N as default};