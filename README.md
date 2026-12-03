# Generador de evolutivos de enfermería

Primera versión funcional en HTML, CSS y JavaScript nativo.

## Ejecutar
Abre `index.html` en un navegador moderno. Si el navegador bloquea los módulos ES al abrir archivos locales, ejecuta un servidor estático desde esta carpeta, por ejemplo:

```bash
python -m http.server 8000
```

Y abre `http://localhost:8000`.

## Notas
- No utiliza backend, Firebase, cookies ni almacenamiento persistente.
- Los datos solo viven en la memoria de la página.
- El texto generado es determinista; no usa IA ni añade valoración clínica.
- La vista previa debe revisarse antes de copiarse al sistema hospitalario.
- Las selecciones de evolución comienzan desmarcadas.
- La salida es texto plano. La conservación de estilos al pegar dependerá del sistema de destino.
- Antes de uso real, validar el texto final con personal clínico y contrastarlo con la plantilla institucional.
