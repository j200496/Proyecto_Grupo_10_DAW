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
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function hoyISO() {
        const fecha = new Date();
        const mes = String(fecha.getMonth() + 1).padStart(2, "0");
        const dia = String(fecha.getDate()).padStart(2, "0");
        return fecha.getFullYear() + "-" + mes + "-" + dia;
    }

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

    function minutos(valor) {
        const partes = valor.split(":");
        return Number(partes[0]) * 60 + Number(partes[1]);
    }

    function horaPermitida(valor) {
        const total = minutos(valor);
        const comida = total >= 12 * 60 && total <= 17 * 60;
        const cena = total >= 19 * 60 && total <= 23 * 60 + 59;
        return comida || cena;
    }

    function validar() {
        let valido = true;

        if (campos.nombre.value.trim().length < 3) {
            marcar(campos.nombre, "Escribe tu nombre y apellidos.");
            valido = false;
        } else {
            marcar(campos.nombre, "");
        }

        const telefono = campos.telefono.value.replace(/\D/g, "");
        if (telefono.length < 10) {
            marcar(campos.telefono, "Introduce un teléfono de al menos 10 dígitos.");
            valido = false;
        } else {
            marcar(campos.telefono, "");
        }

        if (!correoValido.test(campos.correo.value.trim())) {
            marcar(campos.correo, "Introduce un correo válido.");
            valido = false;
        } else {
            marcar(campos.correo, "");
        }

        if (!campos.date.value || campos.date.value < hoyISO()) {
            marcar(campos.date, "Elige hoy o una fecha posterior.");
            valido = false;
        } else {
            marcar(campos.date, "");
        }

        if (!campos.time.value || !horaPermitida(campos.time.value)) {
            marcar(campos.time, "El horario es de 12:00 a 17:00 o de 19:00 a 23:59.");
            valido = false;
        } else {
            marcar(campos.time, "");
        }

        if (!campos.guests.value) {
            marcar(campos.guests, "Indica cuántas personas vienen.");
            valido = false;
        } else {
            marcar(campos.guests, "");
        }

        if (!campos.occasion.value) {
            marcar(campos.occasion, "Selecciona el motivo de la reserva.");
            valido = false;
        } else {
            marcar(campos.occasion, "");
        }

        return valido;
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
