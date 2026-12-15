# Constitución Operativa — `_planificacion/`

> Carpeta de planificación y gobernanza del sitio de **La Jardinera Florería** (Valdivia, Chile).
> Antes se llamaba `_antigravity/`. Se renombró en la Épica 07 porque el proyecto ahora trabaja con más de un agente
> de IA (Antigravity y Claude Code) bajo las mismas reglas.
>
> **Esta carpeta no se publica en producción.** El comando de compilación de Cloudflare Pages la excluye.

---

## 1. Propósito

`_planificacion/` es la memoria del proyecto: qué se quiere construir (visión), con qué reglas (arquitectura), en qué
orden (épicas e iteraciones) y qué se hizo realmente (bitácoras). Permite que cualquier agente o persona retome el
trabajo sin depender del historial de una conversación.

Principio rector: **ningún cambio de código sin una iteración que lo especifique, y ninguna iteración cerrada sin una
bitácora que lo demuestre.**

---

## 2. Roles y jerarquía de documentos

### 2.1 Roles

| Rol             | Responsabilidades                                                                                  |
|:----------------|:---------------------------------------------------------------------------------------------------|
| Desarrollador   | Aprueba épicas e iteraciones, edita `AGENTS.md`, `README.md` y `DESIGN.md`, hace *commits*, *push*, *merge* y gestiona Cloudflare. |
| Agente de IA    | Redacta especificaciones cuando se le piden, ejecuta iteraciones aprobadas, verifica, escribe bitácoras y propone cambios a los archivos protegidos. |

Agentes habilitados: **Claude Code** (lee `AGENTS.md` de forma nativa) y **Antigravity** (debe configurarse para leer
`AGENTS.md` y este archivo como reglas del espacio de trabajo).

### 2.2 Orden de precedencia

Cuando dos fuentes se contradicen, prevalece la de mayor rango. Si el conflicto afecta el resultado, el agente se
detiene y lo reporta en vez de resolverlo por su cuenta.

1. Instrucción explícita del desarrollador en el chat.
2. `AGENTS.md` (raíz).
3. `DESIGN.md` (raíz) para todo lo visual.
4. `02-arquitectura/stack-tecnologico.md` para todo lo técnico.
5. Especificación de la iteración en curso.
6. Este documento.

---

## 3. Estructura de la carpeta

```text
_planificacion/
├── README.md                          # Esta constitución operativa
├── 01-vision/
│   ├── proposito-y-alcance.md         # Identidad, páginas y límites del producto
│   └── objetivos-y-metricas.md        # Métricas de calidad (Lighthouse, CLS, FCP)
├── 02-arquitectura/
│   ├── stack-tecnologico.md           # Reglas de arquitectura y del stack
│   └── DESIGN.md                      # Redirección: la fuente única vive en /DESIGN.md
├── 03-planificacion/
│   └── epicas/
│       └── epica-NN-slug/
│           ├── definicion-epica.md    # Objetivo, alcance, plan de iteraciones y DoD de la épica
│           └── iteracion-NN.md        # Especificación ejecutable de cada iteración
└── 04-bitacora/
    ├── estado-actual.md               # Una línea por iteración, en orden cronológico
    ├── decisiones-tecnicas.md         # Decisiones de arquitectura y excepciones aprobadas
    └── bitacora-epica-NN/
        └── bitacora-iteracion-NN.md   # Evidencia de ejecución de cada iteración
```

`01-vision/` y `02-arquitectura/` solo se editan con autorización explícita del desarrollador.

---

## 4. Protocolo de inicio (obligatorio para todo agente)

1. **Leer** `README.md`, `DESIGN.md`, este documento y `04-bitacora/estado-actual.md`.
2. **Ubicarse:** identificar la épica y la iteración vigentes y su estado.
3. **Leer la especificación** de la iteración asignada y los archivos que menciona.
4. **Plan de impacto** explícito: archivos a tocar, efecto en el DOM y en la compilación de Tailwind, invariantes en
   riesgo y verificación prevista.
5. **Esperar aprobación** del plan, salvo que el desarrollador haya indicado proceder directamente.

---

## 5. Ciclo de vida de una iteración

| Estado                                  | Quién lo declara | Condición                                                        |
|:----------------------------------------|:-----------------|:-----------------------------------------------------------------|
| ⏳ Planificada                          | Desarrollador    | Existe `iteracion-NN.md` aprobado.                               |
| 🔧 En ejecución                         | Agente           | Plan de impacto aprobado.                                        |
| 🕒 Ejecutada, pendiente de certificación | Agente           | Código listo, pero falta evidencia de render real o de compilación. |
| ✅ Certificada                           | Agente           | Todos los criterios con evidencia verificable.                   |
| 🔒 Cerrada                              | Desarrollador    | Cambios revisados y fusionados en `main`.                        |

Una épica se cierra solo cuando todas sus iteraciones están cerradas y su DoD está verificado.

---

## 6. Reglas de acero (resumen)

El detalle vive en `AGENTS.md` §5; aquí se listan para consulta rápida:

1. MPA estricta: 6 páginas en `src/pages/` que Astro compila a 6 HTML. Sin emulación de SPA ni directivas `client:*`.
2. Cero JS y CSS en línea (`style=`, `onclick`, `<script is:inline>`, `<style>` en `.astro`), salvo el script de arranque del tema (ADR-003).
3. JavaScript en módulos ES6 importados de forma estática en `src/js/main.js`, con cláusulas de guarda.
4. Solo tokens de `DESIGN.md` y `tailwind.config.js`; clases de Tailwind siempre literales.
5. Header y footer como componentes únicos (`SiteHeader.astro`, `SiteFooter.astro`); sus enlaces salen de
   `src/data/navegacion.js` y la capa tenue del menú móvil es hermana del header.
6. Una iteración, un alcance: no se tocan archivos fuera de lo especificado.
7. Git en modo lectura para los agentes; *commits*, *push* y *merge* los hace el desarrollador.
8. Rutas absolutas desde la raíz (`/servicios`, `/images/...`); prohibido `./public/`.

---

## 7. Estándar de verificación

1. **Compilación:** `pnpm run build:cf` sin errores y clases nuevas presentes en el CSS de `_site/_astro/`.
2. **Invariantes por búsqueda de texto** en `_site/**/*.html`: `style=`, `onclick`, `<style>`, `<script>` sin `src` (uno solo
   por página: el de arranque del tema, ADR-003), `href="#"`, IDs únicos, ausencia de `fixed` dentro del `<header>`.
3. **Render real** en 320×640, 360×740, 412×915, 768×1024, 740×360, 1024×768 y 1280×800, en modo claro y oscuro,
   cuando la iteración tiene impacto visual. La Iteración 06 de la Épica 06 demostró que inspeccionar el marcado no
   basta.
4. **Consola** del navegador sin errores.
5. **Sin evidencia no hay ✅.** Lo no verificado se registra como `🕒 PENDIENTE`, con la lista de comprobaciones
   manuales para el desarrollador. Nunca se inventan métricas ni hashes.

