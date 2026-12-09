import{j as e}from"./jsx-runtime-2f188e98.js";import{r}from"./index-3553ef47.js";import{a as n}from"./dropdown-961f4cbc.js";import{B as $}from"./button-34bf729b.js";import"./index-d0bd1ed5.js";import"./bind-d8141dee.js";import"./floating-ui.react-ffb05b96.js";import"./downshift.esm-ce98d9a3.js";import"./index-4c891f75.js";import"./tslib.es6-e2fc4f1b.js";import"./index-5cf2ac00.js";import"./keyCodes-e5060420.js";import"./baseIconButton-ebf1d26e.js";import"./clear-c7bc24e5.js";import"./dropdown-1f4530a4.js";import"./fieldLabel-917daddd.js";import"./adaptiveTagList-cdd6a942.js";import"./close-b4801ed1.js";import"./isEmpty-6ac0b123.js";import"./useEllipsisTitle-1cddebe3.js";import"./checkbox-322ca70a.js";import"./tooltip-54bb6c0d.js";import"./floatingUi-c696ea36.js";const X=[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"group-a",label:"Group A",children:[{value:"group-a-option-1",label:"Group A Option 1"},{value:"group-a-option-2",label:"Group A Option 2"},{value:"group-a-option-3",label:"Group A Option 3"}]},{value:"group-b",label:"Group B",children:[{value:"group-b-option-1",label:"Group B Option 1"},{value:"group-b-option-2",label:"Group B Option 2"},{value:"group-b-option-3",label:"Group B Option 3"}]},{value:"option-3",label:"Option 3"},{value:"option-4",label:"Option 4"}],ge={title:"Controls/Dropdown",component:n,parameters:{layout:"centered"},tags:["autodocs"],args:{options:[{value:1,label:"One"},{value:2,label:"Two"},{value:4,label:"4"},{value:5,label:"5"},{value:6,label:"6"},{value:7,label:"7"},{value:8,label:"8"},{value:9,label:"9"}],onChange:()=>{}}},_=({selected:a,total:l,onApply:o})=>e.jsxs("div",{className:"apply-container",children:[e.jsx("p",{className:"info-text",children:`${a} of ${l} selected`}),e.jsx($,{onClick:o,variant:"text",children:"Apply"})]}),i={render:a=>{var t,s;const[l,o]=r.useState(a.value??((s=(t=a.options)==null?void 0:t[0])==null?void 0:s.value)??"");return e.jsx(n,{...a,value:l,onChange:g=>{Array.isArray(g)||o(g)}})},args:{placeholder:"Select value"}},u={render:a=>{var t;const[l,o]=r.useState([]);return e.jsx("div",{children:e.jsx(n,{...a,onChange:s=>{o(s)},value:l,footer:e.jsx(_,{selected:Array.isArray(l)?l.length:0,total:((t=a.options)==null?void 0:t.length)??0,onApply:()=>{}})})})},args:{options:[{value:1,label:"One"},{value:2,label:"Two"},{value:"",label:"Nullable"},{value:4,label:"4"},{value:5,label:"5"},{value:6,label:"6"},{value:7,label:"7"},{value:8,label:"8"},{value:9,label:"9"}],className:"dropdown-default",value:1,multiSelect:!0,placeholder:"Select value",isOptionAllVisible:!0,optionAll:{value:"all",label:"All"},clearable:!0,onClear:()=>{}}},d={render:a=>{var t;const[l,o]=r.useState([]);return e.jsx("div",{children:e.jsx(n,{...a,onChange:s=>{o(s)},value:l,footer:e.jsx(_,{selected:Array.isArray(l)?l.length:0,total:((t=a.options)==null?void 0:t.length)??0,onApply:()=>{}})})})},args:{options:[{value:1,label:"Product Bug"},{value:2,label:"Automation Bug"},{value:3,label:"System Issue"},{value:4,label:"To Investigate"},{value:5,label:"No Defect"},{value:6,label:"Performance"},{value:7,label:"Security"},{value:8,label:"UI/UX Issue"},{value:9,label:"Documentation"}],className:"dropdown-default",multiSelect:!0,isMultiSelectWithTags:!0,placeholder:"Select defect types",isOptionAllVisible:!0,optionAll:{value:"all",label:"All"},clearable:!0,onClear:()=>{}}},p={args:{value:2,variant:"ghost"}},c={args:{value:3,disabled:!0}},v={render:a=>{const[l,o]=r.useState([]);return e.jsx("div",{className:"dropdown-default",children:e.jsx(n,{...a,onChange:t=>{o(t)},value:l})})},args:{options:X,multiSelect:!0,placeholder:"Select value",isOptionAllVisible:!1,includeGroupValue:!1,variant:"default",isListWidthLimited:!1,optionAll:{label:"all",value:"all"},clearable:!0,onClear:()=>{}}},b={render:a=>{const[l,o]=r.useState([]);return e.jsx("div",{className:"dropdown-default",children:e.jsx(n,{...a,onChange:t=>{o(t)},value:l})})},args:{options:X,multiSelect:!0,isMultiSelectWithTags:!0,placeholder:"Select options",isOptionAllVisible:!1,includeGroupValue:!1,variant:"default",isListWidthLimited:!1,optionAll:{label:"all",value:"all"},clearable:!0,onClear:()=>{}}},m={render:a=>{const[l,o]=r.useState("");return e.jsxs("div",{className:"dropdown-default",style:{width:"300px"},children:[e.jsx("p",{style:{marginBottom:"16px"},children:"This example demonstrates dropdown menu rendering in a portal to prevent clipping and overflow issues when the dropdown is inside a container with overflow hidden (e.g., Modal, SidePanel)."}),e.jsxs("p",{style:{marginBottom:"16px",fontSize:"14px",color:"#666"},children:[e.jsx("strong",{children:"When to use:"})," Use ",e.jsx("code",{children:"menuPortalRoot"})," when the dropdown is inside a container with ",e.jsx("code",{children:"overflow: hidden"})," (e.g., Modal, SidePanel) to prevent menu clipping. The scroll position is automatically preserved when opening the dropdown in a portal."]}),e.jsx(n,{...a,onChange:t=>{o(t)},value:l,menuPortalRoot:document.body})]})},args:{options:[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"option-3",label:"Option 3"},{value:"option-4",label:"Option 4"},{value:"option-5",label:"Option 5"},{value:"option-6",label:"Option 6"}],placeholder:"Select value"},parameters:{docs:{source:{code:`const [selectedValue, setSelectedValue] = useState('');

return (
  <div style={{ width: '300px' }}>
    <Dropdown
      options={[
        { value: 'option-1', label: 'Option 1' },
        { value: 'option-2', label: 'Option 2' },
        { value: 'option-3', label: 'Option 3' },
        { value: 'option-4', label: 'Option 4' },
        { value: 'option-5', label: 'Option 5' },
        { value: 'option-6', label: 'Option 6' },
      ]}
      placeholder="Select value"
      value={selectedValue}
      onChange={(nextValue) => setSelectedValue(nextValue)}
      menuPortalRoot={document.body}
    />
  </div>
);`,language:"tsx"}}}},h={render:a=>{const[l,o]=r.useState(a.value||[]),t=Array.isArray(l)?l.length===0:!l;return e.jsx("div",{style:{width:"300px"},children:e.jsx(n,{...a,value:l,onChange:o,error:t?a.error:void 0,touched:!0})})},args:{label:"Criteria for widget",isRequired:!0,multiSelect:!0,isOptionAllVisible:!0,error:"Field is required",placeholder:"Select criteria",options:[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"option-3",label:"Option 3"}]}};var S,V,w;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValue, setSelectedValue] = useState<DropdownValue>(args.value as DropdownValue ?? args.options?.[0]?.value as DropdownValue ?? '');
    return <Dropdown {...args} value={selectedValue} onChange={nextValue => {
      if (!Array.isArray(nextValue)) {
        setSelectedValue(nextValue);
      }
    }} />;
  },
  args: {
    placeholder: 'Select value'
  }
}`,...(w=(V=i.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};var f,x,O;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);
    return <div>
        <Dropdown {...args} onChange={value => {
        setSelectedValues(value);
      }} value={selectedValues} footer={<FooterApply selected={Array.isArray(selectedValues) ? selectedValues.length : 0} total={args.options?.length ?? 0} onApply={() => {}} />} />
      </div>;
  },
  args: {
    options: [{
      value: 1,
      label: 'One'
    }, {
      value: 2,
      label: 'Two'
    }, {
      value: '',
      label: 'Nullable'
    }, {
      value: 4,
      label: '4'
    }, {
      value: 5,
      label: '5'
    }, {
      value: 6,
      label: '6'
    }, {
      value: 7,
      label: '7'
    }, {
      value: 8,
      label: '8'
    }, {
      value: 9,
      label: '9'
    }],
    className: 'dropdown-default',
    value: 1,
    multiSelect: true,
    placeholder: 'Select value',
    isOptionAllVisible: true,
    optionAll: {
      value: 'all',
      label: 'All'
    },
    clearable: true,
    onClear: () => {}
  }
}`,...(O=(x=u.parameters)==null?void 0:x.docs)==null?void 0:O.source}}};var A,y,D;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);
    return <div>
        <Dropdown {...args} onChange={value => {
        setSelectedValues(value);
      }} value={selectedValues} footer={<FooterApply selected={Array.isArray(selectedValues) ? selectedValues.length : 0} total={args.options?.length ?? 0} onApply={() => {}} />} />
      </div>;
  },
  args: {
    options: [{
      value: 1,
      label: 'Product Bug'
    }, {
      value: 2,
      label: 'Automation Bug'
    }, {
      value: 3,
      label: 'System Issue'
    }, {
      value: 4,
      label: 'To Investigate'
    }, {
      value: 5,
      label: 'No Defect'
    }, {
      value: 6,
      label: 'Performance'
    }, {
      value: 7,
      label: 'Security'
    }, {
      value: 8,
      label: 'UI/UX Issue'
    }, {
      value: 9,
      label: 'Documentation'
    }],
    className: 'dropdown-default',
    multiSelect: true,
    isMultiSelectWithTags: true,
    placeholder: 'Select defect types',
    isOptionAllVisible: true,
    optionAll: {
      value: 'all',
      label: 'All'
    },
    clearable: true,
    onClear: () => {}
  }
}`,...(D=(y=d.parameters)==null?void 0:y.docs)==null?void 0:D.source}}};var C,j,P;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    value: 2,
    variant: 'ghost'
  }
}`,...(P=(j=p.parameters)==null?void 0:j.docs)==null?void 0:P.source}}};var N,M,W;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    value: 3,
    disabled: true
  }
}`,...(W=(M=c.parameters)==null?void 0:M.docs)==null?void 0:W.source}}};var T,k,B;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);
    return <div className="dropdown-default">
        <Dropdown {...args} onChange={nextValue => {
        setSelectedValues(nextValue);
      }} value={selectedValues} />
      </div>;
  },
  args: {
    options: nestedOptions,
    multiSelect: true,
    placeholder: 'Select value',
    isOptionAllVisible: false,
    includeGroupValue: false,
    variant: 'default',
    isListWidthLimited: false,
    optionAll: {
      label: 'all',
      value: 'all'
    },
    clearable: true,
    onClear: () => {}
  }
}`,...(B=(k=v.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var G,R,E;b.parameters={...b.parameters,docs:{...(G=b.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);
    return <div className="dropdown-default">
        <Dropdown {...args} onChange={nextValue => {
        setSelectedValues(nextValue);
      }} value={selectedValues} />
      </div>;
  },
  args: {
    options: nestedOptions,
    multiSelect: true,
    isMultiSelectWithTags: true,
    placeholder: 'Select options',
    isOptionAllVisible: false,
    includeGroupValue: false,
    variant: 'default',
    isListWidthLimited: false,
    optionAll: {
      label: 'all',
      value: 'all'
    },
    clearable: true,
    onClear: () => {}
  }
}`,...(E=(R=b.parameters)==null?void 0:R.docs)==null?void 0:E.source}}};var I,L,q;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValue, setSelectedValue] = useState<DropdownValue | DropdownValue[]>('');
    return <div className="dropdown-default" style={{
      width: '300px'
    }}>
        <p style={{
        marginBottom: '16px'
      }}>
          This example demonstrates dropdown menu rendering in a portal to prevent clipping and
          overflow issues when the dropdown is inside a container with overflow hidden (e.g., Modal,
          SidePanel).
        </p>
        <p style={{
        marginBottom: '16px',
        fontSize: '14px',
        color: '#666'
      }}>
          <strong>When to use:</strong> Use <code>menuPortalRoot</code> when the dropdown is inside
          a container with <code>overflow: hidden</code> (e.g., Modal, SidePanel) to prevent menu
          clipping. The scroll position is automatically preserved when opening the dropdown in a
          portal.
        </p>
        <Dropdown {...args} onChange={nextValue => {
        setSelectedValue(nextValue);
      }} value={selectedValue} menuPortalRoot={document.body} />
      </div>;
  },
  args: {
    options: [{
      value: 'option-1',
      label: 'Option 1'
    }, {
      value: 'option-2',
      label: 'Option 2'
    }, {
      value: 'option-3',
      label: 'Option 3'
    }, {
      value: 'option-4',
      label: 'Option 4'
    }, {
      value: 'option-5',
      label: 'Option 5'
    }, {
      value: 'option-6',
      label: 'Option 6'
    }],
    placeholder: 'Select value'
  },
  parameters: {
    docs: {
      source: {
        code: \`const [selectedValue, setSelectedValue] = useState('');

return (
  <div style={{ width: '300px' }}>
    <Dropdown
      options={[
        { value: 'option-1', label: 'Option 1' },
        { value: 'option-2', label: 'Option 2' },
        { value: 'option-3', label: 'Option 3' },
        { value: 'option-4', label: 'Option 4' },
        { value: 'option-5', label: 'Option 5' },
        { value: 'option-6', label: 'Option 6' },
      ]}
      placeholder="Select value"
      value={selectedValue}
      onChange={(nextValue) => setSelectedValue(nextValue)}
      menuPortalRoot={document.body}
    />
  </div>
);\`,
        language: 'tsx'
      }
    }
  }
}`,...(q=(L=m.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};var U,F,z;h.parameters={...h.parameters,docs:{...(U=h.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValue, setSelectedValue] = useState<DropdownValue | DropdownValue[]>(args.value || []);
    const hasError = Array.isArray(selectedValue) ? selectedValue.length === 0 : !selectedValue;
    return <div style={{
      width: '300px'
    }}>
        <Dropdown {...args} value={selectedValue} onChange={setSelectedValue} error={hasError ? args.error : undefined} touched />
      </div>;
  },
  args: {
    label: 'Criteria for widget',
    isRequired: true,
    multiSelect: true,
    isOptionAllVisible: true,
    error: 'Field is required',
    placeholder: 'Select criteria',
    options: [{
      value: 'option-1',
      label: 'Option 1'
    }, {
      value: 'option-2',
      label: 'Option 2'
    }, {
      value: 'option-3',
      label: 'Option 3'
    }]
  }
}`,...(z=(F=h.parameters)==null?void 0:F.docs)==null?void 0:z.source}}};const Se=["Default","MultiSelect","MultiSelectWithTags","Ghost","Disabled","NestedMultiSelect","NestedMultiSelectWithTags","WithMenuPortal","RequiredWithError"];export{i as Default,c as Disabled,p as Ghost,u as MultiSelect,d as MultiSelectWithTags,v as NestedMultiSelect,b as NestedMultiSelectWithTags,h as RequiredWithError,m as WithMenuPortal,Se as __namedExportsOrder,ge as default};
