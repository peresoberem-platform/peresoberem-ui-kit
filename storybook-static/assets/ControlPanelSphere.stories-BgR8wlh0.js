import{j as e}from"./jsx-runtime-u17CrQMm.js";import{k as t}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const n={title:"IconButtons/ControlPanelSphere",component:t,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{size:{control:"inline-radio",options:["small","full"]},type:{control:"select",options:["problem","subjects","after","departments","rules","ally","opposite","solution","reasons","stages","costs","result"]},state:{control:"select",options:["active","hover","disactive","disactiveHover","canceled"]}}},s={args:{size:"full",state:"active",type:"problem",text:"Все сферы"}},l={render:()=>e.jsxs("div",{style:{display:"grid",gap:10},children:[e.jsxs("div",{style:{display:"flex",gap:10},children:[e.jsx(t,{size:"full",state:"active",text:"Все сферы"}),e.jsx(t,{size:"full",state:"hover",text:"Все сферы"}),e.jsx(t,{size:"full",state:"disactive",text:"Все сферы"}),e.jsx(t,{size:"full",state:"disactiveHover",text:"Субъекты"}),e.jsx(t,{size:"full",state:"canceled",text:"Субъекты"})]}),e.jsxs("div",{style:{display:"flex",gap:10},children:[e.jsx(t,{size:"small",state:"active"}),e.jsx(t,{size:"small",state:"hover"}),e.jsx(t,{size:"small",state:"disactive"}),e.jsx(t,{size:"small",state:"disactiveHover"}),e.jsx(t,{size:"small",state:"canceled"})]}),e.jsxs("div",{style:{display:"flex",gap:10},children:[e.jsx(t,{size:"small",state:"active",type:"problem"}),e.jsx(t,{size:"small",state:"active",type:"subjects"}),e.jsx(t,{size:"small",state:"active",type:"rules"}),e.jsx(t,{size:"small",state:"active",type:"opposite"}),e.jsx(t,{size:"small",state:"active",type:"result"})]})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'full',
    state: 'active',
    type: 'problem',
    text: 'Все сферы'
  }
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 10
  }}>\r
      <div style={{
      display: 'flex',
      gap: 10
    }}>\r
        <ControlPanelSphere size="full" state="active" text="Все сферы" />\r
        <ControlPanelSphere size="full" state="hover" text="Все сферы" />\r
        <ControlPanelSphere size="full" state="disactive" text="Все сферы" />\r
        <ControlPanelSphere size="full" state="disactiveHover" text="Субъекты" />\r
        <ControlPanelSphere size="full" state="canceled" text="Субъекты" />\r
      </div>\r
      <div style={{
      display: 'flex',
      gap: 10
    }}>\r
        <ControlPanelSphere size="small" state="active" />\r
        <ControlPanelSphere size="small" state="hover" />\r
        <ControlPanelSphere size="small" state="disactive" />\r
        <ControlPanelSphere size="small" state="disactiveHover" />\r
        <ControlPanelSphere size="small" state="canceled" />\r
      </div>\r
      <div style={{
      display: 'flex',
      gap: 10
    }}>\r
        <ControlPanelSphere size="small" state="active" type="problem" />\r
        <ControlPanelSphere size="small" state="active" type="subjects" />\r
        <ControlPanelSphere size="small" state="active" type="rules" />\r
        <ControlPanelSphere size="small" state="active" type="opposite" />\r
        <ControlPanelSphere size="small" state="active" type="result" />\r
      </div>\r
    </div>
}`,...l.parameters?.docs?.source}}};const c=["Playground","AllStates"];export{l as AllStates,s as Playground,c as __namedExportsOrder,n as default};
