document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("reservationForm");
    if (!formulario) {
        return;
    }

    const campos = {
        nombre: document.getElementById("nombre"),
        telefono: document.getElementById("telefono"),
        correo: document.getElementById("correo"),
        date: document.getElementById("date"),
        time: document.getElementById("time"),
        guests: document.getElementById("guests"),
        occasion: document.getElementById("occasion")
    };

    const avisos = {
        nombre: document.getElementById("nombreError"),
        telefono: document.getElementById("telefonoError"),
        correo: document.getElementById("correoError"),
        date: document.getElementById("dateError"),
        time: document.getElementById("timeError"),
        guests: document.getElementById("guestsError"),
        occasion: document.getElementById("occasionError")
    };

    const aviso = document.getElementById("avisoReserva");
    campos.date.min = hoyISO();

    function marcar(campo, texto) {
        if (texto) {
            campo.classList.add("campo-invalido");
            campo.setAttribute("aria-invalid", "true");
        } else {
            campo.classList.remove("campo-invalido");
            campo.removeAttribute("aria-invalid");
        }
        const caja = avisos[campo.id];
        if (caja) {
            caja.textContent = texto;
        }
    }

    function validar() {
        const datos = {};
        Object.keys(campos).forEach(function (clave) {
            datos[clave] = campos[clave].value;
        });

        const errores = validarReserva(datos);

        Object.keys(errores).forEach(function (clave) {
            marcar(campos[clave], errores[clave]);
        });

        return reservaValida(errores);
    }

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        aviso.classList.remove("visible");

        if (!validar()) {
            const primero = formulario.querySelector(".campo-invalido");
            if (primero) {
                primero.focus();
            }
            return;
        }

        aviso.textContent = "Recibimos tu solicitud, " + campos.nombre.value.trim().split(" ")[0] + ". Te confirmaremos la mesa por correo.";
        aviso.classList.add("visible");
        formulario.reset();
        campos.date.min = hoyISO();
    });
});
