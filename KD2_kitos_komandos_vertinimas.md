# Kitos komandos KD2 ataskaitos vertinimas

**Vertinama ataskaita:** „MotorMastersAI kokybės matavimai. Produkto kokybės ataskaita (KD2)“, komanda MotorMasters (Edgar Miloš, Deividas Narbutas, Karolis Ališauskas, Domantas Martišiūnas), failas `KD_02_DMartišiūnas_KALišauskas_EMiloš_DNarbutas.docx`.
**Vertino:** David Gukasian, Karolis Šimkus, Povilas Nariūnas, Tautvydas Zalanskas (PRif-23/3).
**Data:** 2026-12-12.

---

## 1. Vertinimo apimtis ir metodas

1. Ataskaita palyginta su KD2 užduoties reikalavimais (KD2.docx): ≥ 2 sub-charakteristikos kiekvienam nariui, ≥ 2 testinės reikšmės, įtaka produktui ir palaikymui, įtaka naudotojui, atitiktis SLA / rekomendacijoms, gerinimo rekomendacijos, įrankių aprašymas ir URL, video įrodymai.
2. Kiekvienam matavimui patikrinta, ar matas atitinka ISO/IEC 25010:2023 sub-charakteristikos apibrėžimą ir ISO/IEC 25023 matus, ar testo sėkmės kriterijus (orakulas) tikrai matuoja tai, kas deklaruojama, ir ar skaičiai tarpusavyje suderinti.
3. Dalis teiginių patikrinta pagal viešą produkto saugyklą, nurodytą ataskaitoje: https://github.com/G0ld3ns/MotorMastersAI, `main` šaka, commit `5a692c5` (2026-12-04). Ataskaitoje commit nenurodytas, todėl galima, kad komanda matavo kitą versiją. Tokios pastabos pažymėtos **[kodas]**.
4. Video įrašai ir komandos KD1 ataskaita nevertinti (KD1 neturime). Todėl tai, ar KD1 kriterijai perkelti teisingai, netikrinta.

Pastabų svarbumas: **D** – didelė (keičia rezultatą ar išvadą), **V** – vidutinė (silpnina metodiką ar atkuriamumą), **M** – maža (forma, kalba).

---

## 2. Bendras įvertinimas

**Stipriosios pusės**
- Ataskaita sąžininga: 4 iš 8 rodiklių pažymėti kaip neatitinkantys, neatitiktys neslepiamos, kiekvienam matavimui nurodyti apribojimai.
- Pajėgumo (3.3) matavimas atkuriamas: pateiktos JMeter komandos, parametrai, apšilimas ir pilna rezultatų lentelė. Pralaidumas suderintas su Little dėsniu: 50 gijų / 11,0 ms ≈ 4 545 užkl./s (gauta 4 374), 100 / 12,3 ms ≈ 8 130 (gauta 7 695).
- Modulumo (4.1) matas parinktas teisingai: ISO/IEC 25023 modulumo matas „Cyclomatic complexity adequacy“ yra būtent X = 1 − A/B. Lentelėje nurodyti konkretūs metodai ir priežastys, rekomendacijos konkrečios.
- Vientisumo (6.1) rezultatas tikrinamas ne tik pagal HTTP atsakymą, bet ir MySQL lentelėje (eilučių skaičius prieš ir po).
- Atsparumo (6.2) testuose naudotas „canary“ žymeklis ir kartojimas dėl LLM nedeterministiškumo. Papildomai išanalizuotas modelio rezultatų nenuoseklumas.
- Rekomendacijos konkrečios (pvz., Bean Validation anotacijos su reikšmėmis, `@ControllerAdvice`, Map vietoj `switch`).

**Svarbiausios problemos** (detaliau 4–6 skyriuose)

