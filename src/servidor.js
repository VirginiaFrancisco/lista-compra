const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { leerLista, guardarLista } = require('./almacen');
const { anadirProducto } = require('./lista');

const PUERTO = 3000;
const RUTA_PAGINA = path.join(__dirname, '..', 'public', 'index.html');

function responderJson(respuesta, estado, datos) {
  respuesta.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' });
  respuesta.end(JSON.stringify(datos));
}

async function leerCuerpo(peticion) {
  const trozos = [];
  for await (const trozo of peticion) {
    trozos.push(trozo);
  }
  return Buffer.concat(trozos).toString('utf8');
}

async function atender(peticion, respuesta, rutaDatos) {
  const ruta = `${peticion.method} ${peticion.url}`;

  if (ruta === 'GET /') {
    const pagina = fs.readFileSync(RUTA_PAGINA);
    respuesta.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    respuesta.end(pagina);
  } else if (ruta === 'GET /productos') {
    responderJson(respuesta, 200, leerLista(rutaDatos));
  } else if (ruta === 'POST /productos') {
    const { nombre } = JSON.parse(await leerCuerpo(peticion));
    const { lista, error } = anadirProducto(leerLista(rutaDatos), nombre);
    if (error) {
      responderJson(respuesta, 400, { error });
      return;
    }
    guardarLista(lista, rutaDatos);
    responderJson(respuesta, 201, lista);
  } else {
    responderJson(respuesta, 404, { error: 'No encontrado' });
  }
}

// Las pruebas pasan su propia ruta de datos para no tocar los reales.
function crearServidor(rutaDatos) {
  return http.createServer((peticion, respuesta) => {
    // Sin este catch, una petición mal formada pararía el servidor.
    atender(peticion, respuesta, rutaDatos).catch((error) => {
      console.error(error);
      responderJson(respuesta, 500, { error: 'Ha ocurrido un error en el servidor' });
    });
  });
}

if (require.main === module) {
  crearServidor().listen(PUERTO, 'localhost', () => {
    console.log(`Lista de la compra en http://localhost:${PUERTO}`);
  });
}

module.exports = { crearServidor };
