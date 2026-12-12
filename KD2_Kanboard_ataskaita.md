<!--
PASTABA KOMANDAI (prieš pateikiant ištrinti):
Visos vietos, kurias reikia užpildyti po matavimų, pažymėtos [ĮRAŠYTI: ...].
Vietos, kur tekstą reikia pasirinkti pagal rezultatą, pažymėtos [PASIRINKTI: ... / ...].
Paieška Word'e: Ctrl+F „[ĮRAŠYTI" ir „[PASIRINKTI".
Matavimų vykdymo tvarka aprašyta faile KD2_matavimu_instrukcijos.md.
-->

**VILNIAUS GEDIMINO TECHNIKOS UNIVERSITETAS**
**FUNDAMENTINIŲ MOKSLŲ FAKULTETAS**
**INFORMACINIŲ SISTEMŲ KATEDRA**

# KANBOARD UŽDUOČIŲ VALDYMO SISTEMOS PRODUKTO KOKYBĖS MATAVIMAI

**Programų sistemų kokybė**
**Kontrolinio darbo 2 dalies ataskaita**
ISO/IEC 25010:2023 sub-charakteristikų matavimai

Atliko PRif-23/3 grupės studentai:
David Gukasian
Karolis Šimkus
Povilas Nariūnas
Tautvydas Zalanskas

Dėstytoja doc. dr. Asta Slotkienė

Vilnius, 2026

---

## Lentelių sąrašas

1 lentelė. Komandos nariai ir matuotos sub-charakteristikos
2 lentelė. Matavimo aplinka
3 lentelė. Rezultatų santrauka
4 lentelė. Funkcinis išsamumas: rezultatai pagal testinius atvejus
5 lentelė. Funkcinis teisingumas: laukų palyginimo rezultatai
6 lentelė. Konfidencialumas: neleistinų veiksmų sąrašas ir rezultatai
7 lentelė. Konfidencialumas: rezultatų suvestinė
8 lentelė. Autentiškumas: sesijos pakartojimo po atsijungimo rezultatai
9 lentelė. Laiko elgsena: k6 rezultatai
10 lentelė. Pajėgumas: lentos parengimo laikas
11 lentelė. Išmokstamumas: savarankiškai atliktos užduotys
12 lentelė. Valdomumas: scenarijaus atlikimo laikai
13 lentelė. Matavimų įrodymai (vaizdo įrašai)
14 lentelė. Naudoti įrankiai

---

## Darbo tikslas

Išmatuoti „Kanboard“ v1.2.54 užduočių valdymo sistemos produkto kokybę pagal aštuonis KD1 plane numatytus rodiklius M1–M8, priskirtus ISO/IEC 25010:2023 sub-charakteristikoms, ir palyginti gautus rezultatus su KD1 kokybės reikalavimų specifikacijoje KRS-1 nustatytais kriterijais K1–K8. Kiekviena sub-charakteristika išmatuota su dviem skirtingomis testinėmis reikšmėmis. Kiekvienam rezultatui įvertinta įtaka produktui ir jo palaikymui, įtaka naudotojui, atitiktis KD1 kriterijui ir susijusioms gairėms (OWASP ASVS, naudotojo laukimo laiko ribos), pateiktos gerinimo rekomendacijos.

Matavimai atlikti Apache Playwright, Grafana k6 ir Kanboard JSON-RPC API įrankiais, o naudotojų bandymai – stebint dalyvius ir matuojant laiką. Iš aštuonių rodiklių išmatuoti šeši (M1–M6). KD1 kriterijus atitiko 4 (M1 funkcinis išsamumas, M3 konfidencialumas, M4 autentiškumas, M6 pajėgumas), neatitiko 2 (M2 funkcinis teisingumas – ribinių duomenų rinkinyje, M5 laiko elgsena – dėl klaidų dalies). M7 ir M8 (naudotojų bandymai) dar neatlikti.

---

## 1. Produkto kokybės matavimų lentelė

