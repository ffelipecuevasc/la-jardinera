# Iteración 06: Vista Previa para la Clienta, Procedimiento de Activación y Cierre

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` (completo), `README.md` §8
(despliegue), la definición de esta épica (§5, §6 y §7) y las bitácoras de las Iteraciones 01 a 05 con sus reservas. No
inventes métricas ni aprobaciones.

**Autorización explícita de esta iteración:** correcciones puntuales de las Iteraciones 01 a 05 encontradas aquí;
bitácora de cierre; propuestas -/+ finales. **La creación, el push y la fusión de ramas los hace el desarrollador**: el
agente prepara las instrucciones y verifica el resultado que se le informa. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

1. Publicar la vista previa permanente para la clienta y registrar su aprobación.
2. Probar de ida y vuelta el procedimiento de encendido y apagado y dejarlo documentado.
3. Certificar la épica y cerrarla con el sitio en `main` y la temporada **apagada**.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build y SHA-256 del script del tema; las 4 combinaciones de las 6 páginas como referencia final [medido] [render].

### Tarea 1: Rama de vista previa (la ejecuta el desarrollador)

1. Instrucciones para el desarrollador: crear `temporada/vino-oro` desde `feat/tema-vino-oro` (D-07) **antes de
   fusionar** la épica, porque la aprobación de la clienta es parte del cierre; cambiar solo `TEMPORADA_ACTIVA` a
   `'vino-oro'` y hacer push. Cloudflare Pages genera la URL `*.pages.dev` de la rama. Tras la fusión de la épica a
   `main`, el desarrollador incorpora `main` a `temporada/vino-oro` (Tarea 1.4).
2. Verificación sobre la URL informada: las 6 páginas con la temporada; `noindex` propio de las vistas previas de
   Cloudflare. La URL no se publica en el sitio ni en redes.
3. Registro de la aprobación de la clienta (fecha, dispositivo, comentarios), informado por el desarrollador.
4. La rama se mantiene viva hasta la temporada: cualquier cambio posterior de `main` se le incorpora antes de mostrarla
   de nuevo.

### Tarea 2: Prueba del procedimiento (ida y vuelta)

En una rama de prueba (no `main`), ejecutada por el desarrollador: encender y verificar la vista previa, apagar y
verificar que vuelve al diseño permanente sin restos (sin clase, sin ornamentos, sin peticiones a
`/images/temporada/`). Tiempo desde el push hasta la vista previa publicada [informado].

### Tarea 3: Verificación cruzada [render] [medido]

1. **Apagada:** las 6 páginas × 7 viewports × 2 temas idénticas al cierre de la Épica 11; 0 recursos de temporada.
2. **Encendida:** las 6 páginas × 7 viewports × 2 temas; contraste AA medido; hero con el protocolo de §2.10.
3. **Lista de exclusión** (definición §2.6) en `_site/` en ambos estados y en el contenido de `public/` y `src/`: 0
   coincidencias.
4. **Rendimiento:** método de la Épica 10 (`node scripts/psi.mjs`) en la vista previa de `temporada/vino-oro` y, tras la
   fusión, en producción con la temporada apagada. Registrar la diferencia de peso entre ambas pieles y cuántos análisis
   son independientes (caché de PageSpeed, lección de la Épica 11).
5. Invariantes de `AGENTS.md` §5 y SHA-256 del script del tema.

### Tarea 4: Documentación

1. Propuestas -/+:
   * `DESIGN.md`: sección «Temas de temporada» completa, con paleta, logotipo, ornamentos, patrones y la regla de que todo color sale de `tokens.css`.
   * `README.md` §8: procedimiento de encendido y apagado (definición, §5).
   * `AGENTS.md` §3: formato del mensaje de commit para encender o apagar la temporada.
   * `AGENTS.md` §5: regla de temas.
2. Bitácora de cierre `bitacora-epica-12/bitacora-cierre-epica-12.md`, con:
   * el DoD con evidencia;
   * la aprobación de la clienta;
   * la fecha acordada para encender y la fecha para apagar;
   * la deuda nueva;
   * la nota de traspaso a la Épica 13 (Cloudflare Workers): la rama de vista previa y el interruptor deben seguir funcionando tras la migración, que empieza con la temporada apagada en producción (DT-30, Node 22).
3. Línea en `estado-actual.md` y mensaje de commit:
   `Épica 12 - Iteración 06: vista previa para la clienta, procedimiento de activación y cierre del tema Vino y Oro.`

---

## 3. Auditoría de No-Regresión e Invariantes

* `main` queda con `TEMPORADA_ACTIVA = null`.
* Producción sigue igual al cierre de la Épica 11 hasta que el desarrollador encienda la temporada.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Vista previa aprobada**
    * **Dado** la URL de `temporada/vino-oro`,
    * **Entonces** la clienta la aprobó y la aprobación figura en la bitácora con su fecha.
* **Escenario 2: Interruptor probado**
    * **Cuando** se enciende y se apaga en la rama de prueba,
    * **Entonces** cada estado se publica sin restos del otro.
* **Escenario 3: Sin referencias**
    * **Entonces** 0 coincidencias de la lista de exclusión en ambos estados.
* **Escenario 4: Cierre**
    * **Entonces** el DoD de la definición tiene evidencia por casilla y las propuestas -/+ están entregadas.