# Propuestas -/+ de la Iteración 02 (Épica 12): archivos protegidos

Generado al cerrar la **Iteración 02** (14-12-2026), sobre `feat/tema-vino-oro` (`e1bb778`). Cada línea `-` es la línea completa del archivo precedida de `- ` (guion y un espacio) y cada línea `+` la propuesta precedida de `+ `; se verificó por programa que cada `-` existe tal cual y con una única coincidencia en su archivo actual. Las inserciones se anclan repitiendo la línea previa como `-` y como `+`. **Ninguna se aplicó:** las aplica el desarrollador.

> **Orden:** 1) sección A (`tailwind.config.js`) **antes de encender la temporada** (con la constante en `null` no cambia nada visible: la variante equivale a la actual); 2) secciones B y C, en cualquier momento. La It. 03 asume la sección A aplicada.

---

## A. `tailwind.config.js` (variante `dark:` ampliada, D-15)

Con la temporada apagada el selector equivale a `darkMode: "class"` (medido en una copia fuera del repositorio: las 6 páginas compilan sin otro cambio que los *hashes* y las clases de los íconos; ver la bitácora §4). Con `TEMPORADA_ACTIVA = 'vino-oro'`, la clase `vino-oro` de `<html>` activa las variantes `dark:` en claro y en oscuro.

### Propuesta de edición — `tailwind.config.js`
**Sección:** raíz de `module.exports` (línea 13)
**Motivo:** D-15 de la Épica 12 (`definicion-epica.md` §2.2): con la temporada encendida, las variantes `dark:` deben aplicarse en sus dos modos, que se distinguen solo por las variables de `.vino-oro` y `.vino-oro.dark`. Los íconos de sol y luna del botón de tema ya siguen solo a `.dark` (`[.dark_&]:hidden` y `[.dark_&]:inline`, hecho en esta iteración).
```diff
-     darkMode: "class",
+     /* Variante dark: (D-15, Épica 12 · It. 02): sigue a .dark y, con la temporada encendida, también a .vino-oro.
+        Con la temporada apagada equivale a "class". Los íconos de tema usan [.dark_&]: para seguir solo a .dark. */
+     darkMode: ['variant', '&:is(.dark *, .vino-oro *)'],
```

---

## B. `AGENTS.md` §5 (regla nueva sobre temas de temporada)

### Propuesta de edición — `AGENTS.md`
**Sección:** §5, Reglas de arquitectura (nueva regla 11, a continuación de la 10)
**Motivo:** el interruptor de temporada (ADR-006) es una regla de arquitectura: cómo se enciende, qué está prohibido y qué debe cumplirse con la constante en `null`.
```diff
-     modales, contraste WCAG 2.1 AA verificado en modo claro **y** oscuro.
+     modales, contraste WCAG 2.1 AA verificado en modo claro **y** oscuro.
+ 11. **Temas de temporada por constante de compilación (Épica 12, ADR-006).** `src/data/temporada.js` exporta
+     `TEMPORADA_ACTIVA` (`null` o un valor de `TEMPORADAS`); `BaseLayout.astro` agrega la clase del tema a `<html>` y los
+     componentes de `src/components/temporada/` (`SoloTemporada.astro` y `SinTemporada.astro`) condicionan el marcado en
+     compilación. Prohibido activar una temporada con JavaScript del navegador, por fecha o con variables de entorno. Con
+     `null` no puede quedar rastro de la temporada en `_site/` (ni la clase, ni marcado, ni recursos). Un valor inválido hace
+     fallar la compilación. El repositorio se entrega con `null` salvo que el desarrollador pida lo contrario. El nombre de la
+     temporada se escribe solo como `vino-oro`. Las clases `dark:` siguen la variante ampliada de `tailwind.config.js`; los
+     íconos de sol y luna del botón de tema usan `[.dark_&]:hidden` y `[.dark_&]:inline` para seguir solo a `.dark`.
```

---

## C. `DESIGN.md`

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.1 Arquitectura: tokens reactivos y estáticos (viñeta nueva)
**Motivo:** documentar la variante `dark:` ampliada (D-15) y la excepción de los íconos de tema.
```diff
-   la superficie del modo oscuro (§3).
+   la superficie del modo oscuro (§3).
+ - **Variante `dark:` y temporada (Épica 12 · It. 02, D-15):** `tailwind.config.js` declara
+   `darkMode: ['variant', '&:is(.dark *, .vino-oro *)']`. Con la temporada apagada equivale a `darkMode: "class"`; con
+   `'vino-oro'` en `src/data/temporada.js`, la clase `vino-oro` de `<html>` activa las variantes `dark:` en claro y en oscuro, y
+   los dos modos se distinguen solo por las variables de `.vino-oro` y `.vino-oro.dark` (`tokens.css`). **Excepción:** los
+   íconos de sol y luna del botón de tema siguen solo a `.dark` y se escriben con la variante literal `[.dark_&]:hidden` y
+   `[.dark_&]:inline` (`SiteHeader.astro`). Una regla escrita a mano con `.dark` (por ejemplo `.dark ::selection`) no sigue la
+   variante ampliada: debe recibir su valor de temporada por variable.
```

### Propuesta de edición — `DESIGN.md`
**Sección:** §2.8 Activos gráficos dependientes del tema (párrafo nuevo)
**Motivo:** advertir que los logotipos del header usan `dark:hidden` y `dark:block`, que con la variante ampliada se verían siempre en su versión oscura mientras la temporada esté encendida; los resuelve la It. 03.
```diff
- `srcset` (Épica 11 · It. 02). Prohibido resolverlo con `<picture>` y `prefers-color-scheme`: el tema del sitio depende de la
- clase `.dark`, no del sistema operativo. Los íconos del navegador no dependen del tema (§13).
+ `srcset` (Épica 11 · It. 02). Prohibido resolverlo con `<picture>` y `prefers-color-scheme`: el tema del sitio depende de la
+ clase `.dark`, no del sistema operativo. Los íconos del navegador no dependen del tema (§13).
+
+ **Con la temporada encendida (Épica 12):** los dos isotipos del header usan `dark:hidden` y `dark:block`, que siguen la variante
+ ampliada (§2.1): en temporada se verían siempre en su versión oscura. Se mantienen sin cambios en la It. 02; la It. 03 los
+ reemplaza por el isotipo de temporada con `SoloTemporada` y `SinTemporada`.
```
