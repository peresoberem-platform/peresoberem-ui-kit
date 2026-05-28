import{j as r}from"./jsx-runtime-u17CrQMm.js";import{m as e,M as l}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const y={title:"Modals/ModalWindow",component:l,parameters:{layout:"centered",docs:{description:{component:"Ширина по viewport: **160px** (мобилка) → **260px** (≥768px) → **340px** (≥1280px). Меняйте размер окна Storybook, чтобы увидеть переключение."}}},tags:["autodocs"]},s={args:e.oneText},a={args:e.oneText},o={args:e.textWithTitle},t={args:e.textWithLink},n={args:e.ok},i={args:e.choose},c={args:e.threeText},d={args:e.imperative},p={render:()=>r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:32,alignItems:"flex-start",justifyContent:"center",padding:24,background:"#f5f5f5"},children:Object.keys(e).map(m=>r.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:8},children:[r.jsx("span",{style:{fontSize:11,color:"#888"},children:m}),r.jsx(l,{...e[m]})]},m))})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.oneText
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.oneText
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.textWithTitle
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.textWithLink
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.ok
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.choose
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.threeText
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: modalWindowPresets.imperative
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: 24,
    background: '#f5f5f5'
  }}>\r
      {(Object.keys(modalWindowPresets) as Array<keyof typeof modalWindowPresets>).map(key => <div key={key} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8
    }}>\r
          <span style={{
        fontSize: 11,
        color: '#888'
      }}>{key}</span>\r
          <ModalWindow {...modalWindowPresets[key]} />\r
        </div>)}\r
    </div>
}`,...p.parameters?.docs?.source}}};const T=["Playground","OneText","TextWithTitle","TextWithLink","Ok","Choose","ThreeText","Imperative","AllVariants"];export{p as AllVariants,i as Choose,d as Imperative,n as Ok,a as OneText,s as Playground,t as TextWithLink,o as TextWithTitle,c as ThreeText,T as __namedExportsOrder,y as default};