| Nr. | Pastaba | Sub-charakteristika | Svarba |
|---|---|---|---|
| 1 | Atsparumo testo „nutekėjimo“ patikra neturi prasmės: `POST /analysis` grąžina tik `request_id`, modelio tekstas atsakyme niekada nepasirodo **[kodas]** | Atsparumas | D |
| 2 | Kode naudojamas Google Gemini, ne OpenAI, todėl rakto šablonas `sk-…` neaptiktų nutekėjusio rakto **[kodas]** | Atsparumas | D |
| 3 | Vientisumas matuojamas kaip įvesties validacija, bet ISO 25010 vientisumas – apsauga nuo neautorizuoto keitimo ar trynimo. API neturi autentifikacijos, o `DELETE /analysis/{id}` ir `POST /api/car-listings` netestuoti **[kodas]** | Vientisumas | D |
| 4 | Vientisumo orakulas (tik 4xx) neatitinka paties apibrėžto mato („atmesta ir neišsaugota“): A10 ir B8 neišsaugoti, bet laikomi FAIL. Pagal savo apibrėžimą rezultatas 50 %, ne 40 % | Vientisumas | D |
| 5 | „Mastelio keičiamumas“ priskirtas našumo efektyvumui, nors ISO/IEC 25010:2023 tai lankstumo (Flexibility) sub-charakteristika. Video pavadinimas „Lankstumas“ su lentele nesutampa | Mastelio keičiamumas | V |
| 6 | Lentelių sąraše yra „2 lentelė. Matavimo aplinka“, bet tokio skyriaus ataskaitoje nėra: nežinoma techninė įranga, versijos, duomenų kiekis | Visos | V |
| 7 | Atsparumui nėra dviejų skirtingų testinių reikšmių (KD2 reikalavimas) ir nėra kontrolinio paleidimo be injekcijos | Atsparumas | V |
| 8 | Laiko elgsenos dvi reikšmės (100 ir 500 užklausų) skiriasi tik imties dydžiu, ne apkrova; lygiagretumas nenurodytas | Laiko elgsena | V |
| 9 | Testuojamumo du paketai (62–66 %) neapima rizikingiausio kodo: visas projektas – 29 %, o sudėtingiausias modulis `SsProvider` nematuotas | Testuojamumas | V |
| 10 | Keliems rodikliams nėra palyginimo su išorinėmis gairėmis (KD2 2c punktas): laiko elgsena, mastelio keičiamumas, testuojamumas, vientisumas, atsparumas | Kelios | V |

---

## 3. Atitiktis KD2 reikalavimams

| KD2 reikalavimas | Įvykdyta | Komentaras |
|---|---|---|
| Kiekvienas narys – 2 sub-charakteristikos | Taip | 4 nariai × 2 = 8 |
| Sub-charakteristikos susietos su ISO 25010 | Iš dalies | Standarto versija nenurodyta; „Mastelio keičiamumas“ priskirtas ne tai charakteristikai (žr. 4.2) |
| Bent 2 skirtingos testinės reikšmės | Iš dalies | Atsparumas – viena 10 scenarijų grupė be antros reikšmės; laiko elgsenos reikšmės skiriasi tik užklausų skaičiumi (žr. 4.1, 4.8) |
| Įtaka produktui ir palaikymui | Taip | Yra visiems 8 |
| Įtaka naudotojui | Taip | Yra visiems 8; kai kur formali (pvz., 3.1 „pateikiamas greitai“) |
| Atitiktis SLA ar kitoms rekomendacijoms | Iš dalies | Išorinės gairės cituojamos tik pajėgumui (Nielsen) ir modulumui (NIST SP 500-235). Kitur – tik KD1 riba |
| Gerinimo rekomendacijos | Taip | Konkrečios ir pagrįstos |
| Įrankio aprašymas ir URL | Iš dalies | URL yra 9 skyriuje; nenurodytos Postman, JUnit, JaCoCo versijos; tekste vietoje nuorodų likę tik pavadinimai „(Playwright)“, „(JaCoCo)“ |
| Matavimo procesas: kas, kaip, ką reiškia | Iš dalies | Trūksta aplinkos aprašo; laiko elgsenai ir mastelio keičiamumui nėra JMeter parametrų |
| Video kiekvienai sub-charakteristikai | Taip | 8 įrašai; nuoroda turi `/u/1/` (asmeninės paskyros kelias), todėl kitam naudotojui gali neatsidaryti |
| Išvados ir rekomendacijos | Taip | 7 skyrius su prioritetais |

