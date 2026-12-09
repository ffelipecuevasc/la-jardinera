# Bitácora de Ejecución - Épica 11 - Iteración 06

**Fecha de ejecución:** 09-12-2026
**Agente:** Claude Code
**Objetivo:** Dar a Valdivia una presencia secundaria: sello de origen (versión B, «Óvalo editorial») en 3 ubicaciones, textos con
voz del sur aprobados por la clienta y auditoría de los textos alternativos del sitio.
**Estado:** **Completada con reservas (09-12-2026).** Código en los commits `059b8fe` y `ad0df66` de `feat/refinamiento-visual`
(hechos por el desarrollador); PageSpeed final sobre la vista previa `57fab5f0` [medido]. Reservas en §8.

Rótulos: **[medido]** = medición local (build, archivos, navegador del agente sobre `http://localhost:4331`) o de la API de
PageSpeed; **[código]** = leído del código fuente; **[render]** = observado en el navegador del agente; **[inferido]** = deducción sin
medición directa; **[informado]** = dicho por el desarrollador.

## 1. Resumen ejecutivo

* **Sello de origen** en la barra inferior del footer (6 páginas, decorativo), bajo el mapa de «Zonas de envío» (`role="img"`, se
  anuncia una vez) y bajo el botón de la 404 (decorativo). SVG en línea desde `src/assets/marca/sello-valdivia.svg`, idéntico al maestro
  (SHA-256 `E93FC362…A857`) [medido].
* **Contraste del trazo** ≥ 5,61:1 en 28 escenas (2 páginas × 7 viewports × 2 temas) [medido, método en §3.4].
* **Textos de la §1.3** aplicados literalmente tras la aprobación de la clienta (D-01-I06) [informado + código].
* **Auditoría de `alt`:** 41 textos corregidos o reescritos en Inicio, Servicios, Suscripción y Galería; **3** `alt` nombran Valdivia o
  el río [código]. DT-42 estaba incompleta: los 4 `alt` de la Galería del Inicio no describían su foto.
* **PageSpeed final** (`57fab5f0`): pisos cumplidos en las 30 corridas; CLS 0 y Accesibilidad 100 en todas [medido].
* CSS 52.352 → 52.587 B (+235 B); script del tema `65a74ed8…8a67` en las 6 páginas; invariantes en 0 [medido].

## 2. Decisiones de la iteración

| ID | Decisión | Estado |
|:--|:--|:--|
| D-01-I06 | Textos de la §1.3: la clienta aprobó los 4 tal como están en la especificación, con el literal de la lancha | Resuelta (09-12-2026) [informado] |
| D-02-I06 | Las 3 ubicaciones del sello; color `text-primary` y pétalos fijos en `#FFC2C6` | Decidida [informado] |
| D-A | Quitar Valdivia y el río de Servicios 33 y 247, para que solo 3 `alt` los nombren | Decidida [informado] |
| D-B (DT-42) | Corregir las 8 filas del Inicio con los literales del desarrollador | Decidida [informado] |
| D-C | Barra inferior del footer en rejilla `md:grid-cols-[1fr_auto_1fr]`; bajo `md`, apilado y centrado | Decidida [informado] |
| D-D | Sello de «Zonas de envío» a la derecha (`self-end`); se capturaron ambas variantes | Decidida [informado] |
| D-G | `SelloOrigen.astro` en CRLF: lo convirtió el desarrollador en el editor, porque el hook bloqueó la conversión del agente (§5) | Hecha [informado; verificada en solo lectura] |
| Base PageSpeed | Línea base de Suscripción 99 / 100 aceptada (una corrida de la It. 05 ya dio 98) | Decidida [informado] |
| Palabras aceptadas | «Gift Card Floral», «Gift Cards», «Plan Premiere», «Plan Luxe», «papel kraft» y «Novias MaGu» se aceptan (aprobadas por la clienta) | Decidida [informado] |
| Regla de `alt` | Describir solo lo visible; especies solo si se reconocen sin duda (si no, color y forma); ~120 caracteres como máximo; sin adjetivos de calidad; en la Galería, `aria-label` = «Ampliar » + `alt` | Decidida [informado] |