---

## 8. Bitácoras

### 8.1 Línea de `estado-actual.md`

Se añade **una** línea al final, sin reescribir las anteriores:

```text
Épica NN - Iteración NN: <Título de la iteración> - <Completada con éxito | Completada con reservas (motivo) | Ejecutada; PENDIENTE de certificación (qué falta)>.
```

### 8.2 Plantilla de bitácora

```markdown
# Bitácora de Ejecución - Épica NN - Iteración NN

**Fecha de ejecución:** DD-MM-AAAA
**Agente:** Claude Code | Antigravity
**Objetivo:** (una frase)

## 1. Resumen ejecutivo
## 2. Línea base (estado previo y defecto reproducido, si aplica)
## 3. Cambios realizados (por archivo)
## 4. Verificación de criterios de aceptación
| Criterio | Estado | Evidencia (código / render real) |
## 5. Desviaciones, hallazgos y deuda detectada fuera de alcance
## 6. Archivos modificados y propuestas para archivos protegidos
## 7. Mensaje de commit sugerido
```

---

## 9. Plantilla de especificación de iteración

```markdown
# Iteración NN: <Título>

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):**
(Contexto, fuente de la verdad, archivos permitidos y prohibidos.)

## 1. Objetivo de la Iteración
## 2. Tareas Técnicas (Ejecución Estricta)
## 3. Auditoría de No-Regresión e Invariantes
## 4. Criterios de Aceptación (Definition of Done)
* **Escenario N: <Nombre>**
    * **Dado** ...
    * **Cuando** ...
    * **Entonces** ...
```

---

## 10. Política de control de versiones

| Acción                                                        | Agente | Desarrollador |
|:--------------------------------------------------------------|:------:|:-------------:|
| `git status`, `diff`, `log`, `show`, `blame`, `ls-files`      | ✅     | ✅            |
| `git add`, `commit`, `push`, `pull`, `merge`, `rebase`, `reset` | ❌     | ✅            |
| `git mv`, `git rm`, cambios de rama, `stash`, `tag`           | ❌ (solo propone) | ✅ |
| Despliegues y configuración de Cloudflare                     | ❌     | ✅            |

Además de esta regla escrita, `.claude/settings.json` bloquea estos comandos a nivel de permisos en Claude Code.

---

## 11. Convenciones de nombres

| Elemento              | Formato                                   | Ejemplo                                   |
|:----------------------|:------------------------------------------|:------------------------------------------|
| Carpeta de épica      | `epica-NN-slug-en-minusculas`             | `epica-08-migracion-astro`                |
| Especificación        | `iteracion-NN.md`                         | `iteracion-03.md`                         |
| Carpeta de bitácoras  | `bitacora-epica-NN`                       | `bitacora-epica-08`                       |
| Bitácora              | `bitacora-iteracion-NN.md`                | `bitacora-iteracion-03.md`                |
| Iteración no planificada | Siguiente número libre, marcada como "extensión no planificada" | Épica 06 · Iteración 13 |

Los números siempre con dos dígitos.

---

## 12. Registro de deuda técnica abierta

Criterios de severidad:

* **Alta:** defecto visible que rompe la página (por ejemplo, DT-01).
* **Media:** afecta SEO, contraste, accesibilidad o rendimiento medidos, o es un defecto visible que no rompe la página.
* **Baja:** sin efecto visible o solo de mantenimiento.

> Las ubicaciones (`archivo.html`, `Lnnn`) de las filas abiertas DT-22 a DT-25 y del detalle de SM-01 (§14) son las de los HTML
> anteriores a la Épica 08. Hoy el marcado vive en `src/pages/*.astro` y `src/components/`; se regeneran al planificar las
> Épicas 09 y 10.

