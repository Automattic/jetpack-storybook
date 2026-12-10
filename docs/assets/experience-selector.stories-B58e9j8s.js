import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{n as t,t as n}from"./build-module-DGkGpeFC.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{C as i,D as a,T as o,n as s,v as c}from"./build-module-By26LgQQ.js";import{n as l,t as u}from"./component-DIj8ys0N.js";import{c as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v}from"./experience-option-9jbg-z1r.js";function y(){let{isUpdating:e,supportsOnlyClassicSearch:n,isWpcom:r,blockOverlayEnabled:i}=c(e=>({isUpdating:e(_).isUpdatingJetpackSettings(),supportsOnlyClassicSearch:e(_).supportsOnlyClassicSearch(),isWpcom:e(_).isWpcom(),blockOverlayEnabled:e(_).isBlockOverlayEnabled()}),[]),a=f.filter(e=>!(e===g.OFF&&r||e===g.OVERLAY_BLOCKS&&!i)),o=t=>e||n&&(t===g.EMBEDDED||t===g.OVERLAY||t===g.OVERLAY_BLOCKS);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(`h2`,{id:`jp-search-experience-selector-heading`,className:`jp-search-experience-selector__heading`,children:t(`Select a search experience for your visitors`,`jetpack-search-pkg`)}),(0,b.jsx)(`div`,{className:`jp-search-experience-selector`,children:(0,b.jsx)(`fieldset`,{className:`jp-search-experience-selector__fieldset`,"aria-labelledby":`jp-search-experience-selector-heading`,children:(0,b.jsx)(u,{columns:[1,2],gap:6,children:a.map(e=>(0,b.jsx)(v,{experience:e,disabled:o(e)},e))})})})]})}var b;function x(){return(x=e((()=>{l(),s(),n(),d(),h(),m(),b=r(),y.__docgenInfo={description:`Top-level dashboard control: a fieldset of cards. Inactive cards behave
as a single button — clicking anywhere on the card opens a confirm
dialog and saves the chosen experience directly. No separate Save step.

