# Iteración 04: Corte del Dominio con Respaldo

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee la definición de esta épica (§6, §8), las bitácoras
de las Iteraciones 01 a 03 (contrato, origen de la redirección `www`, guía de versiones) y `README.md` §8. Confirma que
la temporada sigue apagada y que no hay campañas en curso. No inventes horarios ni resultados.

**Autorización explícita de esta iteración:** plan de corte y de reversión; verificación con `curl`, navegador y
PageSpeed. El corte, la reversión y toda acción en el panel los ejecuta el desarrollador. Ningún cambio de código salvo
corrección urgente de `wrangler.jsonc` aprobada en el momento. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Pasar `lajardinerafloreria.cl` y `www.lajardinerafloreria.cl` del proyecto de Pages al Worker, verificar el contrato en
producción y abrir el período de observación, con una reversión lista si algo falla.

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Preparación (antes del día del corte)

1. **Ventana:** fecha y hora de bajo tráfico acordadas con la clienta, según Web Analytics [informado].
2. **Plan de corte** paso a paso para el desarrollador, con el orden exacto en que se quita el dominio del proyecto de
   Pages y se agrega al Worker, según la guía vigente.
3. **Plan de reversión** paso a paso: devolver el dominio a Pages (que sigue intacto) y volver a activar sus despliegues
   automáticos. Con un tiempo máximo de decisión: si una fila crítica del contrato falla y no se corrige en 15 minutos,
   se revierte.
4. **Filas críticas del contrato:** las 5 páginas con 200, `www` → sin `www`, HTTPS, 404 y `/sitemap.xml`.
5. Último despliegue de `main` en Pages y en el Worker con el mismo commit [informado].

### Tarea 1: Corte (lo ejecuta el desarrollador)

1. Quitar el dominio del proyecto de Pages y agregarlo al Worker; mismo procedimiento para `www`, o confirmar que la
   regla de redirección de la zona sigue activa.
2. Desactivar los despliegues automáticos del proyecto de Pages. **No eliminar el proyecto.**
3. Hora exacta de cada paso [informado].

### Tarea 2: Verificación inmediata [medido]

1. Filas críticas en los primeros minutos; luego el contrato completo contra el dominio, guardado en
   `contrato/it04-produccion-<grupo>.txt`.
2. Certificado HTTPS válido en ambos nombres.
3. Comprobar que la respuesta viene del Worker y no de Pages (encabezados o comportamiento distintivo identificado en la
   It. 03).

### Tarea 3: Verificación de servicios externos [informado] [medido]

1. Search Console: inspección de URL de las 5 páginas y estado del sitemap sin errores nuevos.
2. Web Analytics: visitas registradas en producción.
3. Vista previa de enlaces en WhatsApp y Facebook (Open Graph intacto).

### Tarea 4: Observación

Durante el período de D-05: PageSpeed a los 2 y a los 14 días (método de la Épica 10) e informe del desarrollador sobre
errores o reclamos. Cualquier incidente se registra con hora, causa y solución.

### Tarea 5: Registro

Bitácora con la cronología del corte, el contrato en producción, servicios externos y la observación; línea en
`estado-actual.md`; mensaje de commit: `Épica 13 - Iteración 04: dominio trasladado a Workers y contrato verificado en producción.`

---

## 3. Auditoría de No-Regresión e Invariantes

* El proyecto de Pages sigue existiendo, con su último despliegue, durante toda la observación.
* Sin cambios en `src/` ni en el contenido publicado.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Producción en Workers**
    * **Entonces** el dominio y `www` responden desde el Worker y cumplen el contrato fila por fila.
* **Escenario 2: Reversión lista**
    * **Entonces** el plan de reversión está escrito, con tiempos, y Pages puede volver a servir el dominio en minutos.
* **Escenario 3: Sin impacto externo**
    * **Entonces** Search Console, Web Analytics y las vistas previas sociales funcionan igual que antes del corte.
* **Escenario 4: Rendimiento**
    * **Entonces** las medianas de PageSpeed son iguales o mejores que la línea base, o la brecha está registrada.
