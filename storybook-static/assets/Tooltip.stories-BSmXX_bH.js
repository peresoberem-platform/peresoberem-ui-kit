import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as y}from"./iframe-D17TPMdG.js";import{z as T,D as a}from"./UserBox-DqZ5GhJv.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const _="_scene_1xvhb_1",A="_anchorWrap_1xvhb_9",j="_tooltipLayer_1xvhb_14",f="_tooltipBelow_1xvhb_25",S="_tooltipBelowNone_1xvhb_30",H="_tooltipAbove_1xvhb_35",N="_anchor_1xvhb_9",B="_allGrid_1xvhb_57",o={scene:_,anchorWrap:A,tooltipLayer:j,tooltipBelow:f,tooltipBelowNone:S,tooltipAbove:H,anchor:N,allGrid:B};function m({arrow:e,label:h="Наведите курсор",children:u}){const[b,w]=y.useState(!1),v=()=>w(!0),x=()=>w(!1),g=e==="bottom"?o.tooltipAbove:e==="none"?o.tooltipBelowNone:o.tooltipBelow;return r.jsxs("div",{className:o.anchorWrap,onMouseEnter:v,onMouseLeave:x,onFocus:v,onBlur:x,children:[r.jsx("span",{className:o.anchor,tabIndex:0,children:h}),b&&r.jsx("div",{className:[o.tooltipLayer,g].join(" "),children:r.jsx(a,{arrow:e,children:u})})]})}const I={title:"Typography/Tooltip",component:a,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{arrow:{control:"radio",options:T}},args:{arrow:"top",children:"Заголовок подсказки"}},t={},s={args:{arrow:"top",children:"Заголовок подсказки"}},n={args:{arrow:"bottom",children:"Заголовок подсказки"}},l={args:{arrow:"none",children:"Заголовок подсказки"}},c={render:()=>r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:48,alignItems:"center",padding:32},children:[r.jsx(a,{arrow:"top",children:"Заголовок подсказки"}),r.jsx(a,{arrow:"bottom",children:"Заголовок подсказки"}),r.jsx(a,{arrow:"none",children:"Заголовок подсказки"})]})},i={parameters:{layout:"fullscreen",docs:{description:{story:"Подсказка появляется при наведении или фокусе на якорь (Tab)."}}},args:{arrow:"top",children:"Заголовок подсказки"},argTypes:{label:{control:"text"}},render:({arrow:e,children:h,label:u})=>r.jsx("div",{className:o.scene,children:r.jsx(m,{arrow:e??"top",label:u,children:h})})},p={parameters:{layout:"fullscreen"},render:()=>r.jsxs("div",{className:o.allGrid,children:[r.jsx(m,{arrow:"top",label:"Стрелка сверху",children:"Подсказка под элементом"}),r.jsx(m,{arrow:"bottom",label:"Стрелка снизу",children:"Подсказка над элементом"}),r.jsx(m,{arrow:"none",label:"Без стрелки",children:"Без указателя"})]})},d={args:{arrow:"top",children:"Длинный текст подсказки, который переносится на несколько строк внутри ограничения по ширине"},decorators:[e=>r.jsx("div",{style:{maxWidth:200},children:r.jsx(e,{})})]};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    arrow: 'top',
    children: 'Заголовок подсказки'
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    arrow: 'bottom',
    children: 'Заголовок подсказки'
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    arrow: 'none',
    children: 'Заголовок подсказки'
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 48,
    alignItems: 'center',
    padding: 32
  }}>\r
      <Tooltip arrow="top">Заголовок подсказки</Tooltip>\r
      <Tooltip arrow="bottom">Заголовок подсказки</Tooltip>\r
      <Tooltip arrow="none">Заголовок подсказки</Tooltip>\r
    </div>
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Подсказка появляется при наведении или фокусе на якорь (Tab).'
      }
    }
  },
  args: {
    arrow: 'top',
    children: 'Заголовок подсказки'
  },
  argTypes: {
    label: {
      control: 'text'
    }
  },
  render: ({
    arrow,
    children,
    label
  }) => <div className={demoStyles.scene}>\r
      <TooltipHoverAnchor arrow={arrow ?? 'top'} label={label as string | undefined}>\r
        {children}\r
      </TooltipHoverAnchor>\r
    </div>
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div className={demoStyles.allGrid}>\r
      <TooltipHoverAnchor arrow="top" label="Стрелка сверху">\r
        Подсказка под элементом\r
      </TooltipHoverAnchor>\r
      <TooltipHoverAnchor arrow="bottom" label="Стрелка снизу">\r
        Подсказка над элементом\r
      </TooltipHoverAnchor>\r
      <TooltipHoverAnchor arrow="none" label="Без стрелки">\r
        Без указателя\r
      </TooltipHoverAnchor>\r
    </div>
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    arrow: 'top',
    children: 'Длинный текст подсказки, который переносится на несколько строк внутри ограничения по ширине'
  },
  decorators: [Story => <div style={{
    maxWidth: 200
  }}>\r
        <Story />\r
      </div>]
}`,...d.parameters?.docs?.source}}};const D=["Playground","ArrowTop","ArrowBottom","NoArrow","AllVariants","OnHover","OnHoverAllArrows","LongText"];export{c as AllVariants,n as ArrowBottom,s as ArrowTop,d as LongText,l as NoArrow,i as OnHover,p as OnHoverAllArrows,t as Playground,D as __namedExportsOrder,I as default};
