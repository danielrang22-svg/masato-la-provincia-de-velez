# DESIGN.md — Masato La Provincia de Vélez

> Sistema visual vigente. Tokens tomados 1:1 del mockup Stitch aprobado
> (`Downloads/stitch_la_provincia_de_v_lez_store/code.html`) y definidos en `src/app/globals.css` (`@theme`).

## Tokens

### Colores (esquema claro)
- Marca: `primary #780009`, `on-primary #FFFFFF`, `primary-container #9B1B1B`, `gold-accent #E49D32`.
- WhatsApp: `whatsapp #1B7A3D`, `on-whatsapp #FFFFFF`.
- Superficies: `surface #FFF9EA`, `surface-container-lowest #FFFFFF`, `surface-container-low #FDF4CA`, `surface-container #F7EEC4`, `surface-container-high #F2E9BF`, `surface-container-highest #ECE3BA`.
- Texto: `on-surface #201C03`, `on-surface-variant #59413E`, `outline #8D706D`, `outline-variant #E1BFBB`.
- Secundarios: `secondary #655F3E`, `secondary-container #E9E0B7`, `on-secondary-container #353114`.
- Terciarios (badges): `tertiary #513200`, `tertiary-container #6F4700`, `on-tertiary-container #FEB347`.
- Inversos (footer/toast): `inverse-surface #353114`, `inverse-on-surface #FAF1C7`.
- Error: `error #BA1A1A`, `error-container #FFDAD6`, `on-error-container #93000A`.

### Tipografía
- Display / headline / title: **Fraunces** (600–800) → `font-display`, `font-headline`, `font-title`.
- Body / label: **Lato** (400/700) → `font-body`, `font-label`.
- Datos y precios: **Source Code Pro** (600) → `font-mono`, siempre `tabular-nums`.
- Escala: `display-lg` 52/58 · `display-lg-mobile` 32/38 · `headline-lg` 36/42 · `headline-lg-mobile` 26/32 · `headline-md` 24/30 · `title-lg` 20/26 · `title-md` 16/22 · `body-lg` 18/28 · `body-md` 15/22 · `body-sm` 13/18 · `label-lg` 14/20 · `label-sm` 12/16 · `mono-md` 14/20.

### Espaciado y radios
- `gutter-xs` 4 · `gutter-sm` 8 · `gutter-md` 16 · `gutter-lg` 24 · `gutter-xl` 32 · `section` 64 · `page-margin` 24.
- Radios: `sm` 6 · `base` 10 · `md` 12 · `lg` 16 · `xl` 24 · `full` 9999.
- Contenedor: `max-w-[1200px]` centrado con `px-gutter-md sm:px-page-margin`.

## Componentes base
- **Botón primario:** píldora `bg-primary text-on-primary`, hover `bg-primary-container`, `px-gutter-lg py-3.5`, icono 16–20 px + `font-label text-label-lg`.
- **Botón WhatsApp:** `bg-whatsapp text-on-whatsapp`, hover `opacity-90`, `shadow-sm`.
- **Botón secundario:** `bg-secondary-container text-on-secondary-container border border-outline-variant`.
- **Botón icono:** círculo 36 px (`w-9 h-9`) con borde `outline-variant`.
- **Card:** `bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg shadow-sm`; las tarjetas de sabor usan rejilla interna 5/7 columnas.
- **Badge de estado:** píldora `bg-tertiary-container text-on-tertiary-container` con icono 14 px.
- **Precio:** `font-mono text-title-lg font-bold text-primary tabular-nums`.
- **Selector de sabor:** dos píldoras `rounded-full border`; activo `bg-primary-container text-on-primary-container`.
- **Input:** `rounded-md border border-outline bg-surface-container-lowest py-2.5`, foco `border-primary ring-1 ring-primary`, placeholder `on-surface-variant` al 100%.
- **Drawer del carrito:** `<dialog>` nativo anclado a la derecha (`max-w-md`, `h-dvh`), cabecera `surface-container-low`, cuerpo scrollable, pie `surface-container-low` con subtotal y CTA WhatsApp.
- **Barra flotante:** píldora `bg-whatsapp` fija `bottom-4 right-4`, visible solo con carrito > 0.
- **Toast:** píldora `bg-inverse-surface text-inverse-on-surface` con icono `gold-accent`, fija `bottom-4 left-4`, 2.2 s.

## Reglas de marca
- Fondo crema cálido, nunca blanco puro como fondo de página; las tarjetas sí son blancas.
- El vino `#780009` es el color de acción principal; el verde WhatsApp se reserva para WhatsApp y la barra flotante.
- Los precios van en `font-mono` con puntos de miles (`$35.000`); sin precio → "Por cotizar".
- Titulares en Fraunces con `text-balance`; textos de apoyo en Lato `on-surface-variant`.
- Iconografía: `lucide-react`, trazo consistente, `aria-hidden` en iconos decorativos.
- No usar degradados, glassmorphism ni emojis como iconos.
- **Fotos**: tarjetas de producto con foto cuadrada (`aspect-square rounded-md`); hero en marco 16:11 (`rounded-lg`); sabores en 4:3; mantecadas en cuadrado; banner con 2 fotos cuadradas (`rounded-lg` + borde `gold-accent/40`).
- **Banner promocional**: sección `bg-primary` (vino) con titular crema Fraunces, texto `on-primary/85`, botón claro (`bg-surface text-primary`) + botón WhatsApp; foco visible en `gold-accent`.
