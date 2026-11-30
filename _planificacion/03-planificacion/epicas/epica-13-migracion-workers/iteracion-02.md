# Iteración 02: Configuración en el Repositorio

**⚠️ DIRECTIVA DE INICIO (Chain of Thought):** Antes de empezar, lee `AGENTS.md` §3 a §5, la definición de esta épica
(§2, §6 y §8), la bitácora de la Iteración 01 (contrato) y **vuelve a leer** la guía oficial
https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/ y la de configuración de recursos estáticos
(`assets`, `html_handling`, `not_found_handling`). Registra cualquier diferencia con lo planificado. No avances sin D-02
y D-03 decididas.

**Autorización explícita de esta iteración:** crear `wrangler.jsonc` en la raíz y `public/.assetsignore` (o en la ruta
que exija la guía vigente); `package.json` y `pnpm-lock.yaml` **solo** si D-02 aprueba agregar Wrangler o D-03 aprueba
Node 24. Comandos de Wrangler **solo** los que permita D-02. Git es de solo lectura.

---

## 1. Objetivo de la Iteración

Dejar en el repositorio la configuración completa del Worker y probarla contra el contrato sin desplegar nada.

### 1.1 Decisiones que deben estar tomadas

| ID | Decisión | Efecto en esta iteración |
|:---|:---------|:-------------------------|
| D-02 | Uso de Wrangler por el agente | Con b) o c), Wrangler entra como dependencia de desarrollo con versión exacta y el agente prueba con `wrangler dev`. Con a), el desarrollador ejecuta la prueba local con la guía que entrega el agente. |
| D-03 | Node 24 | Si se aprueba: `engines` y la versión de Node de Workers Builds pasan a 24 y el build se verifica con Node 24. |

---

## 2. Tareas Técnicas (Ejecución Estricta)

### Tarea 0: Estado inicial

Build con código 0 y número de archivos; versión de Node en uso [medido].

### Tarea 1: `wrangler.jsonc` [código]

Configuración base (ajustar a la guía vigente y documentar cada clave en comentarios en español):

```jsonc
{
  // Worker de solo recursos estáticos de La Jardinera Florería (Épica 13). Sin script `main`.
  "name": "la-jardinera",
  "compatibility_date": "AAAA-MM-DD",          // fecha del día en que se crea el archivo
  "assets": {
    "directory": "./_site",                   // salida de `pnpm run build:cf`
    "not_found_handling": "404-page",          // sirve 404.html con código 404
    "html_handling": "<valor que reproduzca el contrato>"
  },
  "workers_dev": true,                         // URL workers.dev para la It. 03
  "preview_urls": true                         // vistas previas por versión y por rama
}
```

1. Sin `binding` de recursos: no hay script `main`.
2. El valor de `html_handling` se elige comparando las opciones de la guía con las filas «Variantes» del contrato
   (`/servicios` 200, `/servicios.html` 308 u otro valor medido). Se registra el razonamiento.
3. Sin secretos ni identificadores de cuenta en el archivo.

### Tarea 2: `.assetsignore` [código]

Excluir lo que Pages excluía de forma automática y todo lo que no debe publicarse, según el inventario de la It. 01. El
build de Astro ya no copia `_planificacion/` ni `src/`; el archivo es una segunda barrera.

### Tarea 3: Dependencias y Node [código] (solo con D-02 y D-03)

1. Wrangler como `devDependency` con versión exacta (`pnpm add -D wrangler@<versión>`), propuesto como -/+ si
   `package.json` sigue protegido.
2. Node 24 en `engines` y en la documentación, y verificación del build con Node 24 (DT-30).

### Tarea 4: Prueba local contra el contrato [medido]

1. `pnpm run build:cf` y `wrangler dev` (o el procedimiento equivalente que ejecute el desarrollador con a)).
2. Repetir con `curl` contra el servidor local todas las filas del contrato que no dependen de la zona (páginas,
   variantes, 404, `_redirects`, archivos y ausencias). Registrar cada diferencia y corregir la configuración hasta 0
   diferencias.
3. Filas que dependen de la zona (`www`, HTTPS, HSTS): «no aplica en local», se verifican en las Iteraciones 03 y 04.

### Tarea 5: Registro

Bitácora con la configuración final y las diferencias resueltas, línea en `estado-actual.md`, propuestas -/+
(`package.json`, `AGENTS.md` §3 y §4 según D-02, `README.md` §7) y mensaje de commit:
`Épica 13 - Iteración 02: configuración de Workers en el repositorio verificada en local.`

---

## 3. Auditoría de No-Regresión e Invariantes

* `src/` y `public/` sin cambios (salvo `.assetsignore`).
* El build sigue generando las 6 páginas y el mismo número de archivos.
* Pages sigue publicando `main` como hasta ahora. Pages también puede leer archivos de configuración de Wrangler: se
  verifica en el log de compilación de la vista previa de Pages de esta rama (informado por el desarrollador) que la
  presencia de `wrangler.jsonc` no cambia la compilación ni el resultado publicado. Si lo cambia, se registra y se
  resuelve antes de fusionar.

---

## 4. Criterios de Aceptación (Definition of Done)

* **Escenario 1: Configuración versionada**
    * **Entonces** `wrangler.jsonc` y `.assetsignore` existen, comentados y sin secretos.
* **Escenario 2: Contrato en local**
    * **Dado** el servidor local de Workers,
    * **Entonces** 0 diferencias en las filas del contrato que no dependen de la zona.
* **Escenario 3: Decisiones aplicadas**
    * **Entonces** D-02 y D-03 están reflejadas en `package.json` y en las propuestas para `AGENTS.md`.
