Reglas para la IA en este proyecto

Qué es
Una lista de la compra que se usa desde el navegador.

Tecnologías
Servidor: Node.js 26, sin librerías.
Página: un solo archivo HTML con su JavaScript.
Datos: un archivo JSON.

Dónde va cada cosa
src/lista.js: las reglas de la lista.
src/almacen.js: leer y guardar la lista en el archivo.
src/servidor.js: las rutas que usa la página.
public/index.html: la página.
tests/: las pruebas.

Normas
No añadas librerías.
Escribe nombres, mensajes y comentarios en español.
Haz solo lo que se pide. No añadas funciones extra.
Al terminar, dime qué has decidido tú que no estuviera en la historia ni en el plan
Cada criterio de aceptación necesita al menos una prueba automática.
En la página, muestra lo que escribe el usuario con textContent, nunca con innerHTML.
Todas las pantallas deben seguir docs/estilo.md.

Comandos
Pasar las pruebas: node --test
Arrancar la aplicación: node src/servidor.js, en http://localhost:3000