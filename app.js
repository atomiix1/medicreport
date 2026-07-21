
let cfg,state={};

fetch("config.json").then(r=>r.json()).then(c=>{cfg=c;render();update();});

function render(){
 const sb=document.getElementById("sidebar");
 sb.innerHTML="";
 cfg.sections.forEach(sec=>{
   const d=document.createElement("div");
   d.className="section";
   d.innerHTML=`<h3>${sec.title}</h3>`;
   sec.fields.forEach(f=>{
      const row=document.createElement("div");
      row.className="field";
      if(f.type==="select"){
        const s=document.createElement("select");
        f.options.forEach(o=>s.add(new Option(o.label,o.value)));
        state[f.id]=s.value;
        s.onchange=()=>{state[f.id]=s.value;update();}
        row.append(f.label,document.createElement("br"),s);
      }
      if(f.type==="slider"){
        const l=document.createElement("span");
        const i=document.createElement("input");
        i.type="range";i.min=f.min;i.max=f.max;i.value=f.default;
        state[f.id]=i.value;l.textContent=i.value;
        i.oninput=()=>{l.textContent=i.value;state[f.id]=i.value;update();}
        row.append(f.label,document.createElement("br"),i,l);
      }
      if(f.type==="checkbox"){
        const c=document.createElement("input");c.type="checkbox";
        state[f.id]=false;
        c.onchange=()=>{state[f.id]=c.checked;update();}
        const lab=document.createElement("label");
        lab.append(c," ",f.label);
        row.append(lab);
      }
      d.append(row);
   });
   sb.append(d);
 });
}
function update(){
 let txt=cfg.template;
 txt=txt.replace("{{gender}}",state.gender||"");
 txt=txt.replace("{{age}}",state.age||"");
 const symptoms=[];
 cfg.sections.flatMap(s=>s.fields).filter(f=>f.type==="checkbox").forEach(f=>{
   if(state[f.id]) symptoms.push(f.report);
 });
 txt=txt.replace("{{symptoms}}",symptoms.length?symptoms.join("\n"):"Sin síntomas destacados.");
 document.getElementById("report").value=txt;
}
document.addEventListener("click",e=>{
 if(e.target.id==="copyBtn"){
   navigator.clipboard.writeText(document.getElementById("report").value);
   document.getElementById("status").textContent="✔ Copiado";
   setTimeout(()=>document.getElementById("status").textContent="",1200);
 }
});
