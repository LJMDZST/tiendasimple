# Universidad Nacional del Litoral

## Factultad de Ingeniería y Ciencias Hídricas

### Tecnicatura en Informática Aplicacda al Diseño Multimedia y de Sitios Web

---

## Trabajo Práctico Integrador

### Proyecto : TiendaSimple

Diseñar una SPA de un catálogo de productos con al menos dos páginas:
* Catálogo : donde se mostraran los productos disponibles.
* Detalle de producto: donde se muestra para un producto deseado su información.


## Trabajo Práctico N° 1 

Aplicación web SPA implementada en Node.js con herramienta de construcción Vite y librería de renderizado React.

Páginas :

* /catalogo , muestra la lista de productos en forma de grilla.
* /detalle , muestra el detalle del producto con su ID , imágen y descripción completa + precio y categorías

#### Código de la aplicación

Ver código en ./tiendasimple

## Trabajo Práctico N° 2 


API REST implementada en Node.js + Framework Express.


Se configura Dockerfile para la api, el pipeline CI de despliegue, y los entornos de publicación tanto para el frontend como el backend.

#### Código de la API

Ver código en ./tiendasimple-api

### Repositorio

Repositorio del proyecto en [https://github.com/LJMDZST/tiendasimple](https://github.com/LJMDZST/tiendasimple)

### Tablero Kanban

Tablero implementado en [https://github.com/users/LJMDZST/projects/1](https://github.com/users/LJMDZST/projects/1)

### Frontend 

Despliegue configurado en [https://vercel.com/](https://vercel.com/)

#### URL de Aplicación

* [https://tiendasimple-dun.vercel.app](https://tiendasimple-dun.vercel.app)

### Backend

Endpoints:

* GET /productos , obtiene el listado de todos productos
    * _Ver documentación en openapi.yaml_

Despliegue configurado en [https://render.com/](https://render.com/)


#### URL de la API

* [https://tiendasimple-api-50jv.onrender.com](https://tiendasimple-api-50jv.onrender.com)

    * Healtcheck : [https://tiendasimple-api-50jv.onrender.com/tiendasimple/api/v1/health](https://tiendasimple-api-50jv.onrender.com/tiendasimple/api/v1/health)