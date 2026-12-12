import { correoConfigurado, enviarCorreoPedido, reclamarEnvio, liberarEnvio } from './_lib/correo.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('OK');
  }

  const accessToken = process.env.MP_ACCESS_TOKEN;
  const supabaseUrl = 'https://ayleykzuklyzoddjxthy.supabase.co';
  const supabaseKey =
    process.env.MODO_COQUETTE_SUPABASE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const topic = req.query.topic || req.body?.type;
    const paymentId = req.query['data.id'] || req.body?.data?.id || req.query.id;

    console.log('[MODO_COQUETTE] Webhook recibido', { topic, paymentId });

    if (topic === 'payment' && paymentId && accessToken && supabaseKey) {
      const mpRes = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (mpRes.ok) {
        const payment = await mpRes.json();
        const pedidoId = payment.external_reference;
        const mpStatus = payment.status;

        console.log('[MODO_COQUETTE] Detalle pago MP', {
          paymentId: payment.id,
          pedidoId,
          mpStatus,
          statusDetail: payment.status_detail,
        });

        if (pedidoId) {
          let nuevoEstado = null;
          if (mpStatus === 'approved') {
            nuevoEstado = 'pagado';
          } else if (mpStatus === 'rejected' || mpStatus === 'cancelled') {
            nuevoEstado = 'fallido';
          }

          if (nuevoEstado) {
            // Un rechazo que llega tarde no puede pisar un pedido que ya se pagó (ej: pagó con otra tarjeta)
            const filtro = nuevoEstado === 'fallido' ? '&estado=neq.pagado' : '';
            const patchRes = await fetch(`${supabaseUrl}/rest/v1/pedidos?id=eq.${pedidoId}${filtro}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                apikey: supabaseKey,
                Authorization: `Bearer ${supabaseKey}`,
              },
              body: JSON.stringify({
                estado: nuevoEstado,
                mp_payment_id: String(payment.id),
              }),
            });

            console.log('[MODO_COQUETTE] Estado actualizado en Supabase', {
              pedidoId,
              nuevoEstado,
              ok: patchRes.ok,
            });

            if (nuevoEstado === 'pagado' && patchRes.ok && correoConfigurado()) {
              const pedido = await reclamarEnvio(pedidoId, supabaseKey);
              if (pedido) {
                if (!pedido.cliente_email && payment.payer?.email) pedido.cliente_email = payment.payer.email;
                if (pedido.cliente_email) {
                  try {
                    await enviarCorreoPedido(pedido);
                    console.log('[MODO_COQUETTE] Correo de compra enviado', { pedidoId });
                  } catch (err) {
                    console.error('[MODO_COQUETTE] No se pudo enviar el correo:', err.message);
                    await liberarEnvio(pedidoId, supabaseKey);
                  }
                } else {
                  await liberarEnvio(pedidoId, supabaseKey);
                }
              }
            }
          }
        }
      } else {
        console.error('[MODO_COQUETTE] Error consultando pago en MP:', mpRes.status);
      }
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('[MODO_COQUETTE] Error en webhook MP:', error);
    return res.status(200).json({ received: true });
  }
}
