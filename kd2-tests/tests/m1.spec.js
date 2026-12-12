// M1 Funkcinis išsamumas - 20 scenarijų FT01-FT20 (KD1 6 lentelė)
// Vykdyti su atkurta 'small' DB kopija. Rezultatas tikrinamas per admin API, ne tik pagal pranešimą.
// SVARBU: prieš oficialų matavimą atlikti bandomąjį paleidimą ir patikrinti selektorius (žr. instrukcijas).
const { test, expect } = require('@playwright/test');
const { ids, login, admin, getTask, openTasks, AUTH_URL, openForm, submitForm } = require('./helpers');

const A = ids.projectA;
const [COL1, COL2, COL3] = ids.columnsA;
const U = ids.users;
const uniq = (p) => `${p} ${Date.now()}`;
const submit = (page) => page.locator('form button[type="submit"]').first().click();
const findTask = async (title) => (await openTasks(A)).find((t) => t.title === title);
const newTask = async (title, extra = {}) =>
  (await admin('createTask', { title, project_id: A, column_id: COL1, ...extra })).body.result;
const editUrl = (id) => `/?controller=TaskModificationController&action=edit&task_id=${id}&project_id=${A}`;
const createUrl = `/?controller=TaskCreationController&action=show&project_id=${A}`;
const boardUrl = `/?controller=BoardViewController&action=show&project_id=${A}`;

async function dragTask(page, taskId, columnId) {
  const card = page.locator(`.task-board[data-task-id="${taskId}"]`);
  const target = page.locator(`.board-task-list[data-column-id="${columnId}"]`).first();
  // Kortelė gali būti žemiau matomos srities (stulpelyje daug užduočių)
  await card.scrollIntoViewIfNeeded();
  const a = await card.boundingBox();
  const b = await target.boundingBox();
  await page.mouse.move(a.x + a.width / 2, a.y + 10);
  await page.mouse.down();
  const y = Math.min(Math.max(a.y + 10, b.y + 30), b.y + b.height - 10);
  await page.mouse.move(b.x + b.width / 2, y, { steps: 15 });
  await page.mouse.up();
  await page.waitForLoadState('networkidle');
}

test.describe('1 reikšmė: F1-F3 (FT01-FT10)', () => {
  test('FT01 galiojantys duomenys atveria paskyrą', async ({ page }) => {
    await login(page, 'narys');
    await expect(page.locator('a[href*="logout"]').first()).toBeAttached();
  });

  test('FT02 klaidingas slaptažodis nesukuria sesijos', async ({ page }) => {
    await page.goto('/?controller=AuthController&action=login');
    await page.fill('input[name="username"]', 'narys');
    await page.fill('input[name="password"]', 'Neteisingas1');
    await submit(page);
    await expect(page).toHaveURL(AUTH_URL);
    const res = await page.request.get(boardUrl, { maxRedirects: 0 });
    expect(res.status()).not.toBe(200);
  });

  test('FT03 tuščia forma neleidžia prisijungti', async ({ page }) => {
    await page.goto('/?controller=AuthController&action=login');
    await submit(page);
    await expect(page).toHaveURL(AUTH_URL);
    const res = await page.request.get(boardUrl, { maxRedirects: 0 });
    expect(res.status()).not.toBe(200);
  });

  test('FT04 administratorius sukuria komandinį projektą', async ({ page }) => {
    const name = uniq('FT04 projektas');
    await login(page, 'admin', 'admin');
    await openForm(page, '/?controller=ProjectCreationController&action=create');
    await page.fill('input[name="name"]', name);
    await submitForm(page);
    expect((await admin('getProjectByName', { name })).body.result).toBeTruthy();
  });

  test('FT05 tuščias projekto pavadinimas atmetamas', async ({ page }) => {
    const before = (await admin('getAllProjects')).body.result.length;
    await login(page, 'admin', 'admin');
    await openForm(page, '/?controller=ProjectCreationController&action=create');
    await submitForm(page);
    expect((await admin('getAllProjects')).body.result.length).toBe(before);
  });

  test('FT06 projektas išlieka po atnaujinimo', async ({ page }) => {
    const name = uniq('FT06 projektas');
    await login(page, 'admin', 'admin');
    await openForm(page, '/?controller=ProjectCreationController&action=create');
    await page.fill('input[name="name"]', name);
    await submitForm(page);
    await page.reload();
    await page.goto('/?controller=ProjectListController&action=show');
    await expect(page.getByText(name)).toBeVisible();
  });

  test('FT07 užduotis tik su privalomais laukais', async ({ page }) => {
    const title = uniq('FT07');
    await login(page, 'narys');
    await openForm(page, createUrl);
    await page.fill('input[name="title"]', title);
    await submitForm(page);
    expect(await findTask(title)).toBeTruthy();
  });

  test('FT08 užduotis su 6 M2 laukais', async ({ page }) => {
    const title = uniq('FT08');
    await login(page, 'narys');
    await openForm(page, createUrl);
    await page.fill('input[name="title"]', title);
    await page.fill('textarea[name="description"]', 'FT08 aprašymas');
    await page.selectOption('select[name="owner_id"]', String(U.narys));
    await page.selectOption('select[name="color_id"]', 'red');
    await page.selectOption('select[name="column_id"]', String(COL2));
    await submitForm(page);
    const t = await getTask(Number((await findTask(title)).id));
    expect([t.description, t.owner_id, t.color_id, t.column_id, t.project_id].map(String))
      .toEqual(['FT08 aprašymas', String(U.narys), 'red', String(COL2), String(A)]);
  });

  test('FT09 tuščias užduoties pavadinimas atmetamas', async ({ page }) => {
    const before = (await openTasks(A)).length;
    await login(page, 'narys');
    await openForm(page, createUrl);
    await submitForm(page);
    expect((await openTasks(A)).length).toBe(before);
  });

  test('FT10 užduotis atsiduria pasirinktame stulpelyje', async ({ page }) => {
    const title = uniq('FT10');
    await login(page, 'narys');
    await openForm(page, createUrl);
    await page.fill('input[name="title"]', title);
    await page.selectOption('select[name="column_id"]', String(COL3));
    await submitForm(page);
    expect(String((await findTask(title)).column_id)).toBe(String(COL3));
  });
});

