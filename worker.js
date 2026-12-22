const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

// Upstash REST: send the Redis command as a JSON array.
async function redis(env, ...command) {
  const res = await fetch(env.UPSTASH_REDIS_REST_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  const data = await res.json();
  if (!res.ok || data.error) throw new Error(data.error || `Upstash ${res.status}`);
  return data.result;
}

async function getArray(env, key) {
  const value = await redis(env, 'GET', key);
  return value ? JSON.parse(value) : [];
}

const clip = (v, max) => String(v ?? '').trim().slice(0, max);
const isImage = (v) => typeof v === 'string' && v.startsWith('https://res.cloudinary.com/');
const validators = {
  services: (s) => s && typeof s.name === 'string' && s.name.trim() && (!s.image || isImage(s.image)),
  gallery: isImage,
};

async function book(request, env) {
  const body = await request.json().catch(() => null);
  const booking = {
    service: clip(body?.service, 100),
    date: clip(body?.date, 10),
    time: clip(body?.time, 20),
    name: clip(body?.name, 80),
    notes: clip(body?.notes, 500),
    createdAt: new Date().toISOString(),
  };
  if (!booking.service || !booking.date || !booking.name) return json({ ok: false, error: 'Service, date and name are required' }, 400);

  await redis(env, 'LPUSH', 'kedy:bookings', JSON.stringify(booking));

  // The booking is already saved, so a Telegram problem is logged and not shown as a failure.
  try {
    const text = `New booking\nService: ${booking.service}\nDate: ${booking.date}\nTime: ${booking.time}\nName: ${booking.name}\nNotes: ${booking.notes || '-'}`;
    const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text }),
    });
    if (!res.ok) console.error('Telegram error', res.status, await res.text());
  } catch (err) {
    console.error('Telegram error', err.message);
  }
  return json({ ok: true });
}

async function loadSeedServices(request, env) {
  try {
    const assetRes = await env.ASSETS.fetch(new Request(new URL('/menu-seed.json', request.url)));
    if (!assetRes.ok) return [];
    const seed = await assetRes.json();
    return Array.isArray(seed) ? seed : (Array.isArray(seed.services) ? seed.services : []);
  } catch (e) {
    console.error('Seed read failed', e.message);
    return [];
  }
}

async function api(request, env, path) {
  const method = request.method;
  const isPassword = (p) => Boolean(env.ADMIN_PASSWORD) && p === env.ADMIN_PASSWORD;

  if (path === '/api/data' && method === 'GET') {
    let [services, gallery] = await Promise.all([getArray(env, 'kedy:services'), getArray(env, 'kedy:gallery')]);
    if (!services.length) {
      services = await loadSeedServices(request, env);
    }
    return json({ services, gallery });
  }
  if (path === '/api/book' && method === 'POST') return book(request, env);
  if (path === '/api/admin/login' && method === 'POST') {
    const body = await request.json().catch(() => null);
    if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'ADMIN_PASSWORD is not set on the Worker' }, 500);
    return isPassword(body?.password) ? json({ ok: true }) : json({ ok: false, error: 'Wrong password' });
  }

  if (path.startsWith('/api/admin/')) {
    if (!isPassword(request.headers.get('x-admin-password'))) return json({ ok: false, error: 'Unauthorized' }, 401);
    const name = path.slice('/api/admin/'.length);

    if (name === 'bookings' && method === 'GET') {
      const list = await redis(env, 'LRANGE', 'kedy:bookings', 0, 199);
      return json(list.map((item) => JSON.parse(item)));
    }
    if (name === 'services' || name === 'gallery') {
      if (method === 'GET') {
        if (name === 'services') {
          const saved = await getArray(env, 'kedy:services');
          if (saved.length) return json(saved);
          return json(await loadSeedServices(request, env));
        }
        return json(await getArray(env, `kedy:${name}`));
      }
      if (method === 'POST') {
        const items = await request.json().catch(() => null);
        if (!Array.isArray(items)) return json({ ok: false, error: 'Expected a JSON array' }, 400);
        if (!items.every(validators[name])) {
          const error = name === 'services'
            ? 'Each service needs a name, and its image must be empty or a https://res.cloudinary.com/ URL'
            : 'Gallery images must be https://res.cloudinary.com/ URLs';
          return json({ ok: false, error }, 400);
        }
        await redis(env, 'SET', `kedy:${name}`, JSON.stringify(items));
        return json({ ok: true });
      }
    }
  }
  return json({ ok: false, error: 'Not found' }, 404);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      return await api(request, env, pathname);
    } catch (err) {
      console.error(err.message);
      return json({ ok: false, error: 'Server error' }, 500);
    }
  },
};
