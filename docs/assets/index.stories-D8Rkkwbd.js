import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,t as r}from"./build-module-7XocEGT8.js";import{n as i,t as a}from"./clsx-C8siUMoS.js";import{t as o}from"./jsx-runtime-D5R6NvLm.js";import{n as s,t as c}from"./react-CkfAI8i4.js";import{i as l,n as u,r as d,t as f}from"./radio-group-9bT9l5i3.js";import{i as p,n as m,r as h,t as g}from"./label-CXSOC07D.js";import{n as _,t as v}from"./item-CdhoZ_No.js";import{n as y,t as b}from"./text-BtQr96OP.js";import{n as x,t as S}from"./link-BtBB0po3.js";import{i as C,n as w,r as T,t as E}from"./content-Brvw5KoB.js";import{n as D,t as O}from"./full-bleed-Do0woo78.js";import{n as k,t as A}from"./stack-yGOB8b0K.js";function j({children:e,className:t}){return(0,N.jsx)(`div`,{className:a(`jp-radio-card-grid`,t),children:e})}function M({id:e,value:t,title:r,illustration:i,previewUrl:a,onPreviewClick:o,disabled:s}){let l=`${e}__title`,u=(0,c.useCallback)(()=>{o?.(t)},[t,o]);return(0,N.jsxs)(v,{disabled:s,children:[(0,N.jsx)(T,{className:`jp-radio-card`,children:(0,N.jsx)(E,{children:(0,N.jsxs)(O,{className:`jp-radio-card__surface`,children:[(0,N.jsx)(g,{className:`jp-radio-card__illustration`,children:i}),(0,N.jsx)(d,{id:e,className:`jp-radio-card__radio`,value:t,disabled:s,"aria-labelledby":l})]})})}),(0,N.jsxs)(A,{gap:`xs`,direction:`column`,children:[(0,N.jsx)(b,{id:l,variant:`body-sm`,children:r}),a&&(0,N.jsx)(S,{href:a,onClick:u,children:n(`Preview and edit`,`jetpack-components`)})]})]})}var N;function P(){return(P=e((()=>{s(),r(),C(),w(),D(),_(),m(),x(),l(),k(),y(),i(),N=o()})))()}var F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{p(),u(),F=t(),P(),I=o(),L={title:`JS Packages/Components/Radio Card`,component:M,argTypes:{illustration:{table:{disable:!0}},onPreviewClick:{table:{disable:!0}}}},R=({before:e})=>{let t=e?56:24;return(0,I.jsxs)(`svg`,{viewBox:`0 0 294 192`,"aria-hidden":`true`,children:[(0,I.jsx)(`rect`,{x:`40`,y:t,width:`214`,height:`12`,rx:`2`,fill:`#dcdcde`}),(0,I.jsx)(`rect`,{x:`40`,y:t+24,width:`214`,height:`80`,rx:`2`,fill:`#f0f0f1`}),(0,I.jsx)(`rect`,{x:`40`,y:e?24:140,width:`120`,height:`20`,rx:`4`,fill:`#3858e9`})]})},z=e=>{let[t,n]=(0,F.useState)(`after_content`);return(0,I.jsx)(h,{children:(0,I.jsx)(f,{value:t,onValueChange:n,"aria-label":`Where the block goes`,style:{maxWidth:736},children:(0,I.jsxs)(j,{children:[(0,I.jsx)(M,{...e,id:`placement-before-content`,value:`before_content`,title:`Before the post content`,illustration:(0,I.jsx)(R,{before:!0})}),(0,I.jsx)(M,{...e,id:`placement-after-content`,value:`after_content`,title:`After the post content`,illustration:(0,I.jsx)(R,{})})]})})})},B=z.bind({}),B.args={},V=z.bind({}),V.args={previewUrl:`#`},H=z.bind({}),H.args={disabled:!0},U=[`_default`,`WithPreviewLink`,`Disabled`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string>('after_content');
  return <Field.Root>
            <RadioGroup value={value} onValueChange={setValue} aria-label="Where the block goes" style={{
      maxWidth: 736
    }}>
                <RadioCardGrid>
                    <RadioCard {...args} id="placement-before-content" value="before_content" title="Before the post content" illustration={<Wireframe before />} />
                    <RadioCard {...args} id="placement-after-content" value="after_content" title="After the post content" illustration={<Wireframe />} />
                </RadioCardGrid>
            </RadioGroup>
        </Field.Root>;
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string>('after_content');
  return <Field.Root>
            <RadioGroup value={value} onValueChange={setValue} aria-label="Where the block goes" style={{
      maxWidth: 736
    }}>
                <RadioCardGrid>
                    <RadioCard {...args} id="placement-before-content" value="before_content" title="Before the post content" illustration={<Wireframe before />} />
                    <RadioCard {...args} id="placement-after-content" value="after_content" title="After the post content" illustration={<Wireframe />} />
                </RadioCardGrid>
            </RadioGroup>
        </Field.Root>;
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string>('after_content');
  return <Field.Root>
            <RadioGroup value={value} onValueChange={setValue} aria-label="Where the block goes" style={{
      maxWidth: 736
    }}>
                <RadioCardGrid>
                    <RadioCard {...args} id="placement-before-content" value="before_content" title="Before the post content" illustration={<Wireframe before />} />
                    <RadioCard {...args} id="placement-after-content" value="after_content" title="After the post content" illustration={<Wireframe />} />
                </RadioCardGrid>
            </RadioGroup>
        </Field.Root>;
}`,...H.parameters?.docs?.source}}}})))()}W();export{H as Disabled,V as WithPreviewLink,U as __namedExportsOrder,B as _default,L as default};