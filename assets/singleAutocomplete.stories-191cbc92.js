import{j as n}from"./jsx-runtime-2f188e98.js";import{r as d}from"./index-3553ef47.js";import{r as at}from"./index-d0bd1ed5.js";import{c as it}from"./bind-d8141dee.js";import{D as f}from"./downshift.esm-ce98d9a3.js";import{s as Oe,u as lt,f as pt,b as dt}from"./floating-ui.react-ffb05b96.js";import{F as ut}from"./fieldText-ef4d114e.js";import{S as ct}from"./dropdown-1f4530a4.js";import{A as mt}from"./autocompleteMenu-13ab0bbf.js";import{A as ht,E as gt,T as ft}from"./constants-1e05cdf5.js";import{i as Tt}from"./isEmpty-6ac0b123.js";import"./index-4c891f75.js";import"./tslib.es6-e2fc4f1b.js";import"./clear-c7bc24e5.js";import"./capslockIcon-7ea946a7.js";import"./baseIconButton-ebf1d26e.js";import"./spinLoader-d5daab2a.js";import"./maxValueDisplay-a537ac0f.js";import"./fieldLabel-917daddd.js";import"./tooltip-54bb6c0d.js";import"./floatingUi-c696ea36.js";import"./index-5cf2ac00.js";import"./bubblesLoader-539cf135.js";import"./button-34bf729b.js";import"./plus-150a0ce8.js";const St=({skip:e})=>{d.useLayoutEffect(()=>{if(e)return;let o=window.scrollY,t=!0;const s=300,i=()=>{if(!t)return;window.scrollY!==o&&window.scrollTo(0,o)},l=a=>{t&&(a.preventDefault(),a.stopImmediatePropagation(),i())};o=window.scrollY,window.addEventListener("scroll",l,{passive:!1,capture:!0}),requestAnimationFrame(()=>{o=window.scrollY,i()});const p=setTimeout(()=>{t=!1},s);return()=>{clearTimeout(p),window.removeEventListener("scroll",l,{capture:!0})}},[e])},wt=({skip:e,reference:o})=>{d.useEffect(()=>{if(e)return;const t=()=>{const s=o.current;s instanceof HTMLElement&&s.blur()};return window.addEventListener("resize",t),()=>{window.removeEventListener("resize",t)}},[e,o])},yt=({skip:e,onClose:o,menuRef:t})=>{d.useEffect(()=>{if(e)return;const s=i=>{var l;(l=t.current)!=null&&l.contains(i.target)||o()};return window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("scroll",s,!0)}},[e,o,t])},xt={"input-wrapper":"_input-wrapper_d9vma_1","dropdown-button":"_dropdown-button_d9vma_6","icon-reversed":"_icon-reversed_d9vma_14"},oe=it.bind(xt),vt=0,re=216,Ct=60,bt=pt({fallbackPlacements:["bottom-start","top-start","bottom","top"],boundary:document==null?void 0:document.documentElement,rootBoundary:"viewport"}),Pt=Oe({apply({rects:e,elements:o}){Object.assign(o.floating.style,{width:`${e.reference.width}px`})}}),m=e=>{const{options:o=[],value:t,placeholder:s="",onChange:i=()=>{},onFocus:l=()=>{},onBlur:p=()=>{},disabled:a=!1,inputProps:De={},parseValueToString:C=r=>r===null?"":String(r),minLength:H=1,skipOptionCreation:k=!1,maxLength:Ee=null,optionVariant:Me="",isRequired:Ne=!1,error:_e="",touched:Re=!1,setTouch:S=()=>{},createWithoutConfirmation:V=!1,menuClassName:qe="",icon:U,isDropdownMode:b=!1,isOptionUnique:W,refFunction:Le,stateReducer:je,onStateChange:O,useFixedPositioning:Fe,dropdownMatchInputWidth:X=!1,withMenuFlip:Y=!1,placement:We="bottom-start",newItemButtonText:Be="",menuPortalRoot:w,adaptiveOptionsHeight:z=!1,...Ge}=e,[J,He]=d.useState(!1),[ke,Ve]=d.useState(re),P=d.useRef(null),Ue=d.useCallback(()=>{var r;return(r=P.current)==null?void 0:r.call(P)},[]),K=!J||!w,$=w||Fe?"fixed":"absolute",Xe=!J||$==="absolute",Q=d.useMemo(()=>Oe({rootBoundary:"viewport",apply({availableHeight:r,elements:u}){var x;const h=(x=u.floating.firstElementChild)==null?void 0:x.firstElementChild,g=h?u.floating.offsetHeight-h.offsetHeight:0,y=Math.min(re,Math.max(Ct,r-g));Ve(y)}}),[]),Ye=d.useMemo(()=>[...Y?[bt]:[],...X?[Pt]:[],...z?[Q]:[]],[Y,X,z,Q]),{refs:D,floatingStyles:ze}=lt({placement:We,whileElementsMounted:dt,strategy:$,middleware:Ye});St({skip:K}),wt({skip:K,reference:D.reference}),yt({skip:Xe,onClose:Ue,menuRef:D.floating});const Je=(r,u,h)=>({item:g,index:y,...x})=>r({item:g,index:y,isSelected:h!==null&&h===g,...x,isActive:u===y}),Ke=(r,u)=>{r.key===ft&&(r.preventDefault(),u(o.length))},$e=d.useCallback((r,...u)=>{(r==null?void 0:r.isOpen)!==void 0&&He(r.isOpen),O==null||O(r,...u)},[O]);return n.jsx(f,{onChange:i,itemToString:C,selectedItem:t,onStateChange:$e,defaultHighlightedIndex:vt,stateReducer:je,children:({getInputProps:r,getItemProps:u,setHighlightedIndex:h,toggleMenu:g,openMenu:y,closeMenu:x,isOpen:v,inputValue:B,highlightedIndex:Qe,getRootProps:Ze,selectItem:I})=>{const Z=Ze(void 0,{suppressRefError:!0}),et={...Z,ref:c=>(D.setReference(c),Z.ref(c))};P.current||(P.current=x);const tt=B??"",{onClear:E,clearable:nt,...ot}=De,ee=nt&&t!==null,rt=(...c)=>{I(null),E==null||E(...c)},te=n.jsx(mt,{isOpen:v,isDropdownMode:b,style:ze,ref:D.setFloating,portalMenuAttribute:w?ht:null,minLength:H,inputValue:(B||"").trim(),getItemProps:Je(u,Qe,t),parseValueToString:C,optionVariant:Me,createWithoutConfirmation:V,className:qe,options:o,newItemButtonText:Be,optionsMaxHeight:ke,...Ge});return n.jsxs(n.Fragment,{children:[n.jsxs("div",{className:oe("input-wrapper"),...et,children:[n.jsx(ut,{...r({placeholder:s,maxLength:Ee||void 0,onFocus:()=>{b&&!v&&(y(),S==null||S(!0)),l()},ref:Le,onKeyDown:c=>{c.key===gt&&c.preventDefault(),B&&v&&Ke(c,h)},onBlur:c=>{const A=tt.trim(),M=!Tt(A),ne=M?o.find(G=>C(G)===A):void 0,st=M&&t!==null&&C(t)===A;I(ne||(!k&&V&&M?A:!k&&st?t:null)),p(c),W==null||W(M?!o.some(G=>C(G)===A):null),b&&v&&g(),S==null||S(!0)},disabled:a,defaultWidth:!1,isRequired:Ne,touched:Re,error:_e,...ot,clearable:ee,onClear:ee?rt:E,endIcon:b&&!U?n.jsx("button",{type:"button",className:oe("dropdown-button",{"icon-reversed":v}),onClick:()=>g(),"aria-label":"Toggle dropdown","aria-expanded":v,children:n.jsx(ct,{})}):U,minLength:b?0:H})}),!w&&te]}),w&&at.createPortal(te,w)]})}})};m.__docgenInfo={description:"",methods:[],displayName:"SingleAutocomplete",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},onStateChange:{required:!0,tsType:{name:"ComponentProps['onStateChange']",raw:"ComponentProps<typeof Downshift<T>>['onStateChange']"},description:""},value:{required:!0,tsType:{name:"union",raw:"T | null",elements:[{name:"T"},{name:"null"}]},description:""},placeholder:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"ComponentProps['onChange']",raw:"ComponentProps<typeof Downshift<T>>['onChange']"},description:""},onFocus:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onBlur:{required:!0,tsType:{name:"signature",type:"function",raw:"(e: FocusEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"FocusEvent",elements:[{name:"HTMLInputElement"}],raw:"FocusEvent<HTMLInputElement>"},name:"e"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},inputProps:{required:!1,tsType:{name:"ComponentProps",elements:[{name:"FieldText"}],raw:"ComponentProps<typeof FieldText>"},description:""},parseValueToString:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: T | null) => string",signature:{arguments:[{type:{name:"union",raw:"T | null",elements:[{name:"T"},{name:"null"}]},name:"value"}],return:{name:"string"}}},description:""},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:`(
  value: T,
  index: number,
  isNew: boolean,
  getItemProps: GetItemPropsT<T>,
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"value"},{type:{name:"number"},name:"index"},{type:{name:"boolean"},name:"isNew"},{type:{name:"signature",type:"function",raw:`(
  args: GetItemPropsOptions<T> & AdditionalDownshiftFields,
) => GetItemPropsOptions<T> & AdditionalDownshiftFields`,signature:{arguments:[{type:{name:"intersection",raw:"GetItemPropsOptions<T> & AdditionalDownshiftFields",elements:[{name:"GetItemPropsOptions",elements:[{name:"T"}],raw:"GetItemPropsOptions<T>"},{name:"AdditionalDownshiftFields"}]},name:"args"}],return:{name:"intersection",raw:"GetItemPropsOptions<T> & AdditionalDownshiftFields",elements:[{name:"GetItemPropsOptions",elements:[{name:"T"}],raw:"GetItemPropsOptions<T>"},{name:"AdditionalDownshiftFields"}]}}},name:"getItemProps"}],return:{name:"ReactNode"}}},description:""},minLength:{required:!1,tsType:{name:"number"},description:""},maxLength:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},async:{required:!1,tsType:{name:"boolean"},description:""},optionVariant:{required:!1,tsType:{name:"ComponentProps['optionVariant']",raw:"ComponentProps<typeof AutocompleteMenu>['optionVariant']"},description:""},isRequired:{required:!1,tsType:{name:"boolean"},description:""},error:{required:!0,tsType:{name:"string"},description:""},touched:{required:!1,tsType:{name:"boolean"},description:""},setTouch:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"value"}],return:{name:"void"}}},description:""},createWithoutConfirmation:{required:!0,tsType:{name:"boolean"},description:""},menuClassName:{required:!1,tsType:{name:"string"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},isDropdownMode:{required:!1,tsType:{name:"boolean"},description:""},skipOptionCreation:{required:!1,tsType:{name:"boolean"},description:""},isOptionUnique:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: boolean | null) => void",signature:{arguments:[{type:{name:"union",raw:"boolean | null",elements:[{name:"boolean"},{name:"null"}]},name:"value"}],return:{name:"void"}}},description:""},refFunction:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""},stateReducer:{required:!1,tsType:{name:"signature",type:"function",raw:`(
  state: DownshiftState<T>,
  changes: StateChangeOptions<T>,
) => Partial<StateChangeOptions<T>>`,signature:{arguments:[{type:{name:"DownshiftState",elements:[{name:"T"}],raw:"DownshiftState<T>"},name:"state"},{type:{name:"StateChangeOptions",elements:[{name:"T"}],raw:"StateChangeOptions<T>"},name:"changes"}],return:{name:"Partial",elements:[{name:"StateChangeOptions",elements:[{name:"T"}],raw:"StateChangeOptions<T>"}],raw:"Partial<StateChangeOptions<T>>"}}},description:""},useFixedPositioning:{required:!0,tsType:{name:"boolean"},description:""},dropdownMatchInputWidth:{required:!1,tsType:{name:"boolean"},description:""},withMenuFlip:{required:!1,tsType:{name:"boolean"},description:""},placement:{required:!1,tsType:{name:"Placement"},description:""},getUniqKey:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: T) => string",signature:{arguments:[{type:{name:"T"},name:"item"}],return:{name:"string"}}},description:""},customEmptyListMessage:{required:!1,tsType:{name:"string"},description:""},customNoMatchesMessage:{required:!1,tsType:{name:"string"},description:""},newItemButtonText:{required:!1,tsType:{name:"string"},description:""},menuFooter:{required:!1,tsType:{name:"union",raw:"string | ReactNode",elements:[{name:"string"},{name:"ReactNode"}]},description:""},beforeSearchPrompt:{required:!1,tsType:{name:"union",raw:"string | ReactNode",elements:[{name:"string"},{name:"ReactNode"}]},description:""},shouldShowEmptyListMessage:{required:!1,tsType:{name:"boolean"},description:""},menuPortalRoot:{required:!1,tsType:{name:"Element"},description:`Portal root element for autocomplete menu rendering.
When provided, the menu will be rendered in this element using React Portal.
Useful for preventing clipping in containers with overflow: hidden (e.g., Modal, SidePanel).
@example menuPortalRoot={document.body}`},adaptiveOptionsHeight:{required:!1,tsType:{name:"boolean"},description:"Limits options list height to the space between the field and the viewport bottom"}}};const se=[{id:"Demo Api Tests",name:"Demo Api Tests"},{id:"Demo Api Tests 1",name:"Demo Api Tests 1"},{id:"Demo Api Tests 2",name:"Demo Api Tests 2"},{id:"Demo Api Tests 3",name:"Demo Api Tests 3"}],ae=["Demo Api Tests","Demo Api Tests 1","Demo Api Tests 2","Demo Api Tests 3","Demo Api Tests 4","Demo Api Tests 5","Demo Api Tests 6","Demo Api Tests 7","Demo Api Tests 8"],It={options:se,loading:!1,async:!0,createWithoutConfirmation:!0,parseValueToString:e=>e!=null&&e.id?String(e==null?void 0:e.id):"",value:se[0],error:"",touched:!0,minLength:1,placeholder:"Test placeholder",isDropdownMode:!0,disabled:!1,inputProps:{clearable:!0},maxLength:null},T={options:ae,loading:!1,async:!0,createWithoutConfirmation:!0,parseValueToString:e=>e?String(e):"",value:ae[0],error:"",touched:!0,minLength:1,placeholder:"Test placeholder",disabled:!1,inputProps:{clearable:!0},maxLength:null},Zt={title:"Controls/Autocompletes/SingleAutocomplete",component:m,parameters:{...T},tags:["autodocs"]},N={args:{...It},render:e=>{const[o,t]=d.useState(e.value||{}),s={...e,inputProps:{...e.inputProps,onClear:()=>t({})}},i=(p,a)=>{switch(a.type){case f.stateChangeTypes.keyDownEnter:case f.stateChangeTypes.clickItem:return{...a,highlightedIndex:p.highlightedIndex,inputValue:""};default:return a}},l=p=>{t(p)};return n.jsx("div",{style:{width:"600px",height:"400px",display:"flex",alignItems:"center",position:"relative"},children:n.jsx(m,{...s,onChange:l,stateReducer:i,value:o})})}},_={args:{...T},render:e=>{const[o,t]=d.useState(e.value||""),s={...e,inputProps:{...e.inputProps,onClear:()=>t("")}},i=(p,a)=>{switch(a.type){case f.stateChangeTypes.keyDownEnter:case f.stateChangeTypes.clickItem:return{...a,highlightedIndex:p.highlightedIndex,inputValue:""};default:return a}},l=p=>{t(p)};return n.jsx("div",{style:{width:"600px",height:"400px",display:"flex",alignItems:"center",position:"relative"},children:n.jsx(m,{...s,onChange:l,stateReducer:i,value:o})})}},R={args:{...T,dropdownMatchInputWidth:!0,withMenuFlip:!0,menuPortalRoot:document.body,isDropdownMode:!0},render:e=>n.jsxs("div",{children:[n.jsxs("p",{style:{marginBottom:"16px",maxWidth:"400px"},children:["This example demonstrates menu rendering in a portal to prevent clipping when the autocomplete is inside a container with ",n.jsx("code",{children:"overflow: hidden"})," (e.g., Modal, SidePanel)."]}),n.jsx("div",{style:{width:"400px",height:"80px",overflow:"hidden",border:"2px dashed #aaa",padding:"16px",display:"flex",alignItems:"center"},children:n.jsx(m,{...e})})]})},q={args:{...T,value:"",isDropdownMode:!1,minLength:3,beforeSearchPrompt:"At least 3 symbols required."},render:e=>{const[o,t]=d.useState(e.value||""),s={...e,inputProps:{...e.inputProps,onClear:()=>t("")}},i=l=>{t(l)};return n.jsx("div",{style:{width:"400px",height:"200px",display:"flex",alignItems:"center"},children:n.jsx(m,{...s,onChange:i,value:o})})}},L={args:{...T,minLength:0,menuFooter:"Too many results. Please refine your search."},render:e=>{const[o,t]=d.useState(e.value||""),s={...e,inputProps:{...e.inputProps,onClear:()=>t("")}},i=(p,a)=>{switch(a.type){case f.stateChangeTypes.keyDownEnter:case f.stateChangeTypes.clickItem:return{...a,highlightedIndex:p.highlightedIndex,inputValue:""};default:return a}},l=p=>{t(p)};return n.jsx("div",{style:{width:"600px",height:"400px",display:"flex",alignItems:"center",position:"relative"},children:n.jsx(m,{...s,onChange:l,stateReducer:i,value:o})})}},j={args:{...T,value:"",minLength:1,isDropdownMode:!1,createWithoutConfirmation:!1,adaptiveOptionsHeight:!0,menuPortalRoot:document.body,placeholder:"Enter a value",dropdownMatchInputWidth:!0},render:e=>{const[o,t]=d.useState(e.value||""),s=i=>{t(i)};return n.jsxs("div",{style:{height:"100vh",display:"flex",flexDirection:"column",justifyContent:"flex-end",padding:"16px 16px 140px",boxSizing:"border-box"},children:[n.jsxs("p",{style:{marginBottom:"16px",maxWidth:"400px"},children:["The field sits 100px above the bottom of the viewport. With"," ",n.jsx("code",{children:"adaptiveOptionsHeight"}),' the options list shrinks to the free space, and the "New value" row stays visible. Type a few symbols to see the list.']}),n.jsx("div",{style:{width:"400px"},children:n.jsx(m,{...e,value:o,onChange:s})})]})}},F={args:{...T,dropdownMatchInputWidth:!0,withMenuFlip:!0,menuPortalRoot:document.body,isDropdownMode:!0},render:e=>n.jsxs("div",{style:{width:"500px",height:"150px",overflow:"auto",border:"2px dashed #aaa",display:"flex",flexDirection:"column",padding:"16px"},children:[n.jsx("div",{style:{width:"400px"},children:n.jsx(m,{...e})}),n.jsx("p",{style:{marginBottom:"16px",maxWidth:"400px"},children:"This is a very long text to enable scrolling. This example demonstrates that the dropdown will close when the user scrolls the page, which is a common UX pattern to prevent the dropdown from being detached from the input. Try scrolling the page to see it in action. So i need to scroll the page to see the effect of the dropdown closing when the user scrolls. This is a very long text to enable scrolling. This example demonstrates that the dropdown will close when the user scrolls the page, which is a common UX pattern to prevent the dropdown from being detached from the input. Try scrolling the page to see it in action. This is a very long text to enable scrolling. This example demonstrates that the dropdown will close when the user scrolls the page, which is a common UX pattern to prevent the dropdown from being detached from the input. Try scrolling the page to see it in action. This is a very long text to enable scrolling. This example demonstrates that the dropdown will close when the user scrolls the page, which is a common UX pattern to prevent the dropdown from being detached from the input. Try scrolling the page to see it in action."})]})};var ie,le,pe;N.parameters={...N.parameters,docs:{...(ie=N.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_OBJECTS
  },
  render: args => {
    const [state, setState] = useState(args.value || {});
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState({} as (typeof OPTIONS_OBJECTS)[number])
      }
    };
    const handleStateChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_OBJECTS)[number]>>['stateReducer'] = (prevState, changes) => {
      switch (changes.type) {
        case Downshift.stateChangeTypes.keyDownEnter:
        case Downshift.stateChangeTypes.clickItem:
          return {
            ...changes,
            highlightedIndex: prevState.highlightedIndex,
            inputValue: ''
          };
        default:
          return changes;
      }
    };
    const onChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_OBJECTS)[number]>>['onChange'] = newState => {
      setState(newState as (typeof OPTIONS_OBJECTS)[number]);
    };
    return <div style={{
      width: '600px',
      height: '400px',
      display: 'flex',
      alignItems: 'center',
      position: 'relative'
    }}>
        <SingleAutocomplete<(typeof OPTIONS_OBJECTS)[number]> {...modifiedArgs} onChange={onChange} stateReducer={handleStateChange} value={state} />
      </div>;
  }
}`,...(pe=(le=N.parameters)==null?void 0:le.docs)==null?void 0:pe.source}}};var de,ue,ce;_.parameters={..._.parameters,docs:{...(de=_.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS
  },
  render: args => {
    const [state, setState] = useState(args.value || '');
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState('')
      }
    };
    const handleStateChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['stateReducer'] = (prevState, changes) => {
      switch (changes.type) {
        case Downshift.stateChangeTypes.keyDownEnter:
        case Downshift.stateChangeTypes.clickItem:
          return {
            ...changes,
            highlightedIndex: prevState.highlightedIndex,
            inputValue: ''
          };
        default:
          return changes;
      }
    };
    const onChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['onChange'] = newState => {
      setState(newState as (typeof OPTIONS_STRINGS)[number]);
    };
    return <div style={{
      width: '600px',
      height: '400px',
      display: 'flex',
      alignItems: 'center',
      position: 'relative'
    }}>
        <SingleAutocomplete {...modifiedArgs} onChange={onChange} stateReducer={handleStateChange} value={state} />
      </div>;
  }
}`,...(ce=(ue=_.parameters)==null?void 0:ue.docs)==null?void 0:ce.source}}};var me,he,ge;R.parameters={...R.parameters,docs:{...(me=R.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS,
    dropdownMatchInputWidth: true,
    withMenuFlip: true,
    menuPortalRoot: document.body,
    isDropdownMode: true
  },
  render: args => {
    return <div>
        <p style={{
        marginBottom: '16px',
        maxWidth: '400px'
      }}>
          This example demonstrates menu rendering in a portal to prevent clipping when the
          autocomplete is inside a container with <code>overflow: hidden</code> (e.g., Modal,
          SidePanel).
        </p>
        <div style={{
        width: '400px',
        height: '80px',
        overflow: 'hidden',
        border: '2px dashed #aaa',
        padding: '16px',
        display: 'flex',
        alignItems: 'center'
      }}>
          <SingleAutocomplete {...args} />
        </div>
      </div>;
  }
}`,...(ge=(he=R.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var fe,Te,Se;q.parameters={...q.parameters,docs:{...(fe=q.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS,
    value: '',
    isDropdownMode: false,
    minLength: 3,
    beforeSearchPrompt: 'At least 3 symbols required.'
  },
  render: args => {
    const [state, setState] = useState(args.value || '');
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState('')
      }
    };
    const onChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['onChange'] = newState => {
      setState(newState as (typeof OPTIONS_STRINGS)[number]);
    };
    return <div style={{
      width: '400px',
      height: '200px',
      display: 'flex',
      alignItems: 'center'
    }}>
        <SingleAutocomplete {...modifiedArgs} onChange={onChange} value={state} />
      </div>;
  }
}`,...(Se=(Te=q.parameters)==null?void 0:Te.docs)==null?void 0:Se.source}}};var we,ye,xe;L.parameters={...L.parameters,docs:{...(we=L.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS,
    minLength: 0,
    menuFooter: 'Too many results. Please refine your search.'
  },
  render: args => {
    const [state, setState] = useState(args.value || '');
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState('')
      }
    };
    const handleStateChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['stateReducer'] = (prevState, changes) => {
      switch (changes.type) {
        case Downshift.stateChangeTypes.keyDownEnter:
        case Downshift.stateChangeTypes.clickItem:
          return {
            ...changes,
            highlightedIndex: prevState.highlightedIndex,
            inputValue: ''
          };
        default:
          return changes;
      }
    };
    const onChange: ComponentProps<typeof SingleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['onChange'] = newState => {
      setState(newState as (typeof OPTIONS_STRINGS)[number]);
    };
    return <div style={{
      width: '600px',
      height: '400px',
      display: 'flex',
      alignItems: 'center',
      position: 'relative'
    }}>
        <SingleAutocomplete {...modifiedArgs} onChange={onChange} stateReducer={handleStateChange} value={state} />
      </div>;
  }
}`,...(xe=(ye=L.parameters)==null?void 0:ye.docs)==null?void 0:xe.source}}};var ve,Ce,be;j.parameters={...j.parameters,docs:{...(ve=j.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS,
    value: '',
    minLength: 1,
    isDropdownMode: false,
    createWithoutConfirmation: false,
    adaptiveOptionsHeight: true,
    menuPortalRoot: document.body,
    placeholder: 'Enter a value',
    dropdownMatchInputWidth: true
  },
  render: args => {
    const [state, setState] = useState(args.value || '');
    const onChange: ComponentProps<typeof SingleAutocomplete<string>>['onChange'] = newState => {
      setState(newState as string);
    };
    return <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      padding: '16px 16px 140px',
      boxSizing: 'border-box'
    }}>
        <p style={{
        marginBottom: '16px',
        maxWidth: '400px'
      }}>
          The field sits 100px above the bottom of the viewport. With{' '}
          <code>adaptiveOptionsHeight</code> the options list shrinks to the free space, and the
          &quot;New value&quot; row stays visible. Type a few symbols to see the list.
        </p>
        <div style={{
        width: '400px'
      }}>
          <SingleAutocomplete {...args} value={state} onChange={onChange} />
        </div>
      </div>;
  }
}`,...(be=(Ce=j.parameters)==null?void 0:Ce.docs)==null?void 0:be.source}}};var Pe,Ie,Ae;F.parameters={...F.parameters,docs:{...(Pe=F.parameters)==null?void 0:Pe.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS,
    dropdownMatchInputWidth: true,
    withMenuFlip: true,
    menuPortalRoot: document.body,
    isDropdownMode: true
  },
  render: args => {
    return <div style={{
      width: '500px',
      height: '150px',
      overflow: 'auto',
      border: '2px dashed #aaa',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px'
    }}>
        <div style={{
        width: '400px'
      }}>
          <SingleAutocomplete {...args} />
        </div>

        <p style={{
        marginBottom: '16px',
        maxWidth: '400px'
      }}>
          This is a very long text to enable scrolling. This example demonstrates that the dropdown
          will close when the user scrolls the page, which is a common UX pattern to prevent the
          dropdown from being detached from the input. Try scrolling the page to see it in action.
          So i need to scroll the page to see the effect of the dropdown closing when the user
          scrolls. This is a very long text to enable scrolling. This example demonstrates that the
          dropdown will close when the user scrolls the page, which is a common UX pattern to
          prevent the dropdown from being detached from the input. Try scrolling the page to see it
          in action. This is a very long text to enable scrolling. This example demonstrates that
          the dropdown will close when the user scrolls the page, which is a common UX pattern to
          prevent the dropdown from being detached from the input. Try scrolling the page to see it
          in action. This is a very long text to enable scrolling. This example demonstrates that
          the dropdown will close when the user scrolls the page, which is a common UX pattern to
          prevent the dropdown from being detached from the input. Try scrolling the page to see it
          in action.
        </p>
      </div>;
  }
}`,...(Ae=(Ie=F.parameters)==null?void 0:Ie.docs)==null?void 0:Ae.source}}};const en=["SingleSelectObjects","SingleSelectStrings","SingleSelectWithMenuPortal","SingleSelectWithBeforeSearchPrompt","SingleSelectWithMenuFooter","SingleSelectAdaptiveOptionsHeight","SingleSelectWithHideByScroll"];export{j as SingleSelectAdaptiveOptionsHeight,N as SingleSelectObjects,_ as SingleSelectStrings,q as SingleSelectWithBeforeSearchPrompt,F as SingleSelectWithHideByScroll,L as SingleSelectWithMenuFooter,R as SingleSelectWithMenuPortal,en as __namedExportsOrder,Zt as default};