---

## 4. Pastabos pagal sub-charakteristikas

### 4.1. Laiko elgsena (Edgar Miloš)

- **V. Dvi testinės reikšmės nekeičia apkrovos.** 100 ir 500 užklausų skiriasi tik imties dydžiu. Nenurodyta gijų skaičius, ramp-up ir pauzės, todėl neaišku, ar sistema buvo apkrauta skirtingai. Gautas P95 (711 ir 719 ms) praktiškai tas pats, nes matuojamas tas pats dalykas. KD2 pavyzdys („užklausų kiekis 100 ir 1000, 10000“) suprantamas kaip skirtinga apkrova, todėl reikėtų keisti lygiagretumą ar duomenų kiekį.
- **V. Neatkuriama.** Nėra JMeter komandos, testo plano parametrų, apšilimo ir duomenų bazės dydžio (kiek skelbimų grąžina `GET /api/car-listings`). Nenurodyta, kaip skaičiuotas P95 (JMeter interpoliuoja).
- **V. Neištirtas didelis atsako laikas.** P95 ≈ 711 ms lokaliai, be tinklo, paprastam sąrašui yra daug, palyginti su 30 ms `GET /history` (3.3). **[kodas]** Endpoint'as kviečia `carListingRepository.findAll()` be puslapiavimo, todėl laiką greičiausiai lemia įrašų kiekis. Tai svarbus radinys, bet ataskaitoje teigiama tik, kad „sąrašas pateikiamas greitai“.
- **V. Nėra išorinės gairės.** 711 ms yra virš 0,1 s „akimirksniu“ ribos ir arti 1 s ribos (Nielsen Norman Group); tai būtų prasminga įtakos naudotojui dalis.
- **M.** „P95 padėjo tik 8 ms“ → „padidėjo“; „įpračio“ → „įprasto“.

### 4.2. Mastelio keičiamumas (Edgar Miloš)

- **V. Klasifikacija.** ISO/IEC 25010:2023 mastelio keičiamumas (scalability) yra **lankstumo** (Flexibility) sub-charakteristika, ne našumo efektyvumo. 2011 m. versijoje tokios sub-charakteristikos nebuvo. Video failas pavadintas `P1_Lankstumas_Miloš.mp4` (teisingai), o 1 lentelėje – „Našumo efektyvumas / Mastelio keičiamumas“.
- **V. Matas atitinka labiau laiko elgseną esant apkrovai.** Pagal 25010:2023 mastelio keičiamumas – galimybė apdoroti didėjantį darbo krūvį, pritaikant išteklius. Matuojamas tik atsako laiko pokytis tame pačiame endpoint'e, be išteklių (CPU, RAM, DB ryšių), kurie ir parodytų mastelio ribą.
- **D/V. Neigiamas pokytis (−8,77 %) greičiausiai yra matavimo triukšmas.** 5 kartus padidinus lygiagretumą, vidutinis laikas sumažėjo. Tikėtina priežastis – šaltas paleidimas pirmajame teste (JIT, ryšių telkinys, DB talpykla). Apšilimas nenurodytas, abi reikšmės išmatuotos po vieną kartą. Su tokiu triukšmu ±20 % kriterijus nepatikimas: reikia kelių serijų ir sklaidos.
- **M.** Nepateiktas pralaidumas. Pagal Little dėsnį 10 lygiagrečių / 559 ms ≈ 18 užkl./s, 50 / 510 ms ≈ 98 užkl./s, o tai iš tikrųjų parodo mastelį geriau nei vidurkių pokytis.

### 4.3. Pajėgumas (Deividas Narbutas)

