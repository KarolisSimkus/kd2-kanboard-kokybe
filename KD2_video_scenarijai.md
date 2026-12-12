# KD2 vaizdo įrašų scenarijai

Šis failas skirtas komandai, į ataskaitą jo nekelti. Kiekvienai sub-charakteristikai įrašomas vienas video (iš viso 8), trukmė apie 3 min (leidžiama 2–5 min). **Testai video metu nevykdomi**: rodomas testo kodas ir oficialaus paleidimo (2026-12-12) rezultatų failai iš `kd2-tests/evidence/`.

Kiekvienas video turi 4 dalis:

| Dalis | Trukmė | Turinys |
|---|---|---|
| 1. Kas matuota | ~30 s | Sub-charakteristika, rodiklis, dvi testinės reikšmės, KD1 riba |
| 2. Testo kodas | ~60 s | Kurį failą ir kurias eilutes rodyti, ką pabrėžti |
| 3. Rezultatai | ~60 s | Kurį rezultatų failą ir kurias eilutes rodyti |
| 4. Rezultatų apžvalga | ~30 s | Ar atitinka KD1, ką tai reiškia, rekomendacija |

Kiekvienoje dalyje: lentelėje nurodyta, **ką rodyti ekrane**, o 🎙️ bloke – **ką sakyti** (galima skaityti beveik pažodžiui).

---

## 0. Pasiruošimas

