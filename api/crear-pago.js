import { validarCliente, validarEntrega, demasiadosIntentos } from './_lib/validar.js';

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
    const { items: rawItems, shipping, customer } = req.body || {};

    if (!rawItems || !Array.isArray(rawItems) || rawItems.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío' });
    }

    const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (ip && demasiadosIntentos(ip)) {
      return res.status(429).json({ error: 'Hiciste muchos intentos seguidos. Espera unos minutos y vuelve a probar.' });
    }

    const { cliente, error: errorCliente } = validarCliente(customer);
    if (errorCliente) return res.status(400).json({ error: errorCliente });
    const { entrega, error: errorEntrega, codigo } = validarEntrega(shipping, cliente);
    if (errorEntrega) return res.status(409).json({ error: errorEntrega, codigo });

    // Nunca confiar en el precio que manda el navegador: se lee desde Supabase
    const productIds = [...new Set(rawItems.map((i) => parseInt(i.producto_id, 10)).filter(Number.isInteger))];
    if (productIds.length === 0) {
      return res.status(400).json({ error: 'Carrito inválido. Recarga la página e inténtalo de nuevo.' });
    }

    const catRes = await fetch(
      `${supabaseUrl}/rest/v1/productos?id=in.(${productIds.join(',')})&select=id,nombre,precio,activo,agotado,variantes(id,nombre,agotado,solo_foto)`,
      { headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` } }
    );
    const catalog = await catRes.json();
    if (!catRes.ok || !Array.isArray(catalog)) {
      console.error('[MODO_COQUETTE] Error leyendo catálogo:', catalog);
      return res.status(500).json({ error: 'No se pudo validar el carrito' });
    }

    // Máximo 8 pedidos sin pagar por hora para el mismo correo
    const haceUnaHora = new Date(Date.now() - 3600000).toISOString();
    const recRes = await fetch(
      `${supabaseUrl}/rest/v1/pedidos?select=id&estado=eq.pendiente&tipo_venta=eq.web&cliente_email=eq.${encodeURIComponent(cliente.email)}&created_at=gte.${haceUnaHora}&limit=8`,
      { headers: { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` } }
    );
    const recientes = recRes.ok ? await recRes.json() : [];
    if (recientes.length >= 8) {
      return res.status(429).json({ error: 'Tienes varios pedidos sin pagar. Espera un rato o escríbenos por WhatsApp.' });
    }

    const items = [];
    for (const raw of rawItems) {
      const p = catalog.find((x) => x.id === parseInt(raw.producto_id, 10));
      const variants = p?.variantes || [];
      const v = raw.variante_id != null ? variants.find((x) => x.id === parseInt(raw.variante_id, 10)) : null;
      const qty = Math.min(50, Math.max(1, parseInt(raw.qty, 10) || 1));

      if (!p || !p.activo || p.agotado || !(p.precio > 0) || (raw.variante_id != null && !v) || v?.agotado || v?.solo_foto) {
        const nombre = p ? p.nombre : 'Un producto';
        return res.status(409).json({ error: `${nombre} ya no está disponible. Recarga la página para actualizar tu bolsa.` });
      }

      const tono = v && v.nombre && v.nombre !== 'Único' ? (/^\d+$/.test(v.nombre) ? `Tono ${v.nombre}` : v.nombre) : '';
      items.push({
        id: v ? `${p.id}-${v.id}` : String(p.id),
        producto_id: p.id,
        variante_id: v ? v.id : null,
        name: tono ? `${p.nombre} - ${tono}` : p.nombre,
        tono,
        price: p.precio,
        qty,
      });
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
        cliente_nombre: cliente.nombre,
        cliente_rut: cliente.rut,
        cliente_telefono: cliente.telefono,
        cliente_email: cliente.email,
        tipo_venta: 'web',
        cliente_region: cliente.region,
        cliente_comuna: cliente.comuna,
        cliente_calle: cliente.calle,
        despacho_metodo: entrega.metodo,
        despacho_detalle: entrega.detalle,
        productos: items.map((i) => ({
          id: i.producto_id,
          variante_id: i.variante_id,
          tono: i.tono,
          nombre: i.name,
          cantidad: i.qty,
          precio_unitario: i.price,
        })),
      }),
    });

    const sbData = await sbResponse.json();
    if (!sbResponse.ok || !sbData?.[0]?.id) {
      console.error('[MODO_COQUETTE] Error guardando en Supabase:', sbData);
      return res.status(500).json({ error: 'No pudimos guardar tu pedido. Inténtalo de nuevo.' });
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
