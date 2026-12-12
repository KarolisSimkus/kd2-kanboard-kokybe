// M2 Funkcinis teisingumas - 20 užduočių x 6 laukai per UI, palyginimas su getTask
// $env:DATASET="iprasti"  arba  $env:DATASET="ribiniai";  npx playwright test tests/m2
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { ids, login, getTask, openTasks, openForm, submitForm } = require('./helpers');

const DATASET = process.env.DATASET || 'iprasti';
const A = ids.projectA;
const U = ids.users;
const COLORS = ['yellow', 'blue', 'green', 'purple', 'red', 'orange', 'grey', 'brown',
  'deep_orange', 'dark_grey', 'pink', 'teal', 'cyan', 'lime', 'light_green', 'amber'];
const OWNERS = [U.narys, U.vadovas, 0];

function etalon(i) {
  const n = String(i + 1).padStart(2, '0');
  const common = {
    project_id: String(A),
    column_id: String(ids.columnsA[i % 3]),
    owner_id: String(OWNERS[i % OWNERS.length]),
    color_id: COLORS[i % COLORS.length],
  };
  if (DATASET === 'iprasti') {
    return { ...common, title: `M2-${n} Paruošti skaidres`, description: `Aprašymas ${n}: peržiūrėti juodraštį.` };
  }
  const ribiniai = [
    `M2-${n} Ąžuolas čiulba ėglė įšąlą šūvį ųžgauna žąsis`,
    `M2-${n} ` + 'X'.repeat(150),
    `M2-${n} <b>paryškinta</b> & "kabutės" 'apostrofas'`,
    `M2-${n} Emoji 🚀✅ ir tabuliacija\tviduje`,
  ];
  const aprasymai = [
    `# Antraštė\n\n- punktas 1\n- punktas 2\n\n**${n}**`,
    `Eilutė 1\nEilutė 2\n\nEilutė 4 su <script>alert(1)</script>`,
    `Ilgas aprašymas ${n} `.repeat(100).trim(),
    `Specialieji: & < > " ' \\ / % ${n}`,
  ];
  return { ...common, title: ribiniai[i % 4], description: aprasymai[i % 4] };
}

test(`M2 ${DATASET}: 20 x 6 laukų`, async ({ page }) => {
  test.setTimeout(10 * 60 * 1000);
  await login(page, 'vadovas');
  const fields = ['title', 'description', 'project_id', 'column_id', 'owner_id', 'color_id'];
  const rows = [];

  for (let i = 0; i < 20; i += 1) {
    const e = etalon(i);
    const beforeIds = new Set((await openTasks(A)).map((t) => t.id));
    await openForm(page, `/?controller=TaskCreationController&action=show&project_id=${A}`);
    await page.fill('input[name="title"]', e.title);
    await page.fill('textarea[name="description"]', e.description);
    await page.selectOption('select[name="owner_id"]', e.owner_id);
    await page.selectOption('select[name="color_id"]', e.color_id);
    await page.selectOption('select[name="column_id"]', e.column_id);
    await submitForm(page);
    await page.reload();

    const created = (await openTasks(A)).find((t) => !beforeIds.has(t.id));
    const actual = created ? await getTask(Number(created.id)) : {};
    for (const f of fields) {
      const got = actual[f] === undefined ? '<nėra>' : String(actual[f]);
      rows.push({ task: i + 1, field: f, expected: e[f], actual: got, match: got === e[f] });
    }
  }

  const matched = rows.filter((r) => r.match).length;
  const summary = `DATASET=${DATASET} sutampa ${matched}/120 (${((matched / 120) * 100).toFixed(2)} %)`;
  console.log(summary);
  rows.filter((r) => !r.match).forEach((r) => console.log(`  NEATITIKTIS užd.${r.task} ${r.field}: laukta ${JSON.stringify(r.expected)} gauta ${JSON.stringify(r.actual)}`));

  fs.mkdirSync('evidence', { recursive: true });
  const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const csv = ['task,field,expected,actual,match', ...rows.map((r) => [r.task, r.field, esc(r.expected), esc(r.actual), r.match].join(','))].join('\n');
  const file = path.join('evidence', `m2_${DATASET}.csv`);
  fs.writeFileSync(file, '﻿' + csv + `\n# ${summary}\n`);
  await test.info().attach('m2.csv', { path: file });

  expect(matched).toBe(120);
});
