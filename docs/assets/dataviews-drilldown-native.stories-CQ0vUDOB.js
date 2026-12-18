import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,s as r,t as i}from"./build-module-7XocEGT8.js";import{n as a,t as o}from"./clsx-C8siUMoS.js";import{t as s}from"./jsx-runtime-D5R6NvLm.js";import{t as c}from"./dataviews-DD47NYlB.js";import{t as l}from"./button-BaT1fPEQ.js";import{t as u}from"./src-iYWJo_qb.js";import{Lc as d,Nc as f,Vc as p,n as m}from"./build-module-DmK5qQio.js";import{t as h}from"./filter-sort-and-paginate-0VU8c78p.js";import{n as ee,t as te}from"./use-row-batches-C-Oub9Ks.js";function g(e){return e?.toString()}function ne(e,t,n){let r=e.map(e=>({item:e,id:t(e)})),i=new Map(r.map(e=>[e.id,e])),a=[],o=new Map;for(let e of r){let t=g(n(e.item)),r=t&&t!==e.id?i.get(t):void 0;if(!r){a.push(e);continue}let s=o.get(r.id)??[];s.push(e),o.set(r.id,s)}let s=[],c=new Map,l=new Set,u=(e,t)=>{for(let n of e)l.has(n)||(l.add(n),c.set(n.id,t),s.push(n.item),u(o.get(n.id)??[],t+1))};u(a,0);for(let e of r)l.has(e)||u([e],0);return{data:s,levelById:c}}function re(e,t,n,r){let i=new Map(e.map(e=>[n(e),e])),a=new Set(t);for(let e of t){let t=i.get(e);for(;t;){let e=g(r(t));if(!e||e===n(t)||a.has(e))break;let o=i.get(e);if(!o)break;a.add(e),t=o}}let o=new Map;for(let t of e){let e=n(t),i=g(r(t));if(!i||i===e)continue;let a=o.get(i)??[];a.push(e),o.set(i,a)}let s=[...t],c=new Set;for(;s.length;){let e=s.pop();if(!c.has(e)){c.add(e);for(let t of o.get(e)??[])a.add(t),s.push(t)}}return e.filter(e=>a.has(n(e)))}function ie(e,t,n,r){let i=[],a=null;for(let o of e){let e=t(o),s=n.get(e)??0;a!==null&&s>a||(a=r(e)?null:s,i.push(o))}return i}function ae(e,t,n){let r=new Set(e.map(t)),i=new Set;for(let a of e){let e=g(n(a));e!==void 0&&e!==t(a)&&r.has(e)&&i.add(e)}return i}function oe(e,t,n,r){let i=new Map(e.map(e=>[n(e),e])),a=new Set;for(let e of t){let t=i.get(e);for(;t;){let e=g(r(t));if(!e||e===n(t)||a.has(e))break;let o=i.get(e);if(!o)break;a.add(e),t=o}}return a}function _(){return(_=e((()=>{})))()}var v,y,b,x,S;function C(){return(C=e((()=>{v=`_root_pxlh3_2`,y=`_hideLevelMarkers_pxlh3_2305`,b=`_titleCell_pxlh3_2310`,x=`_titleContent_pxlh3_2320`,S={root:v,hideLevelMarkers:y,titleCell:b,titleContent:x,"dataviews-pulse":`_dataviews-pulse_pxlh3_2354`}})))()}var w,T;function E(){return(E=e((()=>{w=`_toggle_q2g5r_1`,T={toggle:w}})))()}function D({label:e,expanded:t,disabled:n=!1,onToggle:i}){let a=r()?d:f;return(0,O.jsx)(l,{className:T.toggle,variant:`minimal`,tone:`neutral`,size:`small`,"aria-label":e,"aria-expanded":t,disabled:n,onClick:n?void 0:i,children:(0,O.jsx)(l.Icon,{icon:t?p:a,size:16})})}var O;function k(){return(k=e((()=>{u(),i(),m(),E(),O=s()})))()}function se(e){let t=(0,j.useContext)(P);if(!t)throw Error(`TitleCell must be rendered within CollapseContext.`);let{titleField:r,getItemId:i}=t,a=i(e.item),o=e.field.getValue({item:e.item}),s=r?.render,c=s?(0,M.jsx)(s,{...e}):String(o??``);return t.parentIds.has(a)?(0,M.jsxs)(`span`,{className:S.titleCell,children:[(0,M.jsx)(`span`,{className:S.titleContent,children:c}),(0,M.jsx)(D,{label:o?String(o):n(`Toggle group`,`jetpack-premium-analytics-pkg`),expanded:t.isExpanded(a),disabled:t.forcedIds.has(a),onToggle:()=>t.onToggle(a)})]}):(0,M.jsx)(`span`,{className:S.titleContent,children:c})}function A({data:e,fields:t,getItemId:n,getItemParentId:r,initialView:i,actions:a,hideLevelMarkers:s=!1,collapsible:c=!1,defaultExpanded:l=`all`,isLoading:u=!1,searchLabel:d,empty:f,batchResetKey:p}){let[m,te]=(0,j.useState)(()=>{let{fields:e,...n}=i??{},[r,...a]=e??t.map(e=>e.id);return{page:1,search:``,...n,type:`table`,showLevels:!0,titleField:r,fields:a}}),[g,_]=(0,j.useState)(()=>new Set),v=l!==`none`,{rows:y,levelById:b,paginationInfo:x,parentIds:C,forcedIds:w,isExpanded:T}=(0,j.useMemo)(()=>{let i=h(e,{...m,sort:void 0,page:1,perPage:Math.max(e.length,1)},t).data,a=new Set(i.map(n)),o=re(e,a,n,r),{data:s,levelById:l}=ne(h(o,{...m,search:``,filters:[],page:1,perPage:Math.max(o.length,1)},t).data,n,r),u=i.length!==e.length,d=c&&u?oe(s,a,n,r):N,f=e=>v!==g.has(e)||d.has(e),p=c?ie(s,n,l,f):s,ee=c?ae(s,n,r):N;return{rows:p,levelById:l,paginationInfo:{totalItems:p.length,totalPages:1},parentIds:ee,forcedIds:d,isExpanded:f}},[e,m,t,n,r,c,v,g]),E=`${JSON.stringify([m.sort,m.search,m.filters])}:${p??``}`,{rowLimit:D,ref:O}=ee(y.length,E,u),k=(0,j.useMemo)(()=>y.slice(0,D),[y,D]),A=(0,j.useCallback)(e=>{_(t=>{let n=new Set(t);return n.delete(e)||n.add(e),n})},[]),F=(0,j.useMemo)(()=>t.find(e=>e.id===m.titleField),[t,m.titleField]),ue=(0,j.useMemo)(()=>({isExpanded:T,parentIds:C,forcedIds:w,onToggle:A,titleField:F,getItemId:n}),[T,C,w,A,F,n]),de=(0,j.useMemo)(()=>t.map(e=>e.id===m.titleField?{...e,render:se}:e),[t,m.titleField]),fe=(0,j.useCallback)(e=>b.get(n(e))??0,[b,n]),I=(0,j.useCallback)(e=>te({...e,showLevels:!0}),[]);return(0,M.jsx)(P.Provider,{value:ue,children:(0,M.jsx)(`div`,{ref:O,className:o(S.root,s&&S.hideLevelMarkers),children:(0,M.jsx)(le,{view:m,onChangeView:I,fields:de,data:k,getItemId:n,getItemLevel:fe,actions:a,isLoading:u,paginationInfo:x,defaultLayouts:{table:{}},empty:f,searchLabel:d,config:{perPageSizes:ce}})})})}var j,M,ce,N,P,le;function F(){return(F=e((()=>{u(),i(),a(),j=t(),te(),_(),C(),k(),M=s(),ce=[],N=new Set,P=(0,j.createContext)(null),le=c})))()}function ue({item:e}){return e.href?(0,L.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,children:e.referrer}):(0,L.jsx)(L.Fragment,{children:e.referrer})}function de({item:e}){return(0,L.jsxs)(`span`,{style:{display:`flex`,alignItems:`flex-start`,gap:8},children:[(0,L.jsx)(`span`,{"aria-hidden":`true`,style:{flexShrink:0,inlineSize:16,blockSize:16,background:`#c3c4c7`}}),(0,L.jsx)(`span`,{children:e.referrer})]})}function fe({item:e}){return e.href?(0,L.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,children:e.title}):(0,L.jsx)(L.Fragment,{children:e.title})}function I(e){return new Date(e).toLocaleDateString(void 0,{year:`numeric`,month:`long`,day:`numeric`})}function pe({item:e}){return e.date?(0,L.jsx)(L.Fragment,{children:I(e.date)}):(0,L.jsx)(L.Fragment,{})}function me({item:e}){return(0,L.jsx)(L.Fragment,{children:e.views.toLocaleString()})}function he({item:e}){return(0,L.jsx)(L.Fragment,{children:e.views.toLocaleString()})}function ge(e){return e.id}function _e(e){return e.parentId}function ve(e){return e.id}function ye(e){return e.parentId}var L,R,be,xe,z,B,Se,V,Ce,we,Te,Ee,De,H,U,W,G,K,q,J,Y,X,Z,Q,$,Oe;function ke(){return(ke=e((()=>{F(),L=s(),R=[{id:`search`,referrer:`Search Engines`,medium:`organic`,views:625},{id:`google`,parentId:`search`,referrer:`Google`,date:`2026-06-30`,href:`https://google.com`,views:485},{id:`google-search`,parentId:`google`,referrer:`Google Search`,date:`2026-06-30`,href:`https://google.com/search`,views:420},{id:`google-images`,parentId:`google`,referrer:`Google Images`,date:`2026-06-30`,href:`https://images.google.com`,views:65},{id:`bing`,parentId:`search`,referrer:`Bing`,date:`2026-06-29`,href:`https://bing.com`,views:86},{id:`duckduckgo`,parentId:`search`,referrer:`DuckDuckGo`,date:`2026-06-28`,href:`https://duckduckgo.com`,views:39},{id:`yahoo`,parentId:`search`,referrer:`Yahoo`,date:`2026-06-27`,href:`https://yahoo.com`,views:14},{id:`social`,referrer:`Social`,medium:`social`,views:345},{id:`facebook`,parentId:`social`,referrer:`Facebook`,date:`2026-06-26`,href:`https://facebook.com`,views:210},{id:`x`,parentId:`social`,referrer:`X`,date:`2026-06-25`,href:`https://x.com`,views:135},{id:`direct`,referrer:`Direct`,medium:`direct`,views:251}],be=[{id:`tags`,title:`Tags (44)`,views:44},{id:`tag-performance`,parentId:`tags`,title:`/tag/performance`,href:`https://example.com/tag/performance`,views:18},{id:`tag-analytics`,parentId:`tags`,title:`/tag/analytics`,href:`https://example.com/tag/analytics`,views:12},{id:`tag-jetpack`,parentId:`tags`,title:`/tag/jetpack`,href:`https://example.com/tag/jetpack`,views:8},{id:`tag-wordpress`,parentId:`tags`,title:`/tag/wordpress`,href:`https://example.com/tag/wordpress`,views:6},{id:`categories`,title:`Categories (33)`,views:33},{id:`category-news`,parentId:`categories`,title:`/category/news`,href:`https://example.com/category/news`,views:21},{id:`category-reviews`,parentId:`categories`,title:`/category/reviews`,href:`https://example.com/category/reviews`,views:12},{id:`dates`,title:`Dates (7)`,views:7},{id:`date-2026-06`,parentId:`dates`,title:`/2026/06`,href:`https://example.com/2026/06`,views:4},{id:`date-2026-05`,parentId:`dates`,title:`/2026/05`,href:`https://example.com/2026/05`,views:3}],xe=[{value:`organic`,label:`Organic`},{value:`social`,label:`Social`},{value:`direct`,label:`Direct`}],z=[{id:`referrer`,label:`Referrer`,enableGlobalSearch:!0,render:ue},{id:`date`,label:`Date`,render:pe},{id:`views`,label:`Views`,render:me},{id:`medium`,label:`Medium`,elements:xe,filterBy:{operators:[`isAny`]}}],B={referrer:{width:`100%`},date:{align:`end`},views:{align:`end`}},Se={title:{width:`100%`},views:{align:`end`}},V={fields:[`referrer`,`views`],layout:{styles:B}},Ce={fields:[`referrer`,`date`,`views`],layout:{styles:B}},we={sort:{field:`views`,direction:`desc`},fields:[`referrer`,`views`],layout:{styles:B}},Te={fields:[`title`,`views`],layout:{styles:Se}},Ee=[{id:`title`,label:`Title`,enableGlobalSearch:!0,render:fe},{id:`views`,label:`Views`,render:he}],De={title:`Packages/Premium Analytics/UI/DataViewsDrilldownNative`,component:A,tags:[`autodocs`],argTypes:{hideLevelMarkers:{control:`boolean`}},args:{hideLevelMarkers:!1}},H={args:{data:R,fields:z,getItemId:ge,getItemParentId:_e,initialView:V},parameters:{docs:{description:{story:"DataViews' native hierarchy rendering: `view.showLevels` plus `getItemLevel`, with levels drawn as em-dash markers on the title field. Search and filter keep matches under their ancestors, and sort orders within each level. The hidden Medium field is filterable so the default DataViews filter control appears next to search."}}}},U={args:{...H.args,hideLevelMarkers:!0},parameters:{docs:{description:{story:`The one-line CSS override the native rendering leaves room for: the em-dash marker span is hidden but keeps its layout box, so rows indent by depth with plain whitespace.`}}}},W={args:{...H.args,initialView:Ce}},G={args:{...H.args,initialView:{...V,search:`Google`}},parameters:{docs:{description:{story:`Search keeps matches under their ancestors instead of orphaning them: searching "Google" surfaces Google, Google Search, and Google Images, still nested under Search Engines. Clear the search to see the full tree.`}}}},K={args:{...H.args,initialView:we},parameters:{docs:{description:{story:`Sorting orders within each level, not globally: top-level rows sort against each other and children sort within their parent, so the tree stays intact. Sorted by Views (desc) here.`}}}},q={args:{...H.args,isLoading:!0}},J={args:{...H.args,data:[],empty:(0,L.jsx)(`div`,{children:`No referrers found.`})}},Y={args:{data:be,fields:Ee,getItemId:ve,getItemParentId:ye,initialView:Te,hideLevelMarkers:!0,collapsible:!0,defaultExpanded:`none`},parameters:{docs:{description:{story:`The Posts & Pages › Archives tab: archive pages grouped under their type, folded like the other drilldown reports, every row at the title weight.`}}}},X={args:{...H.args,collapsible:!0,hideLevelMarkers:!0},parameters:{docs:{description:{story:`The local collapse layer over the static native rendering: rows with children get a chevron, and folding one drops its whole subtree from the table. Sits behind a prop so it can be dropped once core ships native collapse (WordPress/gutenberg#80360).`}}}},Z={args:{...X.args,defaultExpanded:`none`},parameters:{docs:{description:{story:`Opening on the top level only, for a report whose groups are long. Searching still answers: the matches’ ancestors unfold for as long as the search is on, then fold back when it clears.`}}}},Q={args:{...Z.args,data:R.map(e=>e.id===`search`?{...e,referrer:`${e.referrer} and Aggregators, Syndication Partners and Every Other Long-Winded Category Name a Site Might Report`}:e)},parameters:{docs:{description:{story:`A group label wider than the title column. The title has to give way rather than carry the chevron out of the report card, which clips its overflow — a chevron pushed past that edge cannot be reached with a mouse at all, leaving the group unopenable.`}}}},$={args:{...Q.args,fields:z.map(e=>e.id===`referrer`?{...e,render:de}:e)},parameters:{docs:{description:{story:`The same over-long label, rendered the way the report pages render theirs: a thumbnail beside the text. The label ellipsizes beside the thumbnail, as it does in the Authors and Referrers reports.`}}}},Oe=[`Default`,`HiddenLevelMarkers`,`MultipleColumns`,`Search`,`Sorted`,`Loading`,`Empty`,`Archives`,`Collapsible`,`CollapsedByDefault`,`LongGroupTitle`,`LongGroupTitleWithThumbnail`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    data: rows,
    fields,
    getItemId,
    getItemParentId,
    initialView
  },
  parameters: {
    docs: {
      description: {
        story: "DataViews' native hierarchy rendering: \`view.showLevels\` plus \`getItemLevel\`, with levels drawn as em-dash markers on the title field. Search and filter keep matches under their ancestors, and sort orders within each level. The hidden Medium field is filterable so the default DataViews filter control appears next to search."
      }
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    hideLevelMarkers: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The one-line CSS override the native rendering leaves room for: the em-dash marker span is hidden but keeps its layout box, so rows indent by depth with plain whitespace.'
      }
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    initialView: multipleColumnsInitialView
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    initialView: {
      ...initialView,
      search: 'Google'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Search keeps matches under their ancestors instead of orphaning them: searching "Google" surfaces Google, Google Search, and Google Images, still nested under Search Engines. Clear the search to see the full tree.'
      }
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    initialView: sortedInitialView
  },
  parameters: {
    docs: {
      description: {
        story: 'Sorting orders within each level, not globally: top-level rows sort against each other and children sort within their parent, so the tree stays intact. Sorted by Views (desc) here.'
      }
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isLoading: true
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    data: [],
    empty: <div>No referrers found.</div>
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    data: archiveRows,
    fields: archiveFields,
    getItemId: getArchiveItemId,
    getItemParentId: getArchiveItemParentId,
    initialView: archiveInitialView,
    hideLevelMarkers: true,
    collapsible: true,
    defaultExpanded: 'none'
  },
  parameters: {
    docs: {
      description: {
        story: 'The Posts & Pages › Archives tab: archive pages grouped under their type, folded like the other drilldown reports, every row at the title weight.'
      }
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    collapsible: true,
    hideLevelMarkers: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The local collapse layer over the static native rendering: rows with children get a chevron, and folding one drops its whole subtree from the table. Sits behind a prop so it can be dropped once core ships native collapse (WordPress/gutenberg#80360).'
      }
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    ...Collapsible.args,
    defaultExpanded: 'none'
  },
  parameters: {
    docs: {
      description: {
        story: 'Opening on the top level only, for a report whose groups are long. Searching still answers: the matches’ ancestors unfold for as long as the search is on, then fold back when it clears.'
      }
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    ...CollapsedByDefault.args,
    data: rows.map(row => row.id === 'search' ? {
      ...row,
      referrer: \`\${row.referrer} and Aggregators, Syndication Partners and Every Other Long-Winded Category Name a Site Might Report\`
    } : row)
  },
  parameters: {
    docs: {
      description: {
        story: 'A group label wider than the title column. The title has to give way rather than carry the chevron out of the report card, which clips its overflow — a chevron pushed past that edge cannot be reached with a mouse at all, leaving the group unopenable.'
      }
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    ...LongGroupTitle.args,
    fields: fields.map(field => field.id === 'referrer' ? {
      ...field,
      render: ThumbnailReferrerField
    } : field)
  },
  parameters: {
    docs: {
      description: {
        story: 'The same over-long label, rendered the way the report pages render theirs: a thumbnail beside the text. The label ellipsizes beside the thumbnail, as it does in the Authors and Referrers reports.'
      }
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}ke();export{Y as Archives,Z as CollapsedByDefault,X as Collapsible,H as Default,J as Empty,U as HiddenLevelMarkers,q as Loading,Q as LongGroupTitle,$ as LongGroupTitleWithThumbnail,W as MultipleColumns,G as Search,K as Sorted,Oe as __namedExportsOrder,De as default};