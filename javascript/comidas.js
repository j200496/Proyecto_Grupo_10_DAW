document.addEventListener("DOMContentLoaded", function () {
    const filtro = document.getElementById("filtroComida");
    const tarjetas = document.querySelectorAll(".restaurante");
    const mensaje = document.getElementById("mensajeComida");

    if (!filtro) {
        return;
    }

    filtro.addEventListener("change", function () {
        const tipo = filtro.value;
        let visibles = 0;

        tarjetas.forEach(function (tarjeta) {
            const coincide = tipo === "todos" || tarjeta.dataset.comida === tipo;
            tarjeta.hidden = !coincide;
            if (coincide) {
                visibles += 1;
            }
        });

        mensaje.textContent = visibles === 0
            ? "No hay especialidades para ese tipo de comida."
            : "";
    });
});
