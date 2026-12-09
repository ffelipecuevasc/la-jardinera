/**
 * @file hero-carousel.js
 * @description Carrusel automático del hero del Inicio (ADR-004):
 * - Avanza cada 7 s; la foto entrante llega desde la derecha y la saliente sale por la izquierda (1 s, input.css).
 * - Pausa automática solo con la pestaña en segundo plano o con el hero fuera de pantalla (D-04).
 * - Botón de pausa/reanudación (WCAG 2.2.2, D-03): la pausa del usuario prevalece sobre las reanudaciones automáticas.
 * - Movimiento reducido (D-05): foto 1 fija, sin rotación y sin control; escucha el cambio de la preferencia.
 * - Control en píldora (Épica 11 · It. 03): contador «01 / 04» y 4 segmentos que siguen a la foto activa, más el botón de pausa.
 * - Carga diferida (D-05, Épica 10 · It. 02): la foto 2 se habilita (y se descarga) después del evento load; cada
 *   foto siguiente se habilita cuando entra la anterior, con un turno completo (7 s) de margen.
 * - Ninguna transición arranca hacia una foto que no terminó de cargar y decodificarse: el avance espera.
 */

const INTERVALO_MS = 7000;
const TRANSICION_MS = 1000; // Igual a la duración de .hero-slide en input.css.
const ETIQUETA_PAUSAR = 'Pausar presentación de imágenes';
const ETIQUETA_REANUDAR = 'Reanudar presentación de imágenes';

export function initHeroCarousel() {
    const hero = document.getElementById('titular');
    if (!hero) return;

    const slides = Array.from(hero.querySelectorAll('.hero-slide'));
    const toggle = document.getElementById('hero-carousel-toggle');
    const control = document.getElementById('hero-carousel-control');
    if (slides.length < 2 || !toggle || !control) return;

    const iconPause = toggle.querySelector('.hero-carousel-icon-pause');
    const iconPlay = toggle.querySelector('.hero-carousel-icon-play');
    const counter = document.getElementById('hero-carousel-counter');
    const segments = Array.from(control.querySelectorAll('.hero-carousel-segment'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let current = 0;
    let timer = null;
    let busy = false;
    let pausedByUser = false;
    let heroVisible = true;
    let ready = false; // true después del evento load (la foto 2 ya está habilitada).
    let waiting = false; // true mientras el avance espera que la foto entrante termine de cargar.
    const revealed = new Set([0]); // Fotos habilitadas (sin «hidden»); la 1 siempre lo está.

    const canRun = () => ready && !reducedMotion.matches && !pausedByUser && heroVisible
        && document.visibilityState === 'visible';

    const imageOf = (index) => slides[index].querySelector('img');

    function isLoaded(index) {
        const img = imageOf(index);
        return revealed.has(index) && !slides[index].hidden && img.complete && img.naturalWidth > 0;
    }

    // Habilita una foto: al quitar «hidden», el navegador elige la fuente (<source> u <img>) y la descarga.
    function reveal(index) {
        if (revealed.has(index) || reducedMotion.matches) return;
        revealed.add(index);
        const img = imageOf(index);
        img.loading = 'eager'; // La foto queda fuera del recuadro visible: sin esto, lazy podría postergarla.
        slides[index].hidden = false;
        slides[index].setAttribute('aria-hidden', 'true');
    }

    // Resuelve cuando la foto está descargada y decodificada; si falla la descarga, no resuelve (el carrusel espera).
    function whenLoaded(index) {
        reveal(index);
        const img = imageOf(index);
        const decode = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve());
        if (isLoaded(index)) return decode();
        return new Promise((resolve) => {
            img.addEventListener('load', () => decode().then(resolve), { once: true });
        });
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

        const next = (current + 1) % slides.length;
        if (!isLoaded(next)) {
            // La foto entrante aún no está lista: se espera y se reintenta (canRun se vuelve a evaluar).
            waiting = true;
            whenLoaded(next).then(() => {
                waiting = false;
                advance();
                startTimer();
            });
            return;
        }

        busy = true;
        const leaving = slides[current];
        current = next;
        const entering = slides[current];
        renderProgress();

        // La entrante parte a la derecha sin animación (por si quedó a la izquierda en otro ciclo).
        entering.classList.add('is-instant');
        entering.classList.remove('is-leaving');
        entering.removeAttribute('aria-hidden');
        void entering.offsetWidth; // Fuerza el cálculo para que la transición arranque desde la derecha.
        entering.classList.remove('is-instant');

        leaving.classList.remove('is-active');
        leaving.classList.add('is-leaving');
        leaving.setAttribute('aria-hidden', 'true');
        entering.classList.add('is-active');

        // El intervalo de 7 s se cuenta entre el inicio de dos transiciones.
        startTimer();

        // La foto siguiente se habilita ahora: tiene un turno completo para descargarse.
        reveal((current + 1) % slides.length);

        setTimeout(() => {
            leaving.classList.add('is-instant');
            leaving.classList.remove('is-leaving');
            void leaving.offsetWidth;
            leaving.classList.remove('is-instant');
            busy = false;
        }, TRANSICION_MS);
    }

    // Contador y segmento activo siguen a la foto visible. Las clases van literales para que Tailwind las compile.
    function renderProgress() {
        const texto = String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
        if (counter && counter.textContent !== texto) counter.textContent = texto;
        segments.forEach((segment, i) => {
            segment.classList.toggle('bg-secondary-container', i === current);
            segment.classList.toggle('bg-neutral-50/40', i !== current);
        });
    }

    function renderToggle() {
        toggle.setAttribute('aria-label', pausedByUser ? ETIQUETA_REANUDAR : ETIQUETA_PAUSAR);
        iconPause.classList.toggle('hidden', pausedByUser);
        iconPlay.classList.toggle('hidden', !pausedByUser);
    }

    // Movimiento reducido: vuelve a la foto 1, sin animación, y oculta el botón.
    function applyMotionPreference() {
        if (reducedMotion.matches) {
            stopTimer();
            slides.forEach((slide, i) => {
                slide.classList.add('is-instant');
                slide.classList.remove('is-leaving');
                slide.classList.toggle('is-active', i === 0);
                if (i > 0) slide.hidden = true;
            });
            slides[0].removeAttribute('aria-hidden');
            current = 0;
            busy = false;
            renderProgress();
            control.classList.add('hidden');
            return;
        }
        if (!ready) return;
        // Solo vuelven a mostrarse las fotos ya habilitadas; las demás siguen esperando su turno.
        slides.forEach((slide, i) => {
            slide.classList.remove('is-instant');
            if (!revealed.has(i)) return;
            slide.hidden = false;
            if (i !== current) slide.setAttribute('aria-hidden', 'true');
        });
        reveal((current + 1) % slides.length);
        control.classList.remove('hidden');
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

    // 1. Pausa con la pestaña en segundo plano (mismo patrón que subscription.js).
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
        observer.observe(hero);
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
