# Sesión — precio de la mantecada + title y keywords — 2026-12-14 21:05

## Objetivo de la sesión
Agregar el precio de la mantecada ($22.000, según la lista de precios oficial enviada por el usuario) y revisar el title/SEO con las búsquedas reales que más aplican al producto.

## Decisiones tomadas
- Mantecada: nombre "Mantecada Completa", precio $22.000 COP, nota "Rinde aproximadamente 8 porciones". Ahora suma al subtotal del carrito y al mensaje de WhatsApp (ya no aparece "Por cotizar").
- Investigación de keywords con autocompletado real de Google Colombia (`suggestqueries.google.com`, hl=es&gl=co): las búsquedas top de masato son "masato de arroz", "masato de arroz y piña", "masato de arroz receta", "masato de arroz con piña", "masato de piña y arroz", "masato santandereano", "comprar masato" / "donde comprar masato de arroz", "masato a domicilio", "masato de arroz precio"; de mantecadas: "mantecadas caseras", "mantecadas santandereanas", "mantecada completa".
- Title (56): "Masato de arroz y piña artesanal | La Provincia de Vélez". Description (155): "Masato de arroz y piña casero de La Provincia de Vélez. Arroz Solo o con Piña desde $4.000 en 5 presentaciones y mantecadas por encargo. Pide por WhatsApp." H1: "Masato de arroz y piña casero, hecho con amor y tradición."
- Se conservan frases de cola larga ("Arroz Solo", "Arroz con Piña", "mantecadas por encargo", "masato a domicilio", "donde comprar masato de arroz") en keywords, párrafos y alts, porque las búsquedas de receta no convierten.

## Cambios realizados
- `src/data/products.ts`: MANTECADA_ORDER (name "Mantecada Completa", price 22000), MANTECADA_NOTE.
- `src/data/site.ts`: title, description, 21 keywords.
- `src/components/Hero.tsx`: H1 con "y piña".
- `src/components/Mantecadas.tsx`: fila de precio "$22.000 · Mantecada Completa · Rinde aproximadamente 8 porciones".
- `src/lib/structured-data.ts`: oferta de mantecada con price 22000 COP y descripción con las porciones.
- Tests: `products.test.ts` (precio mantecada, title, description, keywords), `shop-flow.test.tsx` (mantecada con precio en carrito, subtotal $92.000, persistencia $22.000).
- Docs: README, PRODUCT.md, PLAN_DE_TRABAJO, STACK_DECISIONES.

## Evidencia del Feedback Loop
- `npm run check` → exit 0: lint ✅ · typecheck ✅ · **30/30 tests** ✅ · build ✅.
- Iteraciones: 3 (description 161→155, test case-sensitive, y sin cambios de código adicionales).
- `impeccable detect --json src` → `[]` (0 findings).
- HTML generado: title 56, description 155, H1 nuevo, "$22.000" visible, JSON-LD con "price":22000.

## Aprendizajes
- El autocompletado de Google (`suggestqueries.google.com/complete/search?client=firefox&hl=es&gl=co&q=...`) sirve como fuente gratuita de keywords reales; "masato de arroz y piña" es la variante más buscada después de "masato de arroz".
- La lista oficial de precios dice "Botella 1,75 L $12.000" pero el catálogo usa "Botella 2 Litros $12.000" (la botella de la foto dice 2 L): pendiente confirmar con la dueña.

## Próximo paso
Publicar (PR + merge + deploy) y verificar title/precio en la URL de producción.
