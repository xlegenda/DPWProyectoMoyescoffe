document.addEventListener("DOMContentLoaded", function () {
    let loader = document.querySelector(".loader");

    if (!loader) {
        loader = document.createElement("div");
        loader.className = "loader";
        loader.setAttribute("role", "status");
        loader.setAttribute("aria-label", "Cargando");

        const spinner = document.createElement("div");
        spinner.className = "spinner";
        spinner.setAttribute("aria-hidden", "true");
        loader.appendChild(spinner);
        document.body.prepend(loader);
    }

    window.setTimeout(function () {
        loader.classList.add("hidden");
    }, 800);

    const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 15px 25px rgba(0,0,0,0.15)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
    });
});

    const galeria = document.getElementById("galeria-categorias");

        if (galeria) {
            const preview = document.querySelector(".galeria-preview");
            const previewImagen = preview.querySelector(".galeria-preview-imagen");
            const previewTitulo = preview.querySelector(".galeria-preview-titulo");

            galeria.addEventListener("click", event => {
                const botonImagen = event.target.closest(".galeria-abrir");

                if (!botonImagen) {
                    return;
                }

                const imagen = botonImagen.querySelector("img");
                previewImagen.src = imagen.src;
                previewImagen.alt = imagen.alt;
                previewTitulo.textContent = botonImagen.nextElementSibling.textContent;
                preview.showModal();
            });

            preview.addEventListener("click", event => {
                if (event.target === preview) {
                    preview.close();
                }
            });

            const categorias = [
                {
                    id: "bebidas-frias",
                    titulo: "Bebidas frías",
                    carpeta: "Bebidas heladas",
                    imagenes: [
                        ["Frappes.jpeg", "Frappes"],
                        ["Granita de Fresa.jpeg", "Granita de fresa"],
                        ["Granita de Fresas.jpeg", "Granita de fresas"],
                        ["Moccachino Supremo.jpeg", "Mocachino supremo"]
                    ]
                },
                {
                    id: "cafes",
                    titulo: "Cafés",
                    carpeta: "Cafes",
                    imagenes: [
                        ["Capuchino.jpeg", "Capuchino"],
                        ["Capuchino mediano.jpeg", "Capuchino mediano"],
                        ["Capuchino mediano grande.jpeg", "Capuchino mediano grande"],
                        ["Capuchinos para llevar.jpeg", "Capuchinos para llevar"],
                        ["Chocolate lite con chocolate.jpeg", "Chocolate lite con chocolate"],
                        ["Chocolate.jpeg", "Chocolate"],
                        ["Espresso.jpeg", "Espresso"]
                    ]
                },
                {
                    id: "comidas",
                    titulo: "Comidas",
                    carpeta: "Comidas",
                    imagenes: [
                        ["Baleada sencilla.jpeg", "Baleada sencilla"],
                        ["Baleada con aguacate.jpeg", "Baleada con aguacate"],
                        ["Baleadas con huevo.jpeg", "Baleadas con huevo"],
                        ["Buñuelos con tajadas.jpeg", "Buñuelos con tajadas"],
                        ["Desayuno.jpeg", "Desayuno"],
                        ["Desayuno con fritas.jpeg", "Desayuno con fritas"],
                        ["Desayuno con nachos.jpeg", "Desayuno con nachos"],
                        ["Desayuno con tajadas.jpeg", "Desayuno con tajadas"],
                        ["Enchiladas.jpeg", "Enchiladas"],
                        ["Espagueti al Alfredo.jpeg", "Espagueti al Alfredo"],
                        ["Hamburguesa doble carne.jpeg", "Hamburguesa doble carne"],
                        ["Hamburguesa.jpeg", "Hamburguesa"],
                        ["Hamburguesa americana.jpeg", "Hamburguesa americana"],
                        ["Huevos rancheros.jpeg", "Huevos rancheros"],
                        ["Orden de 8 alitas.jpeg", "Orden de 8 alitas"],
                        ["Orden de Pastelitos.jpeg", "Orden de pastelitos"],
                        ["Orden de pastelitos sencillos.jpeg", "Orden de pastelitos sencillos"],
                        ["Orden de pastelitos de maiz especial.jpeg", "Orden de pastelitos de maíz especial"],
                        ["Pan de leche.jpeg", "Pan de leche"],
                        ["Panini con papas.jpeg", "Panini con papas"],
                        ["Panini.jpeg", "Panini"],
                        ["Tortillas con quesillo especiales.jpeg", "Tortillas con quesillo especiales"],
                        ["Tostada francesa.jpeg", "Tostada francesa"],
                        ["Tostada francesa dulce.jpeg", "Tostada francesa dulce"],
                        ["Tostadas francesas saladas.jpeg", "Tostadas francesas saladas"],
                        ["Waffles con crema.jpeg", "Waffles con crema"]
                    ]
                },
                {
                    id: "postres",
                    titulo: "Postres",
                    carpeta: "Postres",
                    imagenes: [
                        ["Pastel 4 leches personal.jpeg", "Pastel cuatro leches personal"],
                        ["Caja de pan de muerto y semitas.jpeg", "Caja de pan de muerto y semitas"],
                        ["Cheesecake de fresas.jpeg", "Cheesecake de fresas"],
                        ["Crepas dulces.jpeg", "Crepas dulces"],
                        ["Donas.jpeg", "Donas"],
                        ["Flan.jpeg", "Flan"],
                        ["Flan de vainilla.jpeg", "Flan de vainilla"],
                        ["Mousse de chocolate.jpeg", "Mousse de chocolate"],
                        ["Orden de semitas.jpeg", "Orden de semitas"],
                        ["Pan de muerto.jpeg", "Pan de muerto"],
                        ["Pan dulce.jpeg", "Pan dulce"],
                        ["Pancakes.jpeg", "Pancakes"],
                        ["Pastel 4 leches.jpeg", "Pastel cuatro leches"],
                        ["Pastel Aleman.jpeg", "Pastel alemán"],
                        ["Pastel de 4 leches.jpeg", "Pastel de cuatro leches"],
                        ["Pastel de chocolate.jpeg", "Pastel de chocolate"],
                        ["Pastel de chocolate y fresas.jpeg", "Pastel de chocolate y fresas"],
                        ["Pastel de chocolate y mani.jpeg", "Pastel de chocolate y maní"],
                        ["Pie de chocolate.jpeg", "Pie de chocolate"],
                        ["Pie de durazno.jpeg", "Pie de durazno"],
                        ["Pie de limon.jpeg", "Pie de limón"],
                        ["Roll de canela.jpeg", "Roll de canela"],
                        ["Roles de canela con azucar glass.jpeg", "Roles de canela con azúcar glass"],
                        ["Semitas.jpeg", "Semitas"],
                        ["Tarta vasca.jpeg", "Tarta vasca"],
                        ["Tiramisu.jpeg", "Tiramisú"]
                    ]
                }
            ];

            const renderGaleria = categoriaActiva => {
                galeria.innerHTML = "";

                categorias
                    .filter(categoria => categoriaActiva === "todas" || categoria.id === categoriaActiva)
                    .forEach(categoria => {
                        const section = document.createElement("section");
                        section.className = "galeria-categoria";
                        section.dataset.categoria = categoria.id;

                        const titulo = document.createElement("h3");
                        titulo.textContent = categoria.titulo;
                        section.appendChild(titulo);

                        const grid = document.createElement("div");
                        grid.className = "galeria-categoria-grid";

                        categoria.imagenes.forEach(([archivo, nombre]) => {
                            const figura = document.createElement("article");
                            figura.className = "galeria-item";

                            const botonImagen = document.createElement("button");
                            botonImagen.className = "galeria-abrir";
                            botonImagen.type = "button";
                            botonImagen.setAttribute("aria-label", `Ampliar imagen: ${nombre}`);

                            const imagen = document.createElement("img");
                            imagen.src = `../assets/images/Galeria/${encodeURIComponent(categoria.carpeta)}/${encodeURIComponent(archivo)}`;
                            imagen.alt = `${nombre} de Moyes Coffee`;
                            imagen.loading = "lazy";
                            botonImagen.appendChild(imagen);

                            const texto = document.createElement("h4");
                            texto.textContent = nombre;

                            figura.appendChild(botonImagen);
                            figura.appendChild(texto);
                            grid.appendChild(figura);
                        });

                        section.appendChild(grid);
                        galeria.appendChild(section);
                    });
            };

            document.querySelectorAll(".galeria-filtro").forEach(boton => {
                boton.addEventListener("click", () => {
                    document.querySelectorAll(".galeria-filtro").forEach(item => {
                        item.classList.remove("activo");
                        item.setAttribute("aria-pressed", "false");
                    });
                    boton.classList.add("activo");
                    boton.setAttribute("aria-pressed", "true");
                    renderGaleria(boton.dataset.categoria);
                });
            });

            renderGaleria("todas");
    }
});

