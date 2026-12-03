# Tramo — Design System

> **Para agentes de IA y desarrolladores:** este documento es la fuente de verdad del diseño de Tramo. Toda interfaz nueva debe usar estos tokens, tipografías, componentes y reglas de contenido. No inventes colores, tamaños ni radios: si falta algo, proponelo como token nuevo en este archivo antes de usarlo. Los valores implementables están en `tokens.css`.

## Reglas rápidas (checklist)

- Usar siempre variables CSS (`var(--brand)`), nunca hex sueltos.
- Una sola acción primaria (`brand`) por pantalla.
- Todo estado de reparación = color + ícono + palabra (nunca solo color).
- Mobile-first: controles de 48px (`--control-h`), área táctil mínima 44px, margen lateral `--space-4`.
- Texto en español rioplatense con voseo, mayúscula solo al inicio, sin emojis ni signos de exclamación.
- Patentes en `--font-mono`, mayúsculas, con espacios por bloque (`AE 482 KL`).
- Latón (`--laton`) solo para el punto de "Novedad" y detalles premium; nunca botones ni texto de cuerpo.
- Soportar tema claro y oscuro con `data-theme="light|dark"` en `<html>`.
- Foco visible: `outline: 2px solid var(--focus-ring); outline-offset: 2px;`.
- Iconos: Lucide, trazo 1.75, `currentColor`.

## Identidad y guía de uso

Tramo es la plataforma donde los talleres mecánicos publican el avance de cada reparación y los productores de seguros lo siguen. Cada reparación se recorre por tramos, y la interfaz tiene que dejar claro en qué tramo está el auto y cuánto le falta. La marca transmite **confianza sobria**: tonos profundos, mucho aire y un solo acento cálido. Es neutral respecto de cada taller (ningún taller "tiñe" la interfaz) y está pensada primero para el celular.

### Principios

1. **El estado primero.** En cualquier pantalla de un vehículo, lo primero que se lee es en qué etapa está (`display` o `StatusBadge`), después el detalle.
2. **Claro antes que lindo.** Una acción primaria por pantalla, textos cortos y nada de decoración que no informe.
3. **Calma premium.** Superficies limpias, bordes finos (`line`), sombras mínimas (`shadow-1`) y el latón (`laton`) usado con cuentagotas. El lujo está en el aire y la precisión, no en el brillo.
4. **Dos públicos, un lenguaje.** El taller carga y el productor revisa; ambos ven los mismos estados, colores y palabras.

### Contenido y voz

- Español rioplatense con **voseo**: "Cargá fotos del avance", "Tu reparación está en pintura". Nada de "usted" ni de tuteo neutro.
- Oraciones cortas y concretas. El sujeto es el auto o la reparación, no el sistema: "El Corolla pasó a pintura", no "El sistema actualizó el estado".
- **Mayúscula solo al inicio** en títulos, botones e insignias ("Listo para retirar"). Las mayúsculas sostenidas solo para el estilo `overline` (ej. `SINIESTRO`).
- Botones: verbo primero, sin punto final: "Cargar avance", "Aprobar presupuesto", "Ver fotos".
- Fechas: `2 dic · 14:30`; relativas en listas: "hace 2 h", "ayer". Montos: `$ 1.245.000` (punto de miles).
- Patentes siempre en mayúsculas con espacios por bloque, en estilo `plate`: `AE 482 KL`, `ABC 123`. Números de siniestro y póliza en estilo `data`: `SIN-2026-004817`.
- Sin emojis, sin signos de exclamación, sin jerga interna del seguro cuando hay palabra común ("arreglo aprobado" antes que "orden de reparación conformada").

### Color

