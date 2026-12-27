import { DurableObject } from 'cloudflare:workers';

const SESSION_MS = 4 * 60 * 60 * 1000;
const TRIES = 5;
const LOCK_MS = 15 * 60 * 1000;
const SHORTEST_PASSWORD = 12;
const MAX_BODY = 3_000_000;
const MAX_PICTURE = 2_000_000; // base64 characters

const CONTENT = 'src/data/owner.json';
const PICTURES = 'src/assets/images/owner/';

const encoder = new TextEncoder();

class Refusal extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
  }
}

// Counts the wrong logins from one address. A try is counted before the password is checked, so that
// many tries sent at once do not get past the limit.
export class Attempts extends DurableObject {
  async begin() {
    const now = Date.now();
    let { count = 0, until = 0 } = (await this.ctx.storage.get('state')) ?? {};
    if (until <= now) count = 0;
    if (count >= TRIES) return false;
    await this.ctx.storage.put('state', { count: count + 1, until: now + LOCK_MS });
    await this.ctx.storage.setAlarm(now + LOCK_MS + 1000);
    return true;
  }

  async clear() {
    await this.ctx.storage.deleteAll();
  }

  async alarm() {
    await this.ctx.storage.deleteAll();
  }
}

// One home or phone connection often has a whole /64 of IPv6 addresses.
function addressOf(request) {
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip.split('::');
  const start = head.split(':').filter(Boolean);
  const end = tail === undefined ? [] : tail.split(':').filter(Boolean);
  const groups = [...start, ...Array(Math.max(0, 8 - start.length - end.length)).fill('0'), ...end];
  return groups.slice(0, 4).map((group) => group.replace(/^0+(?=.)/, '').toLowerCase()).join(':');
}

const toBase64Url = (bytes) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function sign(secret, text) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', key, encoder.encode(text));
}

// Compares fixed-length digests, so that the time taken says nothing about the text.
async function same(a, b) {
  const secret = crypto.randomUUID();
  const [x, y] = await Promise.all([sign(secret, a), sign(secret, b)]);
  return crypto.subtle.timingSafeEqual(x, y);
}

// Changing the username, the password or the GitHub key ends every session.
const sessionSecret = (env) => JSON.stringify(['session', env.OWNER_USERNAME, env.OWNER_PASSWORD, env.GITHUB_TOKEN]);

function checkSetup(env) {
  if (!env.OWNER_USERNAME || !env.GITHUB_TOKEN || (env.OWNER_PASSWORD ?? '').length < SHORTEST_PASSWORD) {
    throw new Refusal(503, 'not-set-up');
  }
}

async function login(request, env) {
  const { username, password } = await readJson(request);
  if (typeof username !== 'string' || typeof password !== 'string' || username.length > 200 || password.length > 500) {
    throw new Refusal(400, 'bad-request');
  }
  const attempts = env.ATTEMPTS.get(env.ATTEMPTS.idFromName(addressOf(request)));
  if (!(await attempts.begin())) throw new Refusal(429, 'locked');
  const [nameFits, passwordFits] = await Promise.all([
    same(username.trim().toLowerCase(), env.OWNER_USERNAME.trim().toLowerCase()),
    same(password, env.OWNER_PASSWORD),
  ]);
  if (!nameFits || !passwordFits) throw new Refusal(401, 'wrong-login');
  await attempts.clear();
  const expires = Date.now() + SESSION_MS;
  return { token: `${expires}.${toBase64Url(await sign(sessionSecret(env), String(expires)))}`, expires };
}

async function checkSession(request, env) {
  const [, expires, signature] = /^Bearer (\d{13})\.([\w-]{43})$/.exec(request.headers.get('Authorization') ?? '') ?? [];
  if (!expires || Number(expires) <= Date.now()) throw new Refusal(401, 'session-over');
  if (!(await same(signature, toBase64Url(await sign(sessionSecret(env), expires))))) throw new Refusal(401, 'session-over');
}

async function readJson(request) {
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) throw new Refusal(413, 'too-large');
  const text = await request.text();
  if (text.length > MAX_BODY) throw new Refusal(413, 'too-large');
  try {
    const value = JSON.parse(text);
    if (value && typeof value === 'object') return value;
  } catch {
    // Refused below.
  }
  throw new Refusal(400, 'bad-request');
}

