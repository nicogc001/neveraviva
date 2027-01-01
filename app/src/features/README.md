# Funcionalidades

Una carpeta por funcionalidad, cada una con sus componentes, hooks y llamadas al backend:

- `tickets/`: cámara, recorte y envío del ticket para leerlo.
- `alimentos/`: catálogo propio de unos 2.200 alimentos con su conservación estimada, buscador y lector de códigos de barras (Open Food Facts).
- `nevera/`: inventario con fechas estimadas y edición manual.
- `platos/`: las tres tarjetas de plato con lo que caduca antes y ajuste de raciones.
- `compra/`: lista de la compra y enlaces de afiliación.
- `consejos/`: consejos de conservación, aprovechamiento y cocina por producto, y curiosidades. Rotan cada día.
- `cuenta/`: inicio de sesión, alergias (con consentimiento) y borrado de cuenta.
- `suscripcion/`: muro de pago con RevenueCat.

Las pantallas viven en `src/app/` y solo importan de aquí.