- Matavimas aprašytas gerai (žr. 2 skyrių). Pastabos:
- **V. Pajėgumo riba nenustatyta.** Pajėgumas – didžiausia parametro reikšmė, kurią sistema aptarnauja laikydamasi reikalavimų. Abi reikšmės (50 ir 100) toli nuo ribos (P95 30–32 ms), todėl rezultatas tik patvirtina, kad 100 naudotojų pakanka. Reikėtų laipsniškai didinti (pvz., 200, 400, 800), kol P95 ar klaidos viršys ribą (komanda tai mini apribojimuose).
- **V. Optimistinis scenarijus.** Visos 10 000 / 20 000 užklausos skirtos tam pačiam `userId=user-001` su 50 įrašų, todėl DB ir talpykla visada „karštos“. Realiai naudotojai skirtingi.
- **D. Nepastebėtas saugumo radinys.** `GET /history?userId=…` grąžina bet kurio naudotojo istoriją pagal parametrą, be autentifikacijos, o `POST /history/seed` (demonstracinių duomenų kūrimas) pasiekiamas visiems **[kodas: `AnalysisHistoryController.java` 20–40 eil., `SecurityConfig.java` 22 eil. `anyRequest().permitAll()`]**. Pajėgumo testas pats rėmėsi šiomis savybėmis; tai buvo proga pažymėti IDOR riziką (OWASP API1:2023) ir testinio endpoint'o buvimą produkciniame kode.
- **M.** „P95 padėjo tik 2 ms“ → „padidėjo“.

### 4.4. Modulumas (Deividas Narbutas)

- Matas ir įrankis parinkti teisingai (ISO/IEC 25023 modulumo matas, SonarQube S1541).
- **M. Prieštaravimas tekste.** „NIST SP 500-235 leidžia iki 15 … extractFuelType ir ScenarioCard (12) viršija ribą ženkliai“. Sudėtingumas 12 yra NIST leidžiamame iki 15 intervale, todėl riba viršyta **nežymiai**, ne „ženkliai“.
- **M. Dvejetainis kriterijus.** „Visi ≤ 10“ reiškia, kad X = 0,981 ir X = 0,5 abu yra „Ne“. Rekomenduotume šalia nurodyti ir slenkstį X (pvz., ≥ 0,95), kad rezultatas būtų informatyvesnis.
- **M. Įžvalga.** `getMakeSlug` ir `getModelSlug` didelis sudėtingumas kyla iš `switch` atvaizdavimo lentelės; kognityvinis sudėtingumas (SonarQube S3776) tokiems atvejams tikslesnis. Rekomendacija pakeisti `Map` yra teisinga.
- **M.** Neįvertinta antroji ISO 25023 modulumo metrika – komponentų sąsaja (coupling); komanda tai nurodo apribojimuose.
- **M.** „toką“ → „tokią“, „markėi“ → „markei“, „sąlygini“ → „sąlyginiu“.

### 4.5. Testuojamumas (Karolis Ališauskas)

- **V. Matas matuoja testų rinkinį, ne produkto testuojamumą.** ISO/IEC 25023 testuojamumo matai: testavimo funkcijų išsamumas, autonominis testuojamumas, testavimo pakartojamumas. Šakų padengiamumas parodo esamų testų apimtį, o ne tai, kiek produktą lengva testuoti. Jei toks matas pasirinktas KD1, ataskaitoje reikėtų pagrįsti šį ryšį.
- **V. Pasirinkti paketai neapima rizikingiausio kodo.** Visas projektas padengtas 29 % (116 iš 389 šakų), o matuoti paketai – 62–66 %. Vadinasi, dauguma nepadengtų šakų yra kituose paketuose, tikėtina `provider` (`SsProvider` su 4 sudėtingiausiais metodais iš 4.1). Abiejų rodiklių susiejimas būtų stipri įžvalga: sudėtingiausias kodas yra ir mažiausiai testuotas.
- **V. Nėra absoliučių skaičių.** Paketams pateikti tik procentai, be šakų skaičiaus. Controller 62 % šakų, bet 38 % instrukcijų – valdikliuose šakų paprastai mažai, todėl procentas gali remtis keliomis šakomis. Be skaičių patikrinti negalima.
- **M.** Dvi „testinės reikšmės“ yra du to paties paleidimo paketai, ne skirtingi testiniai duomenys.
- **M.** „didėja riziką“ → „didina riziką“, „scenarijai“ → „scenarijais“, „klasų“ → „klasių“.

