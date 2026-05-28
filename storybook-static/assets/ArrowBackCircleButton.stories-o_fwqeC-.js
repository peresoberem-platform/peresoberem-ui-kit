import{j as r}from"./jsx-runtime-u17CrQMm.js";import{a as s}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const{fn:l}=__STORYBOOK_MODULE_TEST__,i=["emerald","yellow"],c=["full","stroke"],f={title:"IconButtons/ArrowBackCircleButton",component:s,parameters:{layout:"centered"},tags:["autodocs"],args:{onClick:l()},argTypes:{tone:{control:"select",options:i},variant:{control:"select",options:c}}},a={args:{tone:"emerald",variant:"full"}},n={render:()=>r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:24},children:c.map(e=>r.jsxs("div",{style:{display:"flex",gap:20,alignItems:"center",flexWrap:"wrap"},children:[r.jsx("span",{style:{width:64,fontSize:12,color:"#666"},children:e}),i.map(o=>r.jsx(s,{variant:e,tone:o,onClick:l()},`${e}-${o}`))]},e))}),parameters:{layout:"padded"}},t={args:{tone:"yellow",variant:"stroke",disabled:!0}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'emerald',
    variant: 'full'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 24
  }}>\r
      {variants.map(v => <div key={v} style={{
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>\r
          <span style={{
        width: 64,
        fontSize: 12,
        color: '#666'
      }}>{v}</span>\r
          {tones.map(t => <ArrowBackCircleButton key={\`\${v}-\${t}\`} variant={v} tone={t} onClick={fn()} />)}\r
        </div>)}\r
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'yellow',
    variant: 'stroke',
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};const g=["Playground","AllCombinations","Disabled"];export{n as AllCombinations,t as Disabled,a as Playground,g as __namedExportsOrder,f as default};
