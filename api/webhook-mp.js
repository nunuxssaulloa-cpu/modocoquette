export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('OK');
  }

  const accessToken = process.env.MP_ACCESS_TOKEN;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const topic = req.query.topic || req.body?.type;
    const paymentId = req.query['data.id'] || req.body?.data?.id || req.query.id;

    if (topic === 'payment' && paymentId) {
      // 1. Consultar el estado real del pago en Mercado Pago
      const mpRes = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (mpRes.ok) {
        const payment = await mpRes.json();
        const pedidoId = payment.external_reference;

        // 2. Si está aprobado, actualizar la fila en Supabase a 'pagado'
        if (payment.status === 'approved' && pedidoId) {
          await fetch(`${supabaseUrl}/rest/v1/pedidos?id=eq.${pedidoId}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
            },
            body: JSON.stringify({
              estado: 'pagado',
              mp_payment_id: String(payment.id),
            }),
          });
        }
      }
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Error en webhook MP:', error);
    return res.status(200).json({ received: true });
  }
}
