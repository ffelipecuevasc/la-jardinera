# Épica 12: Tema de Temporada «Vino y Oro»

> **Estado:** ⏳ Planificada. Enfoque, paleta, ornamentos, logotipo y patrones aprobados por el desarrollador el
> 22-11-2026; definición contrastada con `main` (`9dd156b`) y decisiones D-07 a D-21 resueltas el 10-12-2026 (§6).
> **Origen:** pedido del desarrollador (22-11-2026): una segunda piel visual del sitio, lista de antemano y activable a
> voluntad, sin cambiar su estructura.
> **Vista previa aprobada:** lienzo «La Jardinera — Inicio refinado (vista previa)»,
> https://claude.ai/artifact/WP9qmWePQ9hoWQTYF31uwm, fila «Temporada «Vino y Oro»». El patrón de fondo de ese lienzo
> quedó **descartado**; vale el de §2.5. Los archivos de `recursos/` son la referencia final, salvo el isotipo (§2.4).
> **Prerrequisitos:** ✅ Épica 11 (Refinamiento visual) cerrada, fusionada a `main` y desplegada el 10-12-2026 (D-01).
> **Rama de trabajo:** `feat/tema-vino-oro`, creada desde `main` (D-07). **Rama de vista previa para la clienta:**
> `temporada/vino-oro`, creada desde la rama de trabajo (D-04, It. 06).
> **Fecha objetivo de cierre:** 30-01-2027 (D-08).
> **Épica siguiente:** Épica 13, migración de Cloudflare Pages a Cloudflare Workers (fuera de alcance aquí, D-06).

---

## 1. Objetivo de la Épica

Dejar construida y apagada en el código una segunda piel visual del sitio, **«Vino y Oro»**, que el desarrollador
enciende y apaga cambiando una sola constante.

1. **Mismo sitio:** las 6 páginas, su estructura, sus textos, sus fotografías y su comportamiento no cambian. Solo
   cambian los colores, el logotipo del header, los ornamentos y un patrón de fondo.
2. **Paleta:** el vino tinto domina el fondo de todo el sitio. En modo claro es un vino profundo; en modo oscuro pasa a un
   vino casi negro. El dorado es el acento y el crema es el texto. Los dos modos de la temporada son pieles de fondo
   oscuro (D-15).
3. **Ambiente de temporada sin decirlo:** corazones dentro del lenguaje botánico, un patrón de puntos y corazones en
   las secciones y un damasco de corazones en el footer.
4. **Prohibición absoluta:** ningún texto, `alt`, metadato, nombre de clase, archivo, comentario visible ni URL del sitio
   hace referencia a fechas o celebraciones (§2.6).
5. **Interruptor limpio:** con la temporada apagada, el sitio se ve idéntico al que deja la Épica 11 y no descarga ningún
   recurso de la temporada.

---

## 2. Alcance

### 2.1 Arquitectura de colores (aprobada, punto 1)

Todos los colores del sitio pasan a variables CSS centralizadas en un archivo nuevo, **`src/css/tokens.css`**, importado
desde `src/css/input.css`, con cuatro bloques:

| Bloque | Selector | Contenido |
|:-------|:---------|:----------|
| Diseño permanente, claro | `:root` | Los valores vigentes al cierre de la Épica 11 (`main` = `9dd156b`). |
| Diseño permanente, oscuro | `.dark` | Ídem, modo oscuro. |
| Vino y Oro, claro | `.vino-oro` | Solo redefine variables (§2.3). |
| Vino y Oro, oscuro | `.vino-oro.dark` | Ídem, modo oscuro. |

`tailwind.config.js` deja de declarar hexadecimales para los colores que la temporada cambia y solo lee esas variables
con `withOpacity()`. Los colores de estado (`error`, `success`, `warning`, `info`) quedan fijos. Ningún componente se
duplica: la temporada es un bloque de variables, no una segunda hoja de estilos de componentes.

**Un token, un rol (D-14):** si un token cumple dos funciones a las que la temporada da colores distintos, la It. 01 lo
divide en dos tokens con el mismo valor actual, sin cambio visual. Casos conocidos:

