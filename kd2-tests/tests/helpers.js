const { request } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE = process.env.BASE || 'http://localhost:8080';
const ids = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ids.json'), 'utf8'));
const PW = ids.password;

async function login(page, username, password = PW) {
  await page.goto('/?controller=AuthController&action=login');
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  // Kanboard v1.2.54 „Remember Me“ pažymi pagal nutylėjimą; KD1 metodika – išjungtas
  const remember = page.locator('input[name="remember_me"]');
  if (await remember.count()) await remember.uncheck();
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL((u) => !AUTH_URL.test(u.toString()));
}

// Prisijungimo puslapis: /?controller=AuthController... arba „gražus“ URL /login, /login/check
const AUTH_URL = /AuthController|\/login(\/|\?|$)/;

async function logout(page) {
  // Atsijungimo nuoroda yra naudotojo meniu (turi CSRF žetoną), todėl imame jos href
  const href = await page.locator('a[href*="logout"]').first().getAttribute('href');
  await page.goto(href);
  await page.waitForURL(AUTH_URL);
}

// Kanboard formos (užduoties kūrimas/redagavimas, projekto kūrimas) atvaizduojamos JS modaliniame lange.
// Atidarius URL tiesiogiai gaunamas fragmentas be JS: nėra aprašymo lauko ir mygtuko „Save“.
async function openForm(page, url) {
  if (!/BoardViewController|dashboard/.test(page.url())) await page.goto('/dashboard');
  await page.evaluate((u) => KB.modal.open(u, 'large', false), url);
  await page.waitForSelector('#modal-content form button[type="submit"]');
  return page.locator('#modal-content form');
}

// Pateikti modalinę formą ir palaukti, kol serveris apdoros užklausą
async function submitForm(page) {
  const form = page.locator('#modal-content form');
  const valid = await form.evaluate((f) => f.checkValidity());
  await form.locator('button[type="submit"]').first().click();
  if (valid) await page.waitForLoadState('networkidle');
  await page.waitForTimeout(300);
}

async function rpc(user, password, method, params = {}) {
  const ctx = await request.newContext();
  const res = await ctx.post(`${BASE}/jsonrpc.php`, {
    headers: { Authorization: 'Basic ' + Buffer.from(`${user}:${password}`).toString('base64') },
    data: { jsonrpc: '2.0', id: 1, method, params },
  });
  const status = res.status();
  let body = null;
  try { body = await res.json(); } catch { /* ne JSON */ }
  await ctx.dispose();
  return { status, body };
}

const admin = (method, params) => {
  if (!process.env.TOKEN) throw new Error('Nustatykite $env:TOKEN');
  return rpc('jsonrpc', process.env.TOKEN, method, params);
};
const asUser = (user, method, params) => rpc(user, PW, method, params);

// API veiksmas atmestas: 401/403, JSON-RPC klaida arba result false/null
function isDenied(res) {
  if (res.status === 401 || res.status === 403) return true;
  if (!res.body) return false;
  return Boolean(res.body.error) || res.body.result === false || res.body.result === null;
}

async function getTask(id) { return (await admin('getTask', { task_id: id })).body.result; }
async function openTasks(projectId) {
  return (await admin('getAllTasks', { project_id: projectId, status_id: 1 })).body.result;
}

module.exports = { AUTH_URL, openForm, submitForm, BASE, ids, PW, login, logout, rpc, admin, asUser, isDenied, getTask, openTasks };