// The kind of a picture by its first bytes, whatever the browser called it.
function pictureKind(data) {
  if (typeof data !== 'string' || data.length < 64 || data.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return null;
  if (data.length > MAX_PICTURE) throw new Refusal(413, 'too-large');
  const start = atob(data.slice(0, 16));
  if (start.startsWith('RIFF') && start.slice(8, 12) === 'WEBP') return 'webp';
  if (start.startsWith('\xff\xd8\xff')) return 'jpg';
  return null;
}

// "picture:<name>" is a picture of the site; "product:<service>/<item>" is the sample picture of a product.
function readSlot(slot) {
  const picture = /^picture:([a-z0-9][a-z0-9-]{0,59})$/.exec(slot);
  if (picture) return ['pictures', picture[1]];
  const product = /^product:([a-z]{2,20}\/[A-Za-z0-9][A-Za-z0-9 &()'’.,/+-]{0,79})$/.exec(slot);
  if (product) return ['products', product[1]];
  throw new Refusal(400, 'bad-request');
}

function readContact(contact) {
  const digits = String(contact.phone ?? '').replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(digits)) throw new Refusal(400, 'bad-phone');
  const email = String(contact.email ?? '').trim();
  if (email.length > 100 || !/^[\w.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(email)) throw new Refusal(400, 'bad-email');
  return { phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`, email };
}

const ITEM = /^[A-Za-z0-9][A-Za-z0-9 &()'’.,/+-]{0,59}$/;

// "<service>/<English title>" names a product list. Items are [English, Telugu] pairs, and an item is
// known by its English name.
function readListChange({ list, add, remove }) {
  if (typeof list !== 'string' || !/^[a-z]{2,20}\/[A-Za-z0-9][A-Za-z0-9 &()'’.,/+-]{0,79}$/.test(list)) throw new Refusal(400, 'bad-request');
  if (add === undefined) {
    if (typeof remove !== 'string' || !ITEM.test(remove)) throw new Refusal(400, 'bad-request');
    return { list, remove };
  }
  if (!Array.isArray(add) || add.length !== 2 || add.some((name) => typeof name !== 'string')) throw new Refusal(400, 'bad-request');
  const [english, telugu] = add.map((name) => name.trim());
  if (!ITEM.test(english) || !telugu || telugu.length > 80 || /\p{Cc}/u.test(telugu)) throw new Refusal(400, 'bad-item');
  return { list, add: [english, telugu] };
}

// Changes `content` and returns the photo file that is no longer needed, if any.
function changeList(content, { list, add, remove }) {
  content.lists ??= {};
  const service = list.slice(0, list.indexOf('/') + 1);
  const { added = [], removed = [] } = content.lists[list] ?? {};
  const next = { added, removed };
  let photo = null;
  if (add) {
    const same = (name) => name.toLowerCase() === add[0].toLowerCase();
    if (removed.some(same)) next.removed = removed.filter((name) => !same(name));
    else {
      const others = Object.entries(content.lists).filter(([key]) => key.startsWith(service));
      if (others.some(([, other]) => other.added.some(([name]) => same(name)))) throw new Refusal(409, 'exists');
      if (added.length >= 100) throw new Refusal(400, 'bad-request');
      next.added = [...added, add];
    }
  } else if (added.some(([name]) => name === remove)) {
    next.added = added.filter(([name]) => name !== remove);
    const key = service + remove;
    if (Object.hasOwn(content.products, key)) {
      photo = content.products[key];
      delete content.products[key];
    }
  } else if (!removed.includes(remove)) next.removed = [...removed, remove];
  if (next.added.length || next.removed.length) content.lists[list] = next;
  else delete content.lists[list];
  return photo;
}

async function github(env, path, body, method = body ? 'POST' : 'GET') {
  const response = await fetch(`${env.GITHUB_API ?? 'https://api.github.com'}/repos/${env.REPOSITORY}/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'owner-service',
    },
    body: body && JSON.stringify(body),
  });
  if (response.ok) return response.json();
  if (response.status === 401 || response.status === 403) throw new Refusal(502, 'github-key');
  const error = new Refusal(502, 'github');
  error.conflict = response.status === 409 || response.status === 422;
  throw error;
}

const decodeText = (base64) =>
  new TextDecoder().decode(Uint8Array.from(atob(base64.replace(/\s/g, '')), (letter) => letter.charCodeAt(0)));

// Applies one change to the newest version of the site and saves it as one commit.
async function commit(env, change, blob) {
  const { object: { sha: parent } } = await github(env, `git/ref/heads/${env.BRANCH}`);
  const [{ tree }, file] = await Promise.all([
    github(env, `git/commits/${parent}`),
    github(env, `contents/${CONTENT}?ref=${parent}`),
  ]);
  const content = JSON.parse(decodeText(file.content));
  const files = [];
  const dropPhoto = (name) => {
    if (name && /^[\w-]+\.(webp|jpg)$/.test(name)) files.push({ path: PICTURES + name, mode: '100644', type: 'blob', sha: null });
  };

  if (change.slot) {
    const [group, name] = change.slot;
    const old = Object.hasOwn(content[group], name) ? content[group][name] : null;
    if (blob) {
      content[group][name] = blob.file;
      files.push({ path: PICTURES + blob.file, mode: '100644', type: 'blob', sha: blob.sha });
    } else delete content[group][name];
    dropPhoto(old);
  }
  if (change.list) dropPhoto(changeList(content, change.list));
  if (change.contact) content.contact = change.contact;
  content.revision += 1;
  files.push({ path: CONTENT, mode: '100644', type: 'blob', content: `${JSON.stringify(content, null, 2)}\n` });

  const newTree = await github(env, 'git/trees', { base_tree: tree.sha, tree: files });
  const made = await github(env, 'git/commits', { message: change.message, tree: newTree.sha, parents: [parent] });
  // Without `force`, GitHub refuses when somebody else saved in between.
  await github(env, `git/refs/heads/${env.BRANCH}`, { sha: made.sha }, 'PATCH');
  return {
    revision: content.revision,
    contact: content.contact,
    lists: content.lists ?? {},
    // Where the owner can already see the new photo, before the site has been published again.
    photo: blob && `https://raw.githubusercontent.com/${env.REPOSITORY}/${made.sha}/${PICTURES}${blob.file}`,
  };
}

async function save(request, env) {
  const body = await readJson(request);
  const change = {};
  let blob = null;

  if (body.slot !== undefined) {
    change.slot = readSlot(String(body.slot));
    if (body.original === true) change.message = `Owner: put back the original picture of ${change.slot[1]}`;
    else {
      const kind = pictureKind(body.picture);
      if (!kind) throw new Refusal(400, 'bad-picture');
      const { sha } = await github(env, 'git/blobs', { content: body.picture, encoding: 'base64' });
      const slug = change.slot[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
      blob = { sha, file: `${slug}-${crypto.randomUUID().slice(0, 8)}.${kind}` };
      change.message = `Owner: new picture for ${change.slot[1]}`;
    }
  } else if (body.list !== undefined) {
    change.list = readListChange(body);
    change.message = change.list.add ? `Owner: add ${change.list.add[0]}` : `Owner: delete ${change.list.remove}`;
  } else if (body.contact && typeof body.contact === 'object') {
    change.contact = readContact(body.contact);
    change.message = 'Owner: new contact details';
  } else throw new Refusal(400, 'bad-request');

  for (let tries = 1; ; tries += 1) {
    try {
      return await commit(env, change, blob);
    } catch (error) {
      if (!error.conflict || tries === 3) throw error;
    }
  }
}

export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': env.SITE_ORIGIN,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    };
    const answer = (status, body) => new Response(body && JSON.stringify(body), { status, headers });

    try {
      if (request.headers.get('Origin') !== env.SITE_ORIGIN) throw new Refusal(403, 'wrong-site');
      if (request.method === 'OPTIONS') {
        headers['Access-Control-Allow-Methods'] = 'POST';
        headers['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
        headers['Access-Control-Max-Age'] = '3600';
        return answer(204);
      }
      if (request.method !== 'POST') throw new Refusal(405, 'bad-request');
      checkSetup(env);
      const { pathname } = new URL(request.url);
      if (pathname === '/login') return answer(200, await login(request, env));
      if (pathname !== '/save') throw new Refusal(404, 'bad-request');
      await checkSession(request, env);
      return answer(200, await save(request, env));
    } catch (error) {
      if (error instanceof Refusal) return answer(error.status, { error: error.message });
      console.error(error);
      return answer(500, { error: 'failed' });
    }
  },
};
