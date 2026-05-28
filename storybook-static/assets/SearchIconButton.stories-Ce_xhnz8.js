import{j as e}from"./jsx-runtime-u17CrQMm.js";import{S as s}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const{fn:i}=__STORYBOOK_MODULE_TEST__,l=["emerald40Filled","emerald40FilledInset","white40Outline","white40OutlineInset","grey40Filled"],o={emerald40Filled:"4747:168800",emerald40FilledInset:"4747:168804",white40Outline:"4747:168808",white40OutlineInset:"4747:168812",grey40Filled:"4747:168816"},g={title:"IconButtons/SearchIconButton",component:s,parameters:{layout:"centered"},tags:["autodocs"],args:{onClick:i()},argTypes:{variant:{control:"select",options:l}}},r={args:{variant:"emerald40Filled"}},n={render:()=>e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"24px 32px",alignItems:"center",justifyContent:"center"},children:l.map(t=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx(s,{variant:t,onClick:i()}),e.jsx("div",{style:{marginTop:8,fontSize:11,color:"#888",maxWidth:140},children:o[t]})]},t))})},a={args:{variant:"emerald40Filled",disabled:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'emerald40Filled'
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '24px 32px',
    alignItems: 'center',
    justifyContent: 'center'
  }}>\r
      {variants.map(v => <div key={v} style={{
      textAlign: 'center'
    }}>\r
          <SearchIconButton variant={v} onClick={fn()} />\r
          <div style={{
        marginTop: 8,
        fontSize: 11,
        color: '#888',
        maxWidth: 140
      }}>{variantLabels[v]}</div>\r
        </div>)}\r
    </div>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'emerald40Filled',
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};const v=["Playground","AllVariants","Disabled"];export{n as AllVariants,a as Disabled,r as Playground,v as __namedExportsOrder,g as default};
