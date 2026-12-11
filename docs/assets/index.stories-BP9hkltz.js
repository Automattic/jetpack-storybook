import{n as e,r as t,s as n}from"./rolldown-runtime-DJdMvP4l.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{a as i,r as a}from"./src-BZLesMDR.js";import{n as o,t as s}from"./Text-CEcnWY2I.js";import{Q as c}from"./chart-instance-context-DIemTwSA.js";import{n as l,t as u}from"./use-global-charts-context-dVOmL33d.js";import{c as d,l as f,n as p,r as m,s as h,t as g}from"./chart-decorator-D0l9eRwT.js";import{O as _,S as v,v as y}from"./sample-data-C7RpbLjn.js";import{n as b,t as x}from"./bar-list-chart-B9Ir36SA.js";function S(e){let{className:t,innerRef:n,...r}=e;return(0,w.jsx)(`circle`,{ref:n,className:(0,C.default)(`visx-circle`,t),...r})}var C,w;function T(){return(T=e((()=>{C=n(c()),w=r()})))()}var E=t({Animation:()=>N,AspectRatio:()=>j,CustomLabelComponent:()=>F,CustomValueComponent:()=>I,Default:()=>k,FixedDimensions:()=>A,MultiSeries:()=>M,__namedExportsOrder:()=>L,default:()=>O}),D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{i(),T(),o(),u(),p(),h(),y(),b(),D=r(),O={title:`JS Packages/Charts Library/Charts/Bar List Chart`,component:x,parameters:{layout:`centered`},decorators:[g],argTypes:{...m,...f}},k={args:{...d,withTooltips:!0,data:_}},A={args:{...k.args,width:600,height:300}},j={args:{...k.args,aspectRatio:.3}},M={args:{...k.args,data:v}},N={args:{...k.args,animation:!0}},P=e=>{let{getElementStyles:t}=l(),n=t({index:1}).color;return(0,D.jsx)(x,{...e,options:{...e.options,labelComponent:({textProps:e,x:t,y:r,label:i,formatter:a})=>(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(S,{cx:t+6,cy:r,r:8,fill:n}),(0,D.jsx)(s,{...e,textAnchor:`start`,x:t+24,y:r,fontWeight:500,children:a(i)})]})}})},F={args:{...k.args,data:_,width:450,margin:{top:0,right:100,bottom:0,left:0},options:{xScale:{},yScale:{}}},render:e=>(0,D.jsx)(P,{...e})},I={args:{...k.args,data:v,width:450,margin:{top:0,right:100,bottom:0,left:0},options:{xScale:{},yScale:{},valueComponent:({textProps:e,x:t,y:n,value:r,formatter:i,data:a,index:o})=>{let c=a[0].data[o].value,l=a[1].data[o].value,u=l===0?0:((c-l)/l*100).toFixed(0);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(s,{...e,textAnchor:`end`,x:t,y:n,dx:-50,fontWeight:500,children:i(r)}),(0,D.jsx)(s,{...e,textAnchor:`end`,x:t,y:n,dx:-10,fill:`#008A20`,fontWeight:500,children:`${Number(u)>0?`+`:``}${u}%`})]})},valueFormatter:e=>`$${a(e)}`}}},L=[`Default`,`FixedDimensions`,`AspectRatio`,`MultiSeries`,`Animation`,`CustomLabelComponent`,`CustomValueComponent`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...sharedThemeArgs,
    withTooltips: true,
    data: salesByProduct
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: 600,
    height: 300
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    aspectRatio: 0.3
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: salesByChannel
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    animation: true
  }
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: salesByProduct,
    width: 450,
    margin: {
      top: 0,
      right: 100,
      bottom: 0,
      left: 0
    },
    options: {
      xScale: {},
      yScale: {}
    }
  },
  render: args => <BarListChartWithCircleLabels {...args} />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: salesByChannel,
    width: 450,
    margin: {
      top: 0,
      right: 100,
      bottom: 0,
      left: 0
    },
    options: {
      xScale: {},
      yScale: {},
      valueComponent: ({
        textProps,
        x,
        y,
        value,
        formatter,
        data,
        index
      }) => {
        const currentValue = data[0].data[index].value;
        const previousValue = data[1].data[index].value;
        const percentage = previousValue === 0 ? 0 : ((currentValue - previousValue) / previousValue * 100).toFixed(0);
        return <>
                        <Text {...textProps} textAnchor="end" x={x} y={y} dx={-50} fontWeight={500}>
                            {formatter(value)}
                        </Text>
                        <Text {...textProps} textAnchor="end" x={x} y={y} dx={-10} fill="#008A20" fontWeight={500}>
                            {\`\${Number(percentage) > 0 ? '+' : ''}\${percentage}%\`}
                        </Text>
                    </>;
      },
      valueFormatter: (value: number) => \`$\${formatNumberCompact(value)}\`
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}export{M as a,k as i,F as n,E as o,I as r,R as s,N as t};