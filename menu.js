const platos = [

    {
        nombre: "Pizza Margarita",
        categoria: "italiana",
        descripcion: "Pizza artesanal con tomate, mozzarella y albahaca fresca.",
        precio: 700,
        imagen: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480/img/recipe/ras/Assets/3bb0048501503b0299bccf8822c75334/Derivates/1169e01b76977f6ab56761e84c51749479408bc6.jpg"
    },

    {
        nombre: "Salsa Boloñesa",
        categoria: "italiana",
        descripcion: "salsa boloñesa con carne picada de ternera, panceta, cebolla, zanahoria y apio picados finamente; tomate, vino tinto, caldo de carne y leche.",
        precio: 650,
        imagen: "https://imag.bonviveur.com/salsa-bolonesa-con-la-receta-de-la-academia.webp"
    },

    {
        nombre: "Espaguetis Alfredo",
        categoria: "italiana",
        descripcion: "Pasta en salsa cremosa con queso parmesano.",
        precio: 650,
        imagen: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
    },
  {
        nombre: "Ravioli de Espinaca y Ricotta",
        categoria: "italiana",
        descripcion: "Pasta rellena, con forma cuadrada o redonda, acompañada con salsa.",
        precio: 1000,
        imagen: "https://imag.bonviveur.com/raviolis.webp"
    },
    
    {
        nombre: "Tacos Mexicanos",
        categoria: "mexicana",
        descripcion: "Tortillas rellenas de carne, vegetales y salsa especial.",
        precio: 450,
        imagen: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=700"
    },

    {
        nombre: "Quesadillas",
        categoria: "mexicana",
        descripcion: "Tortillas doradas rellenas de queso y pollo.",
        precio: 400,
        imagen: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=700"
    },

    {
        nombre: "La Bandera Dominicana",
        categoria: "criolla",
        descripcion: "Arroz, habichuelas y carne guisada al estilo dominicano.",
        precio: 350,
        imagen: "https://i.pinimg.com/1200x/70/34/12/7034128f64ce052c944fb8c96b717b9a.jpg"
    },

    {
        nombre: "Mofongo",
        categoria: "criolla",
        descripcion: "Plátano majado con ajo, chicharrón y un toque especial.",
        precio: 500,
        imagen: "https://micocinadominicana.com/wp-content/uploads/2019/07/Mofongo-Smart-Little-Cookie-4-800x1091.jpg"
    },
    {
        nombre: "Sancocho Dominicano",
        categoria: "criolla",
        descripcion: "Guiso espeso de carnes, víveres y verduras.",
        precio: 500,
        imagen: "https://www.cocinadominicana.com/wp-content/uploads/2011/01/recipe-sancocho-ClaraGon002212.jpg"
    },

    {
        nombre: "Hamburguesa Clásica",
        categoria: "americana",
        descripcion: "Carne a la parrilla, queso, lechuga y tomate.",
        precio: 600,
        imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
    },

    {
        nombre: "Camarones al Ajillo",
        categoria: "mariscos",
        descripcion: "Camarones salteados con ajo y especias.",
        precio: 750,
        imagen: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=700"
    }

];


function mostrarPlatos(lista) {

    const contenedor = document.getElementById("listaPlatos");
    const mensaje = document.getElementById("mensajeSinResultados");

    contenedor.innerHTML = "";

    if (lista.length === 0) {
        mensaje.hidden = false;
        return;
    }

    mensaje.hidden = true;

    lista.forEach(function(plato) {

        const tarjeta = document.createElement("article");

        tarjeta.className = "plato-card";

        tarjeta.innerHTML = `
            <img
                src="${plato.imagen}"
                alt="${plato.nombre}"
                loading="lazy"
            >

            <div class="plato-info">

                <span class="plato-categoria">
                    ${plato.categoria}
                </span>

                <h3>${plato.nombre}</h3>

                <p>${plato.descripcion}</p>

                <div class="plato-footer">

                    <strong>
                        RD$ ${plato.precio.toLocaleString("es-DO")}
                    </strong>

                </div>

            </div>
        `;

        contenedor.appendChild(tarjeta);

    });

}


function filtrarCategoria(categoria) {

    if (categoria === "todos") {
        return platos;
    }

    return platos.filter(function(plato) {
        return plato.categoria === categoria;
    });

}


function buscarPlato(texto, lista) {

    return lista.filter(function(plato) {

        return plato.nombre.toLowerCase()
            .includes(texto.toLowerCase());

    });

}



function actualizarMenu() {

    const texto = document.getElementById("buscarComida").value.trim();

    const categoria = document.getElementById("filtroCategoria").value;

    let resultado = filtrarCategoria(categoria);

    resultado = buscarPlato(texto, resultado);

    mostrarPlatos(resultado);

}



document.getElementById("buscarComida")
    .addEventListener("input", actualizarMenu);

document.getElementById("filtroCategoria")
    .addEventListener("change", actualizarMenu);


mostrarPlatos(platos);