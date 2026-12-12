# KD2 matavimų vykdymo instrukcijos (Kanboard v1.2.54)

Šis failas komandai, į ataskaitą jo nekelti. Ataskaitos šablonas: `KD2_Kanboard_ataskaita.md`. Visi skriptai yra aplanke `kd2-tests/`.

> **Svarbu:** skriptai parašyti pagal Kanboard v1.2.54 dokumentaciją, bet dar nebuvo paleisti su veikiančia sistema. Prieš oficialų matavimą kiekvienas narys atlieka **bandomąjį paleidimą** (0 skyrius, 6 žingsnis). Jei testas krenta, Playwright trace (`npx playwright show-trace ...`) parodo, ar kalta sistema (tai **rezultatas**), ar neteisingas selektorius (tai **testo klaida**, ją reikia pataisyti prieš matavimą). Ataskaitoje fiksuojami tik oficialaus paleidimo rezultatai.

> **2026-12-12 bandomojo paleidimo pataisymai (testo klaidos, ne produkto):** (1) Kanboard formos (užduoties kūrimas/redagavimas, projekto kūrimas) veikia tik JS modaliniame lange: atvėrus URL tiesiogiai, nėra aprašymo lauko ir mygtuko „Save“, todėl pridėtos `openForm` / `submitForm` funkcijos (`helpers.js`); (2) prisijungimo puslapis naudoja URL `/login`, `/login/check`, todėl tikrinama `AUTH_URL`; (3) „Remember Me“ pažymėtas pagal nutylėjimą, todėl `login()` jį nužymi; (4) API ID grąžina skaičiais, todėl M1 lygina `String(...)`; (5) M1 tempimas: kortelė prieš tempiant paslenkama į matomą sritį. Oficialūs rezultatai: `kd2-tests/evidence/`.

---

## 0. Bendras pasiruošimas (daro vienas narys, kiti nukopijuoja `snapshots/` ir `ids.json`)

Viskas vykdoma PowerShell, aplanke `kd2-tests`.

**1. Įrankiai**

```powershell
node -v; python --version; docker --version   # turi būti įdiegti
winget install k6 --source winget             # arba https://grafana.com/docs/k6/latest/set-up/install-k6/
npm init -y
npm install -D @playwright/test
npx playwright install chromium
```

**2. Paleisti Kanboard**

```powershell
. .\kb.ps1        # įkelia pagalbines funkcijas (Start-Kb, Save-KbSnapshot, Restore-KbSnapshot, Get-KbInfo)
Start-Kb          # kanboard/kanboard:v1.2.54, 2 CPU, 2 GiB RAM, prievadas 8080
```

Atverti http://localhost:8080, prisijungti `admin` / `admin`. **Settings → API** nukopijuoti API token:

```powershell
$env:TOKEN = "<nukopijuotas_tokenas>"
```

(`$env:TOKEN` reikia nustatyti kiekviename naujame PowerShell lange.)

**3. Paruošti duomenis ir DB kopijas**

```powershell
python seed.py setup          # naudotojai vadovas/narys/stebetojas/narysB (slaptažodis Test12345!), projektai A ir B, ids.json
python seed.py tasks 5        # mažas rinkinys M1–M4
Save-KbSnapshot small
python seed.py tasks 200      # M5 ir M6 (1 reikšmė)
Save-KbSnapshot t200
python seed.py tasks 500      # M6 (2 reikšmė)
Save-KbSnapshot t500
```

Jei `python seed.py setup` praneša, kad projektas jau yra – ištrinti konteinerį ir tomą: `docker rm -f kanboard; docker volume rm kanboard_data`, tada nuo 2 žingsnio.

**4. Prieš kiekvieną seriją** atkurti reikiamą kopiją: `Restore-KbSnapshot small` / `t200` / `t500`. API tokenas kopijose nesikeičia.

**5. Aplinkos duomenys ataskaitos 2 lentelei**

```powershell
Get-KbInfo
npx playwright --version; k6 version; node -v; python --version
Get-ComputerInfo -Property CsProcessors, OsName, CsTotalPhysicalMemory
```

**6. Bandomasis paleidimas** (kiekvienas narys savo testams): `Restore-KbSnapshot small`, paleisti testą, jei krenta – `npx playwright show-report` → trace. Dažniausiai taisomi selektoriai: `.task-board`, `.board-column-header`, `.board-task-list[data-column-id]`, `form .form-actions a`. Juos patikrinti Chrome DevTools (F12 → Elements) atvėrus lentą.

