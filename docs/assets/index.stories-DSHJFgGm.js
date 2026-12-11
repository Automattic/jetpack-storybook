import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./clsx-C8siUMoS.js";import{t as i}from"./jsx-runtime-D5R6NvLm.js";import{n as a,t as o}from"./react-CkfAI8i4.js";import{i as s,n as c,r as l,t as u}from"./label-CXSOC07D.js";import{n as d,t as f}from"./checkbox-CQGyZ0x6.js";import{n as p,t as m}from"./text-BtQr96OP.js";import{n as h,t as g}from"./link-BtBB0po3.js";import{i as _,n as v,r as y,t as b}from"./content-Brvw5KoB.js";import{n as x,t as S}from"./full-bleed-Do0woo78.js";import{n as C,t as w}from"./stack-yGOB8b0K.js";function T({children:e,className:t}){return(0,D.jsx)(`div`,{className:r(`jp-checkbox-card-grid`,t),children:e})}function E({id:e,name:t,title:n,illustration:r,checked:i,onChange:a,disabled:s,actions:c}){let d=`${e}__title`,p=(0,o.useCallback)(e=>a(t,e),[t,a]);return(0,D.jsxs)(l,{disabled:s,children:[(0,D.jsx)(y,{className:`jp-checkbox-card`,"data-checked":i,children:(0,D.jsx)(b,{children:(0,D.jsxs)(S,{className:`jp-checkbox-card__surface`,children:[(0,D.jsx)(u,{className:`jp-checkbox-card__illustration`,children:r}),(0,D.jsx)(f,{id:e,className:`jp-checkbox-card__checkbox`,checked:i,onCheckedChange:p,"aria-labelledby":d})]})})}),(0,D.jsxs)(w,{gap:`xs`,direction:`column`,children:[(0,D.jsx)(m,{id:d,variant:`body-sm`,children:n}),c&&(0,D.jsx)(m,{variant:`body-sm`,render:(0,D.jsx)(`div`,{}),children:(0,D.jsx)(w,{gap:`md`,direction:`row`,children:c})})]})]})}var D;function O(){return(O=e((()=>{a(),_(),v(),x(),d(),s(),c(),C(),p(),n(),D=i()})))()}var k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{h(),k=t(),O(),A=i(),j={title:`JS Packages/Components/Checkbox Card`,component:E,argTypes:{illustration:{table:{disable:!0}},onChange:{table:{disable:!0}},actions:{table:{disable:!0}}}},M=({before:e})=>{let t=e?56:24;return(0,A.jsxs)(`svg`,{viewBox:`0 0 294 192`,"aria-hidden":`true`,children:[(0,A.jsx)(`rect`,{x:`40`,y:t,width:`214`,height:`12`,rx:`2`,fill:`#dcdcde`}),(0,A.jsx)(`rect`,{x:`40`,y:t+24,width:`214`,height:`80`,rx:`2`,fill:`#f0f0f1`}),(0,A.jsx)(`rect`,{x:`40`,y:e?24:140,width:`120`,height:`20`,rx:`4`,fill:`#3858e9`})]})},N=e=>{let[t,n]=(0,k.useState)(e.checked),r=(0,k.useCallback)((e,t)=>n(t),[]);return(0,A.jsx)(`div`,{style:{maxWidth:360},children:(0,A.jsx)(E,{...e,checked:t,onChange:r})})},P=N.bind({}),P.args={id:`placement-after-content`,name:`after_content`,title:`After the post content`,illustration:(0,A.jsx)(M,{}),checked:!1},F=N.bind({}),F.args={...P.args,checked:!0,actions:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(g,{href:`#`,children:`Preview and edit`}),(0,A.jsx)(g,{href:`#`,children:`Edit rules`})]})},I=N.bind({}),I.args={...P.args,disabled:!0},L=()=>{let[e,t]=(0,k.useState)({before_content:!0}),n=(0,k.useCallback)((e,n)=>t(t=>({...t,[e]:n})),[]);return(0,A.jsxs)(T,{children:[(0,A.jsx)(E,{id:`placement-before-content`,name:`before_content`,title:`Before the post content`,illustration:(0,A.jsx)(M,{before:!0}),checked:!!e.before_content,onChange:n}),(0,A.jsx)(E,{id:`placement-after-content`,name:`after_content`,title:`After the post content`,illustration:(0,A.jsx)(M,{}),checked:!!e.after_content,onChange:n})]})},R=[`_default`,`WithActions`,`Disabled`,`Grid`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = useCallback((_name: string, next: boolean) => setChecked(next), []);
  return <div style={{
    maxWidth: 360
  }}>
            <CheckboxCard {...args} checked={checked} onChange={handleChange} />
        </div>;
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = useCallback((_name: string, next: boolean) => setChecked(next), []);
  return <div style={{
    maxWidth: 360
  }}>
            <CheckboxCard {...args} checked={checked} onChange={handleChange} />
        </div>;
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  const handleChange = useCallback((_name: string, next: boolean) => setChecked(next), []);
  return <div style={{
    maxWidth: 360
  }}>
            <CheckboxCard {...args} checked={checked} onChange={handleChange} />
        </div>;
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => {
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
}`,...L.parameters?.docs?.source}}}})))()}z();export{I as Disabled,L as Grid,F as WithActions,R as __namedExportsOrder,P as _default,j as default};