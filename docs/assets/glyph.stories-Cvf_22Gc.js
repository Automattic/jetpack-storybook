import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{n as r,r as i}from"./global-charts-provider-BPDtzl87.js";import{n as a,t as o}from"./use-global-charts-context-dVOmL33d.js";import{n as s,r as c}from"./line-chart-D4TbH88Z.js";import{a as l,i as u,n as d,o as f,r as p,t as m}from"./config-B53Afczh.js";import{a as h,l as g,s as _}from"./chart-decorator-EBh1FVhJ.js";var v=t({Custom:()=>O,CustomPerDataPoint:()=>P,CustomSvg:()=>A,End:()=>D,InTooltip:()=>M,InTooltipUnpositioned:()=>N,Start:()=>E,__namedExportsOrder:()=>F,default:()=>S}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{f(),o(),i(),_(),c(),d(),y=n(),b={...h,glyph:m},x=(e,{args:t})=>{let n=t,i=n.themeName,a=b[i||`default`];return(0,y.jsx)(r,{theme:a,children:(0,y.jsx)(`div`,{style:{resize:`both`,overflow:`auto`,padding:`2rem`,width:`800px`,height:n.containerHeight||`400px`,maxWidth:`1200px`,border:`1px dashed #ccc`,display:`inline-block`},children:(0,y.jsx)(e,{})})})},S={...p,title:`JS Packages/Charts Library/Charts/Line Chart/Glyphs`,component:p.component,decorators:[x],argTypes:{...p.argTypes,themeName:{...g.themeName,options:[`default`,`custom`,`glyph`]},withStartGlyphs:{control:`boolean`,description:`Show glyphs at line start`,table:{category:`Glyphs`}},withEndGlyphs:{control:`boolean`,description:`Show glyphs at line end`,table:{category:`Glyphs`}},withLegendGlyph:{control:`boolean`,description:`Show glyphs in legend`,table:{category:`Glyphs`}},glyphType:{control:`radio`,options:[`default`,`star`,`heart`],description:`Glyph shape`,table:{category:`Glyphs`}},glyphSize:{control:{type:`range`,min:4,max:16,step:1},description:`Glyph size (radius)`,table:{category:`Glyphs`}}}},C=({color:e,size:t,x:n,y:r})=>{let i=typeof n==`number`&&typeof r==`number`&&(n!==0||r!==0)?{transform:`translate(${n}, ${r})`}:{};return(0,y.jsx)(`g`,{...i,children:(0,y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:t*2,height:t*2,viewBox:`0 0 24 24`,style:{overflow:`visible`,pointerEvents:`none`},children:(0,y.jsx)(`path`,{d:`M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`,fill:e,stroke:e,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,transform:`translate(-12, -12)`})})})},w=e=>{let{glyphType:t,glyphSize:n,...r}=e,i=r.renderGlyph;t===`star`?i=({color:e,size:t,x:n,y:r})=>(0,y.jsx)(l,{top:r,left:n,size:t*t,fill:e}):t===`heart`&&(i=({color:e,size:t,x:n,y:r})=>(0,y.jsx)(C,{color:e,size:t,x:n,y:r}));let a=n?{radius:n}:r.glyphStyle;return(0,y.jsx)(s,{...r,renderGlyph:i,glyphStyle:a})},T={...u,withStartGlyphs:!0},E=w.bind({}),E.args={...T},D=w.bind({}),D.args={...T,withStartGlyphs:!1,withEndGlyphs:!0},O=w.bind({}),O.args={...T,withLegendGlyph:!0,renderGlyph:({color:e,size:t,x:n,y:r})=>(0,y.jsx)(l,{top:r,left:n,size:t*t,fill:e}),glyphStyle:{radius:10}},k=({color:e,size:t,x:n,y:r})=>{let i=typeof n==`number`&&typeof r==`number`&&(n!==0||r!==0)?{transform:`translate(${n}, ${r})`}:{};return(0,y.jsx)(`g`,{...i,children:(0,y.jsx)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:t*2,height:t*2,viewBox:`0 0 24 24`,style:{overflow:`visible`,pointerEvents:`none`},children:(0,y.jsx)(`path`,{d:`M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`,fill:e,stroke:e,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,transform:`translate(-12, -12)`})})})},A=w.bind({}),A.args={...T,withLegendGlyph:!0,renderGlyph:({color:e,size:t,x:n,y:r})=>(0,y.jsx)(k,{color:e,size:t,x:n,y:r}),glyphStyle:{radius:8}},j=({tooltipData:e})=>{let{getElementStyles:t}=a();return(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`div`,{style:{marginBottom:`0.5rem`},children:e?.nearestDatum?.datum?.date?.toLocaleDateString()}),(0,y.jsx)(`div`,{children:Object.entries(e?.datumByKey||{}).map(([e,n],r)=>{let{datum:i}=n;return(0,y.jsx)(`div`,{children:(0,y.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`0.5rem`,marginBottom:`0.2rem`},children:[(0,y.jsx)(`svg`,{width:20,height:20,children:(0,y.jsx)(l,{size:100,top:10,left:10,fill:`#fff`,stroke:t({index:r}).color})}),e,`: `,i.value]})},e)})})]})},M=w.bind({}),M.args={...T,renderGlyph:({color:e,size:t,x:n,y:r})=>(0,y.jsx)(l,{top:r,left:n,size:t*t,fill:`#fff`,stroke:e}),glyphStyle:{radius:10},renderTooltip:j},N=w.bind({}),N.args={...T,withStartGlyphs:!1,renderGlyph:({color:e,size:t})=>(0,y.jsx)(l,{size:t*t,fill:e}),glyphStyle:{radius:10},renderTooltip:j},N.parameters={docs:{description:{story:"A `renderGlyph` that leaves out `left` and `top`. The chart positions the tooltip glyph on its datum, so this renderer lands correctly without reading `x` and `y`; the tooltip rows carry inline SVG icons that stay on their line."}}},P=w.bind({}),P.args={...T,showLegend:!0,withStartGlyphs:!0,withLegendGlyph:!0,themeName:`glyph`,glyphStyle:{radius:8}},F=[`Start`,`End`,`Custom`,`CustomSvg`,`InTooltip`,`InTooltipUnpositioned`,`CustomPerDataPoint`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`args => {
  const {
    glyphType,
    glyphSize,
    ...chartProps
  } = args;

  // Determine renderGlyph based on glyphType control
  let renderGlyph = chartProps.renderGlyph;
  if (glyphType === 'star') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <GlyphStar top={y} left={x} size={size * size} fill={color} />;
  } else if (glyphType === 'heart') {
    renderGlyph = ({
      color,
      size,
      x,
      y
    }) => <CustomHeartGlyph color={color} size={size} x={x} y={y} />;
  }

  // Determine glyphStyle based on glyphSize control
  const glyphStyle = glyphSize ? {
    radius: glyphSize
  } : chartProps.glyphStyle;
  return <LineChart {...chartProps} renderGlyph={renderGlyph} glyphStyle={glyphStyle} />;
}`,...P.parameters?.docs?.source}}}})))()}export{v as n,I as r,E as t};