import{j as e}from"./jsx-runtime-2f188e98.js";import{r}from"./index-3553ef47.js";import{a as n}from"./dropdown-0a54a07d.js";import{B as Q}from"./button-34bf729b.js";import"./index-d0bd1ed5.js";import"./bind-d8141dee.js";import"./floating-ui.react-ffb05b96.js";import"./downshift.esm-ce98d9a3.js";import"./index-4c891f75.js";import"./tslib.es6-e2fc4f1b.js";import"./index-5cf2ac00.js";import"./keyCodes-e5060420.js";import"./baseIconButton-ebf1d26e.js";import"./clear-c7bc24e5.js";import"./dropdown-1f4530a4.js";import"./search-887c61cd.js";import"./fieldLabel-917daddd.js";import"./fieldText-857b2565.js";import"./capslockIcon-7ea946a7.js";import"./spinLoader-d5daab2a.js";import"./maxValueDisplay-a537ac0f.js";import"./tooltip-ff39f24e.js";import"./floatingUi-c696ea36.js";import"./adaptiveTagList-cdd6a942.js";import"./close-b4801ed1.js";import"./isEmpty-6ac0b123.js";import"./useEllipsisTitle-1cddebe3.js";import"./checkbox-322ca70a.js";const J=[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"group-a",label:"Group A",children:[{value:"group-a-option-1",label:"Group A Option 1"},{value:"group-a-option-2",label:"Group A Option 2"},{value:"group-a-option-3",label:"Group A Option 3"}]},{value:"group-b",label:"Group B",children:[{value:"group-b-option-1",label:"Group B Option 1"},{value:"group-b-option-2",label:"Group B Option 2"},{value:"group-b-option-3",label:"Group B Option 3"}]},{value:"option-3",label:"Option 3"},{value:"option-4",label:"Option 4"}],De={title:"Controls/Dropdown",component:n,parameters:{layout:"centered"},tags:["autodocs"],args:{options:[{value:1,label:"One"},{value:2,label:"Two"},{value:4,label:"4"},{value:5,label:"5"},{value:6,label:"6"},{value:7,label:"7"},{value:8,label:"8"},{value:9,label:"9"}],onChange:()=>{}}},K=({selected:a,total:l,onApply:t})=>e.jsxs("div",{className:"apply-container",children:[e.jsx("p",{className:"info-text",children:`${a} of ${l} selected`}),e.jsx(Q,{onClick:t,variant:"text",children:"Apply"})]}),u={render:a=>{var o,s;const[l,t]=r.useState(a.value??((s=(o=a.options)==null?void 0:o[0])==null?void 0:s.value)??"");return e.jsx(n,{...a,value:l,onChange:S=>{Array.isArray(S)||t(S)}})},args:{placeholder:"Select value"}},i={render:a=>{var o;const[l,t]=r.useState([]);return e.jsx("div",{children:e.jsx(n,{...a,onChange:s=>{t(s)},value:l,footer:e.jsx(K,{selected:Array.isArray(l)?l.length:0,total:((o=a.options)==null?void 0:o.length)??0,onApply:()=>{}})})})},args:{options:[{value:1,label:"One"},{value:2,label:"Two"},{value:"",label:"Nullable"},{value:4,label:"4"},{value:5,label:"5"},{value:6,label:"6"},{value:7,label:"7"},{value:8,label:"8"},{value:9,label:"9"}],className:"dropdown-default",value:1,multiSelect:!0,placeholder:"Select value",isOptionAllVisible:!0,optionAll:{value:"all",label:"All"},clearable:!0,onClear:()=>{}}},d={render:a=>{var o;const[l,t]=r.useState([]);return e.jsx("div",{children:e.jsx(n,{...a,onChange:s=>{t(s)},value:l,footer:e.jsx(K,{selected:Array.isArray(l)?l.length:0,total:((o=a.options)==null?void 0:o.length)??0,onApply:()=>{}})})})},args:{options:[{value:1,label:"Product Bug"},{value:2,label:"Automation Bug"},{value:3,label:"System Issue"},{value:4,label:"To Investigate"},{value:5,label:"No Defect"},{value:6,label:"Performance"},{value:7,label:"Security"},{value:8,label:"UI/UX Issue"},{value:9,label:"Documentation"}],className:"dropdown-default",multiSelect:!0,isMultiSelectWithTags:!0,placeholder:"Select defect types",isOptionAllVisible:!0,optionAll:{value:"all",label:"All"},clearable:!0,onClear:()=>{}}},p={render:a=>{const[l,t]=r.useState(["all"]);return e.jsx("div",{className:"dropdown-default",children:e.jsx(n,{...a,value:l,onChange:t})})},args:{options:[{value:"checkout-service",label:"Checkout Service"},{value:"payments-api",label:"Payments API"},{value:"mobile-banking",label:"Mobile Banking"},{value:"customer-portal",label:"Customer Portal"},{value:"inventory-sync",label:"Inventory Sync"},{value:"analytics-dashboard",label:"Analytics Dashboard"},{value:"fraud-detection",label:"Fraud Detection"},{value:"search-indexer",label:"Search Indexer"},{value:"notification-hub",label:"Notification Hub"},{value:"legacy-erp-bridge",label:"Legacy ERP Bridge"},{value:"data-warehouse",label:"Data Warehouse"},{value:"partner-gateway",label:"Partner Gateway"},{value:"hr-onboarding",label:"HR Onboarding"},{value:"loyalty-rewards",label:"Loyalty Rewards"},{value:"support-chatbot",label:"Support Chatbot"}],pinnedOptions:[{value:"all",label:"All"}],multiSelect:!0,isMenuSearchVisible:!0,placeholder:"Select projects"}},c={args:{value:2,variant:"ghost"}},v={args:{value:3,disabled:!0}},b={render:a=>{const[l,t]=r.useState([]);return e.jsx("div",{className:"dropdown-default",children:e.jsx(n,{...a,onChange:o=>{t(o)},value:l})})},args:{options:J,multiSelect:!0,placeholder:"Select value",isOptionAllVisible:!1,includeGroupValue:!1,variant:"default",isListWidthLimited:!1,optionAll:{label:"all",value:"all"},clearable:!0,onClear:()=>{}}},h={render:a=>{const[l,t]=r.useState([]);return e.jsx("div",{className:"dropdown-default",children:e.jsx(n,{...a,onChange:o=>{t(o)},value:l})})},args:{options:J,multiSelect:!0,isMultiSelectWithTags:!0,placeholder:"Select options",isOptionAllVisible:!1,includeGroupValue:!1,variant:"default",isListWidthLimited:!1,optionAll:{label:"all",value:"all"},clearable:!0,onClear:()=>{}}},m={render:a=>{const[l,t]=r.useState("");return e.jsxs("div",{className:"dropdown-default",style:{width:"300px"},children:[e.jsx("p",{style:{marginBottom:"16px"},children:"This example demonstrates dropdown menu rendering in a portal to prevent clipping and overflow issues when the dropdown is inside a container with overflow hidden (e.g., Modal, SidePanel)."}),e.jsxs("p",{style:{marginBottom:"16px",fontSize:"14px",color:"#666"},children:[e.jsx("strong",{children:"When to use:"})," Use ",e.jsx("code",{children:"menuPortalRoot"})," when the dropdown is inside a container with ",e.jsx("code",{children:"overflow: hidden"})," (e.g., Modal, SidePanel) to prevent menu clipping. The scroll position is automatically preserved when opening the dropdown in a portal."]}),e.jsx(n,{...a,onChange:o=>{t(o)},value:l,menuPortalRoot:document.body})]})},args:{options:[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"option-3",label:"Option 3"},{value:"option-4",label:"Option 4"},{value:"option-5",label:"Option 5"},{value:"option-6",label:"Option 6"}],placeholder:"Select value"},parameters:{docs:{source:{code:`const [selectedValue, setSelectedValue] = useState('');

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
);`,language:"tsx"}}}},g={render:a=>{const[l,t]=r.useState(a.value||[]),o=Array.isArray(l)?l.length===0:!l;return e.jsx("div",{style:{width:"300px"},children:e.jsx(n,{...a,value:l,onChange:t,error:o?a.error:void 0,touched:!0})})},args:{label:"Criteria for widget",isRequired:!0,multiSelect:!0,isOptionAllVisible:!0,error:"Field is required",placeholder:"Select criteria",options:[{value:"option-1",label:"Option 1"},{value:"option-2",label:"Option 2"},{value:"option-3",label:"Option 3"}]}};var V,w,y;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(y=(w=u.parameters)==null?void 0:w.docs)==null?void 0:y.source}}};var f,x,O;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(O=(x=i.parameters)==null?void 0:x.docs)==null?void 0:O.source}}};var A,D,C;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(C=(D=d.parameters)==null?void 0:D.docs)==null?void 0:C.source}}};var P,j,k;p.parameters={...p.parameters,docs:{...(P=p.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>(['all']);
    return <div className="dropdown-default">
        <Dropdown {...args} value={selectedValues} onChange={setSelectedValues} />
      </div>;
  },
  args: {
    options: [{
      value: 'checkout-service',
      label: 'Checkout Service'
    }, {
      value: 'payments-api',
      label: 'Payments API'
    }, {
      value: 'mobile-banking',
      label: 'Mobile Banking'
    }, {
      value: 'customer-portal',
      label: 'Customer Portal'
    }, {
      value: 'inventory-sync',
      label: 'Inventory Sync'
    }, {
      value: 'analytics-dashboard',
      label: 'Analytics Dashboard'
    }, {
      value: 'fraud-detection',
      label: 'Fraud Detection'
    }, {
      value: 'search-indexer',
      label: 'Search Indexer'
    }, {
      value: 'notification-hub',
      label: 'Notification Hub'
    }, {
      value: 'legacy-erp-bridge',
      label: 'Legacy ERP Bridge'
    }, {
      value: 'data-warehouse',
      label: 'Data Warehouse'
    }, {
      value: 'partner-gateway',
      label: 'Partner Gateway'
    }, {
      value: 'hr-onboarding',
      label: 'HR Onboarding'
    }, {
      value: 'loyalty-rewards',
      label: 'Loyalty Rewards'
    }, {
      value: 'support-chatbot',
      label: 'Support Chatbot'
    }],
    pinnedOptions: [{
      value: 'all',
      label: 'All'
    }],
    multiSelect: true,
    isMenuSearchVisible: true,
    placeholder: 'Select projects'
  }
}`,...(k=(j=p.parameters)==null?void 0:j.docs)==null?void 0:k.source}}};var M,N,W;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    value: 2,
    variant: 'ghost'
  }
}`,...(W=(N=c.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var B,R,T;v.parameters={...v.parameters,docs:{...(B=v.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    value: 3,
    disabled: true
  }
}`,...(T=(R=v.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};var G,I,L;b.parameters={...b.parameters,docs:{...(G=b.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(L=(I=b.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};var E,F,q;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(q=(F=h.parameters)==null?void 0:F.docs)==null?void 0:q.source}}};var U,H,z;m.parameters={...m.parameters,docs:{...(U=m.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(z=(H=m.parameters)==null?void 0:H.docs)==null?void 0:z.source}}};var X,_,$;g.parameters={...g.parameters,docs:{...(X=g.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...($=(_=g.parameters)==null?void 0:_.docs)==null?void 0:$.source}}};const Ce=["Default","MultiSelect","MultiSelectWithTags","MultiSelectWithPinnedOptionsAndSearch","Ghost","Disabled","NestedMultiSelect","NestedMultiSelectWithTags","WithMenuPortal","RequiredWithError"];export{u as Default,v as Disabled,c as Ghost,i as MultiSelect,p as MultiSelectWithPinnedOptionsAndSearch,d as MultiSelectWithTags,b as NestedMultiSelect,h as NestedMultiSelectWithTags,g as RequiredWithError,m as WithMenuPortal,Ce as __namedExportsOrder,De as default};
