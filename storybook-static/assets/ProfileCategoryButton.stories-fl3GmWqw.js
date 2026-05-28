import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const v={title:"Buttons/ProfileCategoryButton",component:r,argTypes:{state:{control:"radio",options:["active","inactive","hover","inactiveHover","locked"]}},args:{label:"Последствия",state:"active"}},a={},t={args:{state:"inactive"}},s={args:{state:"hover"}},o={args:{state:"inactiveHover"}},c={args:{state:"locked"}},i={render:()=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"},children:[e.jsx(r,{label:"Избранное",state:"active"}),e.jsx(r,{label:"Достижения",state:"inactive"}),e.jsx(r,{label:"Мои публикации",state:"hover"}),e.jsx(r,{label:"Уведомления",state:"inactiveHover"}),e.jsx(r,{label:"Безопасность",state:"locked"})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'inactive'
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'hover'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'inactiveHover'
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'locked'
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'center'
  }}>\r
      <ProfileCategoryButton label="Избранное" state="active" />\r
      <ProfileCategoryButton label="Достижения" state="inactive" />\r
      <ProfileCategoryButton label="Мои публикации" state="hover" />\r
      <ProfileCategoryButton label="Уведомления" state="inactiveHover" />\r
      <ProfileCategoryButton label="Безопасность" state="locked" />\r
    </div>
}`,...i.parameters?.docs?.source}}};const u=["Active","Inactive","Hover","InactiveHover","Locked","RowExample"];export{a as Active,s as Hover,t as Inactive,o as InactiveHover,c as Locked,i as RowExample,u as __namedExportsOrder,v as default};
