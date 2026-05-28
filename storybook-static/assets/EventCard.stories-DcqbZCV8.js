import{j as e}from"./jsx-runtime-u17CrQMm.js";import{E as m,x as c,y as n}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const d="_canvas_97r2r_1",l={canvas:d},D={title:"Cards/EventCard",component:c,parameters:{layout:"fullscreen"},decorators:[p=>e.jsx("div",{className:l.canvas,children:e.jsx(p,{})})],tags:["autodocs"],argTypes:{mode:{control:"radio",options:m}}},i={title:"Онлайн-встреча по проблеме буллинга в школе",time:"19.00",dateParts:["5","марта","2025"],mode:"online",sphere:"Subjects",subtitle:"Борьба с буллингом в школе: как создать безопасную среду для каждого ребенка?",descriptionParts:[{type:"text",value:"На встрече мы обсудим проблему школьного буллинга, её причины и последствия, а также "},{type:"link",value:"поделимся материалами",href:"https://example.com/materials"},{type:"text",value:" по эффективным стратегиям решения."}]},r={args:i},s={args:i},t={args:{title:"Оффлайн-встреча в центре",time:"14.30",dateParts:["12","апреля","2025"],mode:"offline",sphere:"Departments",subtitle:"Встреча с экспертами и родителями",description:"Описание события без ссылок."}},a={render:()=>e.jsx(c,{title:"Событие со ссылками",time:"10.00",dateParts:["1","июня","2025"],mode:"online",sphere:"Rules",subtitle:"Подзаголовок",description:e.jsxs(e.Fragment,{children:["Текст с"," ",e.jsx("a",{href:"https://example.com",className:n,children:"внешней ссылкой"})," ","и ещё одним"," ",e.jsx("a",{href:"https://example.org/page",className:n,children:"фрагментом"}),"."]})})},o={args:{...i,description:void 0,descriptionParts:i.descriptionParts}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: figmaDefaults
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: figmaDefaults
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Оффлайн-встреча в центре',
    time: '14.30',
    dateParts: ['12', 'апреля', '2025'],
    mode: 'offline',
    sphere: 'Departments',
    subtitle: 'Встреча с экспертами и родителями',
    description: 'Описание события без ссылок.'
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <EventCard title="Событие со ссылками" time="10.00" dateParts={['1', 'июня', '2025']} mode="online" sphere="Rules" subtitle="Подзаголовок" description={<>\r
          Текст с{' '}\r
          <a href="https://example.com" className={eventCardDescriptionLink}>\r
            внешней ссылкой\r
          </a>{' '}\r
          и ещё одним{' '}\r
          <a href="https://example.org/page" className={eventCardDescriptionLink}>\r
            фрагментом\r
          </a>\r
          .\r
        </>} />
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    ...figmaDefaults,
    description: undefined,
    descriptionParts: figmaDefaults.descriptionParts
  }
}`,...o.parameters?.docs?.source}}};const v=["Playground","Default","OfflineWithSphere","DescriptionWithLinks","DescriptionParts"];export{s as Default,o as DescriptionParts,a as DescriptionWithLinks,t as OfflineWithSphere,r as Playground,v as __namedExportsOrder,D as default};
