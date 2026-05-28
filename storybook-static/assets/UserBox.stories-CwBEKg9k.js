import{j as e}from"./jsx-runtime-u17CrQMm.js";import{U as a}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const f={title:"User/UserBox",component:a,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{tone:{control:"radio",options:["default","problem","solution"]},variant:{control:"radio",options:["default","inprocess","list"]},actionType:{control:"radio",options:["favorite","edit"]},actionState:{control:"radio",options:["base","hover","touched"]},avatarVariant:{control:"radio",options:["default","anotherColor"]}}},r=e.jsxs(e.Fragment,{children:["День Месяц Год в ",e.jsx("span",{style:{whiteSpace:"nowrap"},children:"Час:Минута"})]}),s={args:{userName:"Имя Пользователя",date:r,variant:"default"}},t={args:{userName:"Имя Пользователя",variant:"inprocess"}},o={args:{userName:"Имя Пользователя",date:r,variant:"default",tone:"problem",actionType:"favorite"}},n={args:{userName:"Имя Пользователя",date:r,variant:"default",tone:"solution",actionType:"edit"}},i={args:{userName:"Имя Пользователя",variant:"list",links:[{id:"value",label:"Значение",href:"#"},{id:"karma",label:"карма",href:"#"}]}},d={render:()=>e.jsxs("div",{style:{display:"grid",gap:10},children:[e.jsx(a,{userName:"Имя Пользователя",date:r}),e.jsx(a,{userName:"Имя Пользователя",variant:"inprocess"}),e.jsx(a,{userName:"Имя Пользователя",date:r,tone:"problem",actionType:"favorite"}),e.jsx(a,{userName:"Имя Пользователя",date:r,tone:"solution",actionType:"edit"}),e.jsx(a,{userName:"Имя Пользователя",variant:"list",links:[{id:"value",label:"Значение",href:"#"},{id:"karma",label:"карма",href:"#"}]})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    userName: 'Имя Пользователя',
    date: defaultDate,
    variant: 'default'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    userName: 'Имя Пользователя',
    variant: 'inprocess'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    userName: 'Имя Пользователя',
    date: defaultDate,
    variant: 'default',
    tone: 'problem',
    actionType: 'favorite'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    userName: 'Имя Пользователя',
    date: defaultDate,
    variant: 'default',
    tone: 'solution',
    actionType: 'edit'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    userName: 'Имя Пользователя',
    variant: 'list',
    links: [{
      id: 'value',
      label: 'Значение',
      href: '#'
    }, {
      id: 'karma',
      label: 'карма',
      href: '#'
    }]
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 10
  }}>\r
      <UserBox userName="Имя Пользователя" date={defaultDate} />\r
      <UserBox userName="Имя Пользователя" variant="inprocess" />\r
      <UserBox userName="Имя Пользователя" date={defaultDate} tone="problem" actionType="favorite" />\r
      <UserBox userName="Имя Пользователя" date={defaultDate} tone="solution" actionType="edit" />\r
      <UserBox userName="Имя Пользователя" variant="list" links={[{
      id: 'value',
      label: 'Значение',
      href: '#'
    }, {
      id: 'karma',
      label: 'карма',
      href: '#'
    }]} />\r
    </div>
}`,...d.parameters?.docs?.source}}};const v=["Created","Inprocess","Public","PublicOwn","List","Showcase"];export{s as Created,t as Inprocess,i as List,o as Public,n as PublicOwn,d as Showcase,v as __namedExportsOrder,f as default};