- **Petróleo (`brand`)** es la marca: botón primario, enlaces, paso actual y pasos completos de la línea de avance. Texto sobre él: `on-brand` (blanco en claro, tinta oscura en oscuro; nunca blanco fijo).
- **Latón (`laton`)** es el acento premium: solo el punto de "Novedad", destacados de calidad y la portada. Nunca para botones ni texto de cuerpo; como texto usar `laton-ink` sobre `laton-soft` o `surface-raised`.
- Superficies: `surface` para el fondo, `surface-raised` para tarjetas y hojas, `surface-sunken` para pistas y zonas agrupadas. Texto: `ink` principal, `ink-muted` secundario, `ink-subtle` terciario (no sobre `surface-sunken`).
- **Estados de reparación** (siempre color + ícono + palabra, nunca solo color):
  - Avanzando — `brand` sobre `brand-soft` (En presupuesto, En reparación)
  - Esperando a alguien — `warning` sobre `warning-soft` (Pendiente de aprobación, Esperando repuestos)
  - Problema — `danger` sobre `danger-soft` (Demorado)
  - Terminado — `success` sobre `success-soft` (Listo para retirar, Entregado)
  - Recién ingresado — `ink-muted` sobre `surface-sunken`
- Todos los pares de texto cumplen 4,5:1 en claro y oscuro; `line-strong`, `laton` y `focus-ring` cumplen 3:1 sobre todas las superficies. `success` y `danger` tienen luminosidad parecida: por eso el ícono y la palabra son obligatorios.
- Modo oscuro: mismos nombres de token, valores propios. Nunca escribir un hex en un componente; siempre el token.

### Tipografía

- **Instrument Sans** (Google Fonts, 400/500/600/700) para toda la interfaz: precisa, levemente condensada, se lee bien en pantallas chicas. **Geist Mono** (400/500) para datos: patentes, siniestros, pólizas, montos en tablas.
- Escala mobile-first: `display` 32/38 (una vez por pantalla), `title-1` 24/30, `title-2` 20/26, `title-3` 17/24, `body` 16/24, `body-strong`, `small` 14/20, `label` 13/16, `overline` 12/16; datos `plate` 15/20 y `data` 14/20.
- Inputs siempre en `body` (16px) para evitar el zoom automático de iOS. Números que se comparan: `font-variant-numeric: tabular-nums`.
- Pesos: 600 para títulos y etiquetas, 400 para lectura. No usar 700 salvo en la portada o en el logotipo.

### Espaciado, radios y sombras

