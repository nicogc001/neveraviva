// Función del servidor (Supabase Edge Function, Deno) que lee la foto de un ticket con IA.
// La clave de la IA vive solo aquí, como secreto de Supabase: nunca en la app.
//
// Despliegue:
//   supabase secrets set ANTHROPIC_API_KEY=...
//   supabase functions deploy leer-ticket
//
// Entrada (POST JSON): { imagen: string (base64, sin prefijo data:), mimeType: "image/jpeg" | "image/png" | ... }
// Salida: { productos: { nombre, categoria, cantidad }[] }

import Anthropic from 'npm:@anthropic-ai/sdk';

const CATEGORIAS = [
  'carne',
  'pescado',
  'embutido',
  'lacteos',
  'huevos',
  'verdura',
  'fruta',
  'pan',
  'congelado',
  'despensa',
  'bebida',
  'otros',
] as const;

const TIPOS_IMAGEN = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const;
type TipoImagen = (typeof TIPOS_IMAGEN)[number];

// Unos 5 MB de imagen en base64 como máximo.
const MAX_BASE64 = 7_000_000;

// Modelo configurable sin redesplegar: supabase secrets set CLAUDE_MODEL=...
const MODELO = Deno.env.get('CLAUDE_MODEL') ?? 'claude-opus-5-6';

const ESQUEMA = {
  type: 'object',
  properties: {
    productos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          nombre: { type: 'string', description: 'Nombre normalizado y legible en español, p. ej. "Pechuga de pollo".' },
          categoria: { type: 'string', enum: [...CATEGORIAS] },
          cantidad: { type: 'string', description: 'Cantidad o formato, p. ej. "500 g", "6 uds", "1 L". "1 ud" si no consta.' },
        },
        required: ['nombre', 'categoria', 'cantidad'],
        additionalProperties: false,
      },
    },
  },
  required: ['productos'],
  additionalProperties: false,
};

const INSTRUCCIONES = `Lees tickets de supermercados españoles (Mercadona, Carrefour, Lidl, Dia, Alcampo, Eroski...).
Devuelve solo los productos de alimentación y bebida comprados, uno por línea del ticket.
- Convierte las abreviaturas del ticket en nombres claros en español (p. ej. "PECH POLLO" -> "Pechuga de pollo").
- Ignora totales, IVA, descuentos, bolsas, tarjetas de fidelización y productos que no se comen (droguería, higiene...).
- Si una línea indica varias unidades del mismo producto, devuélvelo una sola vez con la cantidad total.
- Categoría "congelado" solo si el ticket indica que es congelado. Conservas, pasta, arroz, legumbres y aceite van en "despensa".
- Si la imagen no es un ticket de compra o no se puede leer, devuelve una lista vacía.`;

const cliente = new Anthropic(); // lee ANTHROPIC_API_KEY del entorno

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function respuesta(cuerpo: unknown, status = 200): Response {
  return new Response(JSON.stringify(cuerpo), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return respuesta({ error: 'Método no permitido' }, 405);

  let imagen: string;
  let mimeType: TipoImagen;
  try {
    const cuerpo = (await req.json()) as { imagen?: unknown; mimeType?: unknown };
    if (typeof cuerpo.imagen !== 'string' || cuerpo.imagen.length === 0) throw new Error('falta la imagen');
    if (cuerpo.imagen.length > MAX_BASE64) return respuesta({ error: 'La imagen es demasiado grande' }, 413);
    imagen = cuerpo.imagen;
    mimeType = TIPOS_IMAGEN.includes(cuerpo.mimeType as TipoImagen) ? (cuerpo.mimeType as TipoImagen) : 'image/jpeg';
  } catch {
    return respuesta({ error: 'Petición no válida' }, 400);
  }

  try {
    const mensaje = await cliente.beta.messages.create({
      model: MODELO,
      max_tokens: 16000,
      // Si el modelo rechaza la petición, la API la reintenta con otro modelo adecuado.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: {
        effort: 'low',
        format: { type: 'json_schema', schema: ESQUEMA },
      },
      system: INSTRUCCIONES,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: mimeType, data: imagen } },
            { type: 'text', text: 'Extrae los productos de este ticket.' },
          ],
        },
      ],
    });

    if (mensaje.stop_reason !== 'end_turn') {
      console.error('leer-ticket: parada inesperada', mensaje.stop_reason);
      return respuesta({ error: 'No se ha podido leer el ticket' }, 502);
    }

    const texto = mensaje.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
    const datos = JSON.parse(texto) as { productos: unknown[] };
    return respuesta({ productos: datos.productos ?? [] });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return respuesta({ error: 'Hay mucha demanda, inténtalo en un momento' }, 429);
    }
    if (error instanceof Anthropic.APIError) {
      console.error('leer-ticket: error de la API', error.status, error.message);
      return respuesta({ error: 'No se ha podido leer el ticket' }, 502);
    }
    console.error('leer-ticket: error', error);
    return respuesta({ error: 'No se ha podido leer el ticket' }, 500);
  }
});
