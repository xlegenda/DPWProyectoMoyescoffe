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
});

