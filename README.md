# Wiki Ball

Wiki Ball es una aplicación web desarrollada con React que consume la API pública de Dragon Ball para mostrar información de los personajes de la franquicia.

La aplicación permite navegar entre páginas de personajes, realizar búsquedas globales y guardar personajes favoritos para acceder rápidamente a ellos.

## Características

* Consumo de la API de Dragon Ball.
* Visualización de personajes mediante tarjetas.
* Paginación utilizando los enlaces proporcionados por la API.
* Búsqueda global entre todos los personajes disponibles.
* Sistema de favoritos.
* Posibilidad de agregar y eliminar favoritos con un solo clic.
* Identificación visual de personajes marcados como favoritos.
* Diseño responsive basado en CSS Grid.
* Código organizado mediante Custom Hooks y Componentes.

## Tecnologías utilizadas

* React
* JavaScript (ES6+)
* CSS3
* Fetch API
* Dragon Ball API

## Estructura del proyecto

```text
src/
│
├── componentes/
│   └── CharacterCard.jsx
│
├── hooks/
│   ├── useCharacters.jsx
│   ├── useSearch.jsx
│   └── useFavorites.jsx
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Componentes

### CharacterCard

Componente encargado de mostrar la información visual de cada personaje.

Información mostrada:

* Imagen
* Nombre
* Raza

Además permite agregar o eliminar personajes de favoritos mediante un clic sobre la tarjeta.

## Custom Hooks

### useCharacters

Hook encargado de toda la lógica relacionada con la API.

Responsabilidades:

* Obtener personajes de la API.
* Gestionar la paginación.
* Obtener todos los personajes para las búsquedas globales.
* Administrar los estados de navegación.

Estados principales:

```javascript
data
allCharacters
nextPage
previousPage
url
```

### useSearch

Hook encargado de la búsqueda de personajes.

Responsabilidades:

* Gestionar el texto ingresado por el usuario.
* Filtrar personajes por nombre.
* Devolver resultados filtrados.

Estados principales:

```javascript
busqueda
personajesFiltrados
```

### useFavorites

Hook encargado de administrar los favoritos.

Responsabilidades:

* Guardar personajes favoritos.
* Evitar duplicados.
* Eliminar favoritos al volver a seleccionar una tarjeta.

Estados principales:

```javascript
favoritos
```

Funciones:

```javascript
agregarFavorito()
```

## Funcionamiento de la búsqueda

La API entrega personajes paginados de 10 en 10.

Para permitir una búsqueda global se realiza una segunda petición que obtiene todos los personajes disponibles:

```javascript
https://dragonball-api.com/api/characters?limit=1000
```

Esto permite buscar personajes incluso si no están visibles en la página actual.

## Sistema de favoritos

El sistema utiliza un array de objetos para almacenar los personajes seleccionados.

Al hacer clic sobre una tarjeta:

* Si el personaje no existe en favoritos, se agrega.
* Si el personaje ya existe, se elimina.

La verificación se realiza utilizando:

```javascript
Array.prototype.some()
```

y la eliminación mediante:

```javascript
Array.prototype.filter()
```

## Paginación

La navegación utiliza los enlaces proporcionados por la propia API:

```json
{
  "first": "...",
  "previous": "...",
  "next": "...",
  "last": "..."
}
```

Los botones Anterior y Siguiente actualizan la URL utilizada por el hook y disparan una nueva consulta.

## Diseño

El diseño está inspirado en una wiki de Dragon Ball.

Características visuales:

* Paleta de colores basada en los tonos naranja y azul característicos de Goku.
* Tarjetas con efecto hover.
* Distribución mediante CSS Grid.
* Indicador visual para personajes favoritos.
* Diseño adaptable a distintos tamaños de pantalla.

## API utilizada

Dragon Ball API

https://dragonball-api.com

## Autor

Proyecto desarrollado como práctica de React utilizando Hooks, Custom Hooks, consumo de APIs y manejo de estados.