- Base de 4px: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-12` 48.
- Celular: margen lateral `space-4`, padding de tarjeta `space-4`, separación entre tarjetas `space-3`, entre secciones `space-6`. Escritorio: margen `space-6`, contenido de lectura hasta `content-max` (720px).
- Radios: `radius-md` (12) botones e inputs, `radius-lg` (16) tarjetas, `radius-xl` (24) bordes superiores de bottom sheets, `radius-full` insignias, chips y nodos de avance, `radius-sm` (6) piezas chicas como la patente.
- Sombras casi invisibles: `shadow-1` en tarjetas (siempre junto al borde `line`), `shadow-2` solo para lo que flota (bottom sheets, menús). Sin degradés.

### Interacción y estados

- Altura de controles `control-h` (48px) en celular, `control-h-sm` (36px) en escritorio; área táctil mínima `touch-min` (44px).
- Hover: fondo un paso más profundo (`brand-strong`, `surface-sunken`). Pressed igual que hover. Deshabilitado: `surface-sunken` con texto `ink-subtle`.
- Foco de teclado: contorno sólido de 2px en `focus-ring` con 2px de separación, en todo elemento interactivo.
- Acciones en celular: la primaria va fija al pie de la pantalla, a todo el ancho. Formularios largos y galerías de fotos se abren en bottom sheets (`radius-xl`, `shadow-2`, `scrim` detrás).
- Movimiento sobrio: 150–200 ms, ease-out, solo para cambios de estado (no animar la carga de cada tarjeta).

### Iconografía

- Íconos de trazo estilo **Lucide** (open source): trazo 1.75, puntas redondeadas, 20px en botones y listas, 14px en insignias, 24px en navegación. Color heredado del texto (`currentColor`).
- Íconos fijos por concepto: cámara = fotos/avance, llave = en reparación, reloj = en espera, alerta = demora, check = completo, bandera = entregado.
- Fotos del vehículo: proporción 4:3, `radius-md`, sin filtros. Son la evidencia del avance; mostrarlas grandes y con fecha.

### Logo

Todavía no hay logo. Hasta tenerlo, escribir "Tramo" en Instrument Sans 600, tracking -0.02em, en `ink` (o `on-brand` sobre `brand`). Los talleres pueden mostrar su propio logo solo dentro de su perfil, nunca reemplazando la marca de la plataforma.

## Tokens

### Color

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--surface` | `#f4f5f3` | `#0e1417` | Fondo de la app y de cada pantalla. |
| `--surface-raised` | `#ffffff` | `#162024` | Tarjetas, hojas inferiores (bottom sheets), modales y campos de formulario. |
| `--surface-sunken` | `#e9ecea` | `#0a0f11` | Zonas hundidas: fondo de listas agrupadas, pista de la barra de progreso, campos deshabilitados. |
| `--line` | `#dde1de` | `#25333a` | Divisores y bordes de tarjetas. Decorativo: nunca es el único indicio de un control. |
| `--line-strong` | `#7d8985` | `#6a7b82` | Borde de inputs, checkboxes y botones secundarios (≥3:1 sobre surface, surface-raised y surface-sunken en ambos temas). |
| `--ink` | `#111a1d` | `#e8eef0` | Texto principal sobre surface, surface-raised y surface-sunken. |
| `--ink-muted` | `#4f5d63` | `#a3b2b8` | Texto secundario (metadatos, descripciones) sobre surface, surface-raised y surface-sunken. |
| `--ink-subtle` | `#5f6c73` | `#8a9aa0` | Placeholders, marcas de tiempo y texto terciario sobre surface y surface-raised. No usar sobre surface-sunken. |
| `--brand` | `#0d4d5c` | `#6ec3d2` | Petróleo: el color de la marca. Botón primario, enlaces, paso actual de la línea de avance, iconos activos. Como texto: sobre surface, surface-raised, surface-sunken y brand-soft. |
| `--brand-strong` | `#083a46` | `#98d6e1` | Hover y pressed del botón primario; acentos de énfasis sobre brand-soft. |
| `--brand-soft` | `#dfecee` | `#12343d` | Fondo tenue de marca: chip seleccionado, banner informativo, fila destacada. Texto encima en brand o ink. |
| `--on-brand` | `#ffffff` | `#05242b` | Texto e iconos sobre brand y brand-strong (en oscuro es tinta oscura, nunca blanco). |
| `--laton` | `#a87626` | `#d9ab5c` | Latón: el acento premium. Solo marcas y rellenos pequeños: punto de novedad, estrella de calidad, detalle de la portada. ≥3:1 sobre surface y surface-raised; no usar para texto de cuerpo. |
| `--laton-soft` | `#f6ecda` | `#3a2c14` | Fondo de un aviso destacado o de la insignia 'Novedad'. Texto encima en laton-ink. |
| `--laton-ink` | `#7a5313` | `#e3bb73` | Texto en latón sobre laton-soft y surface-raised. |
| `--success` | `#1d6b45` | `#5fc795` | Estado terminado: 'Listo para retirar', 'Entregado', pasos completos. Texto sobre success-soft y surface-raised; siempre con ícono o palabra. |
| `--success-soft` | `#dff1e7` | `#123526` | Fondo de la insignia y del banner de éxito. |
| `--warning` | `#8a5300` | `#e7ab52` | Estado en espera: 'Esperando repuestos', 'Pendiente de aprobación'. Texto sobre warning-soft y surface-raised; siempre con ícono o palabra. |
| `--warning-soft` | `#fbeed6` | `#3a2a10` | Fondo de la insignia y del banner de espera. |
| `--danger` | `#b3261e` | `#f2877c` | Demoras, rechazos y errores de formulario. Texto sobre danger-soft y surface-raised; siempre con ícono o palabra (no se distingue de success solo por el tono). |
| `--danger-soft` | `#fbe5e2` | `#43191a` | Fondo de la insignia y del banner de error/demora. |
| `--focus-ring` | `#0f7a90` | `#8ad8e6` | Anillo de foco de teclado: 2px sólido con 2px de separación. ≥3:1 sobre todas las superficies en ambos temas. |
| `--scrim` | `rgba(10, 15, 17, 0.48)` | `rgba(0, 0, 0, 0.64)` | Velo detrás de modales y bottom sheets. |

