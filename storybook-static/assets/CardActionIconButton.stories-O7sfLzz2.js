import{j as s}from"./jsx-runtime-u17CrQMm.js";import{C as r}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const n=["favorite","like","dislike","doubleLike","comments","edit"],p=["base","hover","touched"],u={title:"IconButtons/CardActionIconButton",component:r,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{type:{control:"select",options:n},state:{control:"select",options:p}}},t={args:{type:"favorite",state:"base"}},e={render:()=>s.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, max-content)",gap:12},children:n.flatMap(o=>p.map(a=>s.jsx(r,{type:o,state:a},`${o}-${a}`)))})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'favorite',
    state: 'base'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, max-content)',
    gap: 12
  }}>\r
      {iconTypes.flatMap(type => states.map(state => <CardActionIconButton key={\`\${type}-\${state}\`} type={type} state={state} />))}\r
    </div>
}`,...e.parameters?.docs?.source}}};const y=["Playground","AllIcons"];export{e as AllIcons,t as Playground,y as __namedExportsOrder,u as default};
