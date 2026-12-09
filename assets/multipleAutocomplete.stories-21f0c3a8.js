import{j as n}from"./jsx-runtime-2f188e98.js";import{r as g}from"./index-3553ef47.js";import{c as Pe}from"./bind-d8141dee.js";import{S as st}from"./clear-c7bc24e5.js";import{S as at}from"./dropdown-1f4530a4.js";import{F as rt}from"./fieldLabel-917daddd.js";import{s as Me,u as ot,f as it,b as lt}from"./floating-ui.react-ffb05b96.js";import{A as dt}from"./autocompleteMenu-13ab0bbf.js";import{S as ut}from"./close-b4801ed1.js";import{D as Z}from"./downshift.esm-ce98d9a3.js";import{E as pt}from"./constants-1e05cdf5.js";import{i as mt}from"./isEmpty-6ac0b123.js";import"./index-d0bd1ed5.js";import"./index-5cf2ac00.js";import"./bubblesLoader-539cf135.js";import"./button-34bf729b.js";import"./plus-150a0ce8.js";import"./index-4c891f75.js";import"./tslib.es6-e2fc4f1b.js";const ct="_disabled_1rpph_43",ft="_input_1rpph_107",gt={"selected-item":"_selected-item_1rpph_16","validation-error":"_validation-error_1rpph_35","highlight-un-stored-item":"_highlight-un-stored-item_1rpph_40",disabled:ct,"mobile-disabled":"_mobile-disabled_1rpph_48","selected-item-text":"_selected-item-text_1rpph_54","single-line":"_single-line_1rpph_58","cross-icon":"_cross-icon_1rpph_64",input:ft},V=Pe.bind(gt),ht=e=>e.scrollWidth>e.clientWidth,Tt=({item:e,onRemoveItem:t,disabled:s=!1,mobileDisabled:r=!1,parseValueToString:a,error:i=!1,editItem:x,editable:I=!1,getAdditionalCreationCondition:A=()=>!0,storedOption:N=!0,highlightUnStoredItem:p=!1,variant:k="light",getItemName:j,singleLine:S=!1,className:O,textClassName:D})=>{const[m,v]=g.useState(!1),[R,P]=g.useState(""),[o,l]=g.useState(!1),d=g.useRef(null),c=()=>{!s&&I&&!N&&(P((j==null?void 0:j(e))||(a==null?void 0:a(e))||""),v(!0))},y=w=>{P(w.target.value)},_=w=>{const M=A(R);w.key==="Enter"&&M&&(x(e,R),v(!1),P(""))},z=()=>{v(!1),P("")},B=w=>{w.stopPropagation(),t(e)},H=(a==null?void 0:a(e))||"";g.useEffect(()=>{if(d.current&&S){const w=()=>{d.current&&l(ht(d.current))};if(w(),typeof ResizeObserver<"u"){const M=new ResizeObserver(w);return M.observe(d.current),()=>M.disconnect()}}else l(!1)},[H,S]);const h=V("selected-item-text",{"single-line":S},D),E=V("selected-item",k,{[`validation-${i}`]:i,disabled:s,"mobile-disabled":r,"highlight-un-stored-item":p&&!N},O);return m?n.jsx("input",{autoFocus:!0,value:R,onChange:y,onKeyDown:_,onBlur:z,className:V("input")}):n.jsxs("div",{className:E,onClick:c,children:[n.jsx("span",{ref:d,className:h,title:S&&o?H:void 0,children:H}),!s&&n.jsx("button",{type:"button",className:V("cross-icon",{[`validation-${i}`]:i,"mobile-disabled":r,disabled:s}),onClick:B,children:n.jsx(ut,{})})]})},yt=({items:e=[],parseValueToString:t,getItemValidationErrorType:s,storedItemsMap:r={},highlightUnStoredItem:a=!1,renderCustomSelectedItem:i,selectedItemSingleLine:x,selectedItemClassName:I,selectedItemTextClassName:A,...N})=>e.map(p=>i?i(p):n.jsx(Tt,{parseValueToString:t,error:(s==null?void 0:s(p))||"",item:p,storedOption:!!r[t(p)],highlightUnStoredItem:a,singleLine:x,className:I,textClassName:A,...N},t==null?void 0:t(p))),ce=(e,t)=>typeof e=="string"?e:t?String(e[t(e)]):"",W=(e,t)=>{var r;return e===t?!0:!!(e&&t&&typeof e=="object"&&typeof t=="object"&&Object.keys(e).length===Object.keys(t).length&&((r=Object.entries(e))!=null&&r.every(([a,i])=>W(i,t[a]))))},St=(e,t,s)=>typeof e=="string"?e===t:s?(()=>{const r=s(e);return e[r]===t[r]})():!1,qe=({options:e=[],onChange:t,selectedItems:s=[],handleUnStoredItemCb:r=null,existingItemsMap:a={},children:i,customizeNewSelectedValue:x=p=>p,getOptionUniqKey:I,getOptionUniqKeyValue:A,...N})=>{const[p,k]=g.useState(a),j=(o,l)=>{const d={...p};o.forEach(c=>{if(e.find(y=>St(y,c,I))){const y=ce(c,I);d[y]=!0}}),k(d),l(d)},S=(o,l)=>{const d=ce(o,I);if(d in p){const c={...p};delete c[d],k(c),l(c)}else l(p)},O=(o,l)=>{const _=(Array.isArray(o)?o:[o]).map(h=>x(h)).flatMap(h=>Array.isArray(h)?h:[h]).filter((h,E,w)=>w.findIndex(M=>W(M,h))===E);if(!_||_.length===0)return;const B=[...s.filter(h=>!_.some(E=>W(E,h))),..._];t==null||t(B,l),j(_,h=>r==null?void 0:r(B,h))},D=(o,l)=>{const d=s.indexOf(o),c=[...s];c.splice(d,1,l),t==null||t(c,null)},m=(o,l)=>{const d=s.filter(y=>!W(y,o));t==null||t(d,l),S(o,y=>r==null?void 0:r(d,y))},v=(o,l)=>{o&&O(o,l)},R=o=>({removeItem:m,editItem:D,handleChange:t,getOptionUniqKeyValue:A,storedItemsMap:p,batchAddItems:d=>{O(d,o)},...o}),P=(o,l)=>{switch(l.type){case Z.stateChangeTypes.keyDownEnter:case Z.stateChangeTypes.clickItem:return{...l,highlightedIndex:o.highlightedIndex,inputValue:""};default:return l}};return n.jsx(Z,{...N,stateReducer:P,onChange:v,selectedItem:null,children:o=>i==null?void 0:i(R(o))})};qe.__docgenInfo={description:"",methods:[],displayName:"MultipleDownshift",props:{options:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:"",defaultValue:{value:"[]",computed:!1}},selectedItems:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:"",defaultValue:{value:"[]",computed:!1}},handleUnStoredItemCb:{required:!1,tsType:{name:"union",raw:`| ((newSelectedItems: DownshiftStore<T>, prevSelectedItems: DownshiftStore<T>) => void)
| null`,elements:[{name:"unknown"},{name:"null"}]},description:"",defaultValue:{value:"null",computed:!1}},existingItemsMap:{required:!1,tsType:{name:"signature",type:"object",raw:"{ [key: string]: boolean }",signature:{properties:[{key:{name:"string"},value:{name:"boolean",required:!0}}]}},description:"",defaultValue:{value:"{}",computed:!1}},customizeNewSelectedValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: T) => T",signature:{arguments:[{type:{name:"T"},name:"value"}],return:{name:"T"}}},description:"",defaultValue:{value:"(value) => value",computed:!1}},getOptionUniqKey:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => keyof T",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"T"}}},description:""},getOptionUniqKeyValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: T) => string",signature:{arguments:[{type:{name:"T"},name:"option"}],return:{name:"string"}}},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(selectedItems: T | T[] | null, downshift: ControllerStateAndHelpers<T> | null) => void",signature:{arguments:[{type:{name:"union",raw:"T | T[] | null",elements:[{name:"T"},{name:"Array",elements:[{name:"T"}],raw:"T[]"},{name:"null"}]},name:"selectedItems"},{type:{name:"union",raw:"ControllerStateAndHelpers<T> | null",elements:[{name:"ControllerStateAndHelpers",elements:[{name:"T"}],raw:"ControllerStateAndHelpers<T>"},{name:"null"}]},name:"downshift"}],return:{name:"void"}}},description:""}},composes:["Partial"]};const bt="_autocomplete_1so4a_16",wt="_disabled_1so4a_32",It="_error_1so4a_35",xt="_touched_1so4a_35",vt="_input_1so4a_77",_t={autocomplete:bt,"autocomplete-wrapper":"_autocomplete-wrapper_1so4a_28",disabled:wt,error:It,touched:xt,"clear-icon":"_clear-icon_1so4a_46","clear-icon--disabled":"_clear-icon--disabled_1so4a_56","autocomplete-input":"_autocomplete-input_1so4a_60","single-line-mode":"_single-line-mode_1so4a_68","mobile-disabled":"_mobile-disabled_1so4a_72",input:vt,"type-number":"_type-number_1so4a_101","error-text":"_error-text_1so4a_112","dropdown-button":"_dropdown-button_1so4a_121","icon-reversed":"_icon-reversed_1so4a_129"},G=Pe.bind(_t),fe=216,Ct=60,At=Me({apply({rects:e,elements:t}){Object.assign(t.floating.style,{width:`${e.reference.width}px`})}}),Nt=it({fallbackPlacements:["bottom-start","top-start","bottom","top"],boundary:document==null?void 0:document.documentElement,rootBoundary:"viewport"}),F=e=>{const{options:t=[],loading:s=!1,onStateChange:r=()=>{},value:a=[],placeholder:i="",error:x="",touched:I=!1,creatable:A=!1,editable:N=!1,onChange:p=()=>{},onFocus:k=()=>{},onBlur:j=()=>{},disabled:S=!1,isDropdownMode:O=!1,mobileDisabled:D=!1,inputProps:m={},parseValueToString:v=u=>u==null?"":String(u),maxLength:R=null,async:P=!1,customClass:o="",createWithoutConfirmation:l=!1,getItemValidationErrorType:d=null,clearItemsError:c=()=>{},getAdditionalCreationCondition:y=()=>!0,highlightUnStoredItem:_=!1,parseInputValueFn:z=null,handleUnStoredItemCb:B=null,dataAutomationId:H="",existingItemsMap:h={},customizeNewSelectedValue:E=u=>u,renderCustomSelectedItem:w,useFixedPositioning:M,dropdownMatchInputWidth:se=!1,withMenuFlip:ae=!1,adaptiveOptionsHeight:re=!1,newItemButtonText:Re="",menuClassName:Ee="",selectedItemSingleLine:oe,selectedItemClassName:Le,selectedItemTextClassName:Ge,...Fe}=e,[ke,Be]=g.useState(fe),ie=g.useMemo(()=>Me({rootBoundary:"viewport",apply({availableHeight:u,elements:f}){var L;const b=(L=f.floating.firstElementChild)==null?void 0:L.firstElementChild,T=b?f.floating.offsetHeight-b.offsetHeight:0,C=Math.min(fe,Math.max(Ct,u-T));Be(C)}}),[]),He=g.useMemo(()=>[...ae?[Nt]:[],...se?[At]:[],...re?[ie]:[]],[ae,se,re,ie]),{refs:le,floatingStyles:We}=ot({placement:"bottom-start",strategy:M?"fixed":"absolute",whileElementsMounted:lt,middleware:He}),ze=a.length===0?i:"",Y=g.useRef(null);g.useEffect(()=>{c()},[c,a]);const Ve=(u,f)=>{p(u,f)},Je=(u,f,b)=>({item:T,index:C,...L})=>u({item:T,index:C,isSelected:b.some(Q=>W(Q,T)),...L,isActive:f===C}),$e=({event:u,removeItem:f,inputValue:b})=>{u.key==="Backspace"&&!b&&a.length&&f(a[a.length-1],null)},de=({inputValue:u,selectItem:f,clearSelection:b,batchAddItems:T})=>{if(z){const C=z(u);T(C.length?C:[u]),b()}else f(u),b()},Ke=u=>f=>{u(f,null),Y.current&&Y.current.focus()},Ue=t.filter(u=>a.every(f=>!W(f,u)));return n.jsx(qe,{onChange:Ve,itemToString:v,selectedItems:a,onStateChange:r,options:t,existingItemsMap:h,handleUnStoredItemCb:B,customizeNewSelectedValue:E,children:({getInputProps:u,getItemProps:f,isOpen:b,inputValue:T="",highlightedIndex:C,removeItem:L,editItem:Q,openMenu:Xe,selectItem:ue,clearSelection:pe,toggleMenu:Ye,storedItemsMap:Qe,getRootProps:Ze,getLabelProps:et,batchAddItems:me})=>{const tt=Ze(void 0,{suppressRefError:!0}),nt=T??"";return n.jsxs("div",{...tt,className:G("autocomplete-wrapper"),children:[m.label&&n.jsx(rt,{...et(),isRequired:!!m.isRequired,children:m.label}),n.jsxs(n.Fragment,{children:[n.jsxs("div",{ref:le.setReference,className:G("autocomplete",o,{"mobile-disabled":D,error:x,touched:I,disabled:S}),children:[n.jsxs("div",{className:G("autocomplete-input",{"mobile-disabled":D,"single-line-mode":oe}),children:[n.jsx(yt,{items:a,onRemoveItem:Ke(L),disabled:S,mobileDisabled:D,parseValueToString:v,getItemValidationErrorType:d,renderCustomSelectedItem:w,editItem:Q,editable:N,getAdditionalCreationCondition:y,storedItemsMap:Qe,highlightUnStoredItem:_,selectedItemSingleLine:oe,selectedItemClassName:Le,selectedItemTextClassName:Ge}),n.jsx("input",{...u({ref:Y,placeholder:ze,maxLength:R,onFocus:()=>{O&&Xe(),k()},onKeyDown:q=>{q.key===pt&&T&&A&&y(T)&&de({inputValue:T,selectItem:ue,clearSelection:pe,batchAddItems:me}),$e({event:q,removeItem:L,inputValue:T})},onBlur:()=>{j(),T&&A&&y(T)&&de({inputValue:T,selectItem:ue,clearSelection:pe,batchAddItems:me})},disabled:S,...m}),className:G("input",{disabled:S},m.className),"data-automation-id":H})]}),(m==null?void 0:m.clearable)&&!mt(a)&&n.jsx("button",{type:"button",className:G("clear-icon",{"clear-icon--disabled":S}),onClick:()=>{var q;return!S&&((q=m==null?void 0:m.onClear)==null?void 0:q.call(m))},onMouseDown:q=>q.preventDefault(),children:n.jsx(st,{})}),O&&n.jsx("button",{type:"button",className:G("dropdown-button",{"icon-reversed":b}),onClick:()=>Ye(),"aria-label":"Toggle dropdown","aria-expanded":b,children:n.jsx(at,{})})]}),x&&I&&n.jsx("span",{className:G("error-text"),children:x})]}),n.jsx(dt,{isOpen:b,loading:s,async:P,ref:le.setFloating,newItemButtonText:Re,isDropdownMode:O,style:We,optionsMaxHeight:ke,inputValue:nt.trim(),getItemProps:Je(f,C,a),parseValueToString:v,createWithoutConfirmation:l,options:Ue,className:Ee,...Fe})]})}})};F.__docgenInfo={description:"",methods:[],displayName:"MultipleAutocomplete",props:{options:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},onStateChange:{required:!1,tsType:{name:"MultipleDownshiftProps['onStateChange']",raw:"MultipleDownshiftProps<T>['onStateChange']"},description:""},value:{required:!1,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"union",raw:"string | boolean",elements:[{name:"string"},{name:"boolean"}]},description:""},touched:{required:!1,tsType:{name:"boolean"},description:""},creatable:{required:!1,tsType:{name:"boolean"},description:""},editable:{required:!1,tsType:{name:"boolean"},description:""},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:`(
  value: T,
  index: number,
  isNew: boolean,
  getItemProps: GetItemPropsT<T>,
) => ReactNode`,signature:{arguments:[{type:{name:"T"},name:"value"},{type:{name:"number"},name:"index"},{type:{name:"boolean"},name:"isNew"},{type:{name:"signature",type:"function",raw:`(
  args: GetItemPropsOptions<T> & AdditionalDownshiftFields,
) => GetItemPropsOptions<T> & AdditionalDownshiftFields`,signature:{arguments:[{type:{name:"intersection",raw:"GetItemPropsOptions<T> & AdditionalDownshiftFields",elements:[{name:"GetItemPropsOptions",elements:[{name:"T"}],raw:"GetItemPropsOptions<T>"},{name:"AdditionalDownshiftFields"}]},name:"args"}],return:{name:"intersection",raw:"GetItemPropsOptions<T> & AdditionalDownshiftFields",elements:[{name:"GetItemPropsOptions",elements:[{name:"T"}],raw:"GetItemPropsOptions<T>"},{name:"AdditionalDownshiftFields"}]}}},name:"getItemProps"}],return:{name:"ReactNode"}}},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:`(
  selectedItems: T | T[] | null,
  downshift: ControllerStateAndHelpers<T> | null,
) => void`,signature:{arguments:[{type:{name:"union",raw:"T | T[] | null",elements:[{name:"T"},{name:"Array",elements:[{name:"T"}],raw:"T[]"},{name:"null"}]},name:"selectedItems"},{type:{name:"union",raw:"ControllerStateAndHelpers<T> | null",elements:[{name:"ControllerStateAndHelpers",elements:[{name:"T"}],raw:"ControllerStateAndHelpers<T>"},{name:"null"}]},name:"downshift"}],return:{name:"void"}}},description:""},onFocus:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},mobileDisabled:{required:!1,tsType:{name:"boolean"},description:""},inputProps:{required:!1,tsType:{name:"ComponentProps",elements:[{name:"FieldText"}],raw:"ComponentProps<typeof FieldText>"},description:""},parseValueToString:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: T | null) => string",signature:{arguments:[{type:{name:"union",raw:"T | null",elements:[{name:"T"},{name:"null"}]},name:"value"}],return:{name:"string"}}},description:""},minLength:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},maxLength:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},async:{required:!1,tsType:{name:"boolean"},description:""},customClass:{required:!1,tsType:{name:"string"},description:""},createWithoutConfirmation:{required:!1,tsType:{name:"boolean"},description:""},getItemValidationErrorType:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: T) => string",signature:{arguments:[{type:{name:"T"},name:"item"}],return:{name:"string"}}},description:""},clearItemsError:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},isDropdownMode:{required:!1,tsType:{name:"boolean"},description:""},getAdditionalCreationCondition:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => boolean",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"boolean"}}},description:""},highlightUnStoredItem:{required:!1,tsType:{name:"boolean"},description:""},parseInputValueFn:{required:!1,tsType:{name:"union",raw:"((value: string) => T[]) | null",elements:[{name:"unknown"},{name:"null"}]},description:""},handleUnStoredItemCb:{required:!1,tsType:{name:"union",raw:`| ((newSelectedItems: DownshiftStore<T>, prevSelectedItems: DownshiftStore<T>) => void)
| null`,elements:[{name:"unknown"},{name:"null"}]},description:""},dataAutomationId:{required:!1,tsType:{name:"string"},description:""},existingItemsMap:{required:!1,tsType:{name:"Record",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},{name:"boolean"}],raw:"Record<string | number, boolean>"},description:""},optionVariant:{required:!1,tsType:{name:"ComponentProps['optionVariant']",raw:"ComponentProps<typeof AutocompleteMenu>['optionVariant']"},description:""},customizeNewSelectedValue:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: T) => T",signature:{arguments:[{type:{name:"T"},name:"value"}],return:{name:"T"}}},description:""},renderCustomSelectedItem:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: T) => ReactNode",signature:{arguments:[{type:{name:"T"},name:"item"}],return:{name:"ReactNode"}}},description:""},getUniqKey:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: T) => string",signature:{arguments:[{type:{name:"T"},name:"item"}],return:{name:"string"}}},description:""},customEmptyListMessage:{required:!1,tsType:{name:"string"},description:""},customNoMatchesMessage:{required:!1,tsType:{name:"string"},description:""},useFixedPositioning:{required:!1,tsType:{name:"boolean"},description:""},dropdownMatchInputWidth:{required:!1,tsType:{name:"boolean"},description:""},withMenuFlip:{required:!1,tsType:{name:"boolean"},description:""},adaptiveOptionsHeight:{required:!1,tsType:{name:"boolean"},description:""},newItemButtonText:{required:!1,tsType:{name:"string"},description:""},menuClassName:{required:!1,tsType:{name:"string"},description:""},selectedItemSingleLine:{required:!1,tsType:{name:"boolean"},description:""},selectedItemClassName:{required:!1,tsType:{name:"string"},description:""},selectedItemTextClassName:{required:!1,tsType:{name:"string"},description:""},menuFooter:{required:!1,tsType:{name:"union",raw:"string | ReactNode",elements:[{name:"string"},{name:"ReactNode"}]},description:""},beforeSearchPrompt:{required:!1,tsType:{name:"union",raw:"string | ReactNode",elements:[{name:"string"},{name:"ReactNode"}]},description:""},shouldShowEmptyListMessage:{required:!1,tsType:{name:"boolean"},description:""}}};const ee=[{id:"Demo Api Tests",name:"Demo Api Tests"},{id:"Demo Api Tests 1",name:"Demo Api Tests 1"},{id:"Demo Api Tests 2",name:"Demo Api Tests 2"},{id:"Demo Api Tests 3",name:"Demo Api Tests 3"}],ne=["Demo Api Tests","Demo Api Tests 1","Demo Api Tests 2","Demo Api Tests 3"],te=["Very Long Option Name That Will Be Truncated When Single Line Mode Is Enabled","Another Very Long Option Name That Will Also Be Truncated","Short","Medium Length Option Name"],je={options:ee,loading:!1,async:!0,createWithoutConfirmation:!0,creatable:!1,editable:!0,existingItemsMap:{[ee[0].id]:!0},parseValueToString:e=>e!=null&&e.id?String(e.id):"",highlightUnStoredItem:!1,value:[ee[0]],error:"",touched:!0,minLength:1,placeholder:"Test placeholder",disabled:!1,mobileDisabled:!1,inputProps:{label:"Attributes",clearable:!0},maxLength:null,customClass:"",menuClassName:"",parseInputValueFn:null,dataAutomationId:""},De={options:ne,loading:!1,async:!0,createWithoutConfirmation:!0,creatable:!1,editable:!0,existingItemsMap:{"Demo Api Tests":!0},parseValueToString:e=>e?String(e):"",highlightUnStoredItem:!0,value:[ne[0]],error:"",touched:!1,inputProps:{label:"Launch names",clearable:!0},minLength:1,isDropdownMode:!0,placeholder:"Test placeholder",disabled:!1,mobileDisabled:!1,maxLength:null,customClass:"",menuClassName:"",parseInputValueFn:null,dataAutomationId:""},Ut={title:"Controls/Autocompletes/MultipleAutocomplete",component:F,parameters:{...je},tags:["autodocs"]},J={args:{...je},render:e=>{const[t,s]=g.useState(e.value||[]),r={...e,inputProps:{...e.inputProps,onClear:()=>s([])}},a=i=>{s(i)};return n.jsx("div",{style:{width:"600px",height:"400px",display:"flex",alignItems:"center"},children:n.jsx(F,{...r,onChange:a,value:t})})}},$={args:{...De},render:e=>{const[t,s]=g.useState(e.value||[]),r={...e,inputProps:{...e.inputProps,onClear:()=>s([])}},a=i=>{s(i)};return n.jsx("div",{style:{width:"600px",height:"400px",display:"flex",alignItems:"center"},children:n.jsx(F,{...r,onChange:a,value:t})})}},K={args:{options:te,loading:!1,async:!0,createWithoutConfirmation:!0,creatable:!1,editable:!0,existingItemsMap:{},parseValueToString:e=>e?String(e):"",highlightUnStoredItem:!1,value:[te[0],te[1]],error:"",touched:!1,inputProps:{clearable:!0},minLength:1,placeholder:"Test placeholder",disabled:!1,mobileDisabled:!1,maxLength:null,customClass:"",menuClassName:"",parseInputValueFn:null,dataAutomationId:"",selectedItemSingleLine:!0},render:e=>{const[t,s]=g.useState(e.value||[]),r={...e,inputProps:{...e.inputProps,onClear:()=>s([])}},a=i=>{s(i)};return n.jsx("div",{style:{width:"300px",height:"400px",display:"flex",alignItems:"center"},children:n.jsx(F,{...r,onChange:a,value:t})})}},U={args:{...De,value:[],isDropdownMode:!1,minLength:3,beforeSearchPrompt:"At least 3 symbols required."},render:e=>{const[t,s]=g.useState(e.value||[]),r={...e,inputProps:{...e.inputProps,onClear:()=>s([])}},a=i=>{s(i)};return n.jsx("div",{style:{width:"400px",height:"200px",display:"flex",alignItems:"center"},children:n.jsx(F,{...r,onChange:a,value:t})})}},X={args:{options:ne,loading:!1,async:!1,createWithoutConfirmation:!0,creatable:!0,editable:!0,existingItemsMap:{},parseValueToString:e=>e?String(e):"",highlightUnStoredItem:!1,value:[],error:"",touched:!1,inputProps:{clearable:!0},minLength:1,isDropdownMode:!1,placeholder:"Enter comma, semicolon, or newline-separated items",disabled:!1,mobileDisabled:!1,maxLength:null,customClass:"",menuClassName:"",dataAutomationId:"multi-token-parse-demo",parseInputValueFn:e=>e.split(/[,;\n]+/).map(t=>t.trim()).filter(t=>t.length>0)},render:e=>{const[t,s]=g.useState(e.value||[]),r={...e,inputProps:{...e.inputProps,onClear:()=>s([])}},a=i=>{s(i)};return n.jsxs("div",{children:[n.jsx("div",{style:{marginBottom:"20px",fontSize:"14px",color:"#666"},children:n.jsxs("p",{children:["Try entering multiple items in one action:",n.jsx("br",{}),"• Comma-separated: ",n.jsx("code",{children:"alpha, beta, gamma"}),n.jsx("br",{}),"• Semicolon-separated: ",n.jsx("code",{children:"alpha; beta; gamma"}),n.jsx("br",{}),"• Newline-separated (paste multiple lines)",n.jsx("br",{}),"Then press Enter or click outside the field to confirm.",n.jsx("br",{}),"All valid items parsed from the input should be added as separate chips."]})}),n.jsx("div",{style:{width:"500px",height:"400px",display:"flex",alignItems:"center"},children:n.jsx(F,{...r,onChange:a,value:t})}),n.jsxs("div",{style:{marginTop:"20px",fontSize:"14px",color:"#666"},children:[n.jsxs("p",{children:["Current selected items (",t.length,"):"]}),n.jsx("pre",{style:{backgroundColor:"#f5f5f5",padding:"10px",borderRadius:"4px"},children:JSON.stringify(t,null,2)})]})]})}};var ge,he,Te;J.parameters={...J.parameters,docs:{...(ge=J.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_OBJECTS
  },
  render: args => {
    const [state, setState] = useState(args.value || []);
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState([])
      }
    };
    const onChange: ComponentProps<typeof MultipleAutocomplete<(typeof OPTIONS_OBJECTS)[number]>>['onChange'] = newState => {
      setState(newState as typeof OPTIONS_OBJECTS);
    };
    return <div style={{
      width: '600px',
      height: '400px',
      display: 'flex',
      alignItems: 'center'
    }}>
        <MultipleAutocomplete<(typeof OPTIONS_OBJECTS)[number]> {...modifiedArgs} onChange={onChange} value={state} />
      </div>;
  }
}`,...(Te=(he=J.parameters)==null?void 0:he.docs)==null?void 0:Te.source}}};var ye,Se,be;$.parameters={...$.parameters,docs:{...(ye=$.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS
  },
  render: args => {
    const [state, setState] = useState(args.value || []);
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState([])
      }
    };
    const onChange: ComponentProps<typeof MultipleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['onChange'] = newState => {
      setState(newState as typeof OPTIONS_STRINGS);
    };
    return <div style={{
      width: '600px',
      height: '400px',
      display: 'flex',
      alignItems: 'center'
    }}>
        <MultipleAutocomplete {...modifiedArgs} onChange={onChange} value={state} />
      </div>;
  }
}`,...(be=(Se=$.parameters)==null?void 0:Se.docs)==null?void 0:be.source}}};var we,Ie,xe;K.parameters={...K.parameters,docs:{...(we=K.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    options: LONG_OPTIONS_STRINGS,
    loading: false,
    async: true,
    createWithoutConfirmation: true,
    creatable: false,
    editable: true,
    existingItemsMap: {},
    parseValueToString: value => {
      return value ? String(value) : '';
    },
    highlightUnStoredItem: false,
    value: [LONG_OPTIONS_STRINGS[0], LONG_OPTIONS_STRINGS[1]],
    error: '',
    touched: false,
    inputProps: {
      clearable: true
    },
    minLength: 1,
    placeholder: 'Test placeholder',
    disabled: false,
    mobileDisabled: false,
    maxLength: null,
    customClass: '',
    menuClassName: '',
    parseInputValueFn: null,
    dataAutomationId: '',
    selectedItemSingleLine: true
  },
  render: args => {
    const [state, setState] = useState(args.value || []);
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState([])
      }
    };
    const onChange: ComponentProps<typeof MultipleAutocomplete<(typeof LONG_OPTIONS_STRINGS)[number]>>['onChange'] = newState => {
      setState(newState as typeof LONG_OPTIONS_STRINGS);
    };
    return <div style={{
      width: '300px',
      height: '400px',
      display: 'flex',
      alignItems: 'center'
    }}>
        <MultipleAutocomplete<(typeof LONG_OPTIONS_STRINGS)[number]> {...modifiedArgs} onChange={onChange} value={state} />
      </div>;
  }
}`,...(xe=(Ie=K.parameters)==null?void 0:Ie.docs)==null?void 0:xe.source}}};var ve,_e,Ce;U.parameters={...U.parameters,docs:{...(ve=U.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  args: {
    ...TEST_DATA_STRINGS,
    value: [],
    isDropdownMode: false,
    minLength: 3,
    beforeSearchPrompt: 'At least 3 symbols required.'
  },
  render: args => {
    const [state, setState] = useState(args.value || []);
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState([])
      }
    };
    const onChange: ComponentProps<typeof MultipleAutocomplete<(typeof OPTIONS_STRINGS)[number]>>['onChange'] = newState => {
      setState(newState as typeof OPTIONS_STRINGS);
    };
    return <div style={{
      width: '400px',
      height: '200px',
      display: 'flex',
      alignItems: 'center'
    }}>
        <MultipleAutocomplete<(typeof OPTIONS_STRINGS)[number]> {...modifiedArgs} onChange={onChange} value={state} />
      </div>;
  }
}`,...(Ce=(_e=U.parameters)==null?void 0:_e.docs)==null?void 0:Ce.source}}};var Ae,Ne,Oe;X.parameters={...X.parameters,docs:{...(Ae=X.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    options: OPTIONS_STRINGS,
    loading: false,
    async: false,
    createWithoutConfirmation: true,
    creatable: true,
    editable: true,
    existingItemsMap: {},
    parseValueToString: value => {
      return value ? String(value) : '';
    },
    highlightUnStoredItem: false,
    value: [],
    error: '',
    touched: false,
    inputProps: {
      clearable: true
    },
    minLength: 1,
    isDropdownMode: false,
    placeholder: 'Enter comma, semicolon, or newline-separated items',
    disabled: false,
    mobileDisabled: false,
    maxLength: null,
    customClass: '',
    menuClassName: '',
    dataAutomationId: 'multi-token-parse-demo',
    // Multi-token parser: splits by comma, semicolon, or newline
    parseInputValueFn: (inputValue: string) => {
      return inputValue.split(/[,;\\n]+/).map(item => item.trim()).filter(item => item.length > 0);
    }
  },
  render: args => {
    const [state, setState] = useState<string[]>(args.value || []);
    const modifiedArgs = {
      ...args,
      inputProps: {
        ...args.inputProps,
        onClear: () => setState([])
      }
    };
    const onChange: ComponentProps<typeof MultipleAutocomplete<string>>['onChange'] = newState => {
      setState(newState as string[]);
    };
    return <div>
        <div style={{
        marginBottom: '20px',
        fontSize: '14px',
        color: '#666'
      }}>
          <p>
            Try entering multiple items in one action:
            <br />• Comma-separated: <code>alpha, beta, gamma</code>
            <br />• Semicolon-separated: <code>alpha; beta; gamma</code>
            <br />
            • Newline-separated (paste multiple lines)
            <br />
            Then press Enter or click outside the field to confirm.
            <br />
            All valid items parsed from the input should be added as separate chips.
          </p>
        </div>
        <div style={{
        width: '500px',
        height: '400px',
        display: 'flex',
        alignItems: 'center'
      }}>
          <MultipleAutocomplete<string> {...modifiedArgs} onChange={onChange} value={state} />
        </div>
        <div style={{
        marginTop: '20px',
        fontSize: '14px',
        color: '#666'
      }}>
          <p>Current selected items ({state.length}):</p>
          <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '10px',
          borderRadius: '4px'
        }}>
            {JSON.stringify(state, null, 2)}
          </pre>
        </div>
      </div>;
  }
}`,...(Oe=(Ne=X.parameters)==null?void 0:Ne.docs)==null?void 0:Oe.source}}};const Xt=["Objects","Strings","WithSingleLineMode","WithBeforeSearchPrompt","WithMultiTokenParseInputValueFn"];export{J as Objects,$ as Strings,U as WithBeforeSearchPrompt,X as WithMultiTokenParseInputValueFn,K as WithSingleLineMode,Xt as __namedExportsOrder,Ut as default};