## 3. Ejecución por tarea

### 3.1 Tarea 0: estado inicial y comprobación técnica

1. Rama `feat/refinamiento-visual`, árbol limpio, HEAD `72cfe63`. Build con 6 páginas y CSS de 52.352 B; script del tema
   `65a74ed8…8a67` en las 6 páginas [medido].
2. **Línea base de PageSpeed** de la vista previa `865450be` (Suscripción Floral, 3 corridas): móvil 99 / 99 / 99 (LCP 2,0 a 2,1 s) y
   escritorio 100 / 100 / 100, CLS 0 y Accesibilidad 100 [medido]. Frente a la It. 05 (mediana 100 en móvil), −1 punto; aceptado.
3. **Astro 7.4.0** pinta el `.svg` importado en línea, conserva `viewBox`, `role`, `<title>` y el comentario, y acepta `class`,
   `aria-hidden` y `focusable` [medido en `_site/`, con una prueba temporal en la 404 que se retiró]. No se necesitó el respaldo.
   Astro emite además `_astro/sello-valdivia.BS9m51a9.svg` (16 KB), que **ninguna página pide, precarga ni referencia** [medido].
4. Copia y maestro con el mismo SHA-256 `E93FC362C326044FC70E4FF6B877E11CBBC1A4FE7E9CD2E9A0ADD390AF24A857` (`Get-FileHash`), 16.243 B,
   LF y sin BOM [medido].

### 3.2 Tarea 1: `SelloOrigen.astro` [código]

Propiedades `class` (por defecto `w-28 h-auto text-primary`) y `decorativo` (agrega `aria-hidden="true"`); `focusable="false"`; sin JS.
CRLF y sin BOM [medido].

### 3.3 Tarea 2: ubicaciones [código]

| Ubicación | Marcado | Ancho [render] |
|:--|:--|:--|
| Footer, barra inferior | Rejilla `md:grid md:grid-cols-[1fr_auto_1fr] md:gap-space-3 md:text-left`; bajo `md`, `flex flex-col items-center text-center gap-space-2`; sello `w-24 md:w-28`, decorativo; crédito con `md:text-right` | 96 px / 112 px |
| Suscripción, bajo el mapa | `w-32 h-auto text-primary self-end mt-space-4`, `role="img"` | 128 px |
| 404, bajo el botón | `w-[140px] h-auto text-primary mx-auto block mt-space-6`, decorativo | 140 px |

### 3.4 Tarea 4: verificación

* **Build y HTML** [medido]: 0 `style="`, 0 `onclick`, 0 `<style>`, 0 `href="#"`, 0 IDs duplicados; sello en línea (nunca como `<img>`):
  1 en Inicio, Servicios, Galería y Contacto, 2 en Suscripción y la 404. CSS +235 B; las 10 clases nuevas presentes por texto
  (`md:grid`, `md:grid-cols-[1fr_auto_1fr]`, `md:gap-space-3`, `md:text-left`, `md:text-right`, `md:w-28`, `w-24`, `w-32`, `w-[140px]`,
  `self-end`).
* **Contraste del trazo (≥ 3:1)** [medido]. **Método:** color de trazo calculado por el navegador (`getComputedStyle(svg).color`) contra
  el fondo opaco real de cada ubicación (primer ancestro con `background-color` opaco; `background-image: none` en las 3), sobre la
  página renderizada en un tablero de iframes. **No es el método por píxeles** de `medir-contraste-it04.mjs`; es válido porque los 3
  fondos son planos. 28 escenas: Suscripción y ruta inexistente × 7 viewports × 2 temas.

  | Ubicación | Fondo claro / oscuro | Contraste claro / oscuro |
  |:--|:--|:--|
  | Footer | `surface-container-low` `rgb(241,238,232)` / `rgb(43,48,45)` | **5,61 / 6,88** |
  | Zonas de envío | `background` `rgb(248,247,243)` / `rgb(31,36,33)` | **6,06 / 8,07** |
  | 404 | `background` | **6,06 / 8,07** |

  Trazo `rgb(49,105,68)` en claro. Los pétalos (`#FFC2C6` al 65 %) son decorativos y no se miden.
