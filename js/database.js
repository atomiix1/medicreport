import {db, ref, onValue, set} from "./firebase.js";

const configRef = ref(db, "config");

export async function loadConfig() {
  return new Promise((resolve, reject) => {
    const unsubscribe = onValue(configRef, (snapshot) => {
      if (snapshot.exists()) {
        resolve(snapshot.val());
      } else {
        // Crear estructura inicial si no existe
        const initialConfig = {
          general: {
            age: 35,
            gender: "M"
          },
          symptoms: [
            {id: "1", name: "Fiebre", description: "Temperatura elevada"},
            {id: "2", name: "Tos", description: "Tos seca"},
            {id: "3", name: "Dolor de cabeza", description: "Cefalea"}
          ],
          template: "Paciente de {{age}} años con los siguientes síntomas:\n{{symptoms}}\nFecha: {{date}}"
        };
        set(configRef, initialConfig).then(() => resolve(initialConfig)).catch(reject);
      }
      unsubscribe();
    }, reject);
  });
}

export function saveConfig(config) {
  return set(configRef, config);
}

export function subscribeToConfig(callback) {
  return onValue(configRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    }
  });
}
