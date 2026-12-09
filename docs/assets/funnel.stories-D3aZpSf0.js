import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{t}from"./jsx-runtime-CFwixLRt.js";import{D as n}from"./library-Dp7Y5LzD.js";import{t as r}from"./src-4RlqOjG6.js";import{n as i,t as a}from"./funnel-BHh4Cdf3.js";import{n as o,t as s}from"./widget-card-DJYbhJj7.js";import{n as c,t as l}from"./with-widget-root-DV1xmbIE.js";var u,d,f,p,m,h,g,_,v,y,b,x;e((()=>{r(),o(),l(),i(),u=t(),d=[{id:`sessions`,label:`Sessions`,value:1250,previousValue:1100},{id:`cart`,label:`Cart`,value:310,previousValue:260},{id:`checkout`,label:`Checkout`,value:140,previousValue:120},{id:`purchase`,label:`Purchase`,value:60,previousValue:45}],f={isLoading:!1,isError:!1},p=(e,{parameters:t})=>(0,u.jsx)(s,{height:t.cardHeight??`360px`,children:(0,u.jsx)(e,{})}),m={title:`Packages/Premium Analytics/Widgets Toolkit/Components/Funnel`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:"The funnel widget body: hand it the steps in order, as counts, and the request status, and it renders the rate of the whole with its delta, a bar per step with its share of the first step, the tooltip with the count, and the loading, error and empty states. Renders inside `WidgetRoot`."}}},decorators:[p,c()],args:{steps:d,status:f}},h={},g={args:{status:{...f,hasComparison:!0}}},_={args:{status:{isLoading:!0}}},v={args:{status:{isLoading:!1,isError:!0,refetch:()=>void 0}}},y={args:{steps:[],empty:{icon:n,description:`No conversion data in this period.`}}},b={parameters:{cardHeight:`160px`}},x=[`Default`,`WithComparison`,`Loading`,`Failed`,`Empty`,`ShortTile`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      ...READY,
      hasComparison: true
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      isLoading: true
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      isLoading: false,
      isError: true,
      refetch: () => undefined
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    steps: [],
    empty: {
      icon: goal,
      description: 'No conversion data in this period.'
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    cardHeight: '160px'
  }
}`,...b.parameters?.docs?.source},description:{story:`A one-row dashboard tile: the funnel tightens its spacing so the bars keep their room.`,...b.parameters?.docs?.description}}}}))();export{h as Default,y as Empty,v as Failed,_ as Loading,b as ShortTile,g as WithComparison,x as __namedExportsOrder,m as default};