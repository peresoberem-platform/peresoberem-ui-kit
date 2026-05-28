import{j as s}from"./jsx-runtime-u17CrQMm.js";import{o as e,O as c,l as d}from"./UserBox-DqZ5GhJv.js";import"./iframe-D17TPMdG.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const u={title:"Modals/OnboardingModal",component:d,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"radio",options:c}}},r={args:e.content},o={args:e.content},n={args:{variant:"content",title:"Заголовок шага",description:"Текст онбординга без изображения.",onClose:()=>{},onOk:()=>{}}},a={args:e.complete},t={render:()=>s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:48,alignItems:"center",padding:24},children:[s.jsx(d,{...e.content}),s.jsx(d,{...e.complete})]}),parameters:{layout:"fullscreen"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: onboardingModalPresets.content
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: onboardingModalPresets.content
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'content',
    title: 'Заголовок шага',
    description: 'Текст онбординга без изображения.',
    onClose: () => undefined,
    onOk: () => undefined
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: onboardingModalPresets.complete
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 48,
    alignItems: 'center',
    padding: 24
  }}>\r
      <OnboardingModal {...onboardingModalPresets.content} />\r
      <OnboardingModal {...onboardingModalPresets.complete} />\r
    </div>,
  parameters: {
    layout: 'fullscreen'
  }
}`,...t.parameters?.docs?.source}}};const M=["Playground","Content","ContentWithoutMedia","Complete","AllVariants"];export{t as AllVariants,a as Complete,o as Content,n as ContentWithoutMedia,r as Playground,M as __namedExportsOrder,u as default};