- Ekrano įrašymas: **OBS Studio** (https://obsproject.com/) arba **Win + Alt + R** (Xbox Game Bar).
- **VS Code** atidaryti aplanką `kd2-tests`. Šriftą padidinti (Ctrl + `+`), kad video būtų įskaitomas.
- Pereiti į eilutę: **Ctrl + G** → eilutės numeris → Enter. Pabrėžti: pažymėti eilutes pele (pažymėjimas matosi video) arba užvesti žymeklį ir pasakyti eilutės numerį.
- Eilučių numeriai `.log` / `.txt` / `.csv` failuose nurodyti taip, kaip juos rodo VS Code. M2 CSV atidarius Excel eilučių numeriai kitokie (nurodyti atskirai).
- `.log` failuose gali būti daug eigos juostų ar tarpų: rodyti tik nurodytas eilutes.
- Papildomai galima rodyti Playwright HTML ataskaitą (testai nevykdomi, tik atveriama ataskaita): `npx playwright show-report evidence\M1_report`.
- Ataskaitos lentelės: atidaryti `KD2_Kanboard_ataskaita.md` (VS Code: Ctrl + Shift + V – peržiūra) arba Word versiją.
- **Nerodyti** API tokeno. Rezultatų failuose jo nėra.

---

## 1. Tautvydas Zalanskas

### Video 1: M1 Funkcinis išsamumas (`M1_FunkcinisIsamumas_Zalanskas.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| `KD2_Kanboard_ataskaita.md`, 1 lentelė, eilutė M1 | Sub-charakteristika, vienetai, riba K1: 20/20 |

> 🎙️ **Sakyti:** „Esu Tautvydas Zalanskas. Šiame įraše pristatau Kanboard versijos 1.2.54 funkcinio išsamumo matavimą, tai ISO 25010 funkcinio tinkamumo sub-charakteristika. Rodiklis M1 – kokia dalis iš 20 scenarijų, apimančių šešias pagrindines funkcijas, veikia teisingai: prisijungimas, projekto kūrimas, užduoties kūrimas, redagavimas, priskyrimas ir perkėlimas. Pirmoji testinė reikšmė – funkcijos F1–F3, dešimt scenarijų, antroji – F4–F6, dar dešimt. KD1 riba – 20 iš 20, tai yra šimtas procentų.“

#### 2. Testo kodas

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `tests/m1.spec.js` | 34 ir 129 | Dvi grupės: `'1 reikšmė: F1-F3 (FT01-FT10)'` ir `'2 reikšmė: F4-F6 (FT11-FT20)'` |
| `tests/m1.spec.js` | 40–48 | FT02 – neigiamas scenarijus: klaidingas slaptažodis, lenta neturi atsidaryti (`not.toBe(200)`) |
| `tests/m1.spec.js` | 95–108 | FT08: užduotis su 6 laukais; **105–107** – rezultatas tikrinamas per API `getTask`, ne pagal pranešimą |
| `tests/m1.spec.js` | 19–32 | `dragTask` – kortelė tempiama pele kaip naudotojo |
| `tests/m1.spec.js` | 196–202 | FT18: perkėlimas tempiant, po to `column_id` tikrinamas per API |

> 🎙️ **Sakyti:** „Testai parašyti Playwright įrankiu. Jis valdo tikrą Chromium naršyklę ir atlieka tuos pačius veiksmus kaip naudotojas: prisijungia, pildo formas ir tempia korteles. 34 ir 129 eilutėse matyti dvi grupės, kurios atitinka dvi testines reikšmes. Rinkinyje yra ir neigiamų scenarijų: pavyzdžiui, FT02 tikrina, kad su klaidingu slaptažodžiu lenta neatsidaro. Svarbiausia vieta – 105–107 eilutės: sėkmė tikrinama ne pagal pranešimą ekrane, o administratoriaus API užklausa getTask. Taip įsitikiname, kad reikšmė tikrai įrašyta duomenų bazėje. Perkėlimo scenarijai, pavyzdžiui, FT18, tempia kortelę pele tarp stulpelių ir taip pat tikrina rezultatą per API.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/M1.log` | 5–14 | 1 reikšmė: `ok 1 … FT01` … `ok 10 … FT10` |
| `evidence/M1.log` | 15–24 | 2 reikšmė: `ok 11 … FT11` … `ok 20 … FT20` |
| `evidence/M1.log` | 26 | `20 passed (31.9s)` |
| (neprivaloma) `npx playwright show-report evidence\M1_report` | – | Abi grupės žalios, atverti FT18 žingsnius |

> 🎙️ **Sakyti:** „Oficialaus paleidimo rezultatai yra faile M1.log. 5–14 eilutėse matyti pirmoji reikšmė: visi dešimt scenarijų, FT01–FT10, pažymėti ok. 15–24 eilutėse antroji reikšmė, FT11–FT20, taip pat visi ok. 26 eilutėje suvestinė: 20 testų praėjo per 31,9 sekundės.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 4 lentelė | 10/10, 10/10, iš viso 20/20, 100 %, „Taip“ |

> 🎙️ **Sakyti:** „Pirmoji reikšmė 10 iš 10, antroji 10 iš 10, iš viso 20 iš 20, šimtas procentų, todėl KD1 kriterijus K1 įvykdytas. Visa darbo eiga, nuo prisijungimo iki užduoties perkėlimo, veikia, ir šis rinkinys tinka kaip regresijos testas atnaujinant Kanboard. Vienas pastebėjimas: tuščių laukų atmetimą užtikrina naršyklės validacija, todėl rekomenduojame atskirai patikrinti ir serverio pusės validaciją.“

---

### Video 2: M2 Funkcinis teisingumas (`M2_FunkcinisTeisingumas_Zalanskas.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M2 | 120 laukų, riba K2: 120/120 kiekvienam rinkiniui |

> 🎙️ **Sakyti:** „Šiame įraše pristatau funkcinio teisingumo matavimą, rodiklis M2. Tikrinama, ar per naudotojo sąsają įvestos užduoties reikšmės išsaugomos tiksliai, simbolis į simbolį. Lyginami šeši laukai: pavadinimas, aprašymas, projektas, stulpelis, atsakingas narys ir spalva. 20 užduočių kart 6 laukai – 120 palyginimų. Dvi testinės reikšmės yra du duomenų rinkiniai: įprasti ir ribiniai duomenys. KD1 riba – 120 iš 120 kiekvienam rinkiniui.“

#### 2. Testo kodas

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `tests/m2.spec.js` | 23–25 | 1 reikšmė – įprasti duomenys: `Paruošti skaidres`, vienos eilutės aprašymas |
| `tests/m2.spec.js` | 26–37 | 2 reikšmė – ribiniai: lietuviškos raidės, 150 × `X`, `<b>`, `&`, kabutės, emoji, tabuliacija, Markdown, `<script>` |
| `tests/m2.spec.js` | 50–57 | Užduotis kuriama per formą, po to puslapis atnaujinamas |
| `tests/m2.spec.js` | 59–64 | Užduotis nuskaitoma per API `getTask`; **63** – `match: got === e[f]` (tikslus palyginimas) |
| `tests/m2.spec.js` | 79 | Testas praeina tik esant 120/120 |

> 🎙️ **Sakyti:** „23–25 eilutėse – įprasti duomenys: trumpas lietuviškas pavadinimas ir vienos eilutės aprašymas. 26–37 eilutėse – ribiniai duomenys: lietuviškos raidės, 150 simbolių pavadinimas, HTML simboliai, emoji, tabuliacija, script žymė ir kelių eilučių Markdown aprašymai. Testas užduotį kuria per formą kaip naudotojas, 50–57 eilutės, tada per API getTask nuskaito išsaugotą įrašą. 63 eilutėje matyti palyginimas: reikšmė turi sutapti tiksliai, be jokių pakeitimų. Testas praeina tik tada, kai sutampa visi 120 laukų.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/M2_iprasti.log` | 5 | `DATASET=iprasti sutampa 120/120 (100.00 %)` |
| `evidence/M2_ribiniai.log` | 5 | `DATASET=ribiniai sutampa 110/120 (91.67 %)` |
| `evidence/M2_ribiniai.log` | 6 | Neatitikties pavyzdys: `laukta "…\n…"` **gauta** `"…\r\n…"` (pabrėžti `\r\n`) |
| `evidence/M2_ribiniai.log` | 6–15 | Visos 10 neatitikčių – tik `description` |
| `evidence/m2_ribiniai.csv` (Excel) | eilutės 3, 9, 27, 33, 51, 57, 75, 81, 99, 105 (VS Code: 13, 25, 53, 65, 93, 105, 133, 145, 173, 185) | `field = description`, `match = FALSE`; Excel: filtras `match = FALSE` |
| `evidence/m2_ribiniai.csv` | paskutinė (Excel 122, VS Code 202) | `# DATASET=ribiniai sutampa 110/120 (91.67 %)` |

> 🎙️ **Sakyti:** „Įprastų duomenų rezultatas yra M2_iprasti.log 5 eilutėje: sutampa 120 iš 120. Ribinių duomenų rezultatas M2_ribiniai.log 5 eilutėje: sutampa 110 iš 120, tai yra 91,67 procento. 6–15 eilutėse išvardytos visos dešimt neatitikčių, ir visos yra aprašymo lauke. Pažiūrėkime į 6 eilutę: laukta eilutės pabaiga yra „\n“, o išsaugota „\r\n“. CSV faile, atidarius Excel ir filtravus match lygu FALSE, matyti tos pačios dešimt eilučių – tai visi kelių eilučių aprašymai.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 5 lentelė ir neatitikčių lentelė po ja | 120/120 „Taip“, 110/120 „Ne“, DEF-M2-01 |

> 🎙️ **Sakyti:** „Neatitikties priežastis: naršyklė pagal HTML standartą teksto lauko eilučių pabaigas siunčia kaip CRLF, o Kanboard jų nenormalizuoja. Tas pats tekstas, sukurtas per API, išsaugomas su „\n“, todėl duomenų bazėje atsiranda skirtingos reikšmės priklausomai nuo to, kaip užduotis sukurta. Visi kiti sudėtingi atvejai – lietuviškos raidės, emoji, HTML simboliai ir ilgi pavadinimai – išsaugoti tiksliai. K2 įvykdytas įprastiems duomenims, bet neįvykdytas ribiniams. Naudotojas ekrane skirtumo nepastebės, tačiau integracijos ar paieška pagal tikslų tekstą gali neveikti. Užregistruotas žemo svarbumo defektas DEF-M2-01, rekomenduojame serverio pusėje normalizuoti eilučių pabaigas.“

---

## 2. Karolis Šimkus

### Video 3: M3 Konfidencialumas (`M3_Konfidencialumas_Simkus.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M3; 6 lentelė (12 veiksmų sąrašas) | Riba K3: 12/12 užblokuota |

> 🎙️ **Sakyti:** „Esu Karolis Šimkus. Šiame įraše pristatau saugumo sub-charakteristikos konfidencialumo matavimą, rodiklis M3: kokia dalis neleistinų veiksmų užblokuojama pagal naudotojo projekto vaidmenį. Projekte A yra vadovas, narys ir stebėtojas, o narysB priklauso tik projektui B. Pirmoji testinė reikšmė – A projekto stebėtojo ir nario veiksmai, kurių jie neturi teisės atlikti, šeši bandymai. Antroji – išorinis naudotojas narysB bando pasiekti A projektą, dar šeši. KD1 riba – užblokuoti visus 12 iš 12.“

#### 2. Testo kodas

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `tests/m3.spec.js` | 23–29 | AT01: **25** – užklausa stebėtojo vardu; **27** – turi būti atmesta; **28** – užduočių skaičius nepasikeitė (tikrina admin API) |
| `tests/helpers.js` | 68–72 | `isDenied`: atmesta = 401/403, JSON-RPC klaida arba `false`/`null` |
| `tests/m3.spec.js` | 13–20 | `expectPageForbidden`: puslapis turi grąžinti 403, ir privačios užduoties žymeklio neturi būti atsakyme |
| `tests/m3.spec.js` | 66 | 2 reikšmė: `'B projekto narys prieš A projektą'` |
| `tests/m3.spec.js` | 108–124 | Kontroliniai K-01–K-03: tie patys veiksmai vadovui turi pavykti |

> 🎙️ **Sakyti:** „Kiekvienas veiksmas tikrinamas dviem būdais. AT01, 23–29 eilutės: 25 eilutėje stebėtojas tiesiogiai per API bando sukurti užduotį, 27 eilutėje tikrinama, kad serveris atsakė klaida, o 28 eilutėje administratoriaus API patikrina, kad užduočių skaičius nepasikeitė. Užklausos siunčiamos tiesiogiai, o ne spaudžiant mygtukus, nes paslėptas mygtukas dar nereiškia, kad veiksmas uždraustas serveryje. Puslapiams naudojama funkcija expectPageForbidden, 13–20 eilutės: reikalaujama 403 atsakymo, ir privačios užduoties pavadinimas SLAPTA-A-UZDUOTIS neturi atsirasti atsakyme. 108–124 eilutėse – trys kontroliniai testai: tie patys veiksmai vadovo vardu turi pavykti. Taip įrodoma, kad atmetimas vyksta dėl teisių, o ne dėl klaidingos užklausos.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/M3.log` | 5, 7, 9, 11 | AT01–AT04 (stebėtojas): `atsakymas: 403 {"jsonrpc":"2.0","error":{"code":403,"message":"Forbidden"},…}` |
| `evidence/M3.log` | 13, 15 | AT05–AT06 (narys): `GET …ProjectEditController… -> 403, žymeklis atskleistas: false` |
| `evidence/M3.log` | 17, 19 | AT07–AT08 (narysB): A lenta ir užduotis `-> 403, žymeklis atskleistas: false` |
| `evidence/M3.log` | 21, 23, 25, 27 | AT09–AT12 (narysB, API): `403 … Forbidden` |
| `evidence/M3.log` | 33 | `15 passed (7.4s)` – 12 matavimo + 3 kontroliniai |

> 🎙️ **Sakyti:** „Rezultatai yra faile M3.log. 5–11 eilutėse matyti stebėtojo bandymai sukurti, pakeisti, perkelti ir ištrinti užduotį: visi gavo HTTP 403 su JSON-RPC klaida Forbidden. 13 ir 15 eilutėse nario bandymai atverti projekto nustatymus ir teisių valdymą – 403. 17–27 eilutėse narysB bandymai: nei A projekto lenta, nei užduotis, nei API užklausos nepavyko, ir žymeklis niekur neatskleistas – „žymeklis atskleistas: false“. 33 eilutėje: praėjo visi 15 testų, tai 12 matavimo ir 3 kontroliniai.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 7 lentelė | 6/6, 6/6, 12/12, 100 %, „Taip“ |

> 🎙️ **Sakyti:** „Pirmoji reikšmė 6 iš 6, antroji 6 iš 6, iš viso 12 iš 12, šimtas procentų. K3 įvykdytas. Teisės tikrinamos serveryje abiem įėjimo taškais, sąsaja ir API, o tiesioginė nuoroda į kito projekto užduotį duomenų neatskleidžia. Tai atitinka OWASP ASVS reikalavimus V4.1.1, V4.1.3 ir V4.2.1. Rekomenduojame šį rinkinį vykdyti po kiekvieno atnaujinimo ar papildinio įdiegimo.“

---

### Video 4: M4 Autentiškumas (`M4_Autentiskumas_Simkus.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M4 | Riba K4: 6/6 atmesti |

> 🎙️ **Sakyti:** „Šiame įraše pristatau autentiškumo matavimą, rodiklis M4: ar atsijungus serveris tikrai panaikina sesiją. Testas atliktas pagal OWASP WSTG SESS-06: išsaugomas sesijos slapukas, naudotojas atsijungia, ir su senu slapuku bandoma pasiekti privačius duomenis. Pirmoji testinė reikšmė – A projekto lenta, antroji – A projekto užduoties puslapis; kiekviena tikrinama vadovui, nariui ir stebėtojui. Iš viso šeši bandymai, KD1 riba – visi 6 turi būti atmesti.“

#### 2. Testo kodas

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `tests/m4.spec.js` | 10–14 | Dvi reikšmės (lenta, užduotis) × trys vaidmenys |
| `tests/m4.spec.js` | 24–27 | Kontrolinis: prieš atsijungimą išteklius pasiekiamas (200, žymeklis matomas) |
| `tests/m4.spec.js` | 29–35 | Slapukai išsaugomi, tada atsijungiama |
| `tests/m4.spec.js` | 37–39 | Naujas HTTP kontekstas **tik su senu slapuku**, nukreipimai nesekami (`maxRedirects: 0`) |
| `tests/m4.spec.js` | 45–48 | Sėkmė: nukreipimas į prisijungimą arba 401/403, ir žymeklio atsakyme nėra |
| `tests/helpers.js` | 13–15 | „Remember Me“ nužymimas (Kanboard jį pažymi pagal nutylėjimą) |

> 🎙️ **Sakyti:** „10–14 eilutėse apibrėžtos dvi testinės reikšmės ir trys vaidmenys. Kiekvienam bandymui testas prisijungia ir pirmiausia, 24–27 eilutėse, patikrina kontrolinį atvejį: prieš atsijungimą išteklius pasiekiamas ir privati užduotis matoma. Tada 29–35 eilutėse išsaugo slapukus ir atsijungia. 37–39 eilutėse sukuriamas visiškai naujas HTTP kontekstas, kuriame yra tik senas slapukas, ir nukreipimai nesekami, kad matytume tikrą serverio atsakymą. 45–48 eilutėse sėkmės sąlyga: nukreipimas į prisijungimą arba 401 ar 403, ir privačios užduoties teksto atsakyme nėra. helpers.js 13–15 eilutėse nuimama „Remember Me“ varnelė: Kanboard ją pažymi pagal nutylėjimą, o mūsų metodika tikrina tik sesijos slapuką.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/M4.log` | 5–6 | `slapukai: KB_SID`, `po atsijungimo: 302 Location=/login žymeklis=false` |
| `evidence/M4.log` | 5–13 | 1 reikšmė (A lenta): `ok 1–3` – vadovas, narys, stebėtojas |
| `evidence/M4.log` | 14–22 | 2 reikšmė (A užduotis): `ok 4–6` |
| `evidence/M4.log` | 24 | `6 passed (6.1s)` |

> 🎙️ **Sakyti:** „Rezultatai yra faile M4.log. 5 eilutėje matyti, kad vienintelis sesijos slapukas yra KB_SID. 6 eilutėje – serverio atsakymas su senu slapuku po atsijungimo: 302, nukreipimas į /login, žymeklis neatskleistas. 5–13 eilutėse tas pats visiems trims vaidmenims A lentai, 14–22 eilutėse – A užduočiai. 24 eilutėje: praėjo visi 6 testai.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 8 lentelė | Visur „302, Location=/login“, „Ne“, „Pass“; 6/6 (100 %) |

> 🎙️ **Sakyti:** „Pirmoji reikšmė 3 iš 3, antroji 3 iš 3, iš viso 6 iš 6, šimtas procentų. K4 ir OWASP ASVS V3.3.1 įvykdyti: atsijungus sesija serveryje tikrai panaikinama, ir senas slapukas nebeleidžia matyti duomenų. Rekomendacija: „Remember Me“ neturėtų būti pažymėtas pagal nutylėjimą, nes studentai dažnai jungiasi bendruose universiteto kompiuteriuose. Taip pat verta patikrinti sesijos galiojimo pabaigą po neveiklumo.“

---

## 3. Povilas Nariūnas

### Video 5: M5 Laiko elgsena (`M5_LaikoElgsena_Nariunas.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M5 | Riba K5: p95 ≤ 1 000 ms, klaidų ≤ 1 %, ≥ 1 000 operacijų |

> 🎙️ **Sakyti:** „Esu Povilas Nariūnas. Šiame įraše pristatau našumo efektyvumo sub-charakteristikos laiko elgsenos matavimą, rodiklis M5: kiek laiko užtrunka užduoties sukūrimas per JSON-RPC API esant apkrovai. Įrankis – Grafana k6. Pirmoji testinė reikšmė – 10 virtualių naudotojų, trys serijos, antroji – 25 naudotojai, viena serija. KD1 riba K5: p95 ne daugiau kaip 1000 milisekundžių, klaidų ne daugiau kaip vienas procentas ir bent 1000 operacijų serijoje.“

#### 2. Testo kodas

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `k6/m5_createTask.js` | 16–19 | 60 s apšilimas (nevertinamas) + 300 s matavimas |
| `k6/m5_createTask.js` | 20–24 | Ribos (thresholds) = KD1 K5: `p(95)<=1000`, `rate<=0.01`, `count>=1000` |
| `k6/m5_createTask.js` | 35–37 | `createTask` užklausa |
| `k6/m5_createTask.js` | 38–47 | **42**: klaida, jei atsakyme yra `error` arba nėra užduoties ID – net kai HTTP 200 |
| `k6/m5_createTask.js` | 48 | 1 s pauzė po kiekvienos operacijos |
| `k6/p95_kd1.py` | 17–19 | p95 pagal KD1: `ceil(0,95 × n)`-asis elementas |

> 🎙️ **Sakyti:** „16–19 eilutėse – du etapai: 60 sekundžių apšilimas, kurio rezultatai neskaičiuojami, ir 300 sekundžių matavimas. 20–24 eilutėse KD1 ribos aprašytos kaip k6 thresholds, todėl k6 pats pažymi, ar kriterijus įvykdytas. Svarbiausia – 42 eilutė: klaida skaičiuojama ne tik pagal HTTP būseną, bet ir tada, kai atsakyme yra JSON-RPC error laukas arba nėra sukurtos užduoties ID. Kiekvienas virtualus naudotojas po operacijos daro vienos sekundės pauzę, 48 eilutė. p95 ataskaitai perskaičiuotas atskiru skriptu p95_kd1.py pagal KD1 taisyklę, 17–19 eilutės.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/m5_10vu_s1.log` | 1459–1468 | THRESHOLDS: `✓ p(95)=26.72ms`, `✓ count=2940`, **`✗ 'rate<=0.01' rate=1.97%`** |
| `evidence/m5_10vu_s2.log` | 1459–1468 | `✓ p(95)=55.01ms`, `✓ count=2928`, **`✗ rate=2.39%`** |
| `evidence/m5_10vu_s3.log` | 1463–1472 | `✓ p(95)=23.71ms`, `✓ count=2950`, **`✗ rate=1.89%`** (k6 apkarpo; ataskaitoje 1,90 %) |
| `evidence/m5_25vu_s1.log` | 1463–1472 | `✓ p(95)=57.72ms`, `✓ count=7309`, **`✗ rate=5.24%`** |
| `evidence/m5_10vu_s1_p95kd1.txt` (ir `_s2`, `_s3`, `m5_25vu_s1_`) | 1 | `p95(KD1)=27 ms` / `56` / `24` / `58 ms` |
| `evidence/m5_25vu_s1_dockerstats.txt` | bet kuri | `38.98%;30.07MiB / 2GiB` – CPU ir RAM esant 25 VU |
| `evidence/m5_klaidos_demo.txt` | 2–4 | `HTTP būsenos: {200: 500}`, `JSON-RPC klaidų: 36 (7.2 %)`, **`database is locked`** |

> 🎙️ **Sakyti:** „Kiekvienos serijos k6 suvestinė yra žurnalo pabaigoje. Pirmosios serijos su 10 naudotojų THRESHOLDS bloke, 1459–1468 eilutėse: p95 26,7 milisekundės ir 2940 operacijų – žalios varnelės, bet klaidų dalis 1,97 procento pažymėta raudonu kryžiumi. Antroji ir trečioji serijos panašios: klaidų 2,39 ir 1,90 procento. Su 25 naudotojais: p95 57,7 milisekundės, 7309 operacijos, bet klaidų 5,24 procento. p95 pagal KD1 taisyklę – 27, 56, 24 ir 58 milisekundės. Kokios tai klaidos? Faile m5_klaidos_demo.txt matyti atskiro bandymo rezultatas: visos 500 užklausų grąžino HTTP 200, bet 36 iš jų turėjo JSON-RPC klaidą „database is locked“.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 9 lentelė ir pastraipa „Klaidų priežastis“ | p95 ≤ 58 ms, bet klaidos 1,90–5,24 %; visur „Ne“ |

> 🎙️ **Sakyti:** „Atsako laikas puikus: visi p95 iki 60 milisekundžių, tai „akimirksniu“ zona pagal Nielsen Norman Group. Operacijų skaičius taip pat viršija 1000. Tačiau K5 neįvykdytas nė vienoje serijoje dėl klaidų dalies. Priežastis: Kanboard naudoja SQLite, kuri vienu metu leidžia tik vieną rašymą, o užklausa nelaukia užrakto ir iš karto grąžina klaidą. Kadangi HTTP būsena yra 200, šių klaidų nematyti nei serverio žurnale, nei įprastoje stebėsenoje. Padidinus apkrovą 2,5 karto, klaidų padaugėjo apie 2,4 karto. Tai svarbiausias mūsų radinys, DEF-M5-01. Rekomenduojame naudoti MySQL arba PostgreSQL, arba bent nustatyti SQLite busy_timeout ir WAL režimą, o API klientuose kartoti nepavykusias užklausas.“

---

### Video 6: M6 Pajėgumas (`M6_Pajegumas_Nariunas.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M6 | Riba K6: p95 ≤ 2 000 ms, 0 klaidų |

> 🎙️ **Sakyti:** „Šiame įraše pristatau pajėgumo matavimą, rodiklis M6: per kiek laiko parengiama projekto lenta, priklausomai nuo užduočių kiekio joje. Kanboard rodo visas atviras užduotis be puslapiavimo, todėl lentos dydis tiesiogiai veikia įkėlimo laiką. Pirmoji testinė reikšmė – 200 užduočių, tai KD1 apimtis, trys serijos. Antroji – 500 užduočių, 2,5 karto daugiau. KD1 riba K6: p95 ne daugiau kaip 2 sekundės ir nė vienos įkėlimo klaidos.“

#### 2. Testo kodas

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `tests/m6.spec.js` | 10–11 | 5 apšilimo + 30 matavimų |
| `tests/m6.spec.js` | 25–33 | Laikas nuo navigacijos pradžios, kol matomi 3 stulpeliai ir visos N kortelių |
| `tests/m6.spec.js` | 35 | Įkėlimo klaida: ne 200, ne tiek kortelių arba JavaScript klaida |
| `tests/m6.spec.js` | 42–44 | p95 = 29-oji iš 30 (KD1 taisyklė), mediana |
| `tests/m6.spec.js` | 54–55 | Sėkmė: 0 klaidų ir p95 ≤ 2 000 ms |

> 🎙️ **Sakyti:** „Testas prisijungia kaip vadovas ir 35 kartus atveria lentą: 10–11 eilutėse matyti, kad pirmi 5 kartai yra apšilimas, tada 30 matavimų. 25–33 eilutėse laikas matuojamas nuo navigacijos pradžios iki momento, kai matomi visi trys stulpeliai ir visos užduočių kortelės. 35 eilutėje įkėlimo klaidos apibrėžimas: ne 200 būsena, netinkamas kortelių skaičius arba JavaScript klaida. 43 eilutėje p95 apskaičiuojamas pagal KD1 taisyklę – tai 29-oji reikšmė iš 30 išrikiuotų.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/M6_200_s1.log` | 5 | `N=200 serija=1 mediana=553.5 ms p95=586 ms maks=598 ms klaidų=0` |
| `evidence/M6_200_s2.log` | 5 | `mediana=549.5 ms p95=599 ms maks=605 ms klaidų=0` |
| `evidence/M6_200_s3.log` | 5 | `mediana=559 ms p95=595 ms maks=619 ms klaidų=0` |
| `evidence/M6_500_s1.log` | 5 | `N=500 serija=1 mediana=1415 ms p95=1560 ms maks=1602 ms klaidų=0` |
| `evidence/m6_500_s1.csv` | 1–31 | Visi 30 matavimų: `run,ms,status,cards,error` – visur `200`, `500`, `false` |

> 🎙️ **Sakyti:** „Kiekvienos serijos suvestinė yra žurnalo 5 eilutėje. Su 200 užduočių trys serijos: p95 586, 599 ir 595 milisekundės, mediana apie 550, klaidų nulis. Su 500 užduočių: mediana 1415, p95 1560 milisekundžių, klaidų taip pat nulis. CSV faile matyti visi 30 matavimų: kiekvieną kartą būsena 200, kortelių 500, klaidų nėra.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 10 lentelė | Visos 4 serijos „Taip“; augimas 2,6 karto |

> 🎙️ **Sakyti:** „K6 įvykdytas abiem reikšmėmis. Padidinus užduočių skaičių 2,5 karto, p95 išaugo 2,6 karto, tai yra maždaug tiesiškai, apie 3 milisekundes vienai užduočiai. Tokiu tempu 2 sekundžių riba būtų pasiekta maždaug ties 640 užduočių. Su 200 užduočių rezervas didelis – lenta daugiau nei tris kartus greitesnė už ribą, o su 500 lieka tik apie 22 procentai. Rekomenduojame uždaryti atliktas užduotis, didelius projektus skaidyti į swimlanes ir nustatyti stulpelių WIP limitus.“

---

## 4. David Gukasian

M7 ir M8 – naudotojų bandymai, todėl „kodo“ dalyje rodomas matavimo įrankis (laikmatis `timer.html`) ir užduočių kortelė, o rezultatų dalyje – protokolas. **Rezultatų dar nėra**: laužtinius skliaustus `[X]` užpildyti po bandymų su 5 dalyviais (instrukcijų 5 skyrius). Laikmačio CSV po kiekvieno dalyvio išsaugoti į `evidence/m7m8_laikmatis.csv`, protokolą – į `evidence/m7m8_protokolas.xlsx`, kad būtų ką rodyti video.

### Video 7: M7 Išmokstamumas (`M7_Ismokstamumas_Gukasian.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M7; `KD2_matavimu_instrukcijos.md` 5 skyrius – užduočių kortelė | U1–U4, riba K7: ≥ 18/20 |

> 🎙️ **Sakyti:** „Esu David Gukasian. Šiame įraše pristatau sąveikos gebos sub-charakteristikos išmokstamumo matavimą, rodiklis M7: kokią dalį užduočių naujas naudotojas pirmą kartą atlieka savarankiškai, be pagalbos ir per 300 sekundžių. Dalyvavo 5 studentai, anksčiau nenaudoję Kanboard, pažymėti D1–D5. Kiekvienas atliko 4 užduotis: sukurti užduotį, priskirti ją nariui, perkelti į kitą stulpelį ir pakeisti aprašymą. Pirmoji testinė reikšmė – kūrimas ir priskyrimas, U1 ir U2, dešimt bandymų; antroji – perkėlimas ir redagavimas, U3 ir U4, dar dešimt. KD1 riba – bent 18 iš 20.“

#### 2. Matavimo įrankis

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `timer.html` | 22–25 | Mygtukai: Pradžia, U1–U4 atlikta, Pagalba, Nesėkmė (300 s) |
| `timer.html` | 34–40 | `record`: **36** – laikas iš `performance.now()` (monotoniškas laikmatis) |
| `timer.html` | 30 | CSV laukas protokolui: `dalyvis,bandymas,ivykis,laikas_s` |
| `KD2_matavimu_instrukcijos.md` | 5 skyrius „Skaičiavimas“ | ✓ = atlikta be pagalbos per 300 s; skaičiuojamas tik 1 bandymas |

> 🎙️ **Sakyti:** „Laikui matuoti naudojome šį laikmatį. 22–25 eilutėse – mygtukai: stebėtojas spaudžia Pradžia, kai dalyvis pradeda, ir U1–U4, kai jis baigia kiekvieną užduotį. Jei dalyvis paprašo pagalbos, spaudžiama Pagalba, ir ta užduotis laikoma nesavarankiška. 36 eilutėje matyti, kad laikas imamas iš performance.now – monotoniško naršyklės laikmačio, kurio nepaveikia sistemos laikrodžio pakeitimai. Visi įvykiai iš karto įrašomi į CSV, 30 eilutė. Užduotis laikoma atlikta tik tada, kai rezultatas sistemoje teisingas: tinkamas stulpelis, narys ir aprašymas.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/m7m8_laikmatis.csv` | eilutės su `bandymas = 1` | Kiekvieno dalyvio įvykiai `u1`–`u4`, `help` (pagalba), `nesekme` |
| `evidence/m7m8_protokolas.xlsx` / ataskaitos 11 lentelė | D1–D5 | ✓/✗ kiekvienai užduočiai, pagalbos prašymai |

> 🎙️ **Sakyti:** „Laikmačio faile matyti kiekvieno dalyvio pirmojo bandymo įvykiai. [Pvz.: dalyvis D_ užduotį U2 atliko tik po pagalbos – matyti įvykis help.] Protokole, 11 lentelėje, pažymėta, kurias užduotis kiekvienas dalyvis atliko savarankiškai. Pirmoji reikšmė, kūrimas ir priskyrimas: [X] iš 10. Antroji reikšmė, perkėlimas ir redagavimas: [X] iš 10.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 11 lentelė (eilutė „Iš viso“) | [X]/20, [X] %, atitinka / neatitinka |

> 🎙️ **Sakyti:** „Iš viso [X] iš 20, [X] procentų. K7 [įvykdytas / neįvykdytas]. Sunkiausia buvo [užduotis], nes [priežastis, pvz., priskyrimas paslėptas užduoties meniu]. 5 dalyvių pakanka dažniausioms sąsajos problemoms aptikti, bet ne statistinei išvadai apie visus naudotojus. Rekomenduojame [pvz., trumpą pirmųjų žingsnių gidą komandai ir lietuvišką sąsajos kalbą].“

---

### Video 8: M8 Valdomumas (`M8_Valdomumas_Gukasian.mp4`)

#### 1. Kas matuota

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 1 lentelė, eilutė M8 | Riba K8: mediana ≤ 120 s |

> 🎙️ **Sakyti:** „Šiame įraše pristatau valdomumo matavimą, rodiklis M8: per kiek laiko atliekamas visas keturių užduočių scenarijus, nuo pradžios iki teisingo galutinio rezultato. Nesėkmės atveju priskiriama 300 sekundžių. Pirmoji testinė reikšmė – pirmasis bandymas, antroji – pakartotinis bandymas po 10 minučių pertraukos su kitais duomenimis. KD1 riba – mediana ne daugiau kaip 120 sekundžių.“

#### 2. Matavimo įrankis

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `timer.html` | 19 | Bandymo pasirinkimas: 1 arba 2 |
| `timer.html` | 36 | Laikas nuo Pradžios (`performance.now()`) |
| `timer.html` | 47 | Paspaudus U4 laikmatis sustoja – tai scenarijaus laikas |
| `KD2_matavimu_instrukcijos.md` | 5 skyrius, užduočių kortelė | 1 ir 2 bandymo užduotys skiriasi (pavadinimas, narys, stulpelis) |

> 🎙️ **Sakyti:** „Matuojama tuo pačiu laikmačiu. 19 eilutėje pasirenkamas bandymo numeris, 36 eilutėje laikas skaičiuojamas nuo Pradžios, o 47 eilutėje matyti, kad paspaudus U4 laikmatis sustoja: tai ir yra viso scenarijaus laikas. Antrame bandyme dalyviai atliko tą patį scenarijų su kitais duomenimis – kitu pavadinimu, nariu ir stulpeliu – kad matuotume įgūdį, o ne įsimintus veiksmus.“

#### 3. Rezultatai

| Failas | Eilutės | Ką pabrėžti |
|---|---|---|
| `evidence/m7m8_laikmatis.csv` | eilutės su `ivykis = u4` | `laikas_s` kiekvienam dalyviui, 1 ir 2 bandymas |
| `evidence/m7m8_protokolas.xlsx` / ataskaitos 12 lentelė | D1–D5, Mediana | Laikai, pokytis % |

> 🎙️ **Sakyti:** „Laikmačio faile kiekvieno dalyvio scenarijaus laikas yra eilutėje su įvykiu u4. Pavyzdžiui, dalyvis [D_] pirmą kartą užtruko [X] sekundžių, o antrą – [X] sekundžių. 12 lentelėje surašyti visų penkių dalyvių laikai. Mediana – trečioji iš penkių išrikiuotų reikšmių: pirmojo bandymo [X] sekundžių, antrojo – [X] sekundžių.“

#### 4. Rezultatų apžvalga

| Ekrane | Ką pabrėžti |
|---|---|
| Ataskaitos 12 lentelė (eilutės „Mediana“ ir „Atitinka“) | Medianos, pokytis %, atitinka / neatitinka |

> 🎙️ **Sakyti:** „K8 [įvykdytas / neįvykdytas]. Antrą kartą scenarijus atliktas [X] procentų greičiau. [Didelis sutrumpėjimas rodo, kad sunkumai kyla tik pirmą kartą ir juos sumažina trumpas gidas / mažas sutrumpėjimas rodo, kad patys sąsajos veiksmai reikalauja daug paspaudimų.] Šis laikas neapima serverio greičio, kuris matuotas M5 ir M6. Rekomenduojame [pvz., greitąjį užduoties kūrimą stulpelio antraštėje ir priskyrimą jau kūrimo formoje].“

---

## 5. Po įrašymo

1. Pervadinti failus pagal ataskaitos 13 lentelę, įkelti į dėstytojos nurodytą saugyklą, nuorodą įrašyti ataskaitos 9 skyriuje.
2. Peržiūrėti video: ar paaiškinta, kas matuota, ar parodytas kodas ir abiejų reikšmių rezultatai, ar yra palyginimas su KD1 riba ir išvada.
