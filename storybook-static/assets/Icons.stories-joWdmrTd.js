import{j as e}from"./jsx-runtime-u17CrQMm.js";import{I as s,G as c,a as d,b as p,c as g}from"./generated-BFYZSyIN.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";const i=Object.entries(c).filter(([r,n])=>r.startsWith("Icon")&&typeof n=="function").sort(([r],[n])=>r.localeCompare(n)),z={title:"Icons/Gallery",parameters:{layout:"padded"}};function m(){return e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:24,alignItems:"center"},children:[e.jsx(s,{size:32,color:"#101820","aria-label":"Закрыть"}),e.jsx(d,{size:40,color:"#22aae0"}),e.jsx(p,{size:24,color:"#888787"}),e.jsx(g,{size:28,color:"#c00"})]})}const l={render:()=>e.jsx(m,{})},a={render:()=>e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"flex-end"},children:[e.jsx(s,{size:16,color:"#101820"}),e.jsx(s,{size:24,color:"#101820"}),e.jsx(s,{size:32,color:"#101820"}),e.jsx(s,{size:48,color:"#101820"})]})},o={args:{gallerySize:32,galleryColor:"#101820"},argTypes:{gallerySize:{control:{type:"number",min:12,max:96,step:2}},galleryColor:{control:"color"}},parameters:{layout:"fullscreen",docs:{description:{story:"Список из `import * from icons/generated`. После добавления файлов в `src/icons/svg` выполните `npm run icons:generate`."}}},render:r=>e.jsxs("div",{style:{padding:24},children:[e.jsxs("p",{style:{margin:"0 0 16px",fontSize:14,color:"#666"},children:["Всего иконок: ",i.length,"."]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(140px, 1fr))",gap:16},children:i.map(([n,t])=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:12,borderRadius:8,background:"#f6f6f6",border:"1px solid #e8e8e8",wordBreak:"break-word"},title:n,children:[e.jsx("span",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:Math.max(r.gallerySize,40)},children:e.jsx(t,{size:r.gallerySize,color:r.galleryColor,"aria-hidden":!0})}),e.jsx("span",{style:{fontSize:10,lineHeight:1.3,textAlign:"center",color:"#333"},children:n})]},n))})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <IconRow />
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    alignItems: 'flex-end'
  }}>\r
      <IconClose20PxLine size={16} color="#101820" />\r
      <IconClose20PxLine size={24} color="#101820" />\r
      <IconClose20PxLine size={32} color="#101820" />\r
      <IconClose20PxLine size={48} color="#101820" />\r
    </div>
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    gallerySize: 32,
    galleryColor: '#101820'
  },
  argTypes: {
    gallerySize: {
      control: {
        type: 'number',
        min: 12,
        max: 96,
        step: 2
      }
    },
    galleryColor: {
      control: 'color'
    }
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Список из \`import * from icons/generated\`. После добавления файлов в \`src/icons/svg\` выполните \`npm run icons:generate\`.'
      }
    }
  },
  render: args => <div style={{
    padding: 24
  }}>\r
      <p style={{
      margin: '0 0 16px',
      fontSize: 14,
      color: '#666'
    }}>\r
        Всего иконок: {catalogEntries.length}.\r
      </p>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
      gap: 16
    }}>\r
        {catalogEntries.map(([name, Icon]) => <div key={name} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        padding: 12,
        borderRadius: 8,
        background: '#f6f6f6',
        border: '1px solid #e8e8e8',
        wordBreak: 'break-word'
      }} title={name}>\r
            <span style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: Math.max(args.gallerySize, 40)
        }}>\r
              <Icon size={args.gallerySize} color={args.galleryColor} aria-hidden />\r
            </span>\r
            <span style={{
          fontSize: 10,
          lineHeight: 1.3,
          textAlign: 'center',
          color: '#333'
        }}>\r
              {name}\r
            </span>\r
          </div>)}\r
      </div>\r
    </div>
}`,...o.parameters?.docs?.source},description:{story:"Все SVG из `src/icons/svg` (компоненты из `generated.tsx`).",...o.parameters?.docs?.description}}};const j=["Controllable","Sizes","AllFromSvgFolder"];export{o as AllFromSvgFolder,l as Controllable,a as Sizes,j as __namedExportsOrder,z as default};