* **Footer** [render]: 0 solapes, 0 cortes y 0 desbordes horizontales en los 7 viewports × 2 temas; desde 768 px el sello queda centrado
  exacto (desvío 0 px) con 24 px de holgura a cada lado. A 768 px el «© 2026…» ocupa 2 líneas, sin cortarse.
* **404:** al cargar, 1 solo sello en la primera pantalla. A 1280×800, al desplazarse, **los 2 sellos caben en el mismo viewport**
  (626 px entre el borde superior del primero y el inferior del segundo) [render]; captura `404-360-1280-claro-oscuro.jpeg`. Se mantiene
  por D-02-I06.
* **Lector de pantalla** [render, árbol de accesibilidad]: en Suscripción aparece 1 vez `img "Hecho a mano en Valdivia, Los Ríos,
  Chile"`; el del footer no se anuncia.
* **Consola:** solo el 404 del propio documento de prueba `/no-existe` [render].
* **Capturas «después»:** `.playwright-mcp/it06/despues/` (`zonas-derecha-…`, `zonas-centrado-…`, `footer-360-768-1024-1280-…` y
  `404-360-1280-…`). **Capturas «antes»: no se tomaron** antes de editar; se aceptan como referencia las de la It. 05b
  (`.playwright-mcp/it05b/despues/`) y la It. 05 (`.playwright-mcp/it05-despues/`). Aprendizaje para la It. 07: tomar el «antes» en la
  Tarea 0, antes de la primera edición.

### 3.5 Tarea 3: textos de la §1.3

| Ubicación | Actual | Propuesto | Aprobado y aplicado |
|:--|:--|:--|:--|
| Inicio, hero-04 (`index.astro:61`) | «Florista sonriente armando un ramo en su taller, rodeada de flores frescas» | «Florista sonriente armando un ramo en su taller de Valdivia, rodeada de flores frescas» | ✅ Literal (clienta, 09-12-2026) |
| Inicio, `suscripcion-taller` (`index.astro:366`) | «Manos cerrando un sobre de papel kraft con el sello de La Jardinera, junto a flores blancas.» | «Manos cerrando un sobre de papel kraft con el sello de La Jardinera, en nuestro taller de Valdivia.» | ✅ Literal |
| Galería, `nmg6` (`galeria.astro:575-576`) | «Ramo de autor para novia en tonos cálidos» | «Lancha decorada con hortensias blancas y hojas de roble, con la bandera de Chile en la popa, navegando por el río Calle-Calle» | ✅ Literal (`alt` y `aria-label`) |
| 404, párrafo | «El enlace que seguiste no existe o ha cambiado de lugar. Te invitamos a volver al jardín principal para seguir explorando.» | «El enlace que seguiste no existe o cambió de lugar, como los senderos después de una lluvia del sur. Te invitamos a volver al jardín principal para seguir explorando.» | ✅ Literal |

**`alt` con Valdivia o el río: exactamente 3** [código]: `index.astro:61`, `index.astro:366` y `galeria.astro:576` (su `aria-label` de la
línea 575 repite el texto). Ningún H1 ni H2 nuevo nombra la ciudad.

### 3.6 Auditoría de textos alternativos [código]

**DT-42 (contradicción):** los 5 `alt` de DT-42 (`galeria-1` a `galeria-4` y `suscripcion-taller`) se tradujeron del inglés en la
Épica 10 sin cotejarlos con la foto; `galeria-1` a `galeria-4` no la describían. Las filas 205, 240, 278 y 322 no eran de DT-42: su `alt`
era el título de la tarjeta.

