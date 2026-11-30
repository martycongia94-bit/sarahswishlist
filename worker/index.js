
import catalog from './catalog.json';
import firebaseConfig from '../firebase-applet-config.json';

const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });

const cleanSecret = v =>
  typeof v === 'string' ? v.trim() : '';

const validIds = ids =>
  Array.isArray(ids) &&
  ids.length > 0 &&
  ids.length <= 39 &&
  new Set(ids).size === ids.length &&
  ids.every(id =>
    typeof id === 'string' &&
    Object.hasOwn(catalog, id)
  );

// FIREBASE ADMIN AUTHENTICATION

async function verifyAdmin(req, env, ownerOnly = false) {
  try {
    const token = req.headers
      .get('Authorization')
      ?.match(/^Bearer (.+)$/i)?.[1];

    if (!token || token.length > 10000) return false;

    const project = env.FIREBASE_PROJECT_ID;
    const database = env.FIREBASE_DATABASE_ID;

    if (!project || !database || !env.FIREBASE_OWNER_UID) {
      return false;
    }

    const parts = token.split('.');

    if (parts.length !== 3) return false;

    const decode = s => Uint8Array.from(
      atob(s.replace(/-/g, '+').replace(/_/g, '/')),
      c => c.charCodeAt(0)
    );

    const header = JSON.parse(
      new TextDecoder().decode(decode(parts[0]))
    );

    const claims = JSON.parse(
      new TextDecoder().decode(decode(parts[1]))
    );

    if (header.alg !== 'RS256' || !header.kid) {
      return false;
    }

    const now = Math.floor(Date.now() / 1000);

    if (
      claims.aud !== project ||
      claims.iss !== `https://securetoken.google.com/${project}` ||
      !Number.isFinite(claims.exp) ||
      claims.exp <= now ||
      !Number.isFinite(claims.iat) ||
      claims.iat > now ||
      !Number.isFinite(claims.auth_time) ||
      claims.auth_time > now ||
      claims.email_verified !== true ||
      typeof claims.email !== 'string' ||
      typeof claims.sub !== 'string' ||
      !claims.sub ||
      claims.sub.length > 128
    ) return false;

    const response = await fetch(
      'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
    );

    if (!response.ok) return false;

    const { keys } = await response.json();
    const jwk = keys.find(k => k.kid === header.kid);

    if (!jwk) return false;

    const key = await crypto.subtle.importKey(
      'jwk',
      jwk,
      {
        name: 'RSASSA-PKCS1-v1_5',
        hash: 'SHA-256'
      },
      false,
      ['verify']
    );

    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      key,
      decode(parts[2]),
      new TextEncoder().encode(
        parts[0] + '.' + parts[1]
      )
    );

    if (!valid) return false;

    if (claims.sub === env.FIREBASE_OWNER_UID) {
      return true;
    }

    if (ownerOnly) return false;

    const admin = await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/${encodeURIComponent(database)}/documents/admins/${encodeURIComponent(claims.sub)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!admin.ok) return false;

    const data = await admin.json();

    return (
      data.fields?.uid?.stringValue === claims.sub &&
      data.fields?.email?.stringValue?.toLowerCase() ===
        claims.email.toLowerCase()
    );

  } catch {
    return false;
  }
}

