const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { leerLista } = require('./almacen');

const PUERTO = 3000;
const RUTA_PAGINA = path.join(__dirname, '..', 'public', 'index.html');

function responderJson(respuesta, estado, datos) {
  respuesta.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' });
  respuesta.end(JSON.stringify(datos));
}

// Las pruebas pasan su propia ruta de datos para no tocar los reales.
function crearServidor(rutaDatos) {
  return http.createServer((peticion, respuesta) => {
    const ruta = `${peticion.method} ${peticion.url}`;

    if (ruta === 'GET /') {
      const pagina = fs.readFileSync(RUTA_PAGINA);
      respuesta.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      respuesta.end(pagina);
    } else if (ruta === 'GET /productos') {
      responderJson(respuesta, 200, leerLista(rutaDatos));
    } else {
      responderJson(respuesta, 404, { error: 'No encontrado' });
    }
  });
}

if (require.main === module) {
  crearServidor().listen(PUERTO, 'localhost', () => {
    console.log(`Lista de la compra en http://localhost:${PUERTO}`);
  });
}

module.exports = { crearServidor };