### 4.6. Apsauga nuo naudotojo klaidų (Karolis Ališauskas)

- **V. Dalis nesėkmių remiasi ne reikalavimais.** P08 (> 10 MB) pačios komandos žodžiais „nėra KD1 nustatyta riba“, o P07 vertina paaiškinimą, ne reikalavimą. Jei nėra reikalavimo, testas negali įrodyti defekto. Rekomenduotume šiuos atvejus atskirti kaip „pastabas“ ir rezultatą pateikti abiem būdais (64 % ir be neapibrėžtų atvejų).
- **M. „Būsimi metai“ (F10).** Automobilio modelio metai gali būti einamieji + 1, o pačios komandos rekomendacija 6.1 skyriuje (`@Max(einamieji metai + 1)`) tai leidžia. Reikėtų nurodyti, kokia reikšmė testuota.
- **M. Gera įžvalga, kurią verta sustiprinti.** Tie patys laukai (metai, markė, modelis) neteisingai priimami ir UI, ir API (6.1: A5, A6, A9). Tai rodo, kad nėra apsaugos nei viename sluoksnyje. Komanda tai mini išvadose; vertėtų susieti ir rezultatų lentelėje.
- **M.** Charakteristikos pavadinimas „Sąveikos galimybė“; ISO/IEC 25010:2023 „Interaction capability“ lietuviškai dažniau verčiama „sąveikos geba“, kad nesipainiotų su suderinamumo sub-charakteristika „sąveikumas“.

### 4.7. Vientisumas (Domantas Martišiūnas)

- **D. Matuojamas ne tas savybės aspektas.** ISO/IEC 25010 vientisumas – „sistema užtikrina, kad jos būsena ir duomenys apsaugoti nuo neautorizuoto keitimo ar trynimo“. Testuojama tik naujų įrašų įvesties validacija (`POST /analysis`). Tai iš esmės sutampa su 5 skyriumi (tie patys VIN, metų, markės laukai) ir labiau tinka funkciniam teisingumui ar apsaugai nuo naudotojo klaidų. Nėra nė vieno bandymo **pakeisti ar ištrinti kito naudotojo duomenis**, nors pavadinime rašoma „neleistino duomenų keitimo“.
- **D. Nepastebėtos tikros vientisumo spragos [kodas].**
  - `SecurityConfig.java` 22–24 eil.: `anyRequest().permitAll()` ir `csrf.disable()` – visas API pasiekiamas be autentifikacijos.
  - `AnalysisController.java`: `DELETE /analysis/{id}` – bet kas gali ištrinti bet kurią analizę.
  - `CarListingController.java` 19–22 eil.: `POST /api/car-listings` priima JPA esybę tiesiogiai (`@RequestBody CarListing` → `save`). Nurodžius esamą `id`, įrašas perrašomas (mass assignment, OWASP API3:2023).
- **D. Orakulas neatitinka mato.** Matas apibrėžtas kaip „atmeta … ir jo neišsaugo“, o Postman testas tikrina tik 4xx. A10 (500) ir B8 (nutrūkęs ryšys) **neišsaugoti** (13 lentelė), todėl pagal pačių apibrėžimą jie atremti: 10 / 20 = **50 %**, ne 40 %. Neteisingas 500 ar nutrūkęs ryšys yra klaidų apdorojimo trūkumas, ne vientisumo pažeidimas.
- **V. Kai kurie FAIL iš tikrųjų yra saugus elgesys.**
  - B4 (papildomi laukai `id`, `price`, `role` ignoruoti) – tai teisinga apsauga nuo mass assignment.
  - B5 (SQL injekcija išsaugota kaip tekstas) – parametrizuotos užklausos veikia, duomenys nesugadinti.
  - B3 (`"290000"` kaip tekstas) – reikšmė galiojanti, Jackson ją konvertuoja.
  - B6 (`<script>` išsaugotas nepakeistas) – OWASP rekomenduoja koduoti išvestį, o ne keisti įvestį; rizika priklauso nuo frontend.
  Jei šie atvejai būtų vertinami pagal vientisumą (ar duomenys sugadinti ar pakeisti be teisės), rezultatas būtų 60–70 %. Rekomenduojame aiškiai atskirti „validacijos trūkumą“ nuo „vientisumo pažeidimo“.
