const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { crearServidor } = require('../src/servidor');

function crearRutaTemporal(t) {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'lista-compra-'));
  t.after(() => fs.rmSync(carpeta, { recursive: true }));
  return path.join(carpeta, 'lista.json');
}

// Arranca un servidor en un puerto libre y devuelve la dirección de los productos.
async function arrancar(t, rutaDatos) {
  const servidor = crearServidor(rutaDatos);
  t.after(() => {
    servidor.close();
    servidor.closeAllConnections();
  });
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  return `http://127.0.0.1:${servidor.address().port}/productos`;
}

function anadir(direccion, nombre) {
  return fetch(direccion, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre }),
  });
}

test('Al principio la lista está vacía', async (t) => {
  const direccion = await arrancar(t, crearRutaTemporal(t));

  const respuesta = await fetch(direccion);
  assert.equal(respuesta.status, 200);
  assert.deepEqual(await respuesta.json(), []);
});

test('Criterio 1: al añadir un producto, la respuesta lo trae al final de la lista', async (t) => {
  const direccion = await arrancar(t, crearRutaTemporal(t));

  await anadir(direccion, 'Pan');
  const respuesta = await anadir(direccion, 'Leche');
  assert.equal(respuesta.status, 201);
  assert.deepEqual(await respuesta.json(), ['Pan', 'Leche']);
});

test('Criterio 4: los productos siguen ahí al volver a pedir la lista', async (t) => {
  const rutaDatos = crearRutaTemporal(t);
  const direccion = await arrancar(t, rutaDatos);
  await anadir(direccion, 'Pan');
  await anadir(direccion, 'Leche');

  const respuesta = await fetch(direccion);
  assert.deepEqual(await respuesta.json(), ['Pan', 'Leche']);

  // Otro servidor con el mismo archivo también los encuentra.
  const otraDireccion = await arrancar(t, rutaDatos);
  const otraRespuesta = await fetch(otraDireccion);
  assert.deepEqual(await otraRespuesta.json(), ['Pan', 'Leche']);
});
