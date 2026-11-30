# Épica 13: Migración de Cloudflare Pages a Cloudflare Workers

> **Estado:** ⏳ Planificada. Propuesta conceptual aprobada por el desarrollador el 22-11-2026; D-01 decidida; D-02 a D-05
> pendientes (§6).
> **Origen:** pedido del desarrollador (22-11-2026) para que la configuración de publicación viva en el repositorio.
> Cloudflare recomienda Workers con recursos estáticos para proyectos nuevos; Pages sigue funcionando.
> **Prerrequisitos:** Épica 12 cerrada y la temporada «Vino y Oro» **apagada** en producción (D-01).
> **Rama de trabajo:** pendiente (D-04).
> **Fuente técnica:** guía oficial «Migrate from Pages to Workers»
> (https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/) y la documentación de Workers Builds y
> Previews, consultadas el 22-11-2026. **Volver a leerlas al iniciar la Iteración 02:** la plataforma cambia seguido.

---

## 1. Objetivo de la Épica

Trasladar el hosting de `lajardinerafloreria.cl` de Cloudflare Pages a Cloudflare Workers con recursos estáticos, sin que
ningún visitante ni buscador note el cambio:

1. **Mismo comportamiento:** mismo dominio, mismas URL sin extensión, mismas redirecciones (`www` → sin `www`,
   `/public/*`), misma 404, mismos encabezados relevantes, mismo SEO y mismo rendimiento. Se mide contra un **contrato de
   comportamiento** registrado antes de migrar (Iteración 01).
2. **Configuración versionada:** lo que hoy vive en el panel de Pages pasa a `wrangler.jsonc` en el repositorio.
3. **Sin código de servidor:** el sitio sigue siendo estático. El Worker no tiene script (`main`), solo recursos.
4. **Continuidad de la Épica 12:** el interruptor de temporada y su rama de vista previa siguen funcionando.
5. **Corte reversible:** Pages queda intacto como respaldo hasta el fin de la observación; recién ahí se elimina.

---

## 2. Alcance

### 2.1 Qué cambia y qué no

| Tema | Hoy (Pages) | Después (Workers) |
|:-----|:------------|:------------------|
| Configuración | Panel de Pages | `wrangler.jsonc` en el repo + Workers Builds |
| Carpeta publicada | `_site/` (`pages_build_output_dir` en el panel) | `assets.directory: "./_site"` |
| 404 | Detectada automáticamente | `"not_found_handling": "404-page"` explícito |
| `.html` y barra final | `/servicios` 200, `/servicios.html` 308 (ADR-002, 18-10-2026) | `html_handling` elegido para reproducir el contrato |
| `_redirects` | `public/_redirects` (`/public/*  /:splat  301`) | Igual: soportado de forma nativa |
| Archivos excluidos | Automático | `.assetsignore` |
| Vistas previas por rama | `*.pages.dev` | URL de vista previa estable por rama (Workers Builds, compilaciones de ramas no productivas) |
| Variables de compilación | Panel de Pages (`NODE_VERSION` 22.22.2) | Se reconfiguran en Workers Builds |
| Dominio propio | Proyecto de Pages | Dominio propio del Worker (la zona está en Cloudflare) |
| Comandos | `pnpm run build:cf` | Sin cambio del build; despliegue con Workers Builds |
| Código del sitio | — | Sin cambios |

### 2.2 Deuda técnica relacionada

| ID | Tema | Destino |
|:---|:-----|:--------|
| DT-28 | Error del *beacon* de Web Analytics en las vistas previas `*.pages.dev` | Se reevalúa con las vistas previas de Workers (It. 03) y se cierra o se re-registra (It. 05) |
| DT-30 | Node.js 22 sin soporte hacia abril de 2027 | Se incluye si D-03 lo aprueba (It. 02) |

### 2.3 Restricciones registradas

* **`AGENTS.md` §3:** hoy prohíbe al agente usar `wrangler` y tocar Cloudflare. Mientras D-02 no cambie la regla, el
  agente escribe la configuración, prepara guías y verifica con `curl` y navegador; el desarrollador ejecuta toda acción
  en el panel y todo despliegue.
* **`package.json`** es protegido: agregar Wrangler como dependencia de desarrollo requiere autorización (D-02).
* **Sin cambios visibles:** ningún archivo de `src/` cambia en esta épica, salvo lo que exija el contrato (no se espera).
* **Ventana de corte:** horario de bajo tráfico acordado con la clienta, fuera de campañas y de la temporada.

---

## 3. Fuera de alcance

* Código de servidor (Worker con `main`), renderizado en servidor, funciones o APIs.
* Cambios de diseño, contenido o estructura.
* Cambios de DNS ajenos al dominio del sitio (correo, otros registros).
* Migración de Web Analytics a otra herramienta.

---

## 4. Plan de Iteraciones