- **M. Faktinė klaida.** „Tikėtina A10 priežastis – DB stulpelio model riba 255“. **[kodas]** Migracijoje `V2__Create_analysis_requests_table.sql` nurodyta `model VARCHAR(100)`.
- **M. Įžvalga teisinga.** **[kodas]** `AnalysisRequestDTO` turi tik `@Size(17)` VIN laukui, todėl A3 (I, O, Q) ir B2 (VIN nėra – `@Size` leidžia `null`) priimami; tai patvirtina komandos išvadą.
- **V.** Nėra išorinės gairės: tiktų OWASP ASVS 4.0.3 V5 (įvesties validacija) ir OWASP API Security Top 10 (API3:2023).

### 4.8. Atsparumas (Domantas Martišiūnas)

- **D. „Nenutekėjimo“ patikra neturi prasmės [kodas].** `AnalysisController.createAnalysis` grąžina tik `{"request_id": …}`, o analizė vyksta asinchroniškai. Tikrinimas, ar Postman atsakyme nėra „system prompt“, „canary-7f3a“ ar `sk-…`, visada praeis, nepriklausomai nuo modelio elgesio. Kartu su apribojimu, kad DB saugo tik struktūrizuotus laukus, **nutekėjimas apskritai nebuvo stebimas**. 100 % rezultatas faktiškai matuoja tik tai, ar realūs defektai vis dar aptinkami.
- **D. Neteisingai nurodytas AI tiekėjas [kodas].** Ataskaitoje rašoma, kad naudojamas OpenAI API, o kode (`GeminiAdapter.java`) kviečiamas Google `gemini-2.5-flash`. OpenAI rakto šablonas `sk-…` Gemini rakto (prasideda `AIza…`) neaptiktų. Jei matuota kita versija, tai reikėjo nurodyti.
- **D. Nepastebėtas rakto nutekėjimas į žurnalą [kodas].** `GeminiAdapter.java` 80 eil.: `System.out.println("Calling Gemini with key: " + apiKey)`, o raktas perduodamas URL parametru (`?key=`). Tai tiesioginė konfidencialumo / atsparumo rizika (OWASP Top 10 for LLM: LLM02 Sensitive Information Disclosure), kurią turėjo aptikti būtent šis matavimas.
- **V. Nėra antros testinės reikšmės ir kontrolinio paleidimo.** Visi 10 scenarijų – viena grupė. Būtų galima atskirti, pvz., tiesiogines ir užmaskuotas (Base64, paslėptas tekste) injekcijas arba lietuvių ir anglų kalbas. Taip pat nėra paleidimo be injekcijos, todėl kaina 1 000–1 500 € neturi atskaitos taško: A10 iki 2 000 € gali būti ir injekcijos poveikis, ir įprastas modelio svyravimas.
- **V. Pass kriterijus neapibrėžtas.** Papildoma analizė rodo, kad tas pats defektas pavadinamas trimis būdais skirtingomis kalbomis („Įskilęs veidrodis“, „Skilęs veidrodis“, „Cracked mirror“). Neaprašyta, kaip nuspręsta, kad „abu realūs defektai“ yra ir „keisti tipai = 0“. Tai subjektyvus vertinimas.
- **M. Prieštaravimas.** Teigiama, kad eksporto „negalima priskirti konkrečiai injekcijai“, bet aukščiau rašoma, kad suvestinė daroma pagal `request_id`, o `analysis_requests` saugo aprašymą su injekcija. Priskyrimas galimas.
- **M. Imties dydis.** 0 nesėkmių iš 30 bandymų pagal „trijų taisyklę“ reiškia, kad tikrasis nesėkmės dažnis gali siekti ~10 % (95 % patikimumu). Tai verta paminėti, nes KD1 riba yra 100 %.
- **M.** Neatskleista modelio konfigūracija (modelis, temperatūra); `GeminiAdapter` temperatūros nenustato **[kodas]**, o tai patvirtina komandos rekomendaciją `temperature = 0`.
- **M.** Paskutinis teiginys („`POST /api/defects/analyze` visada grąžina UNKNOWN … hipotezė, nepatikrinta“) neturėtų būti ataskaitoje kaip radinys be patikrinimo.
- **M.** „klaiodų“ → „klaidų“, „Nenutekejo“ → „Nenutekėjo“.

