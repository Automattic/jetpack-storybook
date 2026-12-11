import{n as e,r as t,s as n}from"./rolldown-runtime-DJdMvP4l.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{Q as i}from"./chart-instance-context-DIemTwSA.js";import{n as a,r as o}from"./line-chart-CIx6zZcY.js";import{S as s,_ as c}from"./xy-chart-tooltip-G4UnRret.js";import{c as l,i as u,l as d,n as f,r as p,s as m,u as h}from"./config-CL3jIf7B.js";import{j as g,v as _}from"./sample-data-C7RpbLjn.js";var v,y;function b(){return(b=e((()=>{c(),v=s(3),y={draw(e,t){let n=-s(t/(v*3));e.moveTo(0,n*2),e.lineTo(-v*n,-n),e.lineTo(v*n,-n),e.closePath()}}})))()}function x(e){let{children:t,className:n,top:r,left:i,size:a,...o}=e,s=d();return s.type(y),(typeof a==`number`||a)&&s.size(a),t?(0,C.jsx)(C.Fragment,{children:t({path:s})}):(0,C.jsx)(m,{top:r,left:i,children:(0,C.jsx)(`path`,{className:(0,S.default)(`visx-glyph-triangle`,n),d:s()||``,...o})})}var S,C;function w(){return(w=e((()=>{S=n(i()),h(),b(),l(),C=r()})))()}var T=t({Alert:()=>J,Colored:()=>R,Custom:()=>W,Default:()=>A,Horizontal:()=>P,Mixed:()=>I,Vertical:()=>M,__namedExportsOrder:()=>Y,default:()=>D}),E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{w(),_(),o(),f(),E=r(),D={...p,title:`JS Packages/Charts Library/Charts/Line Chart/Annotations`,component:p.component,args:{...u}},O=e=>t=>(0,E.jsx)(a,{...t,children:(0,E.jsxs)(a.AnnotationsOverlay,{children:[(0,E.jsx)(a.Annotation,{datum:g[0].data[10],title:`Notable event`,subtitle:`This is a notable event`,...e?.[0]||{}}),(0,E.jsx)(a.Annotation,{datum:g[1].data[1],title:`Another notable event`,subtitle:`This is another notable event`,...e?.[1]||{}}),(0,E.jsx)(a.Annotation,{datum:g[2].data[7],title:`Concerning event`,subtitle:`This is a concerning event`,...e?.[2]||{}})]})}),k=O([{},{},{styles:{circleSubject:{fill:`var(--jp-red)`},connector:{stroke:`var(--jp-red)`},label:{anchorLineStroke:`var(--jp-red)`}}}]),A=k.bind({}),j=O([{subjectType:`line-vertical`},{subjectType:`line-vertical`},{subjectType:`line-vertical`,styles:{connector:{stroke:`var(--jp-red)`},label:{anchorLineStroke:`var(--jp-red)`}}}]),M=j.bind({}),N=O([{subjectType:`line-horizontal`},{subjectType:`line-horizontal`},{subjectType:`line-horizontal`,styles:{connector:{stroke:`var(--jp-red)`},label:{anchorLineStroke:`var(--jp-red)`}}}]),P=N.bind({}),F=O([{subjectType:`circle`},{subjectType:`line-vertical`},{subjectType:`line-horizontal`,styles:{connector:{stroke:`var(--jp-red)`},label:{anchorLineStroke:`var(--jp-red)`}}}]),I=F.bind({}),L=O([{styles:{label:{backgroundFill:`#98C8DF`,showAnchorLine:!1},circleSubject:{fill:`#98C8DF`},connector:{stroke:`#98C8DF`}}},{styles:{label:{backgroundFill:`#006DAB`,fontColor:`#fff`,showAnchorLine:!1},circleSubject:{fill:`#006DAB`},connector:{stroke:`#006DAB`}}},{styles:{label:{backgroundFill:`var(--jp-red)`,showAnchorLine:!1,fontColor:`#fff`},circleSubject:{fill:`var(--jp-red)`},connector:{stroke:`var(--jp-red)`}}}]),R=L.bind({}),z=()=>(0,E.jsx)(`span`,{style:{background:`black`,color:`white`,width:`24px`,height:`24px`,display:`flex`,alignItems:`center`,justifyContent:`center`,borderRadius:`50%`},children:`D`}),B={subjectType:`line-vertical`,styles:{label:{showAnchorLine:!1,y:`start`}},title:`Deployed`,renderLabel:()=>(0,E.jsx)(`span`,{style:{transform:`translate(0, 6px)`},children:(0,E.jsx)(z,{})}),renderLabelPopover:()=>(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:[(0,E.jsxs)(`div`,{style:{margin:0,display:`flex`,alignItems:`center`,gap:`6px`,paddingBlock:`0.25rem `},children:[(0,E.jsx)(z,{}),(0,E.jsx)(`strong`,{children:`Deploy finished`})]}),(0,E.jsx)(`p`,{style:{margin:0},children:`Thu. Apr 24, 2025. 09:57:23 UTC`})]})},V=()=>(0,E.jsx)(`span`,{style:{background:`var(--jp-red)`,color:`white`,width:`20px`,height:`20px`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,borderRadius:`50%`},children:`!`}),H={subjectType:`circle`,styles:{circleSubject:{radius:0},label:{showAnchorLine:!1},connector:{stroke:`transparent`}},title:`Alert`,renderLabel:()=>(0,E.jsx)(V,{}),renderLabelPopover:()=>(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:[(0,E.jsxs)(`div`,{style:{margin:0,display:`flex`,alignItems:`center`,gap:`6px`,paddingBlock:`0.25rem `},children:[(0,E.jsx)(V,{}),(0,E.jsx)(`strong`,{children:`Origin HTTP 5xx Response Codes Rate Anomaly [Beta]`})]}),(0,E.jsx)(`p`,{style:{margin:0},children:`Unusually high number of HTTP 5xx response codes detected on Origin`})]})},U=O([{...B},{...B},{...H}]),W=U.bind({}),G=({x:e,y:t,color:n,size:r,key:i})=>i&&i.includes(`Alert`)?(0,E.jsx)(x,{top:t,left:e,size:r*r,fill:`white`,stroke:n,strokeWidth:2,transform:`rotate(90)`},`triangle-${e}-${t}`):null,K=()=>(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:[(0,E.jsxs)(`div`,{style:{margin:0,display:`flex`,alignItems:`center`,gap:`6px`,paddingBlock:`0.25rem `},children:[(0,E.jsx)(V,{}),(0,E.jsx)(`strong`,{children:`Alert`})]}),(0,E.jsx)(`p`,{style:{margin:0},children:`Highest temperature (27°C) reached`})]}),q=e=>{let t={...g[0],options:{...g[0].options,gradient:{fromOpacity:0,toOpacity:0}}},n=t.data.slice(4,9),r=t.data.map(e=>e.value),i=n.map(e=>e.value),o=Math.min(...r),s=Math.max(...r)-o,c=100-(Math.min(...i)-o)/s*100,l={...t,group:`new-york-highlight`,label:`Alert`,data:n,options:{stroke:`var(--jp-red)`,seriesLineStyle:{strokeWidth:3},gradient:{stops:[{offset:`0%`,opacity:.5},{offset:`${c*.75}%`,opacity:0},{offset:`100%`,opacity:0}]}}},u=t.data[6];return(0,E.jsx)(a,{...e,smoothing:!1,data:[t,l],withGradientFill:!0,withStartGlyphs:!0,withEndGlyphs:!0,renderGlyph:G,glyphStyle:{radius:8},children:(0,E.jsx)(a.AnnotationsOverlay,{children:(0,E.jsx)(a.Annotation,{datum:u,title:`Alert`,subjectType:`circle`,styles:{circleSubject:{radius:0},label:{showAnchorLine:!1},connector:{stroke:`transparent`}},renderLabel:V,renderLabelPopover:K})})})},J=q.bind({}),Y=[`Default`,`Vertical`,`Horizontal`,`Mixed`,`Colored`,`Custom`,`Alert`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`createAnnotationTemplate([{}, {}, {
  styles: {
    circleSubject: {
      fill: 'var(--jp-red)'
    },
    connector: {
      stroke: 'var(--jp-red)'
    },
    label: {
      anchorLineStroke: 'var(--jp-red)'
    }
  }
}])`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`createAnnotationTemplate([{
  subjectType: 'line-vertical'
}, {
  subjectType: 'line-vertical'
}, {
  subjectType: 'line-vertical',
  styles: {
    connector: {
      stroke: 'var(--jp-red)'
    },
    label: {
      anchorLineStroke: 'var(--jp-red)'
    }
  }
}])`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`createAnnotationTemplate([{
  subjectType: 'line-horizontal'
}, {
  subjectType: 'line-horizontal'
}, {
  subjectType: 'line-horizontal',
  styles: {
    connector: {
      stroke: 'var(--jp-red)'
    },
    label: {
      anchorLineStroke: 'var(--jp-red)'
    }
  }
}])`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`createAnnotationTemplate([{
  subjectType: 'circle'
}, {
  subjectType: 'line-vertical'
}, {
  subjectType: 'line-horizontal',
  styles: {
    connector: {
      stroke: 'var(--jp-red)'
    },
    label: {
      anchorLineStroke: 'var(--jp-red)'
    }
  }
}])`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`createAnnotationTemplate([{
  styles: {
    label: {
      backgroundFill: '#98C8DF',
      showAnchorLine: false
    },
    circleSubject: {
      fill: '#98C8DF'
    },
    connector: {
      stroke: '#98C8DF'
    }
  }
}, {
  styles: {
    label: {
      backgroundFill: '#006DAB',
      fontColor: '#fff',
      showAnchorLine: false
    },
    circleSubject: {
      fill: '#006DAB'
    },
    connector: {
      stroke: '#006DAB'
    }
  }
}, {
  styles: {
    label: {
      backgroundFill: 'var(--jp-red)',
      showAnchorLine: false,
      fontColor: '#fff'
    },
    circleSubject: {
      fill: 'var(--jp-red)'
    },
    connector: {
      stroke: 'var(--jp-red)'
    }
  }
}])`,...R.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`createAnnotationTemplate([{
  ...customTopAnnotationArgs
}, {
  ...customTopAnnotationArgs
}, {
  ...customBottomAnnotationArgs
}])`,...W.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`args => {
  // Use the first series data (New York)
  const fullSeries = {
    ...sampleData[0],
    options: {
      ...sampleData[0].options,
      gradient: {
        fromOpacity: 0,
        toOpacity: 0
      }
    }
  };

  // Create a highlighted middle portion (roughly from May to September)
  const highlightSeriesData = fullSeries.data.slice(4, 9); // Middle portion of the data

  // Calculate the min and max values to determine the gradient height
  const allValues = fullSeries.data.map(d => d.value);
  const highlightValues = highlightSeriesData.map(d => d.value);
  const chartMin = Math.min(...allValues);
  const chartMax = Math.max(...allValues);
  const chartRange = chartMax - chartMin;

  // Find the lowest point in the highlight series
  const highlightMin = Math.min(...highlightValues);

  // Calculate the percentage from bottom of chart to the lowest highlight point
  // This is where we want the gradient to stop
  const gradientStopPercentage = (highlightMin - chartMin) / chartRange * 100;

  // Since SVG gradients are top-to-bottom, we need to invert this
  const gradientCutoff = 100 - gradientStopPercentage;
  const highlightSeries = {
    ...fullSeries,
    group: 'new-york-highlight',
    label: 'Alert',
    data: highlightSeriesData,
    options: {
      stroke: 'var(--jp-red)',
      seriesLineStyle: {
        strokeWidth: 3
      },
      gradient: {
        stops: [{
          offset: '0%',
          opacity: 0.5
        }, {
          offset: \`\${gradientCutoff * 0.75}%\`,
          opacity: 0
        }, {
          offset: '100%',
          opacity: 0
        }]
      }
    }
  };

  // Find the peak in the highlighted series (July with value 27)
  const peakDatum = fullSeries.data[6]; // July - peak temperature

  return <LineChart {...args} smoothing={false} data={[fullSeries, highlightSeries]} withGradientFill={true} withStartGlyphs={true} withEndGlyphs={true} renderGlyph={renderAlertGlyph} glyphStyle={{
    radius: 8
  }}>
            <LineChart.AnnotationsOverlay>
                <LineChart.Annotation datum={peakDatum} title="Alert" subjectType="circle" styles={{
        circleSubject: {
          radius: 0
        },
        label: {
          showAnchorLine: false
        },
        connector: {
          stroke: 'transparent'
        }
      }} renderLabel={AlertIcon} renderLabelPopover={renderAlertLabelPopover} />
            </LineChart.AnnotationsOverlay>
        </LineChart>;
}`,...J.parameters?.docs?.source}}}})))()}export{I as a,X as c,P as i,W as n,M as o,A as r,T as s,R as t};