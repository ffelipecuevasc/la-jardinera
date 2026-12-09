# Bitácora de Ejecución - Épica 11 - Iteración 05

**Fecha de ejecución:** 09-12-2026 (en curso)
**Agente:** Claude Code
**Objetivo:** Alcance de la **05** según D-06 (dividir): `FranjaBeneficios`, Servicios y Suscripción Floral con el sistema del
Inicio, DT-27 (hero móvil de Suscripción) y DT-49 (anillo de foco del botón de pausa). Galería, Contacto y 404 pasan a la 05b.
**Estado:** 🕒 **En curso.** Tareas 2 a 4 aplicadas y medidas; pendiente la aprobación visual del desarrollador y el cierre (Tarea 7
acotada a la 05). Esta bitácora se completa en el cierre.

Rótulos: **[medido]** = medición local (build, archivos, script de contraste, navegador del agente sobre `http://localhost:4331`);
**[código]** = leído del código fuente; **[render]** = observado en el navegador del agente; **[calculado]** = cálculo sin render
nuevo; **[inferido]** = deducción sin medición directa; **[informado]** = dicho por el desarrollador.

## 1. Decisiones de la iteración

| ID | Decisión | Estado |
|:--|:--|:--|
| D-06 | Dividir la iteración: **05** = `FranjaBeneficios`, Servicios y Suscripción Floral; **05b** = Galería, Contacto y 404. | Decidida [informado] |
| D-01-I05 | Sobretítulos y píldoras. **Resuelta parcialmente por la clienta el 09-12-2026** [informado]: **aprobado retirar** los textos pequeños sobre los títulos de sección de Suscripción, «Plan» (×2), «Recomendado», «Valdivia Urbano» y «Compra Segura» (`FranjaBeneficios`) y el rótulo «Servicio» de la modal de Servicios; Contacto «Conversemos» **aprobado, pero se retira en la 05b**; Galería: **no se aprobó retirar nada**, sus sobretítulos y el del encabezado de página se conservan tal cual. La insignia «Más popular» se conserva (es estado). Aplicación en la 05: ver §1.1. | Resuelta parcialmente (09-12-2026) |
| D-02-I05 | DT-27: opción (b), recorte vertical centrado de 828 × 1366 entregado con `<picture>`. **Desviación aprobada** (09-12-2026): el `<source>` usa `media="(max-width: 767px) and (orientation: portrait)"` y no solo «bajo 768 px», porque en horizontal (740×360) la variante vertical recortaría el 76 % del alto de la foto. 828 px frente a 960 px: el recorte central a todo el alto mide 931 × 1536, así que 960 px se ampliaba desde 931 px (+15 % de bytes sin detalle real); se eligió 828 px. | Decidida, con desviación aprobada [informado] |
| D-03-I05 | DT-49: (a) mismo anillo del Inicio. Ver §3: el criterio de corona de `DESIGN.md` §2.10 no se cumple con 44 px; pendiente de decisión del desarrollador entre 44 px con halo y 56 px. | Pendiente |
| D-04-I05 | Desborde de títulos del catálogo: (a), relleno y espacio entre columnas menores entre 1024 y 1107 px (`lg:px-space-3 min-[1108px]:px-space-4`, `lg:gap-space-3 min-[1108px]:gap-space-4`). | Decidida [informado] |

### 1.1 Aplicación de D-01-I05 en la 05 [código]

Literal de cada texto antes de retirarlo (Tarea 1 del desarrollador):

| Archivo:línea (antes) | Texto | ¿Aporta información que el título o el párrafo no dicen? | Resultado |
|:--|:--|:--|:--|
| `src/pages/suscripcion-floral.astro:214` | «Plan» (sobre «Esencial») | No: la sección es «Elige tu Plan de Suscripción» y el botón dice «Seleccionar Plan» | Retirado |
| `src/pages/suscripcion-floral.astro:354` | «Plan» (sobre «Luxe») | No (ídem) | Retirado |
| `src/pages/suscripcion-floral.astro:281` | «Recomendado» (sobre «Premiere») | **Sí**: ni el título ni el párrafo lo dicen, y «Más popular» es otra afirmación (popularidad, no recomendación) | **Conservado; consulta abierta al desarrollador** |
| Títulos de sección de Suscripción | — | Ya no quedaban textos pequeños: eran rombos `✦`, reemplazados por la `Ramita` | — |
| `src/components/secciones/FranjaBeneficios.astro:36` y `:61` | «Valdivia Urbano», «Compra Segura» | «Valdivia» no aparece en el párrafo («dentro de todo el radio urbano»); retiro instruido explícitamente | Retirados (con el relleno `bg-primary-brand` que se les había dado) |
| `src/pages/servicios.astro:387` | «Servicio» (rótulo de la modal) | No: repite que es un servicio | Retirado |

## 2. Mediciones registradas hasta ahora

### 2.1 Cifras de la especificación que no coincidían (aceptadas por el desarrollador)

* Desborde de títulos en Servicios: «Celebraciones» (162,81 px) desborda de **1024 a 1088 px** y «Condolencias» (155,58 px) de **1024 a
  1060 px** (la especificación decía 1084 y 1056), confirmado con el ancho útil fraccionario, en claro y oscuro [medido].
* `hero-2.webp` pesa **306.074 B** (la cifra 306.831 de DT-27 son bytes transferidos; los JSON de producción dan 306.847) [medido].
* Los JSON de producción se llaman `it06-produccion-suscripcion-floral-movil-c*` (no `…-suscripcion-movil-*`).

### 2.2 `FranjaBeneficios` (Tarea 2)

