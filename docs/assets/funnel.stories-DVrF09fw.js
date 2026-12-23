import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,t as r}from"./goal-ZeWifHcj.js";import{n as i,t as a}from"./funnel-CI4JcKVZ.js";import{n as o,t as s}from"./widget-card-CeAjXGoh.js";import{n as c,t as l}from"./with-widget-root-BpQqCQro.js";var u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),l(),i(),u=t(),d=[{id:`sessions`,label:`Sessions`,value:1250,previousValue:1100},{id:`cart`,label:`Cart`,value:310,previousValue:260},{id:`checkout`,label:`Checkout`,value:140,previousValue:120},{id:`purchase`,label:`Purchase`,value:60,previousValue:45}],f={isLoading:!1,isError:!1},p=(e,{parameters:t})=>(0,u.jsx)(s,{height:t.cardHeight??`360px`,children:(0,u.jsx)(e,{})}),m={title:`Packages/Premium Analytics/Widgets Toolkit/Components/Funnel`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:"The funnel widget body: hand it the steps in order, as counts, and the request status, and it renders the rate of the whole with its delta, a bar per step with its share of the first step, the tooltip with the count, and the loading, error and empty states. Renders inside `WidgetRoot`."}}},decorators:[p,c()],args:{steps:d,status:f}},h={},g={args:{status:{...f,hasComparison:!0}}},_={args:{status:{isLoading:!0}}},v={args:{status:{isLoading:!1,isError:!0,refetch:()=>void 0}}},y={args:{steps:[],empty:{icon:r,description:`No conversion data in this period.`}}},b={parameters:{cardHeight:`160px`}},x={args:{status:{isLoading:!0}},parameters:{cardHeight:`160px`}},S=[`Default`,`WithComparison`,`Loading`,`Failed`,`Empty`,`ShortTile`,`LoadingShortTile`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`A one-row dashboard tile: the funnel tightens its spacing so the bars keep their room.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      isLoading: true
    }
  },
  parameters: {
    cardHeight: '160px'
  }
}`,...x.parameters?.docs?.source},description:{story:`The loading shape on a one-row tile, tightened the same way as the funnel it stands in for.`,...x.parameters?.docs?.description}}}})))()}C();export{h as Default,y as Empty,v as Failed,_ as Loading,x as LoadingShortTile,b as ShortTile,g as WithComparison,S as __namedExportsOrder,m as default};