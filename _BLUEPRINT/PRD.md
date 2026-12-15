# PRD — Masato La Provincia de Vélez

## Qué es
Landing de una página para vender masato de arroz artesanal y mantecadas por encargo, con pedido armado en el navegador y enviado por WhatsApp.

## Para quién
- Clientas y clientes finales del negocio (móvil primero, español Colombia).
- La dueña del negocio, que recibe el pedido como mensaje de WhatsApp.

## Problema
El negocio no tenía presencia web propia ni una forma ordenada de recibir pedidos: los clientes preguntaban precios y presentaciones por chat.

## Alcance entregado (MVP)
1. Hero con propuesta de valor, CTA a catálogo y CTA directo a WhatsApp.
2. Tarjetas de los dos sabores (Arroz Solo / Arroz con Piña).
3. Catálogo de 5 presentaciones con selector de sabor por producto y botón "Agregar al carrito".
4. Mantecadas por encargo: agregar al carrito (queda "Por cotizar") o cotizar directo por WhatsApp.
5. Información nutricional (tabla del mockup).
6. Carrito lateral con cantidades, subtotal, datos opcionales del cliente (nombre, barrio/dirección, notas) y envío del resumen a `wa.me/573112473650`.
7. Persistencia del carrito en `localStorage` (`lpv_cart`), barra flotante de pedido y toast de confirmación.
8. SEO técnico: metadata, Open Graph/Twitter, canonical, sitemap, robots, manifest, JSON-LD y `og-image.png`.

## Fuera de alcance (acordado con el usuario)
- Pagos en línea, base de datos, panel administrador, cuentas de usuario.
- Dominio propio (se publica primero en GitHub Pages).

## Criterios de aceptación
- `npm run check` en verde (lint, typecheck, tests, build).
- La landing publicada responde 200 y las 4 imágenes cargan.
- Agregar productos, cambiar cantidades y pulsar "Pedir por WhatsApp" abre el mensaje con el resumen correcto (cubierto por tests).
