import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{d as n,n as r,r as i,u as a}from"./register-report-mocks-utRv4bWQ.js";import{n as o,r as s}from"./with-story-router-B8bpodkT.js";import{lt as c,m as l,p as u,st as d}from"./report-params-DdoMKHaS.js";import{n as f,t as p}from"./leaderboard-CgUBBlMt.js";import{n as m,t as h}from"./widget-card-CeAjXGoh.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{c(),u(),o(),r(),m(),n(),f(),g=t(),i(),_=[{id:`1`,label:`Getting Started Walkthrough`,value:3820,previousValue:3e3},{id:`2`,label:`Product Launch Highlights`,value:2640,previousValue:2700},{id:`3`,label:`Customer Story: Acme`,value:1210,previousValue:900},{id:`4`,label:`Behind the Scenes`,value:640},{id:`6`,label:`Relaunch Teaser`,value:280,previousValue:-150},{id:`7`,label:`Refunded Workshop`,value:-450,previousValue:200}],v={isLoading:!1,isError:!1},y=(e,t)=>(0,g.jsx)(a,{attributes:{reportParams:l(t.parameters.reportParams??d())},children:(0,g.jsx)(e,{})}),b=e=>(0,g.jsx)(h,{height:`360px`,children:(0,g.jsx)(e,{})}),x={title:`Packages/Premium Analytics/Widgets Toolkit/Components/Leaderboard`,component:p,tags:[`autodocs`],parameters:{docs:{description:{component:"The ranked-rows widget body: hand it domain rows and the request status, and it renders the leaderboard chart with its loading, error and empty states and the dashboard window on detail links; the chart derives the bar shares and deltas from the values. Renders inside `WidgetRoot`."}}},decorators:[b,y,s],args:{rows:_,status:v}},S={},C={args:{status:{...v,hasComparison:!0}},parameters:{reportParams:d(!0)}},w={args:{variant:`bars`}},T={args:{variant:`bars`,status:{...v,hasComparison:!0}},parameters:{reportParams:d(!0),docs:{description:{story:`Net revenue after refunds can fall below zero. Negative values draw below a shared zero point, and a negative previous value still reads as a rise when the current value is higher.`}}}},E={args:{rows:[{id:`1`,label:`Getting Started Walkthrough`,value:3820,action:{kind:`videoLink`,id:101,href:`https://example.com/video/101/`}},{id:`2`,label:`example.com`,value:2640,media:{kind:`favicon`,url:`https://example.com/favicon.ico`},action:{kind:`link`,href:`https://example.com`}},{id:`3`,label:`Untitled video`,value:1210}]}},D={args:{rows:[{id:`google`,label:`Google`,value:3820,children:[{id:`search`,label:`Google Search`,value:3e3},{id:`images`,label:`Google Images`,value:820}]},{id:`social`,label:`Social`,value:1210,children:[{id:`x`,label:`X`,value:700},{id:`facebook`,label:`Facebook`,value:510}]},{id:`direct`,label:`Direct`,value:640}],drillDown:{backLabel:`All referrers`,backAriaLabel:`View all referrers`,rowAriaLabel:e=>`View referrers from ${e.label}`}}},O={args:{status:{isLoading:!0}}},k={args:{rows:[],status:{isLoading:!1,isError:!0,refetch:()=>{}},error:{description:`We couldn't load video plays. Please try again in a moment.`}}},A={args:{rows:[]}},j=[`Default`,`WithComparison`,`Bars`,`BarsWithComparison`,`WithMediaAndLinks`,`WithDrillDown`,`Loading`,`Error`,`Empty`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      ...READY,
      hasComparison: true
    }
  },
  parameters: {
    reportParams: getDefaultQueryParams(true)
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bars'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bars',
    status: {
      ...READY,
      hasComparison: true
    }
  },
  parameters: {
    reportParams: getDefaultQueryParams(true),
    docs: {
      description: {
        story: 'Net revenue after refunds can fall below zero. Negative values draw below a shared zero point, and a negative previous value still reads as a rise when the current value is higher.'
      }
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [{
      id: '1',
      label: 'Getting Started Walkthrough',
      value: 3820,
      action: {
        kind: 'videoLink',
        id: 101,
        href: 'https://example.com/video/101/'
      }
    }, {
      id: '2',
      label: 'example.com',
      value: 2640,
      media: {
        kind: 'favicon',
        url: 'https://example.com/favicon.ico'
      },
      action: {
        kind: 'link',
        href: 'https://example.com'
      }
    }, {
      id: '3',
      label: 'Untitled video',
      value: 1210
    }]
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [{
      id: 'google',
      label: 'Google',
      value: 3820,
      children: [{
        id: 'search',
        label: 'Google Search',
        value: 3000
      }, {
        id: 'images',
        label: 'Google Images',
        value: 820
      }]
    }, {
      id: 'social',
      label: 'Social',
      value: 1210,
      children: [{
        id: 'x',
        label: 'X',
        value: 700
      }, {
        id: 'facebook',
        label: 'Facebook',
        value: 510
      }]
    }, {
      id: 'direct',
      label: 'Direct',
      value: 640
    }],
    drillDown: {
      backLabel: 'All referrers',
      backAriaLabel: 'View all referrers',
      rowAriaLabel: row => \`View referrers from \${row.label}\`
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      isLoading: true
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    status: {
      isLoading: false,
      isError: true,
      refetch: () => {}
    },
    error: {
      description: "We couldn't load video plays. Please try again in a moment."
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    rows: []
  }
}`,...A.parameters?.docs?.source}}}})))()}M();export{w as Bars,T as BarsWithComparison,S as Default,A as Empty,k as Error,O as Loading,C as WithComparison,D as WithDrillDown,E as WithMediaAndLinks,j as __namedExportsOrder,x as default};