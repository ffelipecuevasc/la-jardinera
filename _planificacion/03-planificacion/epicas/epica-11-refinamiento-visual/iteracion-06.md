# Iteración 06: Presencia Sutil de Valdivia — Sello de Origen y Voz del Sur

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §0 y §5, `DESIGN.md` §2.8, §10 y §13,
la definición de esta épica (D-03, D-04 y §2.4), las bitácoras de las Iteraciones 02, 04 y 05, la fila de DT-42 de
`_planificacion/README.md` §12 (textos alternativos que dejó la Épica 10), el archivo maestro
`recursos/sello-valdivia.svg` de esta épica y el panel «Sello de origen · 4 versiones» de la vista previa (versión B).
La clienta pidió expresamente **no** destacar como mensaje principal que la florería está en Valdivia: todo lo de esta
iteración es secundario por diseño. No inventes decisiones ni textos fuera de la §1.3.

**Autorización explícita de esta iteración:** crear `src/assets/marca/sello-valdivia.svg` (copia exacta del archivo
maestro) y `src/components/marca/SelloOrigen.astro`; editar `src/components/SiteFooter.astro` (barra inferior),
`src/pages/suscripcion-floral.astro` (sección «Zonas de envío»), `src/pages/404.astro` y los atributos `alt` y textos
listados en la §1.3 de `src/pages/*.astro`. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Dar a Valdivia una presencia elegante y secundaria, como un sello en el envoltorio de un ramo, sin titulares ni
secciones nuevas:

1. **Idea 3, sello de origen:** el sello aprobado (versión B, «Óvalo editorial») en tres ubicaciones secundarias.
2. **Idea 4, clima y voz del sur:** pocos microtextos y textos alternativos que nombran el taller valdiviano o el
   clima del sur, aprobados por la clienta.

### 1.1 Decisiones aplicables

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-03 | Sello versión B, «Óvalo editorial»: «Hecho a mano en» / *Valdivia* / «Los Ríos · Chile». | Decidido (22-11-2026) |
| D-04 | Ideas 3 y 4; descartadas la flora del sur como ornamento y la línea de río. | Decidido (22-11-2026) |
| D-01-I06 | Confirmación de la clienta de los textos de la §1.3. | Pendiente; los textos no aprobados se conservan |
| D-02-I06 | Ubicaciones del sello (§1.2). | Propuesta; el desarrollador puede quitar una antes de empezar |

### 1.2 El sello: archivo y ubicaciones

**Archivo maestro:** `_planificacion/03-planificacion/epicas/epica-11-refinamiento-visual/recursos/sello-valdivia.svg`
(`viewBox="0 0 200 152"`, 16 KB). Textos convertidos a trazos (Montserrat 500/600 y Noto Serif Display Italic 400): no
depende de fuentes cargadas. Trazos y letras en `currentColor`; pétalos en `#FFC2C6` (`secondary-container`) al 65 %;
`role="img"` con `<title>` «Hecho a mano en Valdivia, Los Ríos, Chile».

**Destino en el código:** `src/assets/marca/sello-valdivia.svg`, importado como componente SVG de Astro dentro de
`src/components/marca/SelloOrigen.astro`. Así se renderiza **en línea**: hereda `currentColor` (`text-primary` en claro y
oscuro) y no hace una petición de red. No va en `public/`: un SVG servido como `<img>` no hereda el color del tema.

| Ubicación | Tamaño | Accesibilidad | Motivo |
|:----------|:-------|:--------------|:-------|
| Barra inferior del footer (6 páginas), junto al «© 2026» | 112 px de ancho (96 px bajo 768 px) | `aria-hidden="true"`: la barra ya dice «Valdivia, Región de Los Ríos» | Firma de origen discreta en todo el sitio |
| Suscripción Floral, sección «Zonas de envío», junto al mapa | 128 px | `role="img"` con su `<title>` | Contexto natural: dónde se hace y desde dónde se despacha |
| 404, bajo el botón «Volver al Inicio» | 140 px | `aria-hidden="true"` | Detalle de marca en una página sin contenido |

**Tamaño mínimo:** 96 px de ancho. Bajo ese tamaño las líneas pequeñas («Hecho a mano en», «Los Ríos · Chile») dejan de
leerse y el sello funciona solo como textura.

### 1.3 Textos con voz del sur (requieren D-01-I06)

Regla de la iteración: ningún H1 ni H2 nombra la ciudad; como máximo **3** textos alternativos del sitio mencionan
Valdivia o su río.