* Antes, modo claro: mínimo **1,86:1** (párrafo 2) [calculado sobre el degradado]; modo oscuro ≥ 5,09:1 [calculado].
* Después (Patrón B, sin píldoras): **252 mediciones en Servicios, Suscripción y Galería, 7 viewports × 2 temas, 0 fallas; mínimo
  4,58:1** (título 2 a 768 px) [medido, `scripts/medir-contraste-it04.mjs`, `.playwright-mcp/it05-franja-v3/`]. Con las píldoras
  solo con borde, «Compra Segura» medía 4,38:1 (corregido con relleno, luego retirado por D-01-I05).
* Alto de la franja, idéntico en las 3 páginas y en ambos temas: 524 / 501 / 384 / 286 / 293 / 229 / 207 px en 320 / 360 / 412 /
  768 / 740 / 1024 / 1280 [medido].
* CLS con navegación real: Servicios 0 y Galería 0 a 0,0001; Suscripción 0,0012 (360 px) y 0,0002 (1280 px), por un texto de la tarjeta
  del hero que sube 1 px (no la franja) [medido].
* Tallos: **omitidos**. Solapan el texto entre 1024 y 1040 px (−9,3 px) y, sin píldoras, también entre 1160 y 1200 px [medido].
* **Error de método corregido:** en el primer cálculo, las escenas de Suscripción y Galería dieron 1,00:1 porque Chrome no pinta los
  iframes de más de ~6.000 px fuera de la ventana; se repitieron con cada iframe desplazado hasta la franja. El CLS medido dentro de
  iframes daba 1,0 (artefacto del arnés) y se repitió con navegación real.

### 2.3 Servicios (Tarea 3)

* Barrido final (1024 a 1112 px, cada 1 px, claro y oscuro): **178 mediciones, 0 desbordes, holgura mínima 4,19 px a 1108 px** y 5,19 px
  a 1024 px [medido]. «Ver más» 133 × 48 px [medido].
* Modal sin el rótulo: `aria-labelledby="modal-title"` → `H3`, foco inicial en el botón de cierre, trampa de foco, `Escape` y retorno
  del foco correctos; título a 24 px del borde de la foto; consola sin errores [render].

### 2.4 Suscripción Floral (Tarea 4)

* Bytes del hero a 360 px: primera vista 457.404 → **175.830 B** (−61,6 %); las 4 fotos 842.040 → **331.514 B** (−60,6 %) [medido].
  Con movimiento reducido solo se pide `hero-1-movil-828.webp` (86.144 B) [medido].
* Botón destacado de planes: 6,06:1 (claro) y 8,07:1 (oscuro); los 3 botones de planes miden 48 px [medido].
* Títulos «Condiciones del Servicio» y «Zonas de Envío» a 320 px: sin desborde (32 px, holgura de palabra 94,7 y 138,5 px) [medido].

## 3. DT-49: anillo del botón de pausa [medido]

44 px con halo (círculo de 28 px, anillo de 16 a 18 px, halo opaco de 18 a 22 px): 56 escenas (7 viewports × 4 fotos con sus
variantes × 2 temas), anillo contra la capa interior ≥ 10,93:1, contra el halo 14,16:1 e ícono 10,93:1; la corona de 22 a 27 px del
criterio de `DESIGN.md` §2.10 queda fuera del botón y mide 1,03 a 2,98:1. Con halo de 2 px (círculo de 32 px) el anillo contra el halo
daba 1,77:1 en 320, 360 y 740 px. Con 56 px el entorno daba 6,99:1 [calculado, vuelta anterior]. Decisión pendiente.

## 4. Hallazgos fuera de alcance

* **Hero de Suscripción a 320×640:** la tarjeta (668 px) es más alta que el hero (`h-[80vh]` = 512 px) y el `overflow-hidden` recorta
  25 px de texto abajo y la `Ramita` arriba (29 px) [medido]. Propuesta: `min-h-[80vh]` (cambia la estructura; decide el desarrollador).
* **Botón de pausa sobre la tarjeta** en 320, 360 y 740 px: tapa solo el relleno de la esquina (44 × 44 px; 56 × 56 px con 56 px), sin
  texto ni controles [medido].

## 5. Entrega a la Iteración 05b

* **Galería: los sobretítulos se conservan** (D-01-I05, la clienta no aprobó retirarlos): «Colección Residencial», «Gestos &
  Recuerdos», «Escenografía Botánica», «Línea Nupcial», «El Oficio Diario», «Experiencia Fluvial» y el del encabezado de página.
  No se tocan esos textos.
* **`EncabezadoSeccion` no tiene ranura de sobretítulo** (se retiró en la It. 04). Propuesta para la 05b, sin aplicar:
    * **(a, recomendada)** agregar una ranura opcional `antetitulo` que se pinte entre la `Ramita` y el título como `<p>` (fuera del
      `<h*>`, para no alterar el nombre accesible del encabezado), con clases literales `font-label-sm text-label-sm uppercase
      tracking-widest text-on-surface-variant mb-space-1`; solo la usaría la Galería. Requiere actualizar `DESIGN.md` §11.1 (hoy
      dice «sin sobretítulo»).
    * (b) no usar `EncabezadoSeccion` en los capítulos de la Galería y componer a mano `Ramita` + sobretítulo + título (duplica marcado
      y se aparta del componente único).
* **Contacto «Conversemos»:** retiro aprobado por la clienta; se aplica en la 05b.
* Script de contraste reutilizable: `scripts/medir-contraste-it04.mjs`; para iframes altos, desplazar el iframe hasta la sección.