| It. | Entregable | Resultado verificable | Obligatoria |
|:----|:-----------|:----------------------|:-----------:|
| 01 | Línea base y contrato de comportamiento (solo lectura) | Inventario de la configuración de Pages; tabla de URL con código, destino y encabezados; PageSpeed de referencia. | Sí |
| 02 | Configuración en el repositorio | `wrangler.jsonc` y `.assetsignore`; decisión sobre Wrangler y Node; contrato verificado en local (si D-02 lo permite). | Sí |
| 03 | Worker en paralelo, sin tráfico real | Worker publicado en workers.dev; contrato verificado ahí; vistas previas por rama, incluida la de temporada. | Sí |
| 04 | Corte del dominio con respaldo | Dominio en el Worker; contrato verificado en producción; reversión probada; observación iniciada. | Sí |
| 05 | Documentación, gobernanza y cierre | Documentos protegidos actualizados; ADR; DT-28/DT-30 resueltas o re-registradas; proyecto de Pages eliminado. | Sí |

---

## 5. Contrato de comportamiento (se completa en la It. 01)

Cada fila es una petición y su respuesta esperada. El contrato completo vive en la bitácora de la It. 01 y es el criterio
de aceptación de las Iteraciones 02 a 04. Filas mínimas:

| Grupo | Peticiones |
|:------|:-----------|
| Páginas | `/`, `/servicios`, `/suscripcion-floral`, `/galeria`, `/contacto` (y `/index`) |
| Variantes | Cada página con `.html` y con barra final; `/index.html` |
| Dominio | `http://` → `https://`; `www.` → sin `www` (con ruta y consulta) |
| Redirecciones | `/public/images/...` → `/images/...` (301, `_redirects`) |
| 404 | `/xyz`, `/a/b/xyz`, `/servicios/xyz`: código 404 y página `404.html` con estilos |
| Archivos | `/robots.txt`, `/sitemap.xml`, una imagen, un `.css` y un `.js` con *hash*, un video de la Galería, `og-default.jpg` |
| Encabezados | `content-type`, `cache-control`, `strict-transport-security` y los que sirva hoy Pages |
| Ausencias | `_planificacion/`, `src/`, `.md`, `wrangler.jsonc`, `.git` → 404 |

---

## 6. Decisiones

| ID | Decisión | Opciones | Estado |
|:---|:---------|:---------|:-------|
| D-01 | Momento de ejecución | Después de apagar la temporada de la Épica 12. | Decidido (22-11-2026) |
| D-02 | Uso de Wrangler por el agente | a) Regla actual: el agente escribe y verifica; el desarrollador despliega. **b) Recomendado:** el agente puede usar `wrangler dev`, `wrangler deploy --dry-run` y comandos de solo lectura; los despliegues siguen siendo del desarrollador. c) El agente también despliega. | Pendiente de confirmar; se decide antes de la It. 02 |
| D-03 | Node.js 24 (DT-30) | **Recomendado:** incluirlo en la It. 02, porque se configura en el mismo lugar. Alternativa: mantenimiento aparte. | Pendiente de confirmar |
| D-04 | Rama de trabajo | Propuesta: `feat/migracion-workers`. | Pendiente de definir |
| D-05 | Duración de la observación antes de eliminar Pages | Propuesta: 14 días sin incidentes. | Pendiente de definir |
| D-06 | Nombre de la rama de vista previa de temporada | Se conserva `temporada/vino-oro` si Workers genera bien su alias; si no, se renombra (p. ej. `temporada-vino-oro`) y se actualiza la Épica 12. | Se decide en la It. 03 |

---

## 7. Definition of Done

* [ ] Contrato de comportamiento registrado (It. 01) y cumplido en producción sobre Workers, fila por fila (It. 04).
* [ ] `wrangler.jsonc` y `.assetsignore` en el repositorio, sin secretos.
* [ ] Producción servida por el Worker; certificado, `www` y redirecciones verificados.
* [ ] Vistas previas por rama funcionando y no indexables, incluida la de temporada con el interruptor encendido.
* [ ] PageSpeed (método de la Épica 10) igual o mejor que la línea base en las 5 páginas indexables, o brecha registrada.
* [ ] Search Console sin errores nuevos de rastreo y Web Analytics registrando visitas.
* [ ] DT-28 resuelta o re-registrada; DT-30 resuelta si D-03 la incluye.
* [ ] Observación de D-05 cumplida y proyecto de Pages eliminado por el desarrollador.
* [ ] Documentos protegidos y ADR actualizados mediante propuestas -/+; procedimiento de la Épica 12 actualizado.

---

## 8. Riesgos

| Riesgo | Mitigación |
|:-------|:-----------|
| Las URL sin extensión cambian de comportamiento (200/308) y rompen las canónicas. | Contrato con filas de variantes; `html_handling` elegido y probado en local y en workers.dev antes del corte. |
| La redirección de `www` vivía en Pages o en una regla de la zona y se pierde. | La It. 01 identifica dónde está configurada; la It. 04 la verifica primero. |
| Caída durante el corte. | Horario de bajo tráfico; Pages intacto; reversión escrita y ensayada. |
| Vistas previas indexadas. | Usar la URL de workers.dev, que agrega `X-Robots-Tag: noindex`; verificado en la It. 03. |
| Variables de compilación olvidadas (Node). | Inventario en la It. 01; configuración en Workers Builds revisada en la It. 03. |
| La documentación de Cloudflare cambia entre la planificación y la ejecución. | Releer la guía oficial en la It. 02 y registrar diferencias. |
| Archivos privados publicados. | `.assetsignore` y filas «Ausencias» del contrato. |
