/** @type {import('tailwindcss').Config} */

function withOpacity(variableName) {
    return ({opacityValue}) => {
        if (opacityValue !== undefined) {
            return `rgb(var(${variableName}) / ${opacityValue})`;
        }
        return `rgb(var(${variableName}))`;
    };
}

module.exports = {
    /* Variante dark: (D-15, Épica 12 · It. 02): sigue a .dark y, con la temporada encendida, también a .vino-oro.
       Con la temporada apagada equivale a "class". Los íconos de tema usan [.dark_&]: para seguir solo a .dark. */
    darkMode: ['variant', '&:is(.dark *, .vino-oro *)'],
    content: [
        "./src/**/*.{astro,html,js}"
    ],
    theme: {
        extend: {
            colors: {
                /* ============================================================
                   1. SUPERFICIES — REACTIVAS (Light/Dark vía CSS Custom Properties)
                   Fuente de verdad: src/css/tokens.css (:root / .dark)
                   Ver DESIGN.md §2.2
                   ============================================================ */
                "background": withOpacity('--color-background'),
                "surface": withOpacity('--color-surface'),
                "surface-container-low": withOpacity('--color-surface-container-low'),
                "surface-container": withOpacity('--color-surface-container'),
                "surface-container-high": withOpacity('--color-surface-container-high'),

                /* ============================================================
                   2. SUPERFICIES — ESTÁTICAS
                   No requieren variante oscura: uso con opacidad reducida sobre
                   bloques de fondo fijo (Hero/CTA), o sin uso actual en el DOM.
                   Ver DESIGN.md §2.3
                   ============================================================ */
                "surface-container-highest": withOpacity('--color-surface-container-highest'),
                "surface-container-lowest": withOpacity('--color-surface-container-lowest'),
                "surface-dim": withOpacity('--color-surface-dim'),
                "surface-variant": withOpacity('--color-surface-variant'),
                "surface-bright": withOpacity('--color-surface-bright'),
                "surface-tint": withOpacity('--color-surface-tint'),
                "inverse-surface": withOpacity('--color-inverse-surface'),
                "inverse-on-surface": withOpacity('--color-inverse-on-surface'),

                /* ============================================================
                   3. TEXTO Y CONTORNOS — REACTIVOS
                   ============================================================ */
                "on-surface": withOpacity('--color-on-surface'),
                "on-surface-variant": withOpacity('--color-on-surface-variant'),
                "on-background": withOpacity('--color-on-background'),

                /* ============================================================
                   4. TEXTO Y CONTORNOS — ESTÁTICOS
                   outline-variant se usa siempre con opacidad (/20, /30): la
                   transparencia ya resuelve el contraste en ambos temas.
                   ============================================================ */
                "outline": withOpacity('--color-outline'),
                "outline-variant": withOpacity('--color-outline-variant'),

                /* ============================================================
                   5. MARCA — PRIMARY (REACTIVO)
                   "primary" = texto/ícono de acento sobre superficies reactivas
                   (nav, títulos de sección, footer). Se aclara en dark mode para
                   cumplir contraste AA. Ver DESIGN.md §2.2 y §2.4.
                   ============================================================ */
                "primary": withOpacity('--color-primary'),
                "on-primary-container": withOpacity('--color-on-primary-container'),

                /* ============================================================
                   6. MARCA — PRIMARY (ESTÁTICOS)
                   "primary-brand" congela el verde de marca (#316944) para los elementos
                   que deben verse IGUAL en ambos temas: el botón "Explorar Servicios" del Hero
                   y la insignia "Más popular". "primary-brand-block" (D-14, Épica 12) es el mismo
                   verde en su otro rol: fondo del banner del Inicio y de FranjaBeneficios y
                   ring-offset de los botones del banner. "primary-brand" lleva el texto "on-primary-brand" (D-14, Época 12 · It. 03: apagada vale lo mismo que
                   neutral-50; la temporada lo pinta distinto) y "primary-brand-block" lleva text-neutral-50: si apuntaran al
                   "primary" reactivo, el texto quedaría ilegible en dark mode. Ver DESIGN.md §2.4 y §2.12.
                   ============================================================ */
                "primary-brand": withOpacity('--color-primary-brand'),
                "primary-brand-block": withOpacity('--color-primary-brand-block'),
                /* "on-primary-brand" (D-14, Épica 12 · It. 03): texto sobre primary-brand (botón "Explorar Servicios" del Hero e insignia "Más popular"). Hoy vale lo mismo que neutral-50; la temporada lo pinta distinto. */
                "on-primary-brand": withOpacity('--color-on-primary-brand'),
                "on-primary": withOpacity('--color-on-primary'),
                "primary-container": withOpacity('--color-primary-container'),
                "primary-fixed": withOpacity('--color-primary-fixed'),
                "primary-fixed-dim": withOpacity('--color-primary-fixed-dim'),
                "on-primary-fixed-variant": withOpacity('--color-on-primary-fixed-variant'),
                "on-primary-fixed": withOpacity('--color-on-primary-fixed'),
                "inverse-primary": withOpacity('--color-inverse-primary'),

                /* ============================================================
                   7. MARCA — SECONDARY (ESTÁTICOS)
                   Autosuficientes en contraste: siempre se combinan con su
                   "on-*" correspondiente sobre un relleno propio (botones/chips).
                   ============================================================ */
                "secondary": withOpacity('--color-secondary'),
                "on-secondary": withOpacity('--color-on-secondary'),
                "secondary-container": withOpacity('--color-secondary-container'),
                "on-secondary-container": withOpacity('--color-on-secondary-container'),
                "secondary-light": withOpacity('--color-secondary-light'),
                "secondary-hover": withOpacity('--color-secondary-hover'),
                "secondary-fixed": withOpacity('--color-secondary-fixed'),
                "secondary-fixed-dim": withOpacity('--color-secondary-fixed-dim'),
                "on-secondary-fixed": withOpacity('--color-on-secondary-fixed'),
                "on-secondary-fixed-variant": withOpacity('--color-on-secondary-fixed-variant'),
                /* "hero-accent" (D-14, Épica 12): acento del titular del Hero (.fx-starlight y su variante --accent). Mismo rosa que secondary-container, que conserva el resto de los usos; la temporada los pinta distinto. */
                "hero-accent": withOpacity('--color-hero-accent'),

                /* ============================================================
                   8. MARCA — TERTIARY (ESTÁTICOS — sin uso actual en el DOM)
                   Ver DESIGN.md §5 (Notas de Auditoría)
                   ============================================================ */
                "tertiary": withOpacity('--color-tertiary'),
                "tertiary-container": withOpacity('--color-tertiary-container'),
                "tertiary-fixed": withOpacity('--color-tertiary-fixed'),
                "tertiary-fixed-dim": withOpacity('--color-tertiary-fixed-dim'),
                "on-tertiary": withOpacity('--color-on-tertiary'),
                "on-tertiary-container": withOpacity('--color-on-tertiary-container'),
                "on-tertiary-fixed": withOpacity('--color-on-tertiary-fixed'),
                "on-tertiary-fixed-variant": withOpacity('--color-on-tertiary-fixed-variant'),

                /* ============================================================
                   9. ESTADOS Y SEMÁNTICA (ESTÁTICOS — convención estándar de UI)
                   ============================================================ */
                "error": "#D96A6A",
                "on-error": "#ffffff",
                "error-container": "#ffdad6",
                "on-error-container": "#93000a",
                "warning": "#E7B857",
                "success": "#6FBF73",
                "info": "#73A8D8",

                /* ============================================================
                   10. NEUTRALES (ESTÁTICOS)
                   Uso puntual sobre bloques de color/foto que ya son fijos
                   en ambos temas (Hero, CTA de newsletter).
                   ============================================================ */
                "neutral-50": withOpacity('--color-neutral-50'),
                "neutral-100": withOpacity('--color-neutral-100'),
                "neutral-300": withOpacity('--color-neutral-300'),
                "neutral-500": withOpacity('--color-neutral-500'),
                "neutral-900": withOpacity('--color-neutral-900'),

                /* ============================================================
                   11. CONTRASTE FIJO — HERO / BLOQUES FOTOGRÁFICOS
                   NO reactivos al theme. No confundir con el sistema de dark
                   mode del sitio. Ver DESIGN.md §3.
                   ============================================================ */
                "dark-background": withOpacity('--color-dark-background'),
                "dark-on-background": withOpacity('--color-dark-on-background'),
                "dark-surface-container-low": withOpacity('--color-dark-surface-container-low'),
                "dark-surface-variant": withOpacity('--color-dark-surface-variant'),
                "dark-neutral-50": withOpacity('--color-dark-neutral-50'),
                "dark-neutral-100": withOpacity('--color-dark-neutral-100'),
                "dark-neutral-300": withOpacity('--color-dark-neutral-300'),
                "dark-on-surface-variant": withOpacity('--color-dark-on-surface-variant'),

                /* ============================================================
                   12. SUPERFICIE DEL MODO OSCURO (ESTÁTICOS, D-14 · Épica 12)
                   Se usan solo con la variante dark: sobre superficies del sitio.
                   Los bloques fotográficos conservan dark-background,
                   dark-on-background y dark-neutral-100 (grupo 11). Hoy valen lo
                   mismo que ellos; la temporada los pinta distinto. Ver DESIGN.md §3.
                   ============================================================ */
                /* "surface-dark": fondo de los campos del formulario de Contacto y velo de un panel de Suscripción Floral, en modo oscuro. */
                "surface-dark": withOpacity('--color-surface-dark'),
                /* "on-surface-dark": texto de tarjetas y campos sobre superficies del modo oscuro (Contacto, Suscripción Floral y 404). */
                "on-surface-dark": withOpacity('--color-on-surface-dark'),
                /* "outline-dark": borde de los campos del formulario de Contacto en modo oscuro. */
                "outline-dark": withOpacity('--color-outline-dark'),
            },
            borderRadius: {
                "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "glass": "1.25rem"
            },
            boxShadow: {
                "glass": "inset 0 1px 0 rgb(255 255 255 / 0.12), 0 30px 70px -30px rgb(var(--color-neutral-900) / 0.6)"
            },
            maxWidth: {
                "hero-glass": "55rem",
                "hero-copy": "34em"
            },
            spacing: {
                "space-1": "0.5rem",
                "space-10": "5rem",
                "space-8": "4rem",
                "gutter": "1.5rem",
                "margin-mobile": "1.25rem",
                "container-max": "80rem",
                "space-6": "3rem",
                "section-gap": "7.5rem",
                "space-5": "2.5rem",
                "space-unit": "0.5rem",
                "space-2": "1rem",
                "margin-desktop": "2.5rem",
                "space-3": "1.5rem",
                "space-4": "2rem",
                "segment": "1.375rem"
            },
            fontFamily: {
                "label-md": ["Montserrat", "sans-serif"],
                "headline-lg": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
                "display-hero-mobile": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
                "body-xs": ["Montserrat", "sans-serif"],
                "body-sm": ["Montserrat", "sans-serif"],
                "label-lg": ["Montserrat", "sans-serif"],
                "headline-sm": ["Noto Serif", "serif"],
                "display-hero": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
                "headline-md": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
                "body-md": ["Montserrat", "sans-serif"],
                "label-sm": ["Montserrat", "sans-serif"],
                "headline-xl-mobile": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"],
                "body-lg": ["Montserrat", "sans-serif"],
                "headline-xl": ["Noto Serif Display", "Noto Serif Display Fallback", "serif"]
            },
            fontSize: {
                "label-md": ["12px", {"lineHeight": "16px", "letterSpacing": "0.08em", "fontWeight": "600"}],
                "headline-lg": ["32px", {"lineHeight": "40px", "fontWeight": "400"}],
                "display-hero-mobile": ["44px", {
                    "lineHeight": "48px",
                    "letterSpacing": "-0.02em",
                    "fontWeight": "400"
                }],
                "body-xs": ["12px", {"lineHeight": "16px", "fontWeight": "400"}],
                "body-sm": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
                "label-lg": ["14px", {"lineHeight": "20px", "letterSpacing": "0.06em", "fontWeight": "600"}],
                "headline-sm": ["18px", {"lineHeight": "26px", "fontWeight": "400"}],
                "display-hero": ["70px", {"lineHeight": "72px", "letterSpacing": "-0.025em", "fontWeight": "500"}],
                "headline-md": ["25px", {"lineHeight": "29px", "letterSpacing": "-0.01em", "fontWeight": "400"}],
                "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                "label-sm": ["11px", {"lineHeight": "14px", "letterSpacing": "0.05em", "fontWeight": "500"}],
                "headline-xl-mobile": ["36px", {"lineHeight": "40px", "letterSpacing": "-0.015em", "fontWeight": "400"}],
                "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                "headline-xl": ["52px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "400"}]
            }
        }
    },
    plugins: [],
}