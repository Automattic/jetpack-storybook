import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{t as n}from"./jsx-runtime-D5R6NvLm.js";import{t as r}from"./dataviews-BRlCV1Af.js";import{n as i,t as a}from"./button-hJAH7dOv.js";import{t as o}from"./src-Dd44eSgx.js";import{t as s}from"./stack-yGOB8b0K.js";import{t as c}from"./filter-sort-and-paginate-BpzZX1c3.js";import{n as l,t as u}from"./widget-state-CfL6jLCV.js";import{n as d,t as f}from"./resolve-widget-state-error-VU2L6Pt3.js";import{n as p,t as m}from"./widget-card-CeAjXGoh.js";function h(e,t){return Math.min(Math.max(e,1),Math.max(t,1))}function g(e,t,n,r){let i=(0,_.useMemo)(()=>{let r=c(e,t,n),i=h(t.page??1,r.paginationInfo.totalPages);if(i===(t.page??1))return{view:t,...r};let a={...t,page:i};return{view:a,...c(e,a,n)}},[e,t,n]);return(0,_.useEffect)(()=>{i.view!==t&&r(i.view)},[i.view,t,r]),i}var _;function v(){return(v=e((()=>{o(),_=t()})))()}var y,b;function x(){return(x=e((()=>{y=`_container_1294t_1`,b={container:y,"custom-footer":`_custom-footer_1294t_5`}})))()}function S(e){let{data:t,fields:n,getItemId:i,status:o,error:c,initialView:l,actions:f,searchLabel:p,onChangePageItems:m}=e,{isLoading:h,isFetching:_,isError:v,refetch:y}=o,[x,S]=(0,C.useState)(()=>{let e=[l?.titleField,l?.mediaField,l?.descriptionField];return{type:`table`,page:1,perPage:T,search:``,fields:n.map(e=>e.id).filter(t=>!e.includes(t)),...l,layout:{...l?.layout,enableMoving:!1}}}),O=g(t,x,n,S),k=(0,C.useRef)([]);(0,C.useEffect)(()=>{let e=k.current;e.length===O.data.length&&e.every((e,t)=>e===O.data[t])||(k.current=O.data,m?.(O.data))},[m,O.data]);let A=(0,C.useMemo)(()=>n.map(e=>{let t=e.header||e.label||e.id,n=O.view.sort,r=n?.field===e.id;return{...e,enableSorting:!1,enableHiding:!1,filterBy:!1,header:e.enableSorting===!1?t:(0,w.jsxs)(a,{size:`compact`,variant:`tertiary`,className:`dataviews-view-table-header-button`,onClick:()=>S({...O.view,sort:{field:e.id,direction:r&&n?.direction===`desc`?`asc`:`desc`}}),children:[t,r&&n&&(0,w.jsx)(`span`,{"aria-hidden":`true`,children:D[n.direction]})]})}}),[n,O.view]),j=(0,C.useMemo)(()=>d(c,y),[c,y]),M=n.some(e=>e.enableGlobalSearch),N=O.paginationInfo.totalPages>1;return(0,w.jsx)(s,{direction:`column`,className:b.container,children:(0,w.jsx)(u,{isLoading:h,isFetching:_,isError:t.length===0&&!!v,isEmpty:t.length===0,error:j,children:(0,w.jsxs)(r,{view:O.view,onChangeView:S,fields:A,data:O.data,getItemId:i,paginationInfo:O.paginationInfo,defaultLayouts:E,actions:f,children:[(0,w.jsx)(r.Layout,{}),(M||N)&&(0,w.jsxs)(s,{className:b[`custom-footer`],justify:M?`space-between`:`end`,align:`center`,children:[M&&(0,w.jsx)(r.Search,{label:p}),(0,w.jsx)(r.Pagination,{})]})]})})})}var C,w,T,E,D;function O(){return(O=e((()=>{o(),v(),i(),C=t(),l(),f(),x(),w=n(),T=10,E={table:{}},D={asc:`↑`,desc:`↓`}})))()}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{p(),O(),k=n(),A=[{id:`1`,title:`Getting Started with WordPress`,views:3820,likes:96,comments:14},{id:`2`,title:`Product Launch Highlights`,views:2640,likes:187,comments:42},{id:`3`,title:`Customer Story: Acme`,views:1210,likes:64,comments:3},{id:`4`,title:`Behind the Scenes`,views:940,likes:133,comments:27},{id:`5`,title:`A Guide to Better Images`,views:735,likes:48,comments:9},{id:`6`,title:`Meet the Team`,views:620,likes:152,comments:31},{id:`7`,title:`Our Favorite Development Tools`,views:510,likes:41,comments:18},{id:`8`,title:`Understanding Web Performance`,views:405,likes:77,comments:6},{id:`9`,title:`A Year in Review`,views:320,likes:110,comments:22},{id:`10`,title:`Design Trends for Publishers`,views:245,likes:12,comments:1},{id:`11`,title:`How We Grew Our Newsletter`,views:180,likes:59,comments:11},{id:`12`,title:`The Complete SEO Checklist`,views:95,likes:23,comments:0}],j=[{id:`title`,label:`Post title`,enableGlobalSearch:!0,enableHiding:!1,getValue:({item:e})=>e.title},{id:`views`,label:`Views`,getValue:({item:e})=>e.views},{id:`likes`,label:`Likes`,getValue:({item:e})=>e.likes},{id:`comments`,label:`Comments`,getValue:({item:e})=>e.comments}],M={title:`Packages/Premium Analytics/Widgets Toolkit/Components/WidgetDataTable`,component:S,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`A searchable, sortable and paginated records table for dashboard widgets. A sortable column sorts from its header: one click sorts by it, the next one flips the direction.`}}},decorators:[e=>(0,k.jsx)(m,{width:`800px`,height:`520px`,children:(0,k.jsx)(e,{})})]},N={args:{data:A,fields:j,getItemId:e=>e.id,status:{isLoading:!1},initialView:{titleField:`title`,fields:[`views`,`likes`,`comments`],sort:{field:`views`,direction:`desc`},layout:{styles:{views:{align:`end`},likes:{align:`end`},comments:{align:`end`}}}},searchLabel:`Search posts`}},P={args:{...N.args,status:{isLoading:!0}}},F={args:{...N.args,data:[],status:{isLoading:!1,isError:!0,refetch:()=>void 0}}},I={args:{...N.args,data:[]}},L=[`Default`,`Loading`,`Failed`,`Empty`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    status: {
      isLoading: true
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: [],
    status: {
      isLoading: false,
      isError: true,
      refetch: () => undefined
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: []
  }
}`,...I.parameters?.docs?.source}}}})))()}R();export{N as Default,I as Empty,F as Failed,P as Loading,L as __namedExportsOrder,M as default};