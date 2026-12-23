const test = require('node:test');
const assert = require('node:assert/strict');
const { anadirProducto } = require('../src/lista');

test('Criterio 1: el producto se añade al final de la lista', () => {
  assert.deepEqual(anadirProducto(['Pan', 'Huevos'], 'Leche'), ['Pan', 'Huevos', 'Leche']);
});
