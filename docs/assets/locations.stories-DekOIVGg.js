import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{Kn as i}from"./build-module-BUE9R9_f.js";import{w as a}from"./library-Dp7Y5LzD.js";import{t as o}from"./src-4RlqOjG6.js";import{t as s}from"./src-CFWeJeSF.js";import{n as c,t as l}from"./constants-D9A2Jqz-.js";import{hn as u,mn as d}from"./charts-provider-DZR4Jea7.js";import{t as f}from"./widget-state-CEA9pfob.js";import{i as p,n as m,r as h,t as g}from"./leaderboard-skeleton-CkPaqqVm.js";import{a as _,i as v,n as y,t as b}from"./locations-geo-chart-5_bppu1s.js";import{r as x,t as S}from"./widget-state-h6waS71R.js";import{n as C,t as w}from"./widget-card-DJYbhJj7.js";import{n as T,t as E}from"./with-widget-root-wZHIWDtv.js";function D(e,t){let{country:n,hasComparison:r,maxRows:i}=t;return{geoRows:e.map(e=>({label:e.label,value:e.value,countryCode:n?n.code:e.id.toUpperCase(),countryFull:n?n.name:e.label})),geoMode:n?`region`:`country`,focusCountry:n,rows:e.map(e=>({id:e.id,label:e.label,value:e.value,previousValue:e.previousValue,media:{kind:`flag`,url:d((n?n.code:e.id).toLowerCase())??void 0,country:n?n.name:e.label}})),comparing:r&&e.slice(0,i).some(e=>e.previousValue!==void 0)}}var O=e((()=>{u()})),k,A,j,M,N,P=e((()=>{k=`_root_h0fji_1`,A=`_container_h0fji_7`,j=`_list_h0fji_16`,M=`_map_h0fji_23`,N={root:k,container:A,list:j,map:M}}));function F({rows:e,status:t,error:n,empty:r,format:a=R,valueLabel:o,country:s,maxRows:c=10,chartTitle:l}){let{isLoading:u,isFetching:d,isError:p,refetch:m}=t,_=!!t.hasComparison,b=(0,I.useMemo)(()=>D(e,{country:s,hasComparison:_,maxRows:c}),[e,s,_,c]),S=(0,I.useMemo)(()=>v(b.rows,{maxRows:c}),[b,c]),C=(0,I.useMemo)(()=>x(n,m),[n,m]);return(0,L.jsx)(`div`,{className:N.root,children:(0,L.jsx)(f,{isLoading:u,isFetching:d,isError:!!p,isEmpty:e.length===0,error:C,empty:r,renderLoading:(0,L.jsx)(g,{rows:c}),children:(0,L.jsxs)(`div`,{className:N.container,children:[(0,L.jsx)(h,{data:S,withOverlayLabel:!0,withComparison:b.comparing,showLegend:!1,dataFormat:a,className:N.list,chartTitle:l}),(0,L.jsx)(i,{justify:`center`,align:`center`,className:N.map,children:(0,L.jsx)(y,{rows:b.geoRows,mode:b.geoMode,focusCountry:b.focusCountry,valueLabel:o,resizeDebounceTime:50,chartTitle:l})})]})})})}var I,L,R,z=e((()=>{s(),I=t(n(),1),l(),c(),p(),m(),_(),b(),S(),O(),P(),L=r(),R={type:`number`,options:{useMultipliers:!0,decimals:0}}})),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;e((()=>{o(),C(),E(),z(),B=r(),V=[{id:`us`,label:`United States`,value:12400,previousValue:11e3},{id:`gb`,label:`United Kingdom`,value:3100,previousValue:3600},{id:`ca`,label:`Canada`,value:2050,previousValue:1900},{id:`de`,label:`Germany`,value:980,previousValue:1200},{id:`au`,label:`Australia`,value:640,previousValue:500}],H=[{id:`California`,label:`California`,value:4200,previousValue:3900},{id:`Texas`,label:`Texas`,value:2650,previousValue:2800},{id:`New York`,label:`New York`,value:2100,previousValue:1700},{id:`Florida`,label:`Florida`,value:1300,previousValue:1250}],U={isLoading:!1,isError:!1},W=e=>(0,B.jsx)(w,{height:`360px`,width:`800px`,children:(0,B.jsx)(e,{})}),G={title:`Packages/Premium Analytics/Widgets Toolkit/Components/Locations`,component:F,tags:[`autodocs`],parameters:{docs:{description:{component:"The locations widget body: hand it the ranking, as countries or as the regions of one country, and the request status, and it renders the list with a flag, share and delta per location beside the map that places them, and the loading, error and empty states. Renders inside `WidgetRoot`."}}},decorators:[W,T()],args:{rows:V,status:U,valueLabel:`Views`}},K={},q={args:{status:{...U,hasComparison:!0}}},J={args:{rows:H,status:{...U,hasComparison:!0},country:{code:`US`,name:`United States`}}},Y={args:{status:{isLoading:!0}}},X={args:{status:{isLoading:!1,isError:!0,refetch:()=>void 0}}},Z={args:{rows:[],empty:{icon:a,description:`No location data in this period.`}}},Q=[`Default`,`WithComparison`,`UnitedStates`,`Loading`,`Failed`,`Empty`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      ...READY,
      hasComparison: true
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    rows: STATES,
    status: {
      ...READY,
      hasComparison: true
    },
    country: {
      code: 'US',
      name: 'United States'
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      isLoading: true
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      isLoading: false,
      isError: true,
      refetch: () => undefined
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    rows: [],
    empty: {
      icon: location,
      description: 'No location data in this period.'
    }
  }
}`,...Z.parameters?.docs?.source}}}}))();export{K as Default,Z as Empty,X as Failed,Y as Loading,J as UnitedStates,q as WithComparison,Q as __namedExportsOrder,G as default};