**7. Įrodymai.** Visi CSV/JSON išsaugomi `kd2-tests/evidence/`, HTML ataskaitos `playwright-report/`. Po kiekvieno oficialaus paleidimo aplanką `playwright-report` nukopijuoti, pvz. į `evidence/M3_report/`, nes kitas paleidimas jį perrašo.

---

## 1. Vaizdo įrašai (vienas video vienai sub-charakteristikai)

- Įrankis: **OBS Studio** (https://obsproject.com/) arba Windows **Win + Alt + R** (Xbox Game Bar).
- Trukmė 2–5 min. Pavadinimas kaip ataskaitos 13 lentelėje, pvz. `M3_Konfidencialumas_Simkus.mp4`.
- Video turi parodyti (KD2: „kas matuojama, kaip matuojama, ką reiškia rezultatas“):
  1. `Get-KbInfo` – kad matyti versija v1.2.54 ir ribos;
  2. DB kopijos atkūrimą (`Restore-KbSnapshot ...`);
  3. trumpai testo kodą / scenarijų ir kas laikoma sėkme;
  4. **1 reikšmės** paleidimą ir rezultatą;
  5. **2 reikšmės** paleidimą ir rezultatą;
  6. rezultatą ataskaitoje (HTML report / CSV) ir palyginimą su KD1 riba.
- Nerodyti API tokeno ekrane (nustatyti `$env:TOKEN` prieš įrašą).

---

## 2. Tautvydas Zalanskas – M1 ir M2

### M1 Funkcinis išsamumas

```powershell
Restore-KbSnapshot small
npx playwright test tests/m1
npx playwright show-report
```

- **1 reikšmė** = describe „F1-F3“ (FT01–FT10), **2 reikšmė** = „F4-F6“ (FT11–FT20). Kiek testų praėjo, kiekvienoje grupėje matyti HTML ataskaitoje.
- Į ataskaitos 4 lentelę: praėjo / nepraėjo kiekvienai grupei. Nepraėjusiems – ID, laukta / gauta (iš klaidos pranešimo).
- Tikrinama per admin API (`getTask`), todėl vien pranešimas „sukurta“ sėkmės nereiškia (KD1 5.1 reikalavimas).

### M2 Funkcinis teisingumas

```powershell
Restore-KbSnapshot small
$env:DATASET="iprasti";  npx playwright test tests/m2
Restore-KbSnapshot small
$env:DATASET="ribiniai"; npx playwright test tests/m2
```

- Rezultatas: konsolėje „sutampa X/120“, detalės `evidence/m2_iprasti.csv` ir `evidence/m2_ribiniai.csv` (atsidaro Excel).
- Neatitiktis (`match=false`) į ataskaitos neatitikčių sąrašą. Prieš įrašant patikrinti, ar tai tikra produkto klaida. Pvz., jei Kanboard sąmoningai apkarpo tarpus aprašymo gale, tai aprašoma kaip radinys, o ne slepiama.

---

## 3. Karolis Šimkus – M3 ir M4

### M3 Konfidencialumas (prieigos kontrolė)

```powershell
Restore-KbSnapshot small
npx playwright test tests/m3
npx playwright show-report
```

- 12 testų AT01–AT12: **1 reikšmė** – AT01–AT06 (A stebėtojas / narys), **2 reikšmė** – AT07–AT12 (narysB). Papildomi K-01–K-03 yra kontroliniai: jie **turi praeiti**. Jei kontrolinis krenta, testas neteisingas (pvz., neteisingas slaptažodis ar URL), ir M3 rezultatas negalioja.
- Kiekvienas testas konsolėje rašo HTTP būseną ir API atsakymą. Šią informaciją perkelti į ataskaitos 6 lentelės stulpelį „Gautas rezultatas“, pvz. `403, {"error":{"code":403,...}}, skaičius nepakitęs`.
- Testas krenta, jei veiksmas **nebuvo** užblokuotas arba pasikeitė duomenys. Tai kritinis defektas (KD1 6.1). Patikrinti rankiniu būdu ir užregistruoti DEF-ID.
- Pastaba: AT05–AT08 tikrina puslapius; 403 atpažįstamas pagal būseną arba tekstą „Access Forbidden“. Jei Kanboard grąžina 200 su klaidos tekstu kita kalba, pridėti tą tekstą prie reguliariosios išraiškos `expectPageForbidden` funkcijoje.

### M4 Autentiškumas (sesijos nutraukimas)

```powershell
Restore-KbSnapshot small
npx playwright test tests/m4
```

- 6 testai: **1 reikšmė** – A lenta × 3 vaidmenys, **2 reikšmė** – A užduotis × 3 vaidmenys.
- Konsolėje matyti: slapukų pavadinimai (turi būti `KB_SID`), būsena po atsijungimo (tikėtina `302 Location=...AuthController...`) ir ar žymeklis `SLAPTA-A-UZDUOTIS` atskleistas. Tai surašyti į ataskaitos 8 lentelę.
- Video verta parodyti ir rankiniu būdu: DevTools → Application → Cookies nukopijuoti `KB_SID`, atsijungti, tada PowerShell:
  ```powershell
  curl.exe -i -H "Cookie: KB_SID=<senas>" "http://localhost:8080/?controller=BoardViewController&action=show&project_id=1"
  ```
  Tikėtina `HTTP/1.1 302` į prisijungimo puslapį.

---

## 4. Povilas Nariūnas – M5 ir M6

### M5 Laiko elgsena (k6)

Vienos serijos trukmė 6 min. Projekto A ID yra `ids.json` → `projectA`.

```powershell
New-Item -ItemType Directory -Force evidence | Out-Null
# 1 reikšmė: 10 VU, 3 serijos (prieš kiekvieną atkurti DB)
foreach ($s in 1..3) {
  Restore-KbSnapshot t200
  k6 run -e VUS=10 -e TOKEN=$env:TOKEN -e PROJECT_ID=1 k6/m5_createTask.js `
    --summary-export=evidence/m5_10vu_s$s.json --out csv=evidence/m5_10vu_s$s.csv
  python k6/p95_kd1.py evidence/m5_10vu_s$s.csv
}
# 2 reikšmė: 25 VU
Restore-KbSnapshot t200
k6 run -e VUS=25 -e TOKEN=$env:TOKEN -e PROJECT_ID=1 k6/m5_createTask.js `
  --summary-export=evidence/m5_25vu_s1.json --out csv=evidence/m5_25vu_s1.csv
python k6/p95_kd1.py evidence/m5_25vu_s1.csv
```

