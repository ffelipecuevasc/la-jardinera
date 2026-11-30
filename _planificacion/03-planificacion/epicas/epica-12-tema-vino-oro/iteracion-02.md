# Iteración 02: Interruptor de Temporada

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, el ADR-003 de
`decisiones-tecnicas.md` (script de arranque del tema), la definición de esta épica (§2.2, §2.6 y §5) y la bitácora de la
Iteración 01. No inventes decisiones.

**Autorización explícita de esta iteración:** crear `src/data/temporada.js`; editar `src/layouts/BaseLayout.astro`
(atributo `class` de `<html>`); crear `src/components/temporada/SoloTemporada.astro` y
`src/components/temporada/SinTemporada.astro`. **El script de arranque del tema no se toca.** Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Construir el interruptor: una constante que, al compilar, decide si el sitio sale con la piel permanente o con «Vino y
Oro», sin JavaScript en el navegador y sin dejar rastros cuando está apagado.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build y SHA-256 del script del tema. Copia de `_site/` como referencia, fuera del repositorio [medido].

### Tarea 1: `src/data/temporada.js` [código]

```js
// Tema de temporada activo. null = diseño permanente; 'vino-oro' = tema «Vino y Oro» (Épica 12).
// Encender o apagar: ver el procedimiento de activación en DESIGN.md (sección de temas).
export const TEMPORADA_ACTIVA = null;

export const TEMPORADAS = ['vino-oro'];
export const esTemporada = (clave) => TEMPORADA_ACTIVA === clave;
```

Si `TEMPORADA_ACTIVA` no es `null` ni un valor de `TEMPORADAS`, la compilación falla con un mensaje claro (mismo patrón
que `BaseLayout.astro` usa con `NAVEGACION`).

### Tarea 2: Clase en `<html>` [código]

`BaseLayout.astro` agrega `vino-oro` a la clase de `<html>` cuando `esTemporada('vino-oro')`. Mantiene `light` y
`bg-background text-on-surface`. Con la constante en `null`, el atributo `class` queda **idéntico** al actual. El script
del tema solo agrega y quita `light` y `dark`: verificar que no borra la clase de temporada.

### Tarea 3: Componentes condicionales [código]

`SoloTemporada.astro` (renderiza su ranura solo si la temporada está activa) y `SinTemporada.astro` (al revés). Sin JS ni
clases. Se usan desde la Iteración 03 para el logotipo y desde la 04 para los ornamentos.

### Tarea 4: Verificación

1. **Apagada:** `_site/` igual byte a byte a la referencia de la Tarea 0, salvo los *hashes* de recursos si cambian [medido].
2. **Encendida (solo en local, sin commit):** con `'vino-oro'`, las 6 páginas tienen `vino-oro` en `<html>`; con el
   tema oscuro guardado, `<html>` termina con `dark` y `vino-oro` a la vez [render].
3. Valor inválido: la compilación falla con el mensaje esperado [medido].
4. Exactamente 1 `<script>` sin `src` por página, con el mismo SHA-256 (ADR-003).
5. Lista de exclusión (definición §2.6): 0 coincidencias en `_site/` en ambos estados.

### Tarea 5: Registro

Bitácora, línea en `estado-actual.md`, ADR nuevo en `decisiones-tecnicas.md` («ADR-00N: Temas de temporada por
constante de compilación»), propuesta -/+ para `AGENTS.md` §5 (regla nueva sobre temas de temporada) y mensaje de commit:
`Épica 12 - Iteración 02: interruptor de temporada por constante de compilación.`

---

## 3. Auditoría de No-Regresión e Invariantes

* El repositorio queda con `TEMPORADA_ACTIVA = null` al terminar la iteración.
* Sin `<script is:inline>` nuevo; sin directivas `client:*`.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Apagada**
    * **Dado** `TEMPORADA_ACTIVA = null`,
    * **Entonces** el HTML compilado es igual al de la referencia.
* **Escenario 2: Encendida**
    * **Dado** `'vino-oro'`,
    * **Entonces** `<html>` lleva `vino-oro` en las 6 páginas, combinable con `dark`, sin parpadeo.
* **Escenario 3: Protección**
    * **Dado** un valor desconocido,
    * **Entonces** la compilación falla con un mensaje que indica los valores válidos.
