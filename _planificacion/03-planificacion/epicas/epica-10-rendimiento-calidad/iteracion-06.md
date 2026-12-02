# Iteración 06: Medición final, accesibilidad pendiente y cierre de la Épica 10

> **Estado:** ✅ Completada con reservas (02-12-2026; ver `bitacora-iteracion-06.md`). Decisiones de la §1.2 tomadas
> por el desarrollador el 02-12-2026 (D-04 b, D-08 b, las demás a).
> **Despliegue que se mide en la Tarea 0:** `https://0d09c90b.la-jardinera.pages.dev/` (código de la It. 05,
> `b74030c`; el push posterior solo sumó documentos) [informado].

Rótulos: **[doc]** = leído de la planificación o de una bitácora; **[código]** = leído de las fuentes o del HTML
compilado; **[medido]** = cifra de un JSON de PageSpeed o de una medición local; **[render]** = observado en el navegador
del agente sobre `http://localhost:4331`; **[inferido]** = deducción sin medición directa; **[informado]** = dato del
desarrollador.

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** antes de editar, lee `AGENTS.md` (§3, §5 y §7), `DESIGN.md` §12 y §14,
`definicion-epica.md` (§6.1 y §7), `bitacora-iteracion-05.md` §7 y esta especificación completa. Verifica con
`git status` y `git log -1` que estás en `feat/rendimiento-calidad` con `b74030c` integrado. Git es de solo lectura.
El navegador del agente solo abre `http://localhost:4331`. Sin `pnpm install/add`, `npx`, `dlx` ni `node -e`.

**Autorización de archivos (se completa al aprobar):** `src/js/modules/carousel.js`, `src/pages/index.astro`,
`src/pages/servicios.astro`, `src/components/SiteFooter.astro` (solo si ❓ D-03 = a), la bitácora de esta iteración,
`bitacora-cierre-epica-10.md`, `definicion-epica.md` (estado, §6 D-06 y casillas del §7), los JSON
`pagespeed/it06-*` y una línea en `estado-actual.md`. Los archivos protegidos (`_planificacion/README.md`, `README.md`,
`DESIGN.md`, `AGENTS.md`, `01-vision/**`) solo reciben propuestas -/+ con líneas completas verificadas.

---

## 1. Objetivo de la Iteración

1. **Medición final** con el método de D-03 sobre el despliegue de la It. 05 (Tarea 0) y, tras el push de esta
   iteración, la verificación de Accesibilidad (Tarea 5).
2. **Accesibilidad 100 en las 5 páginas de D-04** (meta de D-01): DT-24, DT-25 y DT-48, sin cambios visibles.
3. **DT-45:** desborde horizontal del distintivo «Florería Fresca» entre 768 y 1023 px.
4. **Cerrar las reservas de la It. 05** (contraste de la tarjeta `/60`, intervalo de 5 s y render en 7 viewports), si
   el desarrollador autoriza las lecturas de la §2, Tarea 3.
5. **Cierre formal de la épica:** balance antes y después, DoD casilla por casilla, deuda que pasa a la siguiente épica,
   lecciones aprendidas y propuestas -/+ para los protegidos.

No hay optimizaciones de rendimiento nuevas salvo que ❓ D-01 active la Tarea 1 (acotada y con criterio de decisión).

### 1.1 Punto de partida

**Cifras de comparación** (medianas Perf móvil · escritorio):

| Página | It. 01 (producción, Lighthouse 13.5.0) [doc] | It. 02 (`df62ce5d`, 13.6.0, línea base oficial) [doc] | It. 05 «antes» (`64426e65`) [doc] | Meta D-01 |
|:--|:--|:--|:--|:--|
| Inicio | 68 · 92 (`it01-produccion-inicio-*`) [medido] | 80 · 98 | 81 · 100 | ≥ 85 · ≥ 95 |
| Servicios | 86 · 97 [medido] | 82 · 98 | 94 · 100 | ≥ 85 · ≥ 95 |
| Suscripción Floral | 72 · 93 [medido] | 76 · 93 | 78 · 97 | ≥ 85 · ≥ 95 |
| Galería | 80 · 98 [medido] | 97 · 100 | 100 · 100 | ≥ 85 · ≥ 95 |
| Contacto | 86 · 99 [medido] | 99 · 100 | 97 · 100 | ≥ 85 · ≥ 95 |

