import {assessment, evolution} from "./data.js";
import {buildReport, validate} from "./generator.js";

const $ = id => document.getElementById(id);
const state = {gender:"",age:"",origin:"",uciDays:"",admissionDate:"",contact:"",noRam:false,ramText:"",noIntolerances:false,intolerancesText:"",aapp:"",treatment:"",pcr:false,assessment:{},evolution:{},freeEvolution:""};

for (const section of assessment) for (const item of section.items) {
  state.assessment[item.id] = item.default ?? (item.type === "multi" ? [] : item.type === "check" ? false : "");
}
for (const item of evolution) state.evolution[item.id] = {checked:false,value:""};

function renderAssessment(){
  const root=$("assessmentSections");
  root.innerHTML=assessment.map(section=>`<div class="assessment-group"><h3>${section.title}</h3><div class="options-grid">${section.items.map(item=>renderItem(item)).join("")}</div></div>`).join("");
  root.querySelectorAll("[data-assessment]").forEach(el=>{
    const id=el.dataset.assessment;
    const type=el.dataset.type;
    const value=el.value;
    const handleChange=()=>{
      if(type==="radio"){
        if(el.checked)state.assessment[id]=value;
      }else if(type==="check"){
        state.assessment[id]=el.checked;
      }else if(type==="multi"){
        const item=assessment.flatMap(s=>s.items).find(i=>i.id===id);
        let arr=state.assessment[id]||[];
        arr=el.checked?[...arr.filter(v=>v!==value),value]:arr.filter(v=>v!==value);
        if(item?.exclusiveValue){
          if(el.checked&&value===item.exclusiveValue)arr=[item.exclusiveValue];
          else if(el.checked)arr=arr.filter(v=>v!==item.exclusiveValue);
        }
        state.assessment[id]=arr;
        syncExclusiveCheckboxes(id,item);
      }
      update();
    };
    if(type==="number"||type==="text"){
      el.addEventListener("input",()=>{
        state.assessment[id]=el.value;
        update();
      });
    }else{
      el.addEventListener("change",handleChange);
    }
  });
}
function renderItem(item){
  let options="";
  if(item.type==="radio"||item.type==="multi"){
    options=item.options.map(([value,label])=>`<label class="assessment-option"><input data-assessment="${item.id}" data-type="${item.type}" data-value="${escapeAttr(value)}" type="${item.type==="radio"?"radio":"checkbox"}" name="a-${item.id}" value="${escapeAttr(value)}" ${item.type==="radio"?(state.assessment[item.id]===value?"checked":""):(state.assessment[item.id]||[]).includes(value)?"checked":""}><span>${label}</span></label>`).join("");
  }else if(item.type==="check"){
    options=`<label class="assessment-option"><input data-assessment="${item.id}" data-type="check" type="checkbox" ${state.assessment[item.id]?"checked":""}><span>${item.label}</span></label>`;
  }else if(item.type==="number"){
    options=`<label class="assessment-option assessment-entry"><span>${item.label}</span><input data-assessment="${item.id}" data-type="number" type="number" min="${item.min}" max="${item.max}" value="${escapeAttr(state.assessment[item.id])}" placeholder="0–10"></label>`;
  }else{
    options=`<label class="assessment-option assessment-entry"><span>${item.label}</span><input data-assessment="${item.id}" data-type="text" type="text" value="${escapeAttr(state.assessment[item.id])}" placeholder="${item.placeholder}"></label>`;
  }
  const displayLabel=item.type==="check"||item.type==="number"||item.type==="text"?"":item.label;
  return `<fieldset class="assessment-fieldset">${displayLabel?`<legend>${item.label}</legend>`:""}${options}</fieldset>`;
}
function syncExclusiveCheckboxes(id,item){
  if(!item?.exclusiveValue)return;
  const selected=state.assessment[id]||[];
  document.querySelectorAll(`[data-assessment="${id}"][data-type="multi"]`).forEach(el=>{
    el.checked=selected.includes(el.dataset.value);
  });
}
function renderEvolution(){
  $("evolutionOptions").innerHTML=evolution.map(item=>`<label class="evolution-option"><input type="checkbox" data-evo-check="${item.id}"><span>${item.text}${item.field?`<span class="conditional hidden" id="cond-${item.id}"><label>${item.field.label}<input data-evo-value="${item.id}" type="${item.field.kind||"text"}" placeholder="${item.field.placeholder}"></label></span>`:""}</span></label>`).join("");
  $("evolutionOptions").querySelectorAll("[data-evo-check]").forEach(el=>el.addEventListener("change",()=>{
    const id=el.dataset.evoCheck;state.evolution[id].checked=el.checked;
    $(`cond-${id}`)?.classList.toggle("hidden",!el.checked);update();
  }));
  $("evolutionOptions").querySelectorAll("[data-evo-value]").forEach(el=>el.addEventListener("input",()=>{
    state.evolution[el.dataset.evoValue].value=el.value;update();
  }));
}
function escapeAttr(v){return String(v??"").replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");}
function bindFields(){
  const fields=["gender","age","origin","uciDays","admissionDate","contact","ramText","intolerancesText","aapp","treatment","freeEvolution"];
  fields.forEach(id=>$(id).addEventListener("input",()=>{state[id]=$(id).value;update();}));
  ["noRam","noIntolerances","pcr"].forEach(id=>$(id).addEventListener("change",()=>{state[id]=$(id).checked;update();}));
  $("origin").addEventListener("change",()=> $("uciDaysWrap").classList.toggle("hidden",state.origin!=="uci"));
  document.querySelectorAll("[data-fill]").forEach(btn=>btn.addEventListener("click",()=>{
    const id=btn.dataset.fill;$(id).value=btn.dataset.value;state[id]=btn.dataset.value;update();
  }));
}
function update(){
  const report=buildReport(state), checks=validate(state);
  $("preview").textContent=report;
  $("charCount").textContent=`${report.length} caracteres`;
  $("previewStatus").textContent=checks.errors.length?"Revisar errores":checks.warnings.length?"Borrador":"Revisión pendiente";
  $("previewStatus").classList.toggle("ready",!checks.errors.length&&!checks.warnings.length);
  const box=$("validationSummary");
  box.innerHTML=[...checks.errors.map(x=>`<div class="validation-item error">${x}</div>`),...checks.warnings.map(x=>`<div class="validation-item">${x}</div>`)].join("");
}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
async function copyReport(){
  const checks=validate(state);
  if(checks.errors.length){toast("Corrige los errores antes de copiar.");return;}
  const text=buildReport(state);
  try{
    if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
    else {const area=document.createElement("textarea");area.value=text;document.body.append(area);area.select();document.execCommand("copy");area.remove();}
    toast("Informe copiado. Revisa el pegado en el sistema de destino.");
  }catch{toast("No se pudo acceder al portapapeles. Selecciona y copia la vista previa.");}
}
function clearAll(){
  Object.assign(state,{gender:"",age:"",origin:"",uciDays:"",admissionDate:"",contact:"",noRam:false,ramText:"",noIntolerances:false,intolerancesText:"",aapp:"",treatment:"",pcr:false,freeEvolution:""});
  for(const section of assessment) for(const item of section.items) state.assessment[item.id]=item.default ?? (item.type==="multi"?[]:item.type==="check"?false:"");
  for(const item of evolution) state.evolution[item.id]={checked:false,value:""};
  document.querySelectorAll("input,select,textarea").forEach(el=>{
    if(el.dataset.assessment) {
      const item=assessment.flatMap(s=>s.items).find(i=>i.id===el.dataset.assessment);
      if(el.type==="radio") el.checked=state.assessment[item.id]===el.value;
      else if(el.type==="checkbox"&&el.dataset.type==="multi") el.checked=state.assessment[item.id].includes(el.value);
      else if(el.type==="checkbox") el.checked=state.assessment[item.id];
      else el.value=state.assessment[item.id]??"";
    } else if(el.dataset.evoCheck||el.dataset.evoValue) {el.checked=false;el.value="";}
    else if(el.type==="checkbox") el.checked=false;
    else el.value="";
  });
  $("uciDaysWrap").classList.add("hidden");
  document.querySelectorAll(".conditional").forEach(el=>el.classList.add("hidden"));
  update();
}
renderAssessment();renderEvolution();bindFields();update();
$("copyButton").addEventListener("click",copyReport);
$("clearButton").addEventListener("click",()=>$("clearDialog").showModal());
$("confirmClear").addEventListener("click",clearAll);
