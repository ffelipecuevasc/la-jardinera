# Iteración 05: Cobertura de las Páginas Interiores

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, `DESIGN.md` §8, §11.4, §11.5 y
§11.6, la definición de esta épica (en especial D-14 y D-15: las variantes `dark:` están activas en ambos modos de la
temporada y los tokens `dark-*` son variables) y las bitácoras de las Iteraciones 01 a 04. Recorre las 5 páginas
interiores con la temporada encendida (solo en local) antes de editar.

**Autorización explícita de esta iteración:** solo correcciones de color y de variante de ornamento en
`src/pages/servicios.astro`, `suscripcion-floral.astro`, `galeria.astro`, `contacto.astro` y `404.astro`, en
`src/components/secciones/FranjaBeneficios.astro`, en las plantillas de `src/js/modules/*.js` y en `src/css/tokens.css`.
Ningún cambio de estructura ni de texto. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Confirmar que la piel «Vino y Oro» cubre todo el sitio, incluidos los estados que no se ven al cargar la página: modales,
acordeones, Lightbox, formulario con errores y la 404.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build, SHA-256 del script del tema y capturas de las 5 páginas en las 4 combinaciones.

### Tarea 1: Recorrido con la temporada encendida [render]

Por página, en 360 y 1280 px y en claro y oscuro, listar cada elemento que conserve un color del diseño permanente o
tenga contraste dudoso:

* **Servicios:** catálogo y las 8 modales (panel, rótulo sobre foto, galería, `.modal-prose`, botón «Cotizar»).
* **Suscripción Floral:** hero de la página (con su botón de pausa y el anillo de foco medido con Tab real, criterio de
  `DESIGN.md` §2.10, DT-49), condiciones, mapa de «Zonas de envío» con el sello, planes (anillo del plan destacado e
  insignia «Más popular», que sigue a `primary-brand`), acordeón y `FranjaBeneficios`.
* **Galería:** encabezado, capítulos, acordeón, bloque «Novias MaGu» y Lightbox (fondo, controles, foco).
* **Contacto:** tarjetas de WhatsApp y correo, campos, foco, estado de envío y mensajes de error.
* **404:** número, título, botón (`bg-primary text-neutral-50 dark:text-on-primary`, que sin D-15 daba ≈1,6:1 en
  temporada clara) y ornamento.

### Tarea 2: Correcciones [código]

Cada hallazgo se corrige en el nivel más bajo posible: primero una variable que faltaba en `tokens.css`, después la
clase del componente. Nunca un color fijo nuevo. Los bloques de contraste fijo de las modales y del Lightbox pasan a vino
profundo con la temporada.

### Tarea 3: Contraste [medido]

Todos los pares de texto de las 5 páginas y de los estados de la Tarea 1, en las 4 combinaciones. El texto sobre
fotografía (rótulos de las modales, capítulos de la Galería) se mide con el método de §2.10.

### Tarea 4: Verificación

1. Con la temporada apagada, las 5 páginas son idénticas a la Iteración 04 [render].
2. Con la temporada encendida: 0 elementos con verde de marca en las 4 combinaciones [render].
3. Interacciones iguales a las de la Tarea 0 (modales con trampa de foco y `Escape`, acordeones, Lightbox, formulario sin
   enviar, 404 anidada).
4. Lista de exclusión: 0 coincidencias.

### Tarea 5: Registro

Bitácora con la tabla de hallazgos y su corrección, línea en `estado-actual.md` y mensaje de commit:
`Épica 12 - Iteración 05: cobertura del tema Vino y Oro en las páginas interiores.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Estructura, textos y comportamiento de las 5 páginas sin cambios.
* Contrato de datos de `services.js` intacto.
* Repositorio con `TEMPORADA_ACTIVA = null` al cerrar.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Cobertura total**
    * **Dado** las 6 páginas y sus estados interactivos con la temporada encendida,
    * **Entonces** ningún elemento conserva colores del diseño permanente.
* **Escenario 2: Contraste**
    * **Entonces** 0 fallas AA medidas en las 4 combinaciones.
* **Escenario 3: Sin efectos colaterales**
    * **Dado** la temporada apagada,
    * **Entonces** las 6 páginas son idénticas a la referencia de la Iteración 04.