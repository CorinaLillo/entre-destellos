// 0. FORZAR INICIO ARRIBA DE TODO AL CARGAR O ABRIR EL SOBRE
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

if (window.lucide) {
  lucide.createIcons();
}

// 1. APERTURA DE SOBRE DE GALA Y MÚSICA
const btnAbrirSobre = document.getElementById("btn-abrir-sobre");
const sobreOverlay = document.getElementById("sobre-overlay");
const audioFondo = document.getElementById("audio-fondo");
const btnMusica = document.getElementById("btn-musica");
const textoMusica = document.getElementById("texto-musica");

let sonando = false;

btnAbrirSobre.addEventListener("click", () => {
  window.scrollTo(0, 0);
  sobreOverlay.classList.add("abierto");
  setTimeout(() => {
    document.querySelector(".entrada-lenta").classList.add("animar-ahora");
  }, 400);

  // Lluvia suave y continua de pétalos por toda la invitación
  const contenedorPetalos = document.createElement("div");
  contenedorPetalos.className = "contenedor-petalos";
  document.body.appendChild(contenedorPetalos);

  const coloresPetalos = ["#c5a059", "#8a9a86", "#b8a68e", "#c49a8c"];

  setInterval(() => {
    const petalo = document.createElement("div");
    petalo.className = "petalo";

    const tamano = Math.random() * 10 + 10; // Entre 10px y 20px
    petalo.style.width = tamano + "px";
    petalo.style.height = (tamano * 0.7) + "px";
    petalo.style.left = Math.random() * 100 + "vw";
    petalo.style.backgroundColor = coloresPetalos[Math.floor(Math.random() * coloresPetalos.length)];
    petalo.style.animationDuration = (Math.random() * 5 + 11) + "s";

    contenedorPetalos.appendChild(petalo);

    setTimeout(() => {
      petalo.remove();
    }, 16500);

  }, 750);


  audioFondo.volume = 0.7;
  audioFondo.play().then(() => {
    sonando = true;
    textoMusica.innerText = "Pausar";
  }).catch(() => {
    textoMusica.innerText = "Play";
  });
});

btnMusica.addEventListener("click", () => {
  if (sonando) {
    audioFondo.pause();
    textoMusica.innerText = "Play";
    sonando = false;
  } else {
    audioFondo.play();
    textoMusica.innerText = "Pausar";
    sonando = true;
  }
});

// 2. CUENTA REGRESIVA EN TIEMPO REAL
const fechaEvento = new Date(2027, 10, 20, 17, 30, 0).getTime();

const actualizarContador = setInterval(() => {
  const ahora = new Date().getTime();
  const distancia = fechaEvento - ahora;

  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

  document.getElementById("dias").innerText = dias < 10 ? "0" + dias : dias;
  document.getElementById("horas").innerText = horas < 10 ? "0" + horas : horas;
  document.getElementById("minutos").innerText = minutos < 10 ? "0" + minutos : minutos;
  document.getElementById("segundos").innerText = segundos < 10 ? "0" + segundos : segundos;

  if (distancia < 0) {
    clearInterval(actualizarContador);
    document.getElementById("countdown").innerHTML = "<h3>¡Hoy celebramos nuestra boda!</h3>";
  }
}, 1000);

// 3. MOSTRAR / OCULTAR PASE DE ENTRADA CON QR Y MESA
const btnVerPase = document.getElementById("btn-ver-pase");
const contenedorTicket = document.getElementById("contenedor-ticket");

btnVerPase.addEventListener("click", () => {
  contenedorTicket.classList.toggle("oculto");
  btnVerPase.innerText = contenedorTicket.classList.contains("oculto")
    ? "Ver mi Pase de Entrada"
    : "Ocultar Pase de Entrada";
});

// 3B. TRIVIA INTERACTIVA DE LOS NOVIOS
const preguntasTrivia = [
  {
    pregunta: "¿Dónde fue nuestro primer viaje juntos?",
    opciones: ["Bariloche", "Mendoza", "Mar del Plata"],
    correcta: 0
  },
  {
    pregunta: "¿Qué comida nunca falta en nuestras cenas?",
    opciones: ["Sushi", "Asado patagónico", "Pastas caseras"],
    correcta: 2
  },
  {
    pregunta: "¿Cuántos años llevamos juntos antes de dar el sí?",
    opciones: ["3 años", "5 años", "7 años"],
    correcta: 1
  }
];

let indicePregunta = 0;
let puntaje = 0;

const elProgreso = document.getElementById("trivia-progreso");
const elPregunta = document.getElementById("trivia-pregunta");
const elOpciones = document.getElementById("trivia-opciones");
const elFeedback = document.getElementById("trivia-feedback");

function cargarTrivia() {
  if (!elPregunta) return;
  if (indicePregunta >= preguntasTrivia.length) {
    elProgreso.innerText = "TRIVIA COMPLETADA";
    elPregunta.innerText = `¡Acertaste ${puntaje} de ${preguntasTrivia.length} preguntas!`;
    elOpciones.innerHTML = "";
    elFeedback.innerText = "¡Nos vemos en la pista para brindar juntos! 🥂";
    return;
  }

  const actual = preguntasTrivia[indicePregunta];
  elProgreso.innerText = `Pregunta ${indicePregunta + 1} de ${preguntasTrivia.length}`;
  elPregunta.innerText = actual.pregunta;
  elOpciones.innerHTML = "";
  elFeedback.innerText = "";

  actual.opciones.forEach((opcion, idx) => {
    const btn = document.createElement("button");
    btn.className = "btn-opcion-trivia";
    btn.innerText = opcion;
    btn.addEventListener("click", () => {
      if (idx === actual.correcta) {
        puntaje++;
        elFeedback.innerText = "✦ ¡Exacto! Nos conocés muy bien.";
      } else {
        elFeedback.innerText = "✦ ¡Casi! Igual te esperamos para festejar.";
      }
      setTimeout(() => {
        indicePregunta++;
        cargarTrivia();
      }, 1100);
    });
    elOpciones.appendChild(btn);
  });
}

cargarTrivia();


// 4. MURO DE MENSAJES EN VIVO
const formMensaje = document.getElementById("form-mensaje");
const muroMensajes = document.getElementById("muro-mensajes");

formMensaje.addEventListener("submit", (e) => {
  e.preventDefault();
  const autor = document.getElementById("msg-autor").value;
  const texto = document.getElementById("msg-texto").value;

  const nuevoMensaje = document.createElement("div");
  nuevoMensaje.className = "mensaje-item";
  nuevoMensaje.innerHTML = `<strong>${autor}</strong><p>"${texto}"</p>`;
  muroMensajes.prepend(nuevoMensaje);

  formMensaje.reset();
});

// 5. DATOS BANCARIOS Y COPIADO RÁPIDO DE ALIAS
const btnAlias = document.getElementById("btn-mostrar-alias");
const cajaAlias = document.getElementById("caja-alias");
const btnCopiar = document.getElementById("btn-copiar-alias");
const textoAlias = document.getElementById("texto-alias");
const msgCopiado = document.getElementById("msg-copiado");

btnAlias.addEventListener("click", () => {
  cajaAlias.classList.toggle("oculto");
  btnAlias.innerText = cajaAlias.classList.contains("oculto") ? "Ver Datos Bancarios" : "Ocultar Datos";
});

btnCopiar.addEventListener("click", () => {
  navigator.clipboard.writeText(textoAlias.innerText).then(() => {
    msgCopiado.innerText = "✓ ¡Alias copiado al portapapeles!";
    setTimeout(() => { msgCopiado.innerText = ""; }, 2500);
  });
});

// 6. CONFIRMACIÓN RSVP + ACTUALIZACIÓN DEL PASE VIP
const formRsvp = document.getElementById("form-rsvp");
const ticketNombre = document.getElementById("ticket-nombre-invitado");

formRsvp.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("rsvp-nombre").value;
  const asistencia = document.getElementById("rsvp-asistencia").value;
  const cantidad = document.getElementById("rsvp-cantidad").value;
  const menu = document.getElementById("rsvp-menu").value;

  ticketNombre.innerText = nombre;
  contenedorTicket.classList.remove("oculto");
  btnVerPase.innerText = "Ocultar Pase de Entrada";

  const telefono = "5490000000000";
  let mensaje = `*Confirmación Boda de Gala*\n`;
  mensaje += `• *Invitado:* ${nombre}\n`;
  mensaje += `• *Respuesta:* ${asistencia}\n`;
  mensaje += `• *Cantidad:* ${cantidad}\n`;
  mensaje += `• *Menú:* ${menu}`;

  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
  formRsvp.reset();
});

// 7. APARICIÓN PROGRESIVA JUSTO AL LLEGAR A LA MITAD DE LA PANTALLA
function activarReveladoProgresivo() {
  const elementos = document.querySelectorAll(".revelar");
  const puntoMedioPantalla = window.innerHeight * 0.55; // 55% desde arriba (zona media de lectura)

  elementos.forEach((el) => {
    const posicionTop = el.getBoundingClientRect().top;
    if (posicionTop < puntoMedioPantalla) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", activarReveladoProgresivo);
window.addEventListener("load", () => {
  window.scrollTo(0, 0);
  activarReveladoProgresivo();
});
