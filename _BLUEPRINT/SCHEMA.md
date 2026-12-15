# SCHEMA — Masato La Provincia de Vélez

> Sin base de datos. El "esquema" vive en tipos TypeScript y en el shape que se guarda en `localStorage`.

## Entidades en código (`src/data/`)

### Product
| Campo | Tipo | Notas |
|---|---|---|
| id | string | `garrafa-5l`, `garrafa-3l`, `botella-2l`, `botella-1l`, `personal-250ml` |
| name | string | "Garrafa 5 Litros"… |
| subtitle | string | Texto de apoyo en la tarjeta |
| price | number | COP; `0` = por cotizar |
| badge | string \| null | Etiqueta editorial (no se pinta en la tarjeta, igual que en el mockup) |

### Flavor
`"Arroz Solo" | "Arroz con Piña"` (const `FLAVORS`).

### Mantecada (`MANTECADA_ORDER`)
`{ id: "mantecada-encargo", name: "Mantecada Artesanal", flavor: "Por encargo", price: 0 }`.

## Persistencia local
- Clave: `lpv_cart` en `localStorage`.
- Valor: `CartItem[]` serializado: `{ key, id, name, flavor, price, qty }`.
- `key = "${id}::${flavor}"`; `qty` entero 1..99; al llegar a 0 se elimina la línea.
- `parseStoredCart` valida cada entrada (descarta líneas corruptas, limita `qty`, reconstruye `key`).

## Salida externa (sin persistencia)
- URL `https://wa.me/573112473650?text=<mensaje>` generada por `buildWhatsAppUrl(buildOrderMessage(cart, customer))`.
