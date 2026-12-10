import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{t as n}from"./react--9Fv05TL.js";import{n as r,t as i}from"./clsx-C8siUMoS.js";import{t as a}from"./jsx-runtime-D5R6NvLm.js";import{r as o,t as s}from"./global-charts-provider-BPDtzl87.js";import{d as c,f as l}from"./chart-layout-wYK022Cy.js";import{r as u,t as d}from"./line-chart-D4TbH88Z.js";import{n as f,t as p}from"./with-responsive-CrzcTOJY.js";import{l as m,n as h,s as g,t as _}from"./chart-decorator-EBh1FVhJ.js";var v,y;function b(){return(b=e((()=>{v=`_sparkline_1wmvj_1`,y={sparkline:v,"sparkline--empty":`_sparkline--empty_1wmvj_13`}})))()}var x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),x=n(),o(),c(),u(),p(),b(),S=a(),C=100,w=40,T=(e,t,n)=>{let r=new Date(2e3,0,1);return[{label:`sparkline`,data:e.map((e,t)=>({date:new Date(r.getTime()+t*864e5),value:e})),options:{stroke:t,seriesLineStyle:n?{strokeWidth:n}:void 0}}]},E=(0,x.forwardRef)(({data:e,width:t=C,height:n=w,color:r,strokeWidth:a,withGradientFill:o=!0,gradient:c,className:u,chartId:f,margin:p,animation:m},h)=>{let g=l(),_=(0,x.useContext)(s),v=g.sparkline?.strokeWidth??1.5,b=a??v,E=(0,x.useMemo)(()=>!e||e.length===0?[]:T(e,r,b),[e,r,b]),D=(0,x.useMemo)(()=>{let e=g.sparkline?.margin??{top:2,right:2,bottom:2,left:2},t=p??e;return{...e,...t}},[p,g.sparkline?.margin]),O=(0,x.useMemo)(()=>!c||E.length===0?E:E.map(e=>({...e,options:{...e.options,gradient:{from:c.from||r||`#000000`,to:c.to||`#ffffff`,fromOpacity:c.fromOpacity??.5,toOpacity:c.toOpacity??0}}})),[E,c,r]);if(!e||e.length===0)return(0,S.jsx)(`div`,{ref:h,className:i(`sparkline`,y.sparkline,y[`sparkline--empty`],u),style:{width:t,height:n},"data-testid":`sparkline-empty`});if(e.length===1){let e=t/2,a=n/2,o=r||_?.getElementStyles({index:0}).color||`#000000`;return(0,S.jsx)(`div`,{ref:h,className:i(`sparkline`,y.sparkline,y[`sparkline--single-point`],u),style:{width:t,height:n},"data-testid":`sparkline-single-point`,children:(0,S.jsx)(`svg`,{width:t,height:n,"aria-hidden":`true`,children:(0,S.jsx)(`circle`,{cx:e,cy:a,r:b*1.5,fill:o})})})}return(0,S.jsx)(`div`,{ref:h,className:i(`sparkline`,y.sparkline,u),"data-testid":`sparkline`,children:(0,S.jsx)(d,{data:O,width:t,height:n,margin:D,chartId:f,withGradientFill:o,withTooltips:!1,showLegend:!1,gridVisibility:`none`,options:{axis:{x:{display:!1},y:{display:!1}}},curveType:`monotone`,animation:m})})}),E.displayName=`SparklineComponent`,D=E,D.displayName=`SparklineUnresponsive`,O=f(D)})))()}var A=t({Animation:()=>V,AspectRatio:()=>I,Dashboard:()=>B,Default:()=>P,EmptyData:()=>L,Responsive:()=>F,SinglePoint:()=>R,TwoPoints:()=>z,__namedExportsOrder:()=>H,default:()=>M}),j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{k(),h(),g(),j=a(),M={title:`JS Packages/Charts Library/Charts/Sparkline`,component:O,parameters:{layout:`centered`},decorators:[_],argTypes:{data:{control:`object`,description:`Array of numeric values to plot`,table:{category:`Data`}},width:{control:{type:`number`,min:50,max:400},description:`Width of the sparkline in pixels`,table:{category:`Dimensions`}},height:{control:{type:`number`,min:20,max:200},description:`Height of the sparkline in pixels`,table:{category:`Dimensions`}},color:{control:`color`,description:`Color for the line stroke`,table:{category:`Visual Style`}},strokeWidth:{control:{type:`number`,min:1,max:5},description:`Line stroke width in pixels`,table:{category:`Visual Style`}},withGradientFill:{control:`boolean`,description:`Whether to render gradient fill beneath the line`,table:{category:`Visual Style`}},gradient:{control:`object`,description:`Gradient configuration`,table:{category:`Visual Style`}},className:{control:`text`,description:`Additional CSS class name`,table:{category:`Styling`}},margin:{control:`object`,description:`Margin around the chart`,table:{category:`Dimensions`}},animation:{control:`boolean`,description:`Enable entry animation on initial render`,table:{category:`Visual Style`}},...m}},N=[10,15,12,18,22,25,23,28],P={args:{data:N,width:120,height:48,containerHeight:`100px`}},F={args:{data:P.args?.data,color:`#9C27B0`}},I={args:{data:P.args?.data,color:`#9C27B0`,aspectRatio:.3}},L={args:{...P.args,data:[]}},R={args:{...P.args,data:[42],color:`#9C27B0`}},z={args:{...P.args,data:[10,20],color:`#3F51B5`}},B={render:()=>(0,j.jsx)(`div`,{style:{display:`flex`,gap:`24px`,flexWrap:`wrap`},children:[{label:`Speeding up`,value:28,data:[10,15,12,18,22,25,23,28],color:`#4CAF50`},{label:`Efficient`,value:90,data:[80,82,85,83,87,90,88,92],color:`#2196F3`},{label:`Unstable`,value:65,data:[50,75,45,80,40,85,55,65],color:`#FF9800`}].map(e=>(0,j.jsxs)(`div`,{style:{padding:`16px`,border:`1px solid #e0e0e0`,borderRadius:`8px`,minWidth:`200px`},children:[(0,j.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,marginBottom:`8px`},children:[(0,j.jsx)(`span`,{style:{fontSize:`14px`,color:`#666`},children:e.label}),(0,j.jsx)(`span`,{style:{fontSize:`18px`,fontWeight:`bold`},children:e.value})]}),(0,j.jsx)(O,{data:e.data,width:180,height:48,color:e.color})]},e.label))}),args:{containerHeight:`150px`}},V={args:{...P.args,animation:!0}},H=[`Default`,`Responsive`,`AspectRatio`,`EmptyData`,`SinglePoint`,`TwoPoints`,`Dashboard`,`Animation`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    data: defaultData,
    width: 120,
    height: 48,
    containerHeight: '100px'
  }
}`,...P.parameters?.docs?.source},description:{story:`Basic sparkline with all controls available for customization.
Use the controls panel to experiment with colors, gradients, dimensions, and data.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    data: Default.args?.data,
    color: '#9C27B0'
  }
}`,...F.parameters?.docs?.source},description:{story:`Responsive sparkline that fills the container.
Drag the corner of the container to resize and see the sparkline adapt.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    data: Default.args?.data,
    color: '#9C27B0',
    aspectRatio: 0.3
  }
}`,...I.parameters?.docs?.source},description:{story:`Sparkline with an aspect ratio.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: []
  }
}`,...L.parameters?.docs?.source},description:{story:`Empty data renders an empty container gracefully.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: [42],
    color: '#9C27B0'
  }
}`,...R.parameters?.docs?.source},description:{story:`Single data point renders as a circle instead of a line.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: [10, 20],
    color: '#3F51B5'
  }
}`,...z.parameters?.docs?.source},description:{story:`Two data points render as a minimal line segment.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => {
    const metrics = [{
      label: 'Speeding up',
      value: 28,
      data: [10, 15, 12, 18, 22, 25, 23, 28],
      color: '#4CAF50'
    }, {
      label: 'Efficient',
      value: 90,
      data: [80, 82, 85, 83, 87, 90, 88, 92],
      color: '#2196F3'
    }, {
      label: 'Unstable',
      value: 65,
      data: [50, 75, 45, 80, 40, 85, 55, 65],
      color: '#FF9800'
    }];
    return <div style={{
      display: 'flex',
      gap: '24px',
      flexWrap: 'wrap'
    }}>
                {metrics.map(metric => <div key={metric.label} style={{
        padding: '16px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        minWidth: '200px'
      }}>
                        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '8px'
        }}>
                            <span style={{
            fontSize: '14px',
            color: '#666'
          }}>{metric.label}</span>
                            <span style={{
            fontSize: '18px',
            fontWeight: 'bold'
          }}>{metric.value}</span>
                        </div>
                        <Sparkline data={metric.data} width={180} height={48} color={metric.color} />
                    </div>)}
            </div>;
  },
  args: {
    containerHeight: '150px'
  }
}`,...B.parameters?.docs?.source},description:{story:`Dashboard example showing sparklines in metric cards - a common real-world use case.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    animation: true
  }
}`,...V.parameters?.docs?.source},description:{story:`Sparkline with entry animation that creates a smooth rising effect.
The animation respects the user's prefers-reduced-motion setting for accessibility.`,...V.parameters?.docs?.description}}}})))()}export{F as a,A as c,L as i,U as l,B as n,R as o,P as r,z as s,V as t};