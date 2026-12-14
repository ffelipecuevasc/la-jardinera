# Iteración 03: Paleta Vino y Oro y Logotipo de Temporada

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2, §2.8, §2.10, §3,
§7 y §11.7, la definición de esta épica (§2.3, §2.4, §2.6 y decisiones D-09, D-14 a D-16 y D-21), las bitácoras de las
Iteraciones 01 y 02 y la fila «Temporada» del lienzo de vista previa. Trabaja con `TEMPORADA_ACTIVA = 'vino-oro'` **solo
en local**: el repositorio queda en `null` al terminar.

**Autorización explícita de esta iteración:** `src/css/tokens.css` (bloques `.vino-oro` y `.vino-oro.dark`);
`src/components/SiteHeader.astro` (logotipo de temporada); `public/logos/` (un archivo nuevo de temporada);
`scripts/optimizar-imagenes.mjs` (modo nuevo para el isotipo de temporada); `src/css/input.css` solo si una regla
necesita una variable nueva. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Llenar los bloques de temporada con la paleta aprobada y poner el isotipo B, «Crema y rubor», en el header, de modo que
todo el sitio cambie de piel solo con la clase `vino-oro`.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build; SHA-256 del script del tema; capturas del Inicio en las 4 combinaciones (permanente y temporada, claro y oscuro).

### Tarea 1: Bloques de temporada [código]

Completar `.vino-oro` y `.vino-oro.dark` en `tokens.css` con los valores de la definición, §2.3. Todo token de los grupos
(b) y (d) de la Iteración 01 recibe su valor de temporada según su rol; los que no cambian se omiten (heredan). Como las
variantes `dark:` están activas en ambos modos de temporada (D-15), los tokens `dark-*` de superficie y de texto también
reciben valor. En particular:

1. Superficies, textos, `primary` (dorado) y líneas (`outline-variant` como dorado).
2. Botones: el principal (`primary-brand`) pasa a dorado con texto vino oscuro; el secundario (`secondary`), a crema con
   texto vino (`on-secondary`).
3. Bloques de contraste fijo: tinta del Hero `#2E0810` en ambos modos (D-16); banner y `FranjaBeneficios`
   (`primary-brand-block`) en vino profundo, con un marco dorado interior de 1 px (variable de línea de banner:
   transparente en el diseño permanente).
4. Acento rosa para comillas, corazones y el realce de «*especial*»; acento del titular del Hero, «La *Jardinera*», en
   dorado claro `#E8C987` (token propio de la It. 01).
5. Selección de texto, foco y barras de desplazamiento con dorado (`DESIGN.md` §12.5), incluidas las reglas escritas a
   mano con `.dark` inventariadas en la It. 02.

### Tarea 2: Logotipo de temporada [código] [medido]

1. Agregar a `scripts/optimizar-imagenes.mjs` un modo que genere `public/logos/la-jardinera-isotipo-vino-oro.webp`
   desde `_planificacion/03-planificacion/epicas/epica-12-tema-vino-oro/recursos/la-jardinera-vino-oro.png` con
   `CAJA_ISOTIPO` (`{ left: 106, top: 0, width: 3275, height: 2379 }`): 160 × 116 px, ≤ 15 KiB. **No** se copia el
   `la-jardinera-isotipo-vino-oro.webp` de `recursos/` (160 × 114, otro recorte). Isotipo y no logotipo completo (D-09).
2. En `SiteHeader.astro`, con `SinTemporada` / `SoloTemporada`: sin temporada, las dos imágenes actuales; con temporada,
   **una sola** imagen (la variante B), visible en claro y en oscuro, porque ambos fondos son oscuros. Mismo `alt`,
   `width="160" height="116"`, `h-[38px] w-auto`.
3. Comprobar con la temporada apagada que el navegador no pide el logotipo de temporada, y viceversa [render].

### Tarea 3: Contraste [medido]

1. Todos los pares texto/fondo de los tokens, en render real, en las 4 combinaciones.
2. Hero en temporada: protocolo de `DESIGN.md` §2.10 completo (4 fotos × 7 viewports × 2 temas, línea por línea, 808
   mediciones), con el titular en crema y dorado, y el anillo de foco del botón de pausa medido con Tab real
   (`:focus-visible`). Si falla, se oscurece la tinta de la tarjeta (D-16), nunca la opacidad de la clase ni con scrims.
3. **Header de temporada sobre las 4 fotos (D-21):** texto de marca, enlaces neutros y enlace activo en los 7 viewports y
   ambos modos, con el método de la Épica 11 · It. 08 (`scripts/medir-contraste-it04.mjs`). La DT-62 del diseño
   permanente no se corrige aquí.

### Tarea 4: Verificación

1. Recorrido del Inicio en las 4 combinaciones y 7 viewports: ningún elemento conserva el verde de marca con la
   temporada encendida [render].
2. Temporada apagada: render idéntico al de la Iteración 02 [render].
3. Lista de exclusión: 0 coincidencias [medido].

### Tarea 5: Registro

Bitácora (con bitácora parcial al cerrar cada tarea de medición) con la tabla de contraste, línea en `estado-actual.md`,
propuesta -/+ para `DESIGN.md` (sección nueva «Temas de temporada» con la paleta y el logotipo; §2.8 con la regla del
logotipo por tema; §2.10 con la nota de DT-62 según D-21) y mensaje de commit:
`Épica 12 - Iteración 03: paleta Vino y Oro y logotipo de temporada.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Con la temporada apagada, nada cambia.
* Header de 80 px y capa tenue hermana (regla 7).
* Repositorio con `TEMPORADA_ACTIVA = null` al cerrar.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Piel completa**
    * **Dado** el Inicio con la temporada encendida, en claro y oscuro,
    * **Entonces** el fondo es vino, el texto crema, los acentos dorados y no queda verde de marca.
* **Escenario 2: Contraste**
    * **Entonces** 0 fallas AA en las mediciones, Hero y header incluidos.
* **Escenario 3: Logotipo**
    * **Entonces** el header muestra el isotipo B en ambos modos y no descarga los logotipos de la otra piel.