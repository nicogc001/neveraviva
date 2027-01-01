# Backend (Supabase, región Frankfurt)

- `migrations/`: esquema SQL versionado. Cada tabla con datos de usuario lleva Row Level Security.
- `functions/`: Edge Functions en TypeScript (Deno). Aquí van las llamadas a la IA; la clave nunca sale del servidor.

Funciones:

- `leer-ticket` (hecha): recibe la foto del ticket en base64 y devuelve productos normalizados con categoría. La foto no se guarda: va directa a la IA y se descarta.
- `proponer-platos` (prevista): hoy las tarjetas se calculan en la app con un catálogo de recetas propio (`app/src/features/platos`). Cuando haya alergias, el filtro irá aquí con reglas fijas.

La caducidad no necesita función: la app aplica su tabla de días por categoría (`app/src/features/nevera/caducidad.ts`).

### Activar la lectura con IA

1. Crear el proyecto en [supabase.com](https://supabase.com) en la región **Frankfurt (eu-central-1)**.
2. Instalar la CLI (`npm install -g supabase`), y desde la raíz del repo: `supabase login` y `supabase link --project-ref <ref>`.
3. Guardar la clave de la IA como secreto (nunca en la app): `supabase secrets set ANTHROPIC_API_KEY=sk-ant-...`. Opcional: `CLAUDE_MODEL` para cambiar de modelo sin tocar código (por defecto `claude-opus-5-6`; `claude-haiku-5-5` es mucho más barato si la calidad de lectura basta).
4. Desplegar: `supabase functions deploy leer-ticket`.
5. En `app/.env.local`, rellenar `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY` (Project Settings → API) y reiniciar `npx expo start`. A partir de ahí la app deja de usar el ticket de ejemplo.

Para trabajar en local: instalar la CLI de Supabase y ejecutar `supabase init` y `supabase start` en la raíz del repo.