| Ubicación | Actual | Propuesto |
|:----------|:-------|:----------|
| Inicio, hero, `alt` de la foto 4 | «Florista sonriente armando un ramo en su taller, rodeada de flores frescas» | «Florista sonriente armando un ramo en su taller de Valdivia, rodeada de flores frescas» |
| Inicio, Suscripción, `alt` de `suscripcion-taller` (fijado en la Épica 10, DT-42, aprobado por el desarrollador el 02-12-2026) | «Manos cerrando un sobre de papel kraft con el sello de La Jardinera, junto a flores blancas.» | «Manos cerrando un sobre de papel kraft con el sello de La Jardinera, en nuestro taller de Valdivia.» (propuesta del 07-12-2026 sobre el texto vigente; reemplaza a la de la It. 04 original) |
| Galería, capítulo Novias MaGu, `alt` de una foto de la lancha | (el actual de esa foto) | Descripción de la foto real terminada en «… navegando por el río Calle-Calle» |
| 404, párrafo | «El enlace que seguiste no existe o ha cambiado de lugar. Te invitamos a volver al jardín principal para seguir explorando.» | «El enlace que seguiste no existe o cambió de lugar, como los senderos después de una lluvia del sur. Te invitamos a volver al jardín principal para seguir explorando.» |

Además, **auditoría de textos alternativos** del sitio: todos en español y describiendo la foto real (sin textos
heredados de la maqueta). La Épica 10 ya corrigió los 5 del Inicio (DT-42) y los 4 del hero de Suscripción Floral
(DT-36): esos se conservan salvo los de esta tabla. Los que se corrigen sin mencionar Valdivia no cuentan para el
límite de 3.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial y comprobación técnica

1. Build y SHA-256 del script del tema [medido].
2. «Después» de la It. 05 (DT-27): PageSpeed con el método de D-07 en la vista previa de la rama (URL que entrega el
   desarrollador), Suscripción Floral móvil y escritorio, 3 corridas cada uno; JSON en
   `bitacora-epica-11/pagespeed/it06-vista-previa-suscripcion-<movil|escritorio>-cN.json`. Mediana de Performance, LCP
   y CLS frente al cierre de la Épica 10 (82 en móvil). Si baja de 82, detente y avisa [medido].
3. Confirmar en Astro 7.4.0 que importar un `.svg` desde `src/` lo renderiza en línea como componente, conserva
   `viewBox`, `role` y `<title>` y acepta `class` y `aria-hidden` [código + `_site/`]. **Si no lo hace**, `SelloOrigen.astro`
   contiene el SVG en línea, copiado sin cambios del archivo maestro, y se registra la desviación.
4. Comparar con `sha256sum` el archivo copiado en `src/assets/marca/` con el maestro: deben ser idénticos.

### Tarea 1: Componente `SelloOrigen.astro` [código]

Propiedades: `class` (tamaño y color; por defecto `w-28 h-auto text-primary`) y `decorativo` (booleano: agrega
`aria-hidden="true"`). Sin JS. En modo oscuro el color sale de `text-primary` (reactivo); los pétalos se ven iguales en
ambos temas.

### Tarea 2: Ubicaciones [código]

Las tres de la §1.2, con los tamaños indicados. En el footer, la barra inferior (creada en la It. 04) queda: texto
«© 2026…» y crédito a los lados, con el sello alineado al centro vertical; bajo 768 px, apilado y centrado.

### Tarea 3: Textos [código]

Aplicar solo los textos aprobados por la clienta (D-01-I06) y la auditoría de textos alternativos. Registrar en la
bitácora la tabla con el texto actual, el propuesto y el aprobado.

### Tarea 4: Verificación

1. Build; el SVG del sello aparece en línea en `_site/` (no como `<img>`) en las 6 páginas [medido].
2. IDs únicos (el sello no tiene IDs) y 0 `style=` en el HTML compilado [medido].
3. Render real del sello en las 3 ubicaciones, en los 7 viewports × 2 temas; legible a su tamaño [render].
4. Contraste del trazo del sello (componente no textual, ≥ 3:1) sobre `surface-container-low` y `background` en ambos
   temas [medido].
5. Lector de pantalla: el footer no anuncia el sello; «Zonas de envío» lo anuncia una vez con su título.

### Tarea 5: Registro

Bitácora, línea en `estado-actual.md`, propuestas -/+ para `DESIGN.md` (§10 footer con barra inferior y sello; §13
con la convención `src/assets/marca/` para SVG de marca en línea y la excepción del color fijo de los pétalos) y para
`AGENTS.md` §5 regla 9 si el desarrollador considera que la convención nueva debe constar ahí. Mensaje de commit:
`Épica 11 - Iteración 06: sello de origen de Valdivia y textos con voz del sur.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Ningún H1 ni H2 nuevo; ninguna sección nueva.
* Footer: un solo componente y enlaces desde `NAVEGACION`.
* Sin dependencias nuevas; sin JS ni CSS en línea.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Sello fiel**
    * **Dado** `src/assets/marca/sello-valdivia.svg`,
    * **Entonces** es idéntico al archivo maestro de la épica (mismo SHA-256).
* **Escenario 2: Sello en el sitio**
    * **Dado** las 6 páginas en claro y oscuro,
    * **Entonces** el sello aparece en la barra inferior del footer en el color `primary` del tema, a ≥ 96 px de ancho.
* **Escenario 3: Discreción**
    * **Entonces** ningún titular menciona Valdivia y como máximo 3 textos alternativos la nombran.
* **Escenario 4: Textos aprobados**
    * **Entonces** cada texto cambiado figura en la bitácora con la aprobación de la clienta.