### Tipografía

- Sans: `"Instrument Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`
- Mono: `"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace`

| Estilo | Familia | Tamaño / interlineado | Peso | Tracking | Uso |
|---|---|---|---|---|---|
| `text-display` | sans | 32px / 38px | 600 | -0.02em | Una vez por pantalla: el estado principal de una reparación o el título de bienvenida. |
| `text-title-1` | sans | 24px / 30px | 600 | -0.015em | Título de pantalla. |
| `text-title-2` | sans | 20px / 26px | 600 | -0.01em | Títulos de sección dentro de una pantalla. |
| `text-title-3` | sans | 17px / 24px | 600 | 0 | Título de tarjeta y de fila de lista. |
| `text-body` | sans | 16px / 24px | 400 | 0 | Texto de lectura e inputs (16px evita el zoom automático en iOS). |
| `text-body-strong` | sans | 16px / 24px | 600 | 0 | Énfasis dentro de un párrafo y etiquetas de botón. |
| `text-small` | sans | 14px / 20px | 400 | 0 | Metadatos, descripciones de paso, texto de ayuda. |
| `text-label` | sans | 13px / 16px | 600 | 0.01em | Insignias de estado, etiquetas de campo, pestañas. |
| `text-overline` | sans | 12px / 16px | 600 | 0.08em | Rótulo en mayúsculas sobre un dato (patente, siniestro, póliza). Con moderación. |
| `text-plate` | mono | 15px / 20px | 500 | 0.06em | Patentes, siempre en mayúsculas con espacios por bloque. |
| `text-data` | mono | 14px / 20px | 400 | 0 | Números de siniestro, póliza, montos en tablas y fechas alineadas. |

### Espaciado

| Token | Valor | Uso |
|---|---|---|
| `--space-1` | `4px` | Separación entre ícono y texto dentro de una insignia. |
| `--space-2` | `8px` | Separación entre ícono y etiqueta en botones; entre líneas de metadatos. |
| `--space-3` | `12px` | Separación entre elementos de una tarjeta; padding de insignias e inputs compactos. |
| `--space-4` | `16px` | Margen lateral de pantalla en celular y padding de tarjetas. |
| `--space-5` | `20px` | Padding de tarjetas destacadas y bottom sheets. |
| `--space-6` | `24px` | Separación entre secciones; margen lateral en tablet/escritorio. |
| `--space-8` | `32px` | Separación entre bloques grandes de una pantalla. |
| `--space-12` | `48px` | Aire arriba del título principal y entre zonas en escritorio. |

### Radios

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | `6px` | Checkboxes, miniaturas de fotos chicas, tooltips. |
| `--radius-md` | `12px` | Botones, inputs, selects y miniaturas de fotos. |
| `--radius-lg` | `16px` | Tarjetas y banners. |
| `--radius-xl` | `24px` | Bordes superiores de bottom sheets y modales. |
| `--radius-full` | `999px` | Insignias de estado, chips, avatares y nodos de la línea de avance. |

### Sombras

| Token | Valor | Uso |
|---|---|---|
| `--shadow-1` | claro: `0 1px 2px rgba(17, 26, 29, 0.06), 0 1px 1px rgba(17, 26, 29, 0.04)` · oscuro: `0 1px 2px rgba(0, 0, 0, 0.4)` | Tarjetas en reposo, junto con el borde line. |
| `--shadow-2` | claro: `0 8px 24px rgba(17, 26, 29, 0.10), 0 2px 6px rgba(17, 26, 29, 0.06)` · oscuro: `0 8px 24px rgba(0, 0, 0, 0.5)` | Bottom sheets, menús y modales. |

### Tamaños

| Token | Valor | Uso |
|---|---|---|
| `--control-h` | `48px` | Altura de botones e inputs en celular (objetivo táctil cómodo). |
| `--control-h-sm` | `36px` | Botones compactos en escritorio y en barras de herramientas. |
| `--touch-min` | `44px` | Área táctil mínima de cualquier elemento interactivo. |
| `--content-max` | `720px` | Ancho máximo del contenido de lectura en escritorio. |

## Componentes