| ID    | Descripción                                                                                                  | Severidad | Se resuelve en      |
|:------|:-------------------------------------------------------------------------------------------------------------|:----------|:--------------------|
| DT-01 | ✅ **Resuelta** (Épica 07 · Iteración 03, 14-10-2026). `servicios.html`, footer columna 1: faltaba la apertura `<a` del enlace de marca y el navegador mostraba el texto `class="..." ... >La Jardinera` en pantalla. Verificada en render real (Chrome 155 headless, 360 y 1280 px, claro y oscuro): el enlace existe, apunta a `./index.html` y no aparece código como texto. | Alta | Épica 07 · It. 03 |
| DT-02 | ✅ **Resuelta** (Épica 07 · Iteración 03, 14-10-2026). Hallazgo H8 (barra de escritorio entre 1024 y 1099 px) corregido en la Iteración 13 de la Épica 06 y certificado en render real (Chrome 155 headless): 120 mediciones (6 páginas × claro y oscuro × 10 anchos de 1024 a 1440 px), "Suscripción Floral" siempre en 1 línea (40 px), 0 px de solapamiento y sin scroll horizontal; a 1280 px el header es idéntico al previo a la compactación. | Media | Épica 07 · It. 03 |
| DT-03 | ✅ **Resuelta** (Épica 07 · Iteración 03, 14-10-2026; el del Hero se resolvió en la Épica 01 · Iteración 08). `style=` heredados de la textura de ruido del banner (Inicio, Servicios, Suscripción, Galería): migrados a la clase `.bg-noise`; 0 `style="` en los 6 HTML y la textura se ve idéntica (0 píxeles de diferencia frente a `HEAD` en las 16 comparaciones). | Media | Épica 07 · It. 03 |
| DT-04 | ✅ **Resuelta** (Épica 08 · Iteración 05, 18-10-2026). El Inicio no declaraba `<meta name="description">`. `NAVEGACION` guarda ahora la descripción de cada página y `SeoHead.astro` la emite desde `BaseLayout.astro`. Verificada en `_site/index.html` y en la vista previa de Cloudflare: 1 `meta description` en el Inicio de 116 caracteres, distinta de las otras 4 (146, 138, 145 y 159). | Media     | Épica 08 · It. 05 |
| DT-05 | ✅ **Resuelta** (Épica 07 · Iteración 03, 14-10-2026). `404.html`: los botones sociales del footer tenían `hidden lg:flex` y eran invisibles en móvil. Verificada en render real: a 360 px los tres miden 32 × 32 px con `display: flex`, igual que en `contacto.html`. | Baja | Épica 07 · It. 03 |
| DT-06 | ✅ **Resuelta** (Épica 08 · Iteración 03, 18-10-2026). Footer con dos variantes de contenedor y enlace activo sin `font-body-sm text-body-sm`. Unificado en `src/components/SiteFooter.astro`: contenedor `border-t border-outline-variant/20` sin margen externo y enlace activo con `font-body-sm text-body-sm`, con los enlaces leídos de `src/data/navegacion.js`. Verificada: `<footer` solo en el componente; 1 footer por página y `aria-current="page"` en las 5 páginas indexables (0 en la 404); en render real (Chrome 155 headless, 7 viewports × claro y oscuro, sin fuentes ni videos externos) 0 diferencias de geometría no explicadas, 64 px menos sobre el footer en Inicio, Contacto y 404 y enlace activo a 14 px. Revisión visual humana del footer en las 6 páginas: aprobada por el desarrollador (18-10-2026). | Baja | Épica 08 · It. 03 (componente Astro) |
| DT-07 | ✅ **Resuelta** (Épica 07 · Iteración 03, 14-10-2026). Texto "Redbank" en la franja de beneficios del Inicio corregido a **Redbanc** (`index.html`, línea 337; solo esa palabra). Verificado en render real: el texto visible es "Redbanc, efectivo y transferencias bancarias." | Baja      | Épica 07 · It. 03   |
| DT-08 | ✅ **Resuelta** (código en la Épica 08 · Iteración 05, 18-10-2026; verificada en producción en la Iteración 08, 19-10-2026). Se crearon `public/robots.txt`, `src/pages/sitemap.xml.js` (5 `<loc>` desde `NAVEGACION`) y `SeoHead.astro` (`canonical` y Open Graph, sin `www` ni extensión). Verificada en `_site/` con script (`og:url` = `canonical` = `<loc>` en las 5 páginas indexables; 404 con `noindex, follow` y sin `canonical` ni `og:*`) y en la vista previa de Cloudflare (código fuente de Inicio y Servicios, `/robots.txt`, `/sitemap.xml` e imagen `og-default.jpg`). Verificada en producción el 19-10-2026: `/robots.txt` idéntico al del repositorio, con `Allow: /` y `Sitemap: https://lajardinerafloreria.cl/sitemap.xml`; `/sitemap.xml` con 5 `<loc>` sin `www` y las 5 con 200; `og:image` con 200, `image/jpeg` y 1200 × 630 px (medido por Claude Code). Sitemap enviado en Search Console (propiedad de dominio sin `www`) con estado «Correcto» y 5 páginas descubiertas, y vistas previas de Facebook (depurador) y WhatsApp correctas (informado por el desarrollador). El depurador de Facebook advierte que falta `fb:app_id`: no afecta la vista previa y se acepta como observación. | Media     | Épica 08 · It. 05 (producción: It. 08) |
| DT-09 | ✅ **Resuelta** (Épica 07 · Iteración 01). `01-vision/proposito-y-alcance.md` y `02-arquitectura/stack-tecnologico.md` desactualizados (5 páginas, Netlify Forms, GitHub Actions como despliegue). | Baja | Épica 07 · It. 01 |
| DT-10 | ✅ **Resuelta** (Épica 08 · Iteración 02, 18-10-2026). `src/js/main.js` importaba módulos con ruta variable (`import(path)`), lo que impedía el análisis de un empaquetador. Ahora usa importaciones estáticas y conserva el aislamiento de errores por módulo. Verificada: 0 ocurrencias de `import(` y funcionamiento en render real (Chrome 155 headless: 18 de 18 pruebas de interacción iguales a la referencia). | Baja (bloqueante para Épica 08) | Épica 08 · It. 02 |
| DT-11 | Varios archivos guardados con BOM UTF-8. Al 19-10-2026: `src/css/input.css`, `src/js/main.js`, `src/js/data/reviews.js`, los módulos `carousel.js`, `modal.js`, `navigation.js` y `theme.js`, `tailwind.config.js` y `scripts/replace-icons.js`. Los 11 `.astro` no llevan BOM (el `index.html` original sí lo tenía). | Baja | Oportunista |
| DT-12 | Deuda de diseño listada en `DESIGN.md` §5.                                                                    | Baja      | Según iteración     |
| DT-13 | ✅ **Resuelta** (Épica 07 · Iteración 03, 14-10-2026). Ícono de Facebook del footer: segundo path con `fill="#edefe9"` fijo; en modo oscuro la "f" tenía 1,52:1 de contraste. Corregido con `class="fill-surface-container"` en las 6 páginas; verificado en render real: en oscuro 6,64:1 y en claro idéntico a antes (0 píxeles de diferencia). | Media | Épica 07 · It. 03 |
| DT-14 | ✅ **Resuelta** (corregida en Épica 07 · Iteración 03, 14-10-2026; verificada en producción el 16-10-2026, Épica 08 · Iteración 01). `404.html` usa rutas relativas (`./dist/...`, `./public/...`); servida en una ruta anidada (`/a/b/x`) se veía sin estilos. **Confirmada en producción (13-10-2026, `/servicios/xyz`).** Corregida en código con `<base href="/">`; verificada en la simulación local de Cloudflare y en render real (`/xyz`, `/a/b/xyz`, `/a/b/c/xyz` y `/servicios/xyz`: todo resuelve a la raíz con 200). **Verificada en producción el 16-10-2026** mediante Lighthouse en `/xyz`, `/servicios/xyz` y `/a/b/inexistente`: renderizado con estilos, logotipo y header, y estado HTTP 404 (bitácora de la Épica 08 · It. 01, §9). Salvedad: no se inspeccionaron la pestaña Red ni el detalle del error de consola; el reporte marca un error de consola en las 404, que se infiere asociado a la propia respuesta 404, sin verificar. **Actualización (Épica 08 · Iteración 02, 18-10-2026):** el `<base href="/">` se retiró; la 404 usa rutas absolutas y se resuelve igual en rutas anidadas. Verificada en `pnpm preview` y `pnpm dev` (con estilos en `/a/b/xyz` y `/servicios/xyz`). La única línea de consola en la 404 anidada es el 404 del propio documento, lo que confirma en local la inferencia de la salvedad anterior; en producción sigue sin verificarse. | Media | Épica 07 · It. 03 |
| DT-15 | ✅ **Resuelta** (Épica 08 · Iteración 07, 19-10-2026). El tema oscuro se aplicaba en `DOMContentLoaded` y quien prefiere modo oscuro veía un destello claro en la carga. Un único `<script is:inline>` en el `<head>` de `BaseLayout.astro` (excepción aprobada, ADR-003 de `decisiones-tecnicas.md`) fija `dark` o `light` antes del primer pintado. Medido en Chrome 155 headless (sistema oscuro, sin tema guardado, red 3G rápida emulada, Inicio y Galería a 360 × 740 y 1280 × 800): antes, 20 de 20 corridas con un fotograma claro previo al oscuro; después, 0 de 20. Confirmado por el desarrollador en la vista previa de Cloudflare (sistema oscuro emulado, sin datos del sitio, Fast 3G sin caché): sin destello y elección conservada al alternar, recargar y navegar. Además `theme.js` ya no falla con `localStorage` bloqueado (`readTheme` y `saveTheme`). 🕒 PENDIENTE: Firefox, Safari y dispositivo real. | Media | Épica 08 · It. 07 |
| DT-16 | ✅ **Resuelta** (Épica 08 · Iteración 02, 18-10-2026). `dist/css/output.css` estaba versionado en Git (archivo generado). Se retiró con `git rm -r dist`; el CSS ahora se genera con *hash* en `_site/_astro/`, carpeta ignorada por Git. | Baja | Épica 08 · It. 02 |
| DT-17 | ✅ **Resuelta** (Épica 08 · Iteración 02, 18-10-2026). `<meta charset>` no era la primera etiqueta del `<head>` en varias páginas. `404.html` se corrigió en Épica 07 · Iteración 03 (14-10-2026); las otras 5 quedan resueltas porque `BaseLayout.astro` lo declara primero. Confirmado en el HTML compilado de `_site/`: es la primera etiqueta en las 6 páginas. | Baja | Épica 08 · It. 02 |
| DT-18 | ✅ **Resuelta** (Épica 07 · Iteración 02, 14-10-2026). Recorte de glifos de `fx-starlight`: `background-clip: text` no pinta fuera de la caja del `span` y la cursiva sobresale (la "J" de "La Jardinera" al abrir línea, ≈ 7,25 px a 48 px; la "a" final, ≈ 0,75 px). Corregida con `padding-inline: .16em; margin-inline: -.16em` en `.fx-starlight--accent`; verificada en render real (Chrome 155 headless, 7 viewports × claro y oscuro: 0 px recortados). Sin verificar en Firefox, Safari ni dispositivo real. | Media | Épica 07 · It. 02 |
| DT-19 | ✅ **Resuelta** (Épica 07 · Iteración 02, 14-10-2026). "Florería" salía en peso 400 desde 1024 px porque `lg:text-display-hero` (token con `fontWeight: 400`) pisaba a `font-semibold`; contradicción entre `DESIGN.md` §1.2 (400) y §7.3 (600). Corregida con `lg:font-semibold` en el `<h1>` del Hero; verificada en render real (peso 600 en los 7 viewports). Queda pendiente reflejarla en `DESIGN.md` (propuesta en la bitácora de la Iteración 02). | Baja | Épica 07 · It. 02 |
| DT-20 | Contraste del acento del titular del Hero (`#ffc2c6`) sobre la fotografía. **Resuelta** (24-10-2026, Épica 09 · It. 02): con la tarjeta en `/60` y el percentil 95 por línea y por color, el acento mide ≥ 3,71:1 en las 4 fotos del carrusel, los 7 viewports y ambos temas (peor caso: foto 4, 320 × 640). Con `/45`, la foto 4 lo dejaba entre 2,62 y 2,96:1. | Media | Resuelta en la Épica 09 · It. 02 |
| DT-21 | ✅ **Resuelta con brecha** (03-12-2026, cierre de la Épica 10, producción tras la fusión). Performance móvil (PageSpeed, Lighthouse 13.6.0, mediana de 3, `lajardinerafloreria.cl`): Inicio 87, Servicios 93, Suscripción Floral 82, Galería 100, Contacto 100; escritorio 99 a 100; Accesibilidad, Best Practices y SEO 100 en las 30 corridas. Meta de D-01 (móvil ≥ 85) cumplida salvo Suscripción Floral, que sigue en DT-27. Detalle: `bitacora-cierre-epica-10.md`, Anexo B. | Media | Resuelta (Épica 10) |
| DT-22 | ✅ **Resuelta** (30-11-2026, Épica 10 · It. 02). Los logotipos del header pasan de PNG de 3446 × 3504 px a WebP de 88 y 132 px (`srcset` y `sizes="44px"`): 537.306 → 14.724 B por página a 1× y 2× [medido]. Favicon `favicon.ico` (32 px), `logos/icono-192.png` y `logos/apple-touch-icon.png` (180 px, fondo `#F8F7F3`). El peso de `icono-192.png` queda en DT-43. | Media | Resuelta (Épica 10 · It. 02) |
| DT-23 | ✅ **Resuelta** (Épica 10 · It. 02 y It. 05). 0 `<img>` sin `width` y `height` en `_site/**/*.html` (It. 02); la imagen LCP de Servicios sin `lazy` y con `fetchpriority="high"` (It. 02); `hero-2` a `hero-4` de Suscripción Floral con dimensiones reales, `hidden` hasta `load` y sin `lazy` (It. 05) [código]. | Media | Resuelta (Épica 10) |
| DT-24 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). `carousel.js`: estrellas con `role="img"` y SVG con `aria-hidden`; `index.astro`: `aria-label` «Ver … en la Galería» en los 4 enlaces de ícono. Verificada en render y en PageSpeed: Accesibilidad 100 y `aria-prohibited-attr` y `link-name` aprobadas en las 6 corridas de cierre del Inicio (`1298842a`). | Media | Resuelta (Épica 10 · It. 06) |
| DT-25 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Beneficios del Inicio `<h4>` → `<p>`, reseñas `<h4>` → `<h3>`, tarjetas de Servicios `<h3>` → `<h2>` y footer `<h3>` → `<h2>`, con las mismas clases. Árbol sin saltos en las 6 páginas y geometría idéntica [render]; `heading-order` aprobada y Accesibilidad 100 en las 12 corridas de cierre de Inicio y Servicios [medido]. | Media | Resuelta (Épica 10 · It. 06) |
| DT-26 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 04). Los 10 `<video>` de la Galería llevan `preload="none"`, póster WebP y reproducción con `IntersectionObserver`; 7 videos recodificados (48.766.823 → 19.431.174 B en total). Medido con PageSpeed en la It. 06 (6 corridas): se piden 3 videos (1.647.961 a 1.647.983 B, todos con 200) frente a 48.766.823 B antes, y 10 pósteres (571.610 a 571.652 B). | Media | Resuelta (Épica 10 · It. 04) |
| DT-27 | ✅ **Resuelta** (10-12-2026, Épica 11 · It. 07, producción). Suscripción Floral móvil 99 / 99 / 99 (1 análisis independiente; c2 y c3 en caché), LCP 2.188 ms con `hero-1-movil-828.webp`, frente a 82 y 4.654 ms al cierre de la Épica 10 [medido]. Corrección: variantes `hero-1` a `hero-4` de 828 × 1366 con `<picture>` bajo 768 px en vertical (Épica 11 · It. 05, D-02-I05). | Media | Resuelta (Épica 11 · It. 05 y 07) |
| DT-28 | Web Analytics en las vistas previas `*.pages.dev`: la petición `rum` del *beacon* de Cloudflare falla y deja Best Practices en 96 en las vistas previas; en producción responde 204. **Limitación aceptada** (decisión del desarrollador, 02-12-2026, Épica 10 · It. 06). Confirmado en producción tras la fusión (03-12-2026): Best Practices 100 y `errors-in-console` con 0 errores en las 30 corridas `it06-produccion-*`. | Baja | Limitación aceptada |
| DT-29 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). `initPlansAccordion()` completo retirado de `subscription.js` (todo dependía de botones inexistentes) y `.accordion-grid` retirado de `input.css`, sin uso en ningún archivo. | Baja | Resuelta |
| DT-30 | Node.js 22 pasa a mantenimiento y, según el calendario de Node.js, dejaría de recibir soporte hacia abril de 2027 (verificar al planificar). El proyecto lo fija en Cloudflare Pages (`NODE_VERSION` 22.22.2), en `package.json` (`engines`, `>=22.22.0`) y en la documentación. Evaluar la siguiente versión LTS antes de esa fecha, verificando compatibilidad con Astro y pnpm. Hallazgo del log de compilación de Cloudflare (19-10-2026). | Baja | Mantenimiento (antes de abril de 2027) |
| DT-31 | En 740×360 el panel móvil (`max-h-[calc(100dvh-5rem)]`) cubre todo el viewport bajo la barra: no queda capa tenue donde tocar; se cierra con la hamburguesa, Escape o un enlace (H-12, Épica 09 · It. 03). **Limitación aceptada** (02-12-2026). | Baja | Limitación aceptada |
| DT-32 | ✅ **Resuelta** (09-12-2026, Épica 11 · It. 07, `18fce1c`). Al cruzar a ≥ 1024 px con el foco en el panel móvil, `navigation.js` lo pasa al enlace equivalente de la barra de escritorio o, desde la hamburguesa o sin equivalente, al botón de tema; antes quedaba en `body` [código + render]. El caso inverso (1280 → 768 px) queda en DT-57. | Baja | Resuelta (Épica 11 · It. 07) |
| DT-33 | ✅ **Resuelta por medición** (02-12-2026, Épica 10 · It. 06). `outline: auto` de Chrome en dos tonos: 18,10:1 en claro y 14,22:1 en oscuro contra el fondo de la modal [render + medido]. Otros navegadores no medidos. | Baja | Resuelta |
| DT-34 | Limitación aceptada (24-10-2026): con el panel abierto, tras un clic de ratón en el botón de tema, Shift+Tab va al logotipo; se mantiene SM-02 D-01 (H-15, Épica 09 · It. 03). | Baja | Limitación aceptada |
| DT-35 | ✅ **Resuelta** (certificada el 10-12-2026, Épica 11 · It. 07, producción). CLS del Inicio 0 en las 3 corridas móviles (1 análisis independiente) y en las 3 de escritorio (2 análisis); 0 apariciones de «Web font loaded» en los 6 JSON [medido]. Antes: 0,06253 intermitente por `noto-serif-italic-v33-latin.woff2` (`font-display: swap`). Corrección: respaldo métrico `Noto Serif Display Fallback` y `preload` de la cursiva de Display solo en el Inicio (Épica 11 · It. 01, `35f0425`); vistas previas de las It. 02, 07 y 08 y red limitada de la It. 03 sin desplazamientos. Reserva: el defecto era intermitente y la certificación tiene pocos análisis independientes. | Media | Resuelta (Épica 11 · It. 01 y 07) |
| DT-36 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Fundido cada 5 s, botón `#subscription-hero-toggle` de 44 px con el patrón del ADR-004, movimiento reducido con foto fija y sin descargar las fotos 2 a 4, una sola imagen expuesta y `alt` reales. Verificado en render en 375 y 1280 px. | Media | Resuelta |
| DT-37 | `@playwright/mcp` 0.0.86 (ADR-005) depende de una versión de `playwright` en pre-publicación (`1.66.0-alpha-2026-11-18`) y se instala también en el build de Cloudflare Pages (`devDependencies`). Al actualizarlo hay que repetir `node .claude/hooks/pruebas/probar-hooks.mjs` y revisar la lista de herramientas de `limitar-playwright-a-local.mjs`; verificar en la vista previa de la rama que la compilación en Cloudflare sigue correcta. | Media | Por decidir |
| DT-38 | ✅ **Resuelta** (02-12-2026, cierre de la Épica 10). En la máquina Windows del desarrollador: `pnpm preview --port 4331` responde en `http://localhost:4331`; el formulario de `/contacto` con datos inventados deja en consola `[LJ-GUARDIA] window.open -> https://wa.me/…` sin abrir otra pestaña [render]; navegar a `https://lajardinerafloreria.cl` lo rechaza `limitar-playwright-a-local` [medido]; la autoprueba `probar-hooks.mjs` da «Todos los casos coinciden (86)» con PowerShell 7.7.0 [informado]. Detalle: `bitacora-cierre-epica-10.md`, Anexo. | Alta | Resuelta |
| DT-39 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). CLS móvil de Contacto 0 en 6 de 6 corridas (It. 05 y 06), tras las fuentes autoalojadas (It. 03). | Media | Resuelta |
| DT-40 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Con `preload="none"` (It. 04) `nmg2.mp4` no se pide al cargar: 0 de 6 corridas, 3 videos y ~1,65 MB, sin errores de red. | Media | Resuelta |
| DT-41 | ✅ **Resuelta** (02-12-2026, cierre de la Épica 10). `public/logos/la-jardinera-vino-oro-B-crema-y-rubor.png` (273.857 B, sin uso) retirado por el desarrollador con `git rm`. | Baja | Resuelta |
| DT-42 | ✅ **Resuelta** (09-12-2026, Épica 11 · It. 06). La Épica 10 · It. 06 pasó a español los 5 `alt` en inglés (`galeria-1` a `galeria-4` del Inicio y `suscripcion-taller`), pero los de `galeria-1` a `galeria-4` no describían su foto (se tradujeron sin cotejarla). La It. 06 los reescribe según la foto real, junto con los 4 `alt` de las tarjetas de servicios del Inicio, que solo repetían el título; `suscripcion-taller` pasa al texto de la §1.3 aprobado por la clienta [código]. | Media | Resuelta (Épica 11 · It. 06) |
| DT-43 | ✅ **Resuelta** (08-12-2026, Épica 11 · It. 02, D-09 y D-07-I02). Los íconos del navegador se rehicieron con el isotipo, con los mismos nombres y rutas y sin cambios en `BaseLayout.astro` [medido]: `icono-192.png` 38.723 → 28.893 B (−9.830 B, −25,4 %) y `apple-touch-icon.png` 26.759 → 20.290 B (−6.469 B, −24,2 %), ambos con la caja `{ left: 106, top: 0, width: 3275, height: 2379 }`. `favicon.ico` 2.678 → 2.823 B (+145 B, +5,4 %, no es ahorro): usa el recorte cerrado `{ left: 681, top: 0, width: 2379, height: 2379 }` para que se lea a 16 px. Limitación conocida: en una pestaña oscura los tallos del favicon se ven poco (tinta oscura del logotipo original; `DESIGN.md` §5, candidato de deuda). Respaldo del «antes» en `referencia/e11-it02-originales/`. Hallazgo de la Épica 10 · Iteración 02. **Certificada en la It. 07 (10-12-2026):** 2.823 / 28.893 / 20.290 B en `public/` y `_site/`; Lighthouse no pide estos íconos (0 apariciones en los 30 JSON de producción) [medido]. | Baja | Resuelta (Épica 11 · It. 02; certificada en la It. 07) |
| DT-44 | ✅ **Resuelta** (30-11-2026, ajuste del hook; confirmada el 02-12-2026). `bloquear-comandos-riesgosos.mjs` bloqueaba como «Playwright por consola» todo comando que contuviera `.playwright-mcp` o `playwright.config`. Ahora bloquea el nombre `playwright` salvo esos textos y el nombre del hook `limitar-playwright-a-local`. Autoprueba `node .claude/hooks/pruebas/probar-hooks.mjs`: «Todos los casos coinciden (86)» en Windows con PowerShell 7.7.0 [informado]. | Baja | Resuelta |
| DT-45 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). Distintivo «Florería Fresca» con `md:right-0 lg:-right-6`: sin desborde en 768, 900 y 1023 px; saliente de 24 px conservado desde 1024 px. | Baja | Resuelta |
| DT-46 | `nmg4.mp4` de la Galería (video de la clienta) muestra la marca de agua «CapCut» arriba a la derecha desde el original. | Baja | Por decidir con la clienta |
| DT-47 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 05). Regla `.accordion-grid` sin uso en `input.css` (acordeón inexistente). | Baja | Resuelta |
| DT-48 | ✅ **Resuelta** (02-12-2026, Épica 10 · It. 06). «Descubrir más» con `aria-label="Descubrir más servicios"` (contiene el texto visible, WCAG 2.5.3). `label-content-name-mismatch` aprobada en las 6 corridas de cierre del Inicio [medido]. | Media | Resuelta |
| DT-49 | ✅ **Resuelta** (verificada el 10-12-2026, Épica 11 · It. 07). Anillo `ring-neutral-50` con `ring-offset-dark-background` sobre un círculo de 36 px (Inicio: It. 03; Suscripción Floral: It. 05, botón de 56 px). Cifras oficiales con Tab real y `:focus-visible`: Inicio (It. 08, fotos nuevas) 24 de 24 escenas, mínimos 4,26:1 contra el botón, 3,82:1 contra el entorno y 10,23:1 contra la separación; Suscripción Floral (It. 07) 24 de 24 escenas, mínimos 3,57:1 contra la corona y 4,11:1 contra el botón (reemplaza el 4,23:1 de la It. 05, medido sin Tab) [render + medido]. Antecedente: `ring-primary-fixed` daba 1,00 a 3,09:1 contra fotos claras. | Baja | Resuelta (Épica 11 · It. 03, 05 y 07) |
| DT-50 | ✅ **Resuelta** (verificada el 10-12-2026, Épica 11 · It. 07). Las 4 flechas de la Galería del Inicio (`w-12 h-12 shrink-0`) miden 48 × 48 px en 320×640, 360×800, 412×915, 768×1024, 740×360, 1024×768 y 1280×800 [render + medido]; botones de reseñas 44 × 44 (It. 04). Antecedente: 30 a 40 px a 1280 px con `w-10 h-10` (Épica 10 · It. 06). | Media | Resuelta (Épica 11 · It. 04 y 07) |
| DT-51 | `email-decode.min.js` (`/cdn-cgi/scripts/…/cloudflare-static/`) inyectado solo en el dominio propio, no en las vistas previas: ~1.245 B, prioridad Medium, termina entre 120 y 196 ms, antes del LCP, sin bloqueo del render y sin efecto en las metas (hallazgo del cierre de la Épica 10, 03-12-2026, Anexo B de `bitacora-cierre-epica-10.md`). No es código del repositorio. Causa probable [inferido]: *Email Address Obfuscation* (Scrape Shield) de Cloudflare; con esa función, los correos pueden verse como «[email protected]» sin JavaScript. Desactivarla es una decisión del desarrollador en el panel de Cloudflare. | Baja | Por decidir |
| DT-52 | En el carrusel de Servicios bajo 768 px, Chrome no re-centra con Tab una tarjeta que ya asoma parcialmente (la 2.ª y la 4.ª); sí lo hace con las ocultas, y la última es alcanzable por snap (`scrollLeft` 814). El foco no queda oculto, así que no incumple WCAG 2.4.11. Corregirlo exige JS fuera del alcance de la It. 04. No se corrigió en la It. 07. | Baja | Por decidir |
| DT-53 | Hero de Suscripción Floral a 320×640: la tarjeta (668 px) es más alta que el hero (`h-[80vh]` = 512 px) y el `overflow-hidden` recorta 25 px de texto abajo y la `Ramita` arriba (29 px); igual con la foto original, con la variante móvil y con el rombo ✦ anterior, así que es preexistente [medido, Épica 11 · It. 05]. En 360, 412, 740 y 768 px no recorta. Corrección candidata: `min-h-[80vh]` en el hero (cambia la estructura). El botón de pausa (56 px) se superpone al relleno de la tarjeta a 320, 360 y 740 px, sin tapar texto ni controles. | Media | Por decidir |
| DT-54 | `alt` de la modal de Servicios: `modal.js:184` usa solo el nombre del servicio para la foto principal y `modal.js:206` pone «<servicio> — fotografía N» en su galería; no describen la foto. `servicios.astro:378` lleva `alt=""` en el marcado inicial de esa foto, que se llena al abrir la modal: se deja así a propósito (Épica 11 · It. 06). | Baja | Por decidir |
| DT-55 | Contenido: la foto de Condolencias (`servicios/condolencias.webp`, `servicios.astro:328`) muestra una mesa con arreglo y faroles de madera, no una corona ni un homenaje; no calza con el servicio (Épica 11 · It. 06). | Baja | Por decidir con la clienta |
| DT-56 | Textos alternativos con adjetivos de calidad o genéricos (opcional): `galeria.astro:99-100` («de autor»), `:123-124` («elegante»), `:306-307` («fino»), `:318-319` («romántico»), `:342-343` («contemporáneo», «exclusivo») y `suscripcion-floral.astro:349` («exuberante»); `aria-label` de video genéricos en `galeria.astro:87`, `:111`, `:135`, `:184`, `:233`, `:539` y `:551`, y `alt` de planes en `suscripcion-floral.astro:211` y `:269`. `index.astro:39`, `:50` y `:61` (fotos 2 a 4 del Hero, It. 08) quedan fuera (textos aprobados por la clienta el 10-12-2026). | Baja | Épica 11 · It. 07 o posterior (opcional) |
| DT-57 | Al pasar de 1280 a 768 px con el foco en la barra de escritorio, el foco cae en `body` (dirección contraria a DT-32). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
| DT-58 | Enlaces del footer de 20 a 29 px de alto en móvil, bajo los 44 px de `AGENTS.md` §5, regla 10 (mismas clases que en `600356d`; preexistente). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
| DT-59 | Tarjetas colapsadas del acordeón de la Galería de 33 a 40 px de ancho a 320 y 360 px (preexistente). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
| DT-60 | Efectos sin alternativa de movimiento reducido (`DESIGN.md` §12.4): zoom y flecha al pasar el cursor, desplazamiento suave de las reseñas y barrido de la View Transition (preexistentes). Hallazgo de la Épica 11 · It. 07. | Baja | Por decidir |
| DT-61 | Regresión global de la Épica 11 · It. 07 (Tarea 4): 5 de los 7 viewports no tienen captura de referencia de la It. 01; en el Hero del Inicio, las fotos 2 a 4 tienen como referencia las capturas «después» de la It. 08. | Baja | Registro (sin acción) |
| DT-62 | Enlace activo del header bajo el mínimo AA sobre la foto 4 del Hero, en tema claro, de 1024 a 1280 px (transitorio: solo mientras se muestra esa foto). Medido en la Épica 11 · It. 08 (10-12-2026, `scripts/medir-contraste-it04.mjs`): 4,17:1 a 1024×768 y 4,39:1 a 1280×800 (`text-primary` sobre `bg-surface/80` con desenfoque y follaje oscuro detrás); en tema oscuro pasa (mínimo 4,54:1) y con las fotos 1 a 3 pasa en ambos temas. Excepción D-09-I08 aceptada por el desarrollador; sin cambios en `SiteHeader.astro`. D-21 (10-12-2026): la Épica 12 no la corrige en el diseño permanente; solo mide el header de temporada. Excepción D-22 (14-12-2026): con la temporada, el enlace activo (`text-primary` dorado) baja de 4,5:1 en una sola escena (4,47:1, foto 3, 1280×800, tema claro; Épica 12 · It. 03, Fase C, 56 escenas) y se trata como excepción transitoria, resuelta junto con esta deuda. | Baja | Por decidir |
| DT-63 | 27 tokens de color sin uso en el DOM se conservan como variables en `src/css/tokens.css` y como clases en `tailwind.config.js` (decisión del desarrollador, 10 a 14-12-2026, Épica 12 · It. 01): `surface-container-highest`, `surface-dim`, `surface-variant`, `surface-bright`, `surface-tint`, `inverse-surface`, `inverse-on-surface`, `primary-fixed-dim`, `on-primary-fixed-variant`, `inverse-primary`, `secondary-light`, `secondary-hover`, `secondary-fixed`, `secondary-fixed-dim`, `on-secondary-fixed`, `on-secondary-fixed-variant`, los 8 de la familia `tertiary` (`tertiary`, `tertiary-container`, `tertiary-fixed`, `tertiary-fixed-dim`, `on-tertiary`, `on-tertiary-container`, `on-tertiary-fixed`, `on-tertiary-fixed-variant`), `neutral-300`, `neutral-500` y `dark-neutral-300`. Revisar cuáles se eliminan de `tokens.css`, `tailwind.config.js` y `DESIGN.md` y cuáles se dejan reservados. Sin efecto visual [medido: 0 usos como clase en `src/` y 1 declaración cada uno, en `tokens.css`]. Además, `--color-on-primary-container` (0 usos como clase) no tiene valor de temporada y queda verde en `.vino-oro` y `.vino-oro.dark` (Épica 12 · It. 03, Fase B: `.dark` lo redeclara y se omitió por indicación; no se ve) [medido: 0 elementos con ese color en el barrido de la Fase B]. | Baja | Por decidir (revisión al cerrar la Épica 12) |
| DT-64 | Halo blanco fijo (`#FFFFFF`) de 2 px entre el botón «Enviar por WhatsApp» de Contacto y su anillo de foco dorado: `contacto.astro` pone `focus-visible:ring-offset-2` sin color de desplazamiento y Tailwind usa blanco. Medido en la Épica 12 · It. 03, Fase C [render: `box-shadow` `rgb(255, 255, 255) 0 0 0 2px, rgb(226, 192, 126) 0 0 0 4px`]: el anillo dorado contra el fondo cumple (8,63:1 claro y 9,65:1 oscuro), pero queda un doble anillo blanco y dorado; en el diseño permanente con fondo claro pasaba inadvertido. Candidato: un `ring-offset-*` con token del sitio. No se tocó `contacto.astro` (decisión del 14-12-2026). | Baja | Por decidir |