test.describe('2 reikšmė: F4-F6 (FT11-FT20)', () => {
  test('FT11 pakeičiamas pavadinimas', async ({ page }) => {
    const id = await newTask(uniq('FT11'));
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.fill('input[name="title"]', 'FT11 naujas');
    await submitForm(page);
    expect((await getTask(id)).title).toBe('FT11 naujas');
  });

  test('FT12 pakeičiamas aprašymas', async ({ page }) => {
    const id = await newTask(uniq('FT12'), { description: 'senas' });
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.fill('textarea[name="description"]', 'FT12 naujas aprašymas');
    await submitForm(page);
    expect((await getTask(id)).description).toBe('FT12 naujas aprašymas');
  });

  test('FT13 atšaukus redagavimą lieka sena reikšmė', async ({ page }) => {
    const title = uniq('FT13');
    const id = await newTask(title);
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.fill('input[name="title"]', 'FT13 neturi išsisaugoti');
    await page.locator('#modal-content form .form-actions a').first().click(); // „cancel“ nuoroda
    await page.waitForTimeout(500);
    expect((await getTask(id)).title).toBe(title);
  });

  test('FT14 tuščias pavadinimas nesugadina įrašo', async ({ page }) => {
    const title = uniq('FT14');
    const id = await newTask(title);
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.fill('input[name="title"]', '');
    await submitForm(page);
    expect((await getTask(id)).title).toBe(title);
  });

  test('FT15 užduotis priskiriama nariui', async ({ page }) => {
    const id = await newTask(uniq('FT15'));
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.selectOption('select[name="owner_id"]', String(U.narys));
    await submitForm(page);
    expect(String((await getTask(id)).owner_id)).toBe(String(U.narys));
  });

  test('FT16 užduotis perpriskiriama kitam nariui', async ({ page }) => {
    const id = await newTask(uniq('FT16'), { owner_id: U.narys });
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.selectOption('select[name="owner_id"]', String(U.vadovas));
    await submitForm(page);
    expect(String((await getTask(id)).owner_id)).toBe(String(U.vadovas));
  });

  test('FT17 panaikinus priskyrimą užduotis nepriskirta', async ({ page }) => {
    const id = await newTask(uniq('FT17'), { owner_id: U.narys });
    await login(page, 'narys');
    await openForm(page, editUrl(id));
    await page.selectOption('select[name="owner_id"]', '0');
    await submitForm(page);
    expect(String((await getTask(id)).owner_id)).toBe('0');
  });

  test('FT18 perkėlimas Planuojama -> Vykdoma', async ({ page }) => {
    const id = await newTask(uniq('FT18'), { column_id: COL1 });
    await login(page, 'narys');
    await page.goto(boardUrl);
    await dragTask(page, id, COL2);
    expect(String((await getTask(id)).column_id)).toBe(String(COL2));
  });

  test('FT19 perkėlimas Vykdoma -> Atlikta', async ({ page }) => {
    const id = await newTask(uniq('FT19'), { column_id: COL2 });
    await login(page, 'narys');
    await page.goto(boardUrl);
    await dragTask(page, id, COL3);
    expect(String((await getTask(id)).column_id)).toBe(String(COL3));
  });

  test('FT20 po atnaujinimo išlieka stulpelis ir užduočių skaičius', async ({ page }) => {
    const id = await newTask(uniq('FT20'), { column_id: COL1 });
    const total = (await openTasks(A)).length;
    await login(page, 'narys');
    await page.goto(boardUrl);
    await dragTask(page, id, COL2);
    await page.reload();
    await expect(page.locator(`.board-task-list[data-column-id="${COL2}"] .task-board[data-task-id="${id}"]`)).toBeVisible();
    expect(await page.locator('.task-board').count()).toBe(total);
  });
});