| Archivo:línea | Imagen | Antes | Después |
|:--|:--|:--|:--|
| `index.astro:205` | `/images/servicio-novias.webp` | «Ramos de Novia» | «Novia con corona de flores blancas y un ramo de rosas rosadas, a bordo de una lancha» |
| `index.astro:240` | `/images/servicio-eventos.webp` | «Decoración de Eventos» | «Mesa con tulipanes en un florero de plata, vela roja, tetera de plata y tazas de colores» |
| `index.astro:278` | `/images/servicio-suscripcion.webp` | «Suscripción Residencial» | «Florista con delantal negro sosteniendo un ramo de crisantemos rosados con helechos» |
| `index.astro:322` | `/images/servicio-magu.webp` | «Novias MaGu» | «Lancha decorada con hortensias blancas y follaje, con la bandera de Chile» |
| `index.astro:475` | `/images/galeria-1.webp` | «Primer plano de flores de temporada: ranúnculos, tulipanes loro…» | «Ramo de rosas lilas y rosadas con pampas, atado con encaje, sobre tela negra» |
| `index.astro:501` | `/images/galeria-2.webp` | «Centro de mesa escultórico en florero de gres…» | «Mesa navideña de terciopelo negro con velas naranjas, flores rosadas, ramas de pino y naranjas» |
| `index.astro:527` | `/images/galeria-3.webp` | «Ramo de novia silvestre con cintas…» | «Mesa con loza azul y blanca, vela blanca y dos floreros con flores rosadas, rojas y helechos» |
| `index.astro:555` | `/images/galeria-4.webp` | «Instalación floral suspendida del techo…» | «Tres floreros de vidrio con rosas, gerberas y flores de colores sobre fondo blanco» |
| `servicios.astro:33` | `servicios/suscripcion.webp` | «Suscripción floral - Flores frescas a domicilio en Valdivia» | «Florista con delantal negro cortando tallos de flores rosadas, junto a floreros con rosas» |
| `servicios.astro:75` | `servicios/gift-cards.webp` | «Gift Cards de experiencias florales - La Jardinera» | «Florero redondo de vidrio con gerberas, crisantemos y flores rosadas y amarillas» |
| `servicios.astro:116` | `servicios/novias.webp` | «Ramos de novia y boutonnière para matrimonios» | «Novia de vestido blanco con un ramo de rosas color durazno y flores blancas y azules» |
| `servicios.astro:160` | `servicios/ramos-de-autor.webp` | «Ramos de flores de autor con diseño floral único» | «Arreglo curvo cubierto de crisantemos y flores de colores» |
| `servicios.astro:204` | `servicios/matrimonios.webp` | «Decoración floral y ambientación para matrimonios» | «Mesa larga de banquete con un arco de follaje y centros de flores blancas» |
| `servicios.astro:247` | `servicios/novios-rio.webp` | «Navegación floral para novios en lancha MaGu por el Río Calle-Calle» | «Novia con su ramo en un muelle de madera, junto a una lancha amarrada» |
| `servicios.astro:287` | `servicios/eventos.webp` | «Arreglos florales de autor para eventos y celebraciones» | «Mesa con candelabros dorados, rosas y flores moradas, tazas de porcelana y copas verdes» |
| `servicios.astro:328` | `servicios/condolencias.webp` | «Coronas y homenajes florales para condolencias» | «Arreglo de rosas y flores naranjas sobre una mesa, con faroles de madera y tela verde» |
| `suscripcion-floral.astro:173` | `suscripcion/mapa.webp` | «Mapa estilizado de zona de envío de suscripción floral» | «Mapa del radio urbano de despacho, marcado con un círculo sobre la ciudad» |

**Galería** (`alt` y `aria-label` = «Ampliar » + `alt`; 24 de 24 pares iguales [medido]):

