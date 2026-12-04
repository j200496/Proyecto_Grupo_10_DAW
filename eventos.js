/* ==========================================================
   eventos.js — Manejo de eventos de index.html (RestoReserve)
   Todo se registra con addEventListener, sin onclick en el HTML.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Referencias al DOM ---------- */
    const formulario   = document.getElementById("contacto");
    const campoNombre  = document.getElementById("nombre");
    const campoCorreo  = document.getElementById("correo");
    const campoMensaje = document.getElementById("mensaje");
    const enlaceInfo   = document.querySelector(".info-adicional a");
    const imagenes     = document.querySelectorAll(".galeria img");
    const enlacesNav   = document.querySelectorAll("nav ul li a");

    const MAX_MENSAJE = 300;
    const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


    /* ==========================================================
       1. NAVEGACIÓN: marcar la página actual al cargar
          y reaccionar a los clics en el menú
       ========================================================== */
    const paginaActual = location.pathname.split("/").pop().toLowerCase() || "index.html";

    enlacesNav.forEach(function (enlace) {
        const destino = enlace.getAttribute("href").toLowerCase();

        if (destino.charAt(0) === "#") {
            return;
        }

        const archivo = destino.split("/").pop();

        if (archivo === paginaActual) {
            enlace.setAttribute("aria-current", "page");
        }

        enlace.addEventListener("click", function () {
            enlacesNav.forEach(function (e) { e.removeAttribute("aria-current"); });
            enlace.setAttribute("aria-current", "page");
        });
    });


    /* ==========================================================
       2. BOTÓN "Solicitar información":
          desplaza suavemente al formulario y enfoca el primer campo
       ========================================================== */
    if (enlaceInfo && formulario) {
        enlaceInfo.addEventListener("click", function (evento) {
            evento.preventDefault();
            formulario.scrollIntoView({ behavior: "smooth", block: "center" });

            // Esperamos a que termine el scroll para enfocar
            setTimeout(function () { campoNombre.focus(); }, 500);
        });
    }


    /* ==========================================================
       3. FORMULARIO DE CONTACTO
       ========================================================== */
    if (formulario) {

        // Mensaje de estado (éxito) debajo del botón
        const estado = document.createElement("p");
        estado.className = "mensaje-estado";
        estado.setAttribute("role", "status");
        estado.setAttribute("aria-live", "polite");
        estado.hidden = true;
        formulario.appendChild(estado);

        // Contador de caracteres para el mensaje
        const contador = document.createElement("small");
        contador.className = "contador-caracteres";
        contador.textContent = "0 / " + MAX_MENSAJE;
        campoMensaje.insertAdjacentElement("afterend", contador);
        campoMensaje.setAttribute("maxlength", MAX_MENSAJE);

        /* --- Utilidades de error --- */
        function obtenerCajaError(campo) {
            let caja = campo.parentElement.querySelector(".error-msg");
            if (!caja) {
                caja = document.createElement("small");
                caja.className = "error-msg";
                caja.setAttribute("role", "alert");
                campo.parentElement.appendChild(caja);
            }
            return caja;
        }

        function mostrarError(campo, texto) {
            campo.classList.add("campo-invalido");
            campo.setAttribute("aria-invalid", "true");
            obtenerCajaError(campo).textContent = texto;
        }

        function limpiarError(campo) {
            campo.classList.remove("campo-invalido");
            campo.removeAttribute("aria-invalid");
            const caja = campo.parentElement.querySelector(".error-msg");
            if (caja) caja.textContent = "";
        }

        /* --- Validaciones individuales --- */
        function validarNombre() {
            const valor = campoNombre.value.trim();
            if (valor.length < 3) {
                mostrarError(campoNombre, "Escribe tu nombre completo (mínimo 3 caracteres).");
                return false;
            }
            limpiarError(campoNombre);
            return true;
        }

        function validarCorreo() {
            const valor = campoCorreo.value.trim();
            if (!REGEX_CORREO.test(valor)) {
                mostrarError(campoCorreo, "Introduce un correo válido, por ejemplo nombre@dominio.com.");
                return false;
            }
            limpiarError(campoCorreo);
            return true;
        }

        function validarMensaje() {
            const valor = campoMensaje.value.trim();
            if (valor.length < 10) {
                mostrarError(campoMensaje, "El mensaje debe tener al menos 10 caracteres.");
                return false;
            }
            limpiarError(campoMensaje);
            return true;
        }

        /* --- Eventos en tiempo real --- */
        // "blur": valida cuando el usuario sale del campo
        campoNombre.addEventListener("blur", validarNombre);
        campoCorreo.addEventListener("blur", validarCorreo);
        campoMensaje.addEventListener("blur", validarMensaje);

        // "input": quita el error mientras el usuario corrige
        [campoNombre, campoCorreo, campoMensaje].forEach(function (campo) {
            campo.addEventListener("input", function () {
                if (campo.classList.contains("campo-invalido")) {
                    limpiarError(campo);
                }
                estado.hidden = true;
            });
        });

        // Contador de caracteres
        campoMensaje.addEventListener("input", function () {
            const largo = campoMensaje.value.length;
            contador.textContent = largo + " / " + MAX_MENSAJE;
            contador.classList.toggle("contador-limite", largo >= MAX_MENSAJE - 20);
        });

        /* --- Evento SUBMIT --- */
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault(); // evita que la página se recargue

            // Ejecutamos todas las validaciones (sin cortocircuito)
            const resultados = [validarNombre(), validarCorreo(), validarMensaje()];
            const todoValido = resultados.every(Boolean);

            if (!todoValido) {
                // Enfoca el primer campo con error
                const primerError = formulario.querySelector(".campo-invalido");
                if (primerError) primerError.focus();
                estado.hidden = true;
                return;
            }

            // Datos listos para enviar (aquí iría el fetch a un servidor)
            const datos = {
                nombre:  campoNombre.value.trim(),
                correo:  campoCorreo.value.trim(),
                mensaje: campoMensaje.value.trim()
            };
            console.log("Mensaje de contacto:", datos);

            estado.textContent = "¡Gracias, " + datos.nombre.split(" ")[0] +
                                 "! Hemos recibido tu mensaje y te responderemos pronto.";
            estado.hidden = false;

            formulario.reset();
            contador.textContent = "0 / " + MAX_MENSAJE;
            contador.classList.remove("contador-limite");
        });

        // Evento RESET: limpia errores y mensajes
        formulario.addEventListener("reset", function () {
            [campoNombre, campoCorreo, campoMensaje].forEach(limpiarError);
            contador.textContent = "0 / " + MAX_MENSAJE;
        });
    }


    /* ==========================================================
       4. GALERÍA: clic en una imagen abre un visor (lightbox)
          Se cierra con clic fuera, clic en la X o tecla Escape
       ========================================================== */
    if (imagenes.length > 0) {

        const visor = document.createElement("div");
        visor.className = "visor";
        visor.hidden = true;
        visor.setAttribute("role", "dialog");
        visor.setAttribute("aria-modal", "true");
        visor.setAttribute("aria-label", "Imagen ampliada");
        visor.innerHTML =
            '<button type="button" class="visor-cerrar" aria-label="Cerrar">&times;</button>' +
            '<img class="visor-img" alt="">';
        document.body.appendChild(visor);

        const visorImg    = visor.querySelector(".visor-img");
        const botonCerrar = visor.querySelector(".visor-cerrar");

        function abrirVisor(origen) {
            visorImg.src = origen.src;
            visorImg.alt = origen.alt || "Imagen del restaurante";
            visor.hidden = false;
            document.body.style.overflow = "hidden";
            botonCerrar.focus();
        }

        function cerrarVisor() {
            visor.hidden = true;
            document.body.style.overflow = "";
        }

        imagenes.forEach(function (img) {
            img.style.cursor = "zoom-in";
            img.addEventListener("click", function () { abrirVisor(img); });
        });

        botonCerrar.addEventListener("click", cerrarVisor);

        visor.addEventListener("click", function (evento) {
            // Solo cierra si se hizo clic en el fondo, no en la imagen
            if (evento.target === visor) cerrarVisor();
        });

        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && !visor.hidden) cerrarVisor();
        });
    }


    /* ==========================================================
       5. BOTÓN "Volver arriba" (aparece al hacer scroll)
       ========================================================== */
    const botonSubir = document.createElement("button");
    botonSubir.type = "button";
    botonSubir.className = "btn-subir";
    botonSubir.setAttribute("aria-label", "Volver arriba");
    botonSubir.innerHTML = "&#8679;";
    botonSubir.hidden = true;
    document.body.appendChild(botonSubir);

    window.addEventListener("scroll", function () {
        botonSubir.hidden = window.scrollY < 400;
    });

    botonSubir.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

});
