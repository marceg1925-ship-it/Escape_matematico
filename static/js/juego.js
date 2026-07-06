let nivel = 0;
let puntos = 0;
let vidas = 3;
let tiempo = 60;
let temporizador;

const mensajesCorrecto =[
    "🎉¡La puerta se ha abierto!",
    "⭐ ¡Excelente trabajo!",
    "🧠¡Respuesta correcta!",
    "🚀 ¡Vas muy bien!",
    "🔒¡Has encontrado la llave!"
];

const mensajesIncorrecto =[
    "❌ La puerta sigue cerrada",
    "🔒 Intentalo nuevamente",
    "📖 Revisa la formula",
    "💡¡No te rindas!",
    "⚠️ Esa no era la respuesta"
];

// Cargar la primera pregunta
cargarPregunta();

function cargarPregunta() {

    clearInterval(temporizador);

    tiempo = 30;
    document.getElementById("tiempo").textContent = tiempo;

    document.getElementById("nivelActual").textContent = nivel + 1;
    document.getElementById("barraProgreso").value = nivel + 1;

    document.getElementById("titulo").textContent = preguntas[nivel].titulo;
    document.getElementById("pregunta").textContent = preguntas[nivel].pregunta;

    document.getElementById("mensaje").textContent = "";
    document.getElementById("explicacion").textContent = "";

    let opcionesHTML = "";

    for (let i = 0; i < preguntas[nivel].opciones.length; i++) {

        opcionesHTML += `
        <label>
            <input type="radio" name="respuesta" value="${i}">
            ${preguntas[nivel].opciones[i]}
        </label><br>
        `;
    }

    document.getElementById("opciones").innerHTML = opcionesHTML;

    iniciarTemporizador();
}

function iniciarTemporizador() {

    temporizador = setInterval(() => {

        tiempo--;

        document.getElementById("tiempo").textContent = tiempo;

        if (tiempo <= 0) {

            clearInterval(temporizador);

            perderVida();

        }

    }, 1000);

}

document.getElementById("btnResponder").addEventListener("click", comprobar);

function comprobar() {

    let seleccion = document.querySelector('input[name="respuesta"]:checked');

    if (!seleccion) {

        alert("Selecciona una respuesta.");

        return;

    }

    clearInterval(temporizador);

    if (Number(seleccion.value) === preguntas[nivel].correcta) {

        puntos += 10;

        document.getElementById("puntos").textContent = puntos;

        let mensaje=mensajesCorrecto[Math.floor(Math.random()* mensajesCorrecto.length)]; 
        document.getElementById("mensaje").textContent = mensaje;
        document.getElementById("sonidoCorrecto").play();

    } else {

        let mensaje=mensajesIncorrecto[Math.floor(Math.random()*mensajesIncorrecto.length)];
        document.getElementById("mensaje").textContent = mensaje;
        document.getElementById("sonidoIncorrecto").play();

        perderVida();
    }

    document.getElementById("explicacion").innerHTML =
        "<strong>" + preguntas[nivel].formula + "</strong><br>" +
        preguntas[nivel].explicacion;

    setTimeout(() => {

        if (vidas > 0) {

            nivel++;

            if (nivel < preguntas.length) {

                cargarPregunta();

            } else {
                document.getElementById("sonidoGanar").play();
                setTimeout(() => {
                    window.location.href = "/ganar";
                },1500 );

            }

        }

    }, 2500);

}

function perderVida() {

    vidas--;

    document.getElementById("vidas").textContent = vidas;

    if (vidas <= 0) {

        window.location.href = "/perder";

    }

}