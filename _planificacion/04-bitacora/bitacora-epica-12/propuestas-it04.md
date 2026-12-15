# Propuestas -/+ de la Iteración 04 (Épica 12): archivos protegidos

Generado al cerrar la Iteración 04 (14-12-2026). **No se editó ningún archivo protegido.** Cada línea `-` es la línea completa del archivo precedida de `- ` (guion y un espacio) y cada línea `+` la propuesta precedida de `+ `. Las líneas `-` se extrajeron por programa del archivo real (sin tocar finales de línea) y se verificó que cada una existe idéntica en él.

> **Qué cubren:** (A) `DESIGN.md`: marcadores y capa de patrón (§2.11), ornamentos y patrones de temporada con las opacidades finales y las mediciones (§2.12), `Ramita` (§11.1), `SelloOrigen` (§11.8) y componentes de marca y excepción D-20 (§13). (B) `AGENTS.md`: una frase de la regla 11 que hoy solo nombra el logotipo.
>
> **Dato que cambia respecto de la épica:** los 4 SVG de `public/images/temporada/` **ya no son copia exacta** de `recursos/`: solo difieren en el atributo `opacity` del `<g>` y en el comentario (2 líneas por archivo; `git diff`). El sello sí sigue siendo copia exacta (SHA-256 `f8da3f34…d58e`).
>
> **Orden sugerido:** las 7 ediciones de `DESIGN.md` son independientes entre sí; la de `AGENTS.md` solo mantiene coherente el texto de la regla 11 con §2.12.

---

## A. `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (1 de 7)
**Sección:** §2.11 Marcadores de patrón, última viñeta
**Motivo:** La It. 04 puso el estilo que §2.11 promete («el estilo lo da el tema, en `input.css`»): la capa `::before`, el desplazamiento de las secciones alternadas, la capa ancha de las secciones angostas, la regla de `main` y el contraste forzado. Sin esto, la regla `overflow-x: clip` de `.vino-oro main` no tiene explicación en la documentación.
```diff
- - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
+ - Una clase nueva de este tipo se agrega solo con tokens y sin estilo propio; el estilo lo da el tema, en `input.css`.
+ - Con la temporada activa, `input.css` (bloque «Patrones de fondo de temporada», todo bajo `.vino-oro`) agrega a cada marcador una
+   capa `::before` **detrás** del contenido: la sección es `position: relative; isolation: isolate` y la capa va en `z-index: -1`, así que
+   queda sobre el fondo de la sección y bajo el texto, las tarjetas y los bloques de marca (que tienen fondo opaco: el banner y
+   `FranjaBeneficios` no reciben patrón, D-19). Sin cambios en el HTML. Las rutas de los SVG viven en `tokens.css`
+   (`--patron-secciones` y `--patron-footer`): sin la clase `.vino-oro` en `<html>` ninguna regla las lee y el navegador no las pide.
+ - `patron-seccion`: azulejo de 112 px. Las secciones que además llevan `bg-surface-container-low` (`index.astro` ×3 y `galeria.astro` ×2)
+   desplazan el azulejo medio azulejo (56 px × 56 px). Las que llevan `max-w-[80rem]` (Servicios y Suscripción Floral) ensanchan la capa a
+   `100vw` con `left: calc(50% - 50vw)` y `.vino-oro main` lleva `overflow-x: clip`, que recorta el exceso cuando hay barra de desplazamiento
+   sin crear un contenedor de desplazamiento (el header sticky y los anillos de foco no cambian). `patron-pie`: azulejo de 40 × 56 px.
+   Contacto y la 404 no llevan `patron-seccion`: solo reciben el patrón del pie.
+ - Con colores forzados (`@media (forced-colors: active)`) una regla explícita quita ambos patrones.
```