---

## 13. Historial de esta carpeta

| Fecha       | Cambio                                                                                                  |
|:------------|:--------------------------------------------------------------------------------------------------------|
| 2026        | Creación como `_antigravity/` para gobernar al agente Antigravity (Épicas 01 a 06).                     |
| Épica 07    | Renombrada a `_planificacion/`; constitución reescrita para operar con varios agentes; `DESIGN.md` trasladado a la raíz del repositorio. |
| 13-10-2026  | La Épica 08 "Componentes React" (solo planificada) se reemplaza por `epica-08-migracion-astro/`; la Épica 07 · It. 04 (SEO) se traslada a la Épica 08 · It. 05. |
| 17-10-2026  | Registro de la creación de la §14 (solicitudes de mejora, con SM-01) y de los criterios de severidad del §12, ambos agregados el 16-10-2026 (Épica 08 · It. 01). Se amplía el criterio Media a "defecto visible que no rompe la página" y DT-20 y DT-25 pasan a Media; las deudas resueltas no se reclasifican. |
| 19-10-2026  | Épica 08 · It. 08: se registran DT-27 a DT-30, se verifica DT-08 en producción, se anota que las ubicaciones de DT-22 a DT-25 y SM-01 son las de los HTML anteriores a Astro y SM-03 pasa a la Épica 09. |
| 30-11-2026  | Épica 10 · It. 02 y 03: se registran DT-37 a DT-44 (navegador del agente, medición con `scripts/psi.mjs`, hallazgos de imágenes y ajuste del hook) y se actualiza DT-38 con la vista previa en `localhost`. |
| 02-12-2026  | Épica 10 · It. 04 a 06 y cierre: DT-21 a DT-29, DT-31 a DT-33, DT-35, DT-36, DT-39, DT-40 y DT-42 resueltas o con decisión; DT-27 queda como brecha de Suscripción Floral móvil; se registran DT-45 a DT-50. |
| 08-12-2026  | Épica 11 · It. 02: DT-43 resuelta (íconos del navegador con el isotipo); DT-35 sigue abierta tras el PageSpeed de la vista previa (falta la red limitada y la It. 07). |
| 08-12-2026  | Épica 11 · It. 03: DT-49 corregida en código en el Inicio (Suscripción Floral queda para la It. 05); DT-35 confirmada con red limitada en 3 corridas y sigue abierta hasta la certificación de la It. 07. |
| 09-12-2026  | Épica 11 · It. 04: DT-50 resuelta en código (verificación en la It. 07); se registra DT-52 (foco del carrusel de Servicios); DT-35 sigue abierta hasta la certificación de la It. 07. |
| 09-12-2026  | Épica 11 · It. 05: DT-27 y DT-49 corregidas en código (verificación en la It. 07); se registra DT-53 (recorte del hero de Suscripción a 320×640); D-01-I05 resuelta parcialmente (la Galería conserva sus sobretítulos). |
| 09-12-2026  | Épica 11 · It. 05b: Galería, Contacto y 404 con el sistema refinado; «Conversemos» retirado (D-01-I05); sin deudas nuevas ni resueltas en §12; referencia de SEO 58 para la ruta inexistente con estado 404 en las vistas previas. |
| 09-12-2026  | Épica 11 · It. 06: sello de origen de Valdivia y textos con voz del sur; DT-42 completada (los `alt` de la Galería del Inicio no describían su foto); se registran DT-54 a DT-56. |
| 10-12-2026  | Épica 11 · It. 08 (excepcional): fotos 2 a 4 del Hero del Inicio reemplazadas; DT-49 remedida en el Inicio; DT-35 y DT-56 actualizadas; se registra DT-62 (excepción D-09-I08 del enlace activo del header sobre la foto 4). |
| 10-12-2026  | Épica 11 · It. 07 (cierre): DT-27, DT-32, DT-35, DT-49 y DT-50 resueltas y DT-43 certificada en producción; DT-52 pasa a «Por decidir»; se registran DT-57 a DT-61. |
| 14-12-2026  | Épica 12 · It. 03 (cierre): se registran DT-63 (variables sin sustituto, con `--color-on-primary-container` verde y sin uso) y DT-64 (halo blanco del botón de envío de Contacto); DT-62 pasa a «Por decidir» (D-21) con la excepción D-22. |