* `primary-brand` → `primary-brand` (botón «Explorar Servicios» del Hero e insignia «Más popular») y
  `primary-brand-block` (fondo del banner del Inicio y de `FranjaBeneficios`, y `ring-offset` de los botones del banner).
* El acento del titular del Hero (`.fx-starlight--accent`, hoy `secondary-container` vía `theme()`) se separa del rosa
  de las comillas y de «*especial*».
* Los tokens `dark-*` se usan a la vez en bloques fotográficos y como superficies del modo oscuro (Contacto,
  Suscripción Floral, panel móvil): la It. 01 los clasifica por uso y divide los que la temporada necesite separar.

### 2.2 Mecanismo de activación (aprobado, puntos 2 a 4)

* **`src/data/temporada.js`** exporta `TEMPORADA_ACTIVA`, con valor `null` (diseño permanente) o `'vino-oro'`.
* `BaseLayout.astro` agrega la clase `vino-oro` a `<html>` **en compilación** cuando la constante vale `'vino-oro'`. Sin
  JavaScript en el navegador, así que no hay parpadeo; el script de arranque del tema (ADR-003) no cambia.
* **Variantes `dark:` en la temporada (D-15):** `tailwind.config.js` pasa de `darkMode: "class"` a
  `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']`. Con la temporada encendida, las variantes `dark:` se aplican en
  sus dos modos, y estos solo se distinguen por las variables de `.vino-oro` y `.vino-oro.dark`. Con la temporada apagada,
  el selector equivale al actual (comprobado el 10-12-2026: las 6 páginas compilan iguales salvo el *hash* del CSS).
  Excepción: los íconos de sol y luna del botón de tema siguen solo a `.dark` (variante literal `[.dark_&]:…`).
* Los componentes de temporada (ornamentos con corazón, sello con corazón, logotipo de temporada) se renderizan con un
  condicional de Astro: **con la constante en `null` no existen en el HTML**.
* **Encender en producción:** cambiar `null` por `'vino-oro'`, hacer commit y push a `main`; Cloudflare Pages publica.
  **Apagar:** volver a `null`. Ambos cambios quedan en el historial de Git y se revierten con un commit.
* **Vista previa permanente para la clienta:** la rama `temporada/vino-oro`, con la constante encendida, genera su URL
  propia de vista previa en Cloudflare Pages sin tocar producción.
* **Nombre neutro:** el código usa solo «vino-oro» / «Vino y Oro» (§2.6).

### 2.3 Paleta «Vino y Oro» (aprobada, puntos 6 y 8)

| Rol (variable de `tokens.css`) | Claro (`.vino-oro`) | Oscuro (`.vino-oro.dark`) |
|:-------------------------------|:--------------------|:--------------------------|
| Fondo de página (`background`) | `#5B1421` | `#1C080C` |
| Tarjetas (`surface`) | `#6A1B2A` | `#2A0E14` |
| Secciones alternadas, footer (`surface-container-low`) | `#4D0F1B` | `#14060A` |
| Contenedores (`surface-container`) | `#7A2535` | `#3A121B` |
| Texto principal (`on-surface`) | `#F7ECDF` | `#F3E8E0` |
| Texto secundario (`on-surface-variant`) | `#E6CFC4` | `#D4BDB4` |
| Acento, enlaces, etiquetas (`primary`) | `#E2C07E` (dorado) | `#D4B06C` |
| Botón principal (`primary-brand`): fondo / texto | `#D9B46C` / `#3A0A13` | `#C9A35E` / `#3A0A13` |
| Botón secundario: fondo / texto | `#F7ECDF` / `#5B1421` | ídem |
| Acento rosa (comillas, corazones, «*especial*») | `#F4B9C0` | `#EBA9B1` |
| Acento del titular del Hero («La *Jardinera*») | `#E8C987` | ídem (el Hero es igual en ambos modos) |
| Tinte de la tarjeta del Hero | `#2E0810` con la opacidad de la clase (`/60`) | ídem (D-16) |
| Banner y `FranjaBeneficios` (`primary-brand-block`) | `#3A0A13` con marco dorado | `#3A0E17` con marco dorado |
| Líneas y separadores | dorado al 22 % | dorado al 18 % |

