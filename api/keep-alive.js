export default async function handler(req, res) {
  const supabaseUrl = 'https://ayleykzuklyzoddjxthy.supabase.co';
  const supabaseKey =
    process.env.MODO_COQUETTE_SUPABASE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ ok: false });
  }

  await fetch(`${supabaseUrl}/rest/v1/pedidos?select=id&limit=1`, {
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
    },
  });

  return res.status(200).json({ ok: true, ping: new Date().toISOString() });
}