La It. 02 reemplazó a la It. 01 como base de comparación por el cambio de Lighthouse (13.5.0 → 13.6.0) [doc]; la It. 01
se cita solo como referencia histórica en el balance.

**Auditorías de Accesibilidad que fallan hoy** (`it05-vista-previa-*-movil-c1.json`, Lighthouse 13.6.0) [medido]:

| Página | Puntaje | Auditoría (peso > 0) | Nodos | Origen [código] |
|:--|:--|:--|:--|:--|
| Inicio | 91 | `aria-prohibited-attr` | `<div … aria-label="Calificación de 5 de 5 estrellas">` por reseña | `carousel.js` L28 (DT-24) |
| Inicio | 91 | `link-name` | 4 `<a class="w-10 h-10 …">` solo de ícono | `index.astro` L457 y siguientes, «Imágenes de nuestros ramos» (DT-24) |
| Inicio | 91 | `heading-order` | `<h4>` de la franja de beneficios y `<h4>` de cada reseña | `index.astro` L141 y L157; `carousel.js` L42 (DT-25) |
| Servicios | 98 | `heading-order` | `<h3>` de las tarjetas tras el `<h1>` | `servicios.astro` L52 a L335 (DT-25) |
| Suscripción Floral, Galería, Contacto | 100 | — | — | — |

`label-content-name-mismatch` (DT-48, «Descubrir Más» con `aria-label="Desplazarse a servicios"`, `index.astro` L101)
falla con **peso 0**: no baja el puntaje, pero incumple WCAG 2.5.3 (nivel A) [medido + código]. La 404 (fuera de D-04)
salta de `<h1>` a los `<h3>` del footer (`404.astro` L29, `SiteFooter.astro` L28, L41 y L111) [código].

### 1.2 Decisiones del desarrollador ❓

