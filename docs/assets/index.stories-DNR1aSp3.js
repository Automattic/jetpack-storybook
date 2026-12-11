import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{c as r,l as i,n as a,r as o,s,t as c}from"./chart-decorator-D0l9eRwT.js";import{n as l,r as u,t as d}from"./legend-config-BJNmPMX1.js";import{T as f,v as p}from"./sample-data-C7RpbLjn.js";import{n as m,r as h,t as g}from"./pie-chart-Bdcx88RB.js";var _=t({Animation:()=>C,CompositionAPI:()=>D,CustomLabelColors:()=>O,Default:()=>b,ErrorStates:()=>k,FixedDimensions:()=>S,WithCompositionLegend:()=>E,WithLegend:()=>T,WithSize:()=>x,WithTooltips:()=>w,__namedExportsOrder:()=>A,default:()=>y}),v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{a(),l(),p(),s(),h(),v=n(),y={title:`JS Packages/Charts Library/Charts/Pie Chart`,component:m,parameters:{layout:`centered`},decorators:[c],argTypes:{...o,...i,...u,legendValueDisplay:{control:{type:`select`},options:[`percentage`,`value`,`valueDisplay`,`none`],table:{category:`Legend`},description:`What type of value to display in the legend when showValues is true. Note: Enable "showLegend" to see the effect of this control.`},size:{control:{type:`range`,min:100,max:800,step:10,default:400},description:`Maximum diameter of the pie in pixels. The pie shrinks if the container is smaller. When omitted, fills available space.`,table:{category:`Dimensions`}},thickness:{control:{type:`range`,min:0,max:1,step:.01},description:`Thickness of the pie (1 = full pie, <1 = donut)`,table:{category:`Visual Style`}},padding:{control:{type:`range`,min:0,max:100,step:1},description:`Internal padding around the chart`,table:{category:`Dimensions`}},gapScale:{control:{type:`range`,min:0,max:1,step:.01},description:`Scale of gaps between segments (0 = no gaps)`,table:{category:`Visual Style`}},cornerScale:{control:{type:`range`,min:0,max:1,step:.01},description:`Scale of rounded corners on segments (0 = sharp corners)`,table:{category:`Visual Style`}},labelTextColor:{control:{type:`color`},description:"Color of the label text on dark slices, and on a label plate regardless of slice color. Sets `--a8c-charts-color-label-inverse`.",table:{category:`Labels`}},labelBackgroundColor:{control:{type:`color`},description:"Background color for labels on pie segments. Sets `--a8c-charts-color-label-background`.",table:{category:`Labels`}},showLabels:{control:`boolean`,description:`Show or hide labels on pie segments`,table:{category:`Labels`}}},render:({labelTextColor:e,labelBackgroundColor:t,...n})=>{let r=d(n),i=(0,v.jsx)(m,{...n,legend:r});return e||t?(0,v.jsx)(`div`,{style:{"--a8c-charts-color-label-inverse":e,"--a8c-charts-color-label-background":t},children:i}):i}},b={args:{...r,thickness:1,gapScale:0,cornerScale:0,withTooltips:!1,data:f,containerWidth:`432px`,containerHeight:`432px`}},x={args:{...b.args,size:200}},S={args:{...b.args,width:300,height:300}},C={args:{...b.args,animation:!0}},w={args:{...b.args,withTooltips:!0},parameters:{docs:{description:{story:`Pie chart with interactive tooltips that appear on hover.`}}}},T={args:{...b.args,showLegend:!0},parameters:{docs:{description:{story:"Props-based legend using `showLegend` and the `legend` config object. Use Storybook controls to adjust legend position, alignment, orientation, shape, and interactivity."}}}},E={render:e=>{let t=d(e);return(0,v.jsx)(m,{...e,legend:{interactive:t?.interactive},chartId:`composition-pie-chart`,children:(0,v.jsx)(m.Legend,{...t})})},args:{data:f},parameters:{docs:{description:{story:"Composition API using `<PieChart.Legend />` as a child component for explicit legend placement and configuration. This is the recommended approach for flexible legend positioning."}}}},D={render:e=>{let t=e.data||[{label:`Desktop`,value:45},{label:`Mobile`,value:30},{label:`Tablet`,value:25}];return(0,v.jsxs)(g,{data:t,size:400,withTooltips:!0,thickness:.7,legendValueDisplay:e.legendValueDisplay||`value`,children:[(0,v.jsx)(g.HTML,{children:(0,v.jsx)(`h3`,{style:{textAlign:`center`,marginBottom:`20px`},children:`Device Usage Distribution`})}),(0,v.jsxs)(g.SVG,{children:[(0,v.jsx)(`text`,{x:0,y:0,textAnchor:`middle`,style:{fontSize:`24px`,fontWeight:`bold`},children:`100%`}),(0,v.jsx)(`text`,{x:0,y:20,textAnchor:`middle`,style:{fontSize:`14px`,fill:`#666`},children:`Total Users`})]}),(0,v.jsxs)(g.HTML,{children:[(0,v.jsx)(g.Legend,{position:`bottom`,orientation:`horizontal`,alignment:`center`}),(0,v.jsxs)(`div`,{style:{marginTop:`20px`,padding:`10px`,backgroundColor:`#f5f5f5`,borderRadius:`4px`,fontSize:`14px`,color:`#666`},children:[(0,v.jsx)(`p`,{style:{margin:0},children:`This example demonstrates the composition API where you can add:`}),(0,v.jsxs)(`ul`,{style:{margin:`5px 0 0 20px`,padding:0},children:[(0,v.jsx)(`li`,{children:`SVG elements inside the chart using PieChart.SVG`}),(0,v.jsx)(`li`,{children:`HTML elements outside the chart using PieChart.HTML`}),(0,v.jsx)(`li`,{children:`Mix regular children with compound components`})]})]})]})]})},args:{data:f,containerHeight:`700px`,containerWidth:`600px`},parameters:{docs:{description:{story:`Demonstrates the compound component pattern for PieChart composition.

Use \`<PieChart.SVG>\` to add custom SVG elements inside the chart area, and \`<PieChart.HTML>\` to add HTML elements outside the SVG.

This pattern provides:
- Clear intent about where children should render
- Type safety for different content types
- Flexibility to extend the chart with custom elements
- Backward compatibility with existing implementations`}}}},O={args:{...b.args,showLegend:!0,thickness:.85,data:[{label:`Desktop`,value:45e3,valueDisplay:`45K`,color:`#FF6B6B`},{label:`Mobile`,value:35e3,valueDisplay:`35K`,color:`#4ECDC4`},{label:`Tablet`,value:2e4,valueDisplay:`20K`,color:`#45B7D1`}],labelTextColor:`#FFFFFF`,labelBackgroundColor:`rgba(0, 0, 0, 0.75)`},parameters:{docs:{description:{story:`This example demonstrates how to enable label backgrounds for enhanced readability. By default a label has no plate behind it, so it reads straight off the slice.

**Key Features:**
- **Label text**: white, for contrast against the dark plate — \`--a8c-charts-color-label-inverse\`
- **Label plate**: dark and semi-transparent, \`rgba(0, 0, 0, 0.75)\` — \`--a8c-charts-color-label-background\`, \`transparent\` by default
- **Custom segment colors**: bright colors that would make default dark text hard to read
- **Opt-in enhancement**: the plate appears only once you set its role

The controls below set the two roles on a wrapper around the chart, which is how a consumer declares them.`}}}},k={render:()=>(0,v.jsxs)(`div`,{style:{display:`grid`,gap:`2rem`,gridTemplateColumns:`repeat(2, 1fr)`},children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h3`,{children:`Empty Data`}),(0,v.jsx)(m,{height:300,data:[]})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h3`,{children:`Negative Values`}),(0,v.jsx)(m,{height:300,data:[{label:`A`,value:-30},{label:`B`,value:130}]})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h3`,{children:`Single Data Point`}),(0,v.jsx)(m,{height:300,data:[{label:`A`,value:100}]})]})]}),args:{containerHeight:`600px`},parameters:{docs:{description:{story:`Examples of how the pie chart handles various error states and edge cases.`}}}},A=[`Default`,`WithSize`,`FixedDimensions`,`Animation`,`WithTooltips`,`WithLegend`,`WithCompositionLegend`,`CompositionAPI`,`CustomLabelColors`,`ErrorStates`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...sharedThemeArgs,
    thickness: 1,
    gapScale: 0,
    cornerScale: 0,
    withTooltips: false,
    data,
    containerWidth: '432px',
    containerHeight: '432px'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    size: 200
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    width: 300,
    height: 300
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    animation: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    withTooltips: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Pie chart with interactive tooltips that appear on hover.'
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showLegend: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Props-based legend using \`showLegend\` and the \`legend\` config object. Use Storybook controls to adjust legend position, alignment, orientation, shape, and interactivity.'
      }
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => {
    const legend = extractLegendConfig<ChartLegendConfig<DataPointPercentage[]>>(args);
    return <PieChart {...args} legend={{
      interactive: legend?.interactive
    }} chartId="composition-pie-chart">
                <PieChart.Legend {...legend} />
            </PieChart>;
  },
  args: {
    data
  },
  parameters: {
    docs: {
      description: {
        story: 'Composition API using \`<PieChart.Legend />\` as a child component for explicit legend placement and configuration. This is the recommended approach for flexible legend positioning.'
      }
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => {
    const chartData = args.data || [{
      label: 'Desktop',
      value: 45
    }, {
      label: 'Mobile',
      value: 30
    }, {
      label: 'Tablet',
      value: 25
    }];
    return <PieChartUnresponsive data={chartData} size={400} withTooltips={true} thickness={0.7} legendValueDisplay={args.legendValueDisplay || 'value'}>
                <PieChartUnresponsive.HTML>
                    <h3 style={{
          textAlign: 'center',
          marginBottom: '20px'
        }}>Device Usage Distribution</h3>
                </PieChartUnresponsive.HTML>

                <PieChartUnresponsive.SVG>
                    <text x={0} y={0} textAnchor="middle" style={{
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
                        100%
                    </text>
                    <text x={0} y={20} textAnchor="middle" style={{
          fontSize: '14px',
          fill: '#666'
        }}>
                        Total Users
                    </text>
                </PieChartUnresponsive.SVG>

                <PieChartUnresponsive.HTML>
                    <PieChartUnresponsive.Legend position="bottom" orientation="horizontal" alignment="center" />
                    <div style={{
          marginTop: '20px',
          padding: '10px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
          fontSize: '14px',
          color: '#666'
        }}>
                        <p style={{
            margin: 0
          }}>
                            This example demonstrates the composition API where you can add:
                        </p>
                        <ul style={{
            margin: '5px 0 0 20px',
            padding: 0
          }}>
                            <li>SVG elements inside the chart using PieChart.SVG</li>
                            <li>HTML elements outside the chart using PieChart.HTML</li>
                            <li>Mix regular children with compound components</li>
                        </ul>
                    </div>
                </PieChartUnresponsive.HTML>
            </PieChartUnresponsive>;
  },
  args: {
    data,
    containerHeight: '700px',
    containerWidth: '600px'
  },
  parameters: {
    docs: {
      description: {
        story: \`Demonstrates the compound component pattern for PieChart composition.

Use \\\`<PieChart.SVG>\\\` to add custom SVG elements inside the chart area, and \\\`<PieChart.HTML>\\\` to add HTML elements outside the SVG.

This pattern provides:
- Clear intent about where children should render
- Type safety for different content types
- Flexibility to extend the chart with custom elements
- Backward compatibility with existing implementations\`
      }
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    showLegend: true,
    thickness: 0.85,
    // Slightly thinner for better label visibility
    data: [{
      label: 'Desktop',
      value: 45000,
      valueDisplay: '45K',
      color: '#FF6B6B' // Light red segment
    }, {
      label: 'Mobile',
      value: 35000,
      valueDisplay: '35K',
      color: '#4ECDC4' // Light teal segment
    }, {
      label: 'Tablet',
      value: 20000,
      valueDisplay: '20K',
      color: '#45B7D1' // Light blue segment
    }],
    labelTextColor: '#FFFFFF',
    // White text for contrast against dark background
    labelBackgroundColor: 'rgba(0, 0, 0, 0.75)' // Dark semi-transparent background
  },
  parameters: {
    docs: {
      description: {
        story: \`This example demonstrates how to enable label backgrounds for enhanced readability. By default a label has no plate behind it, so it reads straight off the slice.

**Key Features:**
- **Label text**: white, for contrast against the dark plate — \\\`--a8c-charts-color-label-inverse\\\`
- **Label plate**: dark and semi-transparent, \\\`rgba(0, 0, 0, 0.75)\\\` — \\\`--a8c-charts-color-label-background\\\`, \\\`transparent\\\` by default
- **Custom segment colors**: bright colors that would make default dark text hard to read
- **Opt-in enhancement**: the plate appears only once you set its role

The controls below set the two roles on a wrapper around the chart, which is how a consumer declares them.\`
      }
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '2rem',
    gridTemplateColumns: 'repeat(2, 1fr)'
  }}>
            <div>
                <h3>Empty Data</h3>
                <PieChart height={300} data={[]} />
            </div>
            <div>
                <h3>Negative Values</h3>
                <PieChart height={300} data={[{
        label: 'A',
        value: -30
      }, {
        label: 'B',
        value: 130
      }]} />
            </div>
            <div>
                <h3>Single Data Point</h3>
                <PieChart height={300} data={[{
        label: 'A',
        value: 100
      }]} />
            </div>
        </div>,
  args: {
    containerHeight: '600px'
  },
  parameters: {
    docs: {
      description: {
        story: 'Examples of how the pie chart handles various error states and edge cases.'
      }
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}export{k as a,w as c,b as i,_ as l,D as n,E as o,O as r,x as s,C as t,j as u};