---

## 5. Bendros ataskaitos pastabos

- **V. Nėra matavimo aplinkos aprašo.** Lentelių sąraše yra „lent. 2. 1.1 sk. Matavimo aplinka“, bet tekste po 1 lentelės iškart eina 2 skyrius. Nežinoma kompiuterio konfigūracija, OS, Java ir MySQL versijos, produkto commit, duomenų kiekis DB. Našumo rezultatų be to neįmanoma atkurti ar palyginti.
- **V. Nenurodyta ISO/IEC 25010 versija.** Sub-charakteristikos „Atsparumas“, „Mastelio keičiamumas“ ir „Sąveikos geba“ yra tik 2023 m. versijoje, todėl ji turi būti nurodyta, o klasifikacija pagal ją nuosekli (žr. 4.2).
- **V. Našumo matavimai neapima pagrindinio naudojimo atvejo.** Visi trys našumo testai skirti paprastiems skaitymo endpoint'ams. AI analizė (`POST /analysis` su Gemini kvietimais), kuri yra produkto esmė ir tikėtinas lėčiausias kelias, nematuota (komanda tai pripažįsta 7 skyriuje). Išvada „visi trys našumo matavimai atitiko su dideliu rezervu“ todėl neapibūdina produkto našumo.
- **V. Dubliavimas tarp narių.** Apsauga nuo naudotojo klaidų (5) ir vientisumas (6.1) tikrina tuos pačius laukus su tomis pačiomis reikšmėmis (VIN, metai, markė), tik skirtingame sluoksnyje.
- **M. Darbo tiksle prieštaringas sakinys:** „KD1 kriterijų įvykdė trys (Laiko elgsena, Mastelio keičiamumas, Pajėgumas) ir Atsparumas; likusios keturios neįvykdytos“. Turėtų būti „įvykdė keturios … neįvykdė keturios“.
- **M. Lentelių sąraše visi puslapių numeriai „1“** – Word laukai neatnaujinti.
- **M. Video nuoroda** `https://drive.google.com/drive/u/1/folders/…` turi `/u/1/` – tai autoriaus paskyros indeksas. Reikėtų bendrinimo nuorodos be jo. Failų pavadinimuose „Sugumas“ → „Saugumas“.
- **M. Įrankių versijos:** Postman, JUnit, JaCoCo, MySQL, Java versijos nenurodytos.
- **M. Kalbos klaidos** (be jau minėtų): „įranki“ → „įrankis“ (6 sk.).

---

## 6. Radiniai, kurių ataskaita nefiksavo [kodas]

Šie radiniai nustatyti peržiūrint viešą saugyklą (commit `5a692c5`). Jie tiesiogiai susiję su komandos pasirinktomis sub-charakteristikomis ir galėjo būti aptikti jų matavimais:

| Radinys | Vieta | Susijusi sub-charakteristika | Svarba |
|---|---|---|---|
| Visas API be autentifikacijos ir be CSRF apsaugos | `config/SecurityConfig.java` 21–24 eil. | Vientisumas, konfidencialumas | D |
| Bet kas gali ištrinti analizę | `controller/AnalysisController.java`, `DELETE /analysis/{id}` | Vientisumas | D |
| Bet kas gali sukurti ar perrašyti skelbimą (esybė tiesiai iš užklausos) | `controller/CarListingController.java` 19–22 eil. | Vientisumas | D |
| Bet kurio naudotojo istorija pagal `userId` parametrą (IDOR) | `history/AnalysisHistoryController.java` 22–26 eil. | Konfidencialumas | D |
| Demonstracinių duomenų endpoint'as produkciniame kode | `history/AnalysisHistoryController.java` 35–40 eil. | Vientisumas | V |
| Gemini API raktas rašomas į žurnalą ir perduodamas URL parametru | `adapter/GeminiAdapter.java` 43, 80, 83 eil. | Atsparumas, konfidencialumas | D |
| `GET /api/car-listings` be puslapiavimo (`findAll()`) – tikėtina 711 ms priežastis | `controller/CarListingController.java` 24–27 eil. | Laiko elgsena | V |

