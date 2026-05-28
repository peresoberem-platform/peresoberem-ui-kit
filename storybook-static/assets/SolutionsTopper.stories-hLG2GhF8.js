import{j as n}from"./jsx-runtime-u17CrQMm.js";import{r as c}from"./iframe-D17TPMdG.js";import{s as a}from"./UserBox-DqZ5GhJv.js";import"./preload-helper-PPVm8Dsz.js";import"./generated-BFYZSyIN.js";const i=[{id:"1",label:"Решение 1"},{id:"2",label:"Решение 2"},{id:"3",label:"Решение 3"}],S={title:"Navigation/SolutionsTopper",component:a,parameters:{layout:"padded"},tags:["autodocs"]},o={args:{solutions:i,defaultActiveSolutionId:"1",onInstructionClick:()=>{},onOnlineClick:()=>{},onTipsClick:()=>{}}},e={args:o.args},t={render:function(){const[r,l]=c.useState("1");return n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16,maxWidth:900},children:[n.jsx(a,{solutions:i,activeSolutionId:r,onSolutionChange:d=>l(d.id),onInstructionClick:()=>{},onOnlineClick:()=>{},onTipsClick:()=>{}}),n.jsxs("p",{style:{margin:0,fontFamily:"var(--font-card)",fontSize:15},children:["Активное решение: ",n.jsx("strong",{children:r})]})]})}},s={args:{solutions:i,showIconPanel:!1,defaultActiveSolutionId:"2"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    solutions: demoSolutions,
    defaultActiveSolutionId: '1',
    onInstructionClick: () => undefined,
    onOnlineClick: () => undefined,
    onTipsClick: () => undefined
  }
}`,...o.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: Playground.args
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: function ControlledStory() {
    const [activeId, setActiveId] = useState('1');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      maxWidth: 900
    }}>\r
        <SolutionsTopper solutions={demoSolutions} activeSolutionId={activeId} onSolutionChange={solution => setActiveId(solution.id)} onInstructionClick={() => undefined} onOnlineClick={() => undefined} onTipsClick={() => undefined} />\r
        <p style={{
        margin: 0,
        fontFamily: 'var(--font-card)',
        fontSize: 15
      }}>\r
          Активное решение: <strong>{activeId}</strong>\r
        </p>\r
      </div>;
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    solutions: demoSolutions,
    showIconPanel: false,
    defaultActiveSolutionId: '2'
  }
}`,...s.parameters?.docs?.source}}};const I=["Playground","Default","Controlled","WithoutIcons"];export{t as Controlled,e as Default,o as Playground,s as WithoutIcons,I as __namedExportsOrder,S as default};
