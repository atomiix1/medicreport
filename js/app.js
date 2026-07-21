import {loadConfig,saveConfig,subscribe} from "./database.js";

let cfg,state={};

subscribe(c=>{if(c){cfg=c;render();}});

async function init(){
 try {
  cfg=await loadConfig();
  if(cfg)render();
 } catch(err) {
  console.warn('Initial load failed, waiting for real-time subscription:', err);
 }
}
init();

function render(){
 const form=document.getElementById("form");
 form.innerHTML="";
 state.age??=cfg.sections[0].fields[0].default||35;
 form.insertAdjacentHTML("beforeend","<label>Edad</label><br>");
 const age=document.createElement("input");
 age.type="number";
 age.value=state.age;
 age.oninput=()=>{state.age=age.value;updateReport();}
 form.append(age,document.createElement("hr"));

 form.insertAdjacentHTML("beforeend","<b>Síntomas</b><br>");
 cfg.sections[1].fields.forEach(f=>{
   const c=document.createElement("input");
   c.type="checkbox";
   c.checked=!!state[f.id];
   c.onchange=()=>{state[f.id]=c.checked;updateReport();}
   const l=document.createElement("label");
   l.append(c," ",f.label);
   form.append(l,document.createElement("br"));
 });

 const ed=document.getElementById("editor");
 let html="<table><tr><th>Nombre</th><th>Texto</th><th></th></tr>";
 cfg.sections[1].fields.forEach((f,i)=>{
 html+=`<tr><td><input data-i="${i}" class="lbl" value="${f.label}"></td>
 <td><input data-i="${i}" class="rep" value="${f.report}"></td>
 <td><button data-del="${i}">🗑️</button></td></tr>`;
 });
 html+="</table>";
 ed.innerHTML=html;

 ed.querySelectorAll(".lbl").forEach(e=>e.oninput=ev=>cfg.sections[1].fields[ev.target.dataset.i].label=ev.target.value);
 ed.querySelectorAll(".rep").forEach(e=>e.oninput=ev=>cfg.sections[1].fields[ev.target.dataset.i].report=ev.target.value);
 ed.querySelectorAll("[data-del]").forEach(b=>b.onclick=e=>{
   cfg.sections[1].fields.splice(e.target.dataset.del,1);
   render();
 });

 updateReport();
}

document.getElementById("addSymptom").onclick=()=>{
 cfg.sections[1].fields.push({
   id:"id"+Date.now(),
   label:"Nuevo síntoma",
   type:"checkbox",
   report:"Texto generado."
 });
 render();
};

document.getElementById("save").onclick=async()=>{
 await saveConfig(cfg);
 alert("Configuración guardada");
};

function updateReport(){
 let txt=cfg.template.replace("{{age}}",state.age);
 const arr=[];
 cfg.sections[1].fields.forEach(f=>{if(state[f.id])arr.push("- "+f.report)});
 txt=txt.replace("{{symptoms}}",arr.length?arr.join("\n"):"Sin síntomas destacados.");
 report.value=txt;
}