| Imagen | Antes | Después |
|:--|:--|:--|
| `sf1` | Ramo de flores frescas para Suscripción floral | Canasto de mimbre con gerberas, rosas naranjas y flores moradas |
| `sf2` | Arreglo floral de temporada para Suscripción floral | Florero de vidrio con flores rojas y amarillas y hojas grandes, sobre una mesa al aire libre |
| `gcf1` | Gift Card física y digital para obsequios florales | Afiche navideño de Gift Card Floral con flores de pascua y 10 % de descuento en los planes |
| `ddm1` | Centro de mesa floral con arreglos de autor | Mesa con jardineras de flores rosadas y moradas, velas blancas y copas moradas |
| `ddm3` | Detalle de ambientación floral para mesa principal | Salón vidriado con lámparas de mimbre, sillones y mesas con arreglos de flores moradas y amarillas |
| `ddm4` | Composición floral para mesa de comedor | Mesa navideña de terciopelo negro con velas naranjas, flores rosadas, ramas de pino y naranjas |
| `ddm5` | Decoración floral integral para eventos | Mesa con gerberas y flores blancas, velas rosadas y copas verdes y rosadas |
| `rdn3` | Bouquet floral de novia con rosas seleccionadas | Ramo de novia de rosas rosadas y flores blancas, atado con tul y cinta |
| `rdn5` | Ramo de novia con peonías y flores delicadas | Ramo de novia de rosas rosadas, flores blancas y eucalipto |
| `rdn6` | Detalle floral artesanal en ramo de matrimonio | Ramo de novia de iris morados, flores amarillas y rosas blancas |
| `flra1` | Arreglo floral silvestre en florero de cerámica | Suculentas plantadas en un tronco de madera |
| `flra2` | Ramo de flores variadas para regalo | Suculentas en una pecera de vidrio con tierra |
| `flra3` | Composición de flores de temporada y verdes nobles | Mano sosteniendo un florero de vidrio con suculentas colgantes |
| `flra4` | Flores frescas de corte diario en taller | Cactus y suculentas en macetas sobre una bandeja de mimbre |
| `flra5` | Diseño floral artesanal en tonos vivos | Rosa fucsia, crisantemos blancos y flores rosadas sobre musgo, con un marco de ramas y rafia |
| `flra6` | Ramo escultural con flores de autor | Florero de vidrio con limones, flores blancas y ramas, sobre un pedestal blanco |
| `nmg1` | Colección Novias MaGu: arreglo floral nupcial | Novia con un ramo multicolor a bordo de la lancha |
| `nmg6` | Ramo de autor para novia en tonos cálidos | Literal de la §1.3 (§3.5) |
| `nmg7` | Retrato de novia con ramo de flores naturales | Arreglo de hortensias blancas y hojas de roble sobre la cubierta de la lancha (mismo follaje que `nmg6`) |

**Videos** (`aria-label`, solo lo que muestra el póster): `nmg2` «Ampliar video: vista aérea de una lancha navegando»; `nmg5` «Ampliar
video: estela de agua detrás de una lancha, con el logotipo de La Jardinera»; `rdn7` «Ampliar video: ramo de novia de rosas rosadas y
flores blancas».

**Se conservan** (describen la foto): hero 1 a 4 del Inicio (hero-04 con la §1.3), `suscripcion-taller` (§1.3), logotipo de Google, hero
1 a 4 y planes de Suscripción, `rdn1`, `rdn2`, `rdn4`, `sf5`, `sf7` y los videos no listados (estos últimos, genéricos: DT-56).

**Visibilidad:** ningún `alt` ni `aria-label` editado se muestra como texto; el visor de la Galería solo copia el `alt` al de la foto
ampliada y la modal de Servicios toma sus textos de `services.js` [código].

**Pasada final** (`src/pages/*.astro`, `carousel.js`, `modal.js`; `src/js/data/*.js` no tiene `alt` ni `aria-label`): sin `alt` en inglés;
palabras no españolas aceptadas (decisión de la tabla §2); un `alt=""` intencional en `servicios.astro:378` (DT-54).

### 3.7 PageSpeed final de la vista previa `57fab5f0` [medido]

`node scripts/psi.mjs <url> <estrategia> …/pagespeed/it06-vista-previa-<página>-<estrategia> <corridas> 15`, un comando por vez; todas con
código 0. Los JSON finales de Suscripción se llaman `it06-vista-previa-suscripcion-final-*` para no sobrescribir la línea base.