- k6 suvestinėje žiūrėti eilutes su `{phase:measure}`: `http_req_duration` (avg, med, p(95), max), `rpc_errors` (klaidų dalis), `http_reqs` (operacijų skaičius ir op./s). Žalia ✓ prie threshold reiškia, kad K5 įvykdytas.
- k6 p95 skaičiuoja interpoliuodamas. Ataskaitoje naudoti `p95_kd1.py` reikšmę (KD1 ceil taisyklė), o k6 reikšmę galima paminėti šalia.
- Testo metu antrame lange paleisti `docker stats kanboard` ir CPU / RAM užfiksuoti video.
- Jei esant 25 VU atsiranda klaidų, `docker logs kanboard --tail 50` parodys, ar tai `database is locked` (SQLite riba). Tai svarbus radinys rekomendacijoms.

### M6 Pajėgumas (lentos parengimas)

```powershell
foreach ($s in 1..3) { Restore-KbSnapshot t200; $env:TASKS="200"; $env:SERIES="$s"; npx playwright test tests/m6 }
Restore-KbSnapshot t500; $env:TASKS="500"; $env:SERIES="1"; npx playwright test tests/m6
```

- Konsolėje: `mediana`, `p95` (29-oji iš 30), `maks`, `klaidų`. Duomenys `evidence/m6_200_s1.csv` ir t. t.
- Prieš matavimą uždaryti kitas programas, nevykdyti M5 tuo pačiu metu (KD1: be foninės apkrovos).

---

## 5. David Gukasian – M7 ir M8 (naudotojų bandymai)

