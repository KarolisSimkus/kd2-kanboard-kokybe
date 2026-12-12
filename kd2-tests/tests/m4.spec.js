// M4 Autentiškumas - sesijos nutraukimas po atsijungimo (3 vaidmenys x 2 ištekliai)
// Vykdyti su atkurta 'small' DB kopija. "Prisiminti mane" nežymimas.
const { test, expect, request } = require('@playwright/test');
const { BASE, ids, login, logout } = require('./helpers');

const A = ids.projectA;
const T = ids.markerTaskId;
const MARK = ids.markerTitle;

const resources = [
  { value: '1 reikšmė: A lenta', url: `/?controller=BoardViewController&action=show&project_id=${A}` },
  { value: '2 reikšmė: A užduotis', url: `/?controller=TaskViewController&action=show&task_id=${T}&project_id=${A}` },
];
const roles = ['vadovas', 'narys', 'stebetojas'];

for (const r of resources) {
  test.describe(r.value, () => {
    for (const role of roles) {
      test(`${role}: senas slapukas po atsijungimo`, async ({ browser }) => {
        const ctx = await browser.newContext();
        const page = await ctx.newPage();
        await login(page, role);

        // Kontrolinis: prieš atsijungimą išteklius pasiekiamas
        const before = await page.request.get(r.url);
        expect(before.status()).toBe(200);
        expect(await before.text()).toContain(MARK);

        // Išsaugoti VISUS slapukus prieš atsijungimą (įskaitant KB_SID)
        const cookies = await ctx.cookies();
        const cookieHeader = cookies.map((c) => `${c.name}=${c.value}`).join('; ');
        console.log(`  slapukai: ${cookies.map((c) => c.name).join(', ')}`);

        await logout(page);
        await ctx.close();

        // Naujas HTTP kontekstas be naršyklės būsenos, tik su senais slapukais
        const raw = await request.newContext({ extraHTTPHeaders: { Cookie: cookieHeader } });
        const after = await raw.get(BASE + r.url, { maxRedirects: 0 });
        const body = await after.text();
        const location = after.headers()['location'] || '';
        console.log(`  po atsijungimo: ${after.status()} Location=${location} žymeklis=${body.includes(MARK)}`);
        await raw.dispose();

        const redirectedToLogin = [301, 302, 303].includes(after.status()) && /AuthController|login/i.test(location);
        const forbidden = [401, 403].includes(after.status());
        expect(redirectedToLogin || forbidden, 'sesija turi būti atmesta').toBeTruthy();
        expect(body.includes(MARK), 'privatūs duomenys neturi būti atskleisti').toBeFalsy();
      });
    }
  });
}