async function checkFirebaseAvailability(ids, env) {
  const project = env.FIREBASE_PROJECT_ID;
  const database = env.FIREBASE_DATABASE_ID;
  if (!project || !database) throw new Error('Firebase not configured');

  const results = await Promise.all(ids.map(async id => {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/${encodeURIComponent(database)}/documents/wishlist_products/${encodeURIComponent(id)}`;
    const response = await fetch(url);
    if (response.status === 404) return false;
    if (!response.ok) throw new Error('Firebase unavailable');
    const { fields = {} } = await response.json();
    if (fields.id?.stringValue !== id || fields.received?.booleanValue !== false) return false;
    const status = fields.status?.stringValue;
    if (status === 'available') return true;
    if (status === 'reserved') {
      const expiry = Date.parse(fields.reservedUntil?.timestampValue || '');
      return Number.isFinite(expiry) && expiry <= Date.now();
    }
    return false;
  }));
  return results.every(Boolean);
}

// Dedicated Firebase identity: no admin privileges.
async function authenticateFirebaseWorker(env) {
  const email = cleanSecret(env.FIREBASE_WORKER_EMAIL);
  const password = env.FIREBASE_WORKER_PASSWORD;
  const uid = cleanSecret(env.FIREBASE_WORKER_UID);
  if (!email || !password || !uid || !env.FIREBASE_PROJECT_ID ||
      firebaseConfig.projectId !== env.FIREBASE_PROJECT_ID) {
    throw new Error('Firebase worker configuration missing');
  }
  const response = await fetch(
    'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' +
      encodeURIComponent(firebaseConfig.apiKey),
    { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }) }
  );
  if (!response.ok) throw new Error('Firebase worker authentication failed');
  const data = await response.json();
  if (data.localId !== uid || typeof data.idToken !== 'string') {
    throw new Error('Unexpected Firebase worker identity');
  }
  return data.idToken;
}

// MAIN WORKER

export default {
  async fetch(req, env) {
    const u = new URL(req.url);

    if (!u.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(req);
    }

    try {
      const orders = env.ORDERS.get(
        env.ORDERS.idFromName('sandbox')
      );

      // Admin-only, read-only identity diagnostic. Never returns credentials.
      if (u.pathname === '/api/admin/firebase-worker-check' && req.method === 'GET') {
        if (!await verifyAdmin(req, env)) return json({ error: 'Unauthorized' }, 403);
        try {
          await authenticateFirebaseWorker(env);
          return json({ test: true, authenticated: true });
        } catch {
          return json({ test: true, authenticated: false }, 503);
        }
      }

      if (u.pathname === '/api/admin/migration-readiness' && req.method === 'GET') {
        if (!await verifyAdmin(req, env)) return json({ error: 'Unauthorized' }, 403);
        return orders.fetch('https://internal/admin/migration-readiness');
      }

      if (u.pathname === '/api/admin/migration-preflight' && req.method === 'GET') {
        if (!await verifyAdmin(req, env)) return json({error:'Unauthorized'},403);
        return orders.fetch('https://internal/admin/migration-preflight');
      }

      if (u.pathname === '/api/admin/migrate-locks' && req.method === 'POST') {
        if (req.headers.get('Origin') !== u.origin || !await verifyAdmin(req, env, true)) return json({error:'Unauthorized'},403);
        return orders.fetch('https://internal/admin/migrate-locks', {method:'POST'});
      }

      if (u.pathname === '/api/admin/throne-events' && req.method === 'GET') {
        if (!await verifyAdmin(req, env, true)) return json({error:'Unauthorized'},403);
        const diagnostic = env.ORDERS.get(env.ORDERS.idFromName('throne-diagnostic'));
        return diagnostic.fetch('https://internal/throne-diagnostic');
      }

      if (u.pathname === '/api/webhooks/throne') {
        if (req.method !== 'POST') return json({error:'Method not allowed'},405);
        const t = req.headers.get('X-Signature-Timestamp') || '';
        const sig = req.headers.get('X-Signature-Ed25519') || '';
        if (!/^\d{1,12}$/.test(t) || Math.abs(Date.now()/1000-Number(t)) > 300 || !/^[a-fA-F0-9]{128}$/.test(sig)) return json({error:'Invalid signature headers'},400);
        const raw = new Uint8Array(await req.arrayBuffer());
        if (raw.length > 65536) return json({error:'Payload too large'},413);
        const prefix = new TextEncoder().encode(t+'.');
        const message = new Uint8Array(prefix.length+raw.length);
        message.set(prefix); message.set(raw,prefix.length);
        const key = await crypto.subtle.importKey('spki',Uint8Array.from(atob('MCowBQYDK2VwAyEAPXbUfxh7XL4SYUVcfhmYMIbxvtR9E9LDd8gPJ1PwSD8='),c=>c.charCodeAt(0)),{name:'Ed25519'},false,['verify']);
        if (!await crypto.subtle.verify('Ed25519',key,Uint8Array.from(sig.match(/../g),x=>parseInt(x,16)),message)) return json({error:'Invalid signature'},401);
        let event;
        try { event=JSON.parse(new TextDecoder().decode(raw)); } catch { return json({error:'Invalid JSON'},400); }
        if (event.contract_version !== '1' || typeof event.event_id !== 'string' || !/^[a-f0-9-]{36}$/i.test(event.event_id) || !['gift_purchased','contribution_purchased','gift_crowdfunded'].includes(event.event_type)) return json({error:'Invalid event'},400);
        const diagnostic = env.ORDERS.get(env.ORDERS.idFromName('throne-diagnostic'));
        const data = event.data && typeof event.data === 'object' ? event.data : {};
        const safeText = (value, max = 180) => typeof value === 'string' ? value.trim().slice(0, max) : '';
        const itemName = safeText(data.item_name);
        const gifterUsername = safeText(data.gifter_username, 80);
        const creatorUsername = safeText(data.creator_username, 80);
        const currency = /^[A-Z]{3}$/.test(data.currency || '') ? data.currency : '';
        const price = Number.isSafeInteger(data.price) && data.price >= 0 ? data.price : null;
        return diagnostic.fetch('https://internal/throne-diagnostic',{method:'POST',body:JSON.stringify({id:event.event_id,type:event.event_type,itemName,gifterUsername,creatorUsername,currency,price})});
      }

      return json({ error: 'Not found' }, 404);

    } catch {
      return json({ error: 'Request failed' }, 500);
    }
  }
};

// DURABLE OBJECT — stores authenticated Throne webhook diagnostics only.
export class TestOrders {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(req) {
    const path = new URL(req.url).pathname;
    const storage = this.ctx.storage;

    if (path === '/throne-diagnostic' && req.method === 'GET') {
      const rows = await storage.list({ prefix: 'throne:', limit: 1000 });
      const events = [...rows].map(([key, value]) => ({
        id: key.slice(7),
        type: value.type,
        itemName: value.itemName || '',
        gifterUsername: value.gifterUsername || '',
        creatorUsername: value.creatorUsername || '',
        currency: value.currency || '',
        price: Number.isSafeInteger(value.price) ? value.price : null,
        receivedAt: value.receivedAt
      }));
      events.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
      return json({ diagnostic: true, events: events.slice(0, 50), scanLimited: rows.size === 1000 });
    }

    if (path === '/throne-diagnostic' && req.method === 'POST') {
      const event = await req.json();
      const duplicate = await storage.transaction(async tx => {
        const key = 'throne:' + event.id;
        if (await tx.get(key)) return true;
        await tx.put(key, {
          type: event.type,
          itemName: event.itemName,
          gifterUsername: event.gifterUsername,
          creatorUsername: event.creatorUsername,
          currency: event.currency,
          price: event.price,
          receivedAt: new Date().toISOString()
        });
        return false;
      });
      return json({ received: true, diagnostic: true, duplicate });
    }

    return json({ error: 'Not found' }, 404);
  }
}
