const test = require('node:test');
const assert = require('node:assert/strict');
const { anadirProducto } = require('../src/lista');

test('Criterio 1: el producto se añade al final de la lista', () => {
  assert.deepEqual(anadirProducto(['Pan', 'Huevos'], 'Leche'), {
    lista: ['Pan', 'Huevos', 'Leche'],
  });
});

test('Criterio 2: no se añade un nombre vacío o solo con espacios', () => {
  for (const nombre of ['', '   ']) {
    assert.deepEqual(anadirProducto(['Pan'], nombre), {
      error: 'Escribe el nombre del producto',
    });
  }
});

test('Criterio 3: no se añade un producto repetido, aunque cambien las mayúsculas', () => {
  for (const nombre of ['Pan', 'pAN']) {
    assert.deepEqual(anadirProducto(['Pan'], nombre), {
      error: 'Ese producto ya está en la lista',
    });
  }
});

test('Criterio 3: no se añade un producto repetido, aunque cambien las tildes', () => {
  assert.deepEqual(anadirProducto(['Limón'], 'Limon'), {
    error: 'Ese producto ya está en la lista',
  });
  assert.deepEqual(anadirProducto(['Limon'], 'Limón'), {
    error: 'Ese producto ya está en la lista',
  });
});

test('Criterio 3: no se añade un producto repetido, aunque cambien los espacios de los extremos', () => {
  assert.deepEqual(anadirProducto(['Pan'], '  Pan  '), {
    error: 'Ese producto ya está en la lista',
  });
});

test('Criterio 3: la ñ es distinta de la n, así que «caña» y «cana» se pueden añadir', () => {
  assert.deepEqual(anadirProducto(['caña'], 'cana'), { lista: ['caña', 'cana'] });
  assert.deepEqual(anadirProducto(['cana'], 'caña'), { lista: ['cana', 'caña'] });
});
