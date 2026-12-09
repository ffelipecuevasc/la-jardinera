import {reviews} from '../data/reviews.js';

export function initCarousel() {
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const counter = document.getElementById('carousel-counter');
    const progress = document.getElementById('carousel-progress');
    const progressThumb = document.getElementById('carousel-progress-thumb');

    if (!track || !prevBtn || !nextBtn) return;

    // Holgura para absorber el redondeo subpíxel del navegador:
    // sin ella, scrollLeft nunca iguala exactamente al máximo.
    const EDGE_TOLERANCE = 2;

    const starSvg = `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><!-- Lucide (ISC) --><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/></svg>`;

    const getInitial = (name) => name.trim().charAt(0).toUpperCase();

    // Render de cada reseña
    // Avatar de la inicial: alterna verde y rosa. Las dos variantes van escritas completas (clases literales).
    const avatarClasses = [
        'bg-primary/10 text-primary',
        'bg-secondary/10 text-secondary dark:text-secondary-container'
    ];

    const generateCardHtml = (review, index) => {
        const stars = starSvg.repeat(review.rating);
        const avatar = avatarClasses[index % 2];
        return `
    <div role="listitem" class="flex flex-col justify-between bg-surface p-space-4 rounded-2xl shadow-sm border border-outline-variant/20 flex-none min-w-[300px] w-[85vw] md:w-[380px] snap-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <div>
            <span aria-hidden="true" class="block font-headline-xl text-headline-xl text-secondary dark:text-secondary-container leading-none h-space-4 select-none">&ldquo;</span>
            <div class="flex items-center text-warning gap-0.5 mb-space-2" role="img" aria-label="Calificación de ${review.rating} de 5 estrellas">
                ${stars}
            </div>
            <p class="font-headline-sm text-body-md text-on-surface italic leading-relaxed line-clamp-6">
                ${review.text}
            </p>
        </div>
        <div class="flex items-center gap-space-2 mt-space-4 pt-space-3 border-t border-outline-variant/30">
            <div class="w-9 h-9 rounded-full ${avatar} flex items-center justify-center font-label-md text-label-md font-semibold flex-shrink-0">
                ${getInitial(review.author)}
            </div>
            <div class="flex flex-col min-w-0">
                <h3 class="font-label-md text-label-md text-on-surface truncate">${review.author}</h3>
                <span class="font-body-xs text-body-xs text-on-surface-variant">${review.date} · Google</span>
            </div>
        </div>
    </div>`;
    };

    track.innerHTML = reviews.map(generateCardHtml).join('');

    // =================================================================
    // Geometría del desplazamiento
    // =================================================================

    const scrollAmount = () => {
        const firstCard = track.firstElementChild;
        // el gap es space-4 (2rem / 32px) según tailwind.config.js
        return firstCard ? firstCard.clientWidth + 32 : 380;
    };

    const maxScroll = () => track.scrollWidth - track.clientWidth;

    const isOverflowing = () => maxScroll() > EDGE_TOLERANCE;

    // =================================================================
    // Máscaras de borde
    // =================================================================

    const updateFades = () => {
        if (!isOverflowing()) {
            track.classList.add('is-static');
            track.classList.remove('is-at-start', 'is-at-end');
            return;
        }
        const max = maxScroll();
        track.classList.remove('is-static');
        track.classList.toggle('is-at-start', track.scrollLeft <= EDGE_TOLERANCE);
        track.classList.toggle('is-at-end', track.scrollLeft >= max - EDGE_TOLERANCE);
    };

    // =================================================================
    // Indicador de progreso
    // =================================================================

    const updateProgress = () => {
        if (!progress || !progressThumb) return;

        if (!isOverflowing()) {
            progress.classList.add('hidden');
            return;
        }
        progress.classList.remove('hidden');

        // El pulgar representa la porción visible del contenido total.
        const visibleRatio = track.clientWidth / track.scrollWidth;
        const scrolledRatio = track.scrollLeft / track.scrollWidth;

        progressThumb.style.setProperty('--thumb-size', `${visibleRatio * 100}%`);
        progressThumb.style.setProperty('--thumb-offset', `${scrolledRatio * 100}%`);
    };

    // =================================================================
    // Estado de los botones
    // =================================================================

    const updateButtons = () => {
        if (!isOverflowing()) {
            prevBtn.disabled = true;
            nextBtn.disabled = true;
            return;
        }
        const max = maxScroll();
        prevBtn.disabled = track.scrollLeft <= EDGE_TOLERANCE;
        nextBtn.disabled = track.scrollLeft >= max - EDGE_TOLERANCE;
    };

    // =================================================================
    // Contador textual
    // =================================================================

    const updateCounter = () => {
        if (!counter) return;
        const amount = scrollAmount();
        const index = amount ? Math.round(track.scrollLeft / amount) : 0;
        const current = Math.min(reviews.length, index + 1);
        const label = `${String(current).padStart(2, '0')} / ${String(reviews.length).padStart(2, '0')}`;
        // Escritura condicional: el nodo tiene aria-live, reescribirlo
        // sin cambio real haría que el lector de pantalla lo repita.
        if (counter.textContent !== label) counter.textContent = label;
    };

    // =================================================================
    // Orquestación
    // =================================================================

    // Dos cadencias distintas y deliberadas:
    // - lo visual se refresca por fotograma, para que siga al dedo;
    // - el contador espera a que el scroll se asiente, porque es
    //   aria-live y no debe dispararse en cada fotograma.
    let ticking = false;
    let settleTimeout;

    const renderVisualState = () => {
        updateFades();
        updateProgress();
        updateButtons();
    };

    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(() => {
                renderVisualState();
                ticking = false;
            });
        }
        clearTimeout(settleTimeout);
        settleTimeout = setTimeout(updateCounter, 120);
    };

    let resizeTimeout;
    const onResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            renderVisualState();
            updateCounter();
        }, 150);
    };

    track.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize);

    prevBtn.addEventListener('click', () => {
        track.scrollBy({left: -scrollAmount(), behavior: 'smooth'});
    });

    nextBtn.addEventListener('click', () => {
        track.scrollBy({left: scrollAmount(), behavior: 'smooth'});
    });

    // Estado inicial. Se difiere un fotograma para que el navegador
    // ya haya calculado el ancho real de las tarjetas recién inyectadas.
    window.requestAnimationFrame(() => {
        renderVisualState();
        updateCounter();
    });
}