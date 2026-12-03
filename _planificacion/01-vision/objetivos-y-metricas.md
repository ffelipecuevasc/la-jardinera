# Objetivos y Métricas de Éxito (QA & Performance)

Este documento fija los estándares cualitativos y cuantitativos que los agentes de IA deben monitorear. Las métricas
de la §2 son la meta de calidad del sitio. Cada iteración debe acercarse a ellas o, como mínimo, no empeorarlas; las
épicas estructurales (como la Épica 08) aplican el criterio de no regresión de su propio Definition of Done, y la
brecha respecto de la meta se registra como deuda técnica (§12 de `_planificacion/README.md`). Los criterios de la §3
sí son obligatorios en cada iteración.

---

## 1. Criterios de Calidad Estética (Cualitativos)

1. **Fidelidad Visual (Anti-Regresión):** El resultado renderizado (HTML + CSS local) debe ser visualmente idéntico o
   superior al diseño y estructura del template HTML original. Perder estilos o estructura se considera un fallo
   crítico.
2. **Impacto Botánico:** El diseño debe transmitir la frescura húmeda del sur de Chile utilizando estrictamente la
   paleta y tipografías (Noto Serif / Montserrat) declaradas en el `DESIGN.md`.
3. **Consistencia de Interfaz:** Los componentes transversales (Navegación, Pie de página) deben comportarse de forma
   idéntica en todas las vistas (MPA).

---

## 2. Métricas Técnicas y Estrategias de Implementación (Cuantitativos)

| Métrica                  | Umbral             | Herramienta      | Estrategia de Código Obligatoria (Cómo lograrlo)                                                                                                                         |
|:-------------------------|:-------------------|:-----------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Performance**          | Móvil $\ge 85$ · escritorio $\ge 95$ | PageSpeed Insights (mediana de 3 corridas, por página, en producción) | Precarga de fuentes (`<link rel="preload">` + `display=swap`). Imagen del Hero como `eager`, el resto de imágenes bajo el pliegue con `loading="lazy"`.                  |
| **Accesibilidad (a11y)** | $100$              | PageSpeed Insights | Todo botón debe tener `aria-label`. Contrastes verificados (On-Primary vs Primary). Modales con bloqueo de scroll y atrapamiento de foco.                                |
| **Best Practices**       | $100$              | PageSpeed Insights (producción) | Consola limpia (Cero errores de JS, cero warnings de Tailwind). Uso de extensiones correctas en módulos importados (`.js`).                                              |
| **Tiempo (FCP)**         | Se registra, sin umbral | PageSpeed Insights | Las imágenes estáticas pesadas deben ser convertidas a formato `.webp` u optimizadas, referenciadas siempre localmente.                                                  |
| **Estabilidad (CLS)**    | $\le 0.1$ (objetivo de código: $0$) | PageSpeed Insights | Toda etiqueta `<img>` sin excepción debe contar con las clases de Tailwind de aspecto (ej. `aspect-[4/5]`) o estar en un contenedor estricto que evite saltos de diseño. |

---

## 3. Criterios de Aceptación Globales (Definition of Done)

Para dar por terminada cualquier iteración o componente, el agente de IA debe asegurar:

1. **Cero JS en línea:** El HTML no contiene scripts en línea (salvo el script de arranque del tema, ADR-003) ni eventos en atributos (`onclick`).
2. **Compilación Exitosa:** El CSS generado incluye las clases esperadas tras ejecutar el build.
3. **Responsividad Comprobada:** Los componentes escalan y reaccionan de manera predecible en pantallas móviles (menú
   hamburguesa) y desktop (navegación extendida).
4. **Rutas Inquebrantables:** Las referencias a assets (imágenes, CSS, JS) y los enlaces internos funcionan en
   cualquier profundidad de URL usando rutas absolutas desde la raíz (`/`, `/servicios`, `/images/...`); prohibido
   `./public/`.