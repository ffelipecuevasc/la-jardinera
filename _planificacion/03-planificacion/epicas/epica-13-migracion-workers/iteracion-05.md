# Iteración 05: Documentación, Gobernanza y Cierre

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md`, `README.md`, `_planificacion/README.md`,
`stack-tecnologico.md`, la definición de esta épica (§7) y las bitácoras de las Iteraciones 01 a 04. Confirma que el
período de observación (D-05) terminó sin incidentes abiertos.

**Autorización explícita de esta iteración:** bitácora de cierre; ADR nuevo en `decisiones-tecnicas.md`; edición de la
documentación de la Épica 12 que menciona `*.pages.dev`; propuestas -/+ para los archivos protegidos. La eliminación del
proyecto de Pages la ejecuta el desarrollador. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Dejar toda la documentación alineada con el nuevo hosting, cerrar la deuda relacionada y cerrar la épica con Pages
eliminado.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Contrato verificado otra vez en producción (filas críticas) [medido]; observación cumplida [informado].

### Tarea 1: ADR [código]

«ADR-00N — Hosting en Cloudflare Workers con recursos estáticos»: contexto, decisión, alternativas descartadas (seguir
en Pages; Worker con script), consecuencias (configuración en `wrangler.jsonc`, vistas previas, reversión por versiones) y
fecha. El ADR-002 se actualiza en lo que dependa de Pages (comportamiento de `.html`).

### Tarea 2: Propuestas -/+ para archivos protegidos

1. **`README.md`:** tabla de stack (Hosting: Cloudflare Workers), §7 y §8 (despliegue, vistas previas, reversión con
   versiones del Worker) y estructura del repositorio (`wrangler.jsonc`).
2. **`AGENTS.md`:**
   * §3: la regla de Wrangler decidida en D-02.
   * §4: comandos.
   * §9: contexto de despliegue en Workers.
3. **`_planificacion/README.md`:** §7 (vista previa ya no es `*.pages.dev`) y §12 (DT-28 y DT-30).
4. **`stack-tecnologico.md`:** despliegue.
5. **`objetivos-y-metricas.md`:** solo si cambia el método de medición.

### Tarea 3: Documentación de la Épica 12 [código]

Actualizar el procedimiento de activación de la temporada (definición de la Épica 12, §5, e Iteración 06) con las vistas
previas de Workers y la reversión por versiones. Si D-06 renombró la rama de temporada, reflejarlo.

### Tarea 4: Deuda técnica

DT-28: cerrada si las vistas previas de Workers no reproducen el error del *beacon*, o re-registrada con la nueva
evidencia. DT-30: cerrada si D-03 incluyó Node 24.

### Tarea 5: Eliminación de Pages (la ejecuta el desarrollador)

Guía para eliminar el proyecto de Pages solo después de: observación cumplida, contrato en verde y confirmación de que
ningún registro de DNS ni regla apunta todavía a `*.pages.dev`. Fecha de eliminación [informado].

### Tarea 6: Cierre

Bitácora `bitacora-epica-13/bitacora-cierre-epica-13.md` con el DoD de la definición por casilla y su evidencia, las
cifras finales comparadas con la línea base y la deuda nueva; línea en `estado-actual.md`; mensaje de commit:
`Épica 13 - Iteración 05: documentación del hosting en Workers y cierre de la migración.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Ningún cambio en `src/` ni en `public/`.
* Producción sigue cumpliendo el contrato después de eliminar Pages (verificación de filas críticas).

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Documentos alineados**
    * **Entonces** ningún documento vigente describe Pages como hosting actual, salvo como historia en ADR y bitácoras.
* **Escenario 2: Deuda**
    * **Entonces** DT-28 y DT-30 tienen estado final registrado.
* **Escenario 3: Cierre**
    * **Entonces** Pages fue eliminado, el contrato sigue en verde y la bitácora de cierre tiene evidencia por casilla.