**Contrastes calculados (22-11-2026; revisados el 10-12-2026) [cálculo]:**
- **Modo claro:** crema sobre vino, 11,5:1; texto secundario sobre vino, 9,0:1 (sobre tarjeta, 7,8:1); dorado sobre vino, 7,7:1 (sobre tarjeta, 6,7:1); texto del botón principal, 8,7:1; dorado sobre el banner, 9,8:1 (acento `#E8C987` sobre el banner, 10,7:1).
- **Modo oscuro:** crema, 16,0:1; texto secundario, 10,8:1; dorado, 9,4:1; texto del botón principal, 7,2:1.

Todos pasan AA; en la épica se miden en render real. La tabla fija los roles aprobados; los tokens que la It. 01 divida
o convierta (§2.1) reciben su valor de temporada en la It. 03 siguiendo estos roles.

### 2.4 Identidad gráfica de temporada (aprobada, punto 5 y 22-11-2026)

| Pieza | Diseño permanente | Vino y Oro | Archivo de referencia |
|:------|:------------------|:-----------|:----------------------|
| Logotipo del header | Isotipo de la Épica 11 (original / blanco, 160 × 116) | **Isotipo de la variante B, «Crema y rubor»** (D-09, D-10): trazo crema, pétalos rosa empolvado, hojas doradas; una sola imagen en ambos modos | Se genera desde `recursos/la-jardinera-vino-oro.png` (3446 × 3504) con `CAJA_ISOTIPO` de `scripts/optimizar-imagenes.mjs`. `recursos/la-jardinera-isotipo-vino-oro.webp` (160 × 114, otro recorte) es solo referencia visual: no se copia |
| Marca de sección | `Ramita` (`DESIGN.md` §11.1) | Ramita con hojas y flor en forma de corazón | Geometría en el lienzo (`SPRIG_HEART`) |
| Ilustración del banner | `IlustracionTallos` (72 px, arriba a la derecha, desde `lg`, solo en el banner del Inicio; `DESIGN.md` §2.7 y §13) | Variante con corazón de los tallos, **en el mismo lugar y tamaño** (D-18). `FranjaBeneficios` sigue sin ilustración | Lienzo (`big_heart`), adaptado a 72 px |
| Sello de origen | Sello B con flor (`DESIGN.md` §11.8) | Sello B con un corazón en lugar de la flor, en dorado | `recursos/sello-valdivia-vino-oro.svg` (copia exacta; rosa `#F4B9C0` fijo en ambos modos, D-20) |
| Medallón «Florería Fresca» | Ícono de flor | Ícono de corazón | — |
| Comillas de reseñas | `&ldquo;` en `text-secondary` / `dark:text-secondary-container` (plantilla de `src/js/modules/carousel.js`) | Mismo glifo en el acento rosa (solo cambia el color, por variable) | — |

### 2.5 Patrones de fondo (aprobados el 22-11-2026)

| Superficie | Patrón | Archivos (`recursos/`) |
|:-----------|:-------|:-----------------------|
| Secciones de contenido y secciones alternadas, marcadas con la clase sin estilo `patron-seccion` (D-17) | **4 · Puntos y corazones**: grilla de puntos dorados de 28 px; cada 4 × 4 celdas, un corazón rosa y uno de contorno | `patron-puntos-corazones-claro.svg`, `patron-puntos-corazones-oscuro.svg` (112 × 112) |
| Footer, marcado con la clase sin estilo `patron-pie` (D-17) | **1 · Damasco de corazones**: celosía de curvas finas con un corazón rosa en cada rombo | `patron-damasco-corazones-claro.svg`, `patron-damasco-corazones-oscuro.svg` (40 × 56) |

* Ambos azulejos se repiten sin costuras (verificado en render el 22-11-2026).
* **Intensidad de partida:** opacidad 0,30 en claro y 0,24 en oscuro. Las muestras aprobadas usaban 0,42 y 0,34, más marcadas para verlas en tamaño pequeño; el valor final se calibra en la It. 04.
* **Dónde no va el patrón:** fotografías, la tarjeta del Hero, tarjetas de reseñas, insignias, **el interior del banner y de `FranjaBeneficios`** (ambos son Patrón B desde la Épica 11, D-19), modales y el Lightbox. La sección que rodea al banner o a la franja lo lleva como cualquier otra. Así las zonas de lectura densa quedan lisas.
* **Peso:** 4 SVG de menos de 2 KB cada uno. Se sirven desde `public/images/temporada/` y solo se piden cuando la clase `.vino-oro` está activa.

