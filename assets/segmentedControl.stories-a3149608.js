import{j as t}from"./jsx-runtime-2f188e98.js";import{r as S}from"./index-3553ef47.js";import{c as ie}from"./bind-d8141dee.js";import{T as de}from"./tooltip-54bb6c0d.js";import{S as ee,a as te,b as ne}from"./treeView-1fd83c84.js";import{S as T}from"./plus-150a0ce8.js";import"./index-d0bd1ed5.js";import"./floating-ui.react-ffb05b96.js";import"./floatingUi-c696ea36.js";const ue="_button_f7n3r_39",ce="_disabled_f7n3r_60",pe="_active_f7n3r_60",me="_icon_f7n3r_28",be={"segmented-control":"_segmented-control_f7n3r_16","full-width":"_full-width_f7n3r_24","icon-only":"_icon-only_f7n3r_28","tooltip-wrapper":"_tooltip-wrapper_f7n3r_31",button:ue,disabled:ce,active:pe,icon:me},l=ie.bind(be),f=({options:n,onChange:g,className:ae,fullWidth:se=!1,ariaLabel:le})=>{const[a,w]=S.useState(n);S.useEffect(()=>{w(n)},[n]);const oe=e=>{if(!e.disabled&&!e.selected){const s=a.map(x=>({...x,selected:x.value===e.value}));w(s),g==null||g(e.value)}},h=e=>!e.label&&!!e.icon,re=a.length>0&&a.every(h),y=e=>{const s=h(e);return t.jsxs("button",{type:"button",className:l("button",e.className,{active:e.selected,disabled:e.disabled,"icon-only":s}),onClick:()=>oe(e),disabled:e.disabled,"aria-pressed":e.selected,"aria-label":s?e.tooltip:void 0,children:[e.icon&&t.jsx("span",{className:l("icon"),children:e.icon}),e.label]},e.value)};return t.jsx("div",{className:l("segmented-control",ae,{"full-width":se,"icon-only":re}),role:"group","aria-label":le,children:a.map(e=>e.tooltip?t.jsx(de,{content:e.tooltip,placement:"top",dynamicWidth:!0,minWidth:0,wrapperTabIndex:-1,wrapperClassName:l("tooltip-wrapper"),children:y(e)},e.value):y(e))})};f.__docgenInfo={description:"",methods:[],displayName:"SegmentedControl",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"union",raw:"SegmentedControlTextOption | SegmentedControlIconOption",elements:[{name:"intersection",raw:`SegmentedControlOptionBase & {
  label: string;
  /** Text shown in a tooltip on hover. */
  tooltip?: string;
}`,elements:[{name:"signature",type:"object",raw:`{
  value: SegmentedControlValue;
  icon?: ReactNode;
  disabled?: boolean;
  selected?: boolean;
  className?: string;
}`,signature:{properties:[{key:"value",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"icon",value:{name:"ReactNode",required:!1}},{key:"disabled",value:{name:"boolean",required:!1}},{key:"selected",value:{name:"boolean",required:!1}},{key:"className",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:`{
  label: string;
  /** Text shown in a tooltip on hover. */
  tooltip?: string;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"tooltip",value:{name:"string",required:!1},description:"Text shown in a tooltip on hover."}]}}]},{name:"intersection",raw:`SegmentedControlOptionBase & {
  label?: never;
  icon: ReactNode;
  /** Text shown in a tooltip on hover. It is also the accessible name of the option. */
  tooltip: string;
}`,elements:[{name:"signature",type:"object",raw:`{
  value: SegmentedControlValue;
  icon?: ReactNode;
  disabled?: boolean;
  selected?: boolean;
  className?: string;
}`,signature:{properties:[{key:"value",value:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}],required:!0}},{key:"icon",value:{name:"ReactNode",required:!1}},{key:"disabled",value:{name:"boolean",required:!1}},{key:"selected",value:{name:"boolean",required:!1}},{key:"className",value:{name:"string",required:!1}}]}},{name:"signature",type:"object",raw:`{
  label?: never;
  icon: ReactNode;
  /** Text shown in a tooltip on hover. It is also the accessible name of the option. */
  tooltip: string;
}`,signature:{properties:[{key:"label",value:{name:"never",required:!1}},{key:"icon",value:{name:"ReactNode",required:!0}},{key:"tooltip",value:{name:"string",required:!0},description:"Text shown in a tooltip on hover. It is also the accessible name of the option."}]}}]}]}],raw:"SegmentedControlOption[]"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: SegmentedControlValue) => void",signature:{arguments:[{type:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},name:"value"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},ariaLabel:{required:!1,tsType:{name:"string"},description:""}}};const qe={title:"Components/SegmentedControl",component:f,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{onChange:{description:"Callback fired when a non-selected, non-disabled option is clicked"},fullWidth:{control:"boolean",description:"Make control take full available width",table:{type:{summary:"boolean"},defaultValue:{summary:"false"}}}}},o={args:{options:[{value:"new",label:"Save as new",selected:!0},{value:"update",label:"Update existing filter"}]}},r={args:{options:[{value:"list",label:"List",selected:!0},{value:"grid",label:"Grid"},{value:"table",label:"Table"}]}},i={args:{options:[{value:"new",label:"Save as new",selected:!0},{value:"update",label:"Update existing filter"}],fullWidth:!0}},d={args:{options:[{value:"new",label:"Save as new",selected:!0},{value:"update",label:"Update existing filter",disabled:!0}]}},u={args:{options:[{value:"new",label:"Save as new",selected:!0,disabled:!0},{value:"update",label:"Update existing filter",disabled:!0}]}},c={args:{options:[{value:"new",label:"Save as new",icon:t.jsx(T,{}),selected:!0},{value:"update",label:"Update existing filter",icon:t.jsx(T,{})}]}},p={args:{options:[{value:"new",label:"Save as new",selected:!0,className:"equal-width-button"},{value:"update",label:"Update existing filter",className:"equal-width-button"}],fullWidth:!0},render:n=>t.jsxs(t.Fragment,{children:[t.jsx("style",{children:`
        .equal-width-button {
          flex: 1;
          min-width: 0;
        }
      `}),t.jsx("div",{style:{width:"368px"},children:t.jsx(f,{...n})})]}),parameters:{docs:{description:{story:"With fullWidth prop and custom className on options, both buttons have equal width despite different text lengths."}}}},m={args:{ariaLabel:"View mode",options:[{value:"tree",icon:t.jsx(ee,{}),tooltip:"Tree view",selected:!0},{value:"flat",icon:t.jsx(te,{}),tooltip:"Flat view"},{value:"subfolders",icon:t.jsx(ne,{}),tooltip:"All test cases within subfolders"}]},parameters:{docs:{description:{story:"Icon-only options: omit `label` and pass `icon` and `tooltip`. The tooltip text is shown on hover and is used as the accessible name (`aria-label`) of the option."}}}},b={args:{ariaLabel:"View mode",options:[{value:"tree",icon:t.jsx(ee,{}),tooltip:"Tree view",selected:!0},{value:"flat",icon:t.jsx(te,{}),tooltip:"Flat view"},{value:"subfolders",icon:t.jsx(ne,{}),tooltip:"All test cases within subfolders",disabled:!0}]}},v={args:{options:[{value:"new",label:"Save as new",tooltip:"Create a new filter",selected:!0},{value:"update",label:"Update existing filter",tooltip:"Overwrite the current filter"}]}};var q,_,W;o.parameters={...o.parameters,docs:{...(q=o.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      selected: true
    }, {
      value: 'update',
      label: 'Update existing filter'
    }]
  }
}`,...(W=(_=o.parameters)==null?void 0:_.docs)==null?void 0:W.source}}};var N,I,j;r.parameters={...r.parameters,docs:{...(N=r.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'list',
      label: 'List',
      selected: true
    }, {
      value: 'grid',
      label: 'Grid'
    }, {
      value: 'table',
      label: 'Table'
    }]
  }
}`,...(j=(I=r.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var k,O,C;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      selected: true
    }, {
      value: 'update',
      label: 'Update existing filter'
    }],
    fullWidth: true
  }
}`,...(C=(O=i.parameters)==null?void 0:O.docs)==null?void 0:C.source}}};var V,U,F;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      selected: true
    }, {
      value: 'update',
      label: 'Update existing filter',
      disabled: true
    }]
  }
}`,...(F=(U=d.parameters)==null?void 0:U.docs)==null?void 0:F.source}}};var D,R,A;u.parameters={...u.parameters,docs:{...(D=u.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      selected: true,
      disabled: true
    }, {
      value: 'update',
      label: 'Update existing filter',
      disabled: true
    }]
  }
}`,...(A=(R=u.parameters)==null?void 0:R.docs)==null?void 0:A.source}}};var L,E,B;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      icon: <PlusIcon />,
      selected: true
    }, {
      value: 'update',
      label: 'Update existing filter',
      icon: <PlusIcon />
    }]
  }
}`,...(B=(E=c.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};var P,G,M;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      selected: true,
      className: 'equal-width-button'
    }, {
      value: 'update',
      label: 'Update existing filter',
      className: 'equal-width-button'
    }],
    fullWidth: true
  },
  render: args => <>
      <style>{\`
        .equal-width-button {
          flex: 1;
          min-width: 0;
        }
      \`}</style>
      <div style={{
      width: '368px'
    }}>
        <SegmentedControl {...args} />
      </div>
    </>,
  parameters: {
    docs: {
      description: {
        story: 'With fullWidth prop and custom className on options, both buttons have equal width despite different text lengths.'
      }
    }
  }
}`,...(M=(G=p.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};var z,H,J;m.parameters={...m.parameters,docs:{...(z=m.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    ariaLabel: 'View mode',
    options: [{
      value: 'tree',
      icon: <TreeViewIcon />,
      tooltip: 'Tree view',
      selected: true
    }, {
      value: 'flat',
      icon: <FlatViewIcon />,
      tooltip: 'Flat view'
    }, {
      value: 'subfolders',
      icon: <SubfoldersIcon />,
      tooltip: 'All test cases within subfolders'
    }]
  },
  parameters: {
    docs: {
      description: {
        story: 'Icon-only options: omit \`label\` and pass \`icon\` and \`tooltip\`. The tooltip text is shown on hover and is used as the accessible name (\`aria-label\`) of the option.'
      }
    }
  }
}`,...(J=(H=m.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,Q,X;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    ariaLabel: 'View mode',
    options: [{
      value: 'tree',
      icon: <TreeViewIcon />,
      tooltip: 'Tree view',
      selected: true
    }, {
      value: 'flat',
      icon: <FlatViewIcon />,
      tooltip: 'Flat view'
    }, {
      value: 'subfolders',
      icon: <SubfoldersIcon />,
      tooltip: 'All test cases within subfolders',
      disabled: true
    }]
  }
}`,...(X=(Q=b.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,$;v.parameters={...v.parameters,docs:{...(Y=v.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'new',
      label: 'Save as new',
      tooltip: 'Create a new filter',
      selected: true
    }, {
      value: 'update',
      label: 'Update existing filter',
      tooltip: 'Overwrite the current filter'
    }]
  }
}`,...($=(Z=v.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};const _e=["Default","ThreeOptions","FullWidth","WithDisabledOption","AllDisabled","WithIcons","EqualWidth","IconOnlyWithTooltips","IconOnlyWithDisabledOption","TextWithTooltips"];export{u as AllDisabled,o as Default,p as EqualWidth,i as FullWidth,b as IconOnlyWithDisabledOption,m as IconOnlyWithTooltips,v as TextWithTooltips,r as ThreeOptions,d as WithDisabledOption,c as WithIcons,_e as __namedExportsOrder,qe as default};
