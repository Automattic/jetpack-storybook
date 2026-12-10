import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{t as n}from"./src-Dd44eSgx.js";import{t as r}from"./text-BtQr96OP.js";import{t as i}from"./stack-yGOB8b0K.js";import{n as a,t as o}from"./promo-card-CpGHXcm0.js";import{n as s,t as c}from"./promo-cta-Excl6_15.js";var l;function u(){return(u=e((()=>{l=(e={})=>({slug:`acme/offer`,placement:`settings`,target:null,order:10,title:`Grow with Acme`,title_icon:null,description:`Reach more readers.`,cta_label:`Try Acme`,cta_url:`https://example.com/acme`,cta_variant:`primary`,dismissible:!0,snooze_days:90,render_module:null,...e})})))()}function d({promo:e,trackClick:t}){return(0,f.jsxs)(i,{direction:`column`,gap:`md`,align:`flex-start`,children:[(0,f.jsx)(r,{variant:`heading-lg`,children:`4,812 readers`}),(0,f.jsx)(r,{variant:`body-md`,children:`1,204 of them came back more than once this month.`}),(0,f.jsx)(c,{href:e.cta_url,label:e.cta_label,variant:e.cta_variant,trackClick:()=>t(`module-cta`)})]})}var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),u(),a(),s(),f=t(),p=l({slug:`storybook/offer`,title:`Grow your audience with Acme`,description:`Turn readers into subscribers with tools that work alongside your dashboard.`,dismissible:!1}),m={title:`Packages/Premium Analytics/Widgets Toolkit/Components/PromoCard`,component:o,tags:[`autodocs`],parameters:{docs:{description:{component:`A promo drawn as a card: the frame, the title, the close control when it is dismissible, and the registered description and call to action. A promo that names a render module keeps the frame, the title and the close control, and the module draws the content region below them.`}}}},h={args:{promo:p}},g={args:{promo:{...p,slug:`storybook/outlined`,cta_variant:`secondary`}}},_={args:{promo:{...p,slug:`storybook/dismissible`,dismissible:!0}}},v={args:{promo:{...p,slug:`storybook/render-module`,dismissible:!0,render_module:`storybook/promo-card-module`},resolveModule:()=>Promise.resolve({default:d})}},y=[`Default`,`Outlined`,`Dismissible`,`WithRenderModule`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    promo: basePromo
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    promo: {
      ...basePromo,
      slug: 'storybook/outlined',
      cta_variant: 'secondary'
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    promo: {
      ...basePromo,
      slug: 'storybook/dismissible',
      dismissible: true
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    promo: {
      ...basePromo,
      slug: 'storybook/render-module',
      dismissible: true,
      render_module: 'storybook/promo-card-module'
    },
    resolveModule: () => Promise.resolve({
      default: AudienceModule
    })
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Default,_ as Dismissible,g as Outlined,v as WithRenderModule,y as __namedExportsOrder,m as default};