Implementación de referencia en CSS al final del documento (clases `tr-*`). Al construir en React, Vue u otro framework, respetar la estructura, los estados y los tokens; los nombres de clase pueden adaptarse.

### Estados de reparación (fuente única)

| `status` | Texto | Tono | Ícono (Lucide) |
|---|---|---|---|
| `ingresado` | Ingresado | neutral (`ink-muted` sobre `surface-sunken`) | circle (punto) |
| `presupuesto` | En presupuesto | brand | circle (punto) |
| `aprobacion` | Pendiente de aprobación | warning | clock |
| `reparacion` | En reparación | brand | wrench |
| `repuestos` | Esperando repuestos | warning | clock |
| `demorado` | Demorado | danger | circle-alert |
| `listo` | Listo para retirar | success | check |
| `entregado` | Entregado | success | flag |

Etapas estándar de la línea de avance: Ingreso al taller · Peritaje y presupuesto · Aprobación del seguro · Chapa · Pintura · Armado y control · Listo para retirar.

### Button

Dispara una acción; el primario (petróleo) aparece una sola vez por pantalla, para lo que esa pantalla existe.

- **Provee:** `children` (texto, verbo primero, sin punto final), `variant`, `size`, opcional `icon`, `block`, `onClick`, `disabled`.
- **primary** — "Cargar avance", "Aprobar presupuesto". **secondary** — alternativas ("Ver fotos"). **ghost** — terciarias dentro de tarjetas ("Ver historial"). **danger** — "Rechazar presupuesto", siempre con confirmación.
- En celular, la acción principal va fija al pie con `block` y `size="md"` (48px). En escritorio usar `size="sm"` en barras y tablas.
- No: dos primarios juntos; texto en mayúsculas; íconos sin texto salvo en barras con `aria-label`.

### StatusBadge

Muestra en qué estado está una reparación con color, ícono y palabra a la vez, para que se entienda sin depender del color.

- **Provee:** `status` (uno de los 8 estados); opcional `children` para acortar el texto.
- Tonos fijos: petróleo = avanzando (`presupuesto`, `reparacion`), ámbar = esperando a alguien (`aprobacion`, `repuestos`), rojo = problema (`demorado`), verde = terminado (`listo`, `entregado`), neutro = recién ingresado.
- Una insignia por vehículo. No usarla como decoración ni inventar estados nuevos sin sumarlos aquí.

### RepairTimeline

La línea de avance de una reparación: el corazón de la plataforma, lo primero que ve el productor al abrir un vehículo.

- **Provee:** `steps` — lista ordenada de `{ title, date?, note?, state, photos? }`.
- Estados: `done` (nodo petróleo con check y línea llena), `current` (un solo paso, nodo con halo), `blocked` (en espera, ámbar con reloj), `pending` (gris).
- Títulos cortos y estables entre talleres: Ingreso · Peritaje y presupuesto · Aprobación del seguro · Chapa · Pintura · Armado y control · Listo para retirar.
- La `note` la escribe el taller en lenguaje llano ("Llegó el paragolpes, arrancamos pintura mañana"). Fotos: mostrar la cantidad y abrir la galería al tocar.
- No ocultar pasos pendientes: que se vea cuánto falta.

### VehicleCard

Resume una reparación en una tarjeta tocable: vehículo, patente, siniestro, estado, progreso y última actualización.

- **Provee:** `vehicle`, `plate`, `status`, `progress` (0–100), opcionales `claim`, `stage`, `workshop`, `updated`, `isNew`, `onClick`.
- Uso: listas de reparaciones, una columna en celular (margen `space-4`, separación `space-3`), grilla de 2–3 columnas en escritorio.
- La insignia de estado va junto a la barra de progreso; arriba a la derecha, `isNew` muestra el punto de latón "Novedad" cuando hay avances sin ver (si no, una flecha); es el único uso de `laton` en listas.
- El productor ve el nombre del taller en el pie; el taller ve el nombre del asegurado.

### TextField

Campo de formulario: etiqueta arriba, input, y debajo ayuda o error (uno solo a la vez).

