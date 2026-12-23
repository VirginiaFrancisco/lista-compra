// Devuelve una lista nueva con el producto al final.
function anadirProducto(lista, nombre) {
  return [...lista, nombre];
}

module.exports = { anadirProducto };
