# Beta cerrada

Plan completo (fechas, captación, encuesta): https://claude.ai/artifact/4MMZDwXd3oq7gZW91EY4x1

## Qué lleva la app para la beta

- **Medición anónima con PostHog (servidor en la UE).** No mide nada hasta que la persona acepta en la tarjeta de la pantalla de inicio. Al final de esa pantalla puede activarla o desactivarla cuando quiera. Cada móvil tiene un identificador anónimo; no se envía el nombre, el correo ni qué alimentos hay en la nevera.
- **Botón «Cuéntanos qué te parece»** al final de la pantalla de inicio. Abre el enlace de `EXPO_PUBLIC_COMENTARIOS_URL` (encuesta o `mailto:`). Sin enlace, el botón no aparece.
- **`eas.json`** con dos perfiles: `preview` (reparto interno, APK en Android) y `production` (TestFlight y Google Play).

Sin `EXPO_PUBLIC_POSTHOG_KEY` la app funciona igual que antes y no pregunta nada.

### Eventos

| Evento | Cuándo | Datos |
|---|---|---|
| `app_abierta` | Al abrir la app o volver a ella | `motivo`: arranque, vuelta o consentimiento |
| `alimentos_guardados` | Al guardar alimentos | `origen` (a_mano o ticket), `cantidad`, `ejemplo` (ticket de ejemplo) |
| `codigo_escaneado` | Al leer un código de barras | — |
| `platos_vistos` | Al ver las ideas de platos o cambiar de momento | `momento`, `hay_platos` |
| `pasos_receta_abiertos` | Al abrir los pasos de una receta | `minutos` |
| `faltan_a_compra` | Al pasar a la lista lo que falta de un plato | `cantidad` |
| `aviso_tocado` | Al tocar un aviso de caducidad | — |
| `lista_compra_abierta` | Al abrir la lista de la compra | — |
| `comentarios_abiertos` | Al tocar «Cuéntanos» | — |

Todos llevan `entorno`: `desarrollo` (Expo Go) o `beta` (versiones de TestFlight y Play). Filtrad por `entorno = beta` al mirar los datos.

### Medida principal: ¿siguen a las 3 semanas?

En PostHog: **Product analytics → New insight → Retention**, evento inicial `app_abierta`, evento de vuelta `app_abierta`, periodo semanal, filtro `entorno = beta`. La semana 3 es la cifra que importa.

## Pasos para sacar la beta

1. **PostHog:** crear cuenta en https://eu.posthog.com y copiar la clave del proyecto (empieza por `phc_`).
2. **Probar en local:** copiar `app/.env.example` a `app/.env.local`, rellenar `EXPO_PUBLIC_POSTHOG_KEY` y `EXPO_PUBLIC_COMENTARIOS_URL`, y abrir con `npx expo start`. Debe salir la tarjeta «¿Nos ayudas a mejorar NeveraViva?».
3. **Vincular el proyecto con EAS** (desde `app/`): `npx eas-cli@latest login` y `npx eas-cli@latest init`. Esto añade el `projectId` a `app.json`; subidlo al repo.
4. **Claves para las versiones en la nube:** los archivos `.env.local` no viajan a EAS. Cread las variables en expo.dev (proyecto → Environment variables) para los entornos `preview` y `production`, con visibilidad «Plain text»: `EXPO_PUBLIC_POSTHOG_KEY`, `EXPO_PUBLIC_POSTHOG_HOST` (`https://eu.i.posthog.com`) y `EXPO_PUBLIC_COMENTARIOS_URL`.
5. **iPhone (necesita Apple Developer Program):** `npx eas-cli@latest build -p ios --profile production` y después `npx eas-cli@latest submit -p ios`. En App Store Connect → TestFlight: primero vosotros dos como testers internos; luego un grupo externo con enlace público (la primera versión pasa la revisión beta de Apple).
6. **Android (necesita Google Play Console):** `npx eas-cli@latest build -p android --profile production`. La primera vez el `.aab` se sube a mano en Play Console → Pruebas → Prueba cerrada; después ya puede usarse `eas submit -p android`. Con cuenta personal nueva hacen falta al menos 12 testers apuntados 14 días seguidos antes de poder publicar.
7. **Avisos de caducidad:** comprobar en las versiones de TestFlight y Play que llegan a las 10:00 del día antes; en Expo Go no se pueden probar bien.

## Versión web (prueba rápida sin TestFlight)

Mientras no haya cuenta de Apple Developer, la app se puede probar en el navegador: https://nicogc001.github.io/neveraviva/

- Se publica sola con `.github/workflows/web.yml` cada vez que cambia `main`. Hace falta activar una vez **Settings → Pages → Source: GitHub Actions**.
- Los datos se guardan en el navegador de cada persona (si borra los datos de Safari, se pierden).
- **No hay avisos de caducidad** en la web. El lector de tickets enseña el ticket de ejemplo, como en el móvil.
- Para medir también en la web, añadid `EXPO_PUBLIC_POSTHOG_KEY`, `EXPO_PUBLIC_POSTHOG_HOST` y `EXPO_PUBLIC_COMENTARIOS_URL` como variables del repositorio (Settings → Secrets and variables → Actions → Variables).