### 2.6 Lista de exclusión de referencias (prohibición absoluta)

Ningún texto visible, `alt`, `title`, `aria-label`, metadato, nombre de clase, ID, archivo, carpeta, rama publicada ni
comentario que llegue a `_site/` puede contener: «valentín», «valentin», «san valentín», «enamorados», «14 de febrero»,
«14-02», «febrero», «amor y amistad» ni equivalentes en inglés («valentine», «valentines»). Se verifica por búsqueda de
texto en `_site/` y en `src/` en cada iteración. Los textos del sitio no cambian en esta épica. Las ramas `feat/tema-vino-oro`
y `temporada/vino-oro` se publican como alias `*.pages.dev` y cumplen la lista.

---

## 3. Fuera de alcance

* Fotografías nuevas o de temporada (decisión del 22-11-2026: se usan las actuales).
* Cambios de contenido, de estructura, de precios o de productos.
* Activación automática por fecha y variables de entorno de Cloudflare (descartadas: D-02).
* Migración a Cloudflare Workers: **Épica 13**.
* Imagen de Open Graph, favicon y metadatos de temporada.
* **DT-62 en el diseño permanente** (enlace activo del header sobre la foto 4, tema claro): con la temporada apagada el
  sitio debe quedar idéntico al de la Épica 11, así que la épica no la corrige; solo mide el header de temporada (D-21).

---

## 4. Plan de Iteraciones

| It. | Entregable | Resultado verificable | Obligatoria |
|:----|:-----------|:----------------------|:-----------:|
| 01 | Tokens centralizados en `src/css/tokens.css` | Todo color del sitio sale de una variable; tokens de doble rol divididos (D-14); clases `patron-seccion` y `patron-pie` puestas (D-17); render idéntico al cierre de la Épica 11 (dentro del ruido medido). | Sí |
| 02 | Interruptor de temporada | `src/data/temporada.js`, clase en `<html>` desde `BaseLayout.astro`, componentes condicionales, variante `dark:` ampliada (D-15) y prueba de que con `null` el sitio no cambia. | Sí |
| 03 | Paleta Vino y Oro y logotipo | Bloques `.vino-oro` y `.vino-oro.dark` completos; isotipo B en el header; contraste medido en las 4 combinaciones, Hero y header incluidos (D-21). | Sí |
| 04 | Ornamentos de corazón y patrones de fondo | Ramita, ilustración, sello y medallón de temporada; patrones 4 y 1 calibrados; 0 bytes de temporada con la constante en `null`. | Sí |
| 05 | Cobertura de las páginas interiores | Servicios, Suscripción Floral, Galería, Contacto y 404, con sus modales, el Lightbox y el formulario, en las 4 combinaciones. | Sí |
| 06 | Vista previa para la clienta, procedimiento de activación y cierre | Rama `temporada/vino-oro` publicada y aprobada; procedimiento de encendido y apagado documentado; verificación cruzada y bitácora de cierre. | Sí |

---

## 5. Procedimiento de activación (a validar en la It. 06)

1. **Antes de la fecha:** la clienta aprueba la URL de vista previa de `temporada/vino-oro`.
2. **Encender:** en `main`, `src/data/temporada.js` → `export const TEMPORADA_ACTIVA = 'vino-oro';`. Commit con el
   mensaje propuesto `Temporada - Activa el tema Vino y Oro.` (formato a incorporar en `AGENTS.md` §3, It. 06) y push.
   Cloudflare Pages publica en minutos.
3. **Comprobar en producción:** la clase `vino-oro` en `<html>` de las 6 páginas y el logotipo de temporada en el header.
4. **Apagar:** volver a `null`. Commit `Temporada - Vuelve al diseño permanente.` y push.
5. **Alternativa de un clic:** volver a un despliegue anterior desde el panel de Cloudflare Pages (`README.md` §8).

Claude Code puede preparar el cambio de la constante si el desarrollador se lo pide. El commit, el push y el despliegue
los hace siempre el desarrollador (`AGENTS.md` §3).

