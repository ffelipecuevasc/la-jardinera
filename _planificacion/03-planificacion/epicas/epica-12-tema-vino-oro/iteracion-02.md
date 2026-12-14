# Iteración 02: Interruptor de Temporada

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §5, el ADR-003 de
`decisiones-tecnicas.md` (script de arranque del tema), la definición de esta épica (§2.2, §2.6, §5 y D-15) y la
bitácora de la Iteración 01. No inventes decisiones.

**Autorización explícita de esta iteración:** crear `src/data/temporada.js`; editar `src/layouts/BaseLayout.astro`
(atributo `class` de `<html>`); crear `src/components/temporada/SoloTemporada.astro` y
`src/components/temporada/SinTemporada.astro`; editar en `src/components/SiteHeader.astro` **solo** las clases de los
íconos de sol y luna del botón de tema. `tailwind.config.js` (`darkMode`) **solo mediante propuesta -/+**. **El script de
arranque del tema no se toca.** Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Construir el interruptor: una constante que, al compilar, decide si el sitio sale con la piel permanente o con «Vino y
Oro», sin JavaScript en el navegador y sin dejar rastros cuando está apagado.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build y SHA-256 del script del tema. Copia de `_site/` y capturas de referencia (84 combinaciones), fuera del
repositorio [medido].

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
del tema y `theme.js` solo agregan, quitan o reemplazan `light` y `dark`: verificar que no borran la clase de temporada.

### Tarea 3: Componentes condicionales [código]

`SoloTemporada.astro` (renderiza su ranura solo si la temporada está activa) y `SinTemporada.astro` (al revés). Sin JS ni
clases. Se usan desde la Iteración 03 para el logotipo y desde la 04 para los ornamentos.

### Tarea 4: Variante `dark:` en la temporada (D-15)

1. **Propuesta -/+ para `tailwind.config.js`:** `darkMode: "class"` → `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']`.
   La Tarea 5 espera su aplicación.
2. **Íconos del botón de tema** (`SiteHeader.astro`): el sol pasa de `dark:hidden` a `[.dark_&]:hidden` y la luna de
   `hidden dark:inline` a `hidden [.dark_&]:inline`, para que sigan solo a `.dark` (clases literales, `AGENTS.md` §5,
   regla 5).
3. **Inventario** de las reglas escritas a mano con `.dark` en `input.css` y `tokens.css` (`.dark ::selection`,
   `html.dark::view-transition-*`, bloque `.dark` de variables) y de toda otra clase `dark:` que deba seguir solo a `.dark`.
   Las de selección pasan a la It. 03 (valor de temporada por variable); las de la View Transition no cambian.

### Tarea 5: Verificación

1. **Apagada:** `_site/` igual byte a byte a la referencia de la Tarea 0, salvo los *hashes* de recursos y las clases de
   los íconos de tema [medido]; render de las 84 combinaciones igual a la referencia, incluidos los íconos de sol y luna en
   ambos temas [render].
2. **Encendida (solo en local, sin commit):** con `'vino-oro'`, las 6 páginas tienen `vino-oro` en `<html>`; con el
   tema oscuro guardado, `<html>` termina con `dark` y `vino-oro` a la vez; en ambos modos las variantes `dark:` están
   activas (estilo calculado de un elemento con `dark:` conocido) y el ícono de tema es el correcto [render].
3. Valor inválido: la compilación falla con el mensaje esperado [medido].
4. Exactamente 1 `<script>` sin `src` por página, con el mismo SHA-256 (ADR-003).
5. Lista de exclusión (definición §2.6): 0 coincidencias en `_site/` en ambos estados.

### Tarea 6: Registro

Bitácora, línea en `estado-actual.md`, **ADR-006** en `decisiones-tecnicas.md` («Temas de temporada por constante de
compilación», con D-15), propuesta -/+ para `AGENTS.md` §5 (regla nueva sobre temas de temporada) y para `DESIGN.md`
§2.1 (variante `dark:` ampliada y excepción de los íconos), y mensaje de commit:
`Épica 12 - Iteración 02: interruptor de temporada por constante de compilación.`

---

## 3. Auditoría de No-Regresión e Invariantes

* El repositorio queda con `TEMPORADA_ACTIVA = null` al terminar la iteración.
* Sin `<script is:inline>` nuevo; sin directivas `client:*`.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Apagada**
    * **Dado** `TEMPORADA_ACTIVA = null`,
    * **Entonces** el HTML compilado es igual al de la referencia, salvo *hashes* y las clases de los íconos de tema, y el
      render no cambia.
* **Escenario 2: Encendida**
    * **Dado** `'vino-oro'`,
    * **Entonces** `<html>` lleva `vino-oro` en las 6 páginas, combinable con `dark`, sin parpadeo, y las variantes
      `dark:` se aplican en ambos modos.
* **Escenario 3: Protección**
    * **Dado** un valor desconocido,
    * **Entonces** la compilación falla con un mensaje que indica los valores válidos.