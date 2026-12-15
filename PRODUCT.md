# PRODUCT.md — Masato La Provincia de Vélez

> Lo lee Impeccable antes de cualquier trabajo de diseño (guía §4.11).

## Usuarios
- Clientes del negocio familiar **Masato La Provincia de Vélez** (Colombia) que llegan desde WhatsApp, Instagram o voz a voz, casi siempre desde el celular.
- La dueña (prima del arquitecto): necesita mostrar productos, precios y recibir pedidos por WhatsApp sin saber de tecnología.

## Propósito
- Landing de una sola página que convierte visitas en pedidos por WhatsApp: catálogo de masato de arroz artesanal (Arroz Solo / Arroz con Piña) en 5 presentaciones desde $4.000 y mantecadas por encargo.

## Modo de superficie
- **Persuade** (landing de venta). El diseño replica el mockup aprobado de Stitch; la jerarquía, paleta y tipografías son las del mockup.

## Hechos del producto (fuente: mockup y confirmación del usuario)
- WhatsApp: 311 247 3650 (+57 311 247 3650).
- Productos: Garrafa 5 L $35.000 · Garrafa 3 L $20.000 · Botella 2 L $12.000 · Botella 1 L $8.000 · Personal 250 ml $4.000.
- Nota: la lista de precios oficial dice "Botella 1,75 L $12.000" mientras el catálogo usa "Botella 2 Litros $12.000" (la botella de la foto dice 2 L). Pendiente confirmar con la dueña.
- Sabores: Arroz Solo y Arroz con Piña.
- Mantecadas: solo por encargo, **Mantecada Completa $22.000** (rinde aproximadamente 8 porciones). Datos tomados de la lista de precios oficial enviada por el usuario.
- Pedido: se arma en el carrito y se envía como mensaje prellenado a WhatsApp. No hay pagos en línea ni base de datos.

## Accesibilidad e inclusión
- Idioma: español (Colombia), `lang="es-CO"`.
- Móvil primero: 390 px es el ancho de referencia principal; diseño responsive hasta 1440 px.
- Contraste: textos y placeholders ≥ 4.5:1 sobre su fondo; foco visible con outline vino (dorado sobre el footer oscuro).
- Teclado: `<dialog>` nativo (focus trap y Escape), botones con `aria-pressed` para el sabor, `aria-label` en cantidad.
- Movimiento reducido: `prefers-reduced-motion` desactiva scroll suave y transiciones.
- Si JavaScript falla, el contenido y los enlaces de WhatsApp siguen siendo visibles (los CTAs directos son `<a>`).
