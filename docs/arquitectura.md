# Arquitectura

| Pieza | Elección |
|---|---|
| App | Expo + React Native + TypeScript, Expo Router |
| Compilación y publicación | EAS Build y EAS Submit, TestFlight para la beta |
| Backend | Supabase (Postgres, Auth, Storage, Edge Functions) en Frankfurt |
| Lectura de tickets | Modelo de IA multimodal desde una Edge Function |
| Caducidad | Categoría que da la IA + tabla propia de días por categoría |
| Suscripciones | RevenueCat sobre StoreKit 2 (y Google Play Billing más adelante) |
| Errores y analítica | Sentry y PostHog (UE), nunca con datos de salud |

Flujo de un ticket: foto en el móvil → Storage privado → `leer-ticket` → productos con categoría → fechas estimadas → inventario → tarjetas de plato.
