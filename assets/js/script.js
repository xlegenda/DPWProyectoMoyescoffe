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
});