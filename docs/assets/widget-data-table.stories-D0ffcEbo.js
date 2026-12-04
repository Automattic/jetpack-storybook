import{n as e,o as t}from"./rolldown-runtime-DAXXjFlN.js";import{t as n}from"./react-_iuu1rfF.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{_i as i,t as a}from"./build-module-DBm93W08.js";import{Kn as o}from"./build-module-BUE9R9_f.js";import{c as s}from"./build-module-Di7m3asG.js";import{t as c}from"./src-jiBMcZcf.js";import{r as l,t as u}from"./src-BtwaX0gU.js";import{t as d}from"./widget-state-ClB2_Zpp.js";import{r as f,t as p}from"./widget-state-DmJwajCm.js";import{n as m,t as h}from"./widget-card-DJYbhJj7.js";var g=e((()=>{})),_,v,y=e((()=>{_=`_container_1294t_1`,v={container:_,"custom-footer":`_custom-footer_1294t_5`}}));function b(e){let{data:t,fields:n,getItemId:r,status:a,error:c,initialView:u,actions:p,searchLabel:m,onChangePageItems:h}=e,{isLoading:g,isFetching:_,isError:y,refetch:b}=a,[E,D]=(0,x.useState)(()=>{let e=[u?.titleField,u?.mediaField,u?.descriptionField];return{type:`table`,page:1,perPage:C,search:``,fields:n.map(e=>e.id).filter(t=>!e.includes(t)),...u,layout:{...u?.layout,enableMoving:!1}}}),O=l(t,E,n,D),k=(0,x.useRef)([]);(0,x.useEffect)(()=>{let e=k.current;e.length===O.data.length&&e.every((e,t)=>e===O.data[t])||(k.current=O.data,h?.(O.data))},[h,O.data]);let A=(0,x.useMemo)(()=>n.map(e=>{let t=e.header||e.label||e.id,n=O.view.sort,r=n?.field===e.id;return{...e,enableSorting:!1,enableHiding:!1,filterBy:!1,header:e.enableSorting===!1?t:(0,S.jsxs)(i,{size:`compact`,variant:`tertiary`,className:`dataviews-view-table-header-button`,onClick:()=>D({...O.view,sort:{field:e.id,direction:r&&n?.direction===`desc`?`asc`:`desc`}}),children:[t,r&&n&&(0,S.jsx)(`span`,{"aria-hidden":`true`,children:T[n.direction]})]})}}),[n,O.view]),j=(0,x.useMemo)(()=>f(c,b),[c,b]),M=n.some(e=>e.enableGlobalSearch),N=O.paginationInfo.totalPages>1;return(0,S.jsx)(o,{direction:`column`,className:v.container,children:(0,S.jsx)(d,{isLoading:g,isFetching:_,isError:t.length===0&&!!y,isEmpty:t.length===0,error:j,children:(0,S.jsxs)(s,{view:O.view,onChangeView:D,fields:A,data:O.data,getItemId:r,paginationInfo:O.paginationInfo,defaultLayouts:w,actions:p,children:[(0,S.jsx)(s.Layout,{}),(M||N)&&(0,S.jsxs)(o,{className:v[`custom-footer`],justify:M?`space-between`:`end`,align:`center`,children:[M&&(0,S.jsx)(s.Search,{label:m}),(0,S.jsx)(s.Pagination,{})]})]})})})}var x,S,C,w,T,E=e((()=>{c(),u(),a(),x=t(n(),1),p(),g(),y(),S=r(),C=10,w={table:{}},T={asc:`↑`,desc:`↓`}})),D,O,k,A,j,M,N,P,F;e((()=>{m(),E(),D=r(),O=[{id:`1`,title:`Getting Started with WordPress`,views:3820,likes:96,comments:14},{id:`2`,title:`Product Launch Highlights`,views:2640,likes:187,comments:42},{id:`3`,title:`Customer Story: Acme`,views:1210,likes:64,comments:3},{id:`4`,title:`Behind the Scenes`,views:940,likes:133,comments:27},{id:`5`,title:`A Guide to Better Images`,views:735,likes:48,comments:9},{id:`6`,title:`Meet the Team`,views:620,likes:152,comments:31},{id:`7`,title:`Our Favorite Development Tools`,views:510,likes:41,comments:18},{id:`8`,title:`Understanding Web Performance`,views:405,likes:77,comments:6},{id:`9`,title:`A Year in Review`,views:320,likes:110,comments:22},{id:`10`,title:`Design Trends for Publishers`,views:245,likes:12,comments:1},{id:`11`,title:`How We Grew Our Newsletter`,views:180,likes:59,comments:11},{id:`12`,title:`The Complete SEO Checklist`,views:95,likes:23,comments:0}],k=[{id:`title`,label:`Post title`,enableGlobalSearch:!0,enableHiding:!1,getValue:({item:e})=>e.title},{id:`views`,label:`Views`,getValue:({item:e})=>e.views},{id:`likes`,label:`Likes`,getValue:({item:e})=>e.likes},{id:`comments`,label:`Comments`,getValue:({item:e})=>e.comments}],A={title:`Packages/Premium Analytics/Widgets Toolkit/Components/WidgetDataTable`,component:b,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`A searchable, sortable and paginated records table for dashboard widgets. A sortable column sorts from its header: one click sorts by it, the next one flips the direction.`}}},decorators:[e=>(0,D.jsx)(h,{width:`800px`,height:`520px`,children:(0,D.jsx)(e,{})})]},j={args:{data:O,fields:k,getItemId:e=>e.id,status:{isLoading:!1},initialView:{titleField:`title`,fields:[`views`,`likes`,`comments`],sort:{field:`views`,direction:`desc`},layout:{styles:{views:{align:`end`},likes:{align:`end`},comments:{align:`end`}}}},searchLabel:`Search posts`}},M={args:{...j.args,status:{isLoading:!0}}},N={args:{...j.args,data:[],status:{isLoading:!1,isError:!0,refetch:()=>void 0}}},P={args:{...j.args,data:[]}},F=[`Default`,`Loading`,`Failed`,`Empty`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    data: POSTS,
    fields: FIELDS,
    getItemId: item => item.id,
    status: {
      isLoading: false
    },
    initialView: {
      titleField: 'title',
      fields: ['views', 'likes', 'comments'],
      sort: {
        field: 'views',
        direction: 'desc'
      },
      layout: {
        styles: {
          views: {
            align: 'end'
          },
          likes: {
            align: 'end'
          },
          comments: {
            align: 'end'
          }
        }
      }
    },
    searchLabel: 'Search posts'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    status: {
      isLoading: true
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: [],
    status: {
      isLoading: false,
      isError: true,
      refetch: () => undefined
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: []
  }
}`,...P.parameters?.docs?.source}}}}))();export{j as Default,P as Empty,N as Failed,M as Loading,F as __namedExportsOrder,A as default};