import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{t as n}from"./react--9Fv05TL.js";import{t as r}from"./jsx-runtime-D5R6NvLm.js";import{Yc as i,n as a,t as o,tu as s}from"./build-module-YjFvM1Br.js";import{n as c,t as l}from"./button-hJAH7dOv.js";import{n as u,t as d}from"./spinner-DHsCR3-q.js";function f({icon:e=i,action:t,children:n,isLoading:r}){return(0,m.jsxs)(`div`,{className:`block-banner`,children:[(0,p.isValidElement)(e)&&(0,m.jsx)(s,{icon:e}),(0,m.jsx)(`div`,{className:`block-banner__content`,children:n}),r&&(0,m.jsx)(d,{}),t&&(0,m.jsx)(`div`,{className:`block-banner__action`,children:t})]})}var p,m;function h(){return(h=e((()=>{u(),a(),p=n(),m=r()})))()}var g=t({__namedExportsOrder:()=>C,_default:()=>S,default:()=>b}),_,v,y,b,x,S,C;function w(){return(w=e((()=>{c(),a(),h(),_=r(),{Icon:v,...y}=o,b={title:`Packages/VideoPress/Block Editor/Banner`,component:f,argTypes:{icon:{control:{type:`select`},options:[`none`,...Object.keys(y)]},action:{table:{disable:!0}}}},x=e=>{let t={children:e.children,isLoading:e.isLoading,action:e.action},n=e?.icon&&e.icon!==`none`?y[e.icon]:null;return n&&(t.icon=n),(0,_.jsx)(f,{...t})},S=x.bind({}),S.args={children:`Connect your site to WordPress.com to upload videos.`,action:(0,_.jsx)(l,{variant:`primary`,children:`Connect`}),isLoading:!1},C=[`_default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: BannerStoryProps) => {
  const props: BlockBannerProps = {
    children: args.children,
    isLoading: args.isLoading,
    action: args.action
  };
  const icon = args?.icon && args.icon !== 'none' ? icons[args.icon] : null;
  if (icon) {
    props.icon = icon;
  }
  return <Banner {...props} />;
}`,...S.parameters?.docs?.source}}}})))()}export{w as n,h as r,g as t};