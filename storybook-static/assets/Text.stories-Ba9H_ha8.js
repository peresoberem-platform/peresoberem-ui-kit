import{j as e}from"./jsx-runtime-u17CrQMm.js";import{T as d,t as r}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const v={title:"Typography/Text",component:r,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{variant:{control:"select",options:d},align:{control:"radio",options:["start","center"]}}},t={args:{variant:"titleBase",children:"Описание"}},c={titleBase:{label:"Title / Base",children:"Имя пользователя"},titleAccent:{label:"Title / Accent",children:"Системные Заголовки"},titleUp:{label:"Title / Up",children:"Всплывающие подсказки"},text:{label:"Text",children:"Подписи"},notes:{label:"Notes",children:"Укажите любое имя, которым вы будете представляться на платформе"},userProfile:{label:"User profil",children:"Алекс Угрюмый"},date:{label:"User/date",children:e.jsxs(e.Fragment,{children:[e.jsx("span",{children:"11"}),e.jsx("span",{children:"июля"}),e.jsx("span",{children:"2024"}),e.jsx("span",{children:"в"}),e.jsx("span",{children:"15:45"})]})}},s={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:32,maxWidth:400},children:[e.jsxs("section",{children:[e.jsx("h3",{style:{fontSize:12,color:"#888",marginBottom:16},children:"Servise"}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:20},children:Object.keys(c).map(a=>{const o=c[a];return e.jsxs("div",{children:[e.jsx("span",{style:{fontSize:11,color:"#888",display:"block",marginBottom:6},children:o.label}),a==="date"?e.jsx(r,{variant:"date",children:o.children}):e.jsx(r,{variant:a,children:o.children})]},a)})})]}),e.jsxs("section",{children:[e.jsx("h3",{style:{fontSize:12,color:"#888",marginBottom:16},children:"Modal"}),e.jsxs("div",{style:{width:160,display:"flex",flexDirection:"column",alignItems:"center",gap:10},children:[e.jsx(r,{variant:"modalBody",children:"Уверены ли вы в том, что хотите?"}),e.jsx(r,{variant:"modalTitle",children:"Проблема дворов"}),e.jsx(r,{variant:"link",href:"https://example.com",children:"https://example.com"})]})]})]})},n={args:{variant:"titleBase",children:"Имя пользователя"}},i={args:{variant:"notes",children:c.notes.children}},l={args:{variant:"modalBody",children:"У вас что-то случилось"},parameters:{layout:"centered"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'titleBase',
    children: 'Описание'
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 32,
    maxWidth: 400
  }}>\r
      <section>\r
        <h3 style={{
        fontSize: 12,
        color: '#888',
        marginBottom: 16
      }}>Servise</h3>\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }}>\r
          {(Object.keys(serviceExamples) as Array<keyof typeof serviceExamples>).map(variant => {
          const ex = serviceExamples[variant];
          return <div key={variant}>\r
                <span style={{
              fontSize: 11,
              color: '#888',
              display: 'block',
              marginBottom: 6
            }}>\r
                  {ex.label}\r
                </span>\r
                {variant === 'date' ? <Text variant="date">{ex.children}</Text> : <Text variant={variant}>{ex.children}</Text>}\r
              </div>;
        })}\r
        </div>\r
      </section>\r
\r
      <section>\r
        <h3 style={{
        fontSize: 12,
        color: '#888',
        marginBottom: 16
      }}>Modal</h3>\r
        <div style={{
        width: 160,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10
      }}>\r
          <Text variant="modalBody">Уверены ли вы в том, что хотите?</Text>\r
          <Text variant="modalTitle">Проблема дворов</Text>\r
          <Text variant="link" href="https://example.com">\r
            https://example.com\r
          </Text>\r
        </div>\r
      </section>\r
    </div>
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'titleBase',
    children: 'Имя пользователя'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'notes',
    children: serviceExamples.notes.children
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'modalBody',
    children: 'У вас что-то случилось'
  },
  parameters: {
    layout: 'centered'
  }
}`,...l.parameters?.docs?.source}}};const g=["Playground","AllVariants","TitleBase","Notes","ModalBody"];export{s as AllVariants,l as ModalBody,i as Notes,t as Playground,n as TitleBase,g as __namedExportsOrder,v as default};
