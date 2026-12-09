# Propuestas -/+ de la Épica 11 · Iteración 05 (borrador)

**Fecha:** 09-12-2026 · **Agente:** Claude Code · **No se aplica nada:** las aplica el desarrollador. El resto de las propuestas de
cierre (§2.7, §8, §11.2, §11.3, §11.6 y `_planificacion/README.md` §12) se agrega en el cierre de la iteración.

## `DESIGN.md`

### Propuesta de edición — `DESIGN.md` (§11.5)

**Sección:** §11.5 Galería (acordeón y Lightbox)

**Motivo:** D-01-I05 (decisión de la clienta del 09-12-2026): la Galería conserva sus sobretítulos de capítulo y el del encabezado de
página, a diferencia del resto del sitio (§1.3 y §11.1).

```diff
@@ -616,5 +616,8 @@
 ### 11.5 Galería (acordeón y Lightbox)
 
 Tarjeta-botón `gallery-carousel-card` con `flex-1 hover:grow-[10] focus-visible:grow-[10] transition-all
 duration-700`, a todo color (prohibido `grayscale`). Lightbox `bg-dark-background/95 backdrop-blur-xl z-[100]`, con
 controles blancos y anillo `focus-visible:ring-white`.
+**Sobretítulos (excepción, D-01-I05 del 09-12-2026):** la Galería conserva sus sobretítulos de capítulo («Colección Residencial»,
+«Gestos & Recuerdos», «Escenografía Botánica», «Línea Nupcial», «El Oficio Diario», «Experiencia Fluvial») y el del encabezado de
+página; la clienta no aprobó retirarlos. Es la única página del sitio con sobretítulos.
```