### Propuesta de edición — `DESIGN.md` (2 de 7)
**Sección:** §2.12 Temas de temporada, párrafo introductorio
**Motivo:** La frase «el logotipo de temporada puede existir en `public/` y en `_site/`» ya no es completa: los 4 patrones (`public/images/temporada/`) y el sello de temporada (`_astro/sello-valdivia-vino-oro.*.svg`, que Astro emite aunque la temporada esté apagada) también se despliegan sin que ninguna página los pida (reserva de la It. 04).
```diff
- Una segunda piel del sitio, activable con una constante de compilación (`src/data/temporada.js`, ADR-006; `AGENTS.md` §5, regla 11) y definida solo por variables de `tokens.css`: `.vino-oro` (41 variables, claro) y `.vino-oro.dark` (25, oscuro). Los dos modos son pieles de fondo oscuro (D-15) y las variantes `dark:` actúan en ambos (§2.1). Con `null` ninguna página referencia ni descarga un recurso de la temporada; el logotipo de temporada puede existir en `public/` y en `_site/` (§2.8). Las 41 variables (las 25 de `.vino-oro.dark` repiten las que cambian respecto del claro o que `.dark` también declara; el resto se hereda):
+ Una segunda piel del sitio, activable con una constante de compilación (`src/data/temporada.js`, ADR-006; `AGENTS.md` §5, regla 11) y definida solo por variables de `tokens.css`: `.vino-oro` (41 variables, claro) y `.vino-oro.dark` (25, oscuro). Los dos modos son pieles de fondo oscuro (D-15) y las variantes `dark:` actúan en ambos (§2.1). Con `null` ninguna página referencia ni descarga un recurso de la temporada; el logotipo, los 4 patrones de fondo y el sello de temporada pueden existir en `public/`, `_astro/` y `_site/` mientras ninguna página los referencie (§2.8, §13). Las 41 variables (las 25 de `.vino-oro.dark` repiten las que cambian respecto del claro o que `.dark` también declara; el resto se hereda):
```

