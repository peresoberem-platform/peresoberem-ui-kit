import{j as t}from"./jsx-runtime-u17CrQMm.js";import{V as a}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,m={title:"IconButtons/VisibilityCircleButton",component:a,parameters:{layout:"centered"},tags:["autodocs"],args:{onClick:o()},argTypes:{visible:{control:"boolean"}}},e={args:{visible:!0}},s={args:{visible:!1}},r={render:()=>t.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[t.jsx(a,{visible:!0,onClick:o()}),t.jsx(a,{visible:!1,onClick:o()})]})},i={args:{visible:!0,disabled:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    visible: true
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    visible: false
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'center'
  }}>\r
      <VisibilityCircleButton visible onClick={fn()} />\r
      <VisibilityCircleButton visible={false} onClick={fn()} />\r
    </div>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    visible: true,
    disabled: true
  }
}`,...i.parameters?.docs?.source}}};const u=["Visible","Hidden","Both","Disabled"];export{r as Both,i as Disabled,s as Hidden,e as Visible,u as __namedExportsOrder,m as default};