| ID | Decisión | Opciones | Recomendación |
|:--|:--|:--|:--|
| ❓ D-01 | Inicio o Suscripción Floral móvil bajo 85 en la Tarea 0 | a) Brecha registrada con números y causa, sin tocar código. b) Tarea 1 acotada (ver §2) y una medición extra de esa página. c) Nueva iteración de rendimiento. | **a)**, con el criterio de la Tarea 0.4: si la mediana es 80 a 84, al menos 1 de 3 corridas ≥ 85 y el LCP lo domina la simulación de red (sin recurso nuevo antes del LCP), es brecha. b) solo si aparece una causa nueva y corregible en el JSON. |
| ❓ D-02 | Alcance de accesibilidad | a) DT-24, DT-25 y DT-48 completas. b) Solo DT-24 y DT-48 (sin tocar encabezados). | **a)**: la meta de D-01 es Accesibilidad 100 y el DoD de la épica exige DT-24 y DT-25 resueltas. |
| ❓ D-03 | Niveles de encabezado (DT-25), siempre con las mismas clases tipográficas | a) Inicio: franja de beneficios `<h4>` → `<p>` (son rótulos, no secciones) y reseñas `<h4>` → `<h3>`; Servicios: tarjetas `<h3>` → `<h2>`; footer `<h3>` → `<h2>` en las 6 páginas. b) Igual que a), pero sin tocar el footer (la 404 sigue con el salto; está fuera de D-04). | **a)**: el footer es una región de primer nivel y así la 404 también queda sin saltos; el cambio es de etiqueta, no de clases. |
| ❓ D-04 | Texto de «Descubrir más» (DT-48) | a) Quitar el `aria-label`: el nombre pasa a ser «Descubrir Más». b) `aria-label="Descubrir más servicios"` (contiene el texto visible). | **b)**: cumple 2.5.3 y conserva el destino para lectores de pantalla. |
| ❓ D-05 | Nombre accesible de los 4 enlaces de ícono (DT-24) | a) `aria-label` = «Ver ‹título de la tarjeta› en la Galería». b) `aria-labelledby` apuntando al `<h3>` de la tarjeta (exige 4 `id` nuevos). | **a)**: sin IDs nuevos y el texto dice adónde lleva. |
| ❓ D-06 | Corrección de DT-45 | a) `md:-right-6` → `md:right-0 lg:-right-6` en el distintivo (el saliente se conserva desde 1024 px). b) `overflow-x-clip` en la sección. | **a)**: no recorta sombras ni foco; cambio visible solo entre 768 y 1023 px (el distintivo deja de sobresalir 24 px). |
| ❓ D-07 | Lecturas con `browser_evaluate` (Tarea 3) | a) Autorizar la lista L-1 a L-8 completa. b) Solo L-6 a L-8 (render y ancho; sin contraste ni cronometraje). c) Ninguna: las reservas pasan a la épica siguiente. | **a)**: son lecturas en memoria sobre `localhost`, sin escribir en el repositorio; cierran 3 reservas con método y no con inferencia. |
| ❓ D-08 | Medición tras el push de esta iteración (Tarea 5) | a) 30 corridas (5 páginas × 2 × 3). b) 12 corridas: Inicio y Servicios × móvil y escritorio × 3 (las únicas páginas con cambios de marcado de contenido). c) Ninguna en vista previa; solo producción tras la fusión. | **b)**: los cambios no afectan carga ni red; basta confirmar Accesibilidad 100 y que Perf no baje. Producción: 30 corridas tras la fusión (Tarea 6.2). |
| ❓ D-09 | DT-28 (*beacon* en vistas previas) | a) Limitación aceptada: en producción responde 204. b) Desactivar Web Analytics en vistas previas desde Cloudflare (lo hace el desarrollador). | **a)**: sin efecto en producción y fuera del código. |
| ❓ D-10 | DT-31, DT-32 y DT-33 (D-06 de la épica) | a) Según la tabla de la §1.3. b) Corregir las tres en esta iteración. | **a)**: ninguna tiene medición nueva que las agrave y corregirlas amplía el alcance. |
| ❓ D-11 | DT-42 (`alt` en inglés, 5 imágenes) | a) Resolver ahora con los textos propuestos en la bitácora de la It. 02 §6 (mismo archivo que DT-24 y DT-45). b) Dejar documentada. | **a)**: es accesibilidad medible por lectores de pantalla, el texto ya está propuesto y el riesgo es nulo. Requiere confirmar los textos. |
| ❓ D-12 | DT-49 (anillo de foco `ring-primary-fixed` sobre fondos claros) | a) Dejar documentada para la épica siguiente. b) Resolver ahora con un anillo doble (cambio visible del foco). | **a)**: es un cambio de diseño que pide revisión de `DESIGN.md`. |

### 1.3 Deuda técnica abierta: clasificación

