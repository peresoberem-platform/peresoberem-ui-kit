import{j as r}from"./jsx-runtime-u17CrQMm.js";import{P as c,n as o}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const{fn:i}=__STORYBOOK_MODULE_TEST__,d=c,p=["small","medium","super"],m=["filled","outlined"],z={title:"Buttons/PlusCategoryButton",component:o,parameters:{layout:"centered"},tags:["autodocs"],args:{onClick:i()},argTypes:{category:{control:"select",options:[...c,"afterRisk"]},size:{control:"select",options:p},variant:{control:"select",options:m}}},s={args:{category:"subjects",size:"medium",variant:"filled"}},a={render:()=>r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:32},children:p.map(e=>r.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"},children:[r.jsx("span",{style:{width:64,fontSize:11,color:"#666",flexShrink:0},children:e}),d.map(l=>r.jsx(o,{category:l,size:e,onClick:i()},`${e}-${l}`))]},e))}),parameters:{layout:"padded"}},t={render:()=>r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:16,alignItems:"center"},children:d.map(e=>r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[r.jsx(o,{category:e,size:"medium",variant:"outlined",onClick:i()}),r.jsx("span",{style:{fontSize:12,color:"#444"},children:e})]},e))}),parameters:{layout:"padded"}},n={args:{category:"subjects",size:"super",disabled:!0}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    category: 'subjects',
    size: 'medium',
    variant: 'filled'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 32
  }}>\r
      {sizes.map(sz => <div key={sz} style={{
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>\r
          <span style={{
        width: 64,
        fontSize: 11,
        color: '#666',
        flexShrink: 0
      }}>{sz}</span>\r
          {categories.map(cat => <PlusCategoryButton key={\`\${sz}-\${cat}\`} category={cat} size={sz} onClick={fn()} />)}\r
        </div>)}\r
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: 16,
    alignItems: 'center'
  }}>\r
      {categories.map(cat => <div key={cat} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }}>\r
          <PlusCategoryButton category={cat} size="medium" variant="outlined" onClick={fn()} />\r
          <span style={{
        fontSize: 12,
        color: '#444'
      }}>{cat}</span>\r
        </div>)}\r
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    category: 'subjects',
    size: 'super',
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};const v=["Playground","AllCategoriesAndSizes","OutlinedByCategory","Disabled"];export{a as AllCategoriesAndSizes,n as Disabled,t as OutlinedByCategory,s as Playground,v as __namedExportsOrder,z as default};
