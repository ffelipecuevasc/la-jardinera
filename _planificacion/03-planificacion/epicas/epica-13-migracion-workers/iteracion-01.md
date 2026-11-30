# Iteración 01: Línea Base y Contrato de Comportamiento (Solo Lectura)

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §3 y §9, `README.md` §8,
`_planificacion/02-arquitectura/stack-tecnologico.md`, el ADR-002 de `decisiones-tecnicas.md` (dominio canónico y
comportamiento de `.html`), la definición de esta épica (§2, §5 y §6) y el protocolo de medición de la Épica 10 (D-03 de
esa épica). Confirma que la temporada de la Épica 12 está apagada en producción. No inventes valores de configuración:
lo que no esté en el repositorio lo informa el desarrollador.

**Autorización explícita de esta iteración:** **ningún cambio de código, de `public/` ni de configuración.** Solo puedes
crear `_planificacion/04-bitacora/bitacora-epica-13/` con la bitácora, los archivos de respuesta de `curl` y los JSON de
PageSpeed, y agregar una línea a `estado-actual.md`. Peticiones de solo lectura a producción (`curl -sI`, `curl -s`).
Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Registrar con precisión qué hace hoy Cloudflare Pages, para que la migración tenga un criterio de aceptación medible y
no basado en suposiciones.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

`git status`, `git log -3 --oneline`, `pnpm run build:cf` con código 0 y número de archivos en `_site/` [medido].
Confirmar que `src/data/temporada.js` tiene `TEMPORADA_ACTIVA = null` en `main` [código].

### Tarea 1: Inventario de Pages (informado por el desarrollador)

Entregar al desarrollador una lista de verificación para el panel y registrar sus respuestas [informado]:

1. Nombre del proyecto, rama de producción, comando de compilación, carpeta de salida y versión de Node.
2. Variables de entorno de compilación y de ejecución (solo nombres, nunca valores secretos).
3. Dominios propios del proyecto y estado del certificado.
4. **Dónde vive la redirección `www` → sin `www`:** dominio del proyecto, regla de redirección de la zona o *Bulk
   Redirects*.
5. Configuración de vistas previas (ramas incluidas o excluidas) y control de acceso, si hay.
6. Web Analytics: cómo se inyecta (automático en Pages o fragmento manual) y si está en las vistas previas.
7. Reglas de la zona que afecten al sitio (caché, *Transform Rules*, encabezados, seguridad).

### Tarea 2: Contrato de comportamiento [medido]

Con `curl -sI` (y `curl -s` donde importe el cuerpo) contra `https://lajardinerafloreria.cl`, para todas las filas de la
definición, §5. De cada petición: método, URL, código, `location`, `content-type`, `cache-control`,
`strict-transport-security`, `x-robots-tag`, encabezados de seguridad y cualquier `cf-*` relevante.

1. Guardar las respuestas crudas en `bitacora-epica-13/contrato/it01-<grupo>.txt`.
2. Resumir en una tabla de la bitácora: petición → respuesta esperada. Es **el contrato**.
3. Marcar qué filas dependen de Pages (por ejemplo, el 308 de `.html`) y cuáles de la zona (por ejemplo, `www`).

### Tarea 3: PageSpeed de referencia [medido]

Método de la Épica 10: API de PageSpeed Insights, 5 páginas indexables, móvil y escritorio, 3 corridas, medianas. JSON
crudos en `bitacora-epica-13/pagespeed/it01-produccion-<pagina>-<dispositivo>-cN.json`.

### Tarea 4: Inventario de lo publicado [medido]

Lista de archivos de `_site/` (rutas y tamaños) y comprobación de que ninguno es privado. Es la base del `.assetsignore`
de la Iteración 02.

### Tarea 5: Registro

Bitácora `bitacora-epica-13/bitacora-iteracion-01.md` con el inventario, el contrato, las cifras y los riesgos
detectados, línea en `estado-actual.md` y mensaje de commit:
`Épica 13 - Iteración 01: línea base de Pages y contrato de comportamiento.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Ningún archivo del repositorio cambia salvo la bitácora y `estado-actual.md`.
* Ninguna petición modifica estado (solo `GET` y `HEAD`).

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Contrato completo**
    * **Entonces** todas las filas de la definición, §5 tienen su respuesta medida y guardada.
* **Escenario 2: Origen de cada comportamiento**
    * **Entonces** cada fila indica si la produce Pages, la zona o los archivos del sitio.
* **Escenario 3: Referencia de rendimiento**
    * **Entonces** hay medianas de PageSpeed de las 5 páginas en móvil y escritorio, con sus JSON.