### Propuesta de edición — `DESIGN.md` (3 de 7)
**Sección:** §2.12 Temas de temporada, después del párrafo «Qué no cambia de valor y por qué» (antes del contraste medido de la It. 03)
**Motivo:** Documenta los ornamentos de la It. 04, las opacidades finales elegidas por el desarrollador, el techo de opacidad de los puntos y las mediciones de contraste sobre los patrones. Incluye la nota del medallón: el ícono de corazón es el `heart` exacto de Lucide, así que **no** hay excepción en §13.
```diff
- **Qué no cambia de valor y por qué.** `--color-on-primary-container` no tiene valor de temporada y **queda verde** en ambos modos (`:root` `26 84 49`, `.dark` `180 241 193`); no lo usa ninguna clase, así que no se ve (DT-63). Tampoco tienen valor los tokens sin uso (`primary-fixed-dim`, `inverse-*`, `tertiary*`, `secondary-fixed*`, `secondary-light`, `secondary-hover`, `surface-dim` y afines), `surface-container-lowest`, `white` ni `black`.
+ **Qué no cambia de valor y por qué.** `--color-on-primary-container` no tiene valor de temporada y **queda verde** en ambos modos (`:root` `26 84 49`, `.dark` `180 241 193`); no lo usa ninguna clase, así que no se ve (DT-63). Tampoco tienen valor los tokens sin uso (`primary-fixed-dim`, `inverse-*`, `tertiary*`, `secondary-fixed*`, `secondary-light`, `secondary-hover`, `surface-dim` y afines), `surface-container-lowest`, `white` ni `black`.
+ 
+ **Ornamentos y patrones de temporada (Épica 12 · It. 04, 14-12-2026).** Con la temporada activa los componentes de marca eligen su variante con `SoloTemporada` / `SinTemporada`; con `null` las 6 páginas salen idénticas a las de la It. 03 (solo cambia el *hash* de la hoja de estilos) y ninguna pide un recurso de `/images/temporada/` [medido]:
+ 
+ | Pieza | Diseño permanente | Temporada |
+ |:--|:--|:--|
+ | Marca de sección | `Ramita` (§11.1) | `RamitaCorazon` (164 × 24; hojas y capullo en forma de corazón), elegida dentro de `Ramita.astro` |
+ | Ilustración del banner | `IlustracionTallos` | `IlustracionCorazon` (72 px, mismo lugar; holgura mínima de 8 px de 1024 a 1920 px) |
+ | Sello de origen | `sello-valdivia.svg` | `sello-valdivia-vino-oro.svg` (copia exacta del recurso; rosa `#F4B9C0` fijo, excepción D-20, §13) |
+ | Medallón «Florería Fresca» (Inicio) | ícono `flower` de Lucide | ícono `heart` de Lucide, exacto (`lucide-static` 1.88.0, ISC; trazo 1,6): no es una excepción de §13 |
+ | Comillas de reseñas | `&ldquo;` en `secondary` | sin cambio de glifo: toman el acento rosa por variable |
+ 
+ **Patrones de fondo (marcadores de §2.11).** Los 4 SVG de `public/images/temporada/` (menos de 2 KB cada uno) **ya no son copia exacta** de `recursos/` de la épica: solo cambian el atributo `opacity` del `<g>` y el comentario, calibrados el 14-12-2026:
+ 
+ | Patrón | Superficie | Claro | Oscuro |
+ |:--|:--|--:|--:|
+ | Puntos y corazones (112 × 112 px) | `patron-seccion` | 0,30 | 0,32 |
+ | Damasco de corazones (40 × 56 px) | `patron-pie` | 0,24 | 0,18 |
+ 
+ Valores de partida de la épica: 0,30 (claro) y 0,24 (oscuro) para ambos. Se separó la opacidad del damasco porque a 0,30 pesaba visiblemente más que los puntos. **Techo en claro:** los puntos no deben pasar de 0,30; a 0,36 el dorado `#E2C07E` mide 4,21:1 en el peor píxel y 2 líneas bajan de 4,5:1 (a 0,42, 3,79:1).
+ 
+ **Contraste del texto sobre los patrones (It. 04; 24 escenas: 6 páginas × 360 y 1280 px × 2 modos; 2.128 líneas dentro de los marcadores, 1.062 medidas).** Protocolo de §2.10 (percentil 95 del fondo de cada línea) y, además, el peor píxel absoluto (p100), porque los puntos cubren menos del 5 % del rectángulo de una línea y el p95 no los ve. 0 fallas en ambos:
+ 
+ | Superficie | Mínimo p95 (claro / oscuro) | Mínimo p100 (claro / oscuro) |
+ |:--|:--|:--|
+ | Sección directa sobre el patrón | 7,71 / 9,39:1 | **4,71** / 5,68:1 |
+ | Sección alternada (5 secciones) | 8,63 / 9,65:1 | 5,12 / 5,93:1 |
+ | Pie sobre el damasco | 6,51 / 8,36:1 | 5,97 / 7,88:1 |
+ 
+ El 4,71:1 (dorado `#E2C07E` sobre los puntos, claro) queda en el límite: subir la opacidad de los puntos en claro lo rompe. Se excluyen del conteo las líneas sobre fondo opaco (1.048: tarjetas, botones, banner y franja) y 18 líneas de tarjetas de reseñas fuera de la ventana; ninguna línea queda sobre un fondo translúcido sin ancestro opaco. Medido con `scripts/medir-contraste-it04-patron.mjs`.
```

### Propuesta de edición — `DESIGN.md` (4 de 7)
**Sección:** §11.1 Encabezado de sección (`EncabezadoSeccion` y `Ramita`), última línea del apartado de `Ramita`
**Motivo:** `Ramita.astro` elige su variante de temporada por dentro; las páginas (incluidas las que no se pueden tocar) no cambian.
```diff
- Medida en el Inicio: 4 por página, 176 px de ancho, 8 px de holgura hasta el título y 0 solapes (7 viewports + 390 px, ambos temas).
+ Medida en el Inicio: 4 por página, 176 px de ancho, 8 px de holgura hasta el título y 0 solapes (7 viewports + 390 px, ambos temas).
+ Con la temporada activa (Épica 12 · It. 04), `Ramita.astro` pinta `RamitaCorazon` (mismo `viewBox`, mismo `class` y mismos filetes; hojas y capullo en forma de corazón, el central en `secondary-container` con perfil `currentColor`) y la `Ramita` permanente queda dentro de `SinTemporada`, pegada a su cierre para que, apagada, el HTML salga idéntico. Todos los usos pasan por el componente.
```

### Propuesta de edición — `DESIGN.md` (5 de 7)
**Sección:** §11.8 Sello de origen (`SelloOrigen`), línea de usos
**Motivo:** `SelloOrigen.astro` importa también el sello de temporada.
```diff
- Usos: footer (96 / 112 px, decorativo, §10), «Zonas de envío» de Suscripción (128 px, `self-end`, `role="img"`) y 404 (140 px, decorativo). Mínimo 96 px. Trazo ≥ 5,61:1.
+ Usos: footer (96 / 112 px, decorativo, §10), «Zonas de envío» de Suscripción (128 px, `self-end`, `role="img"`) y 404 (140 px, decorativo). Mínimo 96 px. Trazo ≥ 5,61:1.
+ Con la temporada activa (Épica 12 · It. 04, D-20) pinta `src/assets/marca/sello-valdivia-vino-oro.svg` (un corazón en lugar de la flor central), con las mismas propiedades, el mismo tamaño mínimo y el mismo `aria-hidden` en los usos decorativos. Ver la excepción de color en §13.
```

### Propuesta de edición — `DESIGN.md` (6 de 7)
**Sección:** §13 Iconografía e imágenes, viñeta «Componentes de marca»
**Motivo:** Incorpora `IlustracionCorazon` y `RamitaCorazon` a la lista de componentes de marca.
```diff
-   Inicio los tallos se muestran solo desde `lg` (`hidden lg:block`, `w-[72px]`, holgura de 8 a 21 px respecto del texto); con 64 px había
-   solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px.
+   Inicio los tallos se muestran solo desde `lg` (`hidden lg:block`, `w-[72px]`, holgura de 8 a 21 px respecto del texto); con 64 px había
+   solape entre 964 y 1020 px y con 80 px rozaban 10 px a 768 px.
+   Con la temporada activa (Épica 12 · It. 04, D-18), el banner pinta `IlustracionCorazon` (`viewBox` 200 × 300: un tallo con un corazón grande de línea, dos ramitas con un corazón pequeño y un tercero flotante) en el mismo lugar y tamaño (`hidden lg:block`, `w-[72px]`, `text-neutral-50/25`); `IlustracionTallos` queda en `SinTemporada` en `index.astro`. Holgura mínima medida de 1024 a 1920 px: 8 px (a 1024 px, 21 px). `Ramita` elige `RamitaCorazon` por dentro (§11.1).
```

### Propuesta de edición — `DESIGN.md` (7 de 7)
**Sección:** §13 Iconografía e imágenes, viñeta «SVG de marca en línea»: excepción de color D-20
**Motivo:** D-20 pide documentar el rosa fijo del sello de temporada, igual que el del sello permanente.
```diff
- - **SVG de marca en línea (Épica 11 · It. 06):** los SVG de marca que deben heredar el color del tema viven en `src/assets/marca/` y se
-   importan como componente de Astro (en línea, sin petición). `sello-valdivia.svg` es copia exacta del maestro de la épica (SHA-256 `E93FC362…A857`).
-   Excepción de color: sus pétalos quedan fijos en `#FFC2C6` (`secondary-container`) al 65 % en ambos temas; trazos y letras en `currentColor`.
+ - **SVG de marca en línea (Épica 11 · It. 06):** los SVG de marca que deben heredar el color del tema viven en `src/assets/marca/` y se
+   importan como componente de Astro (en línea, sin petición). `sello-valdivia.svg` es copia exacta del maestro de la épica (SHA-256 `E93FC362…A857`).
+   Excepción de color: sus pétalos quedan fijos en `#FFC2C6` (`secondary-container`) al 65 % en ambos temas; trazos y letras en `currentColor`.
+   **Excepción D-20 (Épica 12 · It. 04):** `sello-valdivia-vino-oro.svg` es copia exacta de `recursos/sello-valdivia-vino-oro.svg` de la épica (SHA-256 `F8DA3F34…D58E`); su corazón queda fijo en `#F4B9C0` al 80 % en ambos modos (mismo criterio que el `#FFC2C6` del sello permanente); trazos y letras en `currentColor`. `SelloOrigen.astro` importa los dos SVG y elige con `SinTemporada` / `SoloTemporada`.
```

---

## B. `AGENTS.md`

### Propuesta de edición — `AGENTS.md` (1 de 1)
**Sección:** §5, regla 11, línea que describe qué puede existir con `null`
**Motivo:** Mantener coherente la regla con §2.12 de `DESIGN.md`: además del logotipo, los 4 patrones y el sello de temporada se despliegan (`public/images/temporada/` y `_astro/`) aunque ninguna página los referencie.
```diff
-     `null`, ninguna página referencia ni descarga recursos de la temporada (ni la clase de `<html>`, ni marcado, ni imágenes, fuentes o scripts en el HTML); el logotipo de temporada puede existir en `public/` y en `_site/` mientras ninguna página lo referencie; el CSS solo lleva sus variables y selectores inertes. Un valor inválido hace
+     `null`, ninguna página referencia ni descarga recursos de la temporada (ni la clase de `<html>`, ni marcado, ni imágenes, fuentes o scripts en el HTML); el logotipo, los 4 patrones de fondo y el sello de temporada pueden existir en `public/`, `_astro/` y `_site/` mientras ninguna página los referencie; el CSS solo lleva sus variables y selectores inertes. Un valor inválido hace
```