---

## 6. Decisiones

| ID | Decisión | Estado |
|:---|:---------|:-------|
| D-01 | La Épica 12 se implementa después de cerrar la Épica 11. | Decidido (22-11-2026); cumplido el 10-12-2026 |
| D-02 | Activación con una constante en el repositorio (`src/data/temporada.js`), no con variables de Cloudflare ni por fecha. | Decidido (22-11-2026) |
| D-03 | Colores centralizados en un archivo CSS propio (`src/css/tokens.css`). | Decidido (22-11-2026) |
| D-04 | Vista previa permanente en la rama `temporada/vino-oro`. | Decidido (22-11-2026) |
| D-05 | Nombre neutro «vino-oro» y lista de exclusión de §2.6. | Decidido (22-11-2026) |
| D-06 | Se sigue con Cloudflare Pages; la migración a Workers es la Épica 13. | Decidido (22-11-2026) |
| D-07 | Rama de trabajo: `feat/tema-vino-oro`, creada desde `main` (`9dd156b`). | Decidido (10-12-2026) |
| D-08 | Fecha objetivo para tener la épica cerrada: 30-01-2027. | Decidido (10-12-2026) |
| D-09 | Header de temporada con el **isotipo** recortado de la variante B (no el logotipo completo): la clienta aprobó el isotipo el 08-12-2026 (D-01-I02 de la Épica 11, `bitacora-iteracion-02.md`) [informado]. | Decidido (10-12-2026) |
| D-10 | Logotipo de temporada: variante B, «Crema y rubor». | Decidido (22-11-2026) |
| D-11 | Patrones: 4 (puntos y corazones) en las secciones de texto y 1 (damasco de corazones) en el footer. | Decidido (22-11-2026) |
| D-12 | Fotografías sin cambios. | Decidido (22-11-2026) |
| D-13 | El modo oscuro se mantiene durante la temporada, con su versión de vino casi negro. | Decidido (22-11-2026) |
| D-14 | Un token, un rol: `primary-brand` se divide en `primary-brand` (botón e insignia) y `primary-brand-block` (banner, franja y sus `ring-offset`); se aplica igual a todo token que la temporada necesite separar (§2.1). | Decidido (10-12-2026) |
| D-15 | Variante `dark:` también en la temporada: `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']`; los íconos de sol y luna siguen solo a `.dark`. | Decidido (10-12-2026) |
| D-16 | Tinte de la tarjeta del Hero de temporada: uno solo, igual en ambos modos (`#2E0810` con el `/60` de la clase). Si falla el protocolo de `DESIGN.md` §2.10, se oscurece la tinta, no la opacidad, y nunca con scrims. | Decidido (10-12-2026) |
| D-17 | Superficies con patrón marcadas con las clases sin estilo `patron-seccion` y `patron-pie`, agregadas en la It. 01. | Decidido (10-12-2026) |
| D-18 | Ilustración del banner de temporada: variante con corazón de `IlustracionTallos`, en el mismo lugar y tamaño; `FranjaBeneficios` sin ilustración. | Decidido (10-12-2026) |
| D-19 | Sin patrón dentro del banner ni de `FranjaBeneficios`; su sección contenedora lo lleva como las demás. | Decidido (10-12-2026) |
| D-20 | Sello de temporada: copia exacta de `recursos/sello-valdivia-vino-oro.svg`, con el rosa fijo `#F4B9C0` como excepción documentada (igual que el `#FFC2C6` del sello permanente). | Decidido (10-12-2026) |
| D-21 | DT-62 fuera del diseño permanente de esta épica (destino «Por decidir»); la It. 03 mide el header de temporada sobre las 4 fotos del Hero en ambos modos. | Decidido (10-12-2026) |
| D-22 | Enlace activo del header en la temporada (4,47:1 con la foto 3 a 1280×800 en tema claro, Fase C de la It. 03): excepción transitoria, resuelta junto con la DT-62 (destino «Por decidir»); la Épica 12 no cambia el color del enlace. | Decidido (14-12-2026) |
| D-23 | Texto de marca «La Jardinera» del header, tramo apagado (`--spotlight-unlit` al 32 %, 1,97 a 2,60:1): se deja como está; excepción justificada por la exención de la WCAG 1.4.3 para el texto de logotipos y nombres de marca. La regla es la misma del diseño permanente. | Decidido (14-12-2026) |
| D-24 | Selección de texto de la Galería: se quita de `galeria.astro` (`bodyClass`) solo `selection:bg-primary/20 selection:text-primary`, para que use la regla del sitio (variables de selección). Cambio deliberado del diseño permanente: de verde translúcido al estilo del sitio. | Decidido (14-12-2026) |

