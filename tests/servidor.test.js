const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { crearServidor } = require('../src/servidor');

test('Al principio la lista está vacía', async (t) => {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'lista-compra-'));
  const servidor = crearServidor(path.join(carpeta, 'lista.json'));
  t.after(() => {
    servidor.close();
    servidor.closeAllConnections();
    fs.rmSync(carpeta, { recursive: true });
  });
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');

  const respuesta = await fetch(`http://127.0.0.1:${servidor.address().port}/productos`);
  assert.equal(respuesta.status, 200);
  assert.deepEqual(await respuesta.json(), []);
});
