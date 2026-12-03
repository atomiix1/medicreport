export const assessment = [
  {id:"neurologico",title:"NEUROLÓGICO",items:[
    {id:"consciousness",label:"Estado consciencia",type:"radio",options:[["Consciente","Consciente"],["Estuporoso","Estuporoso"],["Obnubilado","Obnubilado"],["Somnoliento","Somnoliento"]],default:"Consciente"},
    {id:"orientation",label:"Orientación",type:"radio",options:[["orientado","orientado"],["relativamente orientado","relativamente orientado"],["DESORIENTADO","DESORIENTADO"]],default:"orientado"},
    {id:"collaboration",label:"Colaboración",type:"radio",options:[["colaborador","colaborador"],["colaborador dentro de sus posibilidades","colaborador dentro de sus posibilidades"],["NO COLABORADOR","NO COLABORADOR"]],default:"colaborador"}
  ]},
  {id:"hemodinamico",title:"HEMODINÁMICO",items:[
    {id:"hemoStable",label:"HMDM estable",type:"radio",options:[["HMDM estable","HMDM estable"],["Tendencia a hipotensión","Tendencia a hipotensión"],["HTA","HTA"]],default:"HMDM estable"},
    {id:"heartRate",label:"Frecuencia cardiaca (opcional)",type:"radio",required:false,options:[["Tendencia a bradicardia","Tendencia a bradicardia"],["taquicardia","taquicardia"]]},
    {id:"fluid",label:"Fluidoterapia",type:"text",placeholder:"Detalle de fluidoterapia"}
  ]},
  {id:"respiratorio",title:"RESPIRATORIO",items:[
    {id:"breathing",label:"Respiración",type:"radio",options:[["Eupneico y normosaturado en A/A","Eupneico y normosaturado en A/A"],["con oxígeno adicional","con oxígeno adicional"]],default:"Eupneico y normosaturado en A/A"},
    {id:"nasalCannula",label:"GN a 2lpm",type:"check",default:true},
    {id:"nebulizations",label:"Nebulizaciones según pauta",type:"check"}
  ]},
  {id:"renal",title:"RENAL-METABÓLICO",items:[
    {id:"urination",label:"Diuresis",type:"radio",options:[["Micción espontánea","Micción espontánea"],["Diuresis conservada por SV","Diuresis conservada por SV"]],default:"Micción espontánea"},
    {id:"urine",label:"Características de orina",type:"multi",options:[["Orina clara","Orina clara"],["concentrada","concentrada"],["colúrica","colúrica"],["maloliente","maloliente"],["hematúrica","hematúrica"]],default:["Orina clara"]},
    {id:"diaper",label:"Portador/a de pañal",type:"check"}
  ]},
  {id:"digestivo",title:"DIGESTIVO",items:[
    {id:"diet",label:"Dieta",type:"radio",options:[["Dieta BASAL","Dieta BASAL"],["CARDIO","CARDIO"],["CARDIOSALUDABLE","CARDIOSALUDABLE"],["CARDIO-DIABÉTICA","CARDIO-DIABÉTICA"],["DIABÉTICA","DIABÉTICA"],["BLANDA","BLANDA"],["LÍQUIDA","LÍQUIDA"],["de FÁCIL MASTICACIÓN","de FÁCIL MASTICACIÓN"],["de PROTECCIÓN GÁSTRICA","de PROTECCIÓN GÁSTRICA"],["de PROTECCIÓN HEPATOBILIAR","de PROTECCIÓN HEPATOBILIAR"],["CELÍACA","CELÍACA"],["ABSOLUTA","ABSOLUTA"]],default:"Dieta BASAL"},
    {id:"tolerance",label:"Buena tolerancia",type:"check",default:true},
    {id:"nausea",label:"Síntomas digestivos",type:"multi",options:[["No náuseas ni vómitos","No náuseas ni vómitos"],["náuseas","náuseas"],["vómitos","vómitos"]],default:["No náuseas ni vómitos"],exclusiveValue:"No náuseas ni vómitos"},
    {id:"glucose",label:"Control GD",type:"multi",options:[["DE","DE"],["CO","CO"],["CE","CE"]]},
    {id:"correction",label:"Pauta correctora",type:"radio",options:[["A","A"],["B","B"],["C","C"]]}
  ]},
  {id:"locomotor",title:"LOCOMOTOR-PIEL",items:[
    {id:"skin",label:"Piel",type:"multi",options:[["Piel íntegra","Piel íntegra"],["hidratada","hidratada"],["deshidratada","deshidratada"],["frágil","frágil"],["pálida","pálida"]],default:["Piel íntegra"]},
    {id:"abvd",label:"ABVD",type:"radio",options:[["Independiente","Independiente"],["Dependiente para ABVD","Dependiente para ABVD"]],default:"Independiente"}
  ]},
  {id:"immune",title:"INMUNOLÓGICO",items:[
    {id:"temperature",label:"Temperatura",type:"radio",options:[["Afebril","Afebril"],["Febril","Febril"],["Febrícula","Febrícula"]],default:"Afebril"}
  ]},
  {id:"pain",title:"DOLOR",items:[
    {id:"eva",label:"EVA",type:"number",min:0,max:10,default:"0",suffix:"EVA"},
    {id:"painControl",label:"Control del dolor",type:"radio",options:[["Dolor controlado con analgesia pautada","Dolor controlado con analgesia pautada"],["Dolor NO CONTROLADO","Dolor NO CONTROLADO"]],default:"Dolor controlado con analgesia pautada"},
    {id:"rescue",label:"Precisa rescates de analgesia puntuales",type:"check"},
    {id:"ba",label:"BA en curso a 21 ml/h",type:"check"}
  ]}
];

export const evolution = [
  {id:"admission",text:"Realizo protocolo de ingreso y escalas."},
  {id:"icuTransfer",text:"Traslado de UCI. Reevalúo escalas pertinentes."},
  {id:"glucoseDE",text:"GLUCEMIA DE:",field:{label:"Valor DE",placeholder:"Valor"}},
  {id:"glucoseCO",text:"GLUCEMIA CO:",field:{label:"Valor CO",placeholder:"Valor"}},
  {id:"glucoseCE",text:"GLUCEMIA CE:",field:{label:"Valor CE",placeholder:"Valor"}},
  {id:"toSurgery",text:"Baja a QX a las",field:{label:"Hora de bajada",placeholder:"HH:MM",kind:"time"},suffix:", abro hoja de ruta."},
  {id:"fromSurgery",text:"Sube de QX a las",field:{label:"Hora de subida",placeholder:"HH:MM",kind:"time"},suffix:", cierro hoja de ruta, se toman constantes y reevalúo escalas."},
  {id:"discharge",text:"Pasa médico y determina alta. Entrego informe de alta y encuesta, retiro VVP."},
  {id:"medication",text:"Administro TTO pautado."},
  {id:"goodShift",text:"Pasa buen turno, sin incidencias."}
];