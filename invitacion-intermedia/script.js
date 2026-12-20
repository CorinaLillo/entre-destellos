// 0. FORZAR INICIO ARRIBA DE TODO AL CARGAR O ABRIR EL SOBRE
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

if (window.lucide) {
  lucide.createIcons();
}

if (window.lucide) {
  lucide.createIcons();
}

// 1. PANTALLA VIP: CONFETI Y ARRANQUE DE TU ARCHIVO img/musica-xv.mp3
const btnEntrar = document.getElementById("btn-entrar-fiesta");
const pantallaVip = document.getElementById("pantalla-bienvenida");
const audioFondo = document.getElementById("audio-fondo");
const btnMusica = document.getElementById("btn-musica");
const textoMusica = document.getElementById("texto-musica");

let sonando = false;

btnEntrar.addEventListener("click", () => {
  pantallaVip.classList.add("cerrada");

    if (window.confetti) {
        const coloresFiesta = ['#ff2e93', '#9d4edd', '#ffffff', '#00f5d4'];
        
        // Disparo central desde el borde inferior hacia toda la pantalla
        confetti({
            particleCount: 160,
            angle: 90,
            spread: 140,
            startVelocity: 70,
            origin: { x: 0.5, y: 1 },
            colors: coloresFiesta,
            zIndex: 10000
        });

        //cañones laterales desde abajo para cubrir las esquinas en pantallas anchas y celulares
        setTimeout(() => {
            confetti({
                particleCount: 80,
                angle: 65,
                spread: 85,
                startVelocity: 60,
                origin: { x: 0.1, y: 1 },
                colors: coloresFiesta,
                zIndex: 10000
            });
            confetti({
                particleCount: 80,
                angle: 115,
                spread: 85,
                startVelocity: 60,
                origin: { x: 0.9, y: 1 },
                colors: coloresFiesta,
                zIndex: 10000
            });
        }, 180);
    }


  audioFondo.volume = 0.85;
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
const fechaEvento = new Date(2027, 8, 18, 21, 30, 0).getTime();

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
    document.getElementById("countdown").innerHTML = "<h3>¡Hoy es la gran noche!</h3>";
  }
}, 1000);

// 3. MOSTRAR / OCULTAR DATOS BANCARIOS
const btnAlias = document.getElementById("btn-mostrar-alias");
const cajaAlias = document.getElementById("caja-alias");

btnAlias.addEventListener("click", () => {
  cajaAlias.classList.toggle("oculto");
  btnAlias.innerText = cajaAlias.classList.contains("oculto") ? "Ver Alias / CBU" : "Ocultar datos";
});

// 4. FORMULARIO COMPLETO + LISTADO EN TIEMPO REAL
const formRsvp = document.getElementById("form-rsvp");
const listaConfirmados = document.getElementById("lista-confirmados");
const contadorConfirmados = document.getElementById("contador-confirmados");
let totalConfirmados = 2;

formRsvp.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("rsvp-nombre").value;
  const cantidad = document.getElementById("rsvp-cantidad").value;
  const asistencia = document.getElementById("rsvp-asistencia").value;
  const menu = document.getElementById("rsvp-menu").value;
  const comentario = document.getElementById("rsvp-comentario").value;

  if (asistencia.includes("Sí")) {
    totalConfirmados++;
    contadorConfirmados.innerText = totalConfirmados;
    const nuevoItem = document.createElement("li");
    nuevoItem.innerText = `✨ ${nombre} — ${cantidad} (${menu})`;
    listaConfirmados.prepend(nuevoItem);
  }

  const telefono = "5490000000000";
  let mensaje = `*Confirmación Mis 15 Años*\n`;
  mensaje += `• *Invitado/Grupo:* ${nombre}\n`;
  mensaje += `• *Cantidad:* ${cantidad}\n`;
  mensaje += `• *Estado:* ${asistencia}\n`;
  mensaje += `• *Menú:* ${menu}\n`;
  if (comentario.trim() !== "") {
    mensaje += `• *Nota/Alergia:* ${comentario}`;
  }

  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
  formRsvp.reset();
});