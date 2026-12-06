export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const accessToken = process.env.MP_ACCESS_TOKEN;
  if (!accessToken) {
    return res.status(500).json({ error: 'Falta configurar MP_ACCESS_TOKEN en Vercel' });
  }

  try {
    const { items, shipping, customer } = req.body || {};

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío' });
    }

    const mpItems = items.map((item) => ({
      id: String(item.id),
      title: String(item.name),
      quantity: Math.max(1, parseInt(item.qty, 10) || 1),
      unit_price: Math.round(Number(item.price)),
      currency_id: 'CLP',
    }));

    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers.host;
    const baseUrl = `${protocol}://${host}`;

    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        items: mpItems,
        metadata: {
          customer_name: customer?.name || '',
          customer_rut: customer?.rut || '',
          customer_phone: customer?.phone || '',
          customer_address: customer?.address || '',
          shipping_method: shipping?.method || '',
          shipping_detail: shipping?.label || '',
          shipping_payment_mode: shipping?.method === 'courier' ? 'por_pagar' : 'gratis_metro_l5',
        },
        back_urls: {
          success: `${baseUrl}/?pago=exitoso`,
          failure: `${baseUrl}/?pago=fallido`,
          pending: `${baseUrl}/?pago=pendiente`,
        },
        auto_return: 'approved',
        statement_descriptor: 'MODO COQUETTE',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Error de Mercado Pago:', data);
      return res.status(response.status).json({ error: 'Error al crear la preferencia de pago' });
    }

    return res.status(200).json({ init_point: data.init_point });
  } catch (error) {
    console.error('Error interno:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}
