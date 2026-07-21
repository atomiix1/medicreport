import {loadConfig, saveConfig, subscribeToConfig} from "./database.js";

let config = null;
let selectedSymptoms = {};

async function init() {
  try {
    config = await loadConfig();
    subscribeToConfig((updatedConfig) => {
      config = updatedConfig;
      render();
    });
    render();
  } catch (err) {
    console.error("Error loading config:", err);
    alert("Error cargando la configuración: " + err.message);
  }
}

function render() {
  if (!config) return;
  renderForm();
  renderSymptomsList();
  renderEditor();
  updateReport();
}

function renderForm() {
  const form = document.getElementById("form");
  form.innerHTML = `
    <div class="form-group">
      <label>Edad:</label>
      <input type="number" id="ageInput" value="${config.general.age}" min="0" max="150">
    </div>
    <div class="form-group">
      <label>Género:</label>
      <select id="genderInput">
        <option value="M" ${config.general.gender === 'M' ? 'selected' : ''}>Masculino</option>
        <option value="F" ${config.general.gender === 'F' ? 'selected' : ''}>Femenino</option>
        <option value="O" ${config.general.gender === 'O' ? 'selected' : ''}>Otro</option>
      </select>
    </div>
  `;
  
  document.getElementById("ageInput").addEventListener("change", (e) => {
    config.general.age = parseInt(e.target.value);
    updateReport();
  });
  
  document.getElementById("genderInput").addEventListener("change", (e) => {
    config.general.gender = e.target.value;
    updateReport();
  });
}

function renderSymptomsList() {
  const form = document.getElementById("form");
  form.innerHTML += `<h3>Síntomas</h3>`;
  
  config.symptoms.forEach(symptom => {
    const div = document.createElement("div");
    div.className = "symptom-item";
    const isChecked = selectedSymptoms[symptom.id] || false;
    div.innerHTML = `
      <label>
        <input type="checkbox" class="symptom-checkbox" data-id="${symptom.id}" ${isChecked ? 'checked' : ''}>
        ${symptom.name}
      </label>
    `;
    
    div.querySelector(".symptom-checkbox").addEventListener("change", (e) => {
      selectedSymptoms[symptom.id] = e.target.checked;
      updateReport();
    });
    
    form.appendChild(div);
  });
}

function renderEditor() {
  const editor = document.getElementById("editor");
  editor.innerHTML = `
    <table class="symptoms-table">
      <tr>
        <th>Nombre</th>
        <th>Descripción</th>
        <th>Acciones</th>
      </tr>
      ${config.symptoms.map((s, i) => `
        <tr>
          <td><input type="text" class="symptom-name" data-id="${s.id}" value="${s.name}"></td>
          <td><input type="text" class="symptom-desc" data-id="${s.id}" value="${s.description}"></td>
          <td><button class="btn-delete" data-index="${i}">🗑️ Eliminar</button></td>
        </tr>
      `).join('')}
    </table>
  `;
  
  // Event listeners para editar síntomas
  editor.querySelectorAll(".symptom-name").forEach(input => {
    input.addEventListener("change", (e) => {
      const symptom = config.symptoms.find(s => s.id === e.target.dataset.id);
      if (symptom) {
        symptom.name = e.target.value;
      }
    });
  });
  
  editor.querySelectorAll(".symptom-desc").forEach(input => {
    input.addEventListener("change", (e) => {
      const symptom = config.symptoms.find(s => s.id === e.target.dataset.id);
      if (symptom) {
        symptom.description = e.target.value;
      }
    });
  });
  
  editor.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.target.dataset.index);
      const symptomId = config.symptoms[index].id;
      if (confirm("¿Eliminar este síntoma?")) {
        config.symptoms.splice(index, 1);
        delete selectedSymptoms[symptomId];
        render();
        saveConfig(config);
      }
    });
  });
}

function updateReport() {
  let report = config.template
    .replace("{{age}}", config.general.age)
    .replace("{{date}}", new Date().toLocaleDateString('es-ES'));
  
  const selectedList = config.symptoms
    .filter(s => selectedSymptoms[s.id])
    .map(s => `- ${s.name}: ${s.description}`)
    .join("\n");
  
  report = report.replace("{{symptoms}}", selectedList || "Sin síntomas seleccionados");
  
  document.getElementById("report").value = report;
}

// Event listeners para botones
document.getElementById("addSymptom").addEventListener("click", () => {
  if (!config) {
    alert("⏳ Esperando cargar la configuración...");
    return;
  }
  const name = prompt("Nombre del nuevo síntoma:");
  if (!name) return;
  
  const description = prompt("Descripción del síntoma:");
  if (!description) return;
  
  config.symptoms.push({
    id: "symptom_" + Date.now(),
    name: name,
    description: description || ""
  });
  
  render();
  saveConfig(config);
});

document.getElementById("save").addEventListener("click", async () => {
  if (!config) {
    alert("⏳ Esperando cargar la configuración...");
    return;
  }
  try {
    await saveConfig(config);
    alert("✓ Cambios guardados correctamente");
  } catch (err) {
    console.error("Error guardando:", err);
    alert("Error al guardar: " + err.message);
  }
});

init();
