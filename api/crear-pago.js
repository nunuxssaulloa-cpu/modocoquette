export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const accessToken = process.env.MP_ACCESS_TOKEN;
  const supabaseUrl = 'https://ayleykzuklyzoddjxthy.supabase.co';
  const supabaseKey =
    process.env.MODO_COQUETTE_SUPABASE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!accessToken || !supabaseUrl || !supabaseKey) {
    console.error('[MODO_COQUETTE] Faltan variables de entorno en Vercel');
    return res.status(500).json({ error: 'Faltan variables de entorno en Vercel' });
  }

  let pedidoId = null;

  try {
    const { items, shipping, customer } = req.body || {};

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío' });
    }

    const totalClp = items.reduce(
      (sum, item) => sum + Math.round(Number(item.price)) * (parseInt(item.qty, 10) || 1),
      0
    );

    console.log('[MODO_COQUETTE] Creando pedido pendiente', {
      host: req.headers.host,
      itemsCount: items.length,
      totalClp,
    });

    const sbResponse = await fetch(`${supabaseUrl}/rest/v1/pedidos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        estado: 'pendiente',
        total_clp: totalClp,
        cliente_nombre: customer?.name || '',
        cliente_rut: customer?.rut || '',
        cliente_telefono: customer?.phone || '',
        cliente_region: customer?.region || '',
        cliente_comuna: customer?.comuna || '',
        cliente_calle: customer?.street || '',
        despacho_metodo: shipping?.method || '',
        despacho_detalle: shipping?.label || '',
        productos: items.map((i) => ({
          id: i.id,
          nombre: i.name,
          cantidad: i.qty,
          precio_unitario: i.price,
        })),
      }),
    });

    const sbData = await sbResponse.json();
    if (!sbResponse.ok || !sbData?.[0]?.id) {
      console.error('[MODO_COQUETTE] Error guardando en Supabase:', sbData);
      const detalle = sbData?.message || sbData?.hint || JSON.stringify(sbData);
      return res.status(500).json({ error: `Supabase: ${detalle}` });
    }

    pedidoId = sbData[0].id;
    console.log('[MODO_COQUETTE] Pedido creado en Supabase', { pedidoId });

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

    const mpResponse = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        items: mpItems,
        external_reference: pedidoId,
        notification_url: `${baseUrl}/api/webhook-mp`,
        back_urls: {
          success: `${baseUrl}/?pago=exitoso`,
          failure: `${baseUrl}/?pago=fallido`,
          pending: `${baseUrl}/?pago=pendiente`,
        },
        auto_return: 'approved',
        statement_descriptor: 'MODO COQUETTE',
      }),
    });

    const mpData = await mpResponse.json();

    if (!mpResponse.ok || !mpData?.init_point) {
      console.error('[MODO_COQUETTE] Error al crear preferencia en MP:', mpData);
      await fetch(`${supabaseUrl}/rest/v1/pedidos?id=eq.${pedidoId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({ estado: 'fallido' }),
      });
      return res.status(mpResponse.status || 500).json({
        error: 'Error al crear la preferencia de pago',
      });
    }

    console.log('[MODO_COQUETTE] Preferencia MP generada', {
      pedidoId,
      preferenceId: mpData.id,
    });

    return res.status(200).json({ init_point: mpData.init_point });
  } catch (error) {
    console.error('[MODO_COQUETTE] Error interno en crear-pago:', error);
    if (pedidoId) {
      await fetch(`${supabaseUrl}/rest/v1/pedidos?id=eq.${pedidoId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({ estado: 'fallido' }),
      }).catch(() => {});
    }
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}
