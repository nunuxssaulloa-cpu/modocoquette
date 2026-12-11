// Solo para el panel admin: ver la vista previa del correo de un pedido o (re)enviarlo.
// POST { pedido_id, modo: 'vista' | 'enviar' }  con  Authorization: Bearer <sesión del admin>
import { SUPABASE_URL, supabaseKey, plantillaPedido, enviarCorreoPedido, correoConfigurado } from './_lib/correo.js';

const PUBLISHABLE_KEY = 'sb_publishable_SRn9aMgAJmWPDEYh2bgGKA_mnyEGp2q';

async function esAdmin(token) {
  if (!token) return false;
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: PUBLISHABLE_KEY, Authorization: `Bearer ${token}` },
    body: '{}',
  });
  return r.ok && (await r.json()) === true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!(await esAdmin(token))) return res.status(401).json({ error: 'No autorizado' });

  const key = supabaseKey();
  const { pedido_id: pedidoId, modo } = req.body || {};
  if (!key) return res.status(500).json({ error: 'Falta la clave de Supabase en Vercel' });
  if (!pedidoId || !/^[0-9a-f-]{36}$/i.test(pedidoId)) return res.status(400).json({ error: 'Pedido inválido' });

  const r = await fetch(`${SUPABASE_URL}/rest/v1/pedidos?id=eq.${pedidoId}&select=*`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  const pedido = (await r.json())?.[0];
  if (!pedido) return res.status(404).json({ error: 'No encontré ese pedido' });

  if (modo === 'vista') {
    const { asunto, html } = await plantillaPedido(pedido, key);
    return res.status(200).json({ asunto, html, configurado: correoConfigurado() });
  }

  try {
    await enviarCorreoPedido(pedido);
    await fetch(`${SUPABASE_URL}/rest/v1/pedidos?id=eq.${pedidoId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify({ correo_enviado_at: new Date().toISOString() }),
    });
    return res.status(200).json({ ok: true, para: pedido.cliente_email });
  } catch (err) {
    console.error('[MODO_COQUETTE] Error enviando correo manual:', err.message);
    return res.status(500).json({ error: err.message });
  }
}