| Página | Corridas | Móvil Perf (mediana) | LCP móvil | Escritorio | CLS | Acc | Referencia |
|:--|--:|:--|:--|:--|--:|--:|:--|
| Inicio | 3 | 97 · 97 · 97 (**97**) | 2,4 s | 100 | 0 | 100 | It. 04: 97 / 100 |
| Suscripción Floral | 3 | 99 · 97 · 99 (**99**) | 2,2 · 2,4 · 2,2 s | 100 | 0 | 100 | Línea base It. 06: 99 / 100; It. 05: 100 / 100 |
| Ruta inexistente (404) | 3 | 100 · 100 · 100 (**100**) | 0,9 s | 100 | 0 | 100 | It. 05b: 100 / 100 |
| Servicios | 1 | 98 | 2,0 s | 100 | 0 | 100 | It. 05: 99 / 100 |
| Galería | 1 | 99 | 1,7 s | 100 | 0 | 100 | It. 05b: 100 / 100 |
| Contacto | 1 | 99 | 1,7 s | 100 | 0 | 100 | It. 05b: 100 / 100 |

Ninguna mediana baja 3 puntos o más; pisos cumplidos (móvil ≥ 85, escritorio ≥ 95, CLS ≤ 0,1, Accesibilidad 100). BP 96 y SEO 69 son
DT-28; SEO 58 en la ruta inexistente es la referencia aceptada (D8-I05b). Servicios, Galería y Contacto son 1 corrida, no mediana
[inferido: la diferencia de 1 punto está en la variación entre corridas].

## 4. Verificación de criterios de aceptación

| Escenario | Estado | Evidencia |
|:--|:--|:--|
| 1. Sello fiel (mismo SHA-256 que el maestro) | ✅ | §3.1 [medido] |
| 2. Sello en el footer de las 6 páginas, `primary`, ≥ 96 px, ambos temas | ✅ | §3.3 y §3.4 [render + medido] |
| 3. Discreción: ningún titular nombra Valdivia; ≤ 3 `alt` | ✅ | §3.5 (exactamente 3) [código] |
| 4. Textos aprobados registrados | ✅ | §3.5 [informado + código] |
| Contraste del trazo ≥ 3:1 en ambos temas | ✅ | §3.4, 28 escenas [medido] |
| Invariantes, script del tema y pisos de PageSpeed | ✅ | §3.4 y §3.7 [medido] |
| Safari y dispositivo Apple | 🕒 PENDIENTE | Sin probar |

## 5. Desviaciones, hallazgos y deuda

* **Hook `bloquear-comandos-riesgosos`:** bloqueó (1) un intérprete con código en línea para hojas de contacto de fotos y (2) la
  conversión a CRLF de `SelloOrigen.astro` (el comando incluía `bash -c`). No se buscó otra vía: las fotos se revisaron una por una y el
  desarrollador convirtió el archivo en el editor (D-G).
* **Medición de contraste por color calculado**, no por píxeles (§3.4).
* **Capturas «antes» no tomadas** (§3.4).
* **`_astro/sello-valdivia.BS9m51a9.svg`:** archivo emitido por Astro sin uso; aceptado.
* **DT-54 (nueva, Baja):** `modal.js:184` pone como `alt` de la foto principal de la modal solo el nombre del servicio y `modal.js:206`
  pone «<servicio> — fotografía N» en la galería de la modal: no describen la foto. Además, `servicios.astro:378` lleva `alt=""` en el
  marcado inicial de esa foto; se llena al abrir la modal y se deja así a propósito.
* **DT-55 (nueva, Baja, contenido):** la foto de Condolencias (`servicios/condolencias.webp`, `servicios.astro:328`) muestra una mesa con
  arreglo y faroles, no una corona ni un homenaje: no calza con el servicio. Tema para la clienta.
* **DT-56 (nueva, Baja, opcional, It. 07 o posterior):** `alt` y `aria-label` con adjetivos de calidad o genéricos:
  `galeria.astro:99-100` («de autor»), `:123-124` («elegante»), `:306-307` («fino»), `:318-319` («romántico»), `:342-343`
  («contemporáneo», «exclusivo»), `suscripcion-floral.astro:349` («exuberante»); genéricos: `aria-label` de video `galeria.astro:87`,
  `:111`, `:135`, `:184`, `:233`, `:539` y `:551`, y `alt` de los planes `suscripcion-floral.astro:211` y `:269`. `index.astro:61` queda
  fuera (texto aprobado de la §1.3).

