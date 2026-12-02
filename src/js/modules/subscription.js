/**
 * @file subscription.js
 * @description Hero de Suscripción Floral (DT-36, Épica 10 · Iteración 05), con el patrón del carrusel del Inicio (ADR-004):
 * - Fundido (opacity) cada 5 s, contado entre el inicio de dos transiciones; nunca dos transiciones a la vez.
 * - Pausa automática con la pestaña en segundo plano o con el hero fuera de pantalla.
 * - Botón de pausa/reanudación (WCAG 2.2.2): la pausa de quien visita prevalece sobre las reanudaciones automáticas.
 * - Movimiento reducido: foto 1 fija, sin rotación, sin botón y sin descargar las fotos 2 a 4; escucha el cambio.
 * - Carga diferida (DT-27): las fotos 2 a 4 parten con «hidden» y loading="lazy" (no se piden); la foto 2 se habilita
 *   después del evento load y cada foto siguiente cuando entra la anterior, con un turno completo de margen.
 * - Lectores de pantalla: solo la foto visible queda expuesta (las demás con aria-hidden o hidden); sin aria-live.
 */

const INTERVALO_MS = 5000;
const TRANSICION_MS = 1000; // Igual a duration-1000 de las fotos en suscripcion-floral.astro.
const ETIQUETA_PAUSAR = 'Pausar presentación de imágenes';
const ETIQUETA_REANUDAR = 'Reanudar presentación de imágenes';

export function initSubscription() {
    initHeroCrossFade();
}

function initHeroCrossFade() {
    const banner = document.getElementById('banner-carousel');
    if (!banner) return;

    const images = Array.from(banner.querySelectorAll('img'));
    const toggle = document.getElementById('subscription-hero-toggle');
    if (images.length < 2 || !toggle) return;

    const iconPause = toggle.querySelector('.subscription-hero-icon-pause');
    const iconPlay = toggle.querySelector('.subscription-hero-icon-play');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let current = 0;
    let timer = null;
    let busy = false;
    let pausedByUser = false;
    let heroVisible = true;
    let ready = false; // true después del evento load.
    let waiting = false; // true mientras el avance espera que la foto entrante termine de cargar.
    const revealed = new Set([0]);

    const canRun = () => ready && !reducedMotion.matches && !pausedByUser && heroVisible
        && document.visibilityState === 'visible';

    function isLoaded(index) {
        const img = images[index];
        return revealed.has(index) && !img.hidden && img.complete && img.naturalWidth > 0;
    }

    // Habilita una foto: al quitar «hidden» (y pasar a eager) el navegador la descarga.
    function reveal(index) {
        if (revealed.has(index) || reducedMotion.matches) return;
        revealed.add(index);
        const img = images[index];
        img.loading = 'eager';
        img.setAttribute('aria-hidden', 'true');
        img.hidden = false;
    }

    // Resuelve cuando la foto está descargada y decodificada; si la descarga falla, no resuelve (el fundido espera).
    function whenLoaded(index) {
        reveal(index);
        const img = images[index];
        const decode = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve());
        if (isLoaded(index)) return decode();
        return new Promise((resolve) => {
            img.addEventListener('load', () => decode().then(resolve), { once: true });
        });
    }

    function show(index, visible) {
        images[index].classList.toggle('opacity-100', visible);
        images[index].classList.toggle('opacity-0', !visible);
    }

    function stopTimer() {
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
    }

    function startTimer() {
        if (timer || !canRun()) return;
        timer = setTimeout(() => {
            timer = null;
            advance();
        }, INTERVALO_MS);
    }

    function advance() {
        if (busy || waiting || !canRun()) return;

        const next = (current + 1) % images.length;
        if (!isLoaded(next)) {
            waiting = true;
            whenLoaded(next).then(() => {
                waiting = false;
                advance();
                startTimer();
            });
            return;
        }

        busy = true;
        const leaving = current;
        current = next;

        images[current].removeAttribute('aria-hidden');
        images[leaving].setAttribute('aria-hidden', 'true');
        show(current, true);
        show(leaving, false);

        startTimer();
        reveal((current + 1) % images.length);

        setTimeout(() => {
            busy = false;
        }, TRANSICION_MS);
    }

    function renderToggle() {
        toggle.setAttribute('aria-label', pausedByUser ? ETIQUETA_REANUDAR : ETIQUETA_PAUSAR);
        iconPause?.classList.toggle('hidden', pausedByUser);
        iconPlay?.classList.toggle('hidden', !pausedByUser);
    }

    // Movimiento reducido: vuelve a la foto 1 y oculta el botón y las demás fotos.
    function applyMotionPreference() {
        if (reducedMotion.matches) {
            stopTimer();
            images.forEach((img, i) => {
                show(i, i === 0);
                if (i > 0) {
                    img.hidden = true;
                    img.setAttribute('aria-hidden', 'true');
                }
            });
            images[0].removeAttribute('aria-hidden');
            current = 0;
            busy = false;
            toggle.classList.add('hidden');
            return;
        }
        if (!ready) return;
        images.forEach((img, i) => {
            if (!revealed.has(i)) return;
            img.hidden = false;
            if (i !== current) img.setAttribute('aria-hidden', 'true');
        });
        reveal((current + 1) % images.length);
        toggle.classList.remove('hidden');
        startTimer();
    }

    toggle.addEventListener('click', () => {
        pausedByUser = !pausedByUser;
        renderToggle();
        if (pausedByUser) {
            stopTimer();
        } else {
            startTimer();
        }
    });

    // 1. Pausa con la pestaña en segundo plano.
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            startTimer();
        } else {
            stopTimer();
        }
    });

    // 2. Pausa con el hero fuera de pantalla.
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                heroVisible = entry.isIntersecting;
                if (heroVisible) {
                    startTimer();
                } else {
                    stopTimer();
                }
            });
        }, { threshold: 0.1 });
        observer.observe(banner);
    }

    reducedMotion.addEventListener('change', applyMotionPreference);

    // Las fotos 2 a 4 se habilitan después de load: no compiten con la foto 1 (LCP).
    const enable = () => {
        ready = true;
        renderToggle();
        applyMotionPreference();
    };
    if (document.readyState === 'complete') {
        enable();
    } else {
        window.addEventListener('load', enable, { once: true });
    }
}
