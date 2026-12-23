Plan técnico de HU-01

Qué se crea
src/almacen.js: leerLista y guardarLista, con los datos en datos/lista.json. Si el archivo no existe, la lista está vacía.
src/lista.js: anadirProducto, que decide si un producto se puede añadir.
src/servidor.js: muestra la página y atiende dos rutas, GET /productos y POST /productos.
public/index.html: el campo, el botón «Añadir», el mensaje y la lista.
.gitignore: para no subir la carpeta datos/.
.github/workflows/pruebas.yml: pasa node --test en cada pull request.

Qué se reutiliza
Nada: es la primera historia.

Qué no se añade
Ni librerías, ni usuarios, ni botones de borrar o editar.

Pruebas
Criterios 1, 2 y 3: pruebas de anadirProducto en tests/lista.test.js.
Criterio 4: prueba en tests/servidor.test.js que añade un producto y vuelve a pedir la lista. Usa un archivo temporal, no los datos reales.

## Cómo es la pantalla
- Arriba, el título. Debajo, el campo y el botón en la misma línea; en el móvil, uno debajo del otro.
- El mensaje de error, justo debajo del campo.
- Cada producto, en su propia fila, con una línea fina de separación.