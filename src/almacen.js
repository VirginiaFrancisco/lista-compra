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

module.exports = { leerLista };
