/**
 * @file galeria-videos.js
 * @description Carga diferida y control del movimiento de los videos de la Galería (Épica 10 · Iteración 04).
 * - D-02 a): los <video> llegan con preload="none" y póster; se reproducen al acercarse a la pantalla
 *   (IntersectionObserver con margen de 200 px) y se pausan al salir o con la pestaña en segundo plano.
 * - D-03 b): un solo botón global (#gallery-videos-toggle) pausa o reanuda todos los videos, con el patrón del
 *   carrusel del Inicio (ADR-004): cambian el texto visible y el ícono («Pausar videos» / «Reproducir videos»), sin
 *   aria-pressed; el nombre accesible es el texto visible. La pausa del usuario prevalece sobre la reanudación automática.
 * - D-04: con prefers-reduced-motion: reduce, la página parte en pausa (solo pósteres, «Reproducir videos»); el botón
 *   reproduce a petición.
 * - La ampliación (gallery.js) no cambia: crea su propio <video> con controles.
 */

const MARGEN_OBSERVADOR = '200px 0px';
const ETIQUETA_PAUSAR = 'Pausar videos';
const ETIQUETA_REPRODUCIR = 'Reproducir videos';

export function initGaleriaVideos() {
    const toggle = document.getElementById('gallery-videos-toggle');
    const videos = Array.from(document.querySelectorAll('.gallery-carousel-card video'));

    // Guard clause: solo en la Galería
    if (!toggle || videos.length === 0) return;

    const iconPause = toggle.querySelector('.gallery-videos-icon-pause');
    const iconPlay = toggle.querySelector('.gallery-videos-icon-play');
    const label = toggle.querySelector('.gallery-videos-label');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visibles = new Set();

    // Estado: en pausa si el usuario lo decidió o, mientras no decida, si pide movimiento reducido.
    let decididoPorUsuario = false;
    let enPausa = reducedMotion.matches;

    function sincronizar(video) {
        const debeReproducir = !enPausa && visibles.has(video) && document.visibilityState === 'visible';
        if (debeReproducir) {
            if (video.paused) {
                video.play().catch(() => {});
            }
        } else if (!video.paused) {
            video.pause();
        }
    }

    function sincronizarTodos() {
        videos.forEach(sincronizar);
    }

    function renderToggle() {
        if (label) label.textContent = enPausa ? ETIQUETA_REPRODUCIR : ETIQUETA_PAUSAR;
        iconPause?.classList.toggle('hidden', enPausa);
        iconPlay?.classList.toggle('hidden', !enPausa);
    }

    toggle.addEventListener('click', () => {
        decididoPorUsuario = true;
        enPausa = !enPausa;
        renderToggle();
        sincronizarTodos();
    });

    reducedMotion.addEventListener('change', () => {
        if (decididoPorUsuario) return;
        enPausa = reducedMotion.matches;
        renderToggle();
        sincronizarTodos();
    });

    document.addEventListener('visibilitychange', sincronizarTodos);

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    visibles.add(entry.target);
                } else {
                    visibles.delete(entry.target);
                }
                sincronizar(entry.target);
            });
        }, { rootMargin: MARGEN_OBSERVADOR, threshold: 0 });
        videos.forEach((video) => observer.observe(video));
    }

    renderToggle();
}