| DT | Clasificación | Justificación |
|:--|:--|:--|
| DT-11 (BOM) | Fuera de la épica | Mantenimiento oportunista; sin efecto medido. |
| DT-12 (deuda de `DESIGN.md` §5) | Fuera de la épica | Diseño, no rendimiento. |
| DT-21 (Perf móvil) | Resolver ahora (cierre) | Se cierra con la Tarea 0: meta cumplida o brecha registrada (❓ D-01). |
| DT-24 | Resolver ahora | Causa medida de Accesibilidad 91 del Inicio; DoD de la épica. |
| DT-25 | Resolver ahora | Causa medida del Inicio y de Servicios (98); DoD de la épica. |
| DT-27 (Suscripción Floral) | Resolver ahora (cierre) | Se cierra o queda como brecha con la Tarea 0 y la condición de reversión de la It. 05. |
| DT-28 | Dejar documentada | ❓ D-09. |
| DT-30 (Node 22) | Fuera de la épica | D-05 de la épica: Mantenimiento antes de abril de 2027. |
| DT-31 | Dejar documentada (limitación aceptada) | En 740×360 el panel se cierra con hamburguesa, Escape o enlace; no hay medición nueva. |
| DT-32 | Fuera de la épica | Caso de borde (redimensionar con foco en el panel) que ya existía; no lo mide PageSpeed. |
| DT-33 | Dejar documentada, con medición | L-5 mide el anillo de cierre de la modal; si queda < 3:1, pasa con DT-49 a la épica siguiente. |
| DT-34 | Fuera de la épica | Limitación ya aceptada (24-10-2026). |
| DT-35 (CLS del Inicio) | Resolver ahora (cierre) | CLS 0 / 0 / 0 en la It. 05 [doc]; se cierra si la Tarea 0 da ≤ 0,01 en las 3 corridas. |
| DT-37 (`@playwright/mcp` alfa) | Fuera de la épica | Herramienta del agente, no del sitio. |
| DT-38 (prueba de humo de los hooks) | Fuera de la épica, **bloquea la fusión** | Severidad Alta con destino «antes de fusionar a `main`»: la prueba la hace el desarrollador. |
| DT-39 (CLS de Contacto) | Resolver ahora (cierre) | CLS 0 / 0 / 0 en la It. 05 [doc]; se cierra con la Tarea 0. |
| DT-40 (`nmg2.mp4`) | Resolver ahora (cierre) | Con `preload="none"` ya no se descarga al cargar (It. 04 y 05) [doc]; se cierra con esa evidencia. |
| DT-41 (logotipo sin uso) | Dejar documentada | Retirarlo exige `git rm`, que el agente no ejecuta: se entrega el comando propuesto. |
| DT-42 (`alt` en inglés) | Resolver ahora | ❓ D-11. |
| DT-43 (`icono-192.png`) | Dejar documentada | Ahorro no medido; los JSON no lo señalan como oportunidad. |
| DT-44 (autoprueba de hooks) | Fuera de la épica | Lo confirma el desarrollador. |
| DT-45 | Resolver ahora | Desborde medido de 4 px en 768 px; ❓ D-06. |
| DT-46 (marca de agua CapCut) | Fuera de la épica | Depende de la clienta. |
| DT-47 | Resolver ahora (registro) | Ya resuelta en la It. 05; solo falta la fila en §12. |
| DT-48 | Resolver ahora | WCAG 2.5.3 nivel A; ❓ D-04. |
| DT-49 | Dejar documentada | ❓ D-12. |

**Hallazgo nuevo [código]:** los 4 enlaces de ícono de DT-24 miden `w-10 h-10` (40 × 40 px), bajo los 44 px de
`AGENTS.md` §5, regla 10. PageSpeed no lo marca (`target-size` pasa con 24 px, WCAG 2.2 AA) [medido]. Agrandarlos es un
cambio visible: se registra como deuda propuesta (DT-50) y no se corrige aquí.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Medición final de rendimiento (solo lectura)

1. **Verificar la URL:** comparar los *hash* de CSS y JS que sirve `0d09c90b` (leídos del primer JSON) con un
   `pnpm run build:cf` local de `b74030c`. Si no coinciden, detenerse y reportar.
2. **30 corridas**, una por vez:
   `node scripts/psi.mjs https://0d09c90b.la-jardinera.pages.dev<ruta> <movil|escritorio> _planificacion/04-bitacora/bitacora-epica-10/pagespeed/it06-vista-previa-<pagina>-<movil|escritorio> 3 15`.
   Si una corrida falla, se repite y se registra el error.
3. **Tabla por celda** con c1 / c2 / c3 → mediana de: Performance, LCP, FCP, TBT, CLS, Speed Index y Accesibilidad, en
   las 5 páginas × 2 estrategias, frente a la It. 02 (base oficial), a la It. 05 «antes» y a la meta de D-01. Elemento LCP
   y prioridad de `hero-2` a `hero-4` (Suscripción Floral) y de las fotos 2 a 4 (Inicio) en las 6 corridas de cada página.
4. **Criterio para Inicio y Suscripción Floral móvil** (❓ D-01):
   * Mediana ≥ 85: meta cumplida.
   * Mediana 80 a 84, al menos 1 corrida ≥ 85 y ningún recurso nuevo antes del LCP: **brecha registrada** con números,
     causa (simulación de red 4G lenta sobre un hero fotográfico) y destino.
   * Mediana < 80, o un recurso que antes no estaba antes del LCP: **detenerse** y presentar la causa con evidencia del
     JSON antes de cualquier cambio (Tarea 1).
