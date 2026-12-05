# RestoReserve — Grupo 10 (DAW)

Sitio web de un restaurante en Santiago de los Caballeros (República Dominicana) que permite ver el menú, conocer los tipos de comida y solicitar una reserva de mesa en línea.

Está hecho con **HTML, CSS y JavaScript puro**, sin frameworks ni servidor.

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Portada: bienvenida, galería y formulario de contacto |
| `Nosotros.html`, `servicios.html`, `Proyectos.html` | Información del restaurante |
| `Menu.html` | Menú de platos con buscador y filtro por categoría |
| `Comidas.html` | Tipos de cocina con filtro |
| `formulario.html` | Formulario para reservar mesa |
| `styles.css` | Estilos de todo el sitio |

## Estructura JavaScript

### `validaciones.js`
Funciones que comprueban los datos del formulario de reserva (`formulario.html`). No modifican la página: cada una recibe un valor y devuelve `""` si es correcto o un mensaje de error si no lo es.

| Función | Qué comprueba |
|---|---|
| `estaVacio(valor)` | Campo vacío o con solo espacios |
| `validarNombre(valor)` | Obligatorio, mínimo 3 caracteres |
| `validarTelefono(valor)` | Obligatorio, mínimo 10 dígitos |
| `validarCorreo(valor)` | Obligatorio y con formato `usuario@dominio.ext` |
| `validarFecha(valor)` | Obligatoria, hoy o una fecha posterior |
| `validarHora(valor)` | Dentro del horario: 12:00–17:00 o 19:00–23:59 |
| `validarSeleccion(valor, mensaje)` | Que se haya elegido una opción en un `<select>` |
| `validarReserva(datos)` | Valida todos los campos y devuelve un objeto con el error de cada uno |
| `reservaValida(errores)` | `true` si ningún campo tiene error |

Se carga en `formulario.html` **antes** que `reservas.js`, que usa estas funciones para mostrar los errores en pantalla.

### `app.js` *(pendiente)*
Lógica principal del sitio: cálculos y funciones propias de la temática del restaurante, y el registro de eventos con `addEventListener` (clics de botones, envío de formularios e interacciones en `index.html`).

### `storage.js` *(pendiente)*
Guardado y lectura de datos con `localStorage`, para que la información (por ejemplo, las reservas) no se pierda al recargar la página.

### Otros scripts

| Archivo | Función |
|---|---|
| `reservas.js` | Valida el formulario de reserva al enviarlo y muestra los errores o la confirmación |
| `eventos.js` | Eventos de `index.html`: navegación, formulario de contacto, visor de imágenes y botón para subir |
| `menu.js` | Genera las tarjetas del menú y aplica el buscador y el filtro |
| `comidas.js` | Filtra los tipos de comida en `Comidas.html` |

## Cómo usarlo

Abre `index.html` en el navegador. No hace falta instalar nada.
