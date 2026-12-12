// Validaciones del pedido en el servidor (el navegador valida lo mismo, pero se puede saltar).

const ESTACIONES = [
  'Plaza de Maipú', 'Santiago Bueras', 'Del Sol', 'Monte Tabor',
  'Las Parcelas', 'Laguna Sur', 'Barrancas', 'Pudahuel',
  'San Pablo', 'Lo Prado', 'Blanqueado', 'Gruta de Lourdes',
  'Quinta Normal', 'Cumming', 'Santa Ana', 'Plaza de Armas',
];
const COURIERS = ['Starken', 'Bluexpress'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = { 3: 'Miércoles', 5: 'Viernes' };
const HORA_CORTE = 16; // hasta las 16:00 (Chile) del día anterior a la entrega
const SIN_ENTREGA = ['12-25', '01-01']; // mes-día sin entregas, todos los años (igual que en index.html)
const DIA_MS = 86400000;

export function ahoraEnChile(ahora = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
    }).formatToParts(ahora).map((x) => [x.type, x.value])
  );
  return { dia: Date.UTC(+p.year, +p.month - 1, +p.day), hora: +p.hour };
}

// ¿Todavía se puede elegir esta fecha (aaaa-mm-dd) para entrega en metro?
export function fechaMetroValida(iso, ahora = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ''))) return false;
  const fecha = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(fecha.getTime()) || !DIAS[fecha.getUTCDay()] || SIN_ENTREGA.includes(iso.slice(5))) return false;
  const { dia, hora } = ahoraEnChile(ahora);
  const faltan = Math.round((fecha.getTime() - dia) / DIA_MS);
  return faltan >= (hora < HORA_CORTE ? 1 : 2) && faltan <= 60;
}

const texto = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

function rutValido(raw) {
  const limpio = String(raw || '').replace(/[^0-9kK]/g, '').toUpperCase();
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) return null;
  const cuerpo = limpio.slice(0, -1);
  if (/^(\d)\1+$/.test(cuerpo)) return null;
  let suma = 0;
  let mult = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * mult;
    mult = mult === 7 ? 2 : mult + 1;
  }
  const resto = 11 - (suma % 11);
  const dv = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);
  return dv === limpio.slice(-1) ? `${cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}-${dv}` : null;
}

// Devuelve { error } o { cliente }
export function validarCliente(c) {
  const cliente = {
    nombre: texto(c?.name, 120),
    rut: rutValido(c?.rut),
    telefono: texto(c?.phone, 20),
    email: texto(c?.email, 200).toLowerCase(),
    region: texto(c?.region, 80),
    comuna: texto(c?.comuna, 80),
    calle: texto(c?.street, 200),
  };
  if (cliente.nombre.length < 2) return { error: 'Ingresa tu nombre completo.' };
  if (!cliente.rut) return { error: 'Ingresa un RUT chileno válido.' };
  if (!/^\+569\d{8}$/.test(cliente.telefono)) return { error: 'Ingresa un celular válido de Chile (+569 y 8 dígitos).' };
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(cliente.email)) return { error: 'Ingresa un correo válido.' };
  if (!cliente.region || !cliente.comuna || cliente.calle.length < 4) return { error: 'Completa tu región, comuna y dirección.' };
  return { cliente };
}

// Devuelve { error } o { entrega: { metodo, detalle } }. El texto se arma aquí, no en el navegador.
export function validarEntrega(s, cliente, ahora = new Date()) {
  if (s?.method === 'courier') {
    if (!COURIERS.includes(s.courier)) return { error: 'Elige un courier. Recarga la página e inténtalo de nuevo.' };
    return { entrega: { metodo: 'courier', detalle: `${s.courier} (Por pagar) - ${cliente.calle}, ${cliente.comuna}, ${cliente.region}` } };
  }
  if (s?.method !== 'metro' || !ESTACIONES.includes(s.station) || !/^(1[0-5]:(00|30)|16:00)$/.test(s.slot || '')) {
    return { error: 'Elige estación y horario de entrega. Recarga la página e inténtalo de nuevo.' };
  }
  if (!fechaMetroValida(s.dateIso, ahora)) {
    return { error: 'Ese día de entrega ya no está disponible. Elige otra fecha para tu entrega.', codigo: 'fecha' };
  }
  const f = new Date(`${s.dateIso}T00:00:00Z`);
  const dia = `${DIAS[f.getUTCDay()]} ${f.getUTCDate()} de ${MESES[f.getUTCMonth()]}`;
  return { entrega: { metodo: 'metro', detalle: `Metro L5 ${s.station} · ${dia} a las ${s.slot} hrs` } };
}

// Freno simple por conexión (amplio: en celulares varias personas comparten IP). Solo en memoria, no se guarda
const intentos = new Map();
export function demasiadosIntentos(ip, max = 30, ventanaMs = 10 * 60000) {
  const t = Date.now();
  if (intentos.size > 5000) intentos.clear();
  const previos = (intentos.get(ip) || []).filter((x) => t - x < ventanaMs);
  previos.push(t);
  intentos.set(ip, previos);
  return previos.length > max;
}