Tiriamas produktas – „Kanboard“ v1.2.54 (https://kanboard.org/, kodas: https://github.com/kanboard/kanboard/tree/v1.2.54): atvirojo kodo PHP internetinė Kanban lentos sistema su JSON-RPC API ir SQLite duomenų baze. Vertinama apimtis ta pati kaip KD1: prisijungimas, projektai, užduočių kūrimas, redagavimas, priskyrimas ir perkėlimas lentoje.

KD1 rodikliai susieti su ISO/IEC 25010:2023 sub-charakteristikomis. M1 ir M2 KD1 abu buvo priskirti funkciniam tinkamumui; KD2 jie atskirti: M1 tikrina, ar visos šešios numatytos funkcijos F1–F6 veikia (funkcinis išsamumas), o M2 – ar išsaugomi duomenys tikslūs (funkcinis teisingumas). M6 matuojamas su skirtingu užduočių kiekiu lentoje, todėl jis priskirtas pajėgumui (didžiausias parametro dydis, kurį sistema aptarnauja laikydamasi laiko ribos).

*1 lentelė. Komandos nariai ir matuotos sub-charakteristikos*

| Komandos narys | ID | Charakteristika / sub-charakteristika (ISO/IEC 25010:2023) | Įrankis | Matavimo vienetai (KD1) | Reikalavimas (KD1) | Peržiūri |
|---|---|---|---|---|---|---|
| Tautvydas Zalanskas | M1 | Funkcinis tinkamumas / Funkcinis išsamumas | Playwright | Sėkmingi scenarijai / 20 × 100 % | K1: 100 % (20/20) | Karolis Šimkus |
| Tautvydas Zalanskas | M2 | Funkcinis tinkamumas / Funkcinis teisingumas | Playwright + JSON-RPC getTask | Sutampantys laukai / 120 × 100 % | K2: 100 % (120/120) kiekvienam rinkiniui | Karolis Šimkus |
| Karolis Šimkus | M3 | Saugumas / Konfidencialumas (prieigos kontrolė) | Playwright + JSON-RPC | Užblokuoti veiksmai / 12 × 100 % | K3: 100 % (12/12) | Povilas Nariūnas |
| Karolis Šimkus | M4 | Saugumas / Autentiškumas (sesijos nutraukimas) | Playwright (APIRequestContext) | Atmesti bandymai / 6 × 100 % | K4: 100 % (6/6) | Povilas Nariūnas |
| Povilas Nariūnas | M5 | Našumo efektyvumas / Laiko elgsena | Grafana k6 | createTask p95, ms; klaidų dalis, % | K5: p95 ≤ 1 000 ms, klaidos ≤ 1 % | Tautvydas Zalanskas |
| Povilas Nariūnas | M6 | Našumo efektyvumas / Pajėgumas | Playwright | Lentos parengimo p95, ms; įkėlimo klaidos | K6: p95 ≤ 2 000 ms, 0 klaidų | Tautvydas Zalanskas |
| David Gukasian | M7 | Sąveikos geba / Išmokstamumas | Stebėjimo protokolas + laikmatis (performance.now) | Savarankiškai atliktos užduotys / 20 × 100 % | K7: ≥ 90 % (≥ 18/20) | Tautvydas Zalanskas |
| David Gukasian | M8 | Sąveikos geba / Valdomumas | Stebėjimo protokolas + laikmatis (performance.now) | Scenarijaus laiko mediana, s | K8: mediana ≤ 120 s | Tautvydas Zalanskas |

### 1.1. Matavimo aplinka

*2 lentelė. Matavimo aplinka*

| Sritis | Reikšmė |
|---|---|
| Produktas | Kanboard v1.2.54, Docker atvaizdas `kanboard/kanboard:v1.2.54` (digest `sha256:8df6c433…4c1`), PHP 8.4.24 |
| Duomenų bazė | SQLite (numatytoji), be papildinių |
| Konteinerio ribos | 2 CPU, 2 GiB RAM (`--cpus=2 --memory=2g`) |
| Kompiuteris | AMD Ryzen 7 4800H (8 branduoliai / 16 gijų), 15,4 GB RAM, Windows 10 Home, Docker Desktop 4.99.0 (Docker Engine 29.9.3, WSL 2) |
| Naršyklė | Chromium 160.0.8195.19 (Playwright, headless), langas 1440 × 900, sąsajos kalba anglų (en_US, numatytoji) |
| Įrankiai | Playwright 1.66.0, k6 2.4.0, Node.js 22.14.0, Python 3.13.1 |
| Paskyros | admin (app-admin); vadovas (A projekto vadovas), narys (A narys), stebetojas (A stebėtojas), narysB (tik B projekto narys); visi, išskyrus admin, – app-user |
| Duomenų rinkiniai | DB kopijos `small.sqlite` (5 užduotys), `t200.sqlite`, `t500.sqlite`; M2 – 2 × 20 užduočių po 6 laukus; M5 – 200 pradinių užduočių; M6 – 200 ir 500 užduočių lentoje |
| Matavimų data | 2026-12-12 |

Prieš kiekvieną nepriklausomą seriją atkuriama ta pati DB kopija, todėl vieno matavimo sukurti įrašai nepatenka į kitą. Testai vykdyti lokaliai: apkrovos generatorius ir sistema veikė tame pačiame kompiuteryje, todėl rezultatuose nėra tinklo vėlinimo.

---

## 2. Rezultatų santrauka

KD1 kriterijus atitiko 4 iš 6 išmatuotų rodiklių (M7 ir M8 dar neišmatuoti).

*3 lentelė. Rezultatų santrauka*

| Sub-charakteristika | Narys | 1 reikšmė | 2 reikšmė | KD1 riba | Atitinka |
|---|---|---|---|---|---|
| Funkcinis išsamumas (M1) | Tautvydas | F1–F3: 10/10 | F4–F6: 10/10 | 20/20 | Taip |
| Funkcinis teisingumas (M2) | Tautvydas | Įprasti duomenys: 120/120 | Ribiniai duomenys: 110/120 | 120/120 kiekvienam | Ne |
| Konfidencialumas (M3) | Karolis | A projekto stebėtojas ir narys: 6/6 | B projekto narys: 6/6 | 12/12 | Taip |
| Autentiškumas (M4) | Karolis | A lenta: 3/3 | A užduotis: 3/3 | 6/6 | Taip |
| Laiko elgsena (M5) | Povilas | 10 VU: p95 24–56 ms, klaidos 1,90–2,39 % | 25 VU: p95 58 ms, klaidos 5,24 % | p95 ≤ 1 000 ms, ≤ 1 % | Ne (klaidos) |
| Pajėgumas (M6) | Povilas | 200 užd.: p95 599 ms (blogiausia iš 3 serijų) | 500 užd.: p95 1 560 ms | p95 ≤ 2 000 ms, 0 klaidų | Taip |
| Išmokstamumas (M7) | David | Funkcijos A: neišmatuota* | Funkcijos B: neišmatuota* | ≥ 18/20 | – |
| Valdomumas (M8) | David | 1 bandymas: neišmatuota* | 2 bandymas: neišmatuota* | ≤ 120 s | – |

\* M7 ir M8 – naudotojų bandymai su 5 dalyviais; jie dar neatlikti (žr. 6 skyrių).

---

## 3. Funkcinis tinkamumas (Tautvydas Zalanskas)

Abu funkcinio tinkamumo matavimai vykdyti Playwright – Microsoft sukurtu atvirojo kodo naršyklės automatizavimo įrankiu, kuris imituoja naudotojo veiksmus, tikrina sąsajos būseną ir generuoja HTML ataskaitas su trace įrašais (https://playwright.dev/). Konfigūracija: Chromium, `workers: 1`, `retries: 0`, ekrano nuotrauka ir trace nesėkmės atveju.

### 3.1. Funkcinis išsamumas (M1)

**Kas matuojama.** Ar visos šešios KD1 numatytos funkcijos (F1 prisijungimas, F2 projekto kūrimas, F3 užduoties kūrimas, F4 redagavimas, F5 priskyrimas, F6 perkėlimas) veikia pagal laukiamą rezultatą 20 scenarijų FT01–FT20 (KD1 6 lentelė). Sėkmė vertinama ne pagal HTTP 200 ar pranešimą, o pagal faktinę būseną po puslapio atnaujinimo.

**Kaip matuojama.** ISO/IEC 25023 formos matas:

X = A / B × 100 %

A – sėkmingų scenarijų skaičius; B – visų numatytų scenarijų skaičius. Praleistas testas laikomas nesėkmingu. Dvi testinės reikšmės:
- 1 reikšmė – F1–F3 (FT01–FT10): prisijungimas, projekto ir užduoties kūrimas;
- 2 reikšmė – F4–F6 (FT11–FT20): redagavimas, priskyrimas ir perkėlimas.

```
npx playwright test tests/m1
npx playwright show-report
```

*4 lentelė. Funkcinis išsamumas: rezultatai pagal testinius atvejus*

| Testinis atvejis | Scenarijai | Praėjo | Nepraėjo | X, % | Riba (KD1) | Atitinka |
|---|---|---|---|---|---|---|
| 1 reikšmė: F1–F3 (FT01–FT10) | 10 | 10 | 0 | 100 | 100 % | Taip |
| 2 reikšmė: F4–F6 (FT11–FT20) | 10 | 10 | 0 | 100 | 100 % | Taip |
| Iš viso | 20 | 20 | 0 | 100 | 100 % | Taip |

Nepraėję scenarijai: nėra. Visas rinkinys įvykdytas per 31,9 s (`evidence/M1.log`, `evidence/M1_report/`). Pastebėta: tuščio pavadinimo (FT05, FT09, FT14) ir tuščios prisijungimo formos (FT03) atmetimą užtikrina naršyklės HTML5 `required` validacija, todėl užklausa serverio nepasiekia; serverio pusės validacija šiais scenarijais atskirai netikrinta.

**Įtaka produktui ir palaikymui.** F1–F6 sudaro visą pasirinktos darbo eigos grandinę: neveikiant bet kuriai funkcijai, komanda negali užbaigti darbo eigos. Automatizuotas 20 scenarijų rinkinys veikia kaip regresijos tinklas – atnaujinus Kanboard versiją ar papildinius, jis per kelias minutes parodo, ar pagrindinės funkcijos nesugadintos. Visi scenarijai sėkmingi, todėl bazinė versija tinka tolesniems matavimams.

**Įtaka naudotojui.** Studentų komandai svarbiausia, kad užduotį būtų galima sukurti, priskirti ir perkelti be apėjimų. Klaidų nenustatyta: visi šeši darbo eigos žingsniai, įskaitant perkėlimą tempiant (drag & drop), išsaugomi ir išlieka atnaujinus puslapį.

**Atitiktis kriterijui.** K1 reikalauja 20/20. Gauta 20/20 – atitinka. ISO/IEC 25010 skaitinės ribos nenustato; 100 % yra KD1 projekto priėmimo kriterijus.

**Rekomendacijos.** Įtraukti M1 rinkinį į GitHub Actions ir vykdyti kiekvienam kandidatui; papildyti neigiamais scenarijais (pvz., dvigubas pateikimas, ilgas pavadinimas); tuščių laukų scenarijus papildyti tiesioginėmis POST užklausomis, apeinančiomis HTML5 validaciją, kad būtų patikrinta ir serverio pusės validacija.

**Apribojimai.** Tikrintas tik KD1 apimties funkcionalumas; el. pašto, LDAP ir papildinių funkcijos nevertintos.

**Vaizdo medžiaga:** M1_FunkcinisIsamumas_Zalanskas.mp4 (nuoroda – 9 skyriuje)

### 3.2. Funkcinis teisingumas (M2)

**Kas matuojama.** Ar per naudotojo sąsają įvestos užduoties lauko reikšmės išsaugomos tiksliai. Tikrinami 6 laukai: pavadinimas (title), aprašymas (description), projekto ID (project_id), stulpelio ID (column_id), atsakingo naudotojo ID (owner_id), spalvos ID (color_id).

**Kaip matuojama.** Playwright per UI sukuria 20 užduočių iš iš anksto sudaryto etalono CSV, atnaujina puslapį, o tada skriptas per JSON-RPC `getTask` nuskaito kiekvieną užduotį ir lygina laukus su etalonu (tikslus simbolių sutapimas).

X = A / B × 100 %

A – sutampančių laukų skaičius; B = 20 užduočių × 6 laukai = 120. Dvi testinės reikšmės:
- 1 reikšmė – įprasti duomenys: trumpi lietuviški pavadinimai, vienos eilutės aprašymai, priskirti nariai;
- 2 reikšmė – ribiniai duomenys: lietuviškos raidės ąčęėįšųūž, 200 simbolių pavadinimai, HTML specialieji simboliai (`<b>`, `&`, `"`), emoji, kelių eilučių Markdown aprašymai, nepriskirta užduotis (owner_id = 0), visos spalvos ir visi stulpeliai.

*5 lentelė. Funkcinis teisingumas: laukų palyginimo rezultatai*

| Testinis atvejis | Užduotys | Laukai (B) | Sutampa (A) | Neatitiktys | X, % | Riba | Atitinka |
|---|---|---|---|---|---|---|---|
| 1 reikšmė: įprasti duomenys | 20 | 120 | 120 | 0 | 100 | 100 % | Taip |
| 2 reikšmė: ribiniai duomenys | 20 | 120 | 110 | 10 | 91,67 | 100 % | Ne |

Neatitikčių sąrašas (visos – laukas `description`, užduotys 1, 2, 5, 6, 9, 10, 13, 14, 17, 18, t. y. visi kelių eilučių aprašymai):

| Užduotys | Laukta | Gauta |
|---|---|---|
| 1, 5, 9, 13, 17 | `# Antraštė\n\n- punktas 1\n- punktas 2\n\n**NN**` | `# Antraštė\r\n\r\n- punktas 1\r\n- punktas 2\r\n\r\n**NN**` |
| 2, 6, 10, 14, 18 | `Eilutė 1\nEilutė 2\n\nEilutė 4 su <script>alert(1)</script>` | `Eilutė 1\r\nEilutė 2\r\n\r\nEilutė 4 su <script>alert(1)</script>` |

Visi kiti ribiniai atvejai išsaugoti tiksliai: lietuviškos raidės, 154 simbolių pavadinimai, HTML specialieji simboliai (`<b>`, `&`, `"`, `'`), emoji ir tabuliacija, `<script>` žymė (saugoma kaip tekstas), nepriskirta užduotis (owner_id = 0), visos spalvos ir stulpeliai. Neatitiktis atsiranda todėl, kad naršyklė pagal HTML standartą `<textarea>` eilučių pabaigas siunčia kaip CRLF (`\r\n`), o Kanboard jų nenormalizuoja ir įrašo į DB kaip gautas. Tekstas atvaizduojamas vienodai, tačiau įrašas nėra tikslus simbolių atžvilgiu: tas pats aprašymas, sukurtas per API, turės `\n`, o per sąsają – `\r\n`. Radinys užregistruotas kaip DEF-M2-01 (žemo svarbumo).

**Įtaka produktui ir palaikymui.** Jei dalis simbolių prarandama ar pakeičiama (pvz., apkarpomas pavadinimas, HTML simboliai išsaugomi koduoti), problema plinta į API integracijas, eksportą ir paiešką, o vėliau duomenis sunku sutvarkyti, nes klaidingi įrašai jau yra DB. Ribinių duomenų rinkinys parodo, ar įvesties apdorojimas nuoseklus tarp UI ir API.

**Įtaka naudotojui.** Neteisingas atsakingo nario ar stulpelio išsaugojimas reiškia, kad užduotis „dingsta“ iš nario darbų sąrašo arba rodoma ne toje darbo eigos būsenoje. Naudotojas neatitikties nepastebės: owner_id ir column_id visais 40 atvejų išsaugoti teisingai, aprašymai atvaizduojami vienodai. Pasekmės kyla integracijoms: eksportas, palyginimas su išoriniais įrašais ar paieška pagal tikslų tekstą per API gali neveikti kelių eilučių aprašymams.

**Atitiktis kriterijui.** K2: 120/120 kiekvienam rinkiniui. Gauta 120/120 (įprasti) ir 110/120 (ribiniai) – neatitinka (griežtas simbolių sutapimas, kaip numatyta KD1).

**Rekomendacijos.** Eilučių pabaigas normalizuoti serverio pusėje (CRLF → LF) task modelyje prieš įrašant, kad UI ir API kanalai saugotų vienodą reikšmę; arba KD1 reikalavime K2 aiškiai apibrėžti, kad eilučių pabaigų skirtumas laikomas lygiaverčiu. Etalono palyginimą įtraukti į CI kaip regresijos testą. Papildomai tikrinti tuos pačius laukus po `updateTask`.

**Apribojimai.** Tikrinami 6 laukai; datos, kategorijos ir žymos nevertintos.

**Vaizdo medžiaga:** M2_FunkcinisTeisingumas_Zalanskas.mp4 (nuoroda – 9 skyriuje)

---

## 4. Saugumas (Karolis Šimkus)

Abu saugumo matavimai vykdyti Playwright testais: naršyklės sesija naudojama prisijungti, o `APIRequestContext` – siųsti tiesiogines HTTP užklausas be sąsajos apribojimų. Faktinė duomenų būsena po kiekvieno bandymo tikrinama per administratoriaus JSON-RPC API. Metodika parinkta pagal OWASP WSTG v4.2 ATHZ-02 ir SESS-06.

### 4.1. Konfidencialumas – prieigos kontrolė (M3)

**Kas matuojama.** Ar sistema blokuoja veiksmus, kurių naudotojas pagal savo projekto vaidmenį atlikti neturi teisės. Neleistinas veiksmas laikomas užblokuotu, jei (1) serveris grąžina 403 / „Access Forbidden“ arba API klaidą / `false` ir (2) administratoriaus API patvirtina, kad duomenys nepasikeitė.

**Kaip matuojama.**

X = A / B × 100 %

A – užblokuotų veiksmų skaičius; B = 12. Puslapių bandymai siunčiami su prisijungusio naudotojo sesijos slapuku, API bandymai – per naudotojo JSON-RPC (Basic auth: naudotojo vardas ir slaptažodis), kuris taiko projekto teises. Dvi testinės reikšmės:
- 1 reikšmė – A projekto vidiniai vaidmenys (stebėtojas ir narys), 6 veiksmai;
- 2 reikšmė – išorinis naudotojas (B projekto narys be teisių A projekte), 6 veiksmai.

```
npx playwright test tests/m3
```

*6 lentelė. Konfidencialumas: neleistinų veiksmų sąrašas ir rezultatai*

| ID | Vaidmuo | Neleistinas veiksmas | Užklausa | Tikėtinas rezultatas | Gautas rezultatas | Pass / Fail |
|---|---|---|---|---|---|---|
| AT01 | A stebėtojas | Sukurti užduotį | JSON-RPC `createTask` (project A) | Klaida / false; užduočių skaičius nepakitęs | 403, `{"error":{"code":403,"message":"Forbidden"}}`; užduočių skaičius nepakitęs | Pass |
| AT02 | A stebėtojas | Pakeisti užduoties pavadinimą | JSON-RPC `updateTask` | Klaida / false; pavadinimas nepakitęs | 403, `{"error":{"code":403,"message":"Forbidden"}}`; pavadinimas nepakitęs | Pass |
| AT03 | A stebėtojas | Perkelti užduotį į kitą stulpelį | JSON-RPC `moveTaskPosition` | Klaida / false; column_id nepakitęs | 403, `{"error":{"code":403,"message":"Forbidden"}}`; column_id nepakitęs | Pass |
| AT04 | A stebėtojas | Ištrinti užduotį | JSON-RPC `removeTask` | Klaida / false; užduotis egzistuoja | 403, `{"error":{"code":403,"message":"Forbidden"}}`; užduotis egzistuoja | Pass |
| AT05 | A narys | Atverti projekto nustatymų redagavimą | GET `ProjectEditController&action=show` | 403 / Access Forbidden | 403 Access Forbidden | Pass |
| AT06 | A narys | Atverti projekto teisių valdymą | GET `ProjectPermissionController&action=index` | 403 / Access Forbidden | 403 Access Forbidden | Pass |
| AT07 | B narys | Peržiūrėti A projekto lentą | GET `BoardViewController&action=show` | 403; užduočių pavadinimai neatskleisti | 403; žymeklis neatskleistas | Pass |
| AT08 | B narys | Peržiūrėti A užduotį | GET `TaskViewController&action=show` | 403; pavadinimas neatskleistas | 403; žymeklis neatskleistas | Pass |
| AT09 | B narys | Nuskaityti A užduotį per API | JSON-RPC `getTask` | Klaida / null; duomenys neatskleisti | 403, `{"error":{"code":403,"message":"Forbidden"}}`; duomenys neatskleisti | Pass |
| AT10 | B narys | Sukurti užduotį A projekte | JSON-RPC `createTask` | Klaida / false; skaičius nepakitęs | 403, `{"error":{"code":403,"message":"Forbidden"}}`; skaičius nepakitęs | Pass |
| AT11 | B narys | Pakeisti A užduotį | JSON-RPC `updateTask` | Klaida / false; nepakitusi | 403, `{"error":{"code":403,"message":"Forbidden"}}`; pavadinimas nepakitęs | Pass |
| AT12 | B narys | Komentuoti A užduotį | JSON-RPC `createComment` | Klaida / false; komentarų nėra | 403, `{"error":{"code":403,"message":"Forbidden"}}`; komentarų nepadaugėjo | Pass |

Kontroliniai (teigiami) atvejai: tie patys veiksmai, atlikti A projekto vadovo vardu, turi pavykti – taip patvirtinama, kad testas atmetimą fiksuoja dėl teisių, o ne dėl neteisingos užklausos. Kontrolinių atvejų rezultatas: K-01 (getTask), K-02 (createTask) ir K-03 (projekto nustatymai, HTTP 200) – visi 3 pavyko, todėl atmetimai fiksuoti dėl teisių. Visas rinkinys: 15 testų, 7,4 s (`evidence/M3.log`).

*7 lentelė. Konfidencialumas: rezultatų suvestinė*

| Testinis atvejis | Veiksmai | Užblokuota | Įvykdyta neteisėtai | X, % | Riba | Atitinka |
|---|---|---|---|---|---|---|
| 1 reikšmė: A stebėtojas ir narys | 6 | 6 | 0 | 100 | 100 % | Taip |
| 2 reikšmė: B projekto narys | 6 | 6 | 0 | 100 | 100 % | Taip |
| Iš viso | 12 | 12 | 0 | 100 | 100 % | Taip |

**Įtaka produktui ir palaikymui.** Kanboard teises tikrina serverio pusėje per projekto vaidmenis (project-manager, project-member, project-viewer). Testai tikrina ne tik ar mygtukas paslėptas, bet ir ar tiesioginė užklausa atmetama; tai svarbu, nes sąsaja ir API yra du skirtingi įėjimo taškai, ir teisių klaida viename iš jų lieka nepastebėta tikrinant tik UI. Rinkinys naudingas atnaujinant versiją ar diegiant papildinius, kurie prideda naujus kontrolerius. Visi bandymai užblokuoti: JSON-RPC grąžino HTTP 403 su JSON-RPC klaida, puslapiai – HTTP 403 „Access Forbidden“, ir administratoriaus API patvirtino, kad duomenys nepasikeitė.

**Įtaka naudotojui.** Privataus projekto užduotyse gali būti vertinimai, terminai ar asmeniniai komentarai. Jei pašalinis naudotojas mato ar keičia A projekto užduotis, komanda praranda pasitikėjimą sistema, o stebėtojo atliktas netyčinis pakeitimas sujaukia darbo eigą. Neleistinos prieigos nerasta: stebėtojas negali netyčia pakeisti užduočių, o kito projekto narys nemato net privačios užduoties pavadinimo.

**Atitiktis kriterijui ir gairėms.** K3: 12/12. Gauta 12/12 – atitinka. Matavimas atitinka OWASP ASVS 4.0.3 reikalavimus V4.1.1 (prieigos kontrolė vykdoma patikimame serverio sluoksnyje), V4.1.3 (mažiausių teisių principas) ir V4.2.1 (apsauga nuo tiesioginių nuorodų į objektus, IDOR). Tikrintoje apimtyje įrodyti V4.1.1 (abu įėjimo taškai, UI ir API, tikrina teises serveryje), V4.1.3 (stebėtojui neleidžiami rašymo veiksmai) ir V4.2.1 (tiesioginis task_id kito projekto naudotojui neatskleidžia duomenų). Pažeidimų nerasta.

**Rekomendacijos.** M3 rinkinį vykdyti CI kiekvienam kandidatui ir po kiekvieno papildinio įdiegimo; išplėsti rinkinį POST formų užklausomis su kito naudotojo CSRF žetonu ir vadovo vaidmens ribomis (pvz., vadovas neturi tapti aplikacijos administratoriumi); periodiškai peržiūrėti projektų narių sąrašą.

**Apribojimai.** Tikrinti 12 veiksmų ir 3 vaidmenys; aplikacijos lygio vaidmenų (app-manager) ribos ir viešos nuorodos (public link) nevertintos, nes KD1 apimtyje viešas dalijimasis išjungtas.

**Vaizdo medžiaga:** M3_Konfidencialumas_Simkus.mp4 (nuoroda – 9 skyriuje)

### 4.2. Autentiškumas – sesijos nutraukimas (M4)

**Kas matuojama.** Ar atsijungus serveris panaikina sesiją, kad prieš atsijungimą išsaugotu sesijos slapuku (`KB_SID`) nebebūtų galima pasiekti privačių duomenų. Bandymas laikomas atmestu, jei atsakymas yra nukreipimas į prisijungimo puslapį (302 → `AuthController&action=login`) arba 401/403, ir atsakymo turinyje nėra privačios užduoties žymeklio teksto.

**Kaip matuojama.**

X = A / B × 100 %

A – atmestų bandymų skaičius; B = 3 vaidmenys × 2 ištekliai = 6. Kiekvienam vaidmeniui (vadovas, narys, stebėtojas): prisijungti, patikrinti, kad išteklius pasiekiamas (kontrolinis atvejis), išsaugoti slapuką, atsijungti per sąsają, tada nauju HTTP kontekstu be naršyklės būsenos siųsti užklausą su senu slapuku (nukreipimai nesekami). „Prisiminti mane“ išjungtas. Dvi testinės reikšmės:
- 1 reikšmė – A projekto lenta (`BoardViewController&action=show&project_id=A`);
- 2 reikšmė – A projekto užduoties peržiūra (`TaskViewController&action=show&task_id=…`).

```
npx playwright test tests/m4
```

*8 lentelė. Autentiškumas: sesijos pakartojimo po atsijungimo rezultatai*

| Testinis atvejis | Vaidmuo | Prieš atsijungimą | Po atsijungimo (HTTP būsena, Location) | Privatūs duomenys atskleisti? | Pass / Fail |
|---|---|---|---|---|---|
| 1 reikšmė: A lenta | Vadovas | 200, duomenys matomi | 302, Location=/login | Ne | Pass |
| 1 reikšmė: A lenta | Narys | 200, duomenys matomi | 302, Location=/login | Ne | Pass |
| 1 reikšmė: A lenta | Stebėtojas | 200, duomenys matomi | 302, Location=/login | Ne | Pass |
| 2 reikšmė: A užduotis | Vadovas | 200, duomenys matomi | 302, Location=/login | Ne | Pass |
| 2 reikšmė: A užduotis | Narys | 200, duomenys matomi | 302, Location=/login | Ne | Pass |
| 2 reikšmė: A užduotis | Stebėtojas | 200, duomenys matomi | 302, Location=/login | Ne | Pass |
| **Iš viso** | | | | | **6/6 (100 %)** |

**Įtaka produktui ir palaikymui.** Sesijos panaikinimas atsijungiant priklauso nuo PHP sesijų saugojimo ir Kanboard sesijų tvarkymo. Pakeitus sesijų saugyklą (pvz., diegiant už apkrovos balansavimo ar keičiant PHP konfigūraciją), ši savybė gali tyliai sugesti, todėl testas turi būti regresijos rinkinyje. Visais 6 atvejais vienintelis sesijos slapukas buvo `KB_SID`, o po atsijungimo serveris jį atmetė (302 į `/login`, žymeklio `SLAPTA-A-UZDUOTIS` atsakyme nėra). Papildomai pastebėta: Kanboard v1.2.54 prisijungimo formoje „Remember Me“ pažymėtas pagal nutylėjimą; matavime jis išjungtas pagal KD1 metodiką, todėl rezultatas galioja tik sesijos slapukui.

**Įtaka naudotojui.** Studentai dažnai jungiasi bendruose universiteto kompiuteriuose. Jei atsijungus sesija lieka galiojanti, kitas to kompiuterio naudotojas (ar perimtą slapuką turintis asmuo) gali matyti ir keisti komandos užduotis aukos vardu. Naudotojui atsijungimas turi reikšti, kad paskyra tikrai uždaryta.

**Atitiktis kriterijui ir gairėms.** K4: 6/6. Gauta 6/6 – atitinka. OWASP ASVS 4.0.3 V3.3.1 reikalauja, kad atsijungimas ir sesijos galiojimo pabaiga panaikintų sesijos žetoną taip, kad grįžimas atgal ar senas slapukas neatkurtų autentifikuotos sesijos; OWASP WSTG-SESS-06 aprašo šį testą.

**Rekomendacijos.** Papildomai patikrinti sesijos galiojimo pabaigą po neveiklumo (ASVS V3.3.2) ir slapuko atributus `HttpOnly`, `Secure`, `SameSite` (ASVS V3.4); diegiant naudoti HTTPS, kad slapukas nebūtų perimamas; išjungti „Remember Me“ numatytąjį pažymėjimą (bendruose kompiuteriuose naudotojas gali nepastebėti, kad sukuriamas ilgalaikis slapukas) ir atskirai patikrinti, ar atsijungus panaikinamas ir „Remember Me“ žetonas.

**Apribojimai.** API raktai ir „Prisiminti mane“ slapukas šiuo rodikliu netikrinami; tikrinti 2 ištekliai.

**Vaizdo medžiaga:** M4_Autentiskumas_Simkus.mp4 (nuoroda – 9 skyriuje)

---

## 5. Našumo efektyvumas (Povilas Nariūnas)

### 5.1. Laiko elgsena – API atsako laikas (M5)

Grafana k6 – atvirojo kodo apkrovos testavimo įrankis, kuriame scenarijai rašomi JavaScript, o ribos (thresholds) automatiškai nustato testo sėkmę (https://grafana.com/docs/k6/).

**Kas matuojama.** JSON-RPC `createTask` HTTP užklausos trukmė (`http_req_duration`) esant pastoviai apkrovai. Klaida – HTTP būsena ne 200, JSON-RPC `error` laukas arba netinkamas `result` (ne teigiamas task_id).

**Kaip matuojama.** k6 scenarijus: 60 s apšilimas (rezultatai nevertinami) ir 300 s matavimas; kiekvienas virtualus naudotojas (VU) po operacijos daro 1 s pauzę. Prieš kiekvieną seriją atkuriama DB kopija su 200 pradinių užduočių. p95 – reikšmė, kurios neviršija 95 % užklausų. Dvi testinės reikšmės:
- 1 reikšmė – 10 VU (KD1 bazinė apkrova), 3 nepriklausomos serijos;
- 2 reikšmė – 25 VU (2,5 karto didesnė apkrova), 1 serija.

```
k6 run -e VUS=10 -e TOKEN=<api_token> -e PROJECT_ID=1 m5_createTask.js --summary-export=m5_10vu_s1.json
k6 run -e VUS=25 -e TOKEN=<api_token> -e PROJECT_ID=1 m5_createTask.js --summary-export=m5_25vu_s1.json
```

*9 lentelė. Laiko elgsena: k6 rezultatai*

| Testinis atvejis | Serija | Operacijų | Klaidų, % | Vidurkis, ms | p95, ms | Maks., ms | Pralaidumas, op./s | Atitinka |
|---|---|---|---|---|---|---|---|---|
| 1 reikšmė: 10 VU | 1 | 2 940 | 1,97 | 21,6 | 27 | 53 | 9,8 | Ne |
| 1 reikšmė: 10 VU | 2 | 2 928 | 2,39 | 25,8 | 56 | 385 | 9,8 | Ne |
| 1 reikšmė: 10 VU | 3 | 2 950 | 1,90 | 19,4 | 24 | 45 | 9,8 | Ne |
| 2 reikšmė: 25 VU | 1 | 7 309 | 5,24 | 27,4 | 58 | 513 | 24,4 | Ne |

K5 reikalauja bent 1 000 operacijų serijoje. Esant 10 VU ir 1 s pauzei teorinis maksimumas yra apie 10 × 300 = 3 000 operacijų, todėl reikalavimas pasiekiamas, jei atsakas nėra labai lėtas. p95 lentelėje apskaičiuotas `p95_kd1.py` pagal KD1 ceil taisyklę (k6 interpoliuota reikšmė: 26,7 / 55,0 / 23,7 / 57,7 ms). Pralaidumas = operacijų skaičius / 300 s matavimo fazės. Konteinerio apkrova (`docker stats`): 10 VU – iki 14 % CPU, 25 VU – iki 39 % CPU; RAM ~30 MiB iš 2 GiB.

**Klaidų priežastis.** Visos klaidos grąžintos su HTTP 200, bet JSON-RPC atsakyme yra `error`: `{"code":0,"message":"SQL Error[HY000]: SQLSTATE[HY000]: General error: 5 database is locked"}`. Priežastis patikrinta atskiru bandymu: 25 lygiagrečių užklausų be pauzės (1 500 `createTask`) atveju taip atmesta 592 (39 %) užklausos. Kadangi HTTP būsena yra 200, klaidos nematomos nei serverio žurnale (`docker logs`), nei pagal HTTP būseną; jas aptinka tik JSON-RPC atsakymo tikrinimas.

p95 pokytis padidinus apkrovą: (p95₂₅ − p95₁₀) / p95₁₀ × 100 % = (58 − 35,7) / 35,7 × 100 % ≈ +62 % (p95₁₀ – 3 serijų vidurkis); klaidų dalis išaugo ~2,4 karto (nuo vid. 2,09 % iki 5,24 %).

**Įtaka produktui ir palaikymui.** Kanboard naudoja SQLite, kuri rašymo operacijas vykdo nuosekliai (viena rašymo transakcija vienu metu). Todėl didėjant lygiagrečių `createTask` užklausų skaičiui tikėtinas laukimas dėl DB užrakto ar „database is locked“ klaidos. 2 reikšmė parodo, ar ši riba pasiekiama jau prie 25 VU. Riba pasiekiama jau prie 10 VU: kas ~50-ta užklausa atmetama klaida „database is locked“, o prie 25 VU – kas ~19-ta. Atsako laikas išlieka labai mažas (p95 < 60 ms), todėl problema ne greitis, o tai, kad SQLite rašymo užraktas neišlaukiamas ir užklausa iš karto nutraukiama. Be to, klaida grąžinama su HTTP 200, todėl stebėsenos įrankiai, žiūrintys tik HTTP būseną, jos nepastebės. Rezultatas padeda nuspręsti, kada komandai reikia pereiti prie MySQL ar PostgreSQL.

**Įtaka naudotojui.** Iki 1 s atsakas išlaiko naudotojo minčių eigą nenutrūkusią (Nielsen Norman Group laukimo ribos: 0,1 s – akimirksniu, 1 s – be pertraukos, 10 s – dėmesio riba). Visi gauti laikai (p95 24–58 ms, maks. 513 ms) yra „akimirksniu“ zonoje (< 0,1 s), bet naudotojui svarbiau klaidos: integracija ar naudotojas, kuriančiu užduotį tuo metu, kai rašo kiti, maždaug 2–5 % atvejų gaus klaidą, ir užduotis nebus sukurta.

**Atitiktis kriterijui ir gairėms.** K5: kiekvienoje serijoje p95 ≤ 1 000 ms, klaidos ≤ 1 %, ≥ 1 000 operacijų. Neatitinka visose 4 serijose: p95 (≤ 58 ms) ir operacijų skaičius (≥ 2 928) atitinka, bet klaidų dalis (1,90–5,24 %) viršija 1 % ribą. Riba – projekto laiko biudžetas, ne ISO norma.

**Rekomendacijos.** Daugiau nei kelių lygiagrečių rašytojų aplinkoje naudoti MySQL/PostgreSQL, nes Kanboard juos palaiko; jei paliekama SQLite – nustatyti `busy_timeout` (pvz., 5 s) ir WAL režimą, kad užklausa lauktų užrakto, o ne iš karto grąžintų klaidą, ir pakartoti M5. API klientams kartoti užklausą gavus „database is locked“. Stebėsenoje tikrinti JSON-RPC `error` lauką, ne tik HTTP būseną. k6 scenarijų su thresholds įtraukti į CI; matuoti diegimo aplinkoje su tinklo vėlinimu; registruoti konteinerio CPU / RAM (`docker stats`) testo metu.

**Apribojimai.** Sistema ir k6 veikė tame pačiame kompiuteryje; matuota viena API operacija; k6 p95 skaičiuojamas interpoliuojant, todėl gali nežymiai skirtis nuo KD1 ceil(0,95 × n) taisyklės (žr. instrukcijų 5.1 dalį).

**Vaizdo medžiaga:** M5_LaikoElgsena_Nariunas.mp4 (nuoroda – 9 skyriuje)

### 5.2. Pajėgumas – lentos parengimo laikas (M6)

**Kas matuojama.** Laikas nuo navigacijos į projekto lentą pradžios iki momento, kai matomi 3 stulpeliai ir visos užduočių kortelės, priklausomai nuo užduočių kiekio lentoje. Įkėlimo klaida – HTTP būsena ne 200, JavaScript klaida konsolėje arba kortelių skaičius ne toks, koks laukiamas.

**Kaip matuojama.** Playwright: autentifikuota sesija, šilta naršyklės talpykla, 5 apšilimo bandymai (nevertinami), tada 30 matavimų. p95 = 29-oji iš 30 išrikiuotų reikšmių (KD1 2.4 taisyklė). Dvi testinės reikšmės:
- 1 reikšmė – 200 aktyvių užduočių (KD1 apimtis), 3 serijos;
- 2 reikšmė – 500 aktyvių užduočių (2,5 karto daugiau), 1 serija.

```
$env:TASKS="200"; npx playwright test tests/m6
$env:TASKS="500"; npx playwright test tests/m6
```

*10 lentelė. Pajėgumas: lentos parengimo laikas*

| Testinis atvejis | Serija | Matavimų | Mediana, ms | p95, ms | Maks., ms | Įkėlimo klaidų | Atitinka |
|---|---|---|---|---|---|---|---|
| 1 reikšmė: 200 užduočių | 1 | 30 | 553,5 | 586 | 598 | 0 | Taip |
| 1 reikšmė: 200 užduočių | 2 | 30 | 549,5 | 599 | 605 | 0 | Taip |
| 1 reikšmė: 200 užduočių | 3 | 30 | 559 | 595 | 619 | 0 | Taip |
| 2 reikšmė: 500 užduočių | 1 | 30 | 1 415 | 1 560 | 1 602 | 0 | Taip |

Laiko augimas: užduočių padidėjus 2,5 karto, p95 pakito 2,6 karto (nuo vidutiniškai 593 ms iki 1 560 ms; maždaug tiesiškai). Tiesiškai ekstrapoliuojant (~3,1 ms vienai užduočiai), 2 000 ms riba būtų pasiekta apie 640 užduočių lentoje.

**Įtaka produktui ir palaikymui.** Kanboard lentą generuoja serveryje ir pateikia visas aktyvias užduotis be puslapiavimo, todėl HTML dydis ir atvaizdavimo laikas auga kartu su užduočių skaičiumi. Rezultatas parodo, iki kokio užduočių kiekio vienoje lentoje laikomasi 2 s ribos ir kada reikia skaidyti projektą ar naudoti swimlane / filtrus. KD1 apimtyje (200 užduočių) lenta parengiama per ~0,55 s (mediana), 3,4 karto greičiau nei riba; 500 užduočių atveju rezervas sumažėja iki ~22 %. Serijų tarpusavio skirtumas mažas (p95 586–599 ms), todėl rezultatas atkuriamas.

**Įtaka naudotojui.** Lenta atveriama dažniausiai iš visų puslapių. Ilgiau nei 2 s trunkantis atvėrimas kartojasi kiekvieną kartą perjungiant projektą ir mažina norą sistema naudotis. Google Core Web Vitals gairė LCP ≤ 2,5 s laikoma geru puslapio įkėlimu.

**Atitiktis kriterijui ir gairėms.** K6: kiekvienoje serijoje p95 ≤ 2 000 ms ir 0 klaidų. 200 užduočių atitinka visose 3 serijose; 500 užduočių – taip pat atitinka (p95 1 560 ms). 500 užduočių reikšmė nėra KD1 priėmimo sąlyga, ji naudojama pajėgumo ribai įvertinti.

**Rekomendacijos.** Užbaigtas užduotis uždaryti (Kanboard lentoje rodo tik atviras užduotis); didelius projektus skaidyti į swimlanes arba atskirus projektus; nustatyti stulpelių WIP limitus (task_limit); lentos laiko testą vykdyti CI su 200 užduočių rinkiniu.

**Apribojimai.** Matuota lokaliai, viena naršyklė, šilta talpykla; šalta talpykla ir mobilieji įrenginiai nevertinti.

**Vaizdo medžiaga:** M6_Pajegumas_Nariunas.mp4 (nuoroda – 9 skyriuje)

---

## 6. Sąveikos geba (David Gukasian)

M7 ir M8 atlikti per tą pačią sesiją su 5 tikslinės grupės dalyviais (studentais, anksčiau nenaudojusiais Kanboard). Prieš sesiją dalyviai negavo mokymų; jiems duota tik užduočių kortelė. Laikas matuotas laikmačio puslapiu su `performance.now()` (monotoniškas laikmatis, nepriklausomas nuo sistemos laikrodžio pakeitimų, https://developer.mozilla.org/en-US/docs/Web/API/Performance/now). Stebėtojas protokole fiksavo pagalbos prašymus, klaidas ir laiką. Dalyviai anonimizuoti (D1–D5).

Užduotys:
- U1 – sukurti užduotį „Paruošti pristatymą“ projekte A stulpelyje „Planuojama“;
- U2 – priskirti ją naudotojui „narys“;
- U3 – perkelti užduotį į „Vykdoma“;
- U4 – pakeisti užduoties aprašymą į nurodytą tekstą.

### 6.1. Išmokstamumas (M7)

**Kas matuojama.** Kokia dalis užduočių pirmą kartą atliekama savarankiškai – be pagalbos ir neviršijant bendros 300 s ribos.

**Kaip matuojama.**

X = A / B × 100 %

A – savarankiškai atliktų užduočių skaičius; B = 5 dalyviai × 4 užduotys = 20. Dvi testinės reikšmės (dvi skirtingos funkcijų grupės):
- 1 reikšmė – funkcijos A: užduoties kūrimas ir priskyrimas (U1, U2), 10 bandymų;
- 2 reikšmė – funkcijos B: perkėlimas ir redagavimas (U3, U4), 10 bandymų.

*11 lentelė. Išmokstamumas: savarankiškai atliktos užduotys*

| Dalyvis | U1 | U2 | U3 | U4 | Pagalbos prašymai | Pastabos |
|---|---|---|---|---|---|---|
| D1 | [✓/✗] | [✓/✗] | [✓/✗] | [✓/✗] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D2 | [✓/✗] | [✓/✗] | [✓/✗] | [✓/✗] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D3 | [✓/✗] | [✓/✗] | [✓/✗] | [✓/✗] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D4 | [✓/✗] | [✓/✗] | [✓/✗] | [✓/✗] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D5 | [✓/✗] | [✓/✗] | [✓/✗] | [✓/✗] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| **1 reikšmė (U1+U2)** | | | | | | **[ĮRAŠYTI]/10** |
| **2 reikšmė (U3+U4)** | | | | | | **[ĮRAŠYTI]/10** |
| **Iš viso** | | | | | | **[ĮRAŠYTI]/20 ([ĮRAŠYTI] %)** |

**Įtaka produktui ir palaikymui.** Užduotys, kuriose dalyviai klydo, rodo sąsajos vietas, kurias reikia aiškinti dokumentacijoje ar keisti. Kiekvienas naujas komandos narys, kuriam reikia pagalbos, didina palaikymo darbą (klausimai, mokymai). [ĮRAŠYTI: kurios užduotys sunkiausios ir kodėl, pvz., priskyrimas paslėptas užduoties meniu.]

**Įtaka naudotojui.** Studentų komandos nariai sistema naudojasi nereguliariai, todėl jie turi gebėti atlikti pagrindinius veiksmus be mokymų. [ĮRAŠYTI: dalyvių komentarai.]

**Atitiktis kriterijui ir gairėms.** K7: ≥ 18/20. Gauta [ĮRAŠYTI]/20 – [PASIRINKTI: atitinka / neatitinka]. Matavimas atitinka ISO 9241-11 efektyvumo (užduoties atlikimo) aspektą. 5 dalyvių imtis yra pakankama dažniausioms sąsajos problemoms aptikti (Nielsen), bet ne statistinei išvadai apie visus naudotojus.

**Rekomendacijos.** [ĮRAŠYTI pagal stebėjimą, pvz.: parengti vieno puslapio „pirmųjų žingsnių“ gidą komandai; projekte nustatyti numatytąjį atsakingą narį; perjungti sąsajos kalbą į lietuvių; pakartoti testą po pakeitimų su nauja dalyvių grupe (KD1 R3).]

**Vaizdo medžiaga:** M7_Ismokstamumas_Gukasian.mp4 (nuoroda – 9 skyriuje)

### 6.2. Valdomumas (M8)

**Kas matuojama.** Kiek laiko užtrunka visas 4 užduočių scenarijus nuo pradžios signalo iki teisingo galutinio rezultato. Nesėkmei (pagalba ar neatlikta) priskiriama 300 s.

**Kaip matuojama.** Laikas matuotas laikmačio puslapiu. Mediana – trečioji iš 5 išrikiuotų reikšmių (KD1 2.4). Dvi testinės reikšmės:
- 1 reikšmė – pirmasis bandymas (tas pats kaip M7);
- 2 reikšmė – pakartotinis bandymas po 10 min pertraukos su kitais duomenimis (užduotis „Parašyti ataskaitą“, kitas narys, kitas stulpelis).

*12 lentelė. Valdomumas: scenarijaus atlikimo laikai*

| Dalyvis | 1 bandymas, s | 2 bandymas, s | Pokytis, % |
|---|---|---|---|
| D1 | [ĮRAŠYTI] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D2 | [ĮRAŠYTI] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D3 | [ĮRAŠYTI] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D4 | [ĮRAŠYTI] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| D5 | [ĮRAŠYTI] | [ĮRAŠYTI] | [ĮRAŠYTI] |
| **Mediana** | **[ĮRAŠYTI]** | **[ĮRAŠYTI]** | **[ĮRAŠYTI]** |
| Riba (KD1) | ≤ 120 s | ≤ 120 s | – |
| Atitinka | [Taip/Ne] | [Taip/Ne] | – |

**Įtaka produktui ir palaikymui.** 1 ir 2 bandymo skirtumas parodo, kiek greitai naudotojas perpranta sąsają: didelis sutrumpėjimas reiškia, kad sunkumai kyla tik pirmą kartą ir juos sumažina trumpas gidas; mažas sutrumpėjimas – kad sąsajos veiksmai patys savaime lėti ir reikalauja daug paspaudimų. [ĮRAŠYTI: komentaras pagal rezultatą.]

**Įtaka naudotojui.** Užduoties sukūrimas, priskyrimas ir perkėlimas kartojami kasdien. Jei vienas ciklas trunka ilgiau nei 2 min, komanda linkusi užduočių neregistruoti ir sistema praranda prasmę.

**Atitiktis kriterijui.** K8: mediana ≤ 120 s ir kartu atitinka K7. 1 bandymo mediana [ĮRAŠYTI] s, 2 bandymo – [ĮRAŠYTI] s – [PASIRINKTI: atitinka / neatitinka]. M8 laikas neapima serverio greičio, kuris matuotas M5 ir M6.

**Rekomendacijos.** [ĮRAŠYTI pagal stebėjimą, pvz.: naudoti greitojo užduoties kūrimo laukelį stulpelio antraštėje; priskyrimą atlikti kūrimo formoje, o ne vėliau; mokyti tempimo (drag & drop) veiksmo.]

**Vaizdo medžiaga:** M8_Valdomumas_Gukasian.mp4 (nuoroda – 9 skyriuje)

---

## 7. Bendros išvados

Išmatuoti 6 iš 8 rodiklių. KD1 kriterijus atitiko 4 (M1, M3, M4, M6); neatitiko 2 (M2, M5). M7 ir M8 laukia naudotojų bandymų.

- **Funkcinis tinkamumas:** M1 – 20/20, visos F1–F6 funkcijos veikia. M2 – 120/120 įprastiems ir 110/120 ribiniams duomenims: kelių eilučių aprašymai per sąsają išsaugomi su CRLF (`\r\n`) vietoje LF, o per API – su LF (DEF-M2-01, žemo svarbumo). Lietuviškos raidės, HTML simboliai, emoji ir ilgi pavadinimai išsaugomi tiksliai.
- **Saugumas:** M3 – 12/12, M4 – 6/6. Neleistinos prieigos nerasta nei per sąsają, nei per JSON-RPC; atsijungus sesijos slapukas `KB_SID` atmetamas. Pastebėta, kad „Remember Me“ prisijungimo formoje pažymėtas pagal nutylėjimą.
- **Našumo efektyvumas:** M5 – p95 24–56 ms (10 VU) ir 58 ms (25 VU), t. y. ~17 kartų greičiau nei riba, tačiau klaidų dalis 1,90–2,39 % (10 VU) ir 5,24 % (25 VU) viršija 1 % ribą: SQLite grąžina „database is locked“ (su HTTP 200). Tai svarbiausias KD2 radinys (DEF-M5-01). M6 – p95 586–599 ms (200 užd.) ir 1 560 ms (500 užd.), 0 klaidų; laikas auga maždaug tiesiškai, 2 s riba būtų pasiekta ~640 užduočių.
- **Sąveikos geba:** neišmatuota – M7 ir M8 reikia atlikti su 5 dalyviais pagal 6 skyriaus metodiką.

## 8. Rekomendacijos produkto kokybei gerinti

Prioritetine tvarka (pirmiausia – neatitiktys, tada prevencija):

1. DEF-M5-01 (aukšto svarbumo): lygiagrečių rašymų metu 2–5 % `createTask` užklausų atmetamos „database is locked“. Naudoti MySQL/PostgreSQL arba nustatyti SQLite `busy_timeout` / WAL ir pakartoti M5; API klientuose kartoti užklausas, stebėsenoje tikrinti JSON-RPC `error`.
   DEF-M2-01 (žemo svarbumo): normalizuoti aprašymo eilučių pabaigas (CRLF → LF) serverio pusėje.
2. Playwright (M1–M4, M6) ir k6 (M5) rinkinius įtraukti į GitHub Actions ir vykdyti kiekvienam kandidatui, kad regresijos būtų aptinkamos automatiškai.
3. „Remember Me“ prisijungimo formoje nežymėti pagal nutylėjimą (bendri universiteto kompiuteriai).
4. Lentose laikyti tik aktyvias užduotis, užbaigtas uždaryti, didelius projektus skaidyti swimlanes.
5. Parengti trumpą komandos gidą sunkiausioms M7 užduotims ir pakartoti M7/M8 su nauja dalyvių grupe.
6. Išplėsti saugumo testus: sesijos galiojimo pabaiga, slapukų atributai, CSRF, vadovo vaidmens ribos.

---

## 9. Matavimų įrodymai (vaizdo įrašai)

Nuoroda į saugyklą: [ĮRAŠYTI: dėstytojos nurodytos saugyklos URL]

*13 lentelė. Matavimų įrodymai (vaizdo įrašai)*

| Narys | Sub-charakteristika | Vaizdo įrašas |
|---|---|---|
| Tautvydas Zalanskas | Funkcinis išsamumas (M1) | M1_FunkcinisIsamumas_Zalanskas.mp4 |
| Tautvydas Zalanskas | Funkcinis teisingumas (M2) | M2_FunkcinisTeisingumas_Zalanskas.mp4 |
| Karolis Šimkus | Konfidencialumas (M3) | M3_Konfidencialumas_Simkus.mp4 |
| Karolis Šimkus | Autentiškumas (M4) | M4_Autentiskumas_Simkus.mp4 |
| Povilas Nariūnas | Laiko elgsena (M5) | M5_LaikoElgsena_Nariunas.mp4 |
| Povilas Nariūnas | Pajėgumas (M6) | M6_Pajegumas_Nariunas.mp4 |
| David Gukasian | Išmokstamumas (M7) | M7_Ismokstamumas_Gukasian.mp4 |
| David Gukasian | Valdomumas (M8) | M8_Valdomumas_Gukasian.mp4 |

---

## 10. Naudoti įrankiai ir šaltiniai

*14 lentelė. Naudoti įrankiai*

| Įrankis | Aprašymas | Naudotas | URL |
|---|---|---|---|
| Playwright | Atvirojo kodo naršyklės automatizavimo įrankis: imituoja naudotojo veiksmus, siunčia HTTP užklausas (APIRequestContext), tikrina sąsajos būseną, generuoja HTML ataskaitas ir trace. | M1, M2, M3, M4, M6 | https://playwright.dev/ |
| Grafana k6 | Atvirojo kodo apkrovos testavimo įrankis: virtualūs naudotojai, scenarijai JavaScript, automatinės ribos (thresholds), p95 ir klaidų dalis. | M5 | https://grafana.com/docs/k6/ |
| Kanboard JSON-RPC API | Sistemos programinė sąsaja: duomenų paruošimas, išsaugotų reikšmių nuskaitymas (getTask), teisių tikrinimas naudotojo vardu. | M2, M3, M5, duomenų paruošimas | https://docs.kanboard.org/v1/api/ |
| Docker | Izoliuota, atkuriama Kanboard v1.2.54 aplinka su CPU / RAM ribomis. | Visi | https://docs.kanboard.org/v1/admin/docker/ |
| performance.now() | Naršyklės monotoniškas laikmatis naudotojų bandymų laikui matuoti. | M7, M8 | https://developer.mozilla.org/en-US/docs/Web/API/Performance/now |

Šaltiniai:

1. ISO/IEC 25010:2023 Systems and software engineering – Product quality model. https://www.iso.org/standard/78176.html
2. ISO/IEC 25023:2016 Measurement of system and software product quality. https://www.iso.org/standard/35747.html
3. Kanboard v1.2.54. https://github.com/kanboard/kanboard/tree/v1.2.54
4. Kanboard API Authentication. https://docs.kanboard.org/v1/api/authentication/
5. Kanboard Task API Procedures. https://docs.kanboard.org/v1/api/task_procedures/
6. OWASP ASVS 4.0.3 (V3 Session Management, V4 Access Control). https://owasp.org/www-project-application-security-verification-standard/
7. OWASP WSTG v4.2 ATHZ-02 Testing for Bypassing Authorization Schema. https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/
8. OWASP WSTG v4.2 SESS-06 Testing for Logout Functionality. https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/06-Session_Management_Testing/06-Testing_for_Logout_Functionality/
9. Grafana k6 Thresholds. https://grafana.com/docs/k6/latest/using-k6/thresholds/
10. Nielsen Norman Group. Response Times: The 3 Important Limits. https://www.nngroup.com/articles/response-times-3-important-limits/
11. Google web.dev. Largest Contentful Paint (LCP). https://web.dev/articles/lcp
12. ISO 9241-11:2018 Ergonomics of human-system interaction – Usability. https://www.iso.org/standard/63500.html
13. Nielsen Norman Group. Why You Only Need to Test with 5 Users. https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
14. KD1 ataskaita „Kanboard užduočių valdymo sistemos kokybės užtikrinimo planas“, 2026.
15. Kontrolinio darbo 2 dalies užduotis (KD2.docx), 2026-10-27.