## 6. Archivos modificados y propuestas

| Archivo | Cambio |
|:--|:--|
| `src/assets/marca/sello-valdivia.svg` | Nuevo (copia exacta del maestro) |
| `src/components/marca/SelloOrigen.astro` | Nuevo |
| `src/components/SiteFooter.astro` | Barra inferior en rejilla con el sello |
| `src/pages/suscripcion-floral.astro` | Sello bajo el mapa; `alt` del mapa |
| `src/pages/404.astro` | Sello y párrafo de la §1.3 |
| `src/pages/index.astro` | hero-04, `suscripcion-taller` y 8 filas de DT-42 |
| `src/pages/servicios.astro` | 8 `alt` |
| `src/pages/galeria.astro` | 19 pares `alt` / `aria-label` y 3 `aria-label` de video |
| `_planificacion/04-bitacora/bitacora-epica-11/pagespeed/it06-vista-previa-*.json` | 30 JSON (6 de línea base y 24 finales) |
| `_planificacion/04-bitacora/bitacora-epica-11/bitacora-iteracion-06.md` | Esta bitácora |
| `_planificacion/04-bitacora/bitacora-epica-11/propuestas-it06.md` | Propuestas -/+ (sin aplicar) |
| `_planificacion/04-bitacora/estado-actual.md` | Línea de la It. 06 |

`propuestas-it06.md`: 5 bloques para `DESIGN.md` (§10, §11.8 nuevo, §13, §14 y §15), 1 para `README.md` (§13), 3 para
`_planificacion/README.md` (DT-42, DT-54 a DT-56 y §13) y 1 para `AGENTS.md` (§5, regla 9).

## 7. Entrega a la Iteración 07

| Pendiente | Estado |
|:--|:--|
| DT-53: recorte del hero de Suscripción a 320×640 y botón de pausa sobre el relleno de la tarjeta | Por decidir |
| DT-35: CLS intermitente del Inicio móvil por la cursiva | Corregida en código, certificación en la It. 07 |
| DT-27 y DT-49: hero móvil de Suscripción y anillo de foco del botón de pausa | Corregidas en código; verificación formal en la It. 07 (PageSpeed de producción) |
| DT-50: flechas y botones de reseñas de 44-48 px | Resuelta en código; verificación en la It. 07 (falta modo oscuro) |
| DT-52: re-centrado con Tab del carrusel de Servicios bajo 768 px | It. 07 (requiere JS) |
| DT-32: foco perdido al cruzar a ≥ 1024 px con el panel móvil abierto | It. 07 |
| Botones del Lightbox (`rounded-lg p-2`) | Dimensiones sin medir |
| Safari y dispositivo Apple | Sin probar |
| Favicon poco visible en pestaña oscura (`DESIGN.md` §5.8) | Candidato de deuda |
| Fila `primary-fixed` de `DESIGN.md` §2.4 (menciona el Patrón C, sin uso) | Revisión pendiente |
| 4 WebP del logotipo completo sin uso (41.536 B) | Sin borrar; decisión del desarrollador |
| DT-54, DT-55 y DT-56 | Nuevas (§5) |
| Método | Tomar las capturas «antes» en la Tarea 0; para contraste sobre fondos no planos, usar el método por píxeles |

## 8. Reservas

1. Safari y dispositivo Apple sin probar.
2. Contraste del sello medido con color calculado (válido por fondos planos), no por píxeles.
3. Capturas «antes» de iteraciones anteriores, no propias.
4. Servicios, Galería y Contacto con 1 corrida de PageSpeed.

## 9. Mensaje de commit sugerido

`Épica 11 - Iteración 06: sello de origen de Valdivia, textos con voz del sur y auditoría de textos alternativos, bitácora y propuestas (cierre).`