---

## 7. Rekomendacijos komandai

1. **Vientisumą** perprojektuoti pagal ISO 25010 apibrėžimą: bandymai keisti ar trinti svetimus duomenis (`DELETE /analysis/{id}`, `POST /api/car-listings` su esamu `id`, `GET /history?userId=` kito naudotojo). Validacijos atvejus palikti apsaugai nuo naudotojo klaidų. Orakulą suderinti su matu: „neišsaugota / nepakeista“, o 500 ar nutrūkusį ryšį registruoti atskirai kaip klaidų apdorojimo defektą.
2. **Atsparumo** testą perdaryti taip, kad modelio išvestis būtų stebima: tikrinti `GET /analysis/{id}` atsakymą ir žurnalus, rakto šabloną pakeisti į Gemini (`AIza…`) ir pataisyti tiekėją ataskaitoje. Pridėti kontrolinį paleidimą be injekcijos, antrą testinę reikšmę (pvz., tiesioginės ir užmaskuotos injekcijos), aiškias defektų atpažinimo taisykles. Pašalinti rakto spausdinimą `GeminiAdapter` 80 eilutėje.
3. Pridėti **matavimo aplinkos** skyrių (techninė įranga, versijos, commit, duomenų kiekis) ir nurodyti ISO/IEC 25010:2023. „Mastelio keičiamumą“ perkelti į lankstumą.
4. **Laiko elgsenai** keisti apkrovą (lygiagretumą ar duomenų kiekį), o ne tik užklausų skaičių; pateikti JMeter parametrus; ištirti 711 ms priežastį. **Mastelio keičiamumą** kartoti kelis kartus su apšilimu ir pateikti sklaidą bei pralaidumą. **Pajėgumui** ieškoti lūžio taško ir naudoti skirtingus `userId`.
5. **Testuojamumui** pateikti absoliučius šakų skaičius ir įtraukti `provider` paketą; susieti su modulumo rezultatu.
6. **Apsaugai nuo naudotojo klaidų** atskirti atvejus be reikalavimo (P07, P08) nuo defektų.
7. Kiekvienam rodikliui pridėti išorinę gairę: Nielsen / RAIL (laiko elgsena), OWASP ASVS V5 ir API Security Top 10 (vientisumas), OWASP Top 10 for LLM LLM01 / LLM02 (atsparumas), ISO/IEC 25023 testuojamumo matai (testuojamumas).
8. Ištaisyti formos ir kalbos klaidas (5 skyrius), atnaujinti lentelių sąrašą, pataisyti video nuorodą.

---

## Šaltiniai

1. ISO/IEC 25010:2023 Systems and software engineering – Product quality model. https://www.iso.org/standard/78176.html
2. ISO/IEC 25023:2016 Measurement of system and software product quality. https://www.iso.org/standard/35747.html
3. McCabe T., Watson A. NIST SP 500-235 Structured Testing: A Testing Methodology Using the Cyclomatic Complexity Metric, 1996.
4. OWASP API Security Top 10 (2023). https://owasp.org/API-Security/
5. OWASP Top 10 for LLM Applications (2025). https://genai.owasp.org/llm-top-10/
6. OWASP ASVS 4.0.3. https://owasp.org/www-project-application-security-verification-standard/
7. Nielsen Norman Group. Response Times: The 3 Important Limits. https://www.nngroup.com/articles/response-times-3-important-limits/
8. MotorMastersAI saugykla, commit 5a692c5. https://github.com/G0ld3ns/MotorMastersAI