Las bitácoras de las Épicas 01 a 06 conservan las rutas `_antigravity/...` que usaban al momento de escribirse: son
registro histórico y no se editan.


---

## 14. Registro de solicitudes de mejora

Una **solicitud de mejora** es un cambio de diseño o de contenido que pide el desarrollador y que no corrige un defecto.
No es deuda técnica (§12). Cada solicitud tiene destino en una épica. Los agentes agregan filas solo cuando el
desarrollador lo pide, y no ejecutan una solicitud mientras su épica no esté planificada.

Estados: **Pendiente de definir**, **Definida**, **Planificada (Épica NN)** y **Hecha**.

| ID    | Página          | Viewport | Solicitud | Destino | Estado |
|:------|:----------------|:---------|:----------|:--------|:-------|
| SM-01 | Inicio (`#titular`) | Móvil | Reducir el tamaño del título y del párrafo del hero; ocultar en móvil el ícono SVG y la fila "Valdivia, Región de Los Ríos, Chile"; dejar solo "Descubrir más" con su flecha. | Épica 09 · It. 02 | Hecha |
| SM-02 | Todas (header) | Móvil (menos de 1024 px) | Panel móvil: trampa de foco con Tab y Shift+Tab. Hoy el foco sale del panel hacia el contenido y solo Escape lo devuelve a la hamburguesa (`navigation.js`); el comportamiento es idéntico al de la referencia, no es una regresión de la Épica 08. | Épica 09 · It. 03 | Hecha |
| SM-03 | Todas (tema) | Todos | Primera visita: `setInitialTheme()` guarda en `localStorage` la preferencia del sistema como si fuera una elección del usuario. Si luego cambia el modo del sistema operativo, el sitio sigue con el de la primera visita. Evaluar no guardar hasta que se alterne con el botón. Comportamiento previo a la Épica 08, no es una regresión (hallazgo de la Épica 08 · It. 07). | Épica 09 · It. 04 | Hecha |

