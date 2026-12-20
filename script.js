// 1. Siempre volver al inicio de la página al recargar
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// 2. Ir mostrando elementos despacito al llegar a los 3/4 de la pantalla
document.addEventListener("DOMContentLoaded", () => {
    window.scrollTo(0, 0);

    const elementos = document.querySelectorAll('.section-header, .plan-card, .step, footer .container');
    elementos.forEach(el => el.classList.add('reveal'));

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
                observador.unobserve(entrada.target);
            }
        });
    }, {
        // Se activa cuando el elemento sube hasta los 3/4 de la pantalla (25% desde abajo)
        rootMargin: "0px 0px -25% 0px",
        threshold: 0.05
    });

    elementos.forEach(el => observador.observe(el));
});
