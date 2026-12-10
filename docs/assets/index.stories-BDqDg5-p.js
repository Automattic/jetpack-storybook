import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react--9Fv05TL.js";import{n,s as r,t as i}from"./build-module-DGkGpeFC.js";import{n as a,t as o}from"./clsx-C8siUMoS.js";import{t as s}from"./jsx-runtime-D5R6NvLm.js";import{n as c,t as l}from"./react-CkfAI8i4.js";import{n as u,t as d}from"./component-DPykPpw1.js";import{n as f,t as p}from"./component-CKBlMDeS.js";import{n as m,t as h}from"./component-BRJewJyj.js";import{Lc as ee,Nc as g,Tc as _,n as te}from"./build-module-YjFvM1Br.js";import{n as v,t as y}from"./button-hJAH7dOv.js";import{n as ne,t as re}from"./modal-BYx81LvW.js";import{i as b,n as x,r as S,t as C}from"./navigator-DpMDNUBX.js";var w,T;function E(){return(E=e((()=>{c(),w={onClose:()=>{}},T=(0,l.createContext)(w),T.displayName=`NavigatorModalContext`})))()}function D({children:e,actions:t,isScreenLocked:n,className:r,...i}){let a=b(),s=(0,O.useContext)(T),c=(0,O.useCallback)(()=>{n?s.onClose?.():a.goBack()},[n,a,s]);return(0,k.jsxs)(d,{className:o(`jp-navigator-modal__footer`,r),...i,children:[(0,k.jsx)(h,{children:e}),t?(0,k.jsx)(p,{children:(0,k.jsx)(d,{children:t.map((e,t)=>typeof e==`function`?e({navigate:c}):(0,k.jsx)(y,{...e,onClick:t=>{e.onClick?.(t),c()}},t))})}):null]})}var O,k;function A(){return(A=e((()=>{v(),u(),m(),f(),S(),a(),O=t(),E(),k=s()})))()}function j({icon:e,title:t,isScreenLocked:i,onGoBack:a,onClose:o}){let s=(0,M.useContext)(T),c=b(),l=(0,M.useCallback)(()=>{a?.(),c.goBack()},[c,a]),u=(0,M.useCallback)(()=>{o?.(),s.onClose?.()},[o,s]);return(0,N.jsxs)(`div`,{className:`jp-navigator-modal__header`,children:[(0,N.jsxs)(`div`,{className:`jp-navigator-modal__title-wrap`,children:[i?null:(0,N.jsx)(y,{label:n(`Go back`,`jetpack-components`),icon:r()?g:ee,onClick:l,variant:`tertiary`,size:`compact`}),e,(0,N.jsx)(`h1`,{children:t})]}),s.isDismissible?(0,N.jsx)(y,{size:`compact`,onClick:u,icon:_,label:n(`Close`,`jetpack-components`),variant:`tertiary`}):null]})}var M,N;function P(){return(P=e((()=>{v(),S(),i(),te(),M=t(),E(),N=s()})))()}function F({path:e,className:t,title:n,sidebar:r,headerIcon:i,isScreenLocked:a,onGoBack:s,onClose:c,footerContent:l,footerActions:u,children:f,content:p,...m}){let h=!!(l||u&&u.length);return(0,I.jsx)(C.Screen,{path:e,className:o(`jp-navigator-modal__screen`,t),...m,children:(0,I.jsxs)(d,{direction:`column`,gap:0,children:[(0,I.jsx)(j,{title:n,isScreenLocked:a,icon:i,onGoBack:s,onClose:c}),(0,I.jsxs)(d,{gap:0,align:`start`,className:`jp-navigator-modal__body`,children:[r?(0,I.jsx)(`div`,{className:`jp-navigator-modal__sidebar`,children:r}):null,(0,I.jsx)(`div`,{className:`jp-navigator-modal__content`,children:p??f})]}),h?(0,I.jsx)(D,{actions:u,isScreenLocked:a,children:l}):null]})})}var I;function L(){return(L=e((()=>{u(),x(),a(),A(),P(),I=s()})))()}function ie({children:e,className:t,...n}){let{onClose:r,initialPath:i}=(0,R.useContext)(T),a=(0,R.useRef)(null),s=(0,R.useRef)(!1);(0,R.useEffect)(()=>{let e=a.current;if(!e)return;let t=t=>{t.target===e&&(s.current=!0)};return e.addEventListener(`pointerdown`,t),()=>e.removeEventListener(`pointerdown`,t)},[]);let c=(0,R.useCallback)(e=>{(e||s.current)&&(s.current=!1,r?.())},[r]);return(0,z.jsx)(re,{ref:a,__experimentalHideHeader:!0,onRequestClose:c,className:o(`jp-navigator-modal`,t),...n,children:(0,z.jsx)(C,{initialPath:i,className:`jp-navigator-modal__navigator`,children:e})})}function ae({children:e,className:t,initialPath:n=`/`,onClose:r,isDismissible:i=!0,...a}){return(0,z.jsx)(T.Provider,{value:{onClose:r,initialPath:n,isDismissible:i},children:(0,z.jsx)(ie,{className:t,...a,children:e})})}var R,z,B;function V(){return(V=e((()=>{ne(),x(),a(),R=t(),E(),L(),z=s(),B=Object.assign(ae,{Screen:Object.assign(F,{displayName:`NavigatorModal.Screen`})})})))()}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{v(),u(),x(),H=t(),V(),U=s(),W={title:`JS Packages/Components/NavigatorModal`,component:B},G=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0);return e&&(0,U.jsxs)(B,{initialPath:`/`,onClose:t,children:[(0,U.jsx)(B.Screen,{path:`/`,title:`Screen 1`,isScreenLocked:!0,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`p`,{children:`Welcome to the first screen!`}),(0,U.jsx)(C.Button,{path:`/screen-2`,variant:`primary`,children:`Go to Screen 2`})]})}),(0,U.jsx)(B.Screen,{path:`/screen-2`,title:`Screen 2`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`p`,{children:`You're on the second screen.`}),(0,U.jsx)(C.Button,{path:`/screen-3`,variant:`primary`,children:`Go to Screen 3`})]})}),(0,U.jsx)(B.Screen,{path:`/screen-3`,title:`Screen 3`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`p`,{children:`This is the final screen.`}),(0,U.jsx)(`p`,{children:`Use the back button or close button to navigate.`})]})})]})},K=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0);return e&&(0,U.jsx)(B,{initialPath:`/`,onClose:t,children:(0,U.jsx)(B.Screen,{path:`/`,title:`Single Screen`,isScreenLocked:!0,children:(0,U.jsx)(`div`,{style:{padding:`1.5rem`},children:(0,U.jsx)(`p`,{children:`This is a simple single screen modal.`})})})})},q=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0);return e&&(0,U.jsxs)(B,{initialPath:`/`,onClose:t,children:[(0,U.jsx)(B.Screen,{path:`/`,title:`Home`,isScreenLocked:!0,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Home Screen`}),(0,U.jsx)(C.Button,{path:`/settings`,variant:`primary`,children:`Navigate to Settings`})]})}),(0,U.jsx)(B.Screen,{path:`/settings`,title:`Settings`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Settings Screen`}),(0,U.jsx)(`p`,{children:`Configure your preferences here.`})]})})]})},J=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0);return e&&(0,U.jsxs)(B,{initialPath:`/settings`,onClose:t,children:[(0,U.jsx)(B.Screen,{path:`/`,title:`Home`,isScreenLocked:!0,children:(0,U.jsx)(`div`,{style:{padding:`1.5rem`},children:(0,U.jsx)(`p`,{children:`Home screen content`})})}),(0,U.jsx)(B.Screen,{path:`/settings`,title:`Settings`,isScreenLocked:!1,children:(0,U.jsx)(`div`,{style:{padding:`1.5rem`},children:(0,U.jsx)(`p`,{children:`Settings is the initial screen displayed.`})})})]})},Y=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0);return e&&(0,U.jsxs)(B,{initialPath:`/`,onClose:t,children:[(0,U.jsx)(B.Screen,{path:`/`,title:`Dashboard`,isScreenLocked:!0,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Welcome to Dashboard`}),(0,U.jsx)(`p`,{children:`Choose an option below:`}),(0,U.jsxs)(`div`,{style:{marginTop:`20px`,display:`flex`,gap:`10px`},children:[(0,U.jsx)(C.Button,{path:`/profile`,variant:`primary`,children:`Profile Settings`}),(0,U.jsx)(C.Button,{path:`/account`,variant:`secondary`,children:`Account Options`}),(0,U.jsx)(C.Button,{path:`/help`,variant:`tertiary`,children:`Help & Support`})]})]})}),(0,U.jsx)(B.Screen,{path:`/profile`,title:`Profile Settings`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Edit Your Profile`}),(0,U.jsx)(`p`,{children:`Update your profile information here.`}),(0,U.jsx)(y,{variant:`primary`,children:`Save Changes`})]})}),(0,U.jsx)(B.Screen,{path:`/account`,title:`Account Options`,isScreenLocked:!1,footerActions:[{children:`Cancel`,variant:`secondary`,onClick:()=>console.log(`Changes cancelled`)},{children:`Save Changes`,variant:`primary`,onClick:()=>console.log(`Account changes saved`)}],sidebar:(0,U.jsxs)(d,{direction:`column`,gap:2,style:{padding:`1.5rem`},justify:`start`,children:[(0,U.jsx)(C.Button,{path:`/account/privacy`,variant:`tertiary`,children:`Privacy Settings`}),(0,U.jsx)(C.Button,{path:`/account/security`,variant:`tertiary`,children:`Security Settings`})]}),children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Account Management`}),(0,U.jsx)(`p`,{children:`Manage your account settings.`}),(0,U.jsx)(y,{variant:`secondary`,children:`Change Password`})]})}),(0,U.jsx)(B.Screen,{path:`/account/privacy`,title:`Privacy Settings`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Privacy Settings`}),(0,U.jsx)(`p`,{children:`Control your privacy preferences.`})]})}),(0,U.jsx)(B.Screen,{path:`/account/security`,title:`Security Settings`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Security Settings`}),(0,U.jsx)(`p`,{children:`Manage your security options.`})]})}),(0,U.jsx)(B.Screen,{path:`/help`,title:`Help & Support`,isScreenLocked:!1,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Help & Support`}),(0,U.jsx)(`p`,{children:`Get help with common questions.`}),(0,U.jsx)(`p`,{children:`Contact our support team for assistance.`})]})})]})},X=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0),n=()=>console.log(`Changes confirmed`),r=()=>console.log(`Changes cancelled`);return e&&(0,U.jsxs)(B,{initialPath:`/`,onClose:t,children:[(0,U.jsx)(B.Screen,{path:`/`,title:`Form Screen`,isScreenLocked:!0,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Fill Out This Form`}),(0,U.jsx)(`p`,{children:`The next screen has footer actions at the bottom.`}),(0,U.jsx)(C.Button,{path:`/confirmation`,variant:`primary`,children:`Next`})]})}),(0,U.jsx)(B.Screen,{path:`/confirmation`,title:`Confirm Changes`,isScreenLocked:!1,footerActions:[({navigate:e})=>(0,U.jsx)(y,{variant:`secondary`,onClick:()=>{r(),e()},children:`Cancel`},`cancel`),({navigate:e})=>(0,U.jsx)(y,{variant:`primary`,onClick:()=>{n(),e()},children:`Confirm`},`confirm`)],children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Are you sure?`}),(0,U.jsx)(`p`,{children:`Please confirm your changes before proceeding.`})]})})]})},Z=()=>{let[e,t]=(0,H.useReducer)(e=>!e,!0),n=(0,U.jsxs)(d,{direction:`column`,gap:2,style:{padding:`1.5rem`},justify:`start`,children:[(0,U.jsx)(C.Button,{path:`/general`,variant:`tertiary`,children:`General`}),(0,U.jsx)(C.Button,{path:`/advanced`,variant:`tertiary`,children:`Advanced`}),(0,U.jsx)(C.Button,{path:`/notifications`,variant:`tertiary`,children:`Notifications`})]});return e&&(0,U.jsxs)(B,{initialPath:`/`,onClose:t,children:[(0,U.jsx)(B.Screen,{path:`/`,title:`Settings`,isScreenLocked:!0,sidebar:n,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Choose a Setting Category`}),(0,U.jsx)(`p`,{children:`Select from the sidebar to navigate to different settings.`})]})}),(0,U.jsx)(B.Screen,{path:`/general`,title:`General Settings`,isScreenLocked:!1,sidebar:n,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`General Settings`}),(0,U.jsx)(`p`,{children:`Configure general preferences for your account.`})]})}),(0,U.jsx)(B.Screen,{path:`/advanced`,title:`Advanced Settings`,isScreenLocked:!1,sidebar:n,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Advanced Settings`}),(0,U.jsx)(`p`,{children:`Configure advanced options for power users.`})]})}),(0,U.jsx)(B.Screen,{path:`/notifications`,title:`Notification Settings`,isScreenLocked:!1,sidebar:n,children:(0,U.jsxs)(`div`,{style:{padding:`1.5rem`},children:[(0,U.jsx)(`h2`,{children:`Notification Settings`}),(0,U.jsx)(`p`,{children:`Control how and when you receive notifications.`})]})})]})},Q=[`Default`,`SingleScreen`,`MultipleScreens`,`CustomInitialPath`,`ComplexNavigation`,`WithFooterActions`,`WithSidebar`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  return isOpen && <NavigatorModal initialPath="/" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Screen 1" isScreenLocked={true}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <p>Welcome to the first screen!</p>
                        <Navigator.Button path="/screen-2" variant="primary">
                            Go to Screen 2
                        </Navigator.Button>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/screen-2" title="Screen 2" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <p>You&apos;re on the second screen.</p>
                        <Navigator.Button path="/screen-3" variant="primary">
                            Go to Screen 3
                        </Navigator.Button>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/screen-3" title="Screen 3" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <p>This is the final screen.</p>
                        <p>Use the back button or close button to navigate.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...G.parameters?.docs?.source},description:{story:`Default NavigatorModal story with multiple screens.

@return Default navigator modal story`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  return isOpen && <NavigatorModal initialPath="/" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Single Screen" isScreenLocked={true}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <p>This is a simple single screen modal.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...K.parameters?.docs?.source},description:{story:`Basic NavigatorModal with a single screen.

@return Single screen navigator modal story`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  return isOpen && <NavigatorModal initialPath="/" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Home" isScreenLocked={true}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Home Screen</h2>
                        <Navigator.Button path="/settings" variant="primary">
                            Navigate to Settings
                        </Navigator.Button>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/settings" title="Settings" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Settings Screen</h2>
                        <p>Configure your preferences here.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...q.parameters?.docs?.source},description:{story:`NavigatorModal with multiple screens demonstrating navigation between them.

@return Multi-screen navigator modal story`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  return isOpen && <NavigatorModal initialPath="/settings" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Home" isScreenLocked={true}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <p>Home screen content</p>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/settings" title="Settings" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <p>Settings is the initial screen displayed.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...J.parameters?.docs?.source},description:{story:`NavigatorModal starting at a non-default initial path.

@return Navigator modal with custom initial path story`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  const handleSaveChanges = () => console.log('Account changes saved');
  const handleCancelChanges = () => console.log('Changes cancelled');
  return isOpen && <NavigatorModal initialPath="/" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Dashboard" isScreenLocked={true}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Welcome to Dashboard</h2>
                        <p>Choose an option below:</p>
                        <div style={{
          marginTop: '20px',
          display: 'flex',
          gap: '10px'
        }}>
                            <Navigator.Button path="/profile" variant="primary">
                                Profile Settings
                            </Navigator.Button>
                            <Navigator.Button path="/account" variant="secondary">
                                Account Options
                            </Navigator.Button>
                            <Navigator.Button path="/help" variant="tertiary">
                                Help &amp; Support
                            </Navigator.Button>
                        </div>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/profile" title="Profile Settings" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Edit Your Profile</h2>
                        <p>Update your profile information here.</p>
                        <Button variant="primary">Save Changes</Button>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/account" title="Account Options" isScreenLocked={false} footerActions={[{
      children: 'Cancel',
      variant: 'secondary',
      onClick: handleCancelChanges
    }, {
      children: 'Save Changes',
      variant: 'primary',
      onClick: handleSaveChanges
    }]} sidebar={<Flex direction="column" gap={2} style={{
      padding: '1.5rem'
    }} justify="start">
                            <Navigator.Button path="/account/privacy" variant="tertiary">
                                Privacy Settings
                            </Navigator.Button>
                            <Navigator.Button path="/account/security" variant="tertiary">
                                Security Settings
                            </Navigator.Button>
                        </Flex>}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Account Management</h2>
                        <p>Manage your account settings.</p>
                        <Button variant="secondary">Change Password</Button>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/account/privacy" title="Privacy Settings" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Privacy Settings</h2>
                        <p>Control your privacy preferences.</p>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/account/security" title="Security Settings" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Security Settings</h2>
                        <p>Manage your security options.</p>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/help" title="Help &amp; Support" isScreenLocked={false}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Help &amp; Support</h2>
                        <p>Get help with common questions.</p>
                        <p>Contact our support team for assistance.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...Y.parameters?.docs?.source},description:{story:`NavigatorModal with rich content and multiple navigation levels.

@return Complex multi-screen navigator modal story`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  const handleConfirm = () => console.log('Changes confirmed');
  const handleCancel = () => console.log('Changes cancelled');
  return isOpen && <NavigatorModal initialPath="/" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Form Screen" isScreenLocked={true}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Fill Out This Form</h2>
                        <p>The next screen has footer actions at the bottom.</p>
                        <Navigator.Button path="/confirmation" variant="primary">
                            Next
                        </Navigator.Button>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/confirmation" title="Confirm Changes" isScreenLocked={false} footerActions={[({
      navigate
    }) => <Button key="cancel" variant="secondary" onClick={() => {
      handleCancel();
      navigate();
    }}>
                                Cancel
                            </Button>, ({
      navigate
    }) => <Button key="confirm" variant="primary" onClick={() => {
      handleConfirm();
      navigate();
    }}>
                                Confirm
                            </Button>]}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Are you sure?</h2>
                        <p>Please confirm your changes before proceeding.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...X.parameters?.docs?.source},description:{story:`NavigatorModal with footer actions.

@return Navigator modal with footer actions story`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`() => {
  const [isOpen, toggleOpen] = useReducer(open => !open, true);
  const sidebar = <Flex direction="column" gap={2} style={{
    padding: '1.5rem'
  }} justify="start">
            <Navigator.Button path="/general" variant="tertiary">
                General
            </Navigator.Button>
            <Navigator.Button path="/advanced" variant="tertiary">
                Advanced
            </Navigator.Button>
            <Navigator.Button path="/notifications" variant="tertiary">
                Notifications
            </Navigator.Button>
        </Flex>;
  return isOpen && <NavigatorModal initialPath="/" onClose={toggleOpen}>
                <NavigatorModal.Screen path="/" title="Settings" isScreenLocked={true} sidebar={sidebar}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Choose a Setting Category</h2>
                        <p>Select from the sidebar to navigate to different settings.</p>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/general" title="General Settings" isScreenLocked={false} sidebar={sidebar}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>General Settings</h2>
                        <p>Configure general preferences for your account.</p>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/advanced" title="Advanced Settings" isScreenLocked={false} sidebar={sidebar}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Advanced Settings</h2>
                        <p>Configure advanced options for power users.</p>
                    </div>
                </NavigatorModal.Screen>

                <NavigatorModal.Screen path="/notifications" title="Notification Settings" isScreenLocked={false} sidebar={sidebar}>
                    <div style={{
        padding: '1.5rem'
      }}>
                        <h2>Notification Settings</h2>
                        <p>Control how and when you receive notifications.</p>
                    </div>
                </NavigatorModal.Screen>
            </NavigatorModal>;
}`,...Z.parameters?.docs?.source},description:{story:`NavigatorModal with sidebar navigation.

@return Navigator modal with sidebar story`,...Z.parameters?.docs?.description}}}})))()}$();export{Y as ComplexNavigation,J as CustomInitialPath,G as Default,q as MultipleScreens,K as SingleScreen,X as WithFooterActions,Z as WithSidebar,Q as __namedExportsOrder,W as default};