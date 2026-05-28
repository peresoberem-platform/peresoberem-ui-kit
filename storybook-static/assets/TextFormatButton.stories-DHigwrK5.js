import{j as e}from"./jsx-runtime-u17CrQMm.js";import{u as n}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const r=["title","bold","italic","bullet","link","numbered"],d={title:"IconButtons/TextFormatButton",component:n,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{icon:{control:"select",options:r},state:{control:"select",options:["default","inactive","active"]}}},a={args:{icon:"bold",state:"default"}},o={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, max-content)",gap:12,alignItems:"center"},children:[r.map(t=>e.jsx(n,{icon:t,state:"default"},`${t}-default`)),r.map(t=>e.jsx(n,{icon:t,state:"inactive"},`${t}-inactive`)),r.map(t=>e.jsx(n,{icon:t,state:"active"},`${t}-active`))]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    icon: 'bold',
    state: 'default'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(6, max-content)',
    gap: 12,
    alignItems: 'center'
  }}>\r
      {icons.map(icon => <TextFormatButton key={\`\${icon}-default\`} icon={icon} state="default" />)}\r
      {icons.map(icon => <TextFormatButton key={\`\${icon}-inactive\`} icon={icon} state="inactive" />)}\r
      {icons.map(icon => <TextFormatButton key={\`\${icon}-active\`} icon={icon} state="active" />)}\r
    </div>
}`,...o.parameters?.docs?.source}}};const p=["Playground","AllButtons"];export{o as AllButtons,a as Playground,p as __namedExportsOrder,d as default};
