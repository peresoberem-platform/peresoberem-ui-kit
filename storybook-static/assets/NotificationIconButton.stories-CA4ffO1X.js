import{j as e}from"./jsx-runtime-u17CrQMm.js";import{N as i}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const{fn:l}=__STORYBOOK_MODULE_TEST__,s=["emerald40Filled","grey40Filled","white40Outline","white40OutlineInset","emerald40FilledInset","warning20Filled","white20Glyph","grey20Filled","emerald20Filled"],o={emerald40Filled:"4747:168763",grey40Filled:"4747:168775",white40Outline:"4747:168769",white40OutlineInset:"4747:168772",emerald40FilledInset:"4747:168766",warning20Filled:"4747:168784",white20Glyph:"4747:168787",grey20Filled:"4747:168829",emerald20Filled:"4747:168781"},u={title:"IconButtons/NotificationIconButton",component:i,parameters:{layout:"centered"},tags:["autodocs"],args:{onClick:l()},argTypes:{variant:{control:"select",options:s}}},r={args:{variant:"emerald40Filled"}},a={render:()=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, auto)",gap:"24px 32px",alignItems:"center"},children:s.map(n=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx(i,{variant:n,onClick:l()}),e.jsx("div",{style:{marginTop:8,fontSize:11,color:"#888",maxWidth:140},children:o[n]})]},n))})},t={args:{variant:"emerald40Filled",disabled:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'emerald40Filled'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, auto)',
    gap: '24px 32px',
    alignItems: 'center'
  }}>\r
      {variants.map(v => <div key={v} style={{
      textAlign: 'center'
    }}>\r
          <NotificationIconButton variant={v} onClick={fn()} />\r
          <div style={{
        marginTop: 8,
        fontSize: 11,
        color: '#888',
        maxWidth: 140
      }}>\r
            {variantLabels[v]}\r
          </div>\r
        </div>)}\r
    </div>
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'emerald40Filled',
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};const v=["Playground","AllVariants","Disabled"];export{a as AllVariants,t as Disabled,r as Playground,v as __namedExportsOrder,u as default};