---

## 7. Definition of Done

* [ ] `src/css/tokens.css` es la única fuente de colores; `tailwind.config.js` solo lee variables (salvo estados).
* [ ] Con `TEMPORADA_ACTIVA = null`: render idéntico al cierre de la Épica 11 en las 6 páginas × 7 viewports × 2 temas, y
  0 peticiones a `public/images/temporada/` ni a los logotipos de temporada.
* [ ] Con `'vino-oro'`: las 6 páginas, sus modales, el Lightbox y el formulario en las 4 combinaciones, sin piezas que
  conserven el verde de marca.
* [ ] Contraste AA medido en render real en las 4 combinaciones, incluido el protocolo del Hero (`DESIGN.md` §2.10), el
  header sobre las 4 fotos (D-21) y los anillos de foco medidos con Tab real (`:focus-visible`).
* [ ] 0 coincidencias de la lista de exclusión (§2.6) en `_site/` con la temporada encendida y apagada.
* [ ] Rama `temporada/vino-oro` con URL de vista previa aprobada por la clienta.
* [ ] Procedimiento de activación (§5) probado de ida y vuelta en una rama de prueba.
* [ ] Invariantes de `AGENTS.md` §5 intactos, script del tema (ADR-003) sin cambios.
* [ ] `DESIGN.md` con la sección de temas y `AGENTS.md`/`README.md` con el procedimiento, mediante propuestas -/+.
* [ ] Rendimiento con la temporada apagada igual al cierre de la Épica 11; con la temporada encendida, registrado (con el
  número de análisis independientes de PageSpeed).

---

## 8. Riesgos

| Riesgo | Mitigación |
|:-------|:-----------|
| Convertir los colores fijos a variables altera el diseño permanente. | La It. 01 no cambia ningún valor: comparación de píxeles contra el cierre de la Épica 11. |
| Un componente conserva un color fijo y aparece verde en la temporada. | Búsqueda de hexadecimales en `src/` (It. 01) y recorrido visual de las 4 combinaciones (It. 03 y 05). |
| `theme('colors.x / 28%')` en `input.css` no resuelve bien sobre un color con `withOpacity()`. | La It. 01 reemplaza los `theme()` de color por `rgb(var(--…) / …)` y verifica el valor en el CSS compilado. |
| La variante `dark:` ampliada (D-15) cambia algo con la temporada apagada. | La It. 02 compara `_site/` y el render con la referencia; solo cambian el *hash* del CSS y las clases de los íconos de tema. |
| Una regla escrita a mano con `.dark` en `input.css` no se activa en la temporada en claro. | La It. 02 las inventaría y la It. 03 les da su valor de temporada por variable. |
| El dorado no se lee bien sobre las fotos o sobre el Hero. | Se mide con el protocolo de `DESIGN.md` §2.10; si falla, se oscurece la tinta de la tarjeta (D-16), nunca se agregan scrims. |
| El patrón compite con el texto. | Intensidad calibrada con contraste medido; patrón ausente en las zonas de lectura densa (§2.5). |
| Se cuela una referencia prohibida. | Lista de exclusión verificada por búsqueda en cada iteración. |
| Plazo: la épica termina pocas semanas antes de la temporada, con las fiestas de fin de año en medio. | D-08 (30-01-2027); la It. 06 fija la fecha de aprobación de la clienta con al menos una semana de margen. |
| La Épica 13 (Workers) solo puede empezar con la temporada apagada, y DT-30 (Node 22) presiona hacia abril de 2027. | La bitácora de cierre deja la fecha de apagado acordada y la nota de traspaso a la Épica 13. |
| Se olvida apagar la temporada. | El §5 deja la fecha de apagado acordada con la clienta en la bitácora de cierre. |