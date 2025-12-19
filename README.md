# Mi Tienda

> Pequeño sitio estático de ejemplo (portafolio) que muestra un catálogo de productos y un carrito de compras.

**Resumen:** Este proyecto es una página web estática que utiliza HTML, CSS y JavaScript (con jQuery) para renderizar productos, manejar interacciones y persistir un carrito de compras en el navegador.

**Tecnologías usadas**

- **HTML5:** Estructura de las páginas (`index.html`, `product.html`, `cart.html`).
- **CSS3:** Estilos personalizados en `assets/css/styles.css` y uso de **Bootstrap 5** (vía CDN) para diseño responsive y utilidades.
- **JavaScript (ES6):** Lógica de la aplicación y manipulación del DOM.
- **jQuery 3.6:** Biblioteca usada para toda la manipulación del DOM, delegación de eventos y renderizado dinámico; el archivo principal es `assets/js/main.js`.
- **localStorage:** Persistencia del carrito en el navegador (clave `cart`).
- **Bootstrap (CDN):** Se usa la versión 5.3 desde CDN para estilos y componentes JS (bundle).

**Estructura de archivos relevante**

- `index.html` : página principal con el listado de productos.
- `product.html` : página de detalle de producto (usa `?id=` en la URL).
- `cart.html` : página del carrito con edición de cantidades y eliminación.
- `assets/css/styles.css` : estilos personalizados.
- `assets/js/main.js` : entrada JS que contiene los productos de ejemplo y toda la lógica (render, eventos, persistencia).
- `assets/imgs/` : imágenes usadas en el catálogo.

**Comportamiento principal**

- El catálogo se genera dinámicamente en el cliente a partir de un arreglo de productos definido en `assets/js/main.js`.
- Al pulsar "Agregar al Carrito" se guarda una entrada en `localStorage` y se actualiza el contador de carrito (`#cart-count`).
- La página de `cart.html` permite cambiar cantidades y eliminar productos; los cambios se sincronizan con `localStorage`.