5. **Condiciones de reversión de la It. 05** (`iteracion-05.md` §4, Escenario 7): 0 de 6 corridas con `hero-2` a
   `hero-4` en High antes de `load`; Suscripción Floral ≥ 85 móvil y ≥ 95 escritorio sin corridas móviles bajo 85; Inicio
   móvil ≥ 81. Si alguna se cumple, se reporta y se pide decisión (no se revierte por cuenta propia).
6. CLS de Inicio y Contacto (DT-35 y DT-39) y peticiones de video de la Galería (DT-40) de las mismas corridas.

* **Archivos:** 30 JSON nuevos en `pagespeed/`. **Riesgo:** cuota de la API (HTTP 429); el desarrollador define
  `PSI_API_KEY` en su sesión. **Verificación:** 30 JSON válidos, 0 coincidencias de `AIza` o `key=`. **Reversión:** no
  aplica (solo lectura).

### Tarea 1 (condicional, solo si ❓ D-01 = b)

Una sola causa nueva identificada en la Tarea 0, con un cambio de una línea o atributo en la página afectada, propuesto
con su evidencia y aprobado antes de aplicarse. **Reversión:** si la medición de la Tarea 5 no mejora la mediana de esa
página, se revierte.

### Tarea 2: Accesibilidad y DT-45 (sin cambios visibles salvo DT-45)

1. **DT-24:** en `carousel.js` L28, `role="img"` en el contenedor de estrellas (conserva el `aria-label`) y las
   estrellas internas con `aria-hidden="true"` si no lo tienen [por verificar en código]. En `index.astro`, `aria-label`
   en los 4 enlaces de ícono según ❓ D-05, con el SVG en `aria-hidden="true"`.
2. **DT-25:** etiquetas según ❓ D-03, **con las clases idénticas**.
3. **DT-48:** según ❓ D-04 (`index.astro` L101).
4. **DT-45:** según ❓ D-06 (distintivo de `index.astro`, ~L354).
5. **DT-42:** si ❓ D-11 = a, los 5 `alt` aprobados.

* **Archivos:** `carousel.js` (BOM y fin de línea conservados, DT-11), `index.astro`, `servicios.astro` y, si D-03 = a,
  `SiteFooter.astro`.
* **Riesgo:** un cambio de etiqueta altera el estilo si alguna regla de `input.css` selecciona por etiqueta (`h3`, `h4`):
  se busca antes de editar. El cambio del footer toca las 6 páginas.
* **Verificación:** build; árbol de encabezados por página (L-7); geometría idéntica en los 7 viewports salvo el
  distintivo entre 768 y 1023 px; `scrollWidth` = ancho del viewport en 768, 900 y 1023 px (L-6).
* **Reversión:** cualquier diferencia de geometría fuera de DT-45, o un estilo de encabezado que cambie, revierte ese
  archivo.

### Tarea 3: Reservas de la It. 05 (solo con ❓ D-07)

Lecturas con `browser_evaluate` en `http://localhost:4331`, sin escribir archivos del repositorio:

| ID | Página | Qué ejecuta | Para qué |
|:--|:--|:--|:--|
| L-1 | Inicio | Lee el estado de las 4 diapositivas de `#titular` (clase activa, `hidden`, opacidad calculada) y `document.documentElement.classList.contains('dark')`. | Confirmar foto y tema de cada captura de contraste. |
| L-2 | Inicio | Inyecta en memoria una regla que vuelve transparentes texto e íconos de `.hero-glass` (`color`, `fill` y `text-shadow`) y la retira tras la captura. | Fondo sin texto para el percentil 95 (método de la Épica 09 · It. 02). |
| L-3 | Inicio | Lee `getClientRects()` de cada línea del `<h1>`, del párrafo y de «Descubrir más», y su color calculado. | Zonas y color de texto para el cálculo WCAG. |
| L-4 | Suscripción Floral e Inicio | Instala un `MutationObserver` sobre las diapositivas que guarda `performance.now()` en cada cambio y lo devuelve tras 4 ciclos. | Intervalo de 5 s (Suscripción Floral) y 7 s (Inicio) con ± 0,2 s. |
| L-5 | Servicios | Abre la modal por teclado y lee `outline-color`, `outline-width` y el color de fondo del botón de cierre con `:focus-visible`. | DT-33 en claro y oscuro. |
| L-6 | Inicio, Suscripción Floral | Lee `document.documentElement.scrollWidth` e `innerWidth`. | DT-45 en 768, 900 y 1023 px, y ausencia de desborde en los 7 viewports. |
| L-7 | Inicio, Servicios, 404 | Lista `h1`–`h6` en orden con etiqueta y los primeros 40 caracteres. | Árbol de encabezados antes y después (DT-25). |
| L-8 | Las 6 | Lee la geometría (`getBoundingClientRect`) de los encabezados y enlaces tocados. | Demostrar «sin cambio visible» con números. |

* **Contraste `/60`:** 4 fotos × 7 viewports × 2 temas = 56 combinaciones, con los mínimos de la Épica 09 (acento
  ≥ 3:1, «Descubrir más» ≥ 4,5:1). Si alguna falla, se detiene y se reporta (no se cambia el tinte).
* **Render:** Inicio y Suscripción Floral en 320×640, 360×740, 412×915, 768×1024, 740×360 y 1024×768, en claro y
  oscuro (el tema con el botón del sitio), con consola.
* **Reversión:** no aplica (lecturas). Si D-07 = c, las tres reservas pasan como 🕒 PENDIENTE a la épica siguiente.

### Tarea 4: Verificación de la iteración

1. `pnpm run build:cf` sin errores; clases nuevas (`md:right-0`, `lg:-right-6` si D-06 = a) presentes en el CSS de
   `_site/_astro/`.
2. Invariantes de `AGENTS.md` §7 en `_site/**/*.html`: 0 `style="`, 0 `onclick`, 0 `<style`, 1 `<script>` sin `src` por
   página con SHA-256 `5b490c26…`, IDs únicos, 0 `href="#"` en navegación y footer.
3. 7 viewports × 2 temas en las 6 páginas para el footer (si D-03 = a) y en Inicio y Servicios para el resto; consola
   sin errores.
4. Sin puntajes locales (D-03 de la épica).

### Tarea 5: Verificación tras el push (según ❓ D-08)

El desarrollador hace commit y push y entrega la URL de la nueva vista previa. Corridas con el prefijo
`it06-cierre-vista-previa-…`. Criterio: Accesibilidad 100 en las páginas medidas, `label-content-name-mismatch` con
puntaje 1 en el Inicio y Performance sin bajar más de la varianza observada (rango de c1 a c3 de la Tarea 0).

### Tarea 6: Cierre formal de la Épica 10

1. **Balance antes y después** por página y estrategia: It. 02 (base) → It. 06 (final), con Performance, LCP, CLS y
   Accesibilidad, más los bytes: logotipos 537.306 → 14.724 B, imágenes 8.229.094 → 4.317.856 B, videos de la carga
   inicial 48.766.823 → ~1.648.000 B, CSS 46.947 → 48.777 B (fuentes autoalojadas incluidas) [doc]. La It. 01 se cita
   aparte por la diferencia de versión de Lighthouse.
2. **Producción tras la fusión:** 30 corridas `it06-produccion-*` (D-04, D-01: SEO 100 y Best Practices 100 solo
   cuentan aquí). Hasta entonces la casilla del DoD queda 🕒 PENDIENTE y la épica, «Completada con reservas».
3. **DoD de `definicion-epica.md` §7**, casilla por casilla, con evidencia o reserva con destino; D-06 de la épica
   registrada con ❓ D-10.
4. **Deuda que pasa a la siguiente épica:** DT-28 (si D-09 = a, como limitación), DT-31 a DT-33, DT-41, DT-43, DT-46,
   DT-49, DT-50 y las brechas de D-01 si las hay; DT-38 como condición previa a la fusión.