**Pasiruošimas**
- 5 dalyviai (studentai), anksčiau nenaudoję Kanboard. Gauti žodinį sutikimą; protokole tik kodai D1–D5.
- Kiekvienam dalyviui: `Restore-KbSnapshot small`, prisijungimas kaip `narys` jau atliktas, atverta projekto A lenta.
- Antrame ekrane / kitame įrenginyje atverti `kd2-tests/timer.html` (dukart spustelėti failą).
- Dalyviui duoti užduočių kortelę (žodžiu nieko nepaaiškinti):

  | | 1 bandymas | 2 bandymas (po 10 min pertraukos) |
  |---|---|---|
  | U1 | Sukurkite užduotį „Paruošti pristatymą“ stulpelyje „Planuojama“ | Sukurkite užduotį „Parašyti ataskaitą“ stulpelyje „Planuojama“ |
  | U2 | Priskirkite ją naudotojui „Projekto narys“ | Priskirkite ją naudotojui „Projekto vadovas“ |
  | U3 | Perkelkite ją į „Vykdoma“ | Perkelkite ją į „Atlikta“ |
  | U4 | Pakeiskite aprašymą į „Skaidrės 1–10“ | Pakeiskite aprašymą į „Įvadas ir išvados“ |

**Vykdymas**
1. Pasakyti „Pradėkite“ ir paspausti **Pradžia**.
2. Kai dalyvis baigia užduotį, paspausti **U1 … U4 atlikta**.
3. Jei dalyvis paprašo pagalbos – paspausti **Pagalba**. Ta užduotis M7 laikoma nesavarankiška; protokole užrašyti, kas buvo neaišku.
4. Jei praeina 300 s – **Nesėkmė (300 s)**, likusios užduotys = ✗, M8 laikas = 300 s.
5. Iš lango apačios nukopijuoti CSV į protokolą (Excel).

**Skaičiavimas**
- **M7:** ✓ – užduotis atlikta be pagalbos per 300 s. 1 reikšmė = U1+U2 (iš 10), 2 reikšmė = U3+U4 (iš 10), iš viso iš 20 (riba ≥ 18). Skaičiuojamas **tik 1 bandymas** (išmokstamumas = pirmas kartas).
- **M8:** laikas = U4 laikas (nuo Pradžios), nesėkmės atveju 300 s. Mediana = 3-ioji iš 5 išrikiuotų. 1 reikšmė = 1 bandymas, 2 reikšmė = 2 bandymas. Pokytis % = (t₂ − t₁) / t₁ × 100.
- Patikrinti rezultatą sistemoje: užduotis tikrai turi teisingą stulpelį, narį ir aprašymą. Jei ne, užduotis nėra atlikta.

**Video:** ekrano įrašas be veidų ir balsų (arba su sutikimu), plius laikmatis ir protokolas. Užtenka 1–2 dalyvių sesijų ir galutinės suvestinės.

---

## 6. Ataskaitos užbaigimas

1. Užpildyti visus `[ĮRAŠYTI: ...]` ir pasirinkti `[PASIRINKTI: ...]` variantus (Ctrl+F).
2. Kiekvienai sub-charakteristikai turi likti 4 vertinimo dalys (KD2 2 punktas): **įtaka produktui ir palaikymui**, **įtaka naudotojui**, **atitiktis KD1 / SLA / gairėms**, **rekomendacijos**. Šablone jos jau yra; papildyti konkrečiais skaičiais.
3. Užpildyti 2 skyriaus santraukos lentelę ir 7–8 skyrius (išvados, prioritetinės rekomendacijos).
4. Įkelti video į dėstytojos nurodytą saugyklą, nuorodą įrašyti 9 skyriuje.
5. Peržiūrėtojas (1 lentelės stulpelis „Peržiūri“) patikrina kito nario skaičiavimus ir CSV.
6. Perkelti į Word: `pandoc KD2_Kanboard_ataskaita.md -o KD2_Kanboard.docx --reference-doc="KD1 Kanboard.docx"` (KD1 stiliai), arba nukopijuoti ranka. Pataisyti titulinį lapą, lentelių antraštes ir turinį pagal KD1 formatą.
7. Atskirai (4 balai): **kitos komandos vertinimas** – įžvalgos, pastebėtos klaidos ir netikslumai jų KD2 ataskaitoje. Tai ne šios ataskaitos dalis.

## 7. Laiko planas (orientacinis)

| Darbas | Trukmė |
|---|---|
| 0 skyrius (aplinka, kopijos) | 1 val. |
| Bandomieji paleidimai ir selektorių taisymas | 1–2 val. kiekvienam |
| M1+M2 / M3+M4 / M6 oficialūs paleidimai | ~15 min kiekvienam |
| M5 (4 serijos × 6 min) | ~30 min |
| M7+M8 (5 dalyviai × ~25 min) | ~2,5 val. |
| Video įrašai | 30 min kiekvienam |
| Ataskaitos užpildymas | 1–2 val. kiekvienam |