- **Provee:** `label`, `input` (`tr-input`), opcional `hint` (`tr-hint`) y `error` (`tr-field-error`, con ícono circle-alert de 14px).
- Input en `body` (16px), alto `control-h`, borde `line-strong`, `radius-md`, fondo `surface-raised`. Con error: borde `danger` y `aria-invalid="true"`.
- Mostrar el error recién cuando el usuario salió del campo o intentó enviar. Mensajes con voseo y la solución: "Ingresá el email", "Tiene que tener al menos 8 caracteres".
- Etiqueta siempre visible; el placeholder no reemplaza a la etiqueta.

### Banner

Aviso dentro de la pantalla, a todo el ancho del contenido: `tr-banner` + tono (`danger`, `success`, `info`), con ícono y texto.

- Error de servidor o de carga: `danger` con `role="alert"` y, si se puede, una acción ("Reintentar"). Confirmación de una acción: `success` con `role="status"`.
- Título opcional en `tr-banner-title` (600). `radius-lg`, sin borde ni sombra.

### ActionBar

Contenedor de la acción primaria de la pantalla (`tr-action-bar`).

- En celular queda fija al pie, a todo el ancho, sobre `surface-raised` con borde superior `line`; la página que la usa lleva `tr-with-action-bar` para que el contenido no quede tapado.
- Desde 768px pasa a ser una fila alineada a la derecha, al final del contenido.
- Una sola acción primaria; la alternativa ("Cancelar") va como `ghost`.

## Si usás Tailwind CSS (v4)

Importá `tokens.css` y mapeá los colores para usar clases como `bg-brand`, `text-ink-muted`, `shadow-card`. Como `tokens.css` ya define `--radius-sm…xl`, `--font-sans` y `--font-mono` (fuera de capas), las clases `rounded-md`, `rounded-lg`, `font-sans` y `font-mono` toman automáticamente los valores de Tramo: no los redeclares en `@theme` (crearías una referencia circular).

```css
@import "tailwindcss";
@import "./tokens.css";

@theme inline {
  --color-surface: var(--surface);
  --color-surface-raised: var(--surface-raised);
  --color-surface-sunken: var(--surface-sunken);
  --color-line: var(--line);
  --color-line-strong: var(--line-strong);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-ink-subtle: var(--ink-subtle);
  --color-brand: var(--brand);
  --color-brand-strong: var(--brand-strong);
  --color-brand-soft: var(--brand-soft);
  --color-on-brand: var(--on-brand);
  --color-laton: var(--laton);
  --color-laton-soft: var(--laton-soft);
  --color-laton-ink: var(--laton-ink);
  --color-success: var(--success);
  --color-success-soft: var(--success-soft);
  --color-warning: var(--warning);
  --color-warning-soft: var(--warning-soft);
  --color-danger: var(--danger);
  --color-danger-soft: var(--danger-soft);
  --color-focus-ring: var(--focus-ring);
  --color-scrim: var(--scrim);
  --shadow-card: var(--shadow-1);
  --shadow-float: var(--shadow-2);
  --spacing: 4px; /* p-4 = 16px = --space-4 */
}

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```

## Apéndice: CSS de referencia de los componentes