@return {import('react').Element} - The selector.`,methods:[],displayName:`ExperienceSelector`}})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{s(),d(),h(),x(),S=r(),{action:C}=__STORYBOOK_MODULE_ACTIONS__,w={title:`Packages/Search/ExperienceSelector`,component:y,parameters:{layout:`padded`},argTypes:{isWpcom:{control:`boolean`,description:"Seed `siteData.isWpcom` — hides the Off row."},supportsOnlyClassicSearch:{control:`boolean`,description:"Seed `sitePlan.supports_only_classic_search` — disables Embedded + Overlay."},blockOverlayEnabled:{control:`boolean`,description:'Seed `siteData.blockOverlayEnabled` — mirrors the `jetpack_search_overlay_block_template_enabled` server filter (defaults true). Reveals the BETA "Overlay search (blocks)" card alongside the preact Overlay; both stay first-class peers. Pin to false to preview the four-card layout.'}},args:{isWpcom:!1,supportsOnlyClassicSearch:!1,blockOverlayEnabled:!0}},T=C(`saveExperience`),E=C(`setPendingExperience`),D=(e,t={},n={})=>{let r=o(),i=a(_,{...p,actions:{...p.actions,saveExperience:e=>(T(e),{type:`STORYBOOK_NOOP`}),setPendingExperience:e=>(E(e),p.actions.setPendingExperience(e))},initialState:{...p.initialState||{},jetpackSettings:e,sitePlan:{supports_instant_search:!0,...t},siteData:n}});return r.register(i),r},O=(e,t)=>{let n={supports_only_classic_search:t.supportsOnlyClassicSearch},r={isWpcom:t.isWpcom,blockOverlayEnabled:t.blockOverlayEnabled},a=D(e,n,r);return(0,S.jsx)(i,{value:a,children:(0,S.jsx)(y,{})})},k=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:null,experience:g.OVERLAY,is_updating:!1},e),A=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:g.INLINE,experience:g.OVERLAY,is_updating:!1},e),j=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:g.INLINE,experience:g.OVERLAY,is_updating:!0},e),M=e=>O({module_active:!0,instant_search_enabled:!1,pending_experience:null,experience:g.INLINE,is_updating:!1},e),M.args={supportsOnlyClassicSearch:!0},N=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:null,experience:g.EMBEDDED,is_updating:!1},e),P=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:null,experience:g.OVERLAY,is_updating:!1},e),F=e=>O({module_active:!0,instant_search_enabled:!1,pending_experience:null,experience:g.INLINE,is_updating:!1},e),I=e=>O({module_active:!1,instant_search_enabled:!1,pending_experience:null,experience:g.OFF,is_updating:!1},e),L=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:null,experience:g.OVERLAY,is_updating:!1},e),L.args={isWpcom:!0},R=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:null,experience:g.OVERLAY,is_updating:!1},e),R.args={blockOverlayEnabled:!0},z=e=>O({module_active:!0,instant_search_enabled:!1,pending_experience:null,experience:g.OVERLAY_BLOCKS,is_updating:!1},e),z.args={blockOverlayEnabled:!0},B=e=>O({module_active:!0,instant_search_enabled:!0,pending_experience:null,experience:g.OVERLAY,is_updating:!1},e),B.args={blockOverlayEnabled:!1},k.__docgenInfo={description:``,methods:[],displayName:`Clean`},A.__docgenInfo={description:``,methods:[],displayName:`Dirty`},j.__docgenInfo={description:``,methods:[],displayName:`Saving`},M.__docgenInfo={description:``,methods:[],displayName:`ClassicOnlyPlan`},N.__docgenInfo={description:``,methods:[],displayName:`EmbeddedActive`},P.__docgenInfo={description:``,methods:[],displayName:`OverlayActive`},F.__docgenInfo={description:``,methods:[],displayName:`InlineActive`},I.__docgenInfo={description:``,methods:[],displayName:`OffActive`},L.__docgenInfo={description:``,methods:[],displayName:`WpcomSite`},R.__docgenInfo={description:``,methods:[],displayName:`OverlayBlocksAvailable`},z.__docgenInfo={description:``,methods:[],displayName:`OverlayBlocksActive`},B.__docgenInfo={description:``,methods:[],displayName:`PreactOnlyFourCardLayout`},V=[`Clean`,`Dirty`,`Saving`,`ClassicOnlyPlan`,`EmbeddedActive`,`OverlayActive`,`InlineActive`,`OffActive`,`WpcomSite`,`OverlayBlocksAvailable`,`OverlayBlocksActive`,`PreactOnlyFourCardLayout`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: null,
  experience: EXPERIENCE.OVERLAY,
  is_updating: false
}, args)`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: EXPERIENCE.INLINE,
  experience: EXPERIENCE.OVERLAY,
  is_updating: false
}, args)`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: EXPERIENCE.INLINE,
  experience: EXPERIENCE.OVERLAY,
  is_updating: true
}, args)`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: false,
  pending_experience: null,
  experience: EXPERIENCE.INLINE,
  is_updating: false
}, args)`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: null,
  experience: EXPERIENCE.EMBEDDED,
  is_updating: false
}, args)`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: null,
  experience: EXPERIENCE.OVERLAY,
  is_updating: false
}, args)`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: false,
  pending_experience: null,
  experience: EXPERIENCE.INLINE,
  is_updating: false
}, args)`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: false,
  instant_search_enabled: false,
  pending_experience: null,
  experience: EXPERIENCE.OFF,
  is_updating: false
}, args)`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: null,
  experience: EXPERIENCE.OVERLAY,
  is_updating: false
}, args)`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: null,
  experience: EXPERIENCE.OVERLAY,
  is_updating: false
}, args)`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: false,
  pending_experience: null,
  experience: EXPERIENCE.OVERLAY_BLOCKS,
  is_updating: false
}, args)`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`args => renderWithStoryArgs({
  module_active: true,
  instant_search_enabled: true,
  pending_experience: null,
  experience: EXPERIENCE.OVERLAY,
  is_updating: false
}, args)`,...B.parameters?.docs?.source}}}})))()}H();export{M as ClassicOnlyPlan,k as Clean,A as Dirty,N as EmbeddedActive,F as InlineActive,I as OffActive,P as OverlayActive,z as OverlayBlocksActive,R as OverlayBlocksAvailable,B as PreactOnlyFourCardLayout,j as Saving,L as WpcomSite,V as __namedExportsOrder,w as default};