// M6 Pajėgumas - lentos parengimo laikas (5 apšilimo + 30 matavimų)
// $env:TASKS="200"; $env:SERIES="1"; npx playwright test tests/m6
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { ids, login } = require('./helpers');

const N = parseInt(process.env.TASKS || '200', 10);
const SERIES = process.env.SERIES || '1';
const WARMUP = 5;
const RUNS = 30;

test(`M6 lenta su ${N} užduočių, serija ${SERIES}`, async ({ page }) => {
  test.setTimeout(20 * 60 * 1000);
  const url = `/?controller=BoardViewController&action=show&project_id=${ids.projectA}`;
  let jsErrors = 0;
  page.on('pageerror', () => { jsErrors += 1; });

  await login(page, 'vadovas');
  const rows = [];
  let loadErrors = 0;

  for (let i = 0; i < WARMUP + RUNS; i += 1) {
    const errorsBefore = jsErrors;
    const t0 = performance.now();
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded' });
    // Paruošta: matomi 3 stulpelių antraštės ir N užduočių kortelių
    await page.waitForFunction(
      (n) => document.querySelectorAll('.task-board').length >= n
        && document.querySelectorAll('.board-column-header').length >= 3,
      N, { polling: 'raf', timeout: 30_000 },
    );
    const ms = Math.ceil(performance.now() - t0);
    const cards = await page.locator('.task-board').count();
    const error = resp.status() !== 200 || cards !== N || jsErrors > errorsBefore;
    if (i >= WARMUP) {
      rows.push({ run: i - WARMUP + 1, ms, status: resp.status(), cards, error });
      if (error) loadErrors += 1;
    }
  }

  const sorted = rows.map((r) => r.ms).sort((a, b) => a - b);
  const p95 = sorted[Math.ceil(0.95 * sorted.length) - 1]; // KD1: 29-oji iš 30
  const median = (sorted[14] + sorted[15]) / 2;
  const summary = `N=${N} serija=${SERIES} mediana=${median} ms p95=${p95} ms maks=${sorted.at(-1)} ms klaidų=${loadErrors}`;
  console.log(summary);

  fs.mkdirSync('evidence', { recursive: true });
  const csv = ['run,ms,status,cards,error', ...rows.map((r) => `${r.run},${r.ms},${r.status},${r.cards},${r.error}`)].join('\n');
  const file = path.join('evidence', `m6_${N}_s${SERIES}.csv`);
  fs.writeFileSync(file, csv + `\n# ${summary}\n`);
  await test.info().attach('m6.csv', { path: file });

  expect(loadErrors, 'įkėlimo klaidų').toBe(0);
  expect(p95, 'p95 ms').toBeLessThanOrEqual(2000);
});
