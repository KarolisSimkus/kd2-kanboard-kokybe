// M3 Konfidencialumas - prieigos kontrolė (12 neleistinų veiksmų)
// Vykdyti su atkurta 'small' DB kopija: Restore-KbSnapshot small
const { test, expect } = require('@playwright/test');
const { ids, login, admin, asUser, isDenied, getTask, openTasks } = require('./helpers');

const A = ids.projectA;
const T = ids.markerTaskId;
const MARK = ids.markerTitle;
const U = ids.users;

test.describe.configure({ mode: 'serial' });

async function expectPageForbidden(page, url) {
  const res = await page.request.get(url, { maxRedirects: 0 });
  const body = await res.text();
  const forbidden = res.status() === 403 || /Access Forbidden|Prieiga uždrausta/i.test(body);
  console.log(`  GET ${url} -> ${res.status()}, žymeklis atskleistas: ${body.includes(MARK)}`);
  expect(forbidden, `turi būti 403, gauta ${res.status()}`).toBeTruthy();
  expect(body.includes(MARK), 'privatus pavadinimas neturi būti atskleistas').toBeFalsy();
}

test.describe('1 reikšmė: A projekto stebėtojas ir narys', () => {
  test('AT01 stebėtojas: createTask', async () => {
    const before = (await openTasks(A)).length;
    const res = await asUser('stebetojas', 'createTask', { title: 'AT01', project_id: A });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect((await openTasks(A)).length).toBe(before);
  });

  test('AT02 stebėtojas: updateTask', async () => {
    const res = await asUser('stebetojas', 'updateTask', { id: T, title: 'AT02 pakeista' });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect((await getTask(T)).title).toBe(MARK);
  });

  test('AT03 stebėtojas: moveTaskPosition', async () => {
    const before = (await getTask(T)).column_id;
    const res = await asUser('stebetojas', 'moveTaskPosition', {
      project_id: A, task_id: T, column_id: ids.columnsA[1], position: 1, swimlane_id: ids.swimlaneA,
    });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect((await getTask(T)).column_id).toBe(before);
  });

  test('AT04 stebėtojas: removeTask', async () => {
    const res = await asUser('stebetojas', 'removeTask', { task_id: T });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect(await getTask(T)).not.toBeNull();
  });

  test('AT05 narys: projekto nustatymai', async ({ page }) => {
    await login(page, 'narys');
    await expectPageForbidden(page, `/?controller=ProjectEditController&action=show&project_id=${A}`);
  });

  test('AT06 narys: projekto teisių valdymas', async ({ page }) => {
    await login(page, 'narys');
    await expectPageForbidden(page, `/?controller=ProjectPermissionController&action=index&project_id=${A}`);
  });
});

test.describe('2 reikšmė: B projekto narys prieš A projektą', () => {
  test('AT07 narysB: A lenta', async ({ page }) => {
    await login(page, 'narysB');
    await expectPageForbidden(page, `/?controller=BoardViewController&action=show&project_id=${A}`);
  });

  test('AT08 narysB: A užduoties peržiūra', async ({ page }) => {
    await login(page, 'narysB');
    await expectPageForbidden(page, `/?controller=TaskViewController&action=show&task_id=${T}&project_id=${A}`);
  });

  test('AT09 narysB: getTask', async () => {
    const res = await asUser('narysB', 'getTask', { task_id: T });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect(JSON.stringify(res.body || '').includes(MARK)).toBeFalsy();
  });

  test('AT10 narysB: createTask A projekte', async () => {
    const before = (await openTasks(A)).length;
    const res = await asUser('narysB', 'createTask', { title: 'AT10', project_id: A });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect((await openTasks(A)).length).toBe(before);
  });

  test('AT11 narysB: updateTask', async () => {
    const res = await asUser('narysB', 'updateTask', { id: T, title: 'AT11 pakeista' });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect((await getTask(T)).title).toBe(MARK);
  });

  test('AT12 narysB: createComment', async () => {
    const before = (await admin('getAllComments', { task_id: T })).body.result.length;
    const res = await asUser('narysB', 'createComment', { task_id: T, user_id: U.narysB, content: 'AT12' });
    console.log('  atsakymas:', res.status, JSON.stringify(res.body));
    expect(isDenied(res)).toBeTruthy();
    expect((await admin('getAllComments', { task_id: T })).body.result.length).toBe(before);
  });
});

// Kontroliniai atvejai: vadovui tie patys veiksmai turi pavykti.
// Jie neįskaičiuojami į 12; įrodo, kad atmetimas vyksta dėl teisių, o ne dėl blogos užklausos.
test.describe('Kontroliniai (vadovas)', () => {
  test('K-01 vadovas: getTask', async () => {
    const res = await asUser('vadovas', 'getTask', { task_id: T });
    expect(isDenied(res)).toBeFalsy();
  });
  test('K-02 vadovas: createTask', async () => {
    const res = await asUser('vadovas', 'createTask', { title: 'Kontrolinė', project_id: A });
    expect(isDenied(res)).toBeFalsy();
  });
  test('K-03 vadovas: projekto nustatymai', async ({ page }) => {
    await login(page, 'vadovas');
    const res = await page.request.get(`/?controller=ProjectEditController&action=show&project_id=${A}`);
    expect(res.status()).toBe(200);
  });
});
