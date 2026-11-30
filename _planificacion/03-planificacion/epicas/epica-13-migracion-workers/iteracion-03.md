# Iteración 03: Worker en Paralelo, sin Tráfico Real

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §3, la definición de esta épica, las
bitácoras de las Iteraciones 01 y 02, la documentación vigente de Workers Builds (compilaciones de ramas no productivas,
comandos de despliegue y de vista previa) y de Previews (URL estables por rama, `X-Robots-Tag` en workers.dev), y el
procedimiento de activación de la Épica 12. No inventes URL: las informa el desarrollador.

**Autorización explícita de esta iteración:** guías para el desarrollador y verificación con `curl` y navegador. Todas
las acciones en el panel de Cloudflare las ejecuta el desarrollador. Ningún cambio de código salvo ajustes de
`wrangler.jsonc` que surjan de la verificación. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Tener el Worker publicado y probado en su dirección workers.dev, con vistas previas por rama, mientras Pages sigue
sirviendo el dominio de producción.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Fusión de la Iteración 02 confirmada; `wrangler.jsonc` presente en la rama de producción [código].

### Tarea 1: Guía de conexión (la ejecuta el desarrollador)

Guía paso a paso para el panel, con capturas pedidas al desarrollador:

1. Crear el Worker conectado al repositorio de GitHub mediante Workers Builds, con `main` como rama de producción.
2. Comando de compilación `pnpm run build:cf`; versión de Node (22 o 24 según D-03) y las variables del inventario de la
   It. 01 reconfiguradas en Workers Builds.
3. **Sin dominio propio todavía:** el Worker se publica solo en workers.dev.
4. Activar las compilaciones de ramas no productivas y verificar el comando de vista previa por defecto de la guía
   vigente.
5. **No** tocar el proyecto de Pages.

### Tarea 2: Contrato en workers.dev [medido]

Todas las filas del contrato que no dependen del dominio, contra la URL workers.dev informada. Guardar las respuestas
crudas en `contrato/it03-workersdev-<grupo>.txt`. 0 diferencias, o diferencia corregida en `wrangler.jsonc` y nueva
verificación.

### Tarea 3: Vistas previas por rama [medido] [render]

1. Rama de prueba con un cambio inocuo (por ejemplo, en la bitácora): se genera su URL de vista previa estable; un
   segundo push mantiene la misma URL.
2. **Rama de temporada:** la rama de vista previa de la Épica 12 con `TEMPORADA_ACTIVA = 'vino-oro'`. Las 6 páginas con
   el tema en su URL. Si el alias de la rama `temporada/vino-oro` no es válido o no es legible, aplicar D-06 de la
   definición.
3. Indexación: la URL workers.dev de la vista previa responde con `X-Robots-Tag: noindex`.
4. Web Analytics en las vistas previas: con o sin errores de consola (reevaluar DT-28).

### Tarea 4: Fallos y reversión [medido]

1. Un push con el build roto a propósito, en una rama de prueba: la vista previa falla y producción no se altera.
2. Versiones y despliegues: cómo volver a la versión anterior del Worker desde el panel (guía para la It. 04).

### Tarea 5: Rendimiento [medido]

PageSpeed (método de la Épica 10) en workers.dev, 5 páginas, móvil y escritorio, comparado con la línea base de la It. 01.

### Tarea 6: Registro

Bitácora con las URL informadas, el contrato en workers.dev, la verificación de vistas previas, DT-28 reevaluada y las
cifras; línea en `estado-actual.md`; propuesta para la Épica 12 si cambia el nombre de la rama (D-06); mensaje de commit:
`Épica 13 - Iteración 03: Worker en workers.dev con contrato y vistas previas verificados.`

---

## 3. Auditoría de No-Regresión e Invariantes

* Producción sigue servida por Pages, sin cambios (verificar 3 filas del contrato en el dominio).
* Ninguna vista previa enlazada desde el sitio ni publicada en redes.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Contrato en workers.dev**
    * **Entonces** 0 diferencias en las filas que no dependen del dominio.
* **Escenario 2: Vistas previas**
    * **Entonces** cada rama tiene URL estable, no indexable, y la de temporada muestra el tema Vino y Oro.
* **Escenario 3: Seguridad del corte**
    * **Entonces** un build fallido no afecta producción y la vuelta a una versión anterior está documentada.
