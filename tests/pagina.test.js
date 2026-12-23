const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { setImmediate: esperar } = require('node:timers/promises');

const RUTA_PAGINA = path.join(__dirname, '..', 'public', 'index.html');
const SIN_CONEXION = 'No se ha podido conectar. Inténtalo de nuevo';

// Ejecuta el JavaScript de la página con un navegador simulado:
// solo tiene lo que la página usa, y fetch es el que pasa cada prueba.
async function abrirPagina(fetch) {
  const html = fs.readFileSync(RUTA_PAGINA, 'utf8');
  const codigo = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const elementos = {
    formulario: { addEventListener: (_, funcion) => { elementos.formulario.enviar = funcion; } },
    nombre: { value: '' },
    mensaje: { textContent: '' },
    vacia: { hidden: true },
    lista: { productos: [], replaceChildren: (...hijos) => { elementos.lista.productos = hijos.map((hijo) => hijo.textContent); } },
  };
  const document = {
    getElementById: (id) => elementos[id],
    createElement: () => ({ textContent: '' }),
  };
  vm.runInNewContext(codigo, { document, fetch });
  await esperar();
  return elementos;
}

test('El aviso de lista vacía solo aparece cuando no hay productos', async () => {
  const conProductos = (productos) => async () => ({ ok: true, json: async () => productos });

  assert.equal((await abrirPagina(conProductos([]))).vacia.hidden, false);
  assert.equal((await abrirPagina(conProductos(['Pan']))).vacia.hidden, true);
  assert.equal((await abrirPagina(fallarConexion)).vacia.hidden, true);
});

async function fallarConexion() {
  throw new TypeError('Failed to fetch');
}

test('Criterio 5: si no se puede conectar al cargar la lista, aparece el mensaje', async () => {
  const { mensaje } = await abrirPagina(fallarConexion);

  assert.equal(mensaje.textContent, SIN_CONEXION);
});

test('Criterio 5: si no se puede conectar al añadir, aparece el mensaje y lo escrito se queda', async () => {
  let hayConexion = true;
  const { formulario, nombre, mensaje, lista } = await abrirPagina(async () => {
    if (!hayConexion) {
      return fallarConexion();
    }
    return { ok: true, json: async () => ['Pan'] };
  });
  assert.equal(mensaje.textContent, '');

  hayConexion = false;
  nombre.value = 'Leche';
  await formulario.enviar({ preventDefault() {} });

  assert.equal(mensaje.textContent, SIN_CONEXION);
  assert.equal(nombre.value, 'Leche');
  assert.deepEqual(lista.productos, ['Pan']);
});
