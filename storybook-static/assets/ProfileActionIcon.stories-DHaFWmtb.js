import{j as e}from"./jsx-runtime-u17CrQMm.js";import{q as t}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const c={title:"IconButtons/ProfileActionIcon",component:t,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{name:{control:"inline-radio",options:["profile","logOut"]},state:{control:"inline-radio",options:["base","disactive"]}}},a={args:{name:"profile",state:"base"}},o={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, max-content)",gap:12},children:[e.jsx(t,{name:"profile",state:"base"}),e.jsx(t,{name:"logOut",state:"base"}),e.jsx(t,{name:"profile",state:"disactive"}),e.jsx(t,{name:"logOut",state:"disactive"})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'profile',
    state: 'base'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(2, max-content)',
    gap: 12
  }}>\r
      <ProfileActionIcon name="profile" state="base" />\r
      <ProfileActionIcon name="logOut" state="base" />\r
      <ProfileActionIcon name="profile" state="disactive" />\r
      <ProfileActionIcon name="logOut" state="disactive" />\r
    </div>
}`,...o.parameters?.docs?.source}}};const m=["Playground","AllStates"];export{o as AllStates,a as Playground,m as __namedExportsOrder,c as default};
