# Trabajo Práctico N° 2 - Programación III

Repositorio para el Trabajo Práctico 2. El objetivo de este proyecto es poner en práctica los temas vistos en clase: estructura HTML, diseño con el modelo de caja en CSS y lógica básica con JavaScript (eventos, manipulación del DOM y métodos de arreglos). Todo fue hecho sin usar formularios ni librerías externas.

## Estructura del sitio

El trabajo está compuesto por 3 páginas conectadas entre sí mediante enlaces:

1. **Inicio - Menú de Meriendas (index.html):** 
   Muestra una lista de meriendas generada dinámicamente desde JavaScript usando el método `forEach`. Además, tiene un botón que calcula y muestra la cantidad total de elementos en el arreglo.

2. **Tarjetas Destacadas (destacados.html):** 
   Contiene un grupo de tarjetas de películas. Al hacer clic en cualquier tarjeta, esta cambia su estilo visual para marcarse como "seleccionada" (usando `classList.toggle`). También incluye un contador en vivo que indica cuántas tarjetas están activas en ese momento.

3. **Listado y Filtros (listado.html):** 
   Muestra un inventario de elementos. Contiene botones que permiten ver todos los elementos o filtrarlos para mostrar únicamente los que son de la categoría "frutas". Para esto apliqué el método `filter` de los arreglos.

## Conceptos aplicados

Para armar las páginas utilicé estrictamente lo que aprendimos en los apuntes:
- **CSS:** Estilos globales usando variables para mi paleta de colores. Toda la estructura y el centrado de la página se hizo utilizando el modelo de caja (`margin`, `padding`, `border`, `width`, `box-sizing`), sin usar herramientas avanzadas como Flexbox o Grid.
- **JavaScript:** Uso de variables (`let` y `const`), funciones, eventos de clic (`addEventListener`), y creación de elementos en el HTML desde el código (`createElement` y `appendChild`).

## Visualización del proyecto

El proyecto está publicado a través de GitHub Pages para que se pueda ver funcionando directamente desde el navegador. 