### Detalle de SM-01

**Estado actual, según el desarrollador:** el título (`h1`) y el párrafo descriptivo del hero se ven demasiado grandes y la
tarjeta de vidrio ocupa casi toda la pantalla.

**Pendiente de definir con el desarrollador:**

* Tamaños de texto objetivo.
* Alineación de "Descubrir más".
* Comportamiento desde 768 px.
* Qué anchos exactos cuentan como "móvil".
* Qué pasa con los botones "Explorar Servicios" y "Suscripción Floral" (`index.html` L269 a L282), que la solicitud no
  menciona.

**Recomendación del asesor (no es decisión):**

* No hacerlo durante la Épica 08: exige paridad visual y su línea base se tomó con el hero actual.
* El contraste del hero se calibró en la Épica 01 · Iteración 08 (tinte mínimo /45, métrica de percentil 95 de la
  tarjeta, 7 viewports, 2 temas). Cualquier cambio de tamaño o de composición exige repetir esa medición.
* Los tamaños deben salir de la escala de `DESIGN.md`; si falta alguno, se entrega como propuesta de edición que aplica
  el desarrollador.
* Ocultar la ubicación quita texto visible con señal local. Conviene que "Valdivia" quede visible en otro lugar (hoy
  aparece en `index.html` L4, L321, L489, L527, L809 y L906; la metadescripción del Inicio aún no existe, DT-04).

