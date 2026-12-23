const fs = require('node:fs');
const path = require('node:path');

const RUTA_DATOS = path.join(__dirname, '..', 'datos', 'lista.json');

function leerLista(ruta = RUTA_DATOS) {
  // Si el archivo todavía no existe, la lista está vacía.
  if (!fs.existsSync(ruta)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(ruta, 'utf8'));
}

function guardarLista(lista, ruta = RUTA_DATOS) {
  fs.mkdirSync(path.dirname(ruta), { recursive: true });
  fs.writeFileSync(ruta, JSON.stringify(lista, null, 2));
}

module.exports = { leerLista, guardarLista };
