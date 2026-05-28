import{j as o}from"./jsx-runtime-u17CrQMm.js";import{i as n}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,i=["default","touched"],g={title:"IconButtons/CloseCircleButton",component:n,parameters:{layout:"centered"},tags:["autodocs"],args:{onClick:c()},argTypes:{variant:{control:"select",options:i}}},e={args:{variant:"default"}},r={args:{variant:"default"}},a={args:{variant:"touched"}},t={render:()=>o.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[o.jsx(n,{variant:"default",onClick:c()}),o.jsx(n,{variant:"touched",onClick:c()})]})},s={args:{variant:"default",disabled:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'touched'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'center'
  }}>\r
      <CloseCircleButton variant="default" onClick={fn()} />\r
      <CloseCircleButton variant="touched" onClick={fn()} />\r
    </div>
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};const f=["Playground","Default","Touched","Both","Disabled"];export{t as Both,r as Default,s as Disabled,e as Playground,a as Touched,f as __namedExportsOrder,g as default};
