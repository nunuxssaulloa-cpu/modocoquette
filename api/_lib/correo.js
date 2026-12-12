// Correo de confirmación de compra de Modo Coquette.
// Se envía desde la cuenta Gmail configurada en Vercel:
//   GMAIL_USER          -> la dirección que envía (ej: Modocoquett@gmail.com)
//   GMAIL_APP_PASSWORD  -> "contraseña de aplicación" de Google (no la contraseña normal)
// nodemailer se carga solo al enviar

export const SUPABASE_URL = 'https://ayleykzuklyzoddjxthy.supabase.co';
const SITE = 'https://modocoquette.vercel.app';
const WHATSAPP = '+56951124287';

export function supabaseKey() {
  return (
    process.env.MODO_COQUETTE_SUPABASE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function correoConfigurado() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clp = (n) => '$' + String(Math.round(Number(n || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// Busca la foto de cada tono para mostrarla en el correo
async function fotosDeVariantes(ids, key) {
  const limpios = [...new Set(ids.filter((x) => Number.isInteger(x)))];
  if (!limpios.length || !key) return {};
  const r = await fetch(`${SUPABASE_URL}/rest/v1/variantes?id=in.(${limpios.join(',')})&select=id,imagen_url`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!r.ok) return {};
  const rows = await r.json();
  return Object.fromEntries(rows.map((v) => [v.id, v.imagen_url]));
}

export async function plantillaPedido(pedido, key = supabaseKey()) {
  const items = Array.isArray(pedido.productos) ? pedido.productos : [];
  const fotos = await fotosDeVariantes(items.map((i) => i.variante_id), key);
  const nombre = (pedido.cliente_nombre || '').trim().split(/\s+/)[0] || '';
  const numero = String(pedido.id || '').slice(0, 8).toUpperCase();
  const fecha = new Date(pedido.created_at || Date.now()).toLocaleDateString('es-CL', {
    timeZone: 'America/Santiago', day: 'numeric', month: 'long', year: 'numeric',
  });
  const subtotal = items.reduce((s, i) => s + Number(i.precio_unitario || 0) * Number(i.cantidad || 1), 0);
  const total = Number(pedido.total_clp ?? subtotal);
  const direccion = [pedido.cliente_calle, pedido.cliente_comuna, pedido.cliente_region].filter(Boolean).join(', ');
  const porPagar = pedido.despacho_metodo === 'courier';

  const filas = items
    .map((i) => {
      const img = fotos[i.variante_id] || i.imagen || '';
      return `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #ead5d0;width:72px;vertical-align:middle;">
          ${img
            ? `<img src="${esc(img)}" width="64" height="64" alt="" style="display:block;width:64px;height:64px;object-fit:contain;background:#ffffff;border:1px solid #ead5d0;border-radius:12px;">`
            : `<div style="width:64px;height:64px;line-height:64px;text-align:center;background:#f5e1dd;border-radius:12px;font-size:26px;">🎀</div>`}
        </td>
        <td style="padding:12px 10px;border-bottom:1px solid #ead5d0;vertical-align:middle;font-family:Arial,Helvetica,sans-serif;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:15px;color:#70494a;">${esc(String(i.nombre || '').replace(/ - .*$/, ''))}</div>
          ${i.tono ? `<div style="font-size:12px;color:#a66d70;margin-top:2px;">${esc(i.tono)}</div>` : ''}
          <div style="font-size:12px;color:#987b77;margin-top:2px;">${esc(i.cantidad || 1)} × ${clp(i.precio_unitario)}</div>
        </td>
        <td style="padding:12px 0;border-bottom:1px solid #ead5d0;vertical-align:middle;text-align:right;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#70494a;white-space:nowrap;">
          ${clp(Number(i.precio_unitario || 0) * Number(i.cantidad || 1))}
        </td>
      </tr>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tu compra en Modo Coquette</title></head>
<body style="margin:0;padding:0;background:#fbf3ef;">
  <div style="display:none;max-height:0;overflow:hidden;">¡Gracias por tu compra! Aquí está el detalle de tu pedido ♡</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf3ef;">
    <tr><td align="center" style="padding:28px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffaf7;border:1px solid #ead5d0;border-radius:24px;overflow:hidden;">
        <tr><td align="center" style="padding:28px 24px 8px;">
          <div style="font-size:13px;letter-spacing:6px;color:#dca9a8;">✦ ♡ 🎀 ♡ ✦</div>
          <img src="${SITE}/fotos/sitio/logo-correo.png" width="150" height="150" alt="Modo Coquette" style="display:block;margin:10px auto 0;width:150px;height:150px;border-radius:50%;">
        </td></tr>
        <tr><td align="center" style="padding:6px 28px 0;">
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-weight:normal;font-size:26px;color:#70494a;">¡Gracias por tu compra${nombre ? `, ${esc(nombre)}` : ''}! ♡</h1>
          <p style="margin:10px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#987b77;">
            Recibimos tu pedido y ya lo estamos preparando con mucho cariño.
          </p>
          <div style="display:inline-block;margin-top:14px;padding:6px 14px;background:#f5e1dd;border:1px solid #dca9a8;border-radius:20px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#a66d70;">
            Pedido #${esc(numero)} · ${esc(fecha)}
          </div>
        </td></tr>

        <tr><td style="padding:22px 28px 4px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:18px;color:#70494a;margin-bottom:4px;">Tu bolsa 🛍️</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filas}</table>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#987b77;">
            <tr><td style="padding:4px 0;">Subtotal</td><td align="right" style="padding:4px 0;">${clp(subtotal)}</td></tr>
            <tr><td style="padding:4px 0;">Despacho</td><td align="right" style="padding:4px 0;">${porPagar ? 'Por pagar al recibir' : 'Gratis'}</td></tr>
            <tr><td style="padding:10px 0 0;border-top:1px solid #ead5d0;font-family:Georgia,'Times New Roman',serif;font-size:18px;color:#70494a;">Total pagado</td>
                <td align="right" style="padding:10px 0 0;border-top:1px solid #ead5d0;font-family:Georgia,'Times New Roman',serif;font-size:20px;color:#a66d70;">${clp(total)}</td></tr>
          </table>
        </td></tr>

        <tr><td style="padding:18px 28px 6px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5e1dd;border-radius:16px;">
            <tr><td style="padding:16px 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#70494a;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;margin-bottom:6px;">Entrega ♡</div>
              ${pedido.despacho_detalle ? `<div>${esc(pedido.despacho_detalle)}</div>` : ''}
              ${direccion && !['metro', 'courier'].includes(pedido.despacho_metodo) ? `<div style="color:#987b77;">${esc(direccion)}</div>` : ''}
              ${pedido.cliente_telefono ? `<div style="color:#987b77;">Teléfono: ${esc(pedido.cliente_telefono)}</div>` : ''}
            </td></tr>
          </table>
        </td></tr>

        <tr><td align="center" style="padding:20px 28px 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#987b77;">
          ¿Dudas o cambios? Escríbenos y te ayudamos ♡
          <div style="margin-top:12px;">
            <a href="https://wa.me/${WHATSAPP.replace(/\D/g, '')}" style="display:inline-block;margin:4px;padding:10px 18px;background:#a66d70;color:#ffffff;text-decoration:none;border-radius:22px;font-size:13px;">WhatsApp ${WHATSAPP}</a>
            <a href="${SITE}" style="display:inline-block;margin:4px;padding:10px 18px;background:#fffaf7;color:#70494a;text-decoration:none;border-radius:22px;border:1px solid #dca9a8;font-size:13px;">Visitar la tienda</a>
          </div>
        </td></tr>

        <tr><td align="center" style="padding:18px 28px 26px;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#b9a09c;">
          Modo Coquette · Maquillaje que realza tu belleza<br>
          <a href="https://www.tiktok.com/@modo_coquette" style="color:#a66d70;text-decoration:none;">TikTok @modo_coquette</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  const texto = [
    `¡Gracias por tu compra${nombre ? `, ${nombre}` : ''}! ♡`,
    `Pedido #${numero} · ${fecha}`,
    '',
    ...items.map((i) => `- ${i.cantidad || 1} x ${i.nombre} ${clp(Number(i.precio_unitario || 0) * Number(i.cantidad || 1))}`),
    '',
    `Total: ${clp(total)}`,
    pedido.despacho_detalle ? `Entrega: ${pedido.despacho_detalle}` : '',
    '',
    `Dudas: WhatsApp ${WHATSAPP}`,
  ].join('\n');

  return { asunto: `Tu compra en Modo Coquette ♡ Pedido #${numero}`, html, texto };
}

export async function enviarCorreoPedido(pedido) {
  if (!correoConfigurado()) throw new Error('Falta configurar GMAIL_USER y GMAIL_APP_PASSWORD en Vercel');
  if (!pedido.cliente_email) throw new Error('El pedido no tiene correo del cliente');
  const { asunto, html, texto } = await plantillaPedido(pedido);
  const { default: nodemailer } = await import('nodemailer');
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER.trim(), pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, '') },
  });
  await transporter.sendMail({
    from: { name: 'Modo Coquette', address: process.env.GMAIL_USER },
    to: pedido.cliente_email,
    bcc: process.env.GMAIL_USER, // copia para la tienda
    subject: asunto,
    html,
    text: texto,
  });
}

// Marca el pedido como "correo enviado" solo si nadie lo marcó antes (evita correos duplicados)
export async function reclamarEnvio(pedidoId, key = supabaseKey()) {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/pedidos?id=eq.${encodeURIComponent(pedidoId)}&correo_enviado_at=is.null`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}`, Prefer: 'return=representation',
    },
    body: JSON.stringify({ correo_enviado_at: new Date().toISOString() }),
  });
  if (!r.ok) return null;
  const rows = await r.json();
  return rows[0] || null;
}

export async function liberarEnvio(pedidoId, key = supabaseKey()) {
  await fetch(`${SUPABASE_URL}/rest/v1/pedidos?id=eq.${encodeURIComponent(pedidoId)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ correo_enviado_at: null }),
  });
}
