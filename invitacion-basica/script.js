// 0. FORZAR INICIO ARRIBA DE TODO AL CARGAR O ABRIR EL SOBRE
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

if (window.lucide) {
  lucide.createIcons();
}

// 1. CUENTA REGRESIVA EN TIEMPO REAL
const fechaEvento = new Date(2027, 11, 11, 16, 15, 0).getTime();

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
    document.getElementById("countdown").innerHTML = "<h3>¡Llegó el gran día! 🎉</h3>";
  }
}, 1000);

// 2. MOSTRAR / OCULTAR DATOS BANCARIOS
const btnAlias = document.getElementById("btn-mostrar-alias");
const cajaAlias = document.getElementById("caja-alias");

btnAlias.addEventListener("click", () => {
  cajaAlias.classList.toggle("oculto");
  btnAlias.innerText = cajaAlias.classList.contains("oculto") ? "Contribuir" : "Ocultar datos";
});

// 3. CONFIRMACIÓN POR WHATSAPP (DATOS FICTICIOS)
const btnWhatsapp = document.getElementById("btn-whatsapp");

btnWhatsapp.addEventListener("click", () => {
  const telefono = "5490000000000";
  const mensaje = "¡Hola! Quiero confirmar mi asistencia a la boda ✨";
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});
