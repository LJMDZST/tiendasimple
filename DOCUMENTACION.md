# Trabajo Práctico N° 1 

Se construirá un proyecto de sitio web parcial ( solo frontend ).

## Proyecto : TiendaSimple

El objetivo es diseñar una SPA de un catálogo de productos con al menos dos páginas:
* Catálogo : donde se mostraran los productos disponibles.
* Detalle de producto: donde se muestra para un producto deseado su información.

## Casos de uso

### CU 1 - Ingreso al sitio

| Actor |
|-------|
|Usuario desconocido|

| Curso Normal |
|--------------|
|1. El Actor ingresa al sitio web. ( URL : host/tiendasimple/) |
|2. Se muestra en pantalla:<br>* Cabecera con <br> * Título del sitio <br>  * Barra de Navegación <br> * Contenido ( páginas de la SPA )<br>  * Por defecto el CatálogoDeProductos ( Ver Anexo ) <br> * Pié de página <br> * Desarrollador del sitio |
|3. El CU Finaliza|

### CU 2 - Selección de producto 

| Actor |
|-------|
|Usuario desconocido|

| Pre-condicion |
|-------|
|El actor tiene que haber ingresado al sitio y ver el catálogo|

| Curso Normal |
|--------------|
|1. El Actor selecciona un Producto del CatálogoDeProductos |
|2. Se redirige a la página Producto  |
|3. muestra en pantalla la VistaDeProducto (Ver Anexo)|
|3. El CU Finaliza |

### Anexo

| VistaDeProducto |
|-----------------|
| Imagen  |
| Categoria |
| Descripción Breve |
| Descripción Completa |
| Precio por unidad |

| CatalogoDeProductos |
|-----------------|
| Grilla de Cards de producto |