5. **Lecciones aprendidas** (en la bitácora de cierre): la varianza de PageSpeed exige mirar c1/c2/c3 y no solo la
   mediana; la prioridad High de imágenes ocultas explica las caídas de Suscripción Floral; `browser_wait_for` no
   sigue el reloj; un cambio de versión de Lighthouse obliga a rehacer la base.
6. **`bitacora-cierre-epica-10.md`** con la estructura de `bitacora-cierre-epica-09.md`, incluida la lista de pruebas
   manuales del desarrollador (celular real, teclado, lector de pantalla en el hero de Suscripción Floral, Safari si hay
   dispositivo).
7. **Propuestas -/+** (líneas completas verificadas contra el repositorio):
   * `01-vision/objetivos-y-metricas.md` §2: Performance por dispositivo (móvil ≥ 85, escritorio ≥ 95), CLS ≤ 0,1, FCP
     sin umbral, herramienta PageSpeed Insights (D-01 y D-03 de la épica).
   * `_planificacion/README.md` §12: DT-21, DT-24, DT-25, DT-27, DT-35, DT-39, DT-40, DT-42, DT-45, DT-47 y DT-48 con su
     estado; las filas DT-45 a DT-50 que aún no existen; DT-29 y DT-36 ya propuestas en la It. 05; ubicaciones de DT-24
     y DT-25 actualizadas a los `.astro`.
   * `README.md` §15 (hoja de ruta) y `DESIGN.md` (§12.4 propuesto en la It. 05; niveles de encabezado si D-03 cambia
     la jerarquía documentada).
   * `definicion-epica.md` §9: la vista previa del agente es `http://localhost:4331`, no `127.0.0.1` (DT-38) —
     editable dentro de esta iteración, no es protegido.
8. **Registro:** `bitacora-epica-10/bitacora-iteracion-06.md`, una línea en `estado-actual.md` y mensaje de commit:
   `Épica 10 - Iteración 06: accesibilidad del Inicio y Servicios, desborde de «Florería Fresca», medición final y cierre de la épica.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Header (regla 7) y script del tema (ADR-003, `5b490c26…`) intactos.
* Ninguna clase tipográfica cambia en los encabezados; solo la etiqueta.
* Sin JS ni CSS en línea, sin dependencias nuevas, sin archivos protegidos editados.
* Carruseles, videos, modales, panel móvil y tema funcionando juntos (prueba de humo en 360×740 y 1280×800).

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Medición final**
    * **Dado** el despliegue `0d09c90b` verificado contra `b74030c`,
    * **Cuando** se ejecutan las 30 corridas,
    * **Entonces** la bitácora informa c1/c2/c3 y mediana por celda [medido], y cada página bajo la meta de D-01 tiene
      causa y destino según la Tarea 0.4.
* **Escenario 2: Accesibilidad**
    * **Dado** el push de esta iteración,
    * **Entonces** Accesibilidad 100 en las páginas medidas (Tarea 5) y `label-content-name-mismatch` aprobada en el
      Inicio [medido]; árbol de encabezados sin saltos en Inicio, Servicios y 404 [render, L-7].
* **Escenario 3: Sin cambios visibles**
    * **Entonces** geometría idéntica en los 7 viewports × 2 temas salvo el distintivo entre 768 y 1023 px [render, L-8];
      `scrollWidth` = `innerWidth` en 768, 900 y 1023 px [render, L-6].
* **Escenario 4: Reservas de la It. 05**
    * **Entonces** contraste `/60` en 56 combinaciones, intervalo cronometrado y render en 7 viewports con evidencia, o
      🕒 PENDIENTE con destino si ❓ D-07 = c.
* **Escenario 5: Cierre**
    * **Dado** el DoD de la épica,
    * **Entonces** cada casilla tiene evidencia o reserva con destino; existen la bitácora de la iteración, la de cierre y
      las propuestas -/+; la casilla de producción queda 🕒 PENDIENTE hasta la fusión; ningún commit lo hace Claude Code.
