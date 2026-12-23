// Deja el nombre sin mayúsculas, tildes ni espacios en los extremos, para comparar.
// Solo quita la tilde (\u0301), así que la ñ sigue siendo distinta de la n.
function normalizar(nombre) {
  return nombre.trim().toLowerCase().normalize('NFD').replaceAll('\u0301', '');
}

// Decide si un producto se puede añadir.
// Devuelve { lista } con el producto al final, o { error } con el mensaje.
function anadirProducto(lista, nombre) {
  const producto = nombre.trim();

  if (producto === '') {
    return { error: 'Escribe el nombre del producto' };
  }

  if (lista.some((existente) => normalizar(existente) === normalizar(producto))) {
    return { error: 'Ese producto ya está en la lista' };
  }

  return { lista: [...lista, producto] };
}

module.exports = { anadirProducto };
