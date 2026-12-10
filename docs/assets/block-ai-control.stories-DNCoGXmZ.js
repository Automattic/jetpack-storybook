import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./jsx-runtime-D5R6NvLm.js";import{n,t as r}from"./notice-BhDwh1ue.js";import{i,t as a}from"./ai-control-BJo6BQ3l.js";import{l as o,r as s,t as c,u as l}from"./message-Cnfk_Kvl.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),l(),a(),u=t(),{action:d}=__STORYBOOK_MODULE_ACTIONS__,{useArgs:f}=__STORYBOOK_MODULE_PREVIEW_API__,p={title:`JS Packages/AI Client/AI Control/Block AI Control`,component:i,decorators:[e=>(0,u.jsx)(`div`,{style:{backgroundColor:`white`},children:(0,u.jsx)(e,{})})],argTypes:{state:{control:{type:`select`},options:[`init`,`requesting`,`suggesting`,`done`,`error`]},error:{control:{type:`select`},options:[`None`,`Error notice`],mapping:{None:null,"Error notice":(0,u.jsx)(r,{status:`error`,isDismissible:!0,children:`Error message`})}},customFooter:{control:{type:`select`},options:[`None`,`Guideline message`,`Error message`,`Upgrade message`],mapping:{None:null,"Guideline message":(0,u.jsx)(s,{}),"Error message":(0,u.jsx)(c,{onTryAgainClick:d(`onTryAgainClick`),onUpgradeClick:d(`onUpgradeClick`)}),"Upgrade message":(0,u.jsx)(o,{requestsRemaining:10,onUpgradeClick:d(`onUpgradeClick`)})}}},parameters:{controls:{exclude:/on[A-Z].*/}}},m=e=>{let[{value:t},n,r]=f(),a=t=>{n({value:t,showAccept:!1}),e?.onChange?.(t)},o=()=>{n({state:`requesting`,error:null,showAccept:!1}),setTimeout(()=>{n({state:`suggesting`}),setTimeout(()=>{n({state:`done`,showAccept:!0})},3e3)},1e3),e?.onSend?.(t)},s=()=>{n({state:`done`,error:null,showAccept:!0}),e?.onStop?.()},c=()=>{r(),e?.onAccept?.()},l=()=>{r(),e?.onDiscard?.()};return(0,u.jsx)(i,{...e,onChange:a,onSend:o,onStop:s,onAccept:c,onDiscard:l,value:e?.value??t})},h={value:``,placeholder:`Placeholder`,acceptLabel:`Accept`,showButtonLabels:!0,disabled:!1,isTransparent:!1,state:`init`,showAccept:!1,showGuideLine:!0,customFooter:null,onChange:d(`onChange`),onSend:d(`onSend`),onStop:d(`onStop`),onAccept:d(`onAccept`),onDiscard:d(`onDiscard`),showRemove:!1,banner:null,error:null},g=m.bind({}),g.args=h,_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`args => {
  const [{
    value
  }, updateArgs, resetArgs] = useArgs();
  const handleChange = (newValue: string) => {
    updateArgs({
      value: newValue,
      showAccept: false
    });
    args?.onChange?.(newValue);
  };
  const handleSend = () => {
    updateArgs({
      state: 'requesting',
      error: null,
      showAccept: false
    });
    setTimeout(() => {
      updateArgs({
        state: 'suggesting'
      });
      setTimeout(() => {
        updateArgs({
          state: 'done',
          showAccept: true
        });
      }, 3000);
    }, 1000);
    args?.onSend?.(value);
  };
  const handleStop = () => {
    updateArgs({
      state: 'done',
      error: null,
      showAccept: true
    });
    args?.onStop?.();
  };
  const handleAccept = () => {
    resetArgs();
    args?.onAccept?.();
  };
  const handleDiscard = () => {
    resetArgs();
    args?.onDiscard?.();
  };
  return <BlockAIControl {...args} onChange={handleChange} onSend={handleSend} onStop={handleStop} onAccept={handleAccept} onDiscard={handleDiscard} value={args?.value ?? value} />;
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Default,_ as __namedExportsOrder,p as default};