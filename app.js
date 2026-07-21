
const cfg={
template:"Paciente de {{age}} años.\n\n{{symptoms}}",
age:35,
symptoms:[
{id:"fever",label:"Fiebre",report:"Presenta fiebre."},
{id:"cough",label:"Tos",report:"Presenta tos."}
]};
const state={age:35,checks:{}};

function renderForm(){
 const f=document.getElementById("form");
 f.innerHTML="<h3>Información general</h3>";
 const n=document.createElement("input");
 n.type="number";n.value=state.age;
 n.oninput=()=>{state.age=n.value;update()};
 f.append("Edad",document.createElement("br"),n,document.createElement("hr"));
 f.append("Síntomas",document.createElement("br"));
 cfg.symptoms.forEach(s=>{
   const c=document.createElement("input");
   c.type="checkbox";
   c.checked=!!state.checks[s.id];
   c.onchange=()=>{state.checks[s.id]=c.checked;update();}
   const l=document.createElement("label");
   l.append(c," ",s.label);
   f.append(l,document.createElement("br"));
 });
}
function renderTable(){
 const tb=document.querySelector("#symptomTable tbody");
 tb.innerHTML="";
 cfg.symptoms.forEach((s,i)=>{
  const tr=document.createElement("tr");
  tr.innerHTML=`<td>${s.label}</td><td>${s.report}</td>`;
  const td=document.createElement("td");
  const e=document.createElement("button");
  e.textContent="✏️";
  e.onclick=()=>{
    const nl=prompt("Nombre",s.label);
    if(nl===null)return;
    const nr=prompt("Texto generado",s.report);
    if(nr===null)return;
    s.label=nl;s.report=nr;
    renderAll();
  };
  const d=document.createElement("button");
  d.textContent="🗑️";
  d.onclick=()=>{delete state.checks[s.id];cfg.symptoms.splice(i,1);renderAll();};
  td.append(e,d);tr.append(td);tb.append(tr);
 });
}
document.getElementById("addBtn").onclick=()=>{
 const l=prompt("Nombre del síntoma");
 if(!l)return;
 const r=prompt("Texto generado");
 if(r===null)return;
 cfg.symptoms.push({id:"id"+Date.now(),label:l,report:r});
 renderAll();
};
function update(){
 let txt=cfg.template.replace("{{age}}",state.age);
 const arr=[];
 cfg.symptoms.forEach(s=>{if(state.checks[s.id])arr.push("- "+s.report)});
 txt=txt.replace("{{symptoms}}",arr.length?arr.join("\n"):"Sin síntomas destacados.");
 report.value=txt;
}
function renderAll(){renderForm();renderTable();update();}
renderAll();
