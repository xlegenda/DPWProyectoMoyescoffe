// ===== PARTE A: Bebidas que se pueden recomendar =====
const bebidas = {
    espresso: {
        nombre: "Espresso",
        emoji: "⚡",
        precio: "L. 35",
        texto: "Eres intenso, directo y sabes lo que quieres. Vas al grano, como un buen espresso."
    },
    americano: {
        nombre: "Americano",
        emoji: "📖",
        precio: "Desde L. 35",
        texto: "Eres tranquilo y constante. Disfrutas tu café despacio mientras haces lo tuyo."
    },
    latte: {
        nombre: "Latte",
        emoji: "🌤️",
        precio: "L. 65",
        texto: "Eres suave y amigable. Todos se sienten cómodos a tu lado."
    },
    cappuccino: {
        nombre: "Cappuccino",
        emoji: "🎨",
        precio: "L. 60",
        texto: "Eres equilibrado y con mucho estilo. Sabes disfrutar de los pequeños detalles."
    },
    mocca: {
        nombre: "Mocca",
        emoji: "🍫",
        precio: "L. 70",
        texto: "Eres dulce y alegre. Siempre tienes una forma de hacer el día más sabroso."
    },
    chai: {
        nombre: "Chai",
        emoji: "🌿",
        precio: "",
        texto: "Eres calmado y reflexivo. Te gustan los momentos de paz y los aromas especiales."
    },
    matcha: {
        nombre: "Matcha Latte",
        emoji: "🍃",
        precio: "",
        texto: "Eres creativo y diferente. Te encanta probar cosas nuevas y salirte de lo común."
    },
    frappe: {
        nombre: "Frappé de Oreo",
        emoji: "🎉",
        precio: "",
        texto: "Eres divertido y espontáneo. Con tus amigos, cualquier plan es una fiesta."
    }
};

// ===== PARTE B: Preguntas (cada opción suma puntos) =====
const preguntas = [
    {
        texto: "¿Qué sabor prefieres?",
        opciones: [
            { texto: "Intenso y fuerte", puntos: { espresso: 2, americano: 1 } },
            { texto: "Dulce y chocolatoso", puntos: { mocca: 2, frappe: 2, chai: 1 } },
            { texto: "Suave y cremoso", puntos: { latte: 2, cappuccino: 2, matcha: 1 } }
        ]
    },
    {
        texto: "¿Frío o caliente?",
        opciones: [
            { texto: "Bien caliente ☕", puntos: { espresso: 1, americano: 1, latte: 1, cappuccino: 1, mocca: 1, chai: 1 } },
            { texto: "Bien frío 🧊", puntos: { frappe: 3, matcha: 1 } }
        ]
    },
    {
        texto: "¿Lo quieres con leche?",
        opciones: [
            { texto: "Sí, cremosito", puntos: { latte: 1, cappuccino: 1, mocca: 1, chai: 1, matcha: 1, frappe: 1 } },
            { texto: "No, así sin nada", puntos: { espresso: 2, americano: 2 } }
        ]
    },
    {
        texto: "¿Cómo es tu día ideal?",
        opciones: [
            { texto: "Productivo y con mucha energía", puntos: { espresso: 2, americano: 1, mocca: 1 } },
            { texto: "Relajado y en calma", puntos: { chai: 2, matcha: 1, latte: 1 } },
            { texto: "Con amigos y mucha risa", puntos: { frappe: 2, cappuccino: 1, mocca: 1 } }
        ]
    }
];

// ===== PARTE C: Lógica del quiz =====
let preguntaActual = 0;
let puntaje = {};

const contenedor = document.getElementById("quiz");

function empezar() {
    preguntaActual = 0;
    puntaje = {};
    mostrarPregunta();
}

function mostrarPregunta() {
    const p = preguntas[preguntaActual];

    contenedor.innerHTML = `
        <p class="quiz-progreso">Pregunta ${preguntaActual + 1} de ${preguntas.length}</p>
        <h2>${p.texto}</h2>
        <div class="quiz-opciones"></div>
    `;

    const zona = contenedor.querySelector(".quiz-opciones");

    p.opciones.forEach(function (opcion) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = opcion.texto;
        boton.addEventListener("click", function () {
            responder(opcion);
        });
        zona.appendChild(boton);
    });
}

function responder(opcion) {
    for (const clave in opcion.puntos) {
        puntaje[clave] = (puntaje[clave] || 0) + opcion.puntos[clave];
    }

    preguntaActual++;

    if (preguntaActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    let ganador = null;
    let maximo = -1;

    for (const clave in puntaje) {
        if (puntaje[clave] > maximo) {
            maximo = puntaje[clave];
            ganador = clave;
        }
    }

    const b = bebidas[ganador];

    contenedor.innerHTML = `
        <div class="quiz-resultado">
            <p class="quiz-progreso">Tu resultado</p>
            <p class="emoji">${b.emoji}</p>
            <h2>¡Eres un ${b.nombre}!</h2>
            <p>${b.texto}</p>
            ${b.precio ? `<strong>${b.nombre}: ${b.precio}</strong>` : ""}
            <div class="quiz-enlaces">
                <a class="btn" href="menu.html">Ver el menú</a>
                <button type="button" id="repetir">Repetir el quiz</button>
            </div>
        </div>
    `;

    document.getElementById("repetir").addEventListener("click", empezar);
}

empezar();