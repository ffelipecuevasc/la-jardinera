# Iteración 03: Paleta Vino y Oro y Logotipo de Temporada

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §2, §2.8, §2.10, §3 y
§11.7, la definición de esta épica (§2.3, §2.4 y §2.6), las bitácoras de las Iteraciones 01 y 02 y la fila «Temporada»
del lienzo de vista previa. Trabaja con `TEMPORADA_ACTIVA = 'vino-oro'` **solo en local**: el repositorio queda en
`null` al terminar.

**Autorización explícita de esta iteración:** `src/css/tokens.css` (bloques `.vino-oro` y `.vino-oro.dark`);
`src/components/SiteHeader.astro` (logotipo de temporada); `public/logos/` (dos archivos nuevos de temporada);
`src/css/input.css` solo si una regla necesita una variable nueva. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Llenar los bloques de temporada con la paleta aprobada y poner el logotipo B, «Crema y rubor», en el header, de modo que
todo el sitio cambie de piel solo con la clase `vino-oro`.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build; SHA-256 del script del tema; capturas del Inicio en las 4 combinaciones (permanente y temporada, claro y oscuro).

### Tarea 1: Bloques de temporada [código]

Completar `.vino-oro` y `.vino-oro.dark` en `tokens.css` con los valores de la definición, §2.3. Todo token del grupo
(b) de la Iteración 01 recibe su valor de temporada; los que no cambian se omiten (heredan). En particular:

1. Superficies, textos, `primary` (dorado) y líneas (`outline-variant` como dorado).
2. Botones: el principal (hoy `primary-brand`) pasa a dorado con texto vino oscuro; el secundario (hoy `secondary`), a
   crema con texto vino.
3. Bloques de contraste fijo: tinte de la tarjeta del hero, banner y `FranjaBeneficios` en vino profundo, con un marco
   dorado interior de 1 px (variable de línea de banner: transparente en el diseño permanente).
4. Acento rosa (`secondary-container`) para comillas, corazones y el realce de «*especial*»; en el titular del hero, el
   acento «La *Jardinera*» pasa a dorado claro (`#E8C987`).
5. Selección de texto, foco y barras de desplazamiento con dorado (las superficies del navegador de la Épica 11).

### Tarea 2: Logotipo de temporada [código] [medido]

1. Desde `recursos/la-jardinera-vino-oro.png` de esta épica, generar con el mismo recorte que la Épica 11 (It. 02,
   Tarea 4) `public/logos/la-jardinera-isotipo-vino-oro.webp` (160 px, ≤ 15 KiB). Si D-09 deja el logotipo completo,
   generar `public/logos/la-jardinera-vino-oro.webp` a la medida del header.
2. En `SiteHeader.astro`, con `SinTemporada` / `SoloTemporada`: sin temporada, las dos imágenes actuales; con temporada,
   **una sola** imagen (la variante B), visible en claro y en oscuro, porque ambos fondos son oscuros. Mismo `alt`,
   `width`/`height` reales.
3. Comprobar con la temporada apagada que el navegador no pide el logotipo de temporada, y viceversa [render].

### Tarea 3: Contraste [medido]

1. Todos los pares texto/fondo de los tokens, en render real, en las 4 combinaciones.
2. Hero en temporada: protocolo de `DESIGN.md` §2.10 completo (4 fotos × 7 viewports × 2 temas, línea por línea), con
   el titular en crema y dorado. Si falla, se ajusta el tinte de la tarjeta según la regla de §11.7, nunca con scrims.

### Tarea 4: Verificación

1. Recorrido del Inicio en las 4 combinaciones y 7 viewports: ningún elemento conserva el verde de marca con la
   temporada encendida [render].
2. Temporada apagada: render idéntico al de la Iteración 02 [render].
3. Lista de exclusión: 0 coincidencias [medido].

### Tarea 5: Registro

Bitácora con la tabla de contraste, línea en `estado-actual.md`, propuesta -/+ para `DESIGN.md` (sección nueva «Temas de
temporada» con la paleta y el logotipo, y §2.8 con la regla del logotipo por tema) y mensaje de commit:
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
    * **Entonces** 0 fallas AA en las mediciones, hero incluido.
* **Escenario 3: Logotipo**
    * **Entonces** el header muestra la variante B en ambos modos y no descarga los logotipos de la otra piel.
