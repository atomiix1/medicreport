import {assessment, evolution} from "./data.js";

const feminine = {
  "Estuporoso":"Estuporosa","Obnubilado":"Obnubilada","Somnoliento":"Somnolienta",
  "orientado":"orientada","relativamente orientado":"relativamente orientada","DESORIENTADO":"DESORIENTADA",
  "colaborador":"colaboradora","colaborador dentro de sus posibilidades":"colaboradora dentro de sus posibilidades","NO COLABORADOR":"NO COLABORADORA",
  "Eupneico y normosaturado en A/A":"Eupneica y normosaturada en A/A",
  "Portador/a de pañal":"Portadora de pañal"
};
const adapt = (value, gender) => gender === "f" ? (feminine[value] || value) : value;
const clean = v => String(v ?? "").trim();

function assessmentText(section, state, gender) {
  const a = state.assessment;
  const get = id => a[id];
  const selected = id => Array.isArray(get(id)) ? get(id) : [];
  const checked = id => Boolean(get(id));
  const sentence = (v) => v ? (/[.!?]$/.test(v) ? v : `${v}.`) : "";
  switch(section.id) {
    case "neurologico":
      return [
        get("consciousness") && `Estado consciencia: ${adapt(get("consciousness"),gender)}`,
        get("orientation") && `Orientación: ${adapt(get("orientation"),gender)}`,
        get("collaboration") && `Colaboración: ${adapt(get("collaboration"),gender)}`
      ].filter(Boolean).map(sentence).join(" ");
    case "hemodinamico":
      return [
        get("hemoStable"), get("heartRate"),
        clean(get("fluid")) && `Fluidoterapia: ${clean(get("fluid"))}`
      ].filter(Boolean).map(sentence).join(" ");
    case "respiratorio":
      return [
        get("breathing") && adapt(get("breathing"),gender),
        checked("nasalCannula") && "GN a 2lpm",
        checked("nebulizations") && "Nebulizaciones según pauta"
      ].filter(Boolean).map(sentence).join(" ");
    case "renal":
      return [
        get("urination"),
        ...selected("urine"),
        checked("diaper") && (gender === "f" ? "Portadora de pañal" : "Portador de pañal")
      ].filter(Boolean).map(sentence).join(" ");
    case "digestivo":
      return [
        get("diet"),
        checked("tolerance") && "Buena tolerancia",
        ...selected("nausea"),
        selected("glucose").length && `Control GD ${selected("glucose").join("-")}`,
        get("correction") && `Pauta correctora ${get("correction")}`
      ].filter(Boolean).map(sentence).join(" ");
    case "locomotor":
      return [
        ...selected("skin"),
        get("abvd") && adapt(get("abvd"),gender)
      ].filter(Boolean).map(sentence).join(" ");
    case "immune":
      return sentence(get("temperature") || "");
    case "pain":
      return [
        clean(get("eva")) !== "" && `EVA ${clean(get("eva"))}`,
        get("painControl"),
        checked("rescue") && "Precisa rescates de analgesia puntuales",
        checked("ba") && "BA en curso a 21 ml/h"
      ].filter(Boolean).map(sentence).join(" ");
    default: return "";
  }
}

export function buildReport(state) {
  const g = state.gender;
  const blocks = [];
  const age = clean(state.age) || "XX";
  const origin = state.origin === "uci" ? `UCI (tras ${clean(state.uciDays) || "X"} días)` :
    state.origin === "traslado" ? "URGENCIAS (traslado de Consellería)" :
    state.origin === "urgencias" ? "URGENCIAS" : "________";
  const date = state.admissionDate ? state.admissionDate.split("-").reverse().join("/") : "XX/XX";
  const intro = [`${g === "f" ? "Mujer" : "Varón"} de ${age} años que ingresa procedente de ${origin} el día ${date}.`];
  const allergyParts = [];
  if (state.noRam) allergyParts.push("NO RAMc");
  if (clean(state.ramText)) allergyParts.push(`RAM: ${clean(state.ramText)}`);
  if (state.noIntolerances) allergyParts.push("NO INTOLERANCIAS");
  if (clean(state.intolerancesText)) allergyParts.push(`INTOLERANCIAS: ${clean(state.intolerancesText)}`);
  if (allergyParts.length) intro.push(allergyParts.join(". ") + ".");
  if (clean(state.aapp)) intro.push(`AAPP: ${clean(state.aapp)}`);
  if (clean(state.treatment)) intro.push(`TTO HABITUAL: ${clean(state.treatment)}`);
  if (clean(state.contact)) intro.push(`CONTACTO: ${clean(state.contact)}`);
  if (state.pcr) intro.push("SI PCR: No RCP, no IOT, no UCI");
  blocks.push(intro.join("\n"));

  // La plantilla indica que no debe haber saltos de línea entre las ocho necesidades.
  const needs = assessment.map(section => {
    const body = assessmentText(section,state,g);
    return body ? `${section.title}\n${body}` : section.title;
  });
  blocks.push(needs.join(" "));
  blocks.push("PLAN\n-Control de constantes.\n-Manejo del dolor.");

  const ev = [];
  for (const item of evolution) {
    if (!state.evolution[item.id]?.checked) continue;
    const val = clean(state.evolution[item.id]?.value);
    if (item.field) ev.push(`${item.text} ${val || "____"}${item.suffix || ""}`);
    else ev.push(item.text);
  }
  if (clean(state.freeEvolution)) ev.push(clean(state.freeEvolution));
  blocks.push(`EVOLUCIÓN${ev.length ? "\n" + ev.join("\n") : ""}`);
  return blocks.join("\n\n");
}

export function validate(state) {
  const errors = [], warnings = [];
  if (!state.gender) errors.push("Selecciona el sexo gramatical para generar el informe definitivo.");
  if (!clean(state.age)) warnings.push("Falta la edad.");
  else if (!Number.isInteger(Number(state.age)) || Number(state.age) < 0 || Number(state.age) > 120) errors.push("La edad debe ser un número entre 0 y 120.");
  if (!state.origin) warnings.push("Falta la procedencia.");
  if (state.origin === "uci" && !clean(state.uciDays)) warnings.push("Indica los días de estancia en UCI.");
  if (!state.admissionDate) warnings.push("Falta la fecha de ingreso.");
  for (const s of assessment) {
    const missing = s.items.filter(i => i.required !== false && ["radio","number"].includes(i.type) && !clean(state.assessment[i.id]));
    if (missing.length) warnings.push(`Revisa ${s.title}: falta ${missing.map(x=>x.label).join(", ")}.`);
  }
  if (state.assessment.eva !== "" && state.assessment.eva !== undefined &&
      (!Number.isInteger(Number(state.assessment.eva)) || Number(state.assessment.eva)<0 || Number(state.assessment.eva)>10)) errors.push("EVA debe ser un número entero entre 0 y 10.");
  for (const item of evolution) {
    if (state.evolution[item.id]?.checked && item.field && !clean(state.evolution[item.id]?.value)) warnings.push(`Completa el campo de ${item.text}`);
  }
  if (state.noRam && clean(state.ramText)) warnings.push("Has marcado NO RAMc y también has introducido una descripción de RAM; revisa la combinación.");
  if (state.noIntolerances && clean(state.intolerancesText)) warnings.push("Has marcado NO INTOLERANCIAS y también has introducido intolerancias; revisa la combinación.");
  return {errors,warnings};
}
