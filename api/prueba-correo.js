// TEMPORAL: envía una sola vez el correo de un pedido de prueba fijo. Se borra después de probar.
import { enviarCorreoPedido, reclamarEnvio, liberarEnvio } from './_lib/correo.js';

const PEDIDO = '684aca08-a5fe-4d02-8753-0cd6596b43a1';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('v2');
  const pedido = await reclamarEnvio(PEDIDO);
  if (!pedido) return res.status(409).json({ ok: false, motivo: 'ya enviado' });
  try {
    await enviarCorreoPedido(pedido);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[MODO_COQUETTE] Prueba de correo falló:', err.message);
    await liberarEnvio(PEDIDO);
    return res.status(500).json({ ok: false, codigo: err.code || null, respuesta: err.responseCode || null });
  }
}
