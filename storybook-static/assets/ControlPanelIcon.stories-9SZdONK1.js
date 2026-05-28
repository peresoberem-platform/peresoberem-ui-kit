import{j as s}from"./jsx-runtime-u17CrQMm.js";import{j as o}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const r=["tipsOn","tipsOff","online","offline","instruction"],l=["base","disactive"],u={title:"IconButtons/ControlPanelIcon",component:o,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{name:{control:"select",options:r},state:{control:"select",options:l},tone:{control:"select",options:["default","inactive"]}}},e={args:{name:"tipsOn",state:"base",tone:"default"}},t={render:()=>s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, max-content)",gap:12},children:r.flatMap(a=>l.map(n=>s.jsx(o,{name:a,state:n},`${a}-${n}`)))})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'tipsOn',
    state: 'base',
    tone: 'default'
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, max-content)',
    gap: 12
  }}>\r
      {iconNames.flatMap(name => states.map(state => <ControlPanelIcon key={\`\${name}-\${state}\`} name={name} state={state} />))}\r
    </div>
}`,...t.parameters?.docs?.source}}};const g=["Playground","AllStates"];export{t as AllStates,e as Playground,g as __namedExportsOrder,u as default};
