const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const HORARIO_COMIDA = { inicio: 12 * 60, fin: 17 * 60 };
const HORARIO_CENA = { inicio: 19 * 60, fin: 23 * 60 + 59 };

function estaVacio(valor) {
    return valor === null || valor === undefined || String(valor).trim() === "";
}

function hoyISO() {
    const fecha = new Date();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return fecha.getFullYear() + "-" + mes + "-" + dia;
}

function horaEnMinutos(valor) {
    const partes = valor.split(":");
    return Number(partes[0]) * 60 + Number(partes[1]);
}

function validarNombre(valor) {
    if (estaVacio(valor)) {
        return "El nombre es obligatorio.";
    }
    if (valor.trim().length < 3) {
        return "Escribe tu nombre y apellidos.";
    }
    return "";
}

function validarTelefono(valor) {
    if (estaVacio(valor)) {
        return "El teléfono es obligatorio.";
    }
    const digitos = valor.replace(/\D/g, "");
    if (digitos.length < 10) {
        return "Introduce un teléfono de al menos 10 dígitos.";
    }
    return "";
}

function validarCorreo(valor) {
    if (estaVacio(valor)) {
        return "El correo es obligatorio.";
    }
    if (!REGEX_CORREO.test(valor.trim())) {
        return "Introduce un correo válido.";
    }
    return "";
}

function validarFecha(valor) {
    if (estaVacio(valor)) {
        return "Elige una fecha.";
    }
    if (valor < hoyISO()) {
        return "Elige hoy o una fecha posterior.";
    }
    return "";
}

function validarHora(valor) {
    if (estaVacio(valor)) {
        return "Elige una hora.";
    }
    const total = horaEnMinutos(valor);
    const enComida = total >= HORARIO_COMIDA.inicio && total <= HORARIO_COMIDA.fin;
    const enCena   = total >= HORARIO_CENA.inicio && total <= HORARIO_CENA.fin;
    if (!enComida && !enCena) {
        return "El horario es de 12:00 a 17:00 o de 19:00 a 23:59.";
    }
    return "";
}

function validarSeleccion(valor, mensaje) {
    return estaVacio(valor) ? mensaje : "";
}

function validarReserva(datos) {
    return {
        nombre:   validarNombre(datos.nombre),
        telefono: validarTelefono(datos.telefono),
        correo:   validarCorreo(datos.correo),
        date:     validarFecha(datos.date),
        time:     validarHora(datos.time),
        guests:   validarSeleccion(datos.guests, "Indica cuántas personas vienen."),
        occasion: validarSeleccion(datos.occasion, "Selecciona el motivo de la reserva.")
    };
}

function reservaValida(errores) {
    return Object.values(errores).every(function (error) {
        return error === "";
    });
}
