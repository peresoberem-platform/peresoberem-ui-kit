import{j as a}from"./jsx-runtime-u17CrQMm.js";import{g as n,h as s}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const l=["down","up","left","right"],y={title:"Navigation/CaretCategoryIcon",component:s,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{category:{control:"select",options:n},direction:{control:"select",options:l},variant:{control:"select",options:["plain","circle"]}}},r={args:{direction:"down",category:"subjects",variant:"plain","aria-label":"Раскрыть раздел"}},t={render:()=>a.jsx("div",{style:{display:"flex",gap:16,alignItems:"center"},children:l.map(e=>a.jsx(s,{direction:e,category:"after",variant:"plain","aria-label":e},e))})},i={render:()=>a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))",gap:12,alignItems:"center"},children:n.map(e=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsx(s,{category:e,variant:"plain",direction:"down","aria-label":e}),a.jsx("span",{style:{fontSize:11},children:e})]},e))}),parameters:{layout:"padded"}},o={render:()=>a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"},children:n.map(e=>a.jsx(s,{category:e,variant:"circle",direction:"down","aria-label":e},e))}),parameters:{layout:"padded"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    direction: 'down',
    category: 'subjects',
    variant: 'plain',
    'aria-label': 'Раскрыть раздел'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    alignItems: 'center'
  }}>\r
      {directions.map(d => <CaretCategoryIcon key={d} direction={d} category="after" variant="plain" aria-label={d} />)}\r
    </div>
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: 12,
    alignItems: 'center'
  }}>\r
      {CARET_CATEGORY_TYPES.map(c => <div key={c} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }}>\r
          <CaretCategoryIcon category={c} variant="plain" direction="down" aria-label={c} />\r
          <span style={{
        fontSize: 11
      }}>{c}</span>\r
        </div>)}\r
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'center'
  }}>\r
      {CARET_CATEGORY_TYPES.map(c => <CaretCategoryIcon key={c} category={c} variant="circle" direction="down" aria-label={c} />)}\r
    </div>,
  parameters: {
    layout: 'padded'
  }
}`,...o.parameters?.docs?.source}}};const u=["Playground","PlainAllDirections","PlainAllCategories","CircleAllCategories"];export{o as CircleAllCategories,i as PlainAllCategories,t as PlainAllDirections,r as Playground,u as __namedExportsOrder,y as default};