```css
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap");

/* Base */
body { margin: 0; font-family: var(--font-sans); font-size: 16px; line-height: 24px; background: var(--surface); color: var(--ink); -webkit-font-smoothing: antialiased; }
.tr-demo { padding: var(--space-4); display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.tr-demo-col { padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-4); max-width: 420px; }
.tr-icon { width: 20px; height: 20px; flex: none; stroke: currentColor; fill: none; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
.tr-icon-sm { width: 14px; height: 14px; stroke-width: 2; }

/* Button */
.tr-btn { font: inherit; font-size: 16px; font-weight: 600; line-height: 24px; display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); height: var(--control-h); padding: 0 var(--space-5); border-radius: var(--radius-md); border: 1px solid transparent; cursor: pointer; transition: background-color .15s ease, border-color .15s ease, color .15s ease; -webkit-tap-highlight-color: transparent; text-decoration: none; }
.tr-btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.tr-btn:disabled { cursor: not-allowed; background: var(--surface-sunken); border-color: var(--surface-sunken); color: var(--ink-subtle); }
.tr-btn-sm { height: var(--control-h-sm); padding: 0 var(--space-3); font-size: 14px; }
.tr-btn-block { display: flex; width: 100%; }
.tr-btn-primary { background: var(--brand); color: var(--on-brand); }
.tr-btn-primary:hover:not(:disabled) { background: var(--brand-strong); }
.tr-btn-secondary { background: var(--surface-raised); color: var(--ink); border-color: var(--line-strong); }
.tr-btn-secondary:hover:not(:disabled) { background: var(--surface-sunken); }
.tr-btn-ghost { background: transparent; color: var(--brand); }
.tr-btn-ghost:hover:not(:disabled) { background: var(--brand-soft); }
.tr-btn-danger { background: var(--surface-raised); color: var(--danger); border-color: var(--danger); }
.tr-btn-danger:hover:not(:disabled) { background: var(--danger-soft); }

/* StatusBadge */
.tr-badge { display: inline-flex; align-items: center; gap: var(--space-1); height: 28px; padding: 0 var(--space-3) 0 10px; border-radius: var(--radius-full); font-size: 13px; line-height: 16px; font-weight: 600; letter-spacing: .01em; white-space: nowrap; }
.tr-badge-neutral { background: var(--surface-sunken); color: var(--ink-muted); }
.tr-badge-brand { background: var(--brand-soft); color: var(--brand); }
.tr-badge-warning { background: var(--warning-soft); color: var(--warning); }
.tr-badge-danger { background: var(--danger-soft); color: var(--danger); }
.tr-badge-success { background: var(--success-soft); color: var(--success); }

/* RepairTimeline */
.tr-tl { list-style: none; margin: 0; padding: 0; }
.tr-tl-step { position: relative; display: grid; grid-template-columns: 28px 1fr; column-gap: var(--space-3); padding-bottom: var(--space-5); }
.tr-tl-step:last-child { padding-bottom: 0; }
.tr-tl-step::before { content: ""; position: absolute; left: 13px; top: 30px; bottom: 2px; width: 2px; border-radius: 2px; background: var(--line); }
.tr-tl-step:last-child::before { display: none; }
.tr-tl-step.is-done::before { background: var(--brand); }
.tr-tl-node { width: 28px; height: 28px; border-radius: var(--radius-full); display: grid; place-items: center; box-sizing: border-box; border: 2px solid var(--line-strong); background: var(--surface-raised); color: var(--ink-subtle); }
.is-done .tr-tl-node { background: var(--brand); border-color: var(--brand); color: var(--on-brand); }
.is-current .tr-tl-node { border-color: var(--brand); color: var(--brand); box-shadow: 0 0 0 4px var(--brand-soft); }
.is-current .tr-tl-node::after { content: ""; width: 10px; height: 10px; border-radius: var(--radius-full); background: var(--brand); }
.is-blocked .tr-tl-node { border-color: var(--warning); color: var(--warning); background: var(--warning-soft); }
.tr-tl-body { padding-top: 2px; min-width: 0; }
.tr-tl-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 600; color: var(--ink); }
.is-pending .tr-tl-title { font-weight: 500; color: var(--ink-muted); }
.tr-tl-meta { margin: 2px 0 0; font-size: 14px; line-height: 20px; color: var(--ink-subtle); }
.tr-tl-note { margin: var(--space-2) 0 0; font-size: 14px; line-height: 20px; color: var(--ink-muted); }
.tr-tl-photos { margin-top: var(--space-2); display: inline-flex; align-items: center; gap: 6px; font-size: 14px; line-height: 20px; font-weight: 600; color: var(--brand); }

/* VehicleCard */
.tr-card { display: block; width: 100%; box-sizing: border-box; text-align: left; font: inherit; color: inherit; background: var(--surface-raised); border: 1px solid var(--line); border-radius: var(--radius-lg); box-shadow: var(--shadow-1); padding: var(--space-4); cursor: pointer; transition: border-color .15s ease; }
.tr-card:hover { border-color: var(--line-strong); }
.tr-card:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.tr-card-top > .tr-icon { margin-top: 2px; color: var(--ink-subtle); }
.tr-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--space-3); }
.tr-card-title { margin: 0; font-size: 17px; line-height: 24px; font-weight: 600; letter-spacing: -0.005em; }
.tr-card-ids { margin-top: var(--space-1); display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.tr-plate { font-family: var(--font-mono); font-size: 15px; line-height: 20px; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; padding: 2px var(--space-2); border: 1px solid var(--line-strong); border-radius: var(--radius-sm); color: var(--ink); }
.tr-claim { font-family: var(--font-mono); font-size: 14px; line-height: 20px; color: var(--ink-muted); }
.tr-progress { margin-top: var(--space-4); }
.tr-progress-row > span:last-child { white-space: nowrap; }
.tr-progress-row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); font-size: 14px; line-height: 20px; color: var(--ink-muted); }
.tr-progress-row strong { color: var(--ink); font-weight: 600; font-variant-numeric: tabular-nums; }
.tr-progress-track { margin-top: var(--space-2); height: 6px; border-radius: var(--radius-full); background: var(--surface-sunken); overflow: hidden; }
.tr-progress-fill { height: 100%; border-radius: var(--radius-full); background: var(--brand); }
.tr-progress-fill.is-success { background: var(--success); }
.tr-progress-fill.is-warning { background: var(--warning); }
.tr-progress-fill.is-danger { background: var(--danger); }
.tr-card-foot { margin-top: var(--space-3); padding-top: var(--space-3); border-top: 1px solid var(--line); display: flex; align-items: center; gap: var(--space-3); font-size: 14px; line-height: 20px; color: var(--ink-subtle); }
.tr-new { display: inline-flex; align-items: center; gap: 6px; color: var(--laton-ink); font-weight: 600; }
.tr-new::before { content: ""; width: 8px; height: 8px; border-radius: var(--radius-full); background: var(--laton); }

/* TextField */
.tr-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.tr-label { font-size: 13px; line-height: 16px; font-weight: 600; letter-spacing: .01em; color: var(--ink); }
.tr-input { font: inherit; font-size: 16px; line-height: 24px; width: 100%; height: var(--control-h); padding: 0 var(--space-4); border: 1px solid var(--line-strong); border-radius: var(--radius-md); background: var(--surface-raised); color: var(--ink); transition: border-color .15s ease; }
.tr-input::placeholder { color: var(--ink-subtle); }
.tr-input:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
.tr-input:disabled { background: var(--surface-sunken); border-color: var(--surface-sunken); color: var(--ink-subtle); }
.tr-input[aria-invalid="true"] { border-color: var(--danger); }
.tr-hint { margin: 0; font-size: 14px; line-height: 20px; color: var(--ink-muted); }
.tr-field-error { margin: 0; display: flex; align-items: center; gap: var(--space-1); font-size: 14px; line-height: 20px; font-weight: 600; color: var(--danger); }

/* Banner */
.tr-banner { display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); font-size: 14px; line-height: 20px; }
.tr-banner > svg { flex: none; margin-top: 0; }
.tr-banner p { margin: 0; }
.tr-banner-title { font-weight: 600; }
.tr-banner-danger { background: var(--danger-soft); color: var(--danger); }
.tr-banner-success { background: var(--success-soft); color: var(--success); }
.tr-banner-info { background: var(--brand-soft); color: var(--brand); }

/* ActionBar: en celular la acción primaria queda fija al pie, a todo el ancho */
.tr-action-bar { position: fixed; left: 0; right: 0; bottom: 0; z-index: 10; display: flex; flex-direction: column-reverse; gap: var(--space-2); padding: var(--space-3) var(--space-4) calc(var(--space-3) + env(safe-area-inset-bottom)); background: var(--surface-raised); border-top: 1px solid var(--line); }
.tr-action-bar > .tr-btn { width: 100%; }
.tr-with-action-bar { padding-bottom: calc(var(--control-h) + var(--space-8)); }
@media (min-width: 768px) {
  .tr-action-bar { position: static; flex-direction: row; justify-content: flex-end; padding: 0; background: none; border: 0; }
  .tr-action-bar > .tr-btn { width: auto; }
  .tr-with-action-bar { padding-bottom: 0; }
}
```
