# Propuestas -/+ del cierre de la Épica 11

**Fecha:** 10-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador.

**Bloques:** 2 (1 para `DESIGN.md` y 1 para `README.md`). Las líneas `-` y de contexto son idénticas a las del archivo en el número
del encabezado `@@ -L,n` (leídas el 10-12-2026, `HEAD` `ed784a8`). Un bloque por archivo: el orden de aplicación no importa.
`_planificacion/README.md` no necesita cambios: los estados de DT-27, 32, 35, 43, 49, 50, 52 y 57 a 62 coinciden con `DESIGN.md`,
`README.md` y las bitácoras.

## Propuesta de edición — `DESIGN.md` (1 de 2)

**Sección:** §9.2 Panel móvil anclado, viñeta «Foco»
**Motivo:** `DESIGN.md` §15 (entrada de la It. 07) cita «foco al cruzar a escritorio (DT-32, §9.2)», pero §9.2 no describe ese
comportamiento. El código (`navigation.js`, commit `18fce1c`) mueve el foco al enlace equivalente de la barra o al botón de tema.

```diff
@@ -520,3 +520,6 @@
 - Foco (SM-02, `navigation.js`): al abrir, el foco pasa al primer enlace. Con el panel abierto, Tab y Shift+Tab ciclan
   entre la hamburguesa y los enlaces del panel (el botón de tema queda fuera). Escape y la capa tenue cierran y devuelven
   el foco a la hamburguesa; un enlace cierra y navega.
+- Cruce a escritorio (DT-32, Épica 11 · It. 07): al llegar a 1024 px con el foco en el panel, el panel se cierra y el foco
+  pasa al enlace de la barra con el mismo `href` o, desde la hamburguesa o sin equivalente, al botón de tema. El caso
+  inverso (de 1280 a 768 px con el foco en la barra) deja el foco en `body` (DT-57, abierta).
```

## Propuesta de edición — `README.md` (2 de 2)

**Sección:** §12 Estándares de calidad
**Motivo:** La tabla no incluye SEO ni el piso por página, aunque las Épicas 10 y 11 certificaron SEO 100 en producción (D-07).
Es un hueco preexistente, no un error de la Épica 11; se propone para que el README coincida con el DoD.

```diff
@@ -196,3 +196,4 @@
 | Performance (PageSpeed Insights) | Móvil 85 o más · escritorio 95 o más |
 | Lighthouse Accessibility | 100                         |
 | Lighthouse Best Practices| 100                         |
+| Lighthouse SEO           | 100 (páginas indexables)    |
```