**Confirmado por código** (`index.html`, sección `#titular` desde L241; verificado por programa el 16-10-2026):

| Elemento | Línea | Clases de Tailwind |
|:---------|:------|:-------------------|
| Tarjeta de vidrio | L257 | `hero-glass flex flex-col items-center text-center gap-space-3 p-space-4 md:p-space-8 rounded-3xl border border-white/20 bg-dark-background/45 backdrop-blur-xl backdrop-saturate-150 shadow-2xl` |
| `h1` | L259 | `font-display-hero text-headline-xl lg:text-display-hero text-neutral-50 font-semibold lg:font-semibold max-w-4xl tracking-tight leading-none` |
| Párrafo | L263 | `font-body-lg text-body-lg text-neutral-50 max-w-2xl font-light leading-relaxed` |
| Fila de datos (contenedor) | L284 | `w-full pt-space-3 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-space-2` |
| Ubicación (contenedor) | L285 | `flex items-center gap-space-2 text-neutral-50 font-label-sm text-label-sm tracking-widest uppercase` |
| Ubicación: ícono SVG | L286 | `text-neutral-50 text-[18px]` (con `aria-hidden="true"`) |
| Ubicación: texto | L290 | sin clases propias: `<span><strong>Valdivia</strong>, Región de Los Ríos, Chile</span>` |
| Enlace "Descubrir Más" | L292 a L295 | `flex items-center gap-2 text-neutral-50 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-fixed font-label-sm text-label-sm uppercase tracking-widest transition-colors` |
| Flecha del enlace | L296 | `text-[16px] animate-bounce motion-reduce:animate-none` |

* La ubicación y "Descubrir Más" comparten el contenedor de L284: ocultar solo la ubicación exige una clase propia en su
  contenedor (L285).
* `DESIGN.md` L50 define `display-hero-mobile` (40/48 px) y L52 `headline-xl-mobile` (32/40 px); L51 define `headline-xl`
  (48/56 px), que es el que usa hoy el `h1` hasta `lg`. El tamaño renderizado no se midió (🕒 PENDIENTE para la Épica 09).
* Capturas de referencia (`referencia/capturas/`, fuera de Git; los nombres codifican solo el ancho):
  `index-320-claro.png`, `index-320-oscuro.png`, `index-360-claro.png`, `index-360-oscuro.png`, `index-412-claro.png`
  e `index-412-oscuro